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
  const work = calc(x),
    rows = (s === 4 ? model[i](x) : work).slice(0, 3);
  const [answer, setAnswer] = useState<number | null>(null);
  const [beat, setBeat] = useState(0);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const title = [
    question,
    "Follow the numbers",
    "Read the rule",
    "What changes?",
    "Inside a language model",
    test,
  ][s];
  const body = [
    why,
    work[3] || hints[i],
    meaning +
      ([
        " T means the total price.",
        "",
        "",
        "",
        "",
        "",
        " Here μ means the mean and x is one observation.",
        "",
        " R means rain and C means clouds.",
      ][i] || ""),
    "Predict the result first. Then change “" +
      label +
      "” and compare the calculation with your prediction.",
    link,
    "Pick an answer below. The diagram shows your practice example, which may use different numbers.",
  ][s];
  const duration = Math.max(10, body.split(/\s+/).length * 0.35 + 5);
  useLayoutEffect(() => {
    setBeat(0);
    setAnswer(null);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          if (s < 5) move(i, s + 1, true);
        },
      });
      timeline.current = tl;
      tl.fromTo(
        "#elapsed",
        { scaleX: 0 },
        { scaleX: 1, duration, ease: "none" },
        0,
      );
      if (!reduced) {
        tl.from(
          ".piece",
          {
            immediateRender: false,
            y: -22,
            opacity: 0.25,
            stagger: 0.11,
            duration: 0.58,
            ease: "back.out(1.6)",
          },
          0,
        );
        if (i === 0 && s !== 4)
          tl.fromTo(
            ".steam",
            { immediateRender: false, y: 5, opacity: 0.2 },
            { y: -5, opacity: 0.95, repeat: 5, yoyo: true, duration: 1.1 },
            0,
          );
        if ((i === 9 || i === 11) && s !== 4)
          tl.fromTo(
            ".curve",
            {
              immediateRender: false,
              strokeDasharray: 400,
              strokeDashoffset: 400,
            },
            { immediateRender: false, strokeDashoffset: 0, duration: 1.2 },
            0,
          );
      }
      if (!reduced && i === 0 && s !== 4) {
        tl.fromTo(
          ".priceChip",
          { immediateRender: false, opacity: 0, y: 0 },
          { opacity: 1, y: 40, stagger: 0.17, duration: 0.4 },
          1.25,
        );
        tl.to(
          ".priceChip",
          {
            x: (j: number) => (j - (x - 1) / 2) * 38,
            y: 150,
            stagger: 0.13,
            duration: 0.72,
            ease: "power2.inOut",
          },
          duration / 3 - 1.2,
        );
        tl.to(
          ".priceChip",
          { opacity: 0, duration: 0.22 },
          duration / 3 + 0.25,
        );
      }
      const cards = document.querySelectorAll(".card"),
        dots = document.querySelectorAll(".packet");
      cards.forEach((el, j) => {
        const at = (j * duration) / 3;
        tl.call(() => setBeat(j), [], at);
        if (!reduced) {
          tl.fromTo(
            el.querySelector("rect"),
            { immediateRender: false, stroke: "#ffbd80", strokeWidth: 3 },
            {
              immediateRender: false,
              strokeWidth: 1,
              stroke: j === 2 ? "#74e7c2" : "#3c606d",
              duration: duration / 3,
            },
            at,
          );
          if (j)
            tl.fromTo(
              dots[j - 1],
              { immediateRender: false, y: 0, opacity: 1 },
              {
                immediateRender: false,
                y: 30,
                duration: 0.58,
                ease: "power1.inOut",
              },
              at - 0.58,
            ).set(dots[j - 1], { opacity: 0 }, at);
          tl.fromTo(
            el,
            { immediateRender: false, opacity: 0.5, y: -5 },
            { immediateRender: false, opacity: 1, y: 0, duration: 0.48 },
            at,
          );
        }
      });
      tl.timeScale(speed);
      if (playing) tl.play();
    });
    return () => ctx.revert();
  }, [revision, reduced]);
  useLayoutEffect(() => {
    timeline.current?.timeScale(speed).paused(!playing);
  }, [playing, speed]);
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
        <div className="panes">
          <section>
            <div className="row">
              <small>●　VISUAL LAB</small>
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
            <Scene key={revision} i={i} s={s} rows={rows} x={x} />
            <div className="row slider">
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
                  s === 5 ? move(i, 0, true) : update({ playing: !playing })
                }
              >
                {s === 5 ? "↺ Replay" : playing ? "Ⅱ Pause" : "Play"}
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
              <h2>{title}</h2>
              <p>{body}</p>
              {s === 2 && (
                <div
                  className="formula"
                  aria-label={formula}
                  dangerouslySetInnerHTML={{
                    __html: katex.renderToString(equations[i]),
                  }}
                />
              )}
              {s !== 5 ? (
                <aside>
                  <small>
                    {s === 4
                      ? "MODEL EXAMPLE"
                      : s === 0
                        ? "YOUR EXAMPLE"
                        : "LIVE CALCULATION"}
                  </small>
                  {rows.map((t, j) => (
                    <div
                      key={j}
                      className={"line " + (j === beat ? "lit" : "")}
                    >
                      <span>{pad(j + 1)}</span>
                      {t}
                    </div>
                  ))}
                  {s === 0 && <p className="tip">{hints[i]}</p>}
                </aside>
              ) : (
                <>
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
        {lessons.map(([n], j) => (
          <button
            className={"answer " + (i === j ? "hit" : "")}
            key={j}
            onClick={() => jump(j)}
          >
            {pad(j + 1)}　{n} {done.includes(j) ? "✓" : ""}
          </button>
        ))}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Lab />);
