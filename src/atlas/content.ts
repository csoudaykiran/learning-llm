import {clamp} from './math';

// Section 1.1 in reading order. See CURRICULUM.md for the source map.
function scene(id:string,name:string,role:string,question:string,explain:string,change:string,
  kid:string,equation:string,work:string,lines:[string,number,string][]) {
  let durationMs=0;
  const cues=lines.map(([op,seconds,text])=>{
    const startMs=durationMs;
    durationMs+=seconds*1000;
    return {op,startMs,text};
  });
  return {id,name,role,question,explain,change,kid,equation,work,cues,durationMs};
}
export const scenes=[
  scene('symbols','Symbols','The problem','How can a machine write a number?',
    'A number system gives us symbols and rules for writing, storing and calculating with quantities. Computers use two symbols. Each slot that holds a zero or a one is a bit.',
    'The same three dots can be counted in decimal or binary. Binary places double in value as you move left.',
    'You have three beads but only two stamps, 0 and 1. Put a 1 in the pairs box and a 1 in the singles box.',
    '11₂ = 1 × 2 + 1 × 1 = 3₁₀. The small number tells us which base to read.',
    'Adding one more gives 100₂. Four needs a new place to the left.',
    [['count',5,'Here are three dots. How can we write three using only zero and one?'],
     ['group',6,'Group two dots into a pair. One dot is left over.'],
     ['write',6,'One pair and one single. In binary we write one, one. It still means three.'],
     ['add',6,'Add a dot. Two pairs make a group of four. The same rules let us calculate.']]),
  scene('questions','Four questions','Design choices','What makes a format useful?',
    'A format tells the computer how to read a pattern. Ask how far its values reach, how close they can be, how much storage each needs and how quickly the hardware can do arithmetic.',
    'This small ruler represents whole numbers from zero through three. Another rule could give the same four patterns different meanings.',
    'How long is the ruler? How far apart are its ticks? How much room does a label need? How fast can you add?',
    'For this ruler the range is [0, 3]. Adjacent marks differ by 1. Each label takes 2 bits.',
    'Throughput = operations completed ÷ elapsed seconds. It depends on the device and operation.',
    [['range',5,'Range asks how far we can reach. This ruler starts at zero and ends at three.'],
    ['precision',5,'Precision asks how fine the steps are. Here the smallest step is one.'],
    ['memory',5,'Memory cost asks how much space one value takes. Each label here uses two bits.'],
    ['speed',6,'Speed asks how many sums a chip can finish per second. That depends on the hardware.']]),
  scene('zoom','Between marks','The limit','Can we mark every real number?',
    'Pick any two different real numbers. Their midpoint gives another number between them. You can repeat this forever, even in a tiny interval.',
    'A fixed register is a small storage space inside a processor. Its patterns run out. Real numbers never do.',
    'Fold a ribbon in half. Now fold just the left half. Imagine being able to keep folding forever.',
    'For endpoints a < b, the midpoint m = (a + b) / 2 always satisfies a < m < b.',
    'Between 0.5 and 0.5002 sits 0.5001. Zoom again and find 0.50005.',
    [['line',5,'Between zero and one lies one half. What if we look much closer?'],
    ['lens',6,'Stretch this tiny interval. Even here we can fit another number in the middle.'],
    ['again',6,'Halve the gap again. We can always find another number, but a chip has limited space.']]),
  scene('capacity','Bit budget','Prediction','How many patterns fit?',
    'Every bit offers two choices. Each time we add one bit, every old pattern gets two possible endings.',
    'The count gives an upper limit on distinct values. Some formats reserve patterns or use more than one pattern for the same value.',
    'Imagine opening two doors. Behind each door are two more. Count the paths after four doors in a row.',
    'With b bits the pattern count is 2ᵇ. Multiply by two once per bit.',
    'Eight bits give 256 patterns. Doubling the bit count squares the number of patterns.',
    [['ask',6,'One bit has two choices. Two bits have four. How many patterns do four bits give us?'],
    ['expand',6,'Double four to get eight, then double again. Four bits give sixteen patterns.'],
    ['table',8,'Eight bits give two hundred fifty six patterns. At thirty two bits we have billions, still a finite number.']]),
  scene('spacing','Place the dots','Design solution','Where should the 16 dots go?',
    'Start with equal gaps. If most inputs are near zero, shift marks toward the middle. More detail there comes at the cost of wider gaps elsewhere.',
    'These are sketches of spacing ideas. INT4 uses equal integer steps. NF4 concentrates values near zero. FP4 uses exponent ranges where step sizes can grow.',
    'You have sixteen stepping stones. Put more where people cross most often. Now the rest of the river has fewer stones.',
    'For a target x, the error is the shortest distance |x − y| over all available marks y.',
    'On a uniform ruler from −1 to 1, sixteen marks make fifteen gaps of size 2/15. Moving the marks keeps the count fixed.',
    [['uniform',6,'Give each pattern a dot. Equal gaps cover this line evenly, like scaled integers.'],
    ['dense',6,'Now pull dots toward zero. Nearby numbers get a closer match, but outer gaps grow.'],
    ['log',6,'Another option is to widen steps in stages as numbers grow. Compare all three rulers.']]),
  scene('data','Inside an LLM','Application','Which numbers occur most often?',
    'The bars count how often numbers occur. Weights are learned numbers, activations are signals produced during a calculation and gradients guide updates during training.',
    'A useful format keeps errors small for the numbers we expect. Rare large values can matter too. Try moving the dots in the Notebook.',
    'Think of a busy bus route. Many stops help in town, but a bus must still reach people far away.',
    'For n samples, mean absolute error is the sum of their distances to the nearest marks divided by n.',
    'A gradient of 1 is a thousand times the size of 0.001. A format may need to handle both.',
    [['weights',6,'Many learned weights cluster around zero. Placing more dots there can reduce rounding errors.'],
    ['activations',6,'Activations are signals inside the model. Some reach far from zero. Watch the outer bars.'],
    ['gradients',7,'Gradients tell us how to adjust weights. Their sizes can differ by thousands of times.'],
    ['match',6,'Choose the dots to fit the data. Keep the same four bits and try different placements in the Notebook.']])
];
export const names=scenes.map(s=>s.name);
export const simple=scenes.map(s=>s.kid);
export const equations=scenes.map(s=>s.equation);
export const insights=['A symbol gets its meaning from its position and the rules we choose.',
  'Range, precision, memory and speed answer different questions.',
  'A mark can store its own value exactly. Inputs between marks require approximation.',
  'Count the patterns before deciding what they mean.',
  'The bit budget fixes the number of patterns. The format decides where they land.',
  'Different types of model data may need different spacing.'];
