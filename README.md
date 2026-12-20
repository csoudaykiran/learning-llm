# Chitti · Session 01 review

Working branch `chitti-session-01` from main at 9b4f467. [Private review](https://chitti-number-lab-66250.starrychipmunk128.chatgpt.site) · [Lesson source](public/chitti/index.html) · [Atlas research](https://github.com/csoudaykiran/learning-llm/tree/reverseenginnerd-atlas/docs/atlas) · [Section 1 reference](https://github.com/RiazML/math-for-llms/blob/master/01-Mathematical-Foundations/01-Number-Systems/notes.md#1-intuition)

**Resume here.** Read this section and inspect public/chitti/index.html before editing. Await learner review of Intuition before adding Session 02. Preserve the original floating robot, illustrated landscape, scene rail, reversible timeline and on-demand notes. The earlier README below describes the inherited app.

## Run and maintain

Open public/chitti/index.html directly or serve public with python3 -m http.server 8000 -d public and visit /chitti/. Vite copies public unchanged. The bare site root redirects to this lesson. Use /?classic to see the inherited app. Existing hash links still work. Private Sites copy uses the same HTML as dist/index.html. Sync it separately after changes.

The scenes array holds titles, two caption cues and study notes. go selects the scene. frame drives captions and paint draws the current calculation. Manual controls pause playback. Replay returns to the guided demonstration. Narration uses optional browser speech. Local storage chitti.session1.v1 records position and completed scene indices. Bump the key or migrate if reordering. Next or playback end credits scenes 1–9. Scene 10 requires a correct answer.

## Review log · 20 December 2026

- Adapted the story into ten scenes from infinity to hardware and a mixed precision challenge. The opening combines the introduction and midpoint exercise. The grids and decimal updates are simplified examples.
- Browser walkthrough covered all scenes, midpoint 1.25, incorrect and correct feedback and reload at 10/10. Slider playback was adjusted afterward and syntax checked. Recheck touch layouts, timeline interaction and voice availability on target devices. Full inherited npm suite not run.
- For review, ask a beginner why four bits give 16 codes, why 0.004 disappears and which operations need extra precision. Record feedback here with each follow-up commit.

---

# LLM Math Lab • Number Systems

## New Chapter → Module → Session review

**Chapter 01: Mathematical Foundations → Module 01: Number Systems → Session 01: Intuition** is the only active redesigned session. It contains six conceptual scenes, each with a question, why it matters, a numerical visual, controls **below the animation**, and a frame scrubber that moves backward or forward.

[Read the actual hierarchy and review checklist](chapters/01-mathematical-foundations/01-number-systems/01-intuition/README.md).

Open the live application at [learning-llm-five.vercel.app](https://learning-llm-five.vercel.app/#/chapter/01/module/01/session/01-intuition).

Earlier design: the numbered nine-scene prototype remains addressable at `#/chapter/01/1.1`; the original ten-lesson course and Mini Transformer remain at `#/legacy`. Both are preserved for comparison. Their existing progress is unaffected.

## Run locally

From the main branch of an existing checkout with Node.js 22.12 or later and npm installed, run

```sh
git pull --ff-only origin main
npm ci
npm run dev
```

Open the URL printed by Vite, usually http://localhost:5173. Stop with Ctrl+C. For a first checkout, clone https://github.com/csoudaykiran/learning-llm and enter the learning-llm folder before installing. The reviewer ZIP also contains demo.html, which runs offline when opened directly.

## Teaching path

[Number Systems](docs/CURRICULUM.md) contains ten sessions followed by the Mini transformer. Make a prediction, explore the three synchronized views, meet the challenge and pass a reasoning check. Earlier completion credit is preserved on the same browser origin. The app restores inputs, steps, selected views and progress locally.

Read [Learning design](docs/LEARNING_DESIGN.md), [Mathematics](docs/MATHEMATICS.md), [Architecture](docs/ARCHITECTURE.md), [Testing](docs/TESTING.md) and [Changes](CHANGELOG.md).

## Deployment

Use the Vite preset with npm ci, npm run build and dist as the output directory. Open /demo.html to access the downloadable single-file version.

## Real model and practice model

The practice model fixes two background scores and isolates the score for cat. It uses one simplified attention head and one scalar feed-forward calculation. The real panel shows recorded measurements for the exact text “The cat sat” with no added starting token. GPT-2 token IDs are 464, 3797 and 3332. The latter two include leading spaces.

The full GPT-2 small checkpoint is not bundled. The app reads src/gpt.json. To reproduce it, download model.safetensors from [GPT-2](https://huggingface.co/openai-community/gpt2) and run the following with Python 3.11+ and NumPy.

```sh
python tools/extract.py /path/to/model.safetensors
```

The script verifies the checkpoint SHA-256, reads the first three embedding coordinates and computes layer 0, head 0 attention using token and position embeddings, layer normalization, learned query and key projections, causal masking and softmax. This is a fixed example. No user text or API key is sent anywhere.

## Verification

```sh
npm test
npm run build
npx playwright install chromium
npm run test:ui
```

The production build writes dist/demo.html. The UI suite starts its own preview. GitHub Actions runs both suites. Read meta/status.json before continuing.
