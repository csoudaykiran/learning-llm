# LLM Math Lab

This review branch contains the new Number Systems → Intuition experience and the original course. Open Settings → Open legacy course, or visit `#/legacy`. The earlier prototypes have been retired. Automatic Vercel Git deployments are disabled in this branch.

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
