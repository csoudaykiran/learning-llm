const assert = require("node:assert/strict");
const data = require("node:fs").readFileSync("lessons/basic.js", "utf8");
const [topics, models] = Function(
  data.replaceAll("export const", "const") + ";return [topics,modelExamples]",
)();
assert.equal(topics.length, 12);
const expected = [9, 3, 68, 8, 3, 10, 26 / 3, 33.3, 60, 6, 4, 16];
let count = 0;
topics.forEach((row, i) => {
  const [, , , , x, max, , calc, , , , answers, , min = 1, stride = 1] = row;
  assert.equal(new Set(answers).size, 3);
  assert.ok(calc(x)[2].includes(String(expected[i])), row[0]);
  for (let v = min; v <= max; v = stride === "power" ? 2 * v : v + stride) {
    for (const fn of [calc, models[i]]) {
      const steps = fn(v);
      assert.ok(steps.length >= 3);
      assert.doesNotMatch(steps.join(" "), /NaN|Infinity|undefined/);
    }
    count++;
  }
});
console.log("12 lessons passed across " + count + " input settings");
