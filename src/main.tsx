import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { chapters, folders } from "./content";
import scripts from "./script.json";
import "./style.css";
const stages = ["Notes", "Theory", "Exercises"];
const pad = (n: number) => String(n).padStart(2, "0");
const key = "foundations-chapter-one";
const saved = { topic: 0, stage: 0, passed: [] as string[] };
try {
  Object.assign(saved, JSON.parse(localStorage.getItem(key) || "{}"));
} catch {}
function Film({ i }: { i: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [cue, setCue] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [message, setMessage] = useState("");
  const [title, ...lines] = scripts[i];
  const stop = () => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  };
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  function listen() {
    if (speaking) return stop();
    ref.current?.pause();
    const u = new SpeechSynthesisUtterance(lines[cue]);
    u.lang = "en-US";
    u.onend = () => setSpeaking(false);
    u.onerror = () => {
      setSpeaking(false);
      setMessage("Use the written transcript if a voice is unavailable.");
    };
    setSpeaking(true);
    speechSynthesis.speak(u);
  }
  return (
    <section className="movie">
      <div className="bar">
        <span>ANIMATED LESSON</span>
        <span>00:32</span>
      </div>
      <video
        ref={ref}
        aria-label={title}
        playsInline
        controls
        preload="auto"
        src={
          document
            .querySelector("meta[name=film" + i + "]")
            ?.getAttribute("content") || "./films/" + (i + 1) + ".mp4"
        }
        onPlay={stop}
        onSeeking={stop}
        onTimeUpdate={(e) =>
          setCue(Math.min(3, Math.floor(e.currentTarget.currentTime / 8)))
        }
      />
      <div className="bar">
        <span>SCENE {pad(cue + 1)} / 04</span>
        {"speechSynthesis" in window && (
          <button onClick={listen}>
            {speaking ? "Stop reading" : "Read scene aloud"}
          </button>
        )}
      </div>
      <p>{lines[cue]}</p>
      {message}
      <details>
        <summary>Transcript & scene selection</summary>
        {lines.map((line, j) => (
          <button
            key={line}
            onClick={() => {
              const v = ref.current!;
              v.pause();
              v.currentTime = j * 8;
              setCue(j);
            }}
          >
            {pad(j * 8)}s　{line}
          </button>
        ))}
      </details>
    </section>
  );
}
function App() {
  const [i, topic] = useState(saved.topic),
    [s, stage] = useState(saved.stage),
    [passed, mark] = useState(saved.passed);
  const c = chapters[i];
  const [x, input] = useState(c.start),
    [answers, set] = useState<Record<number, number>>({});
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify({ topic: i, stage: s, passed }));
    } catch {}
  }, [i, s, passed]);
  function jump(j: number) {
    topic(j);
    stage(0);
    input(chapters[j].start);
    set({});
    window.scrollTo(0, 0);
  }
  const base =
    "https://github.com/RiazML/math-for-llms/blob/main/01-Mathematical-Foundations/" +
    folders[i] +
    "/";
  return (
    <>
      <header>
        <div className="wrap">
          <b>∑</b> Mathematics for LLMs <span>{passed.length} / 12 solved</span>
        </div>
      </header>
      <main className="wrap">
        <div className="kicker">CHAPTER 01　 /　 CORE MATHEMATICS</div>
        <h1>Mathematical foundations</h1>
        <nav>
          {chapters.map((ch, j) => (
            <button key={j} aria-current={i === j} onClick={() => jump(j)}>
              <em>
                {pad(j + 1)}{" "}
                {passed.includes(j + "-0") && passed.includes(j + "-1")
                  ? "✓"
                  : ""}
              </em>
              {ch.name}
            </button>
          ))}
        </nav>
        <div className="columns">
          <Film key={i} i={i} />
          <article>
            <div className="tabs">
              {stages.map((t, j) => (
                <button key={j} aria-current={s === j} onClick={() => stage(j)}>
                  {t}
                </button>
              ))}
            </div>
            {s === 0 ? (
              <>
                <h2>{c.hook}</h2>
                {c.notes.map((n) => (
                  <p key={n}>{n}</p>
                ))}
              </>
            ) : s === 1 ? (
              <>
                <h2>{c.name}</h2>
                <div className="rule">{c.rule}</div>
                <p>{c.meaning}</p>
                <section className="lab">
                  <label htmlFor="value">
                    {c.label}　<b>{x}</b>
                  </label>
                  <input
                    id="value"
                    type="range"
                    min={c.min}
                    max={c.max}
                    value={x}
                    onChange={(e) => input(+e.target.value)}
                  />
                  <output>
                    {c.run(x).map((v, j) => (
                      <div key={j}>{v}</div>
                    ))}
                  </output>
                  <p>{c.effect}</p>
                  <button onClick={() => input(c.start)}>Reset example</button>
                </section>
              </>
            ) : (
              <>
                <h2>Try it yourself</h2>
                {c.questions.map(([q, right, wrong, why], j) => (
                  <section className="quiz" key={q}>
                    <h3>
                      {j + 1}. {q}
                    </h3>
                    {[0, 1].map((a) => {
                      const correct = (i + j) % 2 === a,
                        id = i + "-" + j;
                      return (
                        <button
                          key={a}
                          className={
                            answers[j] === a ? (correct ? "yes" : "no") : ""
                          }
                          onClick={() => {
                            set({ ...answers, [j]: a });
                            if (correct && !passed.includes(id))
                              mark([...passed, id]);
                          }}
                        >
                          {correct ? right : wrong}
                        </button>
                      );
                    })}
                    {answers[j] !== undefined && (
                      <p role="status">
                        <strong>
                          {answers[j] === (i + j) % 2
                            ? "Correct. "
                            : "Look again. "}
                        </strong>
                        {why}
                      </p>
                    )}
                  </section>
                ))}
              </>
            )}
            <footer>
              <a
                href={base + ["notes.md", "theory.ipynb", "exercises.ipynb"][s]}
                target="_blank"
                rel="noreferrer"
              >
                Source {stages[s].toLowerCase()} ↗
              </a>
              <button
                onClick={() => (s < 2 ? stage(s + 1) : jump((i + 1) % 6))}
              >
                {s < 2
                  ? stages[s + 1]
                  : i === 5
                    ? "Back to start"
                    : "Next topic"}{" "}
                →
              </button>
            </footer>
          </article>
        </div>
        <p className="credit">
          Adapted from{" "}
          <a href="https://github.com/RiazML/math-for-llms/tree/main/01-Mathematical-Foundations">
            RiazML · Mathematics for AI / ML / LLM
          </a>
          　·　Chapter 01
        </p>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
