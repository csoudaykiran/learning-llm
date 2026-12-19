
import {Frame} from './content';
import {encode,fmt,clamp} from './math';

const cyan='#6ff2ff', violet='#c4a5ff', pale='#b9cdfc';
function Plate({x,y,code}:{x:number;y:number;code:string}){
  return <g transform={`translate(${x} ${y})`}>
        <defs>
      <linearGradient id="chip" x2="1" y2="1"><stop stopColor="#38d9ff"/><stop offset=".5" stopColor="#415de4"/><stop offset="1" stopColor="#b06cff"/></linearGradient>
      <linearGradient id="rim"><stop stopColor="#413595"/><stop offset=".5" stopColor="#5541c8"/><stop offset=".51" stopColor="#29208c"/><stop offset="1" stopColor="#261967"/></linearGradient>
    </defs>
    <ellipse cy="88" rx="130" ry="29" fill="#010a25" opacity=".45"/>
    {[-1,1].map(sign=><g key={sign} transform={`scale(${sign} 1)`}>
      {[0,1,2,3,4,5].map(j=><path key={j} d={`M${10+j*20} ${75-j*10}l17 9v6l14 7`} fill="none" stroke="#8fafff" strokeWidth="6"/>)}
    </g>)}
    <path d="M-132 -4L0 61 132 -4V20L0 86 -132 20Z" fill="url(#rim)" stroke="#6f87ff" strokeWidth="2"/>
    <path d="M-132 -4L0 -70 132 -4 0 62Z" fill="url(#chip)" stroke="#aacbff" strokeWidth="2"/>
    <path d="M-110 -4L0 -58 110 -4 0 50Z" fill="none" stroke="#81eaff" opacity=".7"/>
    {code.split('').map((v,j)=>{
      const x=(j-(code.length-1)/2)*64;
      return <g key={j} transform={`translate(${x} ${-14+Math.abs(x)/10})`}>
        <rect x="-28" y="-19" width="56" height="54" rx="13" fill="#051039"/>
        <rect x="-28" y={v==='1'?-34:-25} width="56" height="50" rx="12" fill={v==='1'?cyan:'#2b428d'} stroke={v==='1'?'white':'#93adff'} strokeWidth="2"/>
        <text y={v==='1'?2:11} fontSize="32" fill={v==='1'?'#001751':'white'}>{v}</text>
      </g>;
    })}
  </g>;
}

function ChipStory({f}:{f:Frame}){
  const {i,cue,p}=f;
  const step=i===2?3:cue.op==='single'?0:cue.op==='enumerate'?Math.min(3,Math.floor(p*4)):3;
  const code=i===0?(cue.op==='switches'&&p>.32&&p<.76?'01':'00'):cue.op==='single'?(p>.5?'1':'0'):step.toString(2).padStart(2,'0');
  const first=i===0;
  const travel=cue.op==='target'?clamp((p-.3)*1.8,1):1;
  return <>
    <path d="M113 150H686" stroke="#6684da" strokeWidth="2" strokeDasharray="6 7"/>
    <g transform="translate(110 150)">
      <rect x="-78" y="-51" width="156" height="102" rx="20" stroke={cyan} strokeWidth="2" fill="#102f65"/>
      <text y="-14" fontSize="17" fill={cyan}>{first?'Model weight':'Original'}</text>
      <text y="28" fontSize="39">0.73</text>
    </g>
    {first&&<circle cx={195+travel*106} cy="150" r="7" fill={cyan} className="lit"/>}
    <Plate x={396} y={150} code={code}/>
    <text x="396" y="42" fill={cyan}>{cue.op==='target'?'Memory':code.length===1?'1 bit · 1 switch':'2 bits · 2 switches'}</text>
    <text x="396" y="282" fontSize="18" fill={pale}>{first?(cue.op==='target'?'Can we save it exactly?':'0 = off   •   1 = on'):cue.op==='count'?'2 × 2 = 4 patterns':'Off = 0     •     On = 1'}</text>
    {first?<g transform="translate(680 150)">
      <rect x="-78" y="-51" width="156" height="102" rx="20" fill="#191d57" stroke={violet} strokeWidth="2" strokeDasharray="6 5"/>
      <text y="-14" fontSize="17" fill={violet}>Read back</text><text y="29" fontSize="42">?</text>
    </g>:<g>
      <text x="680" y="54" fontSize="18" fill={violet}>Possible codes</text>
      {(cue.op==='single'?['0','1']:['00','01','10','11']).map((v,j)=>
        <g transform={`translate(680 ${88+j*46})`} key={v} opacity={cue.op==='single'||step>=j?1:.16}>
          <rect x="-53" y="-21" width="106" height="39" rx="11" stroke={v===code?cyan:'#7080dc'} fill={v===code?'#135191':'#182c64'}/>
          <text y="6" fill={v===code?cyan:'white'}>{v}</text>
        </g>)}
    </g>}
  </>;
}

