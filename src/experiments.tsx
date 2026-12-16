import { useState } from "react";
export function Failure({ i, x }: { i: number; x: number }) {
  const [n, move] = useState(0);
  const rate = x / 4;
  const history = [1];
  for (let j = 0; j < n; j++) history.push(history[j] * (1 - 2 * rate));
  const pos = history[n];
  return i === 8 ? (
    <div>
      <p>
        Try an oversized update on a bowl-shaped map. Loss is position squared.
        Each step subtracts the learning rate times twice the position.
      </p>
      <svg viewBox="0 0 300 132">
        <path
          d="M30 8 Q150 248 270 8"
          fill="none"
          stroke="#80edc2"
          strokeWidth="3"
        />
        <circle
          cx={150 + Math.max(-2, Math.min(2, pos)) * 60}
          cy={128 - Math.min(4, pos * pos) * 30}
          r="5"
          fill="#ffbe76"
        />
      </svg>
      <p>
        Rate {rate} · Position {pos} · Loss {pos * pos}
      </p>
      <button
        disabled={n >= 6 || Math.abs(pos) > 2}
        onClick={() => move(n + 1)}
      >
        Drop / step
      </button>{" "}
      <button onClick={() => move(0)}>Reset ball</button>
      <p>
        {Math.abs(pos) > 2
          ? "The ball left the graph. Each correction makes the error larger."
          : rate === 1
            ? "The ball bounces between equal heights."
            : rate === 0
              ? "A zero rate keeps the ball still."
              : "Try 0.5 to reach the bottom in one step."}
      </p>
    </div>
  ) : null;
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
