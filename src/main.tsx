import { Failure, brokenResult } from "./experiments";
import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { labs } from "./labs";
import real from "./gpt.json";
import "./style.css";
const words = ["The", "cat", "sat"],
  levels = ["Kid version", "Normal", "Equations"],
  views = ["Math", "Code", "Picture"];
const key = "word-map-v1";
let initial = { i: 0, level: 1, done: [] as number[] };
try {
  Object.assign(initial, JSON.parse(localStorage.getItem(key) || "{}"));
} catch {}
const pad = (n: number) => String(n).padStart(2, "0");
function Tabs({
  names,
  v,
  set,
}: {
  names: string[];
  v: number;
  set: (x: number) => void;
}) {
  return (
    <div className="tabs">
      {names.map((n, j) => (
        <button key={n} aria-pressed={v === j} onClick={() => set(j)}>
          {n}
        </button>
      ))}
    </div>
  );
}
function Chart({ i, x, a, b }: { i: number; x: number; a: number; b: number }) {
  if (i === 1)
    return (
      <div className="bits">
        {[8, 4, 2, 1].map((v) => (
          <div key={v} className={v & x ? "on" : ""}>
            {v}
            <small>{v & x ? "1" : "0"}</small>
          </div>
        ))}
      </div>
    );
  if (i === 0)
    return (
      <svg viewBox="0 0 400 160">
        <path stroke="#8fa0b8" d="M20 120H380M200 8V150" />
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((n) => (
          <text key={n} x={200 + n * 40} y="141">
            {n}
          </text>
        ))}
        <line
          x1="200"
          y1="120"
          x2={200 + x * 40}
          y2="80"
          stroke="#7df1c2"
          strokeWidth="4"
        />
        <circle cx={200 + x * 40} cy="80" r="7" fill="#ffc976" />
        <text x={200 + x * 40} y="57">
          cat
        </text>
      </svg>
    );
  const pair = i === 3 ? [a - 1, b - 1] : [a, b],
    max = Math.max(...pair.map(Math.abs), 1e-12);
  return (
    <div>
      {pair.map((n, j) => (
        <div key={j} className="bar">
          <span>
            {
              [
                ["", ""],
                ["", ""],
                ["Exponent", "Position"],
                ["Requested move", "Stored move"],
                ["Requested", "Clipped"],
                ["Original", "Decoded"],
                ["Exact", "Repeated rounding"],
                ["dog", "cat"],
                ["Original", "Recovered"],
                ["FP16 MB", "Selected MB"],
              ][i][j]
            }
            　{Number(n.toPrecision(6))}
          </span>
          <div>
            <b
              style={{
                width: Math.abs(n / max) * 50 + "%",
                left: (n < 0 ? 50 + (n / max) * 50 : 50) + "%",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
const code = [
  (x: number) => ["x = " + x, "squared = x*x + 1", "distance = squared**0.5"],
  (x: number) => [
    "n = " + x,
    'bits = format(n, "04b")',
    "value = int(bits, 2)",
  ],
  (x: number) => [
    "E = " + (127 + x),
    "scale = 2**(E-127)",
    "value = 1.5 * scale",
  ],
  (x: number) => [
    "p = " + x,
    "stored = 1 + round(.003*2**p)/2**p",
    "error = abs(1.003-stored)",
  ],
  (x: number) => [
    "x = " + x,
    "stored = max(-8, min(7,x))",
    'bits = format(stored & 15,"04b")',
  ],
  (x: number) => ["s = " + x, "q = min(7, int(.73/s + .5))", "decoded = q*s"],
  (x: number) => [
    "d, a = " + x + ", 1",
    "for _ in range(10): a = round(a+.01,d)",
    "once = round(1.1,d)",
  ],
  (x: number) => [
    "from math import exp",
    "dog = exp(-1/" + x + ")",
    "cat = 1/(1+dog)",
  ],
  (x: number) => [
    "s = 2**" + x,
    "v = round(1e-8*s*2**24)/2**24",
    "gradient = v/s",
  ],
  (x: number) => [
    "bits = 1000000 * " + x,
    "size = bits/8",
    "megabytes = size/1000000",
  ],
];
function Session({
  i,
  level,
  pass,
}: {
  i: number;
  level: number;
  pass: () => void;
}) {
  const l = labs[i],
    [x, set] = useState(l.start),
    [guess, guessAt] = useState(-1),
    [view, select] = useState(0),
    [step, next] = useState(0),
    [broken, breakIt] = useState(false);
  const [rate, setRate] = useState(5);
  const [one, two, three, a, b] = l.calc(x),
    rows = [one, two, three];
  const change = (n: number) => {
    set(n);
    next(0);
    breakIt(false);
  };
  useEffect(() => {
    if (guess >= 0 && l.win(x) && step === 2 && !broken) pass();
  }, [x, step, guess, broken]);
  return (
    <>
      <h1>{l.question}</h1>
      <div className="grid">
        <section>
          <small>ON THE WORD MAP　 /　 {pad(i + 1)}</small>
          <h2>{l.name}</h2>
          <p>{[l.kid, l.normal, l.math][level]}</p>
          <div className="note">{l.why}</div>
          <h3>Make a prediction</h3>
          <p>{l.predict}</p>
          {l.choices.map((t, j) => (
            <button
              key={t}
              className="choice"
              disabled={guess >= 0}
              aria-pressed={guess === j}
              onClick={() => guessAt(j)}
            >
              {t}
            </button>
          ))}
          {guess >= 0 && (
            <p role="status">
              {guess === l.answer ? "Exactly. " : "Let’s check. "}
              {l.reason}
            </p>
          )}
        </section>
        <article>
          <div className="canvas">
            <div className="spread">
              <small>LIVE EXAMPLE</small>
              <button onClick={() => change(l.start)}>Reset</button>
            </div>
            {broken ? (
              <div className="warning">
                {brokenResult(i, x)}
                {i === 8 && (
                  <>
                    <input
                      aria-label="Learning rate times four"
                      type="range"
                      min="0"
                      max="6"
                      value={rate}
                      onChange={(e) => setRate(+e.target.value)}
                    />
                    <Failure key={rate} i={i} x={rate} />
                  </>
                )}
              </div>
            ) : (
              <Chart i={i} x={x} a={a} b={b} />
            )}
            <label>
              {l.label} <strong>{x}</strong>
              <input
                type="range"
                disabled={guess < 0 || broken}
                value={x}
                min={l.min}
                max={l.max}
                step={l.step}
                onChange={(e) => change(+e.target.value)}
              />
            </label>
            {guess < 0 ? (
              <div>Predict first to unlock the controls.</div>
            ) : (
              <div className="spread">
                <button onClick={() => breakIt(!broken)}>
                  {broken ? "Repair" : "Break it"}
                </button>
                {!broken &&
                  i === 1 &&
                  [8, 4, 2, 1].map((n) => (
                    <button key={n} onClick={() => change(x ^ n)}>
                      Flip {n}
                    </button>
                  ))}
              </div>
            )}
            {broken && <p className="warning">{l.broken}</p>}
          </div>
          <div className="work">
            <Tabs names={views} v={view} set={select} />
            {view === 2 && (
              <div className="diagram" key={step}>
                <div>{step === 0 ? l.label + " = " + x : rows[step - 1]}</div>
                <span>
                  ↓　
                  {
                    [
                      "Find distance",
                      "Read the bits",
                      "Scale the digits",
                      "Round to a mark",
                      "Fit four bits",
                      "Choose a tile",
                      "Combine steps",
                      "Normalize",
                      "Preserve a signal",
                      "Pack into bytes",
                    ][i]
                  }
                </span>
                <div>{rows[step]}</div>
              </div>
            )}
            {rows.slice(0, step + 1).map((t, j) => (
              <div className={"row " + (j === step ? "active" : "")} key={j}>
                {view === 1 ? <code>{code[i](x)[j]}</code> : t}
              </div>
            ))}
            <div className="spread">
              <button disabled={!step} onClick={() => next(step - 1)}>
                Back
              </button>
              <span>{step + 1} / 3</span>
              <button className="primary" onClick={() => next((step + 1) % 3)}>
                {step === 2 ? "Replay" : "Next step"}
              </button>
            </div>
            <h3>Map challenge</h3>
            {l.challenge}
            <p>
              {l.win(x) && !broken
                ? step === 2
                  ? "Solved!"
                  : "Follow the steps to finish."
                : "Try a new setting, then step through the math."}
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
function Cap({ pass, level }: { pass: () => void; level: number }) {
  const [wrong, shape] = useState(false),
    [p, set] = useState(0),
    [w, pick] = useState(2),
    [q, Q] = useState([1, 1]),
    [k, K] = useState([2, 1]),
    [view, V] = useState(0);
  const svg = useRef<SVGSVGElement>(null),
    [drag, D] = useState(-1);
  const scores = [0, q[0] * k[0] + q[1] * k[1], 1].map((v) => v / Math.sqrt(2));
  const ex = scores.map(Math.exp),
    weights = ex.map((v) => v / ex.reduce((a, b) => a + b)),
    mix = weights[0] + weights[1] * 3 + weights[2] * 2,
    residual = 1 + mix;
  const lines = [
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
      weights.map((v, j) => v.toFixed(3) + " × " + [1, 3, 2][j]).join(" + ") +
      " ≈ " +
      mix.toFixed(3) +
      ".",
    "Add the original coordinate 1 back in. The new value is " +
      residual.toFixed(3) +
      ".",
    "A tiny feed-forward rule doubles positive inputs. Add its answer back to get " +
      (3 * residual).toFixed(3) +
      ".",
  ];
  const snippets = [
    "x = 1",
    `a = ${q[0]} * ${k[0]}`,
    `b = ${q[1]} * ${k[1]}`,
    "scores = [0, (a+b)/2**.5, 1/2**.5]",
    "import math\ne = [math.exp(s) for s in scores]\nw = [z/sum(e) for z in e]",
    "mix = sum(a*b for a,b in zip(w,[1,3,2]))",
    "h = x + mix",
    "out = h + max(0, 2*h)",
  ];
  return (
    <>
      <h1>Which words does “sat” look at?</h1>
      <div className="grid">
        <section>
          <small>MINI TRANSFORMER　 /　 THE CAT SAT</small>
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
              {wrong ? "undefined" : q[0] * k[0] + q[1] * k[1]}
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
                set(0);
              }}
            >
              <path d="M35 110H305M170 10V210" stroke="#698298" />
              {[q, k].map(([a, b], j) => (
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
              Query [{q.join(", ")}]　 Key [{k.join(", ")}]
            </div>
            <button
              onClick={() => {
                Q([1, 1]);
                K([2, 1]);
                set(0);
              }}
            >
              Reset arrows
            </button>
          </div>
          <button onClick={() => shape(!wrong)}>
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
          <div className="spread">
            <button disabled={!p} onClick={() => set(p - 1)}>
              Back
            </button>
            <button
              disabled={wrong}
              className="primary"
              onClick={() => {
                if (p === 6) pass();
                set((p + 1) % 8);
              }}
            >
              {p === 7 ? "Replay" : "Next step"}
            </button>
          </div>
          {p === 7 && (
            <>
              <h2>See the real model</h2>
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
function App() {
  const [i, go] = useState(initial.i),
    [level, L] = useState(initial.level),
    [done, mark] = useState(initial.done);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify({ i, level, done }));
    } catch {}
  }, [i, level, done]);
  const pass = () => {
    if (!done.includes(i)) mark([...done, i]);
  };
  return (
    <>
      <header>
        <div className="wrap spread">
          <b>∑　LLM Math Lab</b>
          <span>
            {done.length === 11
              ? "★ Number systems explorer"
              : done.length + " / 11 complete"}
          </span>
        </div>
      </header>
      <div className="wrap shell">
        <nav>
          <small>01　NUMBER SYSTEMS</small>
          {[...labs.map((l) => l.name), "Mini transformer"].map((n, j) => (
            <button key={j} aria-current={i === j} onClick={() => go(j)}>
              {done.includes(j) ? "✓" : pad(j + 1)}　{n}
            </button>
          ))}
        </nav>
        <main>
          <div className="spread">
            <small>{i === 10 ? "CAPSTONE" : "SESSION " + pad(i + 1)}</small>
            {<Tabs names={levels} v={level} set={L} />}
          </div>
          {i === 10 ? (
            <Cap level={level} pass={pass} />
          ) : (
            <Session key={i} i={i} level={level} pass={pass} />
          )}
          {done.length === 11 && (
            <p className="note">
              ★ You can now explain how limited precision changes a model’s
              numbers and how attention combines them.
            </p>
          )}
          <footer className="spread">
            <button disabled={!i} onClick={() => go(i - 1)}>
              ← Previous
            </button>
            {i < 10 && (
              <button
                onClick={() => {
                  go(i + 1);
                  window.scrollTo(0, 0);
                }}
              >
                Next session →
              </button>
            )}
          </footer>
        </main>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
