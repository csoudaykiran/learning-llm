# LLM Math Lab • Number Systems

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

1. Coordinates — place cat on a two-dimensional map.
2. Binary places — flip individual switches.
3. Floating point — move the scale of a normalized number.
4. Precision — compare the spacing of representable numbers near one.
5. Signed integers — distinguish clipping and wrapping.
6. Quantization — find a useful grid spacing.
7. Accumulation — compare rounding each step with rounding once.
8. Softmax — adjust temperature to change two probabilities.
9. Training stability — rescue a tiny gradient and try an unstable update in Break it.
10. Memory budget — fit a million weights into half a megabyte.
11. Mini transformer — drag the query and key, trace one coordinate, then inspect GPT-2.

Choose a reading level. Make a prediction to unlock the controls. Select Math, Code or Picture to inspect the current step. Code shows equivalent Python examples. Meet the challenge and reveal all three steps to earn credit. Complete the capstone for the badge. Browser storage keeps completed sessions, current session and reading level. Practice inputs reset when you leave a session.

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
