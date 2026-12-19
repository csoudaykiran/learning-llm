import {formats, weightGB, years, rates, hardware, stages, nearest, patterns} from "./lessons";

const cyan="#70efff", violet="#ca98ff";
function dots(n:number,x:number,y:number,width:number,cluster=false){
  return Array.from({length:n},(_,i)=>{
    const fraction=i/(n-1);
    return <circle key={i} cx={x+width*(cluster?fraction**2:fraction)} cy={y} r={n>40?2:5} fill={cyan} className="shine point" style={{animationDelay:(i/n)*1.5+"s"}}/>;
  });
}
function Pin({x,y,value}:{x:number;y:number;value:string}){
  return <g transform={`translate(${x} ${y})`}>
    <path d="M-38 -65 h76 q6 0 6 6 v20 q0 6 -6 6 H7 L0 -24 -7 -33 H-38 q-6 0 -6 -6 v-20 q0 -6 6 -6" stroke="#decbff" fill="#34288e" strokeWidth="2"/>
    <text y="-43">{value}</text><circle className="pulse" r="10"/>
  </g>;
}
function Line({v,s}:{v:number;s:number}){
  const count=Math.min(patterns(v),32);
  if(s===0) return <>
    <path className="beam" d="M450 87 L175 173 H725 Z" fill="url(#light)"/>
    <path className="shine" d="M42 76 l-12 11 12 11 M30 87 H870 m-12 -11 12 11 -12 11" stroke="white" strokeWidth="3" fill="none"/>
    {dots(15,72,87,756)}
    <text x="44" y="127">−∞</text><text x="180" y="127">0</text><text x="450" y="127">0.5</text><text x="720" y="127">1</text><text x="854" y="127">+∞</text>
    <Pin x={450} y={87} value="0.5"/>
    <g className="zoom">
      <rect x="175" y="173" width="550" height="105" rx="15" stroke="#adbbff" strokeWidth="2" fill="#082961"/>
      <path d="M210 236H690" stroke={cyan} strokeWidth="3"/>
      {dots(13,210,236,480)}
      <Pin x={450} y={236} value="0.5001"/>
      <text x="210" y="265">0.5</text><text x="685" y="265">0.5002</text>
    </g>
  </>;
  return <>
    <text x="450" y="44">{patterns(v).toLocaleString("en-US")} patterns {count<patterns(v)?"· sample shown":""}</text>
    {[0,1].map(i=><g key={i} transform={`translate(0 ${110+i*116})`}>
      <text x="450" y="-21">{i===0?"Uniform grid":s===2?"Wider range":s===3?"More points near zero":"One extra bit · twice the patterns"}</text>
      <path d="M90 0H810" stroke={cyan} strokeWidth="2"/>
      {dots(i&&s!==2&&s!==3?Math.min(count*2,64):count,90,0,720,!!i&&s===3)}
      <text x="90" y="32">0</text><text x="810" y="32">{i&&s===2?10:1}</text>
    </g>)}
  </>;
}
export function Figure({i,v,s}:{i:number;v:number;s:number}){
  if(i===0)return <Line v={v} s={s}/>;
  if(i===1||i===5){
    const memory=i===1;
    return <>
      {(memory?formats:hardware).map((f,j)=>{
        const value=memory?weightGB(j):rates[j], width=560*value/(memory?280:1979);
        return <g key={f} transform={`translate(0 ${55+j*61})`} opacity={v===j?1:.55}>
          <text x="90" y="7">{f}</text>
          <rect x="155" y="-14" width={width} height="28" rx="8" fill={v===j?"url(#stripe)":cyan} className="grow"/>
          <text x={width+230} y="7">{value} {memory?"GB":""}</text>
        </g>;
      })}
      {memory&&<path d="M315 23V260" stroke="#ffce72" strokeWidth="3" strokeDasharray="6 5"/>}
      <text x="450" y="279">{memory?`80 GB limit  ·  ${Math.abs(weightGB(v)-80)} GB ${weightGB(v)>80?"over budget":"free after weights"}`:"Dense peak · trillion floating-point operations per second"}</text>
    </>;
  }
  if(i===2){
    const y=nearest(v), x=80+740*y;
    return <>
      <text x="450" y="40">{patterns(v)} points on a uniform grid</text>
      <path d="M80 147H820" stroke={cyan} strokeWidth="3"/>
      {dots(patterns(v),80,147,740)}
      <Pin x={620.2} y={147} value="0.73"/>
      <path d={`M620.2 147 L${x} 195`} stroke={violet} strokeWidth="4" className="travel" pathLength="1"/>
      <text x="80" y="184">0</text><text x="820" y="184">1</text>
      <text x={x} y="218" fill={violet}>Stored · {y.toFixed(5)}</text>
      <text x="450" y="270">{Math.abs(y-.73)<.01?"Within":"Outside"} the 0.01 error budget</text>
    </>;
  }
  const timeline=i===4, data=timeline?years:stages;
  const step=720/(data.length-1);
  return <>
    <text x="450" y="46" fill={cyan}>{timeline?years[v][1]:stages[v].slice(0,2).join("  ·  ")}</text>
    <path d="M90 146H810" stroke="#688bc6" strokeWidth="4"/>
    <path d={`M90 146H${90+v*step}`} stroke={cyan} strokeWidth="5" className="shine travel" pathLength="1"/>
    {data.map(([label,format],j)=><g key={label} transform={`translate(${90+j*step} 146)`}>
      <circle r={j===v?13:7} className={j===v?"pulse":"shine"} fill={j===v?"white":cyan}/>
      <text y={j%2?48:-32} fill={j===v?"white":"#aac6ff"}>{label}</text>
      {!timeline&&<text y={j%2?76:-59} fill={violet}>{format}</text>}
    </g>)}
    <text x="450" y="265">{timeline?"Selected milestones":"Training examples   →   Inference"}</text>
  </>;
}
