const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const data = require("../src/script.json");
const exported = {};
Function(
  "exports",
  ts.transpileModule(fs.readFileSync("src/content.ts", "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText,
)(exported);
assert.equal(exported.chapters.length, 6);
const expected = ["0.026", "blue", "6", "24", "23", "1"];
exported.chapters.forEach((c, i) => {
  assert.equal(data[i].length, 5);
  assert.equal(c.questions.length, 2);
  assert.ok(c.run(c.start)[2].includes(expected[i]));
  for (let x = c.min; x <= c.max; x++)
    assert.doesNotMatch(c.run(x).join(" "), /NaN|undefined|Infinity/);
  assert.equal(
    fs.readFileSync("public/films/" + (i + 1) + ".mp4").toString("ascii", 4, 8),
    "ftyp",
  );
});
console.log("Chapter data and film headers verified");
