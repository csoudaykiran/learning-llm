import { guides, symbols } from "./guide";
import { Flow } from "./Flow";
import { cases, modelNotes, intuition } from "./stories";
import { useRef, useLayoutEffect, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import katex from "katex";
import "katex/dist/katex.min.css";
import "./style.css";
import { Scene } from "./Scene";
import { usePlayer, lessons, phases, equations, model, hints } from "./store";
const update = usePlayer.setState;
const pad = (n: number) => String(n).padStart(2, "0");
function Lab() {
  const {
    lesson: i,
    step: s,
    playing,
    speed,
    inputs,
    done,
    move,
    revision,
  } = usePlayer();
  const [
    name,
    question,
    why,
    label,
    initial,
    max,
    ,
    calc,
    rule,
    link,
    test,
    choices,
    reason,
    min = 1,
    stride = 1,
  ] = lessons[i];
  const power = stride === "power",
    x = inputs[i] ?? initial;
  const [formula, meaning] = rule.split("|");
  const work = calc(x);
  const story = cases[i];
  const architecture = s === 0 || s === 5;
  const guide = guides[i];
  const headings = [
    guide[0],
    question,
    "Follow each operation",
    "What do the symbols mean?",
    "Try a different input",
    "How this connects to an LLM",
  ];
  const explanation = symbols[i];
  const other = power
    ? x === max
      ? x / 2
      : x * 2
    : x === max
      ? x - Number(stride)
      : x + Number(stride);
  const descriptions = [
    story[0] + " · " + name,
    why,
    hints[i],
    explanation,
    guide[4],
    guide[5],
  ];
  const rows = [
    story.slice(2, 5),
    [story[8], why, hints[i]],
    work,
    work,
    work,
    model[i](x),
  ][s].slice(0, 3);
  const [answer, setAnswer] = useState<number | null>(null);
  const [cursor, setCursor] = useState({ revision, beat: 0 });
  const beat = cursor.revision === revision ? cursor.beat : 0;
  const [ended, setEnded] = useState(-1);
  const [voice, setVoice] = useState(false);
  const [notice, setNotice] = useState("");
  const [category, setCategory] = useState("All");
  const canSpeak =
    "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const cue =
    s < 2
      ? rows[beat]
      : s === 5
        ? [guide[5], modelNotes[i], "The model example gives"][beat] +
          " " +
          rows[beat]
        : (s === 3 && beat === 0 ? explanation + " " : "") +
          guide[beat + 1] +
          " " +
          rows[beat];
  const [single, setSingle] = useState(-1);
  const [take, setTake] = useState(0);
  const playLine = (j: number) => {
    setSingle(revision);
    setCursor({ revision, beat: j });
    setTake((v) => v + 1);
    setEnded(-1);
    update({ playing: true });
  };
  const narration = (s === 0 && beat === 0 ? headings[0] + " " + cue : cue)
    .replaceAll("×", " times ")
    .replaceAll("÷", " divided by ")
    .replaceAll("²", " squared ")
    .replaceAll("→", " then ")
    .replaceAll("−", " minus ")
    .replaceAll("≈", " approximately ")
    .replaceAll("log₂", "log base two ");
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const speechDone = useRef(true);
  const advance = () => {
    if (beat < 2 && single !== revision)
      setCursor({ revision, beat: beat + 1 });
    else {
      update({ playing: false });
      setEnded(revision);
    }
  };
  useLayoutEffect(() => {
    setAnswer(null);
  }, [revision]);
  useLayoutEffect(() => {
    const duration = Math.max(4, narration.split(/\s+/).length * 0.38 + 1);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          if (speechDone.current) advance();
        },
      });
      timeline.current = tl;
      tl.fromTo(
        "#elapsed",
        { scaleX: beat / 3 },
        { scaleX: (beat + 1) / 3, duration, ease: "none" },
        0,
      );
      if (reduced) return;
      if (architecture) {
        const path = document.querySelectorAll<SVGPathElement>(".route")[beat];
        const chips = document.querySelectorAll(".courier");
        const dist = path.getTotalLength(),
          travel = { v: 0 };
        tl.to(
          travel,
          {
            v: 1,
            duration: duration * 0.87,
            ease: "power1.inOut",
            onUpdate: () => {
              chips.forEach((chip, j) => {
                const fraction = Math.max(
                  0,
                  Math.min(1, travel.v * 1.24 - j * 0.12),
                );
                const pt = path.getPointAtLength(dist * fraction);
                chip.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
              });
            },
          },
          0,
        );
        tl.to(path, { strokeDashoffset: -66, duration, ease: "none" }, 0);
      } else {
        const card = document.querySelectorAll(".card")[beat];
        tl.fromTo(
          card,
          { y: -9, opacity: 0.45 },
          { y: 0, opacity: 1, duration: 0.58, immediateRender: false },
          0,
        );
        if (beat === 0) {
          tl.from(
            ".piece",
            {
              opacity: 0.35,
              y: -16,
              stagger: 0.12,
              duration: 0.65,
              ease: "back.out(1.6)",
              immediateRender: false,
            },
            0,
          );
          if (i === 0)
            tl.to(
              ".steam",
              { y: -6, opacity: 0.3, duration: 0.85, yoyo: true, repeat: 0 },
              0,
            );
          if (i === 9 || i === 11)
            tl.fromTo(
              ".curve",
              { strokeDasharray: 400, strokeDashoffset: 400 },
              { strokeDashoffset: 0, duration: 1.7, immediateRender: false },
              0,
            );
        }
        if (i === 0 && beat === 1 && s !== 1) {
          tl.to(
            ".priceChip",
            { opacity: 1, y: 45, duration: 0.45, stagger: 0.1 },
            0,
          );
          tl.to(
            ".priceChip",
            {
              x: (j: number) => (j - (x - 1) / 2) * 38,
              y: 150,
              stagger: 0.12,
              duration: 0.85,
              ease: "power2.inOut",
            },
            1,
          );
          tl.to(".priceChip", { opacity: 0, duration: 0.4 }, 2.6);
        }
        if (beat < 2)
          tl.fromTo(
            document.querySelectorAll(".packet")[beat],
            { opacity: 1, y: 0 },
            { y: 30, duration: 0.8, immediateRender: false },
            duration - 0.8,
          );
      }
    });
    return () => ctx.revert();
  }, [revision, beat, reduced, take]);
  useLayoutEffect(() => {
    let current = true;
    const tl = timeline.current!;
    const speak = playing && voice && canSpeak;
    speechDone.current = !speak;
    let watchdog: number | undefined;
    if (speak) {
      const u = new SpeechSynthesisUtterance(narration);
      u.lang = "en-US";
      u.rate = Math.min(speed, 1.6);
      const finish = (failed: boolean) => {
        if (!current || speechDone.current) return;
        speechDone.current = true;
        clearTimeout(watchdog);
        if (failed) {
          setNotice("Voice unavailable. Follow the highlighted captions.");
          setVoice(false);
        }
        if (!failed && tl.progress() === 1) advance();
      };
      u.onend = () => finish(false);
      u.onerror = () => finish(true);
      watchdog = window.setTimeout(
        () => finish(true),
        Math.max(12000, narration.length * 160),
      );
      try {
        speechSynthesis.speak(u);
      } catch {
        finish(true);
      }
    }
    tl.timeScale(speed).paused(!playing);
    if (playing && !speak && tl.progress() === 1) advance();
    return () => {
      current = false;
      clearTimeout(watchdog);
      if (speak) speechSynthesis.cancel();
    };
  }, [playing, speed, voice, revision, beat, reduced, take]);
  useEffect(() => {
    const hide = () => {
      if (document.hidden) update({ playing: false });
    };
    document.addEventListener("visibilitychange", hide);
    return () => document.removeEventListener("visibilitychange", hide);
  }, []);
  const open = () => {
    update({ playing: false });
    dialog.current?.showModal();
  };
  const jump = (j: number) => {
    move(j, 0);
    dialog.current?.close();
    window.scrollTo(0, 0);
  };
  return (
    <>
      <header>
        <div className="wrap flex items-center gap-3 flex-wrap">
          <strong>
            <b>∑</b> LLM Math Lab
          </strong>
          <button onClick={open}>Lessons</button>
          <span className="ml-auto text-sm">{done.length} / 12 passed</span>
          <button
            onClick={() => {
              update({ inputs: { ...inputs, [i]: initial } });
              move(i, 0);
            }}
          >
            Restart
          </button>
        </div>
      </header>
      <main className="wrap">
        <div className="row">
          <small>MODULE 01　 /　 MATH FOUNDATIONS</small>
          <small>LESSON {pad(i + 1)} / 12</small>
        </div>
        <h1>{name}</h1>
        <nav aria-label="Learning stages">
          {phases.map((p, j) => (
            <button
              key={p}
              aria-current={j === s ? "step" : undefined}
              onClick={() => move(i, j)}
            >
              {pad(j + 1)}　{p}
            </button>
          ))}
        </nav>
        <div className="panes">
          <section>
            <div className="row">
              <small>●　{architecture ? "SYSTEM FLOW" : "VISUAL LAB"}</small>
              <button
                disabled={!canSpeak}
                aria-pressed={voice}
                onClick={() => {
                  setNotice("");
                  setVoice(!voice);
                }}
              >
                {canSpeak ? (voice ? "Voice on" : "Voice off") : "Captions"}
              </button>
              <button
                aria-label="Playback speed"
                onClick={() =>
                  update({
                    speed:
                      speed === 1
                        ? 1.5
                        : speed === 1.5
                          ? 2
                          : speed === 2
                            ? 0.75
                            : 1,
                  })
                }
              >
                {speed}×
              </button>
            </div>
            <div data-beat={beat}>
              {architecture ? (
                <Flow
                  key={revision + "-" + beat + "-" + take}
                  i={i}
                  x={x}
                  inside={s === 5}
                  beat={beat}
                  rows={rows}
                />
              ) : (
                <Scene
                  key={revision}
                  i={i}
                  s={s}
                  rows={s === 1 ? intuition[i] : rows}
                  x={x}
                />
              )}
            </div>
            {notice && <div>{notice}</div>}
            <div className="row slider" hidden={s < 2 || s === 5}>
              <label htmlFor="slider">{label}</label>
              <input
                id="slider"
                type="range"
                min={power ? 0 : min}
                max={power ? 5 : max}
                step={power ? 1 : stride}
                value={power ? Math.log2(x) : x}
                aria-valuetext={String(x)}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  update({ inputs: { ...inputs, [i]: power ? 2 ** v : v } });
                  move(i, s);
                }}
              />
              <output>{x}</output>
            </div>
            <div className="row track">
              {phases.map((p, j) => (
                <button
                  key={p}
                  title={p}
                  aria-label={p}
                  aria-current={s === j ? "step" : undefined}
                  onClick={() => move(i, j)}
                >
                  <span className={j < s ? "past" : ""}>
                    {s === j && <em id="elapsed" />}
                  </span>
                </button>
              ))}
            </div>
            <div className="row controls">
              <button disabled={!s} onClick={() => move(i, s - 1)}>
                ← Prev
              </button>
              <button
                className="play"
                data-playing={playing}
                onClick={() =>
                  ended === revision
                    ? move(i, s, true)
                    : update({ playing: !playing })
                }
              >
                {ended === revision ? "↺ Replay" : playing ? "Ⅱ Pause" : "Play"}
              </button>
              <button disabled={s === 5} onClick={() => move(i, s + 1)}>
                Next →
              </button>
            </div>
          </section>
          <article aria-live="polite">
            <motion.div
              key={revision}
              initial={reduced ? false : { opacity: 0.55, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <small>
                STEP {pad(s + 1)} / 06　·　{phases[s].toUpperCase()}
              </small>
              <h2>{headings[s]}</h2>
              {s !== 1 && <p>{descriptions[s]}</p>}
              {s === 4 && (
                <div className="compare">
                  <strong>{label}</strong>
                  <p>
                    At {x} → {work[2]}
                    <br />
                    At {other} → {calc(other)[2]}
                  </p>
                  <button
                    onClick={() => {
                      update({ inputs: { ...inputs, [i]: other } });
                      move(i, s);
                    }}
                  >
                    Try {other}
                  </button>
                </div>
              )}
              {s === 3 && (
                <div
                  className="formula"
                  aria-label={formula}
                  dangerouslySetInnerHTML={{
                    __html: katex.renderToString(equations[i]),
                  }}
                />
              )}

              <div className="instructions">
                Play stops at the end of this stage. Select any line to hear or
                watch just that step.
              </div>
              <aside>
                <small>
                  {s === 5
                    ? "MODEL EXAMPLE"
                    : s === 0
                      ? "GUIDED WALKTHROUGH"
                      : s === 1
                        ? "INTUITION"
                        : "LIVE CALCULATION"}
                </small>
                {rows.map((t, j) => (
                  <button
                    key={j}
                    onClick={() => playLine(j)}
                    className={"line " + (j === beat ? "lit" : "")}
                  >
                    <span>{pad(j + 1)}</span>
                    <div>
                      {s >= 2 && s <= 4 && (
                        <div className="guide">{guide[j + 1]}</div>
                      )}
                      {t}
                    </div>
                  </button>
                ))}
                {s === 5 && <p className="tip">{modelNotes[i]}</p>}
                {(s === 3 || s === 4) && work[3] && (
                  <p className="tip">{work[3]}</p>
                )}
              </aside>
              {s === 5 && (
                <>
                  {" "}
                  <h3>Quick check</h3>
                  <p>{test}</p>
                  {choices.map((_, j) => {
                    const n = (j + i + 1) % 3;
                    return (
                      <button
                        key={n}
                        className={
                          "answer " + (answer === n ? (n ? "miss" : "hit") : "")
                        }
                        onClick={() => {
                          setAnswer(n);
                          if (!n && !done.includes(i))
                            update({ done: [...done, i] });
                        }}
                      >
                        {choices[n]}
                      </button>
                    );
                  })}
                  {answer !== null && (
                    <p>
                      {answer ? "Try again. " : "Correct! "}
                      {reason}
                    </p>
                  )}
                </>
              )}
            </motion.div>
          </article>
        </div>
        <footer className="row">
          <button disabled={!i} onClick={() => jump(i - 1)}>
            ← Previous lesson
          </button>
          <button onClick={() => (i === 11 ? open() : jump(i + 1))}>
            {i === 11 ? "All lessons" : lessons[i + 1][0] + " →"}
          </button>
        </footer>
      </main>
      <dialog ref={dialog}>
        <button className="float-right" onClick={() => dialog.current?.close()}>
          Close
        </button>
        <h2>Module 01</h2>
        <label>
          Engineering scenarios{" "}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {["All", ...new Set(cases.map((c) => c[0]))].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        {lessons.map(
          ([n], j) =>
            (category === "All" || cases[j][0] === category) && (
              <button
                className={"answer " + (i === j ? "hit" : "")}
                key={j}
                onClick={() => jump(j)}
              >
                {pad(j + 1)}　{n} {done.includes(j) ? "✓" : ""}
                <br />
                <small>
                  {cases[j][0]} · {cases[j][1]}
                </small>
              </button>
            ),
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Lab />);
