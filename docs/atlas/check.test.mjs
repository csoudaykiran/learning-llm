import test from 'node:test';
import assert from 'node:assert/strict';
import { frame, lesson, represent } from './model.mjs';
const close = (a,b) => assert.ok(Math.abs(a-b) < 1e-12);

test('unique lesson stops and ordered cues, including exact boundaries', () => {
  assert.equal(new Set(lesson.scenes.map(s=>s.id)).size, 6);
  for (const s of lesson.scenes) {
    assert.equal(s.cues[0].startMs,0);
    for (const [i,c] of s.cues.entries()) {
      assert.ok(c.startMs < (s.cues[i+1]?.startMs ?? s.durationMs));
      const f=frame(s.id,c.startMs);
      assert.equal(f.progress,0);
      assert.equal(f.op,c.op);
      assert.equal(f.caption,c.text);
      assert.ok(c.text && s.question && s.explain && s.change);
    }
    assert.equal(frame(s.id,s.durationMs+1).progress,1);
  }
});
test('the learner sees two choices become four codes', () => {
  assert.deepEqual(frame('patterns',0).codes,['0','1']);
  assert.deepEqual(frame('patterns',10000).codes,['00','01','10','11']);
});
test('seek backward removes the answer and preserves the target', () => {
  const first=frame('round',2000);
  assert.equal(first.result,undefined);
  assert.equal(frame('round',11800).result.code,'10');
  assert.deepEqual(frame('round',2000),first);
  close(frame('round',10300).moving,(0.73+2/3)/2);
  close(frame('round',3600).distances[1],0.27);
  assert.equal(frame('round',-1).time,0);
  assert.throws(()=>frame('missing',0),RangeError);
  assert.throws(()=>frame('round',NaN),RangeError);
});
test('repair keeps the input and reduces error under the threshold', () => {
  const a=frame('round',16000), b=frame('repair',16000);
  assert.equal(a.target,b.target);
  close(a.result.error,19/300);
  close(b.result.error,1/300);
  assert.equal(b.result.code,'1011');
  assert.equal(a.result.belowOneHundredth,false);
  assert.equal(b.result.belowOneHundredth,true);
  assert.equal(represent(1,2).belowOneHundredth,false);
});
test('comparison uses decimal MB and raw packed weights', () => {
  const f=frame('cost',5500);
  assert.equal(f.before.rawMBPerBillion,250);
  assert.equal(f.after.rawMBPerBillion,500);
});
test('endpoints, ties, large grids and invalid inputs', () => {
  assert.equal(represent(50,2).index,2);
  for(let bits=1;bits<=32;bits++) {
    assert.equal(represent(0,bits).stored,0);
    assert.equal(represent(100,bits).stored,1);
    for(let p=0;p<=100;p++) {
      const r=represent(p,bits);
      assert.ok(r.error<=0.5/r.gaps);
      assert.equal(r.code.length,bits);
    }
  }
  for(const args of [[-1,2],[101,2],[12,0],[10,2.5],[10,33]])
    assert.throws(()=>represent(...args),RangeError);
});
