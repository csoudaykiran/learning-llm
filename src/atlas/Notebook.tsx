import {useState} from 'react';
import {Compare} from './Stage';
import {capacities,closest,fmt,grid,layouts} from './math';

export function Notebook(){
  const [percent,input]=useState(10),[shape,select]=useState(0),[tab,view]=useState(0);
  const x=percent/100, r=closest(x,shape);
  const code=`x = ${x}
marks = [${grid(shape).map((v,k)=>k%4===0?'\n  '+v:v).join(', ')}
]
stored = min(marks, key=lambda y: round(abs(x-y), 12))
error = abs(x-stored)
print(stored, error)`;
  return <div className="notebook">
    <div className="paper">
      <div className="eyebrow">Notebook　/　1.1</div>
      <h2>From symbols to a number line</h2>
      <p>A number system combines symbols with rules that let us write, save and calculate with numbers. In binary, 11 means one pair plus one single. Add one and we have a group of four, written 100.</p>
      <h3>Four questions for any format</h3>
      <p><b>Range</b> tells us which values fit. <b>Precision</b> tells us how close neighboring values are. <b>Memory</b> counts bits per value. <b>Speed</b> depends on how many operations the hardware can perform per second with that format.</p>
      <h3>Why do we have to choose?</h3>
      <p>Between 0.5 and 0.5002 lies 0.5001. We can keep taking midpoints forever. A register, a small storage space in a processor, has a fixed number of bits. Each bit doubles its possible patterns.</p>
      <table><thead><tr><th>Bits</th><th>Patterns</th><th>Maximum distinct values</th></tr></thead><tbody>
        {capacities.map(b=><tr key={b}><td>{b}</td><td>2<sup>{b}</sup></td><td>{(2**b).toLocaleString('en-US')}</td></tr>)}
      </tbody></table>
      <h3>Where should the dots go?</h3>
      <p>With four bits we can assign a different number to each of 16 patterns. Inputs on a mark are exact. Other inputs must move to a nearby mark. Their distance is the rounding error.</p>
      <p>Scaled INT4 uses equal steps. NF4 puts many marks near zero. In FP4, steps can grow as numbers get larger. The lab illustrates these ideas on a shared scale from −1 to 1. It uses simplified rulers, not exact encodings.</p>
      <h3>Look at the model’s numbers</h3>
      <p>Learned weights often form a bell shape around zero. Activations, the signals inside a network, can have more extreme values. Gradients guide learning and may vary by orders of magnitude. A format that fits one group can lose important detail in another.</p>
    </div>
    <div className="paper labbench">
      <div className="eyebrow">Four-bit experiment</div>
      <h2>Same 16 dots, different errors</h2>
      <p>Predict which ruler comes closest to 0.10. The gold dot is your input. The ring shows the nearest mark.</p>
      <div className="seg">{['Picture','Math','Code'].map((t,j)=><button key={t} aria-pressed={tab===j} onClick={()=>view(j)}>{t}</button>)}</div>
      {tab===0?<div className="stage"><Compare x={x} shape={shape}/></div>:tab===1?<div className="mathbox">
        <p>Input x = {x}. For each mark y, measure |x − y|. Choose the smallest distance. Ties go to the lower mark.</p>
        <p>Nearest y ≈ {fmt(r.stored)}. Error ≈ |{x} − ({fmt(r.stored)})| ≈ {fmt(r.error)}.</p>
        <p>Four bits give 2⁴ = 16 patterns. On the uniform ruler, the 15 gaps each span 2/15.</p>
      </div>:<pre>{code}</pre>}
      <label>Input　<b>{x}</b><input type="range" aria-label="Input" min="-100" max="100" value={percent} onChange={e=>input(+e.target.value)}/></label>
      <label>Spacing　<select value={shape} onChange={e=>select(+e.target.value)}>{layouts.map((t,k)=><option key={t} value={k}>{t}</option>)}</select></label>
      <div className="summary" aria-live="polite">16 marks · {layouts[shape]}<br/>Stored ≈ {fmt(r.stored)} · Error ≈ {fmt(r.error)}</div>
      <table><thead><tr><th>Ruler</th><th>Nearest</th><th>Error</th></tr></thead><tbody>
        {layouts.map((t,k)=>{const a=closest(x,k);return <tr key={t}><td><button aria-pressed={k===shape} onClick={()=>select(k)}>{t}</button></td><td>{fmt(a.stored)}</td><td>{fmt(a.error)}</td></tr>})}
      </tbody></table>
      <h3>Can you break the rule?</h3>
      <p>The dense center helps at 0.10. Move to 0.87 and compare again. Which ruler reduces the error now?</p>
      <div className="wrapBtns"><button onClick={()=>input(10)}>Try 0.10</button><button onClick={()=>input(87)}>Try 0.87</button><button onClick={()=>input(100)}>Try 1</button></div>
      <p>{percent===87?'The uniform ruler has a mark near 0.867. Concentrating dots in the middle left a big gap here.':Math.abs(percent)===100?'All three rulers store this endpoint exactly.':'Watch how moving a mark changes which inputs are close to it.'}</p>
    </div>
  </div>;
}
