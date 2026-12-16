# LLM Math Lab • Module 1

Twelve interactive lessons introduce math for large language models, from counting tokens to the chain rule. Each lesson has six steps, a live input, a simplified model example and a quiz.

## Reviewer walkthrough

After starting the app, open Lessons. Filter the 12 math lessons by engineering scenario. LLMs, agents, Model Context Protocol (MCP), Azure, security, MLOps and advanced AI are illustrated with local simulations. These examples require no credentials or live services.

1. Open Numbers and variables. Click **Voice off** to enable optional browser narration, then **Play**. Watch a chat request travel to the token counter and return with the result. The moving envelope and dots illustrate data flow. Their count does not represent the token count.
2. **Intuition** uses cups of coffee. **Visual explanation** moves the prices into the calculation. **Mathematics** connects the numbers to the formula.
3. In **Playground**, set Cups to 4. The result changes to $12. Input changes and stage jumps pause playback. Press Play to continue.
4. Select **LLM application**. Four example messages with three tokens each use twelve tokens. Answer the check below the explanation. Refresh to verify saved progress.

Play runs one stage and stops. Select a numbered explanation to play just that line. Replay runs the current stage again. Use Next when ready. In Playground, compare two inputs and select Try to switch between them. Voice uses the Web Speech API and depends on browser and device support. Some voices require network access. Pause stops the current utterance, and resume reads that cue again. Captions remain available if speech fails. For motion sensitivity, enable reduced motion in the OS.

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
- src/Flow.tsx renders the request and response paths. src/stories.ts holds engineering scenarios and analogies. src/guide.ts explains symbols, each operation, the effect of changing the input and the model connection for each lesson. src/Scene.tsx draws SVG pictures. D3 scales map values to chart heights and tangent positions. GSAP animates objects, connecting dots and calculation cards. Its timeline cues the matching explanation in src/main.tsx. Motion transitions the reading panel. Reduced-motion mode skips object movement.
- KaTeX renders equations. lessons/basic.js contains calculations, questions and model examples. src/store.ts holds the typed lesson interface, hints and shared state.
- package.json and package-lock.json record npm requirements. No Python packages are needed. Read meta/status.json before continuing development.
