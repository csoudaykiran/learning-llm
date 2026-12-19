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

const {lessons,patterns,nearest,weightGB} = require("../src/intuition/lessons.ts");
assert.equal(lessons.length,6);
for (const lesson of lessons) {
  assert.equal(lesson.steps.length,5);
  assert(lesson.quiz[1][lesson.quiz[2]]);
  assert(lesson.start >= lesson.min && lesson.start <= lesson.max);
}
assert.deepEqual([4,8,16,32].map(patterns),[16,256,65536,4294967296]);
assert.deepEqual([0,1,2,3].map(weightGB),[280,140,70,35]);
for(let b=2;b<=8;b++) assert(Math.abs(nearest(b)-.73)<=.5/(patterns(b)-1));
assert.equal(nearest(4),11/15);
console.log("Six Intuition lessons, bit patterns, weight storage and rounding passed");
