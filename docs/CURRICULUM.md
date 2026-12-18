# Number Systems · 1.2

The ordered lesson definitions in src/labs.ts drive navigation and practice. The Mini transformer follows those ten sessions. The numeric check suite verifies this page includes each session.

| Session | What you will explain | Challenge |
|---|---|---|
| Coordinates | Distance versus direction | Place a pin at −0.5 |
| Binary places | Place values | Build 1101 |
| Floating point | Scale versus significant digits | Encode 0.75 |
| Precision | Spacing near one | Recover a small move |
| Signed integers | Why INT4 stops at 7 | Find the first positive clipped input |
| Quantization | Spacing versus clipping | Limit reconstruction error |
| Accumulation | Repeated rounding | Keep ten increments |
| Softmax | Temperature and probability | Give cat more than 95% |
| Training stability | Underflow and loss scaling | Rescue a small gradient |
| Memory budget | Packed weights versus runtime memory | Fit 0.5 MB |
| Mini transformer | Practice attention versus recorded GPT-2 attention | Solve, repair and compare |


## Historical nine-screen preview (preserved, not the current curriculum)

The redesigned entry point is [Chapter 01 · Number Systems](../chapters/01-number-systems/README.md). Numbered sessions 1.1–1.9 teach finite-bit capacity, binary counting, two's complement, binary fractions, exponent scaling, quantization precision, weight-only memory, numerically stable softmax and synthesis. The complete technical expansion backlog is in [ROADMAP.md](../chapters/01-number-systems/ROADMAP.md).

The table above describes the **preserved legacy course** and Mini Transformer, which are accessible through `#/legacy`; the new numbered design does not replace those lesson definitions.


## Current curriculum hierarchy

**Chapter 01** Mathematical Foundations → **Module 01** Number Systems → **Session 01** Intuition.

Session 01 covers six scenes (1.1 number system fundamentals, 1.2 LLM memory impact, 1.3 precision and efficiency, 1.4 different formats in model operations, 1.5 history, 1.6 hardware). Only this session is active for review. [Read its canonical session outline](../chapters/01-mathematical-foundations/01-number-systems/01-intuition/README.md). The deeper number-system topics are planned sessions under the same module, not existing numbered chapter sessions.
