import { descent } from "./math/failures";
export { brokenResult } from "./math/failures";
import { useState } from "react";
export function Failure({ i, x }: { i: number; x: number }) {
  const [n, move] = useState(0);
  const { rate, pos } = descent(x, n);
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
