import { accumulate, softmax, quantize } from "./core";
const r = (x: number) => +x.toFixed(6);
export const calculations: Array<
  (x: number) => [string, string, string, number, number]
> = [
  (x) => [
    `(${x})² = ${x * x}`,
    `${x * x} + 1 = ${x * x + 1}`,
    `√${x * x + 1} ≈ ${r(Math.hypot(x, 1))}`,
    x,
    r(Math.hypot(x, 1)),
  ],
  (x) => [
    x.toString(2).padStart(4, "0") + " in binary",
    [8, 4, 2, 1].map((v) => (x & v ? v : 0)).join(" + "),
    x + " in decimal",
    x,
    x,
  ],
  (x) => [
    `Stored exponent = ${x + 127}`,
    `2^(${x}) = ${2 ** x}`,
    `1.5 × ${2 ** x} = ${1.5 * 2 ** x}`,
    x,
    1.5 * 2 ** x,
  ],
  (x) => {
    const a = 1 + Math.round(0.003 * 2 ** x) / 2 ** x;
    return [
      `Spacing = 1 / ${2 ** x}`,
      `Nearest value = ${a}`,
      `Absolute error ≈ ${r(Math.abs(a - 1.003))}`,
      1.003,
      a,
    ];
  },
  (x) => {
    const a = Math.max(-8, Math.min(7, x));
    return [
      `Limit ${x} to [−8, 7] → ${a}`,
      `Bits: ${(a & 15).toString(2).padStart(4, "0")}`,
      `Decoded position = ${a}`,
      x,
      a,
    ];
  },
  (x) => {
    const { raw: q, q: a } = quantize(0.73, x);
    return [
      `Round 0.73 ÷ ${x} → ${q}`,
      `Clip to INT4 → ${a}`,
      `Decode ${a} × ${x} = ${r(a * x)}`,
      0.73,
      r(a * x),
    ];
  },
  (x) => {
    const a = accumulate(x)[9].stored;
    return [
      `First step → ${(1.01).toFixed(x)}`,
      `Ten rounded steps → ${a}`,
      `Round once → ${(1.1).toFixed(x)}`,
      1.1,
      a,
    ];
  },
  (x) => {
    let b = Math.exp(-1 / x),
      a = softmax([2, 1], x)[0];
    return [
      `Shift and divide → 0, ${r(-1 / x)}`,
      `Exponentiate → 1, ${r(b)}`,
      `Cat = 1 ÷ (1 + ${r(b)}) ≈ ${(100 * a).toFixed(1)}%`,
      1 - a,
      a,
    ];
  },
  (x) => {
    const s = 2 ** x,
      v = Math.round(1e-8 * s * 2 ** 24) / 2 ** 24;
    return [
      `Scale by ${s} → ${(1e-8 * s).toExponential(2)}`,
      `Round in FP16 → ${v.toExponential(3)}`,
      `Divide by ${s} → ${(v / s).toExponential(3)}`,
      1e-8,
      v / s,
    ];
  },
  (x) => [
    `1 million × ${x} = ${x} million bits`,
    `Divide by 8 → ${x / 8} million bytes`,
    `Raw storage = ${x / 8} MB`,
    2,
    x / 8,
  ],
];
export const targets: Array<(x: number) => boolean> = [
  (x) => x === -0.5,
  (x) => x === 13,
  (x) => x === -1,
  (x) => x === 10,
  (x) => x === 8,
  (x) => {
    const v = quantize(0.73, x);
    return !v.clipped && v.error < 0.02;
  },
  (x) => x === 2,
  (x) => softmax([2, 1], x)[0] > 0.95,
  (x) => x === 2,
  (x) => x === 4,
];
