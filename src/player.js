const $=s=>document.querySelector(s), key='llm-math-01-v1'
let state={lesson:0,step:0,inputs:{},done:[]}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
const phases=['The problem','Work it out','The rule','Experiment','Inside an LLM','Quick check']
let playing=false,elapsed=0,start=0,speed=1,duration=0
const slider=$('#slider'),svg=$('svg'),article=$('article')
const pad=n=>String(n).padStart(2,'0')
function save(){
 try{localStorage.setItem(key,JSON.stringify(state))}catch{}
 $('#progress').textContent=state.done.length+' / 12 checks passed'
}
function draw(i,x,unit,work,step){
 const mint='#82e6c4',orange='#ffc185',white='#f3fcfa'
 const text=(a,b,t,c=white,size=18)=>`<text x="${a}" y="${b}" fill="${c}" text-anchor="middle" font-size="${size}">${t}</text>`
 const rect=(a,b,w,h,c)=>`<rect x="${a}" y="${b}" width="${w}" height="${h}" rx="12" fill="${c}"/>`
 const line=(a,b,c,d,color=mint)=>`<path d="M${a} ${b} L${c} ${d}" stroke="${color}" stroke-width="3"/>`
 let art=''
 if(i===0){
 for(let j=0;j<x;j++)art+=`<g transform="translate(${250+(j-(x-1)/2)*72} 67)">
 <ellipse cy="32" rx="30" ry="6" fill="#09262b"/>
 <path d="M-22 -22H22L17 28Q0 34 -17 28Z" fill="#ffedce"/>
 <path d="M-21 -9H21L19 17H-19Z" fill="#dc8251"/>
 <rect x="-26" y="-28" rx="4" width="52" height="9" fill="#78dbbd"/>
 <path d="M-21 -28L-18 -34H18L21 -28" fill="#bbf4de"/>
 <path d="M-6 -41q-5 -5 0 -11M5 -40q-5 -5 0 -12" stroke="#a0c7c4" stroke-width="2" fill="none"/>
 ${text(0,10,'$3','#192f34',16)}</g>`
 }else if([9,11].includes(i)){
 const k=i===9?1:4
 art=line(100,103,400,103,white)+line(100,103,100,9,white)
 +'<path d="M100 103 Q240 103 380 13" fill="none" stroke="'+mint+'" stroke-width="4"/>'
 +line(100+56*x-26,103-3.6*x*x+26*7.2*x/56,100+56*x+26,103-3.6*x*x-26*7.2*x/56,orange)
 +`<circle cx="${100+56*x}" cy="${103-3.6*x*x}" r="6" fill="${orange}"/>`
 +text(53,54,i===9?'meters':'area',mint,15)+text(435,106,unit,white,15)+text(205,29,'slope = '+2*k*x,orange,16)
 }else if(i===10){
 art=rect(250-x*20,16,x*40,60,mint)+rect(250-x*20,77,x*40,30,orange)+text(250,52,x+' m','#123436')+text(250,98,'+1 m','#123436',14)
 }else{
 const values=i===6?[2,4,x]:i===7?Array(6).fill(1):i===8?Array(5).fill(1):i===4?Array.from({length:Math.log2(x)+1},(_,j)=>2**j):i===3?Array.from({length:x+1},(_,j)=>2**j):i===5?Array.from({length:x},(_,j)=>j+1):[x]
 values.forEach((v,j)=>{
 let a=250+(j-(values.length-1)/2)*68,h=12+53*v/Math.max(1,...values)
 let color=i===7||i===8?j<x?'#68bdff':'#668086':mint
 art+=rect(a-25,107-h,50,h,color)+text(a,98-h,i===7||i===8?j<x?i===7?'blue':'rain':'–':v+(values.length===1?' '+unit:''),white,15)
 })
 }
 if(step===4){
   art=['Text','Model','Result'].map((t,j)=>rect(25+j*160,35,130,54,'#284e56')+text(90+j*160,69,t,mint)).join('')+text(170,69,'→',orange)+text(330,69,'→',orange)
   work=modelExamples[i](x)
 }else if(step===2){
   art=text(250,65,topics[i][8].split('|')[0],orange,21)
 }else if(step===5){
   art=text(250,56,'Use the rule',orange)+text(250,97,topics[i][8].split('|')[0],white,20)
 }
 let flow=''
 work.slice(0,3).forEach((t,j)=>{
 let y=129+j*73
 flow+=`<g class="node">${rect(58,y,384,51,j===2?mint:'#20464e')}${text(250,y+33,t,j===2?'#102f36':white,Math.min(22,570/t.length))}</g>`
 if(j<2)flow+=line(250,y+51,250,y+73,'#517c7b')+`<circle class="dot" cx="250" cy="${y+51}" r="5" fill="${orange}"/>`
 })
 svg.innerHTML='<g id="art">'+art+'</g>'+flow
 svg.setAttribute('aria-label',work.slice(0,3).join(', '))
 // Render motion from the same clock as the reading panel.
 frame()
}
function frame(){
 const t=matchMedia('(prefers-reduced-motion: reduce)').matches?8000:elapsed
 const clamp=n=>Math.min(1,Math.max(0,n))
 svg.querySelectorAll('.node').forEach((el,j)=>{
 let f=clamp((t-2450*j)/500)
 el.style.opacity=playing?.24+.76*f:1
 el.style.transform='translateY('+(playing?-16*(1-f):0)+'px)'
 })
 svg.querySelectorAll('.dot').forEach((el,j)=>{
 let f=clamp((t-1750-2450*j)/700)
 el.style.transform='translateY('+22*f+'px)'
 el.style.opacity=Math.sin(Math.PI*f)
 })
 article.querySelectorAll('.part').forEach((el,j)=>el.classList.toggle('lit',playing&&Math.min(2,Math.floor(t/2450))===j))
 const current=$('.current')
 if(current)current.style.backgroundSize=(duration?Math.min(100,100*elapsed/duration):0)+'% 4px,100% 4px'
}
function render(){
 let {lesson:i,step:s}=state
 let [name,q,why,label,initial,max,unit,calc,rule,link,test,choices,reason,min=1,stride=1]=topics[i]
 let x=state.inputs[i]??initial,work=calc(x),[formula,meaning]=rule.split('|')
 let power=stride==='power'
 Object.assign(slider,{min:power?0:min,max:power?5:max,step:power?1:stride,value:power?Math.log2(x):x})
 slider.setAttribute('aria-valuetext',String(x))
 $('label').textContent=label
 $('output').textContent=x
 $('h1').textContent=name
 $('#count').textContent='LESSON '+pad(i+1)+' / 12'
 $('#prev').disabled=!s
 $('#back').disabled=!i
 $('#next').disabled=s===5
 $('#forward').textContent=i===11?'All lessons ☰':topics[i+1][0]+' →'
 $('#track').innerHTML=phases.map((p,j)=>`<button aria-label="${p}" title="${p}" class="${j<s?'past':j===s?'current':''}"></button>`).join('')
 $('#track').querySelectorAll('button').forEach((b,j)=>b.onclick=()=>go(i,j))
 const steps=[
 [q,why,'Look at the picture',i===0?'Count the cups. Each has the same $3 price. The last box shows what you pay for '+x+' cups.':'Start with '+label.toLowerCase()+' = '+x+'. Read down the three boxes. The green box gives the result.'],
 ['Follow the numbers',work[3]||why,'Step by step',work.slice(0,3).join('　→　')],
 ['Read the rule',meaning,'Formula',formula],
 ['What changes?', 'Move the slider for “'+label+'”. Before you move it, predict which number in the last box will change.','Your calculation',work.slice(0,3).join(' → ')+' '+(work[3]||'')],
 ['Where does this show up?',link,'Illustrative model example',modelExamples[i](x).join(' → ')],
 [test,'Choose one answer to check your reasoning.','','']]
 const [title,body,kicker,note]=steps[s]
 article.innerHTML=`<small>STEP 0${s+1} / 06　·　${phases[s].toUpperCase()}</small><h2>${title}</h2><p>${body}</p>`+
 (s===5?'<div id="answers"></div><p id="feedback"></p>':`<aside><small>${kicker.toUpperCase()}</small><p>${note}</p></aside>`)
 if([1,3,4].includes(s)){
 const rows=s===4?modelExamples[i](x):work
 $('aside p').innerHTML=rows.slice(0,3).map(t=>'<span class="part">'+t+'</span>').join('')+(s===3&&work[3]?work[3]:'')
 }
 if(s===5){
 pause()
 for(let j=0;j<3;j++){
 const n=(i+1+j)%3,b=document.createElement('button')
 b.textContent=choices[n];b.className='answer'
 b.onclick=()=>{
 document.querySelectorAll('.answer').forEach(el=>el.className='answer')
 b.classList.add(n?'wrong':'selected')
 $('#feedback').textContent=(n?'Try again. ':'Correct! ')+reason
 if(!n&&!state.done.includes(i))state.done.push(i)
 save()
 }
 $('#answers').append(b)
 }
 }
 duration=Math.max(8500,article.textContent.split(/\s+/).length*400)
 draw(i,x,unit,work,s)
 save()
}
function pause(){playing=false;$('#play').textContent=state.step===5?'↺ Replay':'▶ Play'}
function go(i,s,auto=false){
 state.lesson=i;state.step=s;elapsed=0
 if(!auto)pause()
 render()
}
function tick(now){
 if(playing){
 elapsed+=Math.min(100,now-start)*speed
 if(elapsed>=duration)go(state.lesson,state.step+1,true)
 frame()
 }
 start=now
 requestAnimationFrame(tick)
}
$('#play').onclick=()=>{
 if(playing)return pause()
 if(state.step===5)go(state.lesson,0)
 playing=true;$('#play').textContent='Ⅱ Pause'
}
slider.oninput=()=>{
 state.inputs[state.lesson]=state.lesson===4?2**Number(slider.value):Number(slider.value)
 go(state.lesson,state.step)
}
$('#speed').onclick=e=>{speed=speed===1?1.5:speed===1.5?2:speed===2?.75:1;e.target.textContent=speed+'×'}
$('#prev').onclick=()=>go(state.lesson,state.step-1)
$('#next').onclick=()=>go(state.lesson,state.step+1)
$('#reset').onclick=()=>{delete state.inputs[state.lesson];go(state.lesson,0)}
function openLesson(i){go(i,0);window.scrollTo(0,0)}
$('#back').onclick=()=>openLesson(state.lesson-1)
$('#forward').onclick=()=>state.lesson===11?$('#menu').click():openLesson(state.lesson+1)
$('#menu').onclick=()=>{
 pause();$('nav').innerHTML=''
 topics.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.textContent=pad(i+1)+'　'+name+(state.done.includes(i)?' ✓':'')
 if(i===state.lesson)b.className='selected'
 b.onclick=()=>{$('dialog').close();openLesson(i)}
 $('nav').append(b)
 })
 $('dialog').showModal()
}
$('#close').onclick=()=>$('dialog').close()
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
go(state.lesson,state.step)
requestAnimationFrame(tick)
