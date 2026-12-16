# Numerical conventions

- Distances use the Euclidean norm. Two map coordinates illustrate a learned representation.
- Binary32 inspection reads the actual sign bit, eight biased exponent bits and 23 fraction bits. The spacing experiment covers normal numbers near one.
- INT4 clamps to [−8, 7]. Wrapping is a separate failure demonstration. The general quantizer rounds x / scale, adds a zero point, clips and decodes. Half ties follow JavaScript Math.round toward positive infinity. The Python example covers the lesson’s positive inputs.
- Accumulation simulates rounding in decimal. The gradient demonstration assumes FP16 subnormal values are preserved. Real devices may flush them to zero.
- Stable softmax subtracts the largest score before exponentiation. Temperature must be finite and strictly positive. Invalid dimensions and nonfinite vector entries are rejected.
- Practice scores are [0, dot(query, key), 1] divided by the square root of the query length. Weight the values [1, 3, 2], add the original coordinate 1, then add twice the positive part of the result. The two background scores are fixed. This illustration omits layer normalization and learned projections.
- Recorded GPT-2 values in src/gpt.json are fixed. The extractor and reproduction instructions are in README.md. Attention alone cannot explain an entire prediction.
