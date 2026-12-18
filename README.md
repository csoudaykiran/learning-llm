# LLM Math Lab • Number Systems

## New Chapter 01 design preview

The home page now opens **Chapter 01: Number Systems**, an original nine-session learning studio (**1.1–1.9**) with moving numerical storyboards, adjustable bits and precision, beginner explanations, predictions, and a progressively revealed chapter roadmap. See the [chapter folder](chapters/01-number-systems/README.md) and [design rules](docs/CHAPTER_DESIGN_V1.md).

**Existing full lab** in the new chapter header opens the prior ten-lesson course and Mini Transformer at `#/legacy`; their progress and source remain intact. The new chapter stores its progress under a separate key. The new design is the first review version, not yet the final chapter template.



How does a computer put a word on a map? Start with a single coordinate and follow what happens when that coordinate must fit in limited memory. This release focuses on one module.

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
