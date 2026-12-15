# LLM Math Lab • Module 1

Twelve interactive lessons introduce math for large language models, from counting tokens to the chain rule. Each lesson has six steps, a live input, a simplified model example and a quiz.

## Reviewer demo

Extract the reviewer ZIP and double-click **demo.html** in a modern browser. Everything needed for the demo is embedded, including math fonts. No installation, API key or internet connection is required. The GitHub source archive requires the build steps below.

1. Press Play. Follow the $3 labels from the cups to the sum and watch the highlighted row on the right.
2. Pause and drag Cups to 4. The price updates to $12. Input changes and manual jumps pause playback.
3. Select the fifth timeline segment to see how four messages of three tokens each use twelve tokens. These numbers illustrate the math. No live model runs.
4. Answer the check, refresh and open Lessons to see saved progress. Try Conditional probability and Chain rule next.

## Develop locally

Install Node.js 22.12+ (22 LTS recommended) with npm. From the extracted project folder, or after cloning https://github.com/csoudaykiran/learning-llm and changing into learning-llm, run

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite, usually http://localhost:5173/. Stop with Ctrl+C. Run npm ci again when the lockfile changes. The source index.html needs Vite.

To continue progress from the older Python server, stop that server and use `npm run dev -- --host 127.0.0.1 --port 8000 --strictPort` if that was the previous address. Browser storage belongs to the exact browser profile and origin. File storage varies by browser. Restart resets the current lesson and input, keeping passed checks.

## Build and verify

```sh
npm test
npm run build
npx playwright install chromium
npm run test:ui
npm run preview
```

The build type-checks the app, creates dist/ and generates dist/demo.html for offline review. The UI suite starts its own preview server. GitHub Actions runs the build, math and Chromium tests on pushes and pull requests.

## How the animation works

- React and TypeScript render the two panels. Zustand holds the selected lesson, step, inputs and playback state. Tailwind CSS and responsive styles stack the panels on smaller screens.
- src/Scene.tsx draws SVG pictures. D3 scales map values to chart heights and tangent positions. GSAP animates objects, connecting dots and calculation cards. Its timeline cues the matching explanation in src/main.tsx. Motion transitions the reading panel. Reduced-motion mode skips object movement.
- KaTeX renders equations. lessons/basic.js contains calculations, questions and model examples. src/store.ts holds the typed lesson interface, hints and shared state.
- package.json and package-lock.json record npm requirements. No Python packages are needed. Read meta/status.json before continuing development.
