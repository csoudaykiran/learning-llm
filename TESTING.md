# Verification

Run from the repository root with Node 22.12+.

```sh
node tools/check-memory.mjs
node --test docs/atlas/check.test.mjs
```

The first command validates the handoff record and links. The second exercises the original research fixture. Neither proves a browser implementation exists.

For app changes additionally run the inherited checks.

```sh
npm ci
npm test
npm run build
npx playwright install chromium
npm run test:ui
```

Inspect the offline demo, exercise legacy progress and compare its route with the baseline. Check actual playback at multiple rates, backward seek, captions, gate, incorrect and correct responses, audio failure, reduced motion, keyboard navigation, refresh and corrupt state. Inspect 375 × 800, 768 × 1024, 1366 × 768 and 1672 × 941, plus 200% zoom. Use the [full acceptance matrix](docs/atlas/05-delivery.md). Record what was actually run, date, results and limitations in status and changelog. Distinguish automated, visual and learner review.
