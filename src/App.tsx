import { Session } from "./components/Session";
import { Cap } from "./components/Cap";
import { levels, Tabs, pad } from "./components/shared";
import { useState, useEffect } from "react";
import { initial, save, ids } from "./progress";
export function App() {
  const [i, go] = useState(initial.i),
    [level, L] = useState(initial.level),
    [done, mark] = useState(initial.done);
  useEffect(() => {
    save(i, level, done);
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
          {ids.map((n, j) => (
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
