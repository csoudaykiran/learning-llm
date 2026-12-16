# Mathematics for LLMs

Chapter 1 follows the [Mathematical Foundations README](https://github.com/RiazML/math-for-llms/tree/main/01-Mathematical-Foundations). These short original lessons introduce the topics. Each tab links to the corresponding full notes or notebook for deeper study. See REFERENCE-LICENSE.txt for the reference MIT notice.

## Run locally

Use Node.js 22.12 or later and npm. From the repository root on main, run

```sh
git pull --ff-only origin main
npm ci
npm run dev
```

Open the URL Vite prints, usually http://localhost:5173. Stop with Ctrl+C. No model, cloud account or Python installation is needed to watch the included videos.

## Review Chapter 1

1. Number systems — round a weight and measure the error.
2. Sets and logic — filter possible next tokens.
3. Functions and mappings — change the order of two operations.
4. Summation and product notation — compare accumulation with multiplication.
5. Einstein summation and index notation — compute a query–key dot product.
6. Proof techniques — prove why normalized positive weights sum to one.

Start with Notes. Play the 32-second captioned film and choose any of its four scenes in Transcript. Read scene aloud pauses the film and uses a browser voice if available. The MP4 files have no audio track. Theory provides a worked example and adjustable calculation. Exercises offers two questions with explanations per topic. The browser stores your current topic, tab and solved questions. The earlier module used a separate storage key.

## Build and test

```sh
npm test
npm run build
npx playwright install chromium
npm run test:ui
npm run preview
```

Open dist/demo.html directly for an offline demo. It embeds all six films. External study links and some browser voices require internet access.

The film sources are src/script.json and tools/render.py. To regenerate the committed MP4s, install Python 3, Pillow, DejaVu Sans and FFmpeg with libx264, then run `python tools/render.py` from the project root. Build again after changes. See meta/status.json before adding a chapter.
