function vector(a: number[]) {
  if (!a.length || !a.every(Number.isFinite))
    throw new RangeError("Expected a nonempty list of finite numbers");
}
export function dot(a: number[], b: number[]) {
  vector(a);
  vector(b);
  if (a.length !== b.length)
    throw new RangeError("Each coordinate needs a partner");
  const result = a.reduce((s, v, i) => s + v * b[i], 0);
  if (!Number.isFinite(result)) throw new RangeError("Dot product overflow");
  return result;
}
export function softmax(scores: number[], temperature = 1) {
  vector(scores);
  if (!Number.isFinite(temperature) || temperature <= 0)
    throw new RangeError("Temperature must be finite and positive");
  const max = Math.max(...scores);
  const ex = scores.map((s) => Math.exp((s - max) / temperature));
  const sum = ex.reduce((a, b) => a + b, 0);
  return ex.map((v) => v / sum);
}
export function attention(q: number[], k: number[]) {
  const product = dot(q, k);
  const scores = [0, product, 1].map((v) => v / Math.sqrt(q.length));
  const weights = softmax(scores);
  const mix = dot(weights, [1, 3, 2]),
    residual = 1 + mix;
  return {
    product,
    scores,
    weights,
    mix,
    residual,
    output: residual + Math.max(0, 2 * residual),
  };
}
export function quantize(x: number, s: number, z = 0, min = -8, max = 7) {
  if (
    !Number.isFinite(x) ||
    !Number.isFinite(s) ||
    s <= 0 ||
    ![min, max, z].every(Number.isSafeInteger) ||
    min > z ||
    max < z
  )
    throw new RangeError("Invalid quantization grid");
  const raw = Math.round(x / s) + z,
    q = Math.min(max, Math.max(min, raw)),
    decoded = (q - z) * s;
  return { raw, q, decoded, error: Math.abs(decoded - x), clipped: raw !== q };
}
export function accumulate(d: number) {
  let a = 1;
  return Array.from({ length: 10 }, () => {
    const before = a;
    const sum = +(a + 0.01).toFixed(5);
    a = +sum.toFixed(d);
    return { before, sum, stored: a };
  });
}
export function fp32(value: number) {
  const data = new DataView(new ArrayBuffer(4));
  data.setFloat32(0, value);
  const bits = data.getUint32(0).toString(2).padStart(32, "0");
  return [bits[0], bits.slice(1, 9), bits.slice(9)];
}
export function canComplete(
  prediction: number,
  hit: boolean,
  step: number,
  broken: boolean,
  mastered: boolean,
) {
  return (
    (prediction === 0 || prediction === 1) &&
    hit &&
    step === 2 &&
    !broken &&
    mastered
  );
}
