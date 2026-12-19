export const formats = ["FP32", "BF16", "INT8", "INT4"];
export const weightGB = (i:number) => 70 * [32,16,8,4][i] / 8;
export const patterns = (bits:number) => 2 ** bits;
export const nearest = (bits:number) => {
  const intervals = patterns(bits)-1;
  return Math.round(.73*intervals)/intervals;
};
export const years = [
  ["1940s","ENIAC","Decimal registers held a fixed number of digits. Programmers had to track the decimal point."],
  ["1954","IBM 704","A hardware exponent let the decimal point’s binary equivalent move, accommodating very different scales."],
  ["1985","IEEE 754","A shared specification made floating-point formats and rounding more predictable across machines."],
  ["2012","AlexNet","GPUs running single-precision arithmetic trained a large image classifier, highlighting the value of parallel computation."],
  ["2017","Volta","Tensor cores accelerated FP16 matrix products with the option of accumulating into FP32."],
  ["2022","Hopper","FP8 matrix hardware paired with scaling helped keep values within a smaller range."],
  ["2024","BitNet b1.58","Researchers explored training with weights drawn from just three choices, −1, 0 and +1."]
];
export const stages = [
  ["Master weights","FP32","Keep a precise copy so small updates can build up."],
  ["Working copy","BF16","Round a temporary copy for fast matrix products."],
  ["Gradient sum","FP32","Add many contributions without losing as much detail."],
  ["Adam state","FP32","Track the average gradient and its average square over time."],
  ["Inference","INT4","Pack trained weights for generation after checking output quality."]
];
export const rates = [67,989,1979];
export const hardware = ["FP32","BF16","FP8"];
export const lessons = [
  {
    title:"What Are Number Systems?", question:"How do we represent an infinite world with finite bits?",
    scene:"The Infinite Number Line", control:"Bits", min:1,max:32,start:16,
    steps:[
      ["The Infinite World","Zoom in between 0.5 and 0.5002. Even this tiny interval contains infinitely many numbers. How could memory hold them all?"],
      ["Finite Representation","Give each bit pattern one position on a grid. Four bits buy 16 positions. Values between them round to a nearby point."],
      ["Range vs Precision","Stretch those same 16 positions from 0–1 to 0–10 and every gap grows tenfold. A wider range costs detail."],
      ["In Real LLMs","Many weights cluster near zero. Putting more positions there can reduce rounding errors for the most common weights."],
      ["Key Takeaways","Each extra bit doubles the available patterns. The format decides what those patterns mean."]
    ],
    note:"A number system gives symbols a meaning and rules for arithmetic. In a computer each bit is a switch with two states. Two switches give 00, 01, 10 and 11. With b switches there are 2ᵇ patterns. Some formats reserve patterns for special values.",
    try:"Move from 4 to 8 bits. How many more patterns do you get?", unit:"Patterns",
    quiz:["How many bit patterns fit in four bits?",["8","16","32"],1,"Each of the four bits has two choices. Multiply 2 × 2 × 2 × 2."]
  },
  {
    title:"Why Number Systems Matter for AI",question:"Can 70 billion weights fit in 80 GB?",
    scene:"Packing a 70B Model",control:"Format",min:0,max:3,start:0,
    steps:[
      ["The Memory Limit","At four bytes each, 70 billion weights need 280 GB. An 80 GB GPU runs out of room."],
      ["Fewer Bytes","BF16 uses two bytes per weight. That halves the storage bill, but 140 GB still exceeds the budget."],
      ["Making It Fit","INT8 cuts storage to 70 GB. The weights fit with 10 GB left for everything else."],
      ["Hidden Costs","INT4 needs 35 GB before scales, temporary buffers and the attention cache. Even these weights exceed 24 GB."],
      ["Key Takeaways","Check both memory and accuracy. Small gradients can round to zero and large activations can get clipped."]
    ],
    note:"A parameter is a learned number. Multiply the count by bits per parameter and divide by eight to get bytes. Here GB means one billion bytes. Packing two four-bit weights into one byte only counts their raw data. Training also needs gradients and optimizer state.",
    try:"Find the widest format whose weights fit under 80 GB.",unit:"Weights",
    quiz:["How much space do 70B packed INT4 weights need?",["17.5 GB","24 GB","35 GB"],2,"Two 4-bit weights share a byte. Divide 70 billion by two."]
  },
  {
    title:"The Precision-Efficiency Frontier",question:"How few bits can we use before an error matters?",
    scene:"Rounding a Weight",control:"Bits",min:2,max:8,start:2,
    steps:[
      ["The Miss","Our weight is 0.73. Two bits give just four evenly spaced choices from 0 to 1. None lands on the target."],
      ["Nearest Point","Choose the closest point. At two bits that is 2/3. The distance to 0.73 is about 0.0633."],
      ["Error Budget","Suppose the error must be below 0.01. Four bits give 11/15, about 0.7333. This passes."],
      ["In Real LLMs","A stored weight is rounded once. A running gradient sum is rounded repeatedly, so small losses can accumulate."],
      ["Key Takeaways","Test the smallest format that meets your tolerance. A finer grid lowers worst-case error, but a particular point may move farther away."]
    ],
    note:"Quantization replaces a continuous choice with one of a finite set of values. Here both endpoints count, so 2ᵇ points make 2ᵇ − 1 gaps. Divide one by that gap count to find the spacing. Nearest-point rounding misses by at most half a gap inside this interval.",
    try:"Compare 4 and 5 bits. Does this weight always get closer?",unit:"Abs. error",
    quiz:["Why keep a wider gradient sum?",["Rounding repeats","It saves memory","It removes all errors"],0,"Every addition rounds the running sum. A tiny contribution can disappear."]
  },
  {
    title:"Levels of Number System Usage in LLMs",question:"Why would one model need several formats?",
    scene:"Inside a Mixed-Precision Model",control:"Stage",min:0,max:4,start:0,
    steps:[
      ["Tiny Updates","If we round every training update too early, a weight can stop changing. Keep a high-precision master copy."],
      ["Fast Products","Make a BF16 copy for the forward pass. Matrix units can process more of these smaller inputs at once."],
      ["Reliable Sums","During backpropagation, collect contributions in a wider accumulator before updating weights."],
      ["Optimizer State","Adam remembers two statistics per weight. Keeping both in FP32 costs eight bytes per weight."],
      ["Inference","When training ends, discard the optimizer state. A tested low-bit copy can serve predictions."]
    ],
    note:"Mixed precision assigns formats by job. One training setup keeps four bytes for a master weight, eight for Adam’s two statistics and two for a working copy. That makes 14 bytes per parameter before gradients and activations. Inference can use a separate compressed copy.",
    try:"Trace one weight from training to inference.",unit:"Example",
    quiz:["Which copy should retain tiny updates?",["INT4 inference","FP32 master","BF16 working"],1,"The master copy carries changes across training steps. Extra precision protects small updates."]
  },
  {
    title:"Historical Timeline",question:"What problems drove the shift from decimal digits to low-bit AI?",
    scene:"Milestones in Number Formats",control:"Year",min:0,max:6,start:0,
    steps:[
      ["Fixed Digits","Early decimal machines had limited room. Very large and very small quantities were awkward to combine."],
      ["Floating Point","An exponent moved the point. Hardware could now handle a much wider range without manual rescaling."],
      ["Shared Rules","Machines disagreed about rounding. IEEE 754 gave programmers a common set of rules."],
      ["GPU Computing","Training demanded more matrix products. GPUs and later specialized units made lower precision attractive."],
      ["New Formats","FP8 and ternary weights explore different ways to reduce cost. Accuracy still has to be measured."]
    ],
    note:"The timeline shows selected milestones. Floating point addressed range, standards addressed consistency and specialized hardware addressed throughput. Recent experiments also change how models learn, so they can tolerate a smaller set of possible weights.",
    try:"Scrub through the milestones to see what changed.",unit:"Year",
    quiz:["What did IEEE 754 address in 1985?",["Common floating-point rules","FP8 acceleration","Ternary training"],0,"The standard defined formats and rounding behavior across implementations."]
  },
  {
    title:"The Role of Hardware",question:"Does halving the bits always double the speed?",
    scene:"Peak Arithmetic on H100 SXM",control:"Format",min:0,max:2,start:0,
    steps:[
      ["The Bottleneck","A GPU may spend time calculating or waiting for data. Smaller numbers help differently in each case."],
      ["Matrix Units","Tensor cores specialize in matrix operations. BF16 can use a much faster path than ordinary FP32 arithmetic."],
      ["FP8 Support","With compatible hardware and kernels, FP8 roughly doubles peak dense matrix throughput over BF16 here."],
      ["Moving Data","If memory traffic dominates, faster multiplication alone changes little. Smaller weights reduce bytes transferred."],
      ["Key Takeaways","Check device support and measure the whole workload. Peak operations per second are an upper bound."]
    ],
    note:"One TFLOP/s means a trillion floating-point operations per second. The bars compare rounded theoretical dense peaks for standard FP32 cores and BF16 or FP8 tensor cores on H100 SXM. Conversion, memory traffic, scaling and unsupported operations can reduce the actual gain.",
    try:"Compare the peak rates of BF16 and FP8.",unit:"TFLOP/s",
    quiz:["Why might FP8 give little speedup?",["It always uses more bytes","It disables caching","Data movement dominates"],2,"Faster arithmetic helps only the part of the workload spent doing arithmetic."]
  }
] satisfies Array<{
  title:string; question:string; scene:string; control:string; min:number; max:number; start:number;
  steps:string[][]; note:string; try:string; unit:string; quiz:[string,string[],number,string]
}>;
