import { useEffect, useState } from "react";
import { Failure, brokenResult } from "../experiments";
import { labs } from "../labs";
import { checks, terms } from "../checks";
import { describe } from "../steps";
import { useNumber, useField } from "../progress";
import { canComplete, fp32, accumulate, quantize } from "../math/core";
import { views, Tabs, Chart, pad } from "./shared";
export function Session({
  i,
  level,
  pass,
}: {
  i: number;
  level: number;
  pass: () => void;
}) {
  const l = labs[i],
    [x, set] = useNumber(i, "x", l.start, l.min, l.max, l.step),
    [guess, guessAt] = useNumber(i, "prediction", -1, -1, 1),
    [view, select] = useNumber(i, "view", 0, 0, 2),
    [step, next] = useNumber(i, "step", 0, 0, 2),
    [broken, breakIt] = useField(i, "broken", false, () => true);
  const [rate, setRate] = useNumber(i, "rate", 5, 0, 6);
  const [one, two, three, a, b] = l.calc(x),
    rows = [one, two, three];
  const change = (n: number) => {
    set(n);
    next(0);
    breakIt(false);
  };
  const steps = describe(i, x, rows);
  const [attempts, count] = useNumber(i, "attempts", 0, 0, 100000);
  const [check, choose] = useNumber(i, "check", -1, -1, 1);
  const [prompt, left, right, explain, hint] = checks[i];
  const solved = canComplete(guess, l.win(x), step, broken, check === i % 2);
  useEffect(() => {
    if (solved) pass();
  }, [solved]);
  return (
    <>
      <h1>{l.question}</h1>
      <div className="grid">
        <section>
          <small>ON THE WORD MAP　 /　 {pad(i + 1)}</small>
          <h2>{l.name}</h2>
          <p>{[l.kid, l.normal, l.math][level]}</p>
          <div className="note">{l.why}</div>
          <details>
            <summary>Symbols and units</summary>
            <p>{terms[i]}</p>
          </details>
          <h3>Make a prediction</h3>
          <p>{l.predict}</p>
          {l.choices.map((t, j) => (
            <button
              key={t}
              className="choice"
              disabled={guess === l.answer}
              aria-pressed={guess === j}
              onClick={() => {
                guessAt(j);
                count(attempts + 1);
              }}
            >
              {t}
            </button>
          ))}
          {guess >= 0 && (
            <p role="status">
              {guess === l.answer
                ? "Exactly. "
                : hint + " Try again or test your idea. "}
              {l.reason} · Attempts {attempts}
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
                <div>{steps[step].before}</div>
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
                <div>{steps[step].math}</div>
              </div>
            )}
            {steps.slice(0, step + 1).map((t, j) => (
              <div className={"row " + (j === step ? "active" : "")} key={j}>
                {view === 1 ? (
                  <>
                    <code>{t.python}</code>
                    <div>{t.math}</div>
                  </>
                ) : (
                  t.math
                )}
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
            {i === 2 && (
              <details>
                <summary>Inspect FP32 bits</summary>
                <code>{fp32(b).join(" | ")}</code>
                <p>Sign · biased exponent · fraction</p>
              </details>
            )}
            {i === 5 && (
              <p>
                Absolute error |original − decoded| ={" "}
                {+quantize(0.73, x).error.toFixed(6)}
              </p>
            )}
            {i === 6 && (
              <details>
                <summary>Inspect all ten additions</summary>
                {accumulate(x).map((v, j) => (
                  <div key={j}>
                    {v.before} + 0.01 = {v.sum} → {v.stored}
                  </div>
                ))}
              </details>
            )}
            <h3>Map challenge</h3>
            {l.challenge}
            {guess >= 0 && l.win(x) && step === 2 && !broken ? (
              <div className="note">
                <h3>Check your reasoning</h3>
                <p>{prompt}</p>
                {[left, right].map((t, j) => (
                  <button
                    className="mastery"
                    key={j}
                    aria-pressed={check === j}
                    disabled={solved}
                    onClick={() => choose(j)}
                  >
                    {t}
                  </button>
                ))}
                {check >= 0 && (
                  <p role="status">
                    {solved ? "Solved!" : "Try again."} {explain}
                  </p>
                )}
              </div>
            ) : (
              <p>
                Meet the target and reveal all three steps to unlock the
                reasoning check.
              </p>
            )}
          </div>
        </article>
      </div>
    </>
  );
}
