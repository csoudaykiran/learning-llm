import {useEffect,useState} from "react";
import {Figure} from "./Figure";
import {lessons,patterns,formats,weightGB,nearest,stages,years,rates,hardware} from "./lessons";
import "./lab.css";

const icons = {
  Explore:"M12 2a10 10 0 1 0 .01 0 M16 8l-3 6-6 3 3-6z",
  "Learning path":"M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1",
  Notebook:"M5 3h14v18l-7-5-7 5z",
  Range:"M2 12h20M3 10v4m9-4v4m9-4v4",
  Precision:"M12 3a9 9 0 1 0 .01 0 M12 8a4 4 0 1 0 .01 0 M12 1v5m0 12v5M1 12h5m12 0h5",
  Memory:"M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0",
  Speed:"M3 18a10 10 0 1 1 18 0M12 15l6-7M12 14a1 1 0 1 0 .01 0",
  book:"M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1",
  bulb:"M9 17c0-4-5-5-5-9a8 8 0 0 1 16 0c0 4-5 5-5 9zM10 20h4m-3 3h2M10 9l2 2 2-2m-2 2v5",
  home:"M2 11l10-9 10 9m-17-2v12h5v-7h4v7h5V9"
};
function Icon({name}:{name:keyof typeof icons}){
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="symbol"><path d={icons[name]} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>;
}
const views=["Explore","Learning path","Notebook"] as const;
const definitions = [
  ["Range","The span of values a format can store"],
  ["Precision","How close nearby values can be"],
  ["Memory","Bits needed per value"],
  ["Speed","Operations per second"]
] as const;
const presets=[[16,4,4,4,8],[0,1,2,3,3],[2,2,4,4,5],[0,1,2,3,4],[0,1,2,4,6],[0,1,2,2,1]];
const source="https://github.com/RiazML/math-for-llms/blob/master/01-Mathematical-Foundations/01-Number-Systems/notes.md#1-intuition";
const reduced=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function IntuitionSession(){
  const [i,select]=useState(0), [s,step]=useState(0), [v,set]=useState(16);
  const [view,show]=useState(0), [playing,play]=useState(()=>!reduced());
  const [answer,pick]=useState(-1),[done,mark]=useState<number[]>([]);
  const [settings,toggle]=useState(false), [auto,enable]=useState(()=>!reduced());
  const lesson=lessons[i], notebook=view===2, checking=s===5&&view===0;
  const [question,options,correct,reason]=lesson.quiz;
  const values=[v+" bits",formats[v],v+" bits",String(v+1),years[v]?.[1],hardware[v]];
  const result=[patterns(v).toLocaleString("en-US"),weightGB(v)+" GB",Math.abs(nearest(v)-.73).toFixed(5),stages[v]?.[1],years[v]?.[0],rates[v]];
  function go(index:number,frame=0,run=auto){
    select(index);step(frame);set(presets[index][frame]??lessons[index].start);
    show(0);play(run&&frame<5);pick(-1);toggle(false);
  }
  useEffect(()=>{
    if(!playing||view!==0)return;
    const timer=window.setTimeout(()=>{
      if(s===4)play(false);
      else { step(s+1);set(presets[i][s+1]); }
    },11000);
    return ()=>clearTimeout(timer);
  },[playing,i,s,view]);
  function switchView(j:number){
    show(j);play(false);toggle(false);
    if(j===2&&s===5){step(0);set(lesson.start)}
  }
  const exploring = v!==presets[i][s];
  const detail=[
    `${v} bits give ${result[i]} patterns. Compare the two rows to see how the grid changes.`,
    `70 billion × ${[32,16,8,4][v]} bits ÷ 8 = ${result[i]}.`,
    `0.73 rounds to ${nearest(v).toFixed(5)}. Compare the distance with 0.01.`,
    stages[v]?.[2],years[v]?.[2],
    `${hardware[v]} reaches a theoretical peak of ${rates[v]} TFLOP/s in this comparison.`
  ][i];
  const caption=notebook||exploring?detail:lesson.steps[s]?.[1];
  const title=checking?"Quick Check":notebook?"Notebook":lesson.title;
  const list=lessons.map((l,j)=><button key={l.title} aria-current={i===j} onClick={()=>go(j)}>
    <span>{done.includes(j)?"✓":i===j?"▶":"○"}</span>1.{j+1} {l.title}
  </button>);
  return <div className="lab">
    <div className="topbar">
      <b className="brand"><svg viewBox="0 0 54 54" aria-hidden="true">
        <defs><linearGradient id="orbit"><stop stopColor="#ab51fc"/><stop offset=".5" stopColor="#125fff"/><stop offset="1" stopColor="#55efff"/></linearGradient></defs>
        {[-43,43].map(a=><ellipse key={a} cx="27" cy="27" rx="29" ry="13" fill="none" stroke="url(#orbit)" strokeWidth="3.5" transform={`rotate(${a} 27 27)`}/>)}
        <circle cx="27" cy="27" r="4" fill="#246fff"/>
      </svg>LLM Math Lab</b>
      <div className="views">{views.map((name,j)=><button key={name} aria-pressed={view===j} onClick={()=>switchView(j)}><Icon name={name}/>{name}</button>)}</div>
      <div className="progress">Lesson 0{i+1} / 6 <progress value={i+1} max="6"/></div>
      <button aria-label="Settings" aria-expanded={settings} onClick={()=>toggle(!settings)}>⚙</button>
      {settings&&<div className="prefs"><label><input type="checkbox" checked={auto} onChange={()=>{enable(!auto);play(!auto&&!checking&&view===0)}}/> Autoplay lessons</label><a href="#/legacy">Open legacy course ↗</a></div>}
    </div>
    <div className="workspace">
      <aside>
        <b><Icon name="book"/>CHAPTER 01 —<br/>NUMBER SYSTEMS</b>
        <div className="rail"><b>⌄　1. Intuition　<small>6 lessons</small></b>{list}</div>
        <div className="journey"><Icon name="Explore"/><div><b>Your Learning Journey</b><br/>{done.length} of 6 quick checks passed</div></div>
      </aside>
      <div className="content">
        <div className="crumb"><Icon name="home"/>Number Systems　/　1. Intuition　/　1.{i+1}</div>
        {view===1?<><h1>Learning path</h1><p className="lead">1. Intuition · {done.length} of 6 quick checks passed</p><div className="pathList">{list}</div></>:<>
        <h1>{notebook?lesson.title:title}</h1>
        <p className="lead">{lesson.question}</p>
        {!notebook&&<div className="steps">{[...lesson.steps,["Quick Check"]].map(([name],j)=>
          <button key={name} aria-current={s===j?"step":undefined} onClick={()=>go(i,j,false)}><b>{j+1}</b>{name}</button>)}</div>}
        {checking?<div className="quiz">
          <h2>{question}</h2>
          {options.map((opt,j)=><button key={opt} aria-pressed={answer===j} onClick={()=>{pick(j);if(j===correct&&!done.includes(i))mark([...done,i])}}>{opt}</button>)}
          <p role="status">{answer>=0&&(answer===correct?"Correct! ":"Try again. ")+reason}</p>
        </div>:<>
        {notebook&&<div className="paper"><b>1.{i+1}　Notebook</b><p>{lesson.note}</p><a href={source} target="_blank" rel="noreferrer">Read the source notes ↗</a></div>}
        <div className="panel">
          <div className={'screen '+(playing?'running':'')}>
            <div className="sceneTitle"><b><span>▶</span> {lesson.scene}</b>
              {!notebook&&<button onClick={()=>playing?play(false):s===4?go(i,0,true):play(true)}>{playing?"Ⅱ　Pause":s===4?"↻ Replay":"▶ Play"}</button>}
            </div>
            <svg className="figure" key={i+'-'+s+'-'+v} viewBox="0 0 900 295" role="img" aria-label={lesson.scene+" — "+lesson.unit+" "+result[i]}>
              <defs>
                <linearGradient id="light" x2="0" y2="1"><stop stopColor="#937dff"/><stop offset="1" stopColor="#4f9dff" stopOpacity=".18"/></linearGradient>
                <linearGradient id="stripe"><stop stopColor="#6161ff"/><stop offset="1" stopColor="#5af4ff"/></linearGradient>
              </defs>
              <Figure i={i} v={v} s={i===0&&(notebook||(s===0&&exploring))?1:s}/>
            </svg>
            <div className="caption"><b>{notebook||exploring?"Observe":s===0?"Problem":s===4?"Takeaway":"Solution"} · </b>{caption}</div>
          </div>
          <div className="concepts">{definitions.map(([name,description])=><div key={name}><Icon name={name}/><div><b>{name}</b>{description}</div></div>)}</div>
        </div>
        <div className="cards">
          <div className="insight"><Icon name="bulb"/><div><b>Key Insight</b>{lesson.steps[4][1]}</div></div>
          <div className="experiment"><div><b>Try it Yourself!</b>{lesson.try}
            <label>{lesson.control}<input aria-label={lesson.control} type="range" min={lesson.min} max={lesson.max} value={v} onChange={e=>{play(false);set(+e.target.value)}}/><span>{values[i]}</span></label>
          </div><div className="result">{lesson.unit}<output>{result[i]}</output></div></div>
        </div>
        </>}
        <div className="actions">
          <button disabled={!i&&!s&&!notebook} onClick={()=>notebook?switchView(0):s?go(i,s-1,false):go(i-1)}>←　{notebook?"Explore":"Previous"}</button>
          {s<5&&!notebook&&<button onClick={()=>go(i,s+1,false)}>Next step →</button>}
          <button className="primary" onClick={()=>i<5?go(i+1):switchView(1)}>{i<5?`Next: 1.${i+2} ${lessons[i+1].title}`:"Learning path"}　→</button>
        </div>
        </>}
      </div>
    </div>
  </div>;
}