export function Ruler({percent,bits,span=1,op='read',p=1}:{percent:number;bits:number;span?:number;op?:string;p?:number}){
  const r=encode(percent,bits,span), exact=64+672*r.target/span, stored=64+672*r.index/r.gaps;
  const moving=op==='snap'?exact+(stored-exact)*p:stored;
  const reading=op==='read', dots=Math.min(64,r.count);
  const targetX=Math.max(94,Math.min(706,exact));
  return <>
    {op==='grid'?<text x="400" y="52" fill={cyan}>{r.count} marks · {r.gaps} gaps · step = {span}/{r.gaps}</text>:
      <g><path d={`M${exact} 141 L${targetX} 71`} stroke={cyan} strokeWidth="2"/>
      <rect x={targetX-90} y="23" rx="12" width="180" height="48" fill="#063767" stroke={cyan}/>
      <text x={targetX} y="54" fill={cyan}>Original {fmt(r.target)}</text></g>}
    <path d="M64 150H736" stroke="#629aff" strokeWidth="4" className="lit"/>
    {Array.from({length:dots},(_,j)=>{
      const k=Math.round(j*r.gaps/(dots-1)),x=64+672*k/r.gaps;
      return <g key={j} opacity={op==='grid'?0.18+0.82*clamp(p*2-j/dots,1):1}>
        <path d={`M${x} 138v24`} stroke="#a5d9ff" strokeWidth={dots>32?1:3}/>
        <circle cx={x} cy="150" r={dots>32?2:5} fill="#e4ffff"/>
        {(r.count<=4||!j||j===dots-1)&&<text x={x} y="119" fill={pale}>{j===0?0:j===dots-1?span:span===1?k+'/'+r.gaps:fmt(k*span/r.gaps)}</text>}
        {r.count<=4&&op!=='distances'&&<text x={x} y="209" fill={violet}>{k.toString(2).padStart(bits,'0')}</text>}
      </g>;
    })}
    {op!=='grid'&&<circle cx={exact} cy="150" r="11" fill="#07234c" stroke={cyan} strokeWidth="4" className="lit"/>}
    {op==='distances'&&<>
      <path d={`M512 173v9H${exact}v-9m0 9H736v-9`} stroke={violet} strokeWidth="3" fill="none"/>
      <text x="465" y="217" fill={violet}>← {fmt(.73-2/3)}</text>
      <text x="657" y="217" fill={pale}>0.27 →</text>
    </>}
    {(reading||op==='snap')&&<>
      <path d={`M${exact} 151H${moving}`} stroke={violet} strokeWidth="5"/>
      <path transform={`translate(${moving} 158)`} d="M0 0l-11 18h22Z" fill={violet} className="lit"/>
    </>}
    <text x="400" y="264" fill={reading?violet:pale} fontSize="21">
      {reading?`Code ${r.code}   →   ${fmt(r.stored)}     ·     Error ${fmt(r.error)}`:
        op==='grid'?'Divide the distance into equal gaps':op==='snap'?'Move a copy to the nearest mark':op==='distances'?'Compare the two distances':'Is there a mark at 0.73?'}
    </text>
    {r.count>64&&<text x="400" y="294" fontSize="16">64 sample marks shown</text>}
  </>;
}

function Cost({f}:{f:Frame}){
  const money=f.cue.op==='memory';
  return <>
    <text x="400" y="46">{money?'One billion weights · raw storage':'How far did we move from 0.73?'}</text>
    {[2,4].map((bits,j)=>{
      const r=encode(73,bits);
      return <g key={bits} transform={`translate(0 ${119+j*78})`}>
        <text x="88" y="8">{bits} bits</text>
        <rect x="160" y="-14" width="421" height="28" rx="9" fill="#263f79"/>
        <rect x="160" y="-14" width={420*(money?r.mb/500:r.error/(19/300))*clamp(2*f.p-j*.3,1)} height="28" rx="9" fill={j?violet:cyan}/>
        <text x="679" y="8" fill={j?violet:cyan}>{money?r.mb+' MB':fmt(r.error)}</text>
      </g>;
    })}
    <text x="400" y="271" fill={pale}>{money?'4 bits use twice the space':'4 bits meet the 0.01 limit'}</text>
  </>;
}

export function Drawing({children,label}:{children:React.ReactNode;label:string}){
  return <svg className="drawing" viewBox="0 0 800 310" role="img" aria-label={label}>
{children}
  </svg>;
}
export function Stage({f}:{f:Frame}){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches && f.cue.op!=='enumerate'){
    f={...f,p:f.p<.5&&f.cue.op==='snap'?0:1};
  }
  const draw=f.i<2||f.cue.op==='enumerate'?<ChipStory f={f}/>:f.i===5?<Cost f={f}/>:
    <Ruler percent={73} bits={f.scene.bits} op={f.cue.op} p={f.p}/>;
  return <Drawing label={f.scene.question+' '+f.cue.text}>{draw}</Drawing>;
}
