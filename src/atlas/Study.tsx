import {useState} from 'react';
import {simple,insights,names,equations,scenes} from './content';
import type {Player} from './usePlayer';

export function Study({player:a}:{player:Player}){
  const [tab,set]=useState(0),[level,choose]=useState(1);
  const {i,scene,cue}=a.f;
  const hidden=i===3&&cue.op==='ask';
  return <div className="paper study">
    <div className="seg">{['Explain','Scenes','Math'].map((x,k)=><button key={x} aria-pressed={tab===k} onClick={()=>set(k)}>{x}</button>)}</div>
    {tab===1?<div className="stops">{scenes.map((s,j)=><button key={s.id} aria-current={i===j?'step':undefined} onClick={()=>a.jump(j)}>
      <b>{a.visited[j]?'✓':j+1}　{names[j]}</b><br/>{s.question}</button>)}</div>:<>
      <div className="eyebrow">{scene.role}　·　{String(i+1).padStart(2,'0')} / 06</div>
      <h2>{scene.question}</h2>
      {tab===0&&<label>Level　<select value={level} onChange={e=>choose(+e.target.value)}>{['Kid','Normal','Equations'].map((x,j)=><option value={j} key={x}>{x}</option>)}</select></label>}
      <p>{tab===2?equations[i]:[simple[i],scene.explain,equations[i]][level]}</p>
      <div className="idea"><b>{tab===2?'Work it out':'Key idea'}</b><p>{tab===2?scene.work:insights[i]}</p></div>
      <h3>{hidden?'Before you choose':'Look closer'}</h3>
      <p>{hidden?'List each possible ending for a shorter code. How many longer codes does it make?':scene.change}</p>
      <details key={scene.id}><summary>Scene transcript</summary>
        {scene.cues.map((line,k)=><p key={line.startMs}>{hidden&&k>0?'Continue after the prediction to read this part.':line.text}</p>).slice(0,hidden?2:undefined)}
      </details>
    </>}
  </div>;
}

export function Check({player:a}:{player:Player}){
  const [first,select]=useState(-1),[why,reason]=useState(-1);
  const options=['8 marks','16 marks','32 marks'];
  const explanations=['We gained an extra bit.','The same codes now mean different values.','All the gaps became smaller.'];
  return <div className="paper check">
    <div className="eyebrow">Quick check　/　Design a ruler</div>
    <h2>Most inputs are close to zero. You move marks toward the center. How many marks remain?</h2>
    <p>Keep four bits and give each pattern a different value.</p>
    <div className="wrapBtns">{options.map((x,j)=><button key={x} aria-pressed={first===j} onClick={()=>{select(j);reason(-1)}}>{x}</button>)}</div>
    {first===1&&<><h3>Why can precision near zero improve?</h3><div className="wrapBtns">{explanations.map((x,j)=><button key={x} aria-pressed={why===j} onClick={()=>{reason(j);if(j===1)a.pass(true)}}>{x}</button>)}</div></>}
    <p role="status">{first===0?'Eight patterns take only three bits. Double once more.':first===2?'Thirty-two patterns need five bits. We have four.':why===0?'The budget stayed at four bits. Look at the spacing.':why===2?'The outer gaps grew to make room.':why===1?'Correct! Moving the same 16 marks gives more detail near zero and less near the ends.':'Choose a count and explain your reasoning.'}</p>
  </div>;
}