export const lessons=['What Are Number Systems?', 'Why Number Systems Matter for AI',
  'The Precision-Efficiency Frontier','Levels of Number System Usage in LLMs',
  'Historical Timeline','The Role of Hardware'];
export const gate=()=>scenes[3].cues[1].startMs;
export function frame(i:number,ms:number) {
  const scene=scenes[i], time=clamp(ms,scene.durationMs);
  let j=0;
  while(j+1<scene.cues.length&&scene.cues[j+1].startMs<=time) j++;
  const cue=scene.cues[j], end=scene.cues[j+1]?.startMs??scene.durationMs;
  return {i,j,scene,time,cue,end,p:(time-cue.startMs)/(end-cue.startMs)};
}
export type Frame=ReturnType<typeof frame>;
export const storageKey='llm-for-math:atlas:v2';
export const speeds=[0.75,0.9,1,1.15,1.3,1.5];
export function restore(){
  try {
    const r=JSON.parse(localStorage.getItem(storageKey)||'{}');
    if(r.version===2&&Number.isInteger(r.i)&&scenes[r.i]&&Number.isFinite(r.ms))
      return {i:Number(r.i),ms:clamp(r.ms,scenes[r.i].durationMs),passed:r.passed===true,
        visited:scenes.map((_,i)=>r.visited?.[i]===true),finished:r.finished===true,
        speed:speeds.includes(r.speed)?Number(r.speed):1,cc:r.cc!==false,voice:r.voice!==false,
        guided:r.guided!==false,night:r.night===true};
  }catch{/* Private browsing can block storage. */}
  return {i:0,ms:0,passed:false,finished:false,visited:scenes.map(()=>false),
    speed:1,cc:true,voice:true,guided:true,night:false};
}
