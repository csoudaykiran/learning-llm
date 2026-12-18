export type IntuitionBeat = {
 id: string; title: string; question: string; why: string; watch: string; key: string;
};
export const intuitionBeats: IntuitionBeat[] = [
 {id:"1.1",title:"What can a computer represent?",question:"If a model needs to remember a number, how many different values can four bits distinguish?",why:"A bit has two states. Four bits give 2 × 2 × 2 × 2 = 16 distinct patterns. A number format decides what those patterns mean, so limited bits also limit which values can be stored.",watch:"Follow the incoming number to a small collection of representable points.",key:"Range means the largest and smallest representable values. Resolution means the gap between neighbors."},
 {id:"1.2",title:"Why does this matter for an LLM?",question:"What happens to weight storage when the same model uses fewer bits for every weight?",why:"A language model stores huge arrays of numerical weights and uses intermediate activations and gradients. Their format affects weight storage and the accuracy of computations. Saving memory does not guarantee identical answers.",watch:"Move one million weights into different-size storage boxes.",key:"Weight-only memory excludes optimizer states, activations, KV cache, and other runtime costs."},
 {id:"1.3",title:"The precision versus efficiency trade-off",question:"If we squeeze the storage, do we always keep the original value?",why:"With fewer available values, a stored number may move to the closest allowed point. A format with more bits can usually offer a finer grid over the same range, but uses more storage.",watch:"Watch the target 0.73 and the nearest stored point separate or meet as the grid changes.",key:"The numerical error in this example is the distance between the target and the chosen grid point."},
 {id:"1.4",title:"Different parts use different formats",question:"Why not store every number in the model using the same format?",why:"Operations have different needs. Many deployments compress stored weights; training often uses lower-precision matrix arithmetic alongside higher-precision accumulations and optimizer states. Actual choices depend on the model and hardware.",watch:"Follow a weight through storage, computation, accumulation, and updating.",key:"This is a conceptual workflow. It does not describe the exact configuration of every LLM."},
 {id:"1.5",title:"How did number formats evolve?",question:"Why did machine-learning systems move beyond only 32-bit floating point?",why:"Hardware and numerical methods improved together. FP32 is familiar; FP16 and BF16 made reduced-precision neural computations practical; FP8 and compact integer formats expanded some training and inference options.",watch:"Scrub through the milestones. Each one answers a different pressure: memory, numerical range, or computational throughput.",key:"The timeline highlights concepts, not a claim that every model adopted the same format in the same year."},
 {id:"1.6",title:"Hardware decides what is fast",question:"Would a four-bit number always make a model four times faster?",why:"No. A smaller value can reduce memory traffic, but speed also depends on the processor, supported instructions, conversion steps, arithmetic precision, and whether moving data or doing math is the bottleneck.",watch:"Compare an illustrative arithmetic path with and without a native compact-format unit.",key:"The diagram shows relative stages, not measured GPU benchmarks. Real performance must be measured on the target device."}
];
export function capacity(bits:number){if(!Number.isInteger(bits)||bits<1||bits>16)throw Error("bits must be an integer from 1 to 16");return 2**bits}
export function weightMB(bits:number,weights=1_000_000){if(!Number.isInteger(bits)||bits<1||!Number.isFinite(weights)||weights<0)throw Error("invalid storage");return weights*bits/8/1_000_000}
export function gridStep(bits:number){return 1/(capacity(bits)-1)}
export function nearest(value:number,bits:number){const step=gridStep(bits);return Math.max(0,Math.min(1,Math.round(value/step)*step))}

export const intuitionDetails = [
 {heading:"Four questions every number format must answer", points:[
  "Range: which small and large values can the format represent?",
  "Precision: how closely can it store numbers between the endpoints?",
  "Memory: how many bits does each stored value require?",
  "Hardware: can the device perform operations efficiently in this format?"
 ],example:"Four bits have 16 patterns. The same pattern count can be assigned to different numerical values depending on the encoding."},
 {heading:"A 70-billion-parameter weight-storage example",points:[
  "At 32 bits per parameter: 70 billion × 4 bytes = about 280 GB.",
  "At 16 bits: 70 billion × 2 bytes = about 140 GB.",
  "At 8 bits: 70 billion × 1 byte = about 70 GB.",
  "At 4 bits: 70 billion × 0.5 bytes = about 35 GB."
 ],example:"These are theoretical weights-only figures, with decimal GB and no additional metadata. Running a model also requires memory for activation buffers, cached attention keys and values, runtime structures and sometimes optimizer states. Precision changes can affect model quality."},
 {heading:"What do we gain and what might we lose?",points:[
  "Keeping more distinct numerical values can reduce rounding and quantization error.",
  "Reducing bit width decreases storage size and can reduce memory traffic.",
  "A smaller format may have less range, less precision, or both, depending on the encoding.",
  "Some operations are sensitive to tiny changes, while others can tolerate them."
 ],example:"For the illustrative uniform grid between 0 and 1, four bits offer 16 positions. Real FP16, BF16 and 4-bit schemes distribute their values differently."},
 {heading:"Why mixed precision is useful",points:[
  "Stored inference weights may be compressed to save memory, then interpreted or converted for computation.",
  "Matrix multiplication may use lower-precision inputs on specialized hardware.",
  "Accumulation often uses a wider format to preserve small additions.",
  "Optimizer states and some training updates are commonly stored at higher precision."
 ],example:"This diagram is a conceptual training-oriented pipeline; an inference-only pipeline does not have a training weight update. Exact formats depend on each model, kernel, and GPU."},
 {heading:"A short, selective history",points:[
  "Early deep-learning workloads commonly used FP32 on GPUs.",
  "FP16 acceleration expanded with specialized tensor hardware, while BF16 offered a broader exponent range.",
  "FP8 hardware expanded lower-precision options for suitable training and inference operations.",
  "INT8 and 4-bit weight compression techniques made many inference systems more memory efficient."
 ],example:"The dates and sequence are illustrative milestones. Hardware availability and software adoption are not identical, and no single format universally replaces the others."},
 {heading:"Smaller numbers are not automatically faster",points:[
  "Memory bandwidth matters when the processor spends time waiting for numbers to arrive.",
  "The processor must have instructions or kernels that support the chosen number format.",
  "Converting compressed numbers into a compute format costs additional work.",
  "A smaller format can be slower if conversion or unsupported arithmetic outweighs the bandwidth benefit."
 ],example:"Compare the same operation on the actual target GPU and workload. A weight-storage reduction is a storage calculation, not a reliable throughput prediction."}
] as const;
