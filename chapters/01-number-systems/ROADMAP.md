# Chapter 01 · Curriculum expansion backlog

The first design milestone covers introductory sessions 1.1–1.9. After review, expand the **same chapter** without renumbering published sessions.

## Planned additional sessions

- 1.10 Base conversion, decimal/binary/hexadecimal, and fixed-point encoding.
- 1.11 IEEE 754 FP32: sign, biased exponent, fractional significand, subnormals, signed zero, infinity, NaN.
- 1.12 Rounding modes, machine epsilon, cancellation and careful summation.
- 1.13 Format comparisons: FP64, FP32, TF32, FP16, BF16 and FP8 E4M3/E5M2.
- 1.14 Integer and packed formats: INT8, INT4, INT2, binary, signed vs unsigned and byte packing.
- 1.15 Nonuniform quantization and specialised approaches: NF4, block scaling, MX, and ternary weights.
- 1.16 Arithmetic pipelines: addition alignment, multiplication, fused multiply-add, accumulation and mixed precision.
- 1.17 Quantization mathematics: scale/zero point, clipping, reconstruction error, noise and groupwise quantization.
- 1.18 Numerical stability: attention logits, softmax, normalization, gradients and optimizers.
- 1.19 Hardware and trade-offs: memory bandwidth, throughput, training vs inference precision and format selection.
- 1.20 Final guided application: estimate memory, encode/decode a toy weight, predict an error and repair an unstable computation.

The full curriculum topics are broader than the initial interactive prototype. Do not claim advanced topics are already taught.

## Quality gates before expanding

1. Make the numerical cause-and-effect **move**, not just fade or change color.
2. Use one realistic LLM motivation per session and explain every adjustable variable.
3. Show inputs, intermediate calculations, output and dimensional/format assumptions together.
4. Provide prediction, helpful incorrect-answer feedback and replay/step controls.
5. Respect reduced motion, keyboard focus, accessibility labels and small screens.
6. Unit test mathematical helpers; run TypeScript build and browser checks on every release.
7. Preserve the older detailed labs, data and progress.
8. Gather first-module user feedback and revise the shared design pattern **before** porting more chapters.
