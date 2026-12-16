const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  ts = require("typescript");
const o = {};
Function(
  "exports",
  ts.transpileModule(fs.readFileSync("src/labs.ts", "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText,
)(o);
assert.equal(o.labs.length, 10);
for (const l of o.labs) {
  let found = false;
  for (let j = 0; j <= Math.round((l.max - l.min) / l.step); j++) {
    const x = +(l.min + l.step * j).toFixed(4);
    const result = l.calc(x);
    assert(result.slice(3).every(Number.isFinite));
    found ||= l.win(x);
  }
  assert(found, l.name);
}
const data = require("../src/gpt.json");
data.weights.forEach((row, i) => {
  assert(Math.abs(row.reduce((a, b) => a + b) - 1) < 1e-6);
  assert(row.slice(i + 1).every((v) => v === 0));
});
console.log("Input ranges, challenge reachability and causal attention passed");
