const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  ts = require("typescript");
// Compile the source modules in memory for Node, including their local imports.
require.extensions[".ts"] = (mod, file) =>
  mod._compile(
    ts.transpileModule(fs.readFileSync(file, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText,
    file,
  );
const { labs } = require("../src/labs.ts");
const {
  dot,
  softmax,
  attention,
  quantize,
  accumulate,
  fp32,
  canComplete,
} = require("../src/math/core.ts");
const { restore } = require("../src/progress.ts");
const { describe } = require("../src/steps.ts");
const { checks } = require("../src/checks.ts");
assert.equal(labs.length, 10);
let count = 0;
const expected = [
  (x) => Math.sqrt(x * x + 1),
  (x) => x,
  (x) => 3 * 2 ** (x - 1),
  (x) => Math.round(1.003 * 2 ** x) / 2 ** x,
  (x) => Math.max(-8, Math.min(7, x)),
  (x) => Math.min(7, Math.floor(0.73 / x + 0.5)) * x,
  (x) => (x < 2 ? 1 : 1.1),
  (x) => Math.exp(2 / x) / (Math.exp(2 / x) + Math.exp(1 / x)),
  (x) => Math.floor(1e-8 * 2 ** (x + 24) + 0.5) / 2 ** (x + 24),
  (x) => x / 8,
];
labs.forEach((l, i) => {
  let found = false;
  assert.equal(checks[i].length, 5);
  for (let j = 0; j <= Math.round((l.max - l.min) / l.step); j++) {
    const x = +(l.min + l.step * j).toFixed(4),
      res = l.calc(x);
    assert(
      Math.abs(res[4] - expected[i](x)) < (i ? 1e-12 : 5.1e-7),
      l.name + " " + x,
    );
    const steps = describe(i, x, res.slice(0, 3));
    assert(steps.every((s, k) => s.python && s.math === res[k]));
    found ||= l.win(x);
    count++;
  }
  assert(found);
});
assert.equal(count, 158);
for (const args of [
  [[], []],
  [[1], [2, 3]],
  [[1], [Infinity]],
  [[NaN], [1]],
])
  assert.throws(() => dot(...args));
assert.equal(dot([-2, 1], [3, 4]), -2);
assert.throws(() => attention([1, 2], [1]));
assert.equal(attention([1, 1], [2, 1]).product, 3);
assert.deepEqual(softmax([10000, 10000]), [0.5, 0.5]);
assert.deepEqual(softmax([-10000, 10000]), [0, 1]);
for (const t of [0, -1, Infinity, NaN]) assert.throws(() => softmax([1], t));
for (const s of [[], [NaN], [Infinity]]) assert.throws(() => softmax(s));
assert.equal(quantize(-9, 1).q, -8);
assert.equal(quantize(9, 1).q, 7);
assert.throws(() => quantize(1, 0));
assert.equal(accumulate(1)[9].stored, 1);
assert.deepEqual(fp32(5.75), ["0", "10000001", "01110000000000000000000"]);
for (const pred of [-1, 0, 1])
  for (const hit of [true, false])
    for (const broken of [true, false])
      for (const mastered of [true, false])
        for (const step of [0, 1, 2])
          assert.equal(
            canComplete(pred, hit, step, broken, mastered),
            pred !== -1 && hit && step === 2 && !broken && mastered,
          );
assert.deepEqual(restore({ i: 99, level: -2, done: [0, 0, 11, "bad", null] }), {
  i: 0,
  level: 1,
  done: [0],
});
const data = require("../src/gpt.json");
assert.deepEqual(data.ids, [464, 3797, 3332]);
assert.equal(data.weights.length, 3);
data.weights.forEach((row, i) => {
  assert.equal(row.length, 3);
  assert(row.every((v) => v >= 0 && v <= 1));
  assert(Math.abs(row.reduce((a, b) => a + b) - 1) < 1e-6);
  assert(row.slice(i + 1).every((v) => v === 0));
});
assert(Math.abs(data.weights[2][0] - 0.60431248) < 1e-7);
console.log(
  "158 numerical settings, 72 credit states, edge cases, persistence and GPT-2 fixtures passed",
);
const { descent } = require("../src/math/failures.ts");
assert.equal(descent(2, 1).pos, 0);
assert.equal(descent(4, 2).pos, 1);
assert(Math.abs(descent(6, 2).pos) > 2);
const docs=fs.readFileSync('docs/CURRICULUM.md','utf8')
for (const l of labs) assert(docs.includes(l.name))

const chapter = require("../src/chapters/01-number-systems/content.ts");
assert.equal(chapter.lessons.length, 9);
assert.deepEqual(chapter.lessons.map(l => l.id), ["1.1","1.2","1.3","1.4","1.5","1.6","1.7","1.8","1.9"]);
assert.deepEqual(chapter.bitWeights(4), [8,4,2,1]);
assert.equal(chapter.signed4(13), -3);
assert.equal(chapter.signed4(8), -8);
assert.equal(chapter.signed4(7), 7);
assert.equal(chapter.quantStep(2), .25);
assert.equal(chapter.rounded(.73,.25), .75);
assert.equal(chapter.rounded(.73,.5), .5);
assert.equal(chapter.stablePair(1000).reduce((a,b)=>a+b,0),1);
assert(Math.abs(chapter.stablePair(1000)[0] - 1/(1+Math.exp(-1)))<1e-12);
chapter.lessons.forEach((l,i) => {
 assert.equal(l.options.length,3);
 assert(l.correct>=0 && l.correct<3);
 assert(l.initial>=l.min && l.initial<=l.max, l.id+" default outside control");
 assert(l.why.length>60 && l.misconception.length>20, l.id+" needs learner explanation");
});
console.log("Chapter 1 session IDs, signed binary, precision, memory defaults and stable softmax passed");

const intuition = require("../src/chapters/01-number-systems/intuition.ts");
assert.equal(intuition.intuitionBeats.length,6);
assert.deepEqual(intuition.intuitionBeats.map(s=>s.id),["1.1","1.2","1.3","1.4","1.5","1.6"]);
assert.equal(intuition.capacity(4),16);
assert.equal(intuition.capacity(8),256);
assert.throws(()=>intuition.capacity(0));
assert.throws(()=>intuition.capacity(2.5));
assert.equal(intuition.weightMB(32),4);
assert.equal(intuition.weightMB(8),1);
assert.equal(intuition.weightMB(4),.5);
assert.throws(()=>intuition.weightMB(0));
assert.equal(intuition.nearest(.73,2),2/3);
assert(Math.abs(intuition.nearest(.73,4)-.7333333333333333)<1e-12);
for(let b=2;b<=8;b++){
 const n=intuition.capacity(b),spacing=intuition.gridStep(b);
 assert(Math.abs(n*spacing-spacing-1)<1e-12);
 for(const v of [0,.19,.73,1]){
  const y=intuition.nearest(v,b);
  assert(y>=0 && y<=1);
  assert(Math.abs(y-v)<=spacing/2+1e-12);
 }
}
console.log("Intuition section topics, bit capacity, weight storage and quantization math passed");

const {encode: atlasEncode} = require('../src/atlas/math.ts');
const {frame: atlasFrame,gate: atlasGate,scenes: atlasScenes} = require('../src/atlas/content.ts');
assert.equal(atlasGate(),6000);
assert.equal(atlasFrame(3,9000).p,.5);
assert.equal(atlasFrame(3,12000).cue.op,'table');
assert.equal(atlasFrame(3,2000).cue.op,'ask');
const {grid,closest,capacities}=require('../src/atlas/math.ts');
assert.deepEqual(capacities.map(b=>2**b),[16,256,65536,4294967296]);
for(const shape of [0,1,2]){
  const marks=grid(shape);
  assert.equal(new Set(marks).size,16);
  assert.deepEqual(marks,[...marks].sort((a,b)=>a-b));
  for(const x of marks) assert.equal(closest(x,shape).error,0);
  for(let k=-100;k<=100;k++) assert(Math.abs(closest(k/100,shape).error-Math.min(...marks.map(y=>Math.abs(k/100-y))))<1e-12);
}
assert(closest(.1,1).error<closest(.1,0).error);
assert(closest(.87,1).error>closest(.87,0).error);
for(const [i,s] of atlasScenes.entries()){
  assert.equal(atlasFrame(i,-1).time,0);
  assert.equal(atlasFrame(i,Infinity).p,1);
  for(const c of s.cues) assert.equal(atlasFrame(i,c.startMs).cue.op,c.op);
}
for (const bits of [1,2,3,4,5,8,9,10,16,32]){
  for(const span of [1,10]){
    for(let p=0;p<=100*span;p++){
      const r=atlasEncode(p,bits,span);
      assert(r.error<=span/(2*r.gaps)+1e-14);
      assert.equal(r.code.length,bits);
      assert(Math.abs(Math.abs(r.target-r.stored)-r.error)<1e-12);
    }
  }
}
assert.equal(atlasEncode(73,4,10).pass,false);
assert.equal(atlasEncode(73,9,10).pass,true);
assert.equal(atlasEncode(73,2).code,'10');
assert.equal(atlasEncode(73,4).code,'1011');
assert.equal(atlasEncode(50,2).index,2);
assert.throws(()=>atlasEncode(120,2));
console.log('Atlas timeline, ties, challenge and grid bounds passed');
