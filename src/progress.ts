import { useEffect, useState } from "react";
import { labs } from "./labs";
const key = "word-map-v2";
export const ids = [...labs.map((l) => l.name), "Mini transformer"];
function read(k: string) {
  try {
    return JSON.parse(localStorage.getItem(k) || "null");
  } catch {
    return null;
  }
}
export function bounded(
  n: unknown,
  min: number,
  max: number,
  fallback: number,
) {
  return typeof n === "number" && Number.isInteger(n) && n >= min && n <= max
    ? n
    : fallback;
}
export function restore(data: any) {
  const done = Array.isArray(data?.done)
    ? data.done
        .map((v: unknown) =>
          typeof v === "string" ? ids.indexOf(v) : bounded(v, 0, 10, -1),
        )
        .filter((v: number) => v >= 0)
    : [];
  return {
    i: bounded(data?.i, 0, 10, 0),
    level: bounded(data?.level, 0, 2, 1),
    done: [...new Set<number>(done)],
  };
}
export const initial = restore(read(key) ?? read("word-map-v1"));
export function save(i: number, level: number, done: number[]) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({ version: 2, i, level, done: done.map((n) => ids[n]) }),
    );
  } catch {}
}
export function useField<T>(
  i: number,
  name: string,
  defaultValue: T,
  valid: (x: T) => boolean,
) {
  const k = key + ":" + ids[i] + ":" + name;
  const [v, set] = useState<T>(() => {
    const x = read(k);
    return typeof x === typeof defaultValue && x !== null && valid(x)
      ? x
      : defaultValue;
  });
  useEffect(() => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  }, [k, v]);
  return [v, set] as const;
}
export function useNumber(
  i: number,
  name: string,
  start: number,
  min: number,
  max: number,
  step = 1,
) {
  return useField(
    i,
    name,
    start,
    (x) =>
      Number.isFinite(x) &&
      x >= min &&
      x <= max &&
      Math.abs(Math.round((x - min) / step) - (x - min) / step) < 1e-7,
  );
}
