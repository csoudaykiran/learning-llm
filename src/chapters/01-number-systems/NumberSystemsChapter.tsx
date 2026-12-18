import {useEffect,useState} from "react";
import {lessons, bitWeights, signed4, quantStep, rounded, stablePair, type Lesson} from "./content";
import "./chapter.css";

const storeKey="learning-llm-number-systems-chapter-1-v1";
function readDone():string[]{try{const a=JSON.parse(localStorage.getItem(storeKey)||"[]");return Array.isArray(a)?a.filter((x:unknown)=>typeof x==="string"&&lessons.some(l=>l.id===x)):[]}catch{return []}}
function fmt(x:number){return Number(x.toFixed(5)).toString()}
function binary(x:number,n:number){return x.toString(2).padStart(n,"0")}
function BitMotion({value,weights,onToggle,phase}:{value:number;weights:number[];onToggle:(v:number)=>void;phase:number}){
 const bits=binary(value,weights.length);
 const contributes=weights.map((w,i)=>bits[i]==="1"?w:0);
 return <div className="ns-bit-motion">
  <div className="ns-bit-grid" style={{gridTemplateColumns:`repeat(${weights.length},minmax(0,1fr))`}}>
   {weights.map((w,i)=><button className={bits[i]==="1"?"ns-bit on":"ns-bit"} type="button" aria-label={`Bit ${i+1}, place value ${w}, currently ${bits[i]}. Toggle`} aria-pressed={bits[i]==="1"} key={i} onClick={()=>onToggle(value^(1<<(weights.length-i-1)))}><small>{w}</small><b>{bits[i]}</b></button>)}
  </div>
  <svg viewBox="0 0 480 164" className="ns-motion-svg" role="img" aria-label="Selected bit place-values travel to a common sum">
   <path d="M20 115 H460" stroke="currentColor" opacity=".16"/>
   {weights.map((w,i)=>{const x=30+(i+.5)*420/weights.length;const targetX=240+(i-(weights.length-1)/2)*11;return <g key={i}><path d={`M${x} 20 V110 H${targetX}`} stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" opacity=".16"/>{bits[i]==="1"&&<><circle cx={phase>=2?targetX:x} cy={phase>=2?118:20} r="15" fill="#65ebbe" stroke="#0b423d" strokeWidth="1" className="ns-flying"/><text x={phase>=2?targetX:x} y={phase>=2?122:24} textAnchor="middle" fontWeight="bold" fontSize="11" fill="#093d38" className="ns-flying-label">{fmt(w)}</text></>}</g>})}
   <text x="240" y="157" textAnchor="middle" fill="currentColor" fontSize="13">{phase>=3?`Sum = ${fmt(contributes.reduce((a,b)=>a+b,0))}`:"Each selected place moves into the total"}</text>
  </svg>
  {phase>=3&&<p className="ns-work" aria-live="polite">{contributes.map(fmt).join(" + ")} = <b>{fmt(contributes.reduce((a,b)=>a+b,0))}</b></p>}
 </div>
}
function NumberLine({step,phase}:{step:number;phase:number}){
 const target=.73,stored=rounded(target,step),x=(v:number)=>40+v*500;
 return <div><svg className="ns-line" viewBox="0 0 580 165" role="img" aria-label={`Target 0.73, stored nearest grid value ${fmt(stored)} with spacing ${fmt(step)}`}>
 <line x1="40" y1="82" x2="540" y2="82" stroke="currentColor" strokeWidth="2"/>
 {Array.from({length:Math.round(1/step)+1},(_,i)=>i*step).map((v,i)=><g key={i}><line x1={x(v)} y1="76" x2={x(v)} y2="89" stroke="#5cc6a8"/>{(i===0||i===Math.round(1/step)||i%Math.max(1,Math.round(1/(step*4)))===0)&&<text x={x(v)} y="111" textAnchor="middle" fontSize="12" fill="currentColor">{fmt(v)}</text>}</g>)}
 <circle cx={x(target)} cy="82" r="8" fill="#ffba68"/><path d={`M${x(target)} 66 V27`} stroke="#ffba68" strokeWidth="2"/><text x={x(target)} y="19" fontSize="14" fill="currentColor" textAnchor="middle">Target 0.73</text>
 {phase>=2&&<><circle cx={x(stored)} cy="82" r="9" fill="#76f0c5" className="ns-appear"/><path d={`M${x(stored)} 96 V132`} stroke="#76f0c5" strokeWidth="2"/><text x={x(stored)} y="150" textAnchor="middle" fontSize="14" fill="currentColor">Stored {fmt(stored)}</text></>}
 </svg>{phase>=3&&<p className="ns-work">Nearest grid value: {fmt(stored)} · Error: |0.73 − {fmt(stored)}| = <b>{fmt(Math.abs(target-stored))}</b></p>}</div>
}
function Lab({lesson,value,onValue,phase}:{lesson:Lesson;value:number;onValue:(n:number)=>void;phase:number}){
 const mode=lesson.mode;
 if(mode==="capacity")return <div className="ns-visual"><div className="ns-capacity-hero"><span>Two choices per bit</span><strong>{phase>=3?Math.pow(2,value):"?"}</strong><span>distinct patterns</span></div><div className="ns-bit-grid" style={{gridTemplateColumns:`repeat(${Math.min(value,8)},1fr)`}}>{Array.from({length:value},(_,i)=><div className="ns-bit" key={i}><small>Bit {i+1}</small><b>0 / 1</b></div>)}</div><p className="ns-work">{phase>=2?`${Array.from({length:value},()=> "2").join(" × ")} = 2^${value} = ${2**value}`:"Every additional bit doubles the choices."}</p></div>;
 if(mode==="binary"||mode==="signed"||mode==="fraction"){
  const w=mode==="fraction"?[.5,.25,.125,.0625]:mode==="signed"?[-8,4,2,1]:bitWeights(4);
  return <div className="ns-visual"><p className="ns-above">The pattern <b>{mode==="fraction"?"0.":""}{binary(value,4)}</b> {mode==="signed"?"read using signed place values":mode==="fraction"?"read after the binary point":"read using powers of two"}</p><BitMotion value={value} weights={w} onToggle={onValue} phase={phase}/>{mode==="signed"&&<p className="ns-work">Same bits, different rules: unsigned <b>{value}</b> · signed <b>{signed4(value)}</b>.</p>}</div>
 }
 if(mode==="floating"){const result=1.5*2**value;return <div className="ns-visual"><div className="ns-parts"><div><small>Sign</small><b>+</b></div><span>×</span><div><small>Significand</small><b>1.5</b></div><span>×</span><div><small>Scale</small><b>2<sup>{value}</sup></b></div></div><div className="ns-result"><span>{phase>=2?"↓ calculate":"↓ combine"}</span><strong>{phase>=3?fmt(result):"…"}</strong></div><p className="ns-work">{phase>=3?`1.5 × 2^${value} = ${fmt(result)}`:"Move the exponent to change the scale. The significant digits stay 1.5."}</p></div>}
 if(mode==="precision"||mode==="recap")return <div className="ns-visual"><NumberLine step={quantStep(value)} phase={phase}/><p className="ns-work">Step size = {fmt(quantStep(value))}. A smaller step permits more possible stored values in the same range.</p></div>;
 if(mode==="memory"){const bits=[32,16,8,4][value],mb=bits/8;return <div className="ns-visual"><p className="ns-above">1,000,000 weights × {bits} bits per weight</p><div className="ns-memory-bar"><div className="ns-memory-fill" style={{width:(bits/32*100)+"%"}}>{bits} bits</div></div><div className="ns-memory-labels"><span>Current: {phase>=3?fmt(mb):"?"} MB</span><span>32-bit baseline: 4 MB</span></div><p className="ns-work">{phase>=3?`1,000,000 × ${bits} ÷ 8 ÷ 1,000,000 = ${fmt(mb)} MB (weights only)`:"Smaller formats use fewer storage bits per weight."}</p></div>}
 if(mode==="softmax"){const [a,b]=stablePair(value);return <div className="ns-visual"><div className="ns-parts"><div><small>Raw scores</small><b>[{value}, {value-1}]</b></div><span>→</span><div><small>Subtract max</small><b>[0, −1]</b></div></div><div className="ns-prob"><div><span>First token</span><div><i style={{width:phase>=2?(a*100)+"%":"0%"}}/></div><b>{phase>=3?fmt(a*100)+"%":"…"}</b></div><div><span>Second token</span><div><i style={{width:phase>=2?(b*100)+"%":"0%"}}/></div><b>{phase>=3?fmt(b*100)+"%":"…"}</b></div></div><p className="ns-work">{phase>=3?`exp(0) / (exp(0) + exp(−1)) ≈ ${fmt(a)}`:"Shift the scores first. Their relative difference is still one."}</p></div>}
 return null;
}
function mathInfo(mode:Lesson["mode"],value:number){
 switch(mode){
 case "capacity":return [`Patterns = 2^${value} = ${2**value}`,`print(2 ** ${value})`];
 case "binary":return [`${binary(value,4)}₂ = ${bitWeights(4).map((w,i)=>w*Number(binary(value,4)[i])).join(" + ")} = ${value}`,`print(int("${binary(value,4)}", 2))`];
 case "signed":return [`${binary(value,4)}₂ = ${[-8,4,2,1].map((w,i)=>w*Number(binary(value,4)[i])).join(" + ")} = ${signed4(value)}`,`x = ${value}\nprint(x - 16 if x >= 8 else x)`];
 case "fraction":return [`Fractional weights: 1/2, 1/4, 1/8, 1/16. Current: ${fmt(value/16)}`,`bits = "${binary(value,4)}"\nprint(sum(int(b) * 2**(-i-1) for i,b in enumerate(bits)))`];
 case "floating":return [`value = +1.5 × 2^${value} = ${fmt(1.5*2**value)}`,`print(1.5 * 2 ** (${value}))`];
 case "precision":case "recap":return [`quantize(0.73, ${fmt(quantStep(value))}) = ${fmt(rounded(.73,quantStep(value)))}`,`step = ${quantStep(value)}\nprint(round(0.73 / step) * step)`];
 case "memory":return [`1,000,000 × ${[32,16,8,4][value]} ÷ 8 bytes = ${[32,16,8,4][value]/8} MB`,`bits = ${[32,16,8,4][value]}\nprint(1_000_000 * bits / 8 / 1_000_000)`];
 case "softmax":return [`softmax([${value},${value-1}]) = softmax([0,−1]) ≈ [0.7311,0.2689]`,`import math\ns = [${value}, ${value-1}]\ne = [math.exp(v - max(s)) for v in s]\nprint([v / sum(e) for v in e])`];
 }
}
export function NumberSystemsChapter(){
 const locate=()=>{const match=location.hash.match(/^#\/chapter\/01\/(1\.\d+)$/);const found=lessons.findIndex(l=>l.id===match?.[1]);return found>=0?found:0};
 const [index,setIndex]=useState(locate),[value,setValue]=useState(lessons[locate()].initial),[phase,setPhase]=useState(0),[playing,setPlaying]=useState(false),[answer,setAnswer]=useState(-1),[done,setDone]=useState<string[]>(readDone),[depth,setDepth]=useState<"picture"|"math"|"code">("picture");
 const current=lessons[index],complete=done.includes(current.id);
 function move(to:number){const next=Math.max(0,Math.min(lessons.length-1,to));setIndex(next);setValue(lessons[next].initial);setPhase(0);setPlaying(false);setAnswer(-1);setDepth("picture");const hash=`#/chapter/01/${lessons[next].id}`;if(location.hash!==hash)location.hash=hash;window.scrollTo({top:0,behavior:"auto"})}
 useEffect(()=>{const sync=()=>{const next=locate();if(next!==index){setIndex(next);setValue(lessons[next].initial);setPhase(0);setPlaying(false);setAnswer(-1)}};window.addEventListener("hashchange",sync);return()=>window.removeEventListener("hashchange",sync)},[index]);
 useEffect(()=>{if(!playing)return;const timer=window.setInterval(()=>setPhase(p=>Math.min(p+1,3)),1150);return()=>clearInterval(timer)},[playing]);
 useEffect(()=>{if(phase===3)setPlaying(false)},[phase]);
 useEffect(()=>{try{localStorage.setItem(storeKey,JSON.stringify(done))}catch{}},[done]);
 useEffect(()=>{if(phase===3&&answer===current.correct&&!complete)setDone(d=>[...d,current.id])},[phase,answer,current,complete]);
 const bits=current.mode==="memory"?[32,16,8,4][value]:value;
 const [formula,code]=mathInfo(current.mode,value);
 return <div className="ns-chapter"><header className="ns-header"><a href="#/chapter/01/1.1" className="ns-brand">∑ <span>Math for LLMs</span></a><div className="ns-header-actions"><span className="ns-muted">CHAPTER 01 / NUMBER SYSTEMS</span><a href="#/legacy" className="ns-legacy">Existing full lab ↗</a></div></header>
 <div className="ns-shell"><aside className="ns-sidebar"><p className="ns-eyebrow">CHAPTER 01</p><h2>Numbers are the foundation</h2><p>One idea at a time. See every calculation come to life.</p><div className="ns-progress"><span>{done.length} of {lessons.length} mastered</span><progress value={done.length} max={lessons.length}/></div><nav aria-label="Chapter sessions">{lessons.map((l,j)=><button key={l.id} type="button" onClick={()=>move(j)} aria-current={j===index?"step":undefined}><span className="ns-session-num">{l.id}</span><span>{l.title}</span>{done.includes(l.id)&&<span className="ns-tick">✓</span>}</button>)}</nav></aside>
 <main className="ns-main"><div className="ns-meta"><span>SESSION {current.id}</span><span>{index+1} / {lessons.length}</span></div><h1>{current.title}</h1><div className="ns-intro"><span className="ns-eyebrow">START WITH A QUESTION</span><p>{current.question}</p></div><div className="ns-why"><span className="ns-eyebrow">WHY THIS MATTERS</span><p>{current.why}</p></div>
 <section className="ns-studio" aria-labelledby="studio-heading"><div className="ns-studio-heading"><div><span className="ns-eyebrow">INTERACTIVE STORYBOARD</span><h2 id="studio-heading">Watch the numbers move</h2></div><div className="ns-play-controls"><button type="button" onClick={()=>{setPhase(0);setPlaying(true)}}>▶ Play</button><button type="button" onClick={()=>setPlaying(false)} disabled={!playing}>Pause</button><button type="button" onClick={()=>{setPhase(p=>Math.min(3,p+1));setPlaying(false)}} disabled={phase===3}>Next frame →</button></div></div><p className="ns-instruction">{current.instruction}</p><div className="ns-frame-label"><span>FRAME {phase+1} / 4</span><span>{["Meet the input","Identify the parts","Follow the movement","Read the result"][phase]}</span></div><Lab lesson={current} value={value} onValue={n=>{setValue(n);setPhase(0);setPlaying(false)}} phase={phase}/>
 <div className="ns-control"><label htmlFor="ns-range">{current.control}: <output>{current.mode==="memory"?bits:value}</output></label><input id="ns-range" type="range" min={current.min} max={current.max} step={current.step} value={value} onChange={e=>{setValue(Number(e.target.value));setPhase(0);setPlaying(false)}}/><div className="ns-range-note">Change this value, then press Play to follow the effect through the calculation.</div></div>
 <div className="ns-views"><div className="ns-view-tabs" role="group" aria-label="Explanation view">{(["picture","math","code"] as const).map(v=><button key={v} aria-pressed={depth===v} onClick={()=>setDepth(v)}>{v==="picture"?"Plain English":v==="math"?"Show the math":"See Python"}</button>)}</div><div className="ns-view-panel" aria-live="polite">{depth==="picture"?<p>{current.preview}</p>:depth==="math"?<p>{formula}</p>:<pre>{code}</pre>}</div></div></section>
 <section className="ns-quiz"><span className="ns-eyebrow">YOUR TURN · CHECK UNDERSTANDING</span><h2>{index===0?"How many patterns?":"Make a prediction"}</h2><p>{index===0?"With four bits, which answer is correct?":index===1?"What is thirteen in binary?":index===2?"Read 1101 as four-bit two's complement.":index===3?"What value does .1010₂ represent?":index===4?"What happens when the exponent rises by one?":index===5?"Which value is closest to 0.73 on a 0.25 grid?":index===6?"How does 8-bit storage compare to 32-bit storage?":index===7?"What makes the softmax calculation numerically stable?":"Which value gets stored on the 0.25 grid?"}</p><div className="ns-quiz-options">{current.options.map((option,j)=><button type="button" key={option} aria-pressed={answer===j} onClick={()=>setAnswer(j)}>{option}</button>)}</div>{answer>=0&&<p className={answer===current.correct?"ns-feedback correct":"ns-feedback"} role="status">{answer===current.correct?current.success:current.misconception} {answer===current.correct&&phase<3?"Now play the full calculation to complete this session.":""}</p>}{complete&&<p className="ns-feedback correct">✓ Session mastered. You can always revisit and experiment.</p>}</section>
 <section className="ns-roadmap"><div><span className="ns-eyebrow">FOLLOW THE COMPLETE FLOW</span><h2>Where does today's idea fit?</h2><p>Every step stays on this map. Learned stages reveal their explanations, and upcoming stages remain hidden until you reach them.</p></div><ol>{lessons.map((l,j)=><li key={l.id} className={j===index?"now":j<index?"past":"future"}><span>{l.id}</span><div><b>{l.title}</b><p>{j<=index?l.preview:"You'll discover the calculation in this session."}</p></div><span aria-hidden="true">{j<index?"✓":j===index?"●":"○"}</span></li>)}</ol></section><footer className="ns-bottom"><button type="button" disabled={index===0} onClick={()=>move(index-1)}>← Previous session</button><button type="button" disabled={index===lessons.length-1} onClick={()=>move(index+1)}>Next session →</button></footer></main></div></div>;
}
