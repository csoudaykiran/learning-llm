const code = [
  (x: number) => [
    "x = " + x + "\nsquare = x*x",
    "squared = square + 1",
    "distance = squared**0.5",
  ],
  (x: number) => [
    "n = " + x + "\nbits = format(n, '04b')",
    "parts = [n & b for b in (8, 4, 2, 1)]",
    "value = int(bits, 2)",
  ],
  (x: number) => [
    "E = " + (127 + x),
    "scale = 2**(E-127)",
    "value = 1.5 * scale",
  ],
  (x: number) => [
    "p = " + x + "\nspacing = 2**(-p)",
    "stored = 1 + round(.003*2**p)/2**p",
    "error = abs(1.003-stored)",
  ],
  (x: number) => [
    "x = " + x + "\nstored = max(-8, min(7,x))",
    'bits = format(stored & 15,"04b")',
    "decoded = int(bits,2) - 16*int(bits[0])",
  ],
  (x: number) => [
    "s = " + x + "\nraw = int(.73/s + .5)",
    "q = min(7,raw)",
    "decoded = q*s",
  ],
  (x: number) => [
    "d, a = " + x + ", 1\nfirst = round(a+.01,d)",
    "for _ in range(10): a = round(a+.01,d)",
    "once = round(1.1,d)",
  ],
  (x: number) => [
    "from math import exp\nshifted = -1/" + x,
    "dog = exp(shifted)",
    "cat = 1/(1+dog)",
  ],
  (x: number) => [
    "s = 2**" + x + "\nscaled = 1e-8*s",
    "v = round(1e-8*s*2**24)/2**24",
    "gradient = v/s",
  ],
  (x: number) => [
    "bits = 1000000 * " + x,
    "size = bits/8",
    "megabytes = size/1000000",
  ],
];
export function describe(i: number, x: number, rows: string[]) {
  const snippets = code[i](x);
  return rows.map((math, j) => ({
    math,
    python: snippets[j],
    before: j ? rows[j - 1] : String(x),
  }));
}
