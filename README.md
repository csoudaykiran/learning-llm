# AI Atlas study and LLM Math Lab rebuild guide

**Research branch · 19 December 2026** · Based on [the Intuition review](https://github.com/csoudaykiran/learning-llm/commit/5259a4fbe130e1043b6b17fee4ae2fb4fe83ccad). The runnable site below is still the previous prototype. This branch adds a specification and an executable example for a future original lesson player. No player or legacy changes.

| Read in order | What it answers |
| --- | --- |
| [1. Evidence and stack](docs/atlas/01-evidence.md) | What could we verify about AI Atlas? What should we build with? |
| [2. Player walkthrough](docs/atlas/02-player.md) | What does a learner see and do in each of the eight scenes? |
| [3. Architecture](docs/atlas/03-architecture.md) | How do we connect content, a clock, diagrams, narration, captions and progress? |
| [4. First lesson](docs/atlas/04-storyboard.md) | How do we teach an absolute beginner why 0.73 can change in memory? |
| [5. Build and review](docs/atlas/05-delivery.md) | What do we implement first and how do we know it teaches the idea? |
| [Lesson data](docs/atlas/lesson.json) · [Reference model](docs/atlas/model.mjs) · [Tests](docs/atlas/check.test.mjs) | What exact state should the player render at a given moment? |

Run `node --test docs/atlas/check.test.mjs` from the repository root with Node 22.12+. No installation or network is required for these specification checks. They test the proposed example, not a deployed website.

**First implementation milestone** — one complete, narrated, reversible lesson from 1.1. Review with beginners before expanding. The public reference informed the behavior. All example content and code here are original.

---

## Existing LLM Math Lab prototype

The inherited app contains the new Number Systems → Intuition experience and the original course. Open Settings → Open legacy course, or visit `#/legacy`. The earlier prototypes have been retired. Automatic Vercel Git deployments are disabled in this branch.

## Run locally

Use Node 22.12+ and npm in the repository root.

```sh
npm ci
npm run dev
```

Open the local URL that Vite prints. The default screen starts lesson 1.1. Use Learning path to switch lessons on smaller screens.

## Review the six lessons

Explore opens with a problem, then walks through a solution. Pause or select a numbered step to study one frame. Moving a slider pauses playback. Choose Notebook for an explanation and an interactive figure. Quick checks record correct answers for the current visit only. Legacy storage is separate.

1. What Are Number Systems? Zoom in on a number line, then compare finite grids.
2. Why Number Systems Matter for AI. Fit 70 billion raw weights into a memory budget.
3. The Precision-Efficiency Frontier. Round a weight and test an error threshold.
4. Levels of Number System Usage in LLMs. Follow a mixed-precision training example into inference.
5. Historical Timeline. Scrub through selected milestones.
6. The Role of Hardware. Compare theoretical dense peak arithmetic rates.

Adapted from [RiazML, Math for LLMs, Number Systems §1](https://github.com/RiazML/math-for-llms/blob/master/01-Mathematical-Foundations/01-Number-Systems/notes.md#1-intuition) under the [MIT license](REFERENCE-LICENSE.txt). Memory estimates exclude overhead. Peak rates are illustrative, not measured speedups.

## Checks

Run `npm test` and `npm run build`. The latter also writes a standalone `dist/demo.html`. For browser checks run `npx playwright install chromium` and `npm run test:ui` after building. Files under docs describe the legacy course.
