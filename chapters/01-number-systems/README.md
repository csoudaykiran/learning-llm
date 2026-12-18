# Chapter 01 · Number Systems

This folder is the permanent chapter home for the **interactive Number Systems learning module**.

**Start the learning experience:** Open the website and choose Chapter 01. Source components are in [src/chapters/01-number-systems](../../src/chapters/01-number-systems).

## Session map

| Session | Learning question | Interactive experiment |
|---|---|---|
| 1.1 | How many numbers can finite bits encode? | Increase bits; watch capacity double |
| 1.2 | How do binary positions add up? | Toggle the bits of 1101 |
| 1.3 | How does the same bit pattern mean a negative number? | Compare unsigned and two's complement |
| 1.4 | How do binary fractions work? | Build .1010₂ from fractional places |
| 1.5 | Why can floating point represent different scales? | Change the power-of-two exponent |
| 1.6 | How does finite precision change a weight? | Quantize 0.73 on different grids |
| 1.7 | Why does fewer bits reduce model weight storage? | Compare theoretical 32-, 16-, 8- and 4-bit storage |
| 1.8 | Why can softmax overflow? | Shift huge logits safely |
| 1.9 | How does the representation affect a model? | Recap challenge with live rounding |

Each session follows this layout: **question → clear motivation → moving numerical storyboard → change a value → prediction and feedback → progressively revealed chapter map**. The current example and every mathematical control must be explained before the learner interacts with it.

The original detailed ten-session course and Mini Transformer are still accessible via **Existing full lab**. The new design does not overwrite its storage or completion state.

## This is the first design iteration

This release intentionally starts at the basics and prioritizes comprehensibility and animation. It is **not yet a complete implementation of all advanced number-format topics**. Use [ROADMAP.md](ROADMAP.md) for those planned additions and quality gates. No source prose, examples or graphics are copied into this implementation.
