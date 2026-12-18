export type Mode = "capacity" | "binary" | "signed" | "fraction" | "floating" | "precision" | "memory" | "softmax" | "recap";
export type Lesson = {
  id: string; title: string; question: string; why: string; instruction: string;
  mode: Mode; initial: number; min: number; max: number; step: number;
  control: string; options: [string, string, string]; correct: number;
  success: string; misconception: string; preview: string;
};
export const lessons: Lesson[] = [
  {
    id:"1.1",title:"How many numbers fit in memory?",mode:"capacity",initial:4,min:1,max:8,step:1,control:"Number of bits",
    question:"An LLM stores millions of numerical values. Each value gets a limited number of bits. How many different patterns can four bits hold?",
    why:"A bit has two choices: 0 or 1. Each extra bit doubles the number of patterns. This gives us the first trade-off: more bits can distinguish more values, but they need more memory.",
    instruction:"Move the bit slider. Watch how the number of possible patterns grows. Patterns are not yet the same thing as signed numbers or decimals.",
    options:["4 patterns","16 patterns","40 patterns"],correct:1,
    success:"Yes. 2 × 2 × 2 × 2 = 16 different bit patterns.",misconception:"Four is the number of bit positions. Each position has TWO choices, so we multiply 2 four times.",
    preview:"A model weight is ultimately stored using a finite bit pattern."
  },
  {
    id:"1.2",title:"How does binary count?",mode:"binary",initial:13,min:0,max:15,step:1,control:"Unsigned integer",
    question:"A computer uses 0 and 1, but how do four bits represent thirteen?",
    why:"Each position has a value: 8, 4, 2, or 1. A 1 includes its place value; a 0 leaves it out. Add the included values to recover the number.",
    instruction:"Choose a number or click an individual bit. Follow the highlighted place values into the sum.",
    options:["1101","1011","1110"],correct:0,
    success:"Correct. 1101 means 8 + 4 + 0 + 1 = 13.",misconception:"Read the places from left to right as 8, 4, 2, 1. The second bit in 1101 is zero.",
    preview:"Binary is a positional number system, just like decimal but with powers of two."
  },
  {
    id:"1.3",title:"What about negative numbers?",mode:"signed",initial:13,min:0,max:15,step:1,control:"Four-bit pattern (0–15)",
    question:"The bit pattern 1101 represented 13 before. What does it mean if we interpret the same four bits as a signed two's-complement integer?",
    why:"The bits do not change. The interpretation does. For four-bit two's complement, the leftmost position is worth −8 instead of +8. That makes 1101 equal −8 + 4 + 0 + 1 = −3.",
    instruction:"Toggle bits and compare unsigned and signed interpretations. Four-bit signed values range from −8 to +7.",
    options:["13","−3","−13"],correct:1,
    success:"Right. The leading 1 contributes −8, so the result is −3.",misconception:"A bit pattern has no meaning until we choose an encoding rule. Signed and unsigned use the same bits differently.",
    preview:"A signed integer needs an agreed encoding, not a separate minus-sign bit."
  },
  {
    id:"1.4",title:"Can binary represent fractions?",mode:"fraction",initial:10,min:0,max:15,step:1,control:"Four fractional bits",
    question:"LLM weights often contain fractions, such as 0.625. How can bits represent a value smaller than one?",
    why:"After a binary point, places have values 1/2, 1/4, 1/8 and 1/16. The pattern .1010₂ adds 1/2 + 1/8 = 0.625.",
    instruction:"Change or toggle the four fraction bits. See each contributing piece and the resulting value.",
    options:["0.625","0.75","0.3125"],correct:0,
    success:"Yes. .1010₂ is 1/2 + 0/4 + 1/8 + 0/16 = 0.625.",misconception:"Binary fractions use inverse powers of two, not decimal tenths and hundredths.",
    preview:"Fractional place values form the bridge from counting to storing model weights."
  },
  {
    id:"1.5",title:"How does floating point work?",mode:"floating",initial:1,min:-3,max:4,step:1,control:"Exponent (power of 2)",
    question:"A model sometimes needs very small numbers and sometimes much larger ones. How can the same format cover both?",
    why:"Floating point separates a sign, a significant value and a scale. For this simplified demonstration, we hold 1.5 fixed and multiply it by a power of two. Real IEEE formats encode these fields with specific bit rules.",
    instruction:"Change the exponent. See the same 1.5 slide along the number line as the scale changes.",
    options:["It multiplies the value by 2","It adds 2","It changes the number to 1.5"],correct:0,
    success:"Exactly. Adding one to a base-2 exponent doubles the represented value.",misconception:"The exponent changes the SCALE multiplicatively. A value of 1.5 × 2² is 6, not 3.5.",
    preview:"This is a conceptual floating-point model, not a full FP32 bit decoder."
  },
  {
    id:"1.6",title:"What happens when precision is limited?",mode:"precision",initial:2,min:0,max:4,step:1,control:"Precision level (larger = finer)",
    question:"An embedding value is 0.73, but our format can only store fixed steps. What happens if the steps are 0.25 apart?",
    why:"The computer chooses a nearby representable value. With a 0.25 grid, 0.73 becomes 0.75. The difference, 0.02, is the quantization error. Finer grids generally reduce error within a fixed range but need more distinct values.",
    instruction:"Move the precision slider. Follow the target marker and stored marker on the same number line.",
    options:["0.50","0.75","1.00"],correct:1,
    success:"Correct. 0.75 is closer to 0.73 than 0.50 or 1.00.",misconception:"Rounding uses the nearest available grid point, not automatically the smaller one.",
    preview:"Less precision can alter a weight even though the original value does not change."
  },
  {
    id:"1.7",title:"Why do small formats save memory?",mode:"memory",initial:16,min:0,max:3,step:1,control:"Choose a storage format",
    question:"Imagine an LLM layer containing one million weights. If we change storage from 32 bits to 8 bits per weight, what happens to weight storage?",
    why:"Each weight uses fewer bits, so total storage shrinks. For one million weights, FP32 uses about 4 MB and an 8-bit representation uses about 1 MB, counting weights only. Real model runtime memory also includes other data and metadata.",
    instruction:"Switch the bit width and watch the same number of weights occupy a smaller or larger memory bar.",
    options:["It becomes four times smaller","It becomes four times larger","Nothing changes"],correct:0,
    success:"Yes. 32 ÷ 8 = 4, so the theoretical weight-only storage is one quarter.",misconception:"The number of weights stays the same; only bits per weight change. Actual runtime memory has other costs.",
    preview:"Bit width connects mathematical representation to the cost of running an LLM."
  },
  {
    id:"1.8",title:"How can softmax avoid overflow?",mode:"softmax",initial:1000,min:1,max:1000,step:1,control:"Largest attention score",
    question:"Softmax turns attention scores into probabilities. What if the scores are extremely large, such as [1000, 999]?",
    why:"A direct exponential of 1000 overflows ordinary floating-point computation. Subtracting the largest score produces [0, −1]. Softmax is unchanged because shifting every score equally cancels out in the ratio.",
    instruction:"Increase the score magnitude. Watch the stable probabilities remain the same while naive exponentiation becomes unsafe.",
    options:["Subtract the largest score first","Add 1000 to both scores","Round scores to integers"],correct:0,
    success:"Correct. Subtracting a shared maximum preserves softmax probabilities and avoids huge exponentials.",misconception:"Subtracting the same number from all scores does not change their softmax ratios. Adding a large constant makes overflow worse.",
    preview:"Numerical stability matters when model values pass through exponentials."
  },
  {
    id:"1.9",title:"Connect the whole number story",mode:"recap",initial:2,min:0,max:4,step:1,control:"Try another precision level",
    question:"An LLM learns a weight of 0.73. If it stores that weight on a grid spaced 0.25 apart, which value will it actually use?",
    why:"We began with bit patterns, learned how they encode integers and fractions, and saw how a limited set of representable values affects weights, memory and stable calculations. The stored value is sometimes an approximation of the learned value.",
    instruction:"Replay the rounding experiment and use the roadmap to explain how the representation choice reaches an LLM calculation.",
    options:["0.73 exactly","0.75","0.50"],correct:1,
    success:"Exactly. The model operates on its stored approximation, 0.75, in this simplified example.",misconception:"If the format only permits steps of 0.25, 0.73 cannot be stored exactly; 0.75 is the nearest available choice.",
    preview:"The next module can build on these representations when computing vectors and attention."
  }
];
export const bitWeights = (count: number) => Array.from({length:count},(_,i)=>2**(count-i-1));
export function signed4(x:number){return x>=8?x-16:x}
export function quantStep(p:number){return 2**(1-p)}
export function rounded(x:number,step:number){return Math.round(x/step)*step}
export function stablePair(high:number){const es=[1,Math.exp(-1)];return es.map(x=>x/(es[0]+es[1]))}
