import {useEffect,useRef,useState} from 'react';
import {lessons,names,scenes,speeds} from './content';
import {usePlayer, type Player} from './usePlayer';
import {Stage} from './Stage';
import {Check,Study} from './Study';
import {Notebook} from './Notebook';
import './atlas.css';

const icons={
  Explore:'M12 2a10 10 0 1 0 .01 0 M16 8l-3 6-6 3 3-6z',
  'Learning path':'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',
  Notebook:'M5 3h14v18l-7-5-7 5z',
  Settings:'M3 7h5m4 0h9M3 17h10m4 0h4M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m5 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  Sound:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
  Full:'M4 10V4h6M14 4h6v6M4 14v6h6m4 0h6v-6',
  Reset:'M4 5v6h6M4 11a8 8 0 1 1 2 7',
  Book:'M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1'
};
function Icon({name}:{name:keyof typeof icons}){
  return <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" d={icons[name]} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
const pages=['Explore','Learning path','Notebook'] as const;
function Course({player:a,open}:{player:Player;open:()=>void}){
  const [term,search]=useState('');
  return <>
    <div className="chapter"><Icon name="Book"/><div>CHAPTER 01<br/>Number Systems</div></div>
    <input type="search" aria-label="Search lessons" placeholder="Search lessons…" value={term} onChange={e=>search(e.target.value)}/>
    <h3>1. Intuition　<small>6 lessons</small></h3>
    <div className="syl">{lessons.map((title,i)=>title.toLowerCase().includes(term.trim().toLowerCase())&&
      <button key={title} disabled={!!i} onClick={open}><span>{i?'○':a.passed?'✓':'▶'}</span><div>1.{i+1} {title}<small>{i?'Upcoming':a.passed?'Passed':a.finished?'Watched · check pending':'Interactive · ~2 min'}</small></div></button>)}
      {!lessons.some(x=>x.toLowerCase().includes(term.trim().toLowerCase()))&&<p>No matching lessons</p>}
    </div>
    <div className="journey"><b>Your learning journey</b><br/>{a.visited.filter(Boolean).length} of 6 scenes visited<br/>{a.passed?'✓ Quick check passed':'Quick check pending'}</div>
  </>;
}

function Transport({a,full}:{a:Player;full:()=>void}){
  const {scene,time,i}=a.f;
  const {preferences:q,prefs}=a;
  const clock=(v:number)=>'0:'+String(Math.floor(v/1000)).padStart(2,'0');
  return <div className="transport">
    <div className="seek"><span>{clock(time)}</span><input aria-label="Scene time" type="range" min="0" max={scene.durationMs} value={Math.floor(time)} onChange={e=>a.seek(+e.target.value)} onKeyDown={e=>{
      if(e.key.startsWith('Arrow')){e.preventDefault();a.seek(time+(['ArrowRight','ArrowUp'].includes(e.key)?1000:-1000))}
    }}/><span>{clock(scene.durationMs)}</span></div>
    <div className="tools">
      <button aria-label="Previous scene" title="Previous scene" disabled={!i} onClick={()=>a.jump(i-1)}>❮</button>
      <button className="blue" aria-label={a.playing?'Pause':'Play'} disabled={a.blocked} onClick={a.toggle}>{a.playing?'Ⅱ':'▶'}</button>
      <button aria-label="Next scene" title="Next scene" disabled={i===5||a.blocked} onClick={()=>a.jump(i+1)}>❯</button>
      <button aria-label="Replay scene" title="Replay scene" onClick={()=>a.jump(i,0,true)}><Icon name="Reset"/></button>
      <button aria-pressed={q.guided} title="Advance automatically" onClick={()=>prefs({...q,guided:!q.guided})}>{q.guided?'Guided':'Manual'}</button>
      <button aria-label="Voice" title="Device narration" aria-pressed={q.voice} onClick={()=>prefs({...q,voice:!q.voice})}><Icon name="Sound"/></button>
      <button aria-label="Captions" title="Captions" aria-pressed={q.cc} onClick={()=>prefs({...q,cc:!q.cc})}>CC</button>
      <select aria-label="Speed" value={q.speed} onChange={e=>prefs({...q,speed:+e.target.value})}>{speeds.map(x=><option key={x} value={x}>{x}×</option>)}</select>
      <button aria-label="Fullscreen" title="Fullscreen" onClick={full}><Icon name="Full"/></button>
    </div>
    {a.silent&&q.voice&&<small>Device voice unavailable. Captions remain available.</small>}
  </div>;
}

export function Atlas({route}:{route:string}){
  const a=usePlayer(route), {i,scene,cue,time}=a.f;
  const [page,set]=useState(0),[menu,toggle]=useState(false),[wide,expand]=useState(false);
  const [rail,collapse]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  const end=time===scene.durationMs;
  function open(n:number){a.play(false);set(n);toggle(false);window.scrollTo(0,0)}
  function full(){
    if(document.fullscreenElement)void document.exitFullscreen();
    else if(wide)expand(false);
    else if(root.current?.requestFullscreen)void root.current.requestFullscreen().catch(()=>expand(true));
    else expand(true);
  }
  useEffect(()=>{
    const old=document.title;document.title='LLM for Math · What Are Number Systems?';
    const sync=()=>expand(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange',sync);
    return ()=>{document.title=old;document.removeEventListener('fullscreenchange',sync)};
  },[]);
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(e.key==='Escape'){toggle(false);expand(false)}
      if(page!==0||menu||a.blocked||e.ctrlKey||e.altKey||e.metaKey||
        (e.target as HTMLElement).closest('input,button,a,textarea,select,[contenteditable]'))return;
      if(e.code==='Space'){e.preventDefault();a.toggle()}
      if(e.key==='ArrowRight'&&i<5)a.jump(i+1);
      if(e.key==='ArrowLeft'&&i)a.jump(i-1);
    }
    window.addEventListener('keydown',key);
    return ()=>window.removeEventListener('keydown',key);
  });
  return <div className={`atlas ${a.preferences.night?'night':''} ${wide?'wide':''} ${rail?'compact':''}`} ref={root}>
    <div className="mast">
      <button className="brand" onClick={()=>open(0)}><svg viewBox="0 0 58 58" width="48" aria-hidden="true">
        <defs><linearGradient id="orb"><stop stopColor="#9e48ff"/><stop offset=".52" stopColor="#1852ff"/><stop offset="1" stopColor="#28cdff"/></linearGradient></defs>
        {[-44,44].map(x=><ellipse key={x} cx="29" cy="29" rx="32" ry="13" fill="none" stroke="url(#orb)" strokeWidth="4" transform={`rotate(${x} 29 29)`}/>)}
        <circle cx="29" cy="29" r="4" fill="#4359ff"/></svg>LLM for Math</button>
      <div className="pages">{pages.map((x,j)=><button key={x} aria-pressed={page===j} onClick={()=>open(j)}><Icon name={x}/>{x}</button>)}</div>
      <div className="meter">Scene {i+1} / 6 <progress max={6} value={i+1}/></div>
      <button aria-label="Settings" aria-expanded={menu} onClick={()=>toggle(!menu)}><Icon name="Settings"/></button>
      {menu&&<div className="paper popup">
        <button onClick={()=>a.prefs({...a.preferences,night:!a.preferences.night})}>{a.preferences.night?'Light':'Dark'} theme</button>
        <button onClick={()=>{open(0);a.jump(0)}}>Restart lesson</button>
        <a href="#/legacy">Legacy course ↗</a>
        <a href="#/chapter/01/module/01/session/01-intuition">Earlier prototype ↗</a>
        <small>Space to play or pause · ← → for scenes when controls are unfocused. Voice uses your device and may repeat a phrase after a seek.</small>
      </div>}
    </div>
    <div className="desk">
      <div className="course"><Course player={a} open={()=>open(0)}/></div>
      <div className="workspaceAtlas">
        <div className="breadcrumb"><button className="railToggle" aria-label="Toggle course menu" onClick={()=>collapse(!rail)}>☰</button> Mathematical Foundations　/　Number Systems　/　1. Intuition</div>
        <h1>{page===1?'Learning path':'What Are Number Systems?'}</h1>
        <div hidden={page!==2}><Notebook/></div>
        {page===1?<div className="paper"><Course player={a} open={()=>open(0)}/></div>:<>
          
          {page===0&&<>
            <p className="leadAtlas">Can two bits remember a model weight of <b>0.73</b>?</p>
            <div className="timeline" aria-label="Lesson scenes">{names.map((x,j)=><button key={x} aria-current={i===j?'step':undefined} onClick={()=>a.jump(j)}>
              <b>{j+1}</b>{x}</button>)}</div>
            <div className="panes">
              <div className="player">
                <div className="stage">
                  <div className="stageTop"><b>{names[i]}</b><span>{scene.bits} bits　·　{scene.bits===2?'Tiny memory':'Expanded memory'}</span></div>
                  <Stage f={a.f}/>
                  <div className="captionAtlas">{a.preferences.cc||a.silent?cue.text:''}</div>
                </div>
                <Transport a={a} full={full}/>
                {a.blocked?<div className="predict"><b>Which mark is closest to 0.73?</b>
                  <div className="wrapBtns">{['2/3','1','Exactly 0.73','Skip'].map(x=><button key={x} onClick={()=>a.answer(x)}>{x}</button>)}</div>
                </div>:<div className="under">
                  <span>{a.prediction&&cue.op==='distances'?(a.prediction==='2/3'?'Good prediction. Compare the gaps.':a.prediction==='Skip'?'Watch the two distances.':'0.73 is between marks. Look for the smaller gap.'):end?(i===5?'Try the quick check below.':'Ready for the next scene?'):a.playing?'Follow the highlighted values.':'Press play or explore a scene.'}</span>
                  <button className="blue" onClick={()=>i===5?open(2):a.jump(i+1,0,a.preferences.guided)}>{i===5?'Notebook':names[i+1]} →</button>
                </div>}
              </div>
              <Study player={a}/>
            </div>
            {i===5&&<Check player={a}/>}
          </>}
        </>}
      </div>
    </div>
  </div>;
}
