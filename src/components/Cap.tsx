import { useRef, useState } from "react";
import { useField, useNumber } from "../progress";
import { attention } from "../math/core";
import { Tabs, words, views } from "./shared";
import real from "../gpt.json";
const vector = (v: number[]) =>
  Array.isArray(v) &&
  v.length === 2 &&
  v.every((n) => Number.isInteger(n) && Math.abs(n) <= 3);
export function Cap({ pass, level }: { pass: () => void; level: number }) {
  const [wrong, shape] = useField(10, "wrong", false, () => true),
    [p, set] = useNumber(10, "step", 0, 0, 7),
    [w, pick] = useNumber(10, "word", 2, 0, 2),
    [q, Q] = useField(10, "q", [1, 1], vector),
    [k, K] = useField(10, "k", [2, 1], vector),
    [view, V] = useNumber(10, "view", 0, 0, 2);
  const svg = useRef<SVGSVGElement>(null),
    [drag, D] = useState(-1);
  const [repaired, repair] = useField(10, "repair", false, () => true);
  const [passed, verified] = useField(10, "dot", false, () => true);
  const [value, enter] = useField(10, "answer", "", (v) => v.length < 32);
  const [feedback, say] = useState("");
  const [winner, choose] = useNumber(10, "winner", -1, -1, 2);
  const key = wrong ? k.slice(0, 1) : k;
  const result = q.length === key.length ? attention(q, key) : null;
  const { scores, weights, mix, residual } = result ?? {
    scores: [],
    weights: [],
    mix: 0,
    residual: 0,
  };
  const invalidate = () => {
    verified(false);
    enter("");
    say("");
    set(0);
  };
  const lines = !result
    ? []
    : [
        "Start at sat. Its first coordinate is 1. The blue query asks which earlier words matter.",
        q[0] + " × " + k[0] + " = " + q[0] * k[0],
        q[1] + " × " + k[1] + " = " + q[1] * k[1],
        "Add both products, then divide by √2 for two coordinates. Cat scores " +
          scores[1].toFixed(3) +
          ".",
        "Softmax converts the three scores into shares. Cat gets " +
          (weights[1] * 100).toFixed(1) +
          "%.",
        "Mix the values. " +
          weights
            .map((v, j) => v.toFixed(3) + " × " + [1, 3, 2][j])
            .join(" + ") +
          " ≈ " +
          mix.toFixed(3) +
          ".",
        "Add the original coordinate 1 back in. The new value is " +
          residual.toFixed(3) +
          ".",
        "A tiny feed-forward rule doubles positive inputs. Add its answer back to get " +
          result.output.toFixed(3) +
          ".",
      ];
  const snippets = [
    "x = 1",
    `a = ${q[0]} * ${k[0]}`,
    `b = ${q[1]} * ${k[1]}`,
    "scores = [0, (a+b)/2**.5, 1/2**.5]",
    "import math\ne = [math.exp(s-max(scores)) for s in scores]\nw = [z/sum(e) for z in e]",
    "mix = sum(a*b for a,b in zip(w,[1,3,2]))",
    "h = x + mix",
    "out = h + max(0, 2*h)",
  ];
  return (
    <>
      <h1>Which words does “sat” look at?</h1>
      <div className="grid">
        <section>
          <small>TOY MODEL · MINI TRANSFORMER　 /　 THE CAT SAT</small>
          <p>
            {
              [
                "Think of two arrows on the map. When their tips point the same way they can give each other a high score.",
                "Compare the two arrows by multiplying matching coordinates and adding the products. This is called a dot product.",
                "For dimension d = 2, the scaled score is (q₁k₁ + q₂k₂) / √2. q is the query and k is the key.",
              ][level]
            }
          </p>
          <p>
            Each word is a pin. A <b className="q">query</b> is what sat looks
            for. A <b className="k">key</b> is what cat offers. A{" "}
            <b className="v">value</b> is the information a word contributes.
          </p>
          <p>
            Drag either endpoint. Predict whether pointing in the same direction
            will raise the score. We hold the raw scores for The and sat at 0
            and 1 to isolate what changes for cat.
          </p>
          <div className="canvas">
            <div>
              Live dot product　
              {wrong ? "undefined" : result?.product}
            </div>
            <svg
              ref={svg}
              viewBox="0 0 340 220"
              style={{ touchAction: "none" }}
              onPointerUp={() => D(-1)}
              onPointerCancel={() => D(-1)}
              onPointerMove={(e) => {
                if (drag < 0) return;
                let z = new DOMPoint(e.clientX, e.clientY).matrixTransform(
                  svg.current!.getScreenCTM()!.inverse(),
                );
                (drag ? K : Q)(
                  [(z.x - 170) / 30, (110 - z.y) / 30].map((t) =>
                    Math.max(-3, Math.min(3, Math.round(t))),
                  ),
                );
                invalidate();
              }}
            >
              <path d="M35 110H305M170 10V210" stroke="#698298" />
              {(wrong ? [q] : [q, k]).map(([a, b], j) => (
                <g key={j} stroke={j ? "#ffbc73" : "#7acbff"} strokeWidth="4">
                  <line x1="170" y1="110" x2={170 + a * 30} y2={110 - b * 30} />
                  <circle
                    r="10"
                    cx={170 + a * 30}
                    cy={110 - b * 30}
                    fill="#192d48"
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      D(j);
                    }}
                  />
                </g>
              ))}
            </svg>
            <div>
              Query [{q.join(", ")}]　 Key [{key.join(", ")}]
            </div>
            <button
              onClick={() => {
                Q([1, 1]);
                K([2, 1]);
                invalidate();
              }}
            >
              Reset arrows
            </button>
          </div>
          <button
            onClick={() => {
              if (wrong) repair(true);
              shape(!wrong);
            }}
          >
            {wrong ? "Restore both coordinates" : "Remove one key coordinate"}
          </button>
          {wrong && (
            <p role="alert">
              Query [{q.join(", ")}] has two entries. Key [{k[0]}] has only one.
              The second multiplication has no partner. Restore the coordinate
              to continue.
            </p>
          )}
          <p>
            Practice data only. We follow one coordinate through one attention
            head and a small feed-forward rule. We omit normalization and
            learned projections.
          </p>
        </section>
        <section>
          <Tabs names={views} v={view} set={V} />
          <h3>{wrong ? "Shape mismatch" : "Step " + (p + 1)} of 8</h3>
          {!wrong && (
            <>
              <div className="row active">
                {view === 1 ? (
                  <code>{snippets.slice(0, p + 1).join("\n")}</code>
                ) : (
                  lines[p]
                )}
              </div>
              {view === 2 && (
                <div className="note">
                  {
                    [
                      "sat → query",
                      "First pair → product",
                      "Second pair → product",
                      "Products → score",
                      "Scores → shares",
                      "Shares → mixture",
                      "Mixture + input",
                      "Feed-forward + residual",
                    ][p]
                  }
                </div>
              )}
              {p >= 4 && <Bars weights={weights} />}
            </>
          )}
          <div className="spread">
            <button disabled={!p} onClick={() => set(p - 1)}>
              Back
            </button>
            <button
              disabled={wrong}
              className="primary"
              onClick={() => {
                set((p + 1) % 8);
              }}
            >
              {p === 7 ? "Replay" : "Next step"}
            </button>
          </div>
          {p === 7 && !wrong && (
            <>
              <h3>Practice checkpoint</h3>
              <label>
                Enter the unscaled dot product
                <input
                  type="number"
                  value={value}
                  onChange={(e) => enter(e.target.value)}
                />
              </label>
              <button
                onClick={() => {
                  const ok =
                    value.trim() !== "" && Number(value) === result?.product;
                  verified(ok);
                  say(
                    ok
                      ? "Correct."
                      : "Multiply matching pairs and add before scaling.",
                  );
                }}
              >
                Check product
              </button>
              <p role="status">{feedback}</p>
              <p>
                {repaired
                  ? "Shape repaired ✓"
                  : "Remove one key coordinate, then restore it to repair the shape."}
              </p>
              <hr />
              <small>RECORDED DATA · FIXED INPUT</small>
              <h2>See the real model</h2>
              <p>
                The editable example used two coordinates. GPT-2 starts with 768
                per token and uses 64 per attention head. Its measured scores
                stay fixed when you drag the practice arrows.
              </p>
              <h3>For sat, which token gets the largest recorded share?</h3>
              {words.map((word, j) => (
                <button
                  key={j}
                  disabled={!passed || !repaired}
                  onClick={() => {
                    choose(j);
                    if (j === 0) pass();
                  }}
                >
                  Choose {word}
                </button>
              ))}
              {winner >= 0 && (
                <p role="status">
                  {winner === 0
                    ? "Correct. “The” receives 60.43%."
                    : "Select sat below and compare the three percentages."}
                </p>
              )}
              <p>
                GPT-2 · first layer, first attention head. Select a word to see
                how it distributes attention. Later words are hidden from it.
              </p>
              {words.map((t, j) => (
                <button key={j} aria-pressed={w === j} onClick={() => pick(j)}>
                  {t}
                </button>
              ))}
              <svg
                viewBox="0 0 360 114"
                style={{ background: "#14293f", borderRadius: 14 }}
              >
                {words.map((t, j) => (
                  <g key={j}>
                    <path
                      d={`M${60 + 120 * w} 24 Q${60 + 120 * w} 66 ${60 + 120 * j} 84`}
                      stroke="#7fe8c4"
                      strokeWidth={12 * real.weights[w][j]}
                      fill="none"
                    />
                    <text x={60 + 120 * j} y="101">
                      {t}
                    </text>
                  </g>
                ))}
                <text x={60 + w * 120} y="18">
                  {words[w]}
                </text>
              </svg>
              <Bars weights={real.weights[w]} />
              <p>
                Token ID {real.ids[w]} · First three of 768 embedding
                coordinates
              </p>
              <code>
                {real.embedding[w].map((v) => v.toFixed(6)).join("   ")}
              </code>
              <p>
                These saved measurements use the original sentence. Moving the
                practice arrows does not retrain GPT-2. One head’s weights
                describe a calculation, not a full explanation of its
                prediction.
              </p>
            </>
          )}
        </section>
      </div>
    </>
  );
}
function Bars({ weights }: { weights: number[] }) {
  return (
    <div>
      {words.map((t, j) => (
        <div key={t}>
          {t} · {(100 * weights[j]).toFixed(2)}%
          <div
            style={{
              background: "#27a886",
              height: 9,
              width: weights[j] * 100 + "%",
            }}
          />
        </div>
      ))}
    </div>
  );
}
