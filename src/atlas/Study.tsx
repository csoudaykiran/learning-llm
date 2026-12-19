import {useState} from 'react';
import {simple,insights,names,equations,scenes} from './content';
import type {Player} from './usePlayer';

export function Study({player:a}:{player:Player}){
  const [tab,set]=useState(0),[level,choose]=useState(1);
  const {i,scene,cue}=a.f;
  const hidden=i===3&&cue.op!=='read';
  const math=[
    'A bit has two states, 0 or 1. Our memory has two bits for one number.',
    '2 choices × 2 choices = 4 codes. A third bit doubles that to eight.',
    'Step = (1 − 0) / (4 − 1) = 1/3. Index 2 sits at 2 × 1/3.',
    hidden?'Compare |0.73 − 2/3| with |0.73 − 1|. Which distance is smaller?':'0.73 × 3 = 2.19 → index 2. Read 2/3. Error = |0.73 − 2/3| = 19/300.',
    cue.op==='read'?'0.73 × 15 = 10.95 → index 11. Read 11/15. Error = 1/300.':'2⁴ = 16 marks. With 15 gaps the spacing is 1/15.',
    '1 billion × 4 / 8 = 500 million bytes. Two bits need 250 million. MB means one million bytes.'
  ];
  return <div className="paper study">
    <div className="seg">{['Explain','Scenes','Math'].map((x,k)=><button key={x} aria-pressed={tab===k} onClick={()=>set(k)}>{x}</button>)}</div>
    {tab===1?<div className="stops">{scenes.map((s,j)=><button key={s.id} aria-current={i===j?'step':undefined} onClick={()=>a.jump(j)}>
      <b>{a.visited[j]?'✓':j+1}　{names[j]}</b><br/>{s.question}</button>)}</div>:<>
      <div className="eyebrow">{scene.role}　·　{String(i+1).padStart(2,'0')} / 06</div>
      <h2>{scene.question}</h2>
      {tab===0&&<label>Level　<select value={level} onChange={e=>choose(+e.target.value)}>{['Kid','Normal','Equations'].map((x,j)=><option value={j} key={x}>{x}</option>)}</select></label>}
      <p>{tab===2?equations[i]:[simple[i],hidden?'Imagine the number must land on a mark. You can move left or right. Find the shorter trip.':i===4&&cue.op!=='read'?'Try the same rule with four bits. Keep the target and both ends of the ruler fixed.':scene.explain,equations[i]][level]}</p>
      <div className="idea"><b>{tab===2?'Work it out':'Key idea'}</b><p>{tab===2?math[i]:insights[i]}</p></div>
      <h3>{hidden?'Before you choose':'What changed?'}</h3>
      <p>{hidden?'The ring stays at 0.73. We move only a copy.':i===4&&cue.op!=='read'?'Two more switches give four times as many marks.':scene.change}</p>
      <details key={scene.id}><summary>Scene transcript</summary>
        {scene.cues.map((line,k)=><p key={line.startMs}>{hidden&&k>0?'Continue after the prediction to read this part.':line.text}</p>).slice(0,hidden?2:undefined)}
      </details>
    </>}
  </div>;
}

export function Check({player:a}:{player:Player}){
  const [first,select]=useState(-1),[why,reason]=useState(-1);
  const options=['01 · one third','10 · two thirds','11 · one'];
  const explanations=['The code with the largest number always wins.','Two thirds has the shortest distance to 0.60.','Two bits can store every decimal exactly.'];
  return <div className="paper check">
    <div className="eyebrow">Quick check　/　New example</div>
    <h2>Which two-bit code best remembers 0.60?</h2>
    <p>Use the same four equally spaced marks from 0 to 1.</p>
    <div className="wrapBtns">{options.map((x,j)=><button key={x} aria-pressed={first===j} onClick={()=>{select(j);reason(-1)}}>{x}</button>)}</div>
    {first===1&&<><h3>Why does it win?</h3><div className="wrapBtns">{explanations.map((x,j)=><button key={x} aria-pressed={why===j} onClick={()=>{reason(j);if(j===1)a.pass(true)}}>{x}</button>)}</div></>}
    <p role="status">{first===0?'One third is about 0.27 away. Check the mark just above 0.60.':first===2?'One is 0.40 away. Can you find a closer mark?':why===0?'The largest code gives 1. Compare the gaps instead.':why===2?'Four marks cannot cover every decimal. Check the distance to each one.':why===1?'Correct! The distance is about 0.067. You passed both parts. What would a billion weights cost?':'Choose a code and explain your reasoning.'}</p>
  </div>;
}
