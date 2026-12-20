# Chitti and the Infinite World of Numbers

**Session 01 • Number Systems • Intuition • Story review v5**

Resume on `chitti-session-01` from main 9b4f467. The user wants review before Session 02. No Vercel publishing. vercel.json disables Git deployments for this branch. The previously hosted ChatGPT Site is an older version. Do not use it to evaluate this revision.

[Open lesson source](public/chitti/index.html) · [Atlas research](https://github.com/csoudaykiran/learning-llm/tree/reverseenginnerd-atlas/docs/atlas) · [Curriculum reference](https://github.com/RiazML/math-for-llms/blob/master/01-Mathematical-Foundations/01-Number-Systems/notes.md#1-intuition)

Download public/chitti/index.html and open in a modern browser, or run `python3 -m http.server 8000 -d public` then visit /chitti/. Vite copies public unchanged. The bare root redirects here. /?classic and inherited hash routes remain.

## Review v5 • 20 December 2026

Continue from fa71711 on this branch. Open Chitti-Session-01-v5.html or the matching public/chitti/index.html. Wait for beginner feedback before Session 02. Keep Vercel disabled.

- Give Chitti a reason to choose a format before explaining it. In Chapter 4, a sensor reads 23 cm. Four bits allow sixteen codes. The first map assigns 10 cm per gap, so 0010 selects mark 2 and reads back as 20 cm. Disconnecting the sensor reveals the lost 3 cm.
- The second map reads back 24 cm for that wave but misses the 110 cm wave by 10 cm. Experiment with both maps, then follow the same example into the ruler, weights and closing scene. Keep the distinction between measurement, saved bits and decoded height explicit.
- Play once for continuous playback across 11 chapters and 58 steps. Selecting a chapter starts it. Step navigation previews and holds. Replay stays on one step. Experiments pause for exploration. New progress key `chitti.session.v5` preserves v4 history separately.
- Chrome tests at 390 and 1366 px sampled 464 frames total, simulated all step and chapter boundaries, and checked 13 quiz locks, wave calculations and caption changes. Speech input was checked with a stub. Real audio, Safari and physical phones still need review.
- Next learner check — can someone explain why 21 and 23 cm produce the same four bits on the first map?

## Review v4 • 20 December 2026

Review Chitti-Session-01-v4.html or the matching public/chitti/index.html at 4ed6cdb. Keep Session 02 paused until feedback. Continue editing this self-contained file on this branch. Keep Vercel disabled.

- Six curriculum subsections span 11 story chapters, 55 steps and 13 quick checks. Chapter 6 introduces number formats with optional bit details. Chapter 7 covers memory. Version 4 stores progress separately under `chitti.session.v4` because chapter and quiz indices changed.
- At 0:19 the question in the scene, caption and speech all use the same dialogue. Manual navigation runs a 2.5-second animation and holds. Play advances the chapter. Speech completion can extend a step. Reduced motion skips the preview.
- Compare two rulers with the same bit budget, inspect three distributions and adjust the learning rate. Read story gives each chapter a prose introduction. Solved checks stay highlighted and locked.
- Chrome review at 390 and 1366 pixels sampled four frames per step for caption agreement, invalid values, horizontal overflow and overlapping SVG text. Also checked the 0:19 speech input with a stub, final hold, quiz locks, optional float details, 35 GB against 24 GB and the learning-rate control.
- Next review should listen to actual device voices during playback and seeking, and check Safari and physical phones. Earlier notes below describe previous builds.

## Review v3 • 20 December 2026

Continue from the two beginner reviews on this branch. Test public/chitti/index.html locally. Keep Vercel disabled and wait for reviewer feedback before Session 02. Downloadable review build Chitti-Session-01-v3.html matches the lesson file.

- Ten chapters, 55 steps. The engineer and Chitti follow sky → ID 42 → example input 2. Stones become ruler marks, weights introduce the format explorer, and Chapter 7 now derives +0.004 before Chapter 8 rounds it away.
- Play is opt-in. Next and Previous navigate paused. Replay plays a single step. Space toggles playback outside form controls, arrows navigate. The timeline and Read story use the chapters array. Browser speech is optional and may vary by device.
- Try it sits under the diagram. Small screens focus the SVG on the math after the opening. The bit counter, symmetric stones, ruler, format comparison, memory capacity, gradient, three crowds, rounding, timeline and GPU model are in draw(). The GPU ticks and distributions are illustrative.
- Progress key chitti.session.v3 stores location, chapter endings and solved checks separately. It leaves v2 progress untouched because the chapter order changed. Nine chapter checks plus three final questions use shuffled answers.
- QA in Chrome at 390 and 1366 CSS pixels sampled four times per cue (440 frames total), checked captions, finite diagram values, text collisions and horizontal overflow. Verified switch and quiz actions and story table. Reduced background contrast after the visual pass. Syntax checked the final export. Physical phone, narration and inherited app suite remain unverified.
- Next review should test whether beginners can predict where the workshop correction goes, explain FP16 overflow, and distinguish raw storage from total memory.

## Historical context • v2

## Decisions and handoff • 20 December 2026

The first version condensed the story into short demos and lost the lab dialogue. The user asked to restore the supplied narrative, animate characters, move numerical information between components and keep each explanation synchronized. Preserve these choices.

- Read story contains the adapted manuscript. The chapters array breaks the ten chapters into 50 cues. Each row contains speaker, action, dialogue and explanation.
- One logical clock drives render, actors, draw, captions, step list and timeline. Play runs a chapter. Selecting a step plays only that cue. Manual experiments pause. Speech uses browser synthesis and can drift or restart on seek. No recorded soundtrack.
- Preserve the lab opening, then infinity, bits, stones, four trade-offs, memory, lost corrections, three rooms, hardware history and return to the lab. The grids are illustrative. The worked training example connects the 0.004 lost update to the weight correction.
- chitti.story.v2 stores the current chapter and step, chapters reaching the end and final answer success separately. Earlier progress is untouched.
- Browser walkthrough covered ten chapter openings, lookup, rounding, gradient and challenge. After playback refinements a Node smoke test sampled four positions in each of 50 cues for caption consistency and invalid diagram values. Recheck mobile legibility, speech timing, and keyboard controls on target devices. Inherited npm tests not run.
- Next review with a beginner. Check whether they can explain why the 0.004 disappears and trace the correction back to the library. Record user feedback here before extending the course.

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
