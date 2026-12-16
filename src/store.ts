import { create } from "zustand";
import { topics, modelExamples } from "../lessons/basic";
type Lesson = [
  string,
  string,
  string,
  string,
  number,
  number,
  string,
  (v: number) => string[],
  string,
  string,
  string,
  string[],
  string,
  number?,
  (number | "power")?,
];
export const lessons = topics as Lesson[];
export const model = modelExamples as ((v: number) => string[])[];
export const phases = [
  "Problem",
  "Intuition",
  "Visual explanation",
  "Mathematics",
  "Playground",
  "LLM application",
];
export const equations = [
  "T=3x",
  "d=\\frac{b-2}{3}",
  "f(x)=\\frac{9x}{5}+32",
  "2^n=\\underbrace{2\\times\\cdots\\times2}_{n\\text{ factors}}",
  "\\log_2(x)=n\\iff 2^n=x",
  "\\sum_{i=1}^{n}i",
  "\\text{Variance}=\\text{mean}((x-\\mu)^2)",
  "P(\\text{blue})=\\frac{\\text{blue tickets}}{6}",
  "P(R\\mid C)=\\frac{\\text{rainy and cloudy days}}{\\text{cloudy days}}",
  "\\frac{d}{dt}t^2=2t",
  "\\frac{\\partial (wl)}{\\partial w}=l",
  "\\frac{dA}{dt}=\\frac{dA}{ds}\\times\\frac{ds}{dt}",
];
const key = "llm-math-01-v1";
type Saved = {
  lesson: number;
  step: number;
  inputs: Record<number, number>;
  done: number[];
};
let saved: Saved = { lesson: 0, step: 0, inputs: {}, done: [] };
try {
  Object.assign(saved, JSON.parse(localStorage.getItem(key) || "{}"));
} catch {}
type Player = Saved & {
  playing: boolean;
  speed: number;
  revision: number;
  move: (lesson: number, step: number, playing?: boolean) => void;
};
export const usePlayer = create<Player>((set) => ({
  ...saved,
  playing: false,
  speed: 1,
  revision: 0,
  move: (lesson, step, playing = false) =>
    set((s) => ({
      lesson,
      step,
      playing,
      revision: s.revision + 1,
    })),
}));
usePlayer.subscribe(({ lesson, step, inputs, done }) => {
  try {
    localStorage.setItem(key, JSON.stringify({ lesson, step, inputs, done }));
  } catch {}
});
export const hints = [
  "Each cup contributes another $3. The plus signs show the individual prices before we combine them.",
  "Remove the flat fee first. The money left pays for distance, so divide it by the price of one mile.",
  "First multiply by 9, then divide by 5. Add 32 only after those two operations.",
  "Each bar doubles the previous one. The first bar is the original sender. The last bar counts just the new recipients.",
  "Count jumps between the bars. Starting at 1 takes zero jumps. Every jump doubles the audience.",
  "Read each bar as one day. To find the total, add the heights from left to right.",
  "The middle wait gives the median. Use all three waits to find the mean and variance.",
  "Every ticket has the same chance. Count the blue tickets, divide by six, then multiply by 100 for a percentage.",
  "The five bars represent just the cloudy days. Count how many also had rain and divide by five.",
  "The orange line touches the curve at your chosen time. Its steepness tells you how fast the car is moving.",
  "The orange strip shows the added area. Its width is one meter and its length stays fixed.",
  "Start with the side length. Multiply the area change per meter by the side growth per day.",
];
