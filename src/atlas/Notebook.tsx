import {useState} from 'react';
import {Drawing,Ruler} from './Stage';
import {encode,fmt} from './math';

export function Notebook(){
  const [percent,input]=useState(73),[bits,budget]=useState(2),[span,scale]=useState(1);
  const [tab,view]=useState(0),[changed,edit]=useState(false);
  const r=encode(percent,bits,span);
  const code=`x = ${r.target}             # original number
maximum = ${span}        # right endpoint
bits = ${bits}
gaps = 2 ** bits - 1
index = int(x * gaps / maximum + 0.5)
stored = maximum * index / gaps
error = abs(stored - x)`;
  function experiment(x:number,b:number,max=1){
    input(x);budget(b);scale(max);edit(true);
  }
  return <div className="notebook">
    <div className="paper">
      <div className="eyebrow">Notebook　/　1.1</div>
      <h2>How do switches remember a number?</h2>
      <p>A language model learns numbers called weights. When you save a model, the computer has to represent those weights using bits. Each bit can hold one of two states, just like a light switch.</p>
      <h3>Build a tiny dictionary</h3>
      <p>Two switches give four messages. A message only gets its meaning from an agreed rule. Let’s use four equally spaced values from zero to one, including the endpoints.</p>
      <table><thead><tr><th>Code</th><th>Index</th><th>Meaning</th></tr></thead><tbody>
        {['00','01','10','11'].map((c,j)=><tr key={c}><td>{c}</td><td>{j}</td><td>{['0','1/3','2/3','1'][j]}</td></tr>)}
      </tbody></table>
      <p>There are three spaces between four marks. With this rule, code 10 means two thirds. With a different rule the same bits could stand for the integer two.</p>
      <h3>Write 0.73, then read it back</h3>
      <p>Multiply 0.73 by three to find its position in gap units. The result, 2.19, is closer to index 2 than index 3. Write 10. Decoding gives 2/3. We lost 19/300, about 0.06333.</p>
      <h3>Repair the error</h3>
      <p>Four bits give 16 codes and 15 gaps. Now 0.73 × 15 = 10.95, which rounds to 11. Code 1011 stores 11/15. The error is 1/300, below our limit of 0.01.</p>
      <p>With one billion weights, those extra two bits cost 250 million bytes, or 250 MB. This counts packed weights alone. Real models often use other grids and additional data.</p>
    </div>
    <div className="paper labbench">
      <h2>Try a different grid</h2>
      <p>Predict which mark will be closest. Change one input and check your prediction in each view.</p>
      <div className="seg">{['Picture','Math','Code'].map((x,j)=><button key={x} aria-pressed={tab===j} onClick={()=>view(j)}>{x}</button>)}</div>
      {tab===0?<div className="stage"><Drawing label={`Original ${r.target}. Stored ${fmt(r.stored)}. Error ${fmt(r.error)}.`}><Ruler percent={percent} bits={bits} span={span}/></Drawing></div>:
        tab===1?<div className="mathbox">
        <p>Let x be the input, b the bits and L the upper endpoint. The lower endpoint is zero.</p>
        <p>Gaps g = 2ᵇ − 1 = {r.gaps}</p>
        <p>Step size = L / g = {fmt(span/r.gaps)}</p>
        <p>Index k = round(x × g / L) = round({fmt(r.target*r.gaps/span)}) = {r.index}</p>
        <p>Stored y = L × k / g = {span*r.index}/{r.gaps}</p>
        <p>Absolute error = |x − y| ≈ {fmt(r.error)}</p>
        </div>:<pre>{code}</pre>}
      <label>Original value　<b>{r.target}</b><input type="range" aria-label="Original value" min="0" max={span*100} value={percent} onChange={e=>experiment(+e.target.value,bits,span)}/></label>
      <label>Bits　<b>{bits}</b><input type="range" aria-label="Bits" min="1" max="10" value={bits} onChange={e=>experiment(percent,+e.target.value,span)}/></label>
      <label>Range　<select value={span} onChange={e=>experiment(Math.min(percent,100*+e.target.value),bits,+e.target.value)}><option value="1">0 to 1</option><option value="10">0 to 10</option></select></label>
      <div className="summary" aria-live="polite">{r.count} marks · {r.gaps} gaps · Code {r.code}<br/>Read back {fmt(r.stored)} · Error {fmt(r.error)}<br/><b>{r.pass?'Below':'At or above'} 0.01</b> · {r.mb} MB per billion weights</div>
      <h3>Break it, then repair it</h3>
      <p>Start with 0.73 at four bits. Stretch the range to ten. Keep the wider range and add bits until the error falls below 0.01.</p>
      <div className="wrapBtns"><button onClick={()=>experiment(73,4)}>Start challenge</button><button onClick={()=>experiment(20,4)}>Try 0.20</button><button onClick={()=>experiment(50,2)}>Try a tie</button><button onClick={()=>{experiment(73,2);edit(false)}}>Reset</button></div>
      {changed&&<p>{r.target===.2?'Compare four and five bits. Four represents 0.20 exactly. A finer grid need not keep every old mark.':r.target===.5&&span===1?'Exactly halfway? This example chooses the mark to the right.':span===10&&percent===73&&r.pass?'Repaired! You met the limit even with the wider range.':'The farthest a number can be from a mark is half a gap.'}</p>}
    </div>
  </div>;
}
