export type Lab = {
  name: string;
  question: string;
  kid: string;
  normal: string;
  math: string;
  why: string;
  label: string;
  min: number;
  max: number;
  start: number;
  step: number;
  predict: string;
  choices: string[];
  answer: number;
  reason: string;
  calc: (x: number) => [string, string, string, number, number];
  challenge: string;
  win: (x: number) => boolean;
  broken: string;
};
// Each example returns the same arithmetic for the three views, followed by input and output.
const r = (x: number) => +x.toFixed(6);
export const labs: Lab[] = [
  {
    name: "Coordinates",
    question: "How can a computer put “cat” on a map?",
    kid: "Imagine a treasure map. Start at the cross in the middle. Walk right for a positive number or left for a negative one. The second number tells you how far to walk up.",
    normal:
      "A token is a piece of text. Its ID is a label, like a locker number. A model looks up that ID to get a list of numbers called an embedding. On our practice map we use just two numbers. The first gives horizontal position and the second gives height.",
    math: "Our practice embedding is a pair (x, 1). Its distance from the center is √(x² + 1²). The square root turns squared distance back into map units. Real GPT-2 uses 768 coordinates per token.",
    why: "Counting tokens takes whole numbers. Positions can be negative, fractional or even have an irrational distance such as √2. Embeddings use limited approximations of real numbers.",
    label: "Horizontal position",
    min: -4,
    max: 4,
    start: 1,
    step: 0.5,
    predict:
      "If cat moves from +1 to −1 at the same height, what happens to its distance from the center?",
    choices: ["It stays the same", "It doubles"],
    answer: 0,
    reason:
      "The two points are mirror images. Squaring either horizontal coordinate gives 1.",
    calc: (x) => [
      `(${x})² = ${x * x}`,
      `${x * x} + 1 = ${x * x + 1}`,
      `√${x * x + 1} ≈ ${r(Math.hypot(x, 1))}`,
      x,
      r(Math.hypot(x, 1)),
    ],
    challenge: "Place cat half a step left of the center line.",
    win: (x) => x === -0.5,
    broken:
      "Force a counting number. Negative and fractional positions collapse to a different point.",
  },
  {
    name: "Binary places",
    question: "How can four switches store a map position?",
    kid: "Each switch lights up a different number of squares. Add the lit squares to see where cat lands.",
    normal:
      "A bit is a switch with two states. In binary, positions from right to left are worth 1, 2, 4 and 8. A one keeps that value. A zero skips it.",
    math: "For four bits b₃b₂b₁b₀ the unsigned value is 8b₃ + 4b₂ + 2b₁ + b₀. Each place doubles because there are two possible digits.",
    why: "Four bits give sixteen patterns. The same pattern 1101 is 13 in binary and D in hexadecimal, a short way to write four bits.",
    label: "Position",
    min: 0,
    max: 15,
    start: 5,
    step: 1,
    predict: "Turn on the 8 switch in 0101. Where do you land?",
    choices: ["6", "13"],
    answer: 1,
    reason: "Keep the 4 and 1, then add 8.",
    calc: (x) => [
      x.toString(2).padStart(4, "0") + " in binary",
      [8, 4, 2, 1].map((v) => (x & v ? v : 0)).join(" + "),
      x + " in decimal",
      x,
      x,
    ],
    challenge: "Light only the 8, 4 and 1 switches.",
    win: (x) => x === 13,
    broken:
      "Try storing 16 in four unsigned bits. It needs 10000. Keeping just four low bits gives 0000.",
  },
  {
    name: "Floating point",
    question: "How can one map show a tiny step and a giant leap?",
    kid: "Zoom in to see a paw print. Zoom out to see the whole city. A number can carry its own zoom setting.",
    normal:
      "A floating-point number keeps a sign, a scale and significant digits. Here the digits always describe one and a half. Each step of the exponent doubles or halves the scale.",
    math: "For a normal IEEE 754 binary32 value, x = (−1)ˢ × (1 + f) × 2^(E−127). The sign bit s is 0 here. The stored exponent E uses 8 bits. The 23 fraction bits encode f = 0.5 here.",
    why: "With binary32, E = 0 encodes zero or tiny subnormal numbers. E = 255 encodes infinity or NaN, a marker for an invalid result.",
    label: "Exponent",
    min: -4,
    max: 4,
    start: 1,
    step: 1,
    predict: "Raise the exponent from 1 to 2. What happens to 3?",
    choices: ["It becomes 6", "It becomes 4"],
    answer: 0,
    reason: "The scale doubles while the digits stay fixed.",
    calc: (x) => [
      `Stored exponent = ${x + 127}`,
      `2^(${x}) = ${2 ** x}`,
      `1.5 × ${2 ** x} = ${1.5 * 2 ** x}`,
      x,
      1.5 * 2 ** x,
    ],
    challenge: "Find the zoom setting that gives 0.75.",
    win: (x) => x === -1,
    broken:
      "Ask for 1.5 × 2¹²⁸ in FP32. It exceeds the finite range and rounds to infinity.",
  },
  {
    name: "Precision",
    question: "Can a tiny movement disappear?",
    kid: "If your map has marks only at whole steps, a tiny shuffle may leave your pin on the same mark.",
    normal:
      "Precision describes how closely spaced the available numbers are. Near 1, BF16 has 7 fraction bits and FP16 has 10. BF16 covers a wider range, but FP16 has closer marks here.",
    math: "In [1, 2), the spacing is 2⁻ᵖ where p counts fraction bits. Round 1.003 to the nearest available mark. The slider also includes hypothetical formats.",
    why: "FP32 uses 23 fraction bits and FP64 uses 52. Two formats with the same total bit count can trade range for precision.",
    label: "Fraction bits",
    min: 4,
    max: 12,
    start: 7,
    step: 1,
    predict: "Will a 0.003 move from 1 survive at seven fraction bits?",
    choices: ["Yes", "No"],
    answer: 1,
    reason: "Half a step is 0.00390625. The move falls short.",
    calc: (x) => {
      const a = 1 + Math.round(0.003 * 2 ** x) / 2 ** x;
      return [
        `Spacing = 1 / ${2 ** x}`,
        `Nearest value = ${a}`,
        `Absolute error ≈ ${r(Math.abs(a - 1.003))}`,
        1.003,
        a,
      ];
    },
    challenge: "Use the FP16 fraction width to recover the move.",
    win: (x) => x === 10,
    broken:
      "Remove the fraction bits. A position of 1.003 rounds all the way back to 1.",
  },
  {
    name: "Signed integers",
    question: "How can a position fit to the left of zero?",
    kid: "Give half the map to the left side and half to the right. Zero needs a spot too.",
    normal:
      "With four bits, two’s complement gives the leftmost place a value of −8. The remaining places still count 4, 2 and 1. The pattern 1111 means −1.",
    math: "A signed b-bit integer spans −2^(b−1) through 2^(b−1) − 1. INT4 covers −8 to 7. INT8 covers −128 to 127.",
    why: "Small integers reduce storage. Decide what to do when a coordinate falls outside the range. This lab clamps it to the closest boundary.",
    label: "Requested position",
    min: -12,
    max: 12,
    start: -3,
    step: 1,
    predict: "If we clamp +9 to INT4, where does the pin stop?",
    choices: ["7", "8"],
    answer: 0,
    reason: "The eight nonnegative slots include zero.",
    calc: (x) => {
      const a = Math.max(-8, Math.min(7, x));
      return [
        `Limit ${x} to [−8, 7] → ${a}`,
        `Bits: ${(a & 15).toString(2).padStart(4, "0")}`,
        `Decoded position = ${a}`,
        x,
        a,
      ];
    },
    challenge: "Find the smallest positive input that gets clipped.",
    win: (x) => x === 8,
    broken:
      "Wrap 7 + 1 instead of clamping. The bits become 1000 and the pin jumps to −8.",
  },
  {
    name: "Quantization",
    question: "How do we squeeze a decimal onto an integer grid?",
    kid: "Put a pin on the nearest tile. Keep the tile number and the tile width so you can find it later.",
    normal:
      "Take a learned weight of 0.73. Divide it by the grid spacing, round to a whole number and clip to the signed four-bit range. Multiply back to see the stored approximation.",
    math: "q = clip(round(w / s), −8, 7). The decoded value is q × s. Here w is the weight and s is the positive scale. Zero maps to zero.",
    why: "A very wide grid loses detail. A very narrow grid runs out of tiles. Nonuniform formats such as NF4 use a lookup table with more levels near zero for bell-shaped weights.",
    label: "Grid spacing",
    min: 0.01,
    max: 0.25,
    start: 0.1,
    step: 0.01,
    predict: "What if we halve the spacing from 0.10 to 0.05?",
    choices: ["Always more accurate", "The pin clips"],
    answer: 1,
    reason:
      "The last tile now represents 7 × 0.05 = 0.35. It cannot reach 0.73.",
    calc: (x) => {
      let q = Math.round(0.73 / x),
        a = Math.min(7, q);
      return [
        `Round 0.73 ÷ ${x} → ${q}`,
        `Clip to INT4 → ${a}`,
        `Decode ${a} × ${x} = ${r(a * x)}`,
        0.73,
        r(a * x),
      ];
    },
    challenge: "Get within 0.02 of 0.73 without clipping.",
    win: (x) =>
      Math.round(0.73 / x) <= 7 &&
      Math.abs(Math.round(0.73 / x) * x - 0.73) < 0.02,
    broken: "Use a zero spacing. Dividing by zero gives no usable tile index.",
  },
  {
    name: "Accumulation",
    question: "Can ten small steps leave you standing still?",
    kid: "Take ten tiny steps. If someone moves your pin back after every step, you lose the journey.",
    normal:
      "Start at 1 and add 0.01 ten times. Our simulated decimal device rounds after each addition. Compare it with keeping the full sum until the end.",
    math: "Let R round to d decimal places. Repeat a ← R(a + 0.01) ten times. Compare with R(1 + 10 × 0.01).",
    why: "Models sum thousands of products. A wider accumulator keeps small contributions. A fused multiply-add rounds a × b + c once instead of rounding the product separately.",
    label: "Decimal places kept",
    min: 0,
    max: 3,
    start: 1,
    step: 1,
    predict: "Round to tenths after every step. Where does the pin end?",
    choices: ["1", "1.1"],
    answer: 0,
    reason: "Each 1.01 rounds back to 1 before the next addition.",
    calc: (x) => {
      let a = 1;
      for (let j = 0; j < 10; j++) a = +(a + 0.01).toFixed(x);
      return [
        `First step → ${(1.01).toFixed(x)}`,
        `Ten rounded steps → ${a}`,
        `Round once → ${(1.1).toFixed(x)}`,
        1.1,
        a,
      ];
    },
    challenge: "Keep the fewest decimal places that preserve every step.",
    win: (x) => x === 2,
    broken:
      "In FP32, add 1 to 100,000,000 and then subtract 100,000,000. The 1 was rounded away, leaving 0.",
  },
  {
    name: "Softmax",
    question: "How do scores turn into chances for the next word?",
    kid: "Two pins compete for your attention. Temperature controls how strongly you favor the higher score.",
    normal:
      "Give cat a score of 2 and dog a score of 1. Softmax turns the scores into positive shares that add to one. Higher temperature makes the shares more alike.",
    math: "Subtract the highest score from both. Divide by temperature T > 0. Exponentiate using e ≈ 2.718, then divide each result by their sum. Subtracting a common score cancels from the ratio.",
    why: "Subtracting the maximum avoids overflow when scores are large. The same normalization appears in attention and next-token sampling.",
    label: "Temperature",
    min: 0.25,
    max: 3,
    start: 1,
    step: 0.25,
    predict: "Double the temperature. What happens to the chance of cat?",
    choices: ["It rises", "It moves toward 50%"],
    answer: 1,
    reason: "The score gap after division becomes smaller.",
    calc: (x) => {
      let b = Math.exp(-1 / x),
        a = 1 / (1 + b);
      return [
        `Shift and divide → 0, ${r(-1 / x)}`,
        `Exponentiate → 1, ${r(b)}`,
        `Cat = 1 ÷ (1 + ${r(b)}) ≈ ${(100 * a).toFixed(1)}%`,
        1 - a,
        a,
      ];
    },
    challenge: "Make cat more than 95% likely.",
    win: (x) => 1 / (1 + Math.exp(-1 / x)) > 0.95,
    broken:
      "Remove softmax. The scores 2 and 1 add to 3. They cannot be used directly as probabilities.",
  },
  {
    name: "Training stability",
    question: "What if a correction is too small to store?",
    kid: "Magnify a tiny move before drawing it. Once you can see it, shrink it back carefully.",
    normal:
      "A gradient tells training how to adjust a weight. Our tiny gradient is 0.00000001. FP16 rounds it to zero. Scaling the loss before computing gradients can keep that signal alive.",
    math: "In the FP16 subnormal range the step h is 2⁻²⁴. For scale S, round g × S to a multiple of h and divide by S in higher precision. This example assumes subnormals are preserved.",
    why: "Mixed precision can keep master weights in FP32. Too much scaling may overflow larger gradients, so training systems often adjust the scale.",
    label: "Scale exponent",
    min: 0,
    max: 8,
    start: 0,
    step: 1,
    predict: "Will scaling by 2 rescue this gradient?",
    choices: ["No", "Yes"],
    answer: 0,
    reason: "The scaled value is still below half of the smallest FP16 step.",
    calc: (x) => {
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
    challenge: "Find the first exponent that keeps a nonzero gradient.",
    win: (x) => x === 2,
    broken:
      "Multiply a gradient of 400 by 256. The result 102400 exceeds the largest finite FP16 value, 65504.",
  },
  {
    name: "Memory budget",
    question: "How many map pins can fit on a device?",
    kid: "Imagine packing a million coordinates into boxes. Smaller labels leave more room, but fewer details fit on each label.",
    normal:
      "A byte contains eight bits. Multiply the number of weights by their bit width and divide by eight. Here we pack one million weights without overhead.",
    math: "Raw bytes = N × b / 8. N is the weight count, b is bits per weight. One decimal megabyte (MB) is one million bytes. Actual systems also store scales, temporary values and cached keys and values.",
    why: "FP8 can split seven non-sign bits into four exponent and three fraction bits, or five and two. Smaller formats save bandwidth, but speed also depends on hardware support and conversions.",
    label: "Bits per weight",
    min: 1,
    max: 32,
    start: 16,
    step: 1,
    predict: "Switch from 16 to 8 bits. What happens to raw storage?",
    choices: ["A quarter remains", "Half remains"],
    answer: 1,
    reason:
      "The number of weights stays fixed. Each one uses half as many bits.",
    calc: (x) => [
      `1 million × ${x} = ${x} million bits`,
      `Divide by 8 → ${x / 8} million bytes`,
      `Raw storage = ${x / 8} MB`,
      2,
      x / 8,
    ],
    challenge: "Use the largest width that fits a raw budget of 0.5 MB.",
    win: (x) => x === 4,
    broken:
      "Budget exactly 0.5 MB for one million INT4 weights. Add even one scale and the full model exceeds the budget.",
  },
];
