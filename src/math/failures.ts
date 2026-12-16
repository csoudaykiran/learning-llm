export function descent(x: number, n: number) {
  const rate = x / 4;
  const history = [1];
  for (let j = 0; j < n; j++) history.push(history[j] * (1 - 2 * rate));
  const pos = history[n];
  return { rate, pos };
}
export function brokenResult(i: number, x: number) {
  return [
    `Counting only → ${Math.max(0, Math.round(x))} instead of ${x}. Compare −0.5.`,
    `Add 16 → ${x + 16}. Low four bits → ${(x + 16) & 15}.`,
    `FP32 result → ${Math.fround(1.5 * 2 ** 128)}`,
    `Whole units only → ${Math.round(1.003)}. The change is lost.`,
    `Increment 7 with wraparound → ${((7 + 1 + 8) % 16) - 8}`,
    `0.73 ÷ 0 → ${0.73 / 0}. Decoding infinity × 0 gives NaN.`,
    `Lost increment → ${Math.fround(Math.fround(1e8) + 1) - 1e8}`,
    "Raw cat 2 + dog 1 → 300% total",
    "Try changing the learning rate below.",
    `With one extra 4-byte scale → ${x / 8 + 0.000004} MB`,
  ][i];
}
