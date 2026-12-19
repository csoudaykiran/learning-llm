import type {Frame} from './content';
import {grid,capacities,closest,fmt,layouts} from './math';

const ice='#67edff', gold='#ffdc84', lilac='#d3afff', muted='#b5ccff';
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const X=(v:number)=>360+v*296;
function label(x:number,y:number,text:string,color='white',size=26){
  return <text x={x} y={y} fill={color} fontSize={size}>{text}</text>;
}
function line(y:number,x=64,end=656,color=muted){
  return <path d={`M${x} ${y}H${end}`} stroke={color} strokeWidth="4" strokeLinecap="round"/>;
}
function dot(x:number,y:number,r=8,color=ice){
  return <circle cx={x} cy={y} r={r} fill={color} stroke="#092051" strokeWidth="2"/>;
}
function box(x:number,y:number,w:number,h:number,active=true){
  return <rect x={x} y={y} width={w} height={h} rx="14" stroke={active?ice:'#5776af'} strokeWidth="2" fill={active?'#113d71':'#102650'}/>;
}
export function Drawing({children,label}:{children:React.ReactNode;label:string}){
  return <svg className="drawing" viewBox="0 0 720 338" role="img" aria-label={label}>{children}</svg>;
}
function Symbols({j,p}:Frame){
  const group=j===0?0:j===1?p:1, add=j===3?p:0;
  return <>
    {label(360,46,j===3?'3 + 1 = 4':'How would you write 3?',gold,32)}
    {seq(3).map(k=><g key={k}>{dot(270+k*90+group*[-2,-44,35][k],110,21)}</g>)}
    {j===3&&dot(650-112*add,110,21,gold)}
    {j>0&&<g opacity={group}>{boxOutline(229,73,126,74)}{boxOutline(446,73,j===3?132:77,74)}</g>}
    {j===0?<>
      {label(360,209,'Only two symbols',muted)}
      {[0,1].map(k=><g key={k}>{box(274+96*k,231,76,68)}{label(312+96*k,278,String(k),ice,40)}</g>)}
    </>:j<3?<>
      {label(292,188,'Pair')}{label(484,188,'Single')}
      {j===2&&<g opacity={p}>{[292,484].map(x=><g key={x}>{box(x-34,205,68,58)}{label(x,246,'1',ice,36)}</g>)}
        {label(360,310,'Binary 11  =  2 + 1  =  3',gold,29)}</g>}
    </>:<g opacity={add}>{label(360,198,'One four · no pairs · no singles')}
      {label(360,267,'11  +  1  =  100',ice,44)}{label(360,310,'Binary addition',muted)}</g>}
  </>;
}
function boxOutline(x:number,y:number,w:number,h:number){
  return <rect x={x} y={y} width={w} height={h} rx="22" fill="none" stroke={lilac} strokeDasharray="7 5" strokeWidth="3"/>;
}
function Questions({j,p}:Frame){
  return <>
    {label(360,49,['Range · 0 through 3','Precision · steps of 1','Memory · 2 bits per value','Speed · sums per second'][j],gold,30)}
    {line(154,90,630)}
    {line(154,j===1?270:90,(j===1?270:90)+(j===1?180:540)*p,ice)}
    {seq(4).map(k=><g key={k}>
      {dot(90+180*k,154,11)}{label(90+180*k,124,String(k))}
      {j>=2&&<g opacity={j===2?Math.min(1,p*4-k):1}>{label(90+180*k,207,k.toString(2).padStart(2,'0'),ice,32)}</g>}
    </g>)}
    {j===1&&<path d="M270 185v16h180v-16" stroke={gold} strokeWidth="4" fill="none"/>}
    {j===3?<>{box(260,240,200,66)}{label(360,283,p<.6?'1 + 2':'1 + 2 = 3',gold,32)}
      {dot(60+190*p,273)}{dot(470+190*p,273)}</>:label(360,282,['Which values fit?','How far apart are neighbors?','Four labels for four values'][j],muted)}
  </>;
}
function Zoom({j,p}:Frame){
  const a=j===2?'0.5':'0', b=j===2?'0.5002':'1',mid=j===2?'0.5001':'0.5';
  return <>
    {label(360,43,'The real number line',muted,30)}
    {line(94)}{label(31,102,'←')}{label(689,102,'→')}
    {[a,mid,b].map((t,k)=><g key={k}>{dot(112+248*k,94,k===1?13:8,k===1?gold:ice)}{label(112+248*k,79,t)}</g>)}
    {j===0?<>{dot(112+248*p,94,11,gold)}{label(360,218,'There is always a halfway point.',ice,30)}</>:
    <g><path d={`M${j===2?112:360} 108 L${(j===2?112:360)*(1-p)+100*p} 236 H${360*(1-p)+620*p} L360 108 Z`} fill="#85adff30" stroke="#acc4ff" strokeWidth="2"/>
      {label(360,193,'Zoom in',gold)}
      {line(236,100,620,ice)}
      {(j===1?['0.5','0.5001','0.5002']:['0.5','0.50005','0.5001']).map((t,k)=><g key={k} opacity={p}>{dot(100+260*k,236,12,k===1?gold:ice)}{label(100+260*k,284,t)}</g>)}
    </g>}
  </>;
}
function Budget({j,p}:Frame){
  const bits=j===0?(p<.45?1:2):p<.42?3:4;
  if(j===2)return <>
    {label(160,46,'Bits',muted)}{label(466,46,'Possible patterns',muted)}
    {capacities.map((b,k)=><g key={b} opacity={k===0?1:Math.min(1,Math.max(0,4*p-k+1))}>
      {box(64,64+k*66,592,56,k===0)}{label(160,102+k*66,String(b),ice,30)}
      {label(466,102+k*66,(2**b).toLocaleString('en-US'),'white',30)}</g>)}
  </>;
  return <>
    {label(360,45,bits+' bit'+(bits>1?'s':'')+'  →  '+2**bits+' patterns',gold,32)}
    {seq(2**bits).map(k=>{
      const x=130+154*(k%4),y=96+56*Math.floor(k/4);
      return <g key={k}>{box(x-66,y-31,132,47,k%2===1)}{label(x,y,k.toString(2).padStart(bits,'0'),k%2?ice:'white')}</g>;
    })}
    {j===0&&label(360,253,'4 bits  →  ? patterns',ice,34)}
  </>;
}
function marks(shape:number,y:number,p=1){
  return <>{line(y)}{grid(shape).map((v,k)=><g key={k}>{dot(X(grid(0)[k]*(1-p)+v*p),y,8,shape===0?ice:shape===1?lilac:gold)}</g>)}</>;
}
function Spacing({j,p}:Frame){
  return <>
    {label(360,34,'4 bits · 16 marks · same range',muted)}
    {seq(j+1).map(k=><g key={k}>
      {label(360,80+93*k,['Uniform · INT4 idea','Dense near zero · NF4 idea','Growing steps · FP4 idea'][k])}
      {marks(k,102+93*k,j===k?p:1)}
    </g>)}
    {label(64,324,'−1')}{label(360,324,'0')}{label(656,324,'1')}
    <path d="M360 90V300" stroke="white" strokeDasharray="4 5" opacity=".42"/>
  </>;
}
function Data({j,p}:Frame){
  if(j===2)return <>
    {label(360,49,'Gradient sizes',gold,31)}
    {line(170)}
    {['0.001','0.01','0.1','1'].map((t,k)=><g key={k}>
      {dot(90+180*k,170,10)}{label(90+180*k,218,t)}
      {k>0&&label(180*k,144,'×10',ice)}</g>)}
    {dot(90+540*p,170,14,gold)}{label(360,294,'A thousandfold change',muted)}
  </>;
  const tails=j===1;
  return <>
    {label(360,44,tails?'Activations · occasional extremes':j===3?'Match the marks to the data':'Weights · many near zero',gold,29)}
    {label(360,86,'Illustrative frequency',muted,23)}
    {seq(21).map(k=>{
      const d=Math.abs(k-10), h=(135*Math.exp(-d*d/9)+(tails&&d>=5?12+(d%3)*7:0))*(j===0?p:1);
      return <rect key={k} x={68+k*28} y={235-h} height={h} width="23" rx="4" fill={d>=5&&tails?gold:'#7fa6ff'}/>;
    })}
    {marks(tails?0:1,249,j===3?p:1)}
    {label(64,301,'−1')}{label(360,301,'0')}{label(656,301,'1')}
  </>;
}
export function Stage({f}:{f:Frame}){
  const Panel=[Symbols,Questions,Zoom,Budget,Spacing,Data][f.i];
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return <Drawing label={f.scene.question+' '+f.cue.text}><Panel {...f} p={reduced?1:Math.min(1,f.p*1.45)}/></Drawing>;
}
export function Compare({x,shape}:{x:number;shape:number}){
  const {stored,error}=closest(x,shape);
  return <Drawing label={layouts[shape]+' target '+x+' stored '+fmt(stored)}>
    {label(360,43,'Input '+x,gold,32)}
    <path d={`M${X(x)} 65V170`} stroke={gold} strokeDasharray="6 4" strokeWidth="4"/>
    {dot(X(x),86,12,gold)}{marks(shape,170)}
    <circle cx={X(stored)} cy="170" r="17" stroke="white" strokeWidth="4" fill="none"/>
    {label(64,215,'−1')}{label(360,215,'0')}{label(656,215,'1')}
    {label(360,266,'Nearest mark  '+fmt(stored),ice,29)}
    {label(360,311,'Distance  '+fmt(error),gold)}
  </Drawing>;
}
