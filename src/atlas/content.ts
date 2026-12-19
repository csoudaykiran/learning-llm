import {scenes as stops} from '../../docs/atlas/lesson.json';
import {clamp} from './math';

export const scenes=stops;
export const names=['One weight','Bit patterns','The grid','Rounding','More bits','Memory cost'];
export const lessons=['What Are Number Systems?', 'Why Number Systems Matter for AI',
  'The Precision-Efficiency Frontier','Levels of Number System Usage in LLMs',
  'Historical Timeline','The Role of Hardware'];
export const insights=[
  'A weight is one number a model learns. Saving it means choosing a pattern that memory can hold.',
  'Each new bit doubles the choices. The pattern is a label. We still need a rule for reading it.',
  'Count the spaces between marks. Four marks make just three equal gaps.',
  'Rounding chooses a nearby value. The distance from the original is the absolute error.',
  'A smaller gap reduces the worst possible error. An individual number may still move farther away.',
  'An extra two bits seems tiny until you multiply it by a billion weights.'
];
export const simple=[
  'Think of a tiny locker. You want to leave a message for yourself using only two light switches.',
  'Leave the first switch off and try both ways for the second. Now turn the first on and repeat.',
  'Imagine four stepping stones between two riverbanks, including one on each bank. Count the jumps.',
  'Which stone is closer to your foot? The farther you have to move, the bigger the mistake.',
  'Add more stepping stones without moving either bank. The longest jump gets shorter.',
  'Adding two switches to every locker takes space. Imagine a billion lockers!'
];
export const equations=[
  'x = 0.73 is our original weight. We have b = 2 bits. A bit is a switch that holds either 0 or 1.',
  'N = 2ᵇ. Each of b bits has two choices. N counts all possible labels.',
  'With N marks there are N − 1 gaps. Step size Δ = 1 / (N − 1) on the unit interval.',
  'For a mark y, its distance from x is |x − y|. Compare the two neighboring distances.',
  'The maximum error on this grid is Δ / 2. Halving the gap halves that upper bound.',
  'For n weights at b bits each, bytes = n × b / 8. Here n = 1,000,000,000.'
];
export const gate=()=>scenes[3].cues[1].startMs;
export function frame(i:number,ms:number) {
  const scene=scenes[i], time=clamp(ms,scene.durationMs);
  let j=0;
  while(j+1<scene.cues.length&&scene.cues[j+1].startMs<=time) j++;
  const cue=scene.cues[j], end=scene.cues[j+1]?.startMs??scene.durationMs;
  return {i,j,scene,time,cue,end,p:(time-cue.startMs)/(end-cue.startMs)};
}
export type Frame=ReturnType<typeof frame>;
export const storageKey='llm-for-math:atlas:v1';
export const speeds=[0.75,0.9,1,1.15,1.3,1.5];
export function restore(){
  try {
    const r=JSON.parse(localStorage.getItem(storageKey)||'{}');
    if(r.version===1&&Number.isInteger(r.i)&&scenes[r.i]&&Number.isFinite(r.ms))
      return {i:Number(r.i),ms:clamp(r.ms,scenes[r.i].durationMs),passed:r.passed===true,
        visited:scenes.map((_,i)=>r.visited?.[i]===true),finished:r.finished===true,
        speed:speeds.includes(r.speed)?Number(r.speed):1,cc:r.cc!==false,voice:r.voice!==false,
        guided:r.guided!==false,night:r.night===true};
  }catch{/* Private browsing can block storage. */}
  return {i:0,ms:0,passed:false,finished:false,visited:scenes.map(()=>false),
    speed:1,cc:true,voice:true,guided:true,night:false};
}
