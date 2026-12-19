# 4 · Lesson 1.1 pilot — Can we remember 0.73?

[Architecture](03-architecture.md) · [Guide](../../README.md) · [Delivery](05-delivery.md)

**Goal** — a first-time learner can explain why two bits allow four labels, why a label needs a rule, and how that rule determines the error. Use the same number across all six scenes. The target is one weight, a number a model learned. No previous knowledge of floating point is required.

This is an original teaching example inspired by the [Number Systems notes, section 1](https://github.com/RiazML/math-for-llms/blob/master/01-Mathematical-Foundations/01-Number-Systems/notes.md#1-intuition). It uses a uniform codebook on [0,1]. It does not simulate an actual trained model, IEEE float or a particular production quantizer.

## What to draw

Use a pinned card for the original value, outlined switches with 0/1 labels, a list of available codes, a calibrated ruler and a read-back card. The empty read-back card poses the initial question. A hollow ring always means original. A filled triangle means read-back. A bracket labels absolute error. Color reinforces shape. Keep all three distinguishable in grayscale.

| Scene | Action and learner attention | What to withhold until the operation happens |
| --- | --- | --- |
| Problem | Put 0.73 on the original card. Open a tiny memory box revealing two switches. Ask whether reading back will return exactly 0.73. | Formula, error, slider and answer. |
| Patterns | Toggle one switch. Add a second. Hold the first steady while the second changes. Flip the first and repeat. Leave a trace of every pair. | Show 2 × 2 only after all four labels exist. |
| Meaning | Align codes 00, 01, 10, 11 with four marks from 0 to 1. Count the spaces separately. Put the hollow ring at 0.73. | No selected mark yet. Ask why four marks leave three gaps. |
| Round | Pause before the second cue, at 3,600 ms. Accept either neighbor, exact or skip. Draw the two distances. Move a copy to the nearer mark and send the corresponding code through the box. Decode it. | Keep the answer, later annotations and solution text out of the study rail until revealed. |
| Repair | Keep both ends and target fixed. Add two bits. Draw sixteen positions. Repeat the write/read operation, then compare with a strict error limit of 0.01. | The smaller error should be earned by the new computation. |
| Cost | Restore both read-back cards, compare error, then scale the same storage choice to a billion weights. | Mention overhead only after raw storage is understood. |

Cue times and original example narration live in [lesson.json](lesson.json). They are provisional. Record and edit audio before freezing cue boundaries. The [model](model.mjs) demonstrates deterministic seeking. It does not play audio or enforce the gate. The future controller pauses on the last pre-reveal frame when crossing the gate, consumes the answer or skip, then resumes at the boundary.

## Worked Notebook

1. Each bit is one two-way choice. Two bits give four labels, four bits give sixteen. In general b independent bits yield 2ᵇ labels.
2. Our chosen rule assigns endpoints too. With N labels there are N − 1 intervals. Label index k represents k/(N − 1). Another rule could assign 10 to integer two instead of two thirds.
3. Multiply target x by the gap count. Round to the nearest index k, breaking a positive tie toward the right. Decode k and subtract from x. Take the absolute value of the difference.
4. Show exact fractions while computing. Round only the final display. More bits reduce the worst possible error on this grid. A specific target need not improve at every step.

| Quantity | Two bits | Four bits |
| --- | ---: | ---: |
| Marks / gaps | 4 / 3 | 16 / 15 |
| Scaled target | 2.19 | 10.95 |
| Nearest index | 2 | 11 |
| Stored code | 10 | 1011 |
| Decoded value | 2/3 | 11/15 |
| Absolute error | 19/300 ≈ 0.06333 | 1/300 ≈ 0.00333 |
| Error below 0.01? | No | Yes |
| One billion packed weights | 250 MB | 500 MB |

Use decimal megabytes and exclude scales, padding, activations and other memory. A single number costs two extra bits. A billion copies cost another 250 MB.

## Independent experiments

- Try 0.60 with two bits. Predict the label and decode it. If a learner chooses 01, compare the distances to one third and two thirds on the same axis.
- Try 0.50 with two bits. Both middle marks are equally far. Disclose the tie rule and ask what would change under another rule.
- Try 0.20 at four then five bits. The first grid contains 3/15 exactly. The second uses 6/31. Ask why the worst-case guarantee still improves.
- Stretch [0,1] to [0,10] while keeping four labels. The gaps increase tenfold. This range experiment is an extension beyond the supplied fixed-range fixture.

A correct check requires a new example and an explanation of what is stored. Watching the final frame is insufficient. The next lesson can now ask whether a model fits in memory.
