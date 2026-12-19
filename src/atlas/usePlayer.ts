import {useEffect,useRef,useState} from 'react';
import {frame,gate,restore,scenes,storageKey} from './content';
import {clamp} from './math';

export function usePlayer(route:string){
  const [saved]=useState(restore);
  const direct=scenes.findIndex(s=>s.id===route.split('/').at(-1));
  const [i,index]=useState(direct<0?saved.i:direct);
  const [ms,time]=useState(direct<0?saved.ms:0);
  const [playing,play]=useState(false);
  const [preferences,prefs]=useState({speed:saved.speed,cc:saved.cc,voice:saved.voice,guided:saved.guided,night:saved.night});
  const [visited,seen]=useState(saved.visited),[finished,finish]=useState(saved.finished);
  const [passed,pass]=useState(saved.passed);
  const [prediction,predict]=useState('');
  const [blocked,block]=useState(false),[silent,fallback]=useState(false);
  const [epoch,invalidate]=useState(0);
  const {speed,voice,guided}=preferences;
  const f=frame(i,ms), duration=f.scene.durationMs;
  const position=useRef(ms);
  const setTime=(v:number)=>{position.current=v;time(v)};
  const jump=(n:number,t=0,run=false)=>{
    index(n);setTime(clamp(t,scenes[n].durationMs));play(run);
    block(false);predict('');invalidate(v=>v+1);
  };
  const seek=(value:number)=>{
    if(i===3&&value>=gate()&&ms<gate()&&!prediction){
      setTime(gate()-1);block(true);
    }else{
      setTime(clamp(value,duration));block(false);
      if(value<gate())predict('');
    }
    play(false);invalidate(v=>v+1);
  };
  function answer(choice:string){
    predict(choice);block(false);setTime(gate());play(true);
  }
  function toggle(){
    if(blocked)return;
    if(ms>=duration)jump(i,0,true);
    else play(!playing);
  }
  useEffect(()=>{if(direct>=0)jump(direct)},[route]);
  useEffect(()=>{seen(v=>v.map((x,k)=>x||k===i))},[i]);
  useEffect(()=>{
    function hide(){if(document.hidden)play(false)}
    document.addEventListener('visibilitychange',hide);
    return ()=>document.removeEventListener('visibilitychange',hide);
  },[]);
  useEffect(()=>{
    const save=()=>{
      try{localStorage.setItem(storageKey,JSON.stringify({version:2,i,ms:position.current,
        visited,passed,finished,...preferences}))}catch{/* Keep in-memory state. */}
    };
    save();
    const timer=window.setInterval(save,3000);
    window.addEventListener('pagehide',save);
    return ()=>{clearInterval(timer);window.removeEventListener('pagehide',save)};
  },[i,visited,passed,finished,preferences,playing,epoch,f.j]);

  // One clock per cue. If a device voice takes longer, hold the final
  // frame of that phrase instead of letting the next phrase speak over it.
  useEffect(()=>{
    if(!playing)return;
    const start=performance.now(), from=position.current;
    let active=true, request=0, speaking=false;
    const synth=window.speechSynthesis;
    if(voice&&synth&&window.SpeechSynthesisUtterance){
      const phrase=new SpeechSynthesisUtterance(f.cue.text);
      phrase.lang='en-US';phrase.rate=speed;
      phrase.onend=()=>{if(active)speaking=false};
      phrase.onerror=()=>{if(active){speaking=false;fallback(true)}};
      try{speaking=true;synth.speak(phrase)}catch{speaking=false;fallback(true)}
    }else if(voice)fallback(true);
    function tick(now:number){
      if(!active)return;
      const elapsed=(now-start)*speed;
      const next=from+elapsed;
      if(next>=f.end){
        if(speaking&&elapsed<Math.max(10000,2.5*(f.end-f.cue.startMs))){
          setTime(f.end-1);
        }else{
          if(speaking)fallback(true);
          if(i===3&&f.end===gate()){
            setTime(gate()-1);play(false);block(true);
          }else if(f.end===duration){
            if(i===scenes.length-1)finish(true);
            if(guided&&i+1<scenes.length)jump(i+1,0,true);
            else{setTime(duration);play(false)}
          }else setTime(f.end);
          return;
        }
      }else setTime(next);
      request=requestAnimationFrame(tick);
    }
    request=requestAnimationFrame(tick);
    return ()=>{active=false;cancelAnimationFrame(request);if(speaking)synth?.cancel()};
  },[playing,i,f.j,epoch,speed,voice,guided]);
  return {f,playing,play,preferences,prefs,visited,passed,pass,finished,prediction,
    blocked,silent,toggle,seek,jump,answer};
}
export type Player=ReturnType<typeof usePlayer>;
