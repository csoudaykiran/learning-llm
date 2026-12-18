# Reusable chapter design · Version 1 (under review)

## Structural contract

Each new chapter lives under `src/chapters/NN-topic/`, with a discoverable top-level `chapters/NN-topic/` folder for curriculum documentation. A chapter is divided into numbered sessions `1.1`, `1.2`, etc.

Each session must present, in order:
1. One everyday problem that motivates the math.
2. Why a numerical operation is necessary.
3. A concise, genuinely beginner-readable explanation.
4. A numerical animation with **visible incoming values and outgoing result**.
5. A control with clear meaning and before/after consequences.
6. A correct/incorrect reasoning check with a helpful retry.
7. A complete but progressively revealed chapter flow beneath the experiment.

## Visual system

Forest-green explanation cards, mint outputs, amber inputs, round containers and clearly labeled SVG diagrams. No copied illustrations or text. Buttons support keyboard input; animations offer manual frames and a reduced-motion alternative.

## Accuracy

Distinguish illustrative models from exact formats. Four-bit signed ranges −8 to 7. Binary fractional positions are 1/2, 1/4, 1/8 and 1/16. The floating-point scene fixes 1.5 and varies the exponent; it is not an IEEE bit encoder. Quantization error is |target − stored|. Weight-only size does not mean runtime VRAM. Stable softmax subtracts the maximum score before exponentiation.

## First-module review priorities

Review accessibility, mobile spacing, comprehension, mathematical equivalence, animation timing and the progress gate before treating this design as reusable.
