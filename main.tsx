import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Gift,VolumeX,Volume2,RotateCcw,Pause,Play,Clock3,Flame,ArrowRight,X,ChevronUp,Menu} from 'lucide-react'
import {Winter,Snow,saveCard} from './Scenes'
import './style.css'
import {Audit,ClickEcho,Parade,useEffects} from './Mischief'
import Patience from './Patience'
import {Haunt,Thief,Calendar,Lights} from './Halloween'

const levels=['Festive','Suspicious','Christmas Chaos','Merry Crisis']
const nav=['Home','Gifts','Greetings','Help','Settings']
const messages=['Checking Santa’s availability…','Downloading Christmas spirit…','Reconnecting to the North Pole…','Negotiating with reindeer…','Installing unnecessary Christmas updates…']
const jokes=['Are you sure you want to close Christmas?','Please confirm your confirmation.','Santa has requested confirmation of your previous confirmation.','Your patience subscription is about to expire.']
const icons=['🦌','☃️','🎁','🎄','🦌','☃️','🎁','🔔','🦌']
const wrap=[0,39,82,99,46,99.9,100]
const demo=new URLSearchParams(location.search).has('demo')
function Loading({end}:{end:()=>void}){
 const [i,set]=useState(0)
 useEffect(()=>{const t=setTimeout(()=>i===6?end():set(i+1),demo?470:650);return()=>clearTimeout(t)},[i])
 const n=[8,39,76,99,54,93,100][i]
 return <><h2>{messages[Math.min(4,i)]}</h2><progress max="100" value={n}/><h3>{n}%</h3></>
}
function App(){
 const {muted,volume,play,toggle,adjustVolume}=useEffects()
 const [parade,march]=useState(0),[point,echo]=useState({x:0,y:0,id:0})
 const audited=useRef(false)
 function interrupt(){march(n=>n+1);play('hurry')}
 const [thefts,steal]=useState(0),[streak,combo]=useState(0)
 const previousTear=useRef(0),previousRing=useRef(0)
 const [tax,fine]=useState(0)
 useEffect(()=>{if(!streak)return;const t=setTimeout(()=>combo(0),1350);return()=>clearTimeout(t)},[streak])
 const [stage,go]=useState('home'),[panel,show]=useState(''),[speech,say]=useState(''),[rain,drop]=useState(''),[miss,dodge]=useState(0),[count,set]=useState(0),[dialogs,pop]=useState<number[]>([]),[refusal,refuse]=useState(false),[still,reduce]=useState(matchMedia('(prefers-reduced-motion: reduce)').matches),[seconds,tick]=useState(0)
 const [stats,track]=useState({clicks:0,rage:0,closed:0,won:0})
 const last=useRef(0),started=useRef(0),drag=useRef(0),modal=useRef<HTMLDialogElement>(null)
 const final=['merry','report'].includes(stage)
 const haunted=['boo','oops','thief','calendar'].includes(stage)
 const recovery={short:demo,still,play,say}
 const {clicks,rage,closed,won}=stats
 const score=Math.min(100,miss*5+rage*4+closed*3+won*5+Math.floor(clicks*.9)+Math.floor(seconds/8))
 const level=Math.floor(Math.min(score,99)/25)
 const personality=['Patient Elf','Confused Snowman','North Pole Survivor',rage>9?'Santa’s Worst Nightmare':'Certified Rage Clicker'][level]
 const rows=['Total clicks · '+clicks,'Rage clicks · '+rage,'Time spent · '+seconds+'s','Challenges completed · '+won+'/8','Frustration (fictional) · '+score+'%','Patience remaining (fictional) · '+(100-score)+'%']
 function start(){if(!started.current)started.current=Date.now()}
 function click(e:React.MouseEvent){
 const button=(e.target as HTMLElement).closest('button')
 if(button?.closest('.tools,.mode')||e.target instanceof HTMLInputElement)return
 if(final)return
 start();const t=performance.now(),fast=last.current>0&&t-last.current<420;last.current=t
 track(s=>({...s,clicks:s.clicks+1,rage:s.rage+Number(fast)}))
 combo(n=>fast?n+1:1)
 if(fast&&level>=1&&rage%4===2&&stage!=='patience')say(level===3?'THE ELVES HAVE LEFT THE CHAT.':'Have you considered clicking harder?')
 if(panel||dialogs.length){play(dialogs.length?'bonk':'spring');return}
 if(fast&&e.detail&& !still)echo({x:e.clientX,y:e.clientY,id:clicks+1})
 if(fast&&streak===3&&!still&&!demo&&stage!=='load')interrupt()
 if(stage==='bell')play('bell')
 else if(stage==='wrap')play('tape')
 else if(stage==='captcha')play(count>=(demo?1:2)?'spring':'wrong')
 else if(stage==='patience')play('no')
 else if(stage==='audit')play('glitch')
 else play(fast?'bonk':'tick')
 }
 function next(s:string,line=''){go(s);set(0);say(line);track(v=>({...v,won:v.won+1}))}
 function close(n=1){show('');track(v=>({...v,closed:v.closed+n}))}
 function escape(){if(panel)close();else if(dialogs.length){close(dialogs.length);pop([])}else if(stage!=='home')location.reload();else say('')}
 useEffect(()=>{const t=setInterval(()=>{if(started.current&&!final)tick(Math.floor((Date.now()-started.current)/1000))},500);return()=>clearInterval(t)},[final])
 useEffect(()=>{let key=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();escape()}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)})
 useEffect(()=>{if(panel||dialogs.length)modal.current?.showModal();else modal.current?.close()},[panel,dialogs])
 useEffect(()=>{if(!rain)return;const t=setTimeout(()=>drop(''),3200);return()=>clearTimeout(t)},[rain])
 useEffect(()=>{
 if(level===2&&!demo&&!final&&!panel&&!dialogs.length&&stage!=='load')show('Patience')
 if(level===3&&!final){drop('✦');say('Emergency cocoa deployed. Remain festive!')}
 },[level])
 useEffect(()=>{
 const steps:Record<string,[number,string,string]>={open:[demo?800:1300,'boo',''],boo:[demo?1050:1800,'oops','Oops. Wrong template.'],oops:[demo?750:1500,'thief','That ghost stole December. Get it back!']}
 if(stage==='merry'){drop('◆');play('win')}
 if(stage==='boo')play('wrong')
 if(stage==='open')play('bell')
 if(stage==='audit')play('hurry')
 if(stage==='load')play('bonk')
 if(!steps[stage])return
 const [ms,s,line]=steps[stage];let t=setTimeout(()=>{go(s);say(line)},ms);return()=>clearTimeout(t)
 },[stage])
 const limit=demo?2:5
 function run(){
 if(miss>=limit||still)return
 play('spring');if(miss===1&&!still)interrupt();start();dodge(miss+1);say(miss+1===limit?'Fine. I’ll stay still.':['Too slow!','Try the other one.','You fell for that?','Last time. I promise.'][miss])
 }
 function enter(){next('captcha');say('Let’s make sure you’re not an elf.');show('Cookies')}
 function choose(i:number){
 if(count>=(demo?1:2)){next('wrap','Tap the gift. I double-wrapped it.');return}
 set(count+1);say(count===0?'Correct! Unfortunately the question changed.':icons[(i+count*4)%icons.length]==='☃️'?'That snowman filed late. Try again.':'Wrong. The snowman was self-employed.')
 }
 function unwrap(){
 const now=performance.now(),fast=now-previousTear.current<520
 previousTear.current=now
 if(!demo&&fast&&count>=2&&thefts<2){
   play('wrong');steal(thefts+1);set(count-2);drop('🎀')
   say(thefts?'Double-click detected. Double wrapping restored.':'Too fast! I taped two layers back on.')
   return
 }
 if(count===5&&!audited.current&&!still){
   audited.current=true
   go('audit');say('This animation is legally unnecessary.');return
 }
 if(count===5){next('bell','Prove your Christmas spirit.');pop([0]);return}
 set(count+1);say(['Nice tear. Only several miles left.','Nearly there. Don’t get excited.','One tiny click left. Promise.','Oops, I wrapped it again.','One more. Probably.'][count])
 }
 function adjust(n:number){
 const nope=++drag.current%9===0;refuse(nope);let v=Math.max(0,Math.min(100,nope?volume-12:n));adjustVolume(v);if(nope)play('bonk')
 }
 const quota=demo?3:5
 const target=quota+(count>=quota-1?2:0)+tax
 function ring(){
   const now=performance.now(),fast=now-previousRing.current<490
   previousRing.current=now
   if(!demo&&fast&&tax===0&&count===target-1){
     play('wrong');fine(3);set(count+1);say('Noise complaint! Three penalty rings.');return
   }
   if(count+1>=target){next('load');return}
   set(count+1)
   say(count===quota-2?'So close! I moved the finish line.':count===target-2?'One more. Unless…':'Louder! I can still hear my thoughts.')
 }
 const controls=<><button title={muted?'Unmute':'Mute'} aria-label={muted?'Unmute':'Mute'} onClick={toggle}>{muted?<VolumeX/>:<Volume2/>}</button><button aria-label={still?'Resume motion':'Reduce motion'} title={still?'Resume motion':'Reduce motion'} onClick={()=>reduce(!still)}>{still?<Play/>:<Pause/>}</button><button title="Restart" aria-label="Restart" onClick={()=>location.reload()}><RotateCcw/></button></>
 const links=nav.map(n=><button key={n} onClick={()=>show(n)}>{n}</button>)
 return <main onClickCapture={click} className={'level'+level+(still?' still':'')+(stage==='home'?' landing':'')+(haunted?' haunted':'')}>
 {haunted&&<Haunt/>}
 
 <Winter level={level} rain={rain}/>
 <header><div className="brand"><Gift/> Merry Crisis</div><nav>{links}</nav><div className="tools">{controls}<button className="menu" aria-label="Menu" onClick={()=>show('Menu')}><Menu/></button></div></header>
 <section key={stage} className={'scene '+stage}>
 {stage==='home'?<div className="intro"><div className="eyebrow">✦ &nbsp; North Pole Delivery &nbsp; ✦</div>
 <h1>Your Christmas<br/><em>Surprise Awaits!</em></h1>
 <p>All you wanted was a Christmas greeting.<br/>Santa had other plans.</p>
 <div className="launch">
 {miss>=2&&!still&&<button className="decoy" onClick={()=>say('That’s a decoy. Very convincing, though.')}>Open me!</button>}
 <button className={'gold move'+(still?0:miss)} onPointerEnter={e=>{if(e.pointerType==='mouse')run()}} onClick={e=>{if(e.detail&&miss<limit&&!still)run();else enter()}}><Gift/>{miss>=2?'Almost got me!':'Open My Christmas Greeting'}<ArrowRight/></button></div>
 <small><Clock3/> Estimated time to receive your greeting: <b>{miss?Math.max(0,3-seconds):3} seconds.</b></small>
 </div>:<div className="panel" aria-live="polite">
 {stage==='captcha'&&<><div className="eyebrow">North Pole CAPTCHA</div><h2>Select the {['reindeer with the most Christmas spirit.','snowman who pays taxes.','gift that looks emotionally unavailable.'][count]}</h2><div className="grid" key={count}>{icons.map((_,i)=><button key={i} onClick={()=>choose(i)}>{icons[(i+count*4)%icons.length]}</button>)}</div>{count>0&&<h3 className="penalty">✓ Correct answer expired</h3>}</>}
 {stage==='audit'&&<Audit short={demo} finish={()=>{next('bell','You waited for nothing. Now make some noise.');pop([0])}}/>}
 {stage==='wrap'&&<><h2>Unwrap your gift</h2><button aria-label="Unwrap gift" className={'box step'+count} onClick={unwrap}><i key={count}/><b/>{Array.from({length:6-count},(_,i)=><span key={i} style={{left:i*16.67+'%'}}>✧</span>)}</button><progress value={wrap[count]} max="100"/><h3>{wrap[count]}% unwrapped</h3></>}
 {stage==='bell'&&<><h2>Ring the spirit bell</h2><button aria-label="Ring bell" className="bell" onClick={ring}><span key={count}>🔔</span></button><h3>{count} / {target} rings</h3>{target>quota&&<h3 className="penalty" key={target}>{tax?'Noise complaint! +3 rings':'Santa changed the rules! +2 rings'}</h3>}</>}
 {stage==='load'&&<Loading end={()=>{go('snow');say('Your greeting is under there. Somewhere.')}}/>}
 {stage==='snow'&&<><h2>Dig out your greeting</h2><Snow done={()=>{go('patience');say('I would never lie to you twice.')}} short={demo} say={say}/></>}
 {stage==='patience'&&<Patience short={demo} say={say} done={()=>next('open')}/>}
 {stage==='open'&&<div className="box"><i/><b/></div>}
 {['boo','oops'].includes(stage)&&<h2>🎃<br/>HAPPY HALLOWEEN!</h2>}
 {stage==='thief'&&<Thief {...recovery} done={()=>next('calendar','Great. It returned the wrong month.')}/>}
 {stage==='calendar'&&<Calendar {...recovery} done={()=>next('lights','The tree runs on your patience.')}/>}
 {stage==='lights'&&<Lights {...recovery} done={()=>next('merry')}/>}
 {stage==='merry'&&<><div className="eyebrow">✦ Finally delivered ✦</div><h2>MERRY CHRISTMAS!</h2><p>May your holidays be filled with joy, laughter and significantly better websites.</p><button className="gold" onClick={()=>go('report')}>View survival certificate <ArrowRight/></button></>}
 {stage==='report'&&<><h2>Your Official Christmas Survival Certificate</h2><h3>✦ {personality} ✦</h3>{rows.map(r=><div className="row" key={r}>{r}</div>)}<button className="gold" onClick={()=>saveCard(rows,personality)}>Save certificate</button> <button onClick={()=>location.reload()}>Restart</button></>}
 </div>}
 <div className="art"><img src="./santa.webp" alt="Santa hiding behind a velvet present tied with a golden bow"/>{speech&&<aside key={speech}><span aria-hidden>{['🎅','🤨','😏','🤯'][level]} </span>{speech}</aside>}</div>
 </section>
 <footer><button className="meter" onClick={()=>show('Dashboard')}><Flame/><span>Frustration Meter <strong>{score}%</strong><progress max="100" value={score}/></span><ChevronUp/></button>
 <button className="mode" aria-pressed={!muted} onClick={toggle}>{muted?<VolumeX/>:<Volume2/>}{muted?'Sound off':'Sound on'}<i/></button></footer>
 {!still&&!final&&parade>0&&<Parade round={parade}/>}
 {!still&&!final&&point.id>0&&<ClickEcho point={point}/>} 
 {streak>=3&&!final&&<div className="combo" key={streak}>🔥 {streak}× {streak>=6?'MOUSE ABUSE':'RAGE COMBO'}</div>}
 <dialog ref={modal} aria-label={panel||'Confirm Christmas'} onCancel={e=>{e.preventDefault();escape()}}>
 {panel?<><button className="x" aria-label="Dismiss" onClick={()=>close()}><X/></button>
 {panel==='Menu'&&<div className="mobileNav">{links}</div>}
 {panel==='Cookies'&&<><h2>🍪 Christmas cookies?</h2><p>Freshly baked. Zero tracking. Serious crumbs.</p><button className="gold" onClick={()=>{drop('🍪');close()}}>Accept cookies</button><button onClick={()=>{say('Rejecting Christmas cookies? That’s suspicious.');close()}}>Reject</button></>}
 {panel==='Home'&&<><h2>North Pole reception</h2><p>You’re number 2,026 in line. Please take a seat.</p></>}
 {panel==='Gifts'&&<><h2>How to wrap a gift</h2><p>1. Buy paper. 2. Lose the tape. 3. Buy a bag.</p></>}
 {panel==='Help'&&<><h2>🎅 Help me!</h2><p>I have 400 million addresses and 3% battery. Do you have a charger?</p></>}
 {panel==='Greetings'&&<Loading end={()=>show('Ready')}/>}
 {panel==='Ready'&&<h2>Greeting loaded. Permission to read it still pending.</h2>}
 {panel==='Settings'&&<><h2>Spirit calibration</h2><p>Drag the reindeer to adjust volume</p><label className="path"><input aria-label="Volume" type="range" value={volume} onChange={e=>adjust(+e.target.value)} onPointerUp={()=>play('spring')}/><span style={{left:volume+'%'}}>🦌</span></label><p>{volume}% • {refusal?'Reindeer disagrees.':volume>65?'Too festive.':'Not festive enough.'}</p><div className="tools">{controls}</div><button className="gold mode" onClick={()=>muted?toggle():play('bell')}>{muted?'Turn sound on':'Test the bell'}</button></>}
 {panel==='Dashboard'&&<><div className="eyebrow">Level {level+1} • {levels[level]}</div><h2>Christmas Frustration Meter</h2>{[...rows,'Dodges · '+miss,'Dialogs dismissed · '+closed,'Santa’s approval (fictional) · '+(100-Math.floor(score*.8))+'%','Christmas spirit (fictional) · '+Math.round(won*100/8)+'%'].map(s=><div className="row" key={s}>{s}</div>)}</>}
 {panel==='Patience'&&<><h2>Patience low</h2><p>{jokes[3]}</p><button className="gold" onClick={()=>close()}>Continue anyway</button></>}
 </>:<><div className="eyebrow">North Pole paperwork</div>{dialogs.map(i=><article key={i}><h3>{jokes[i]}</h3><button onClick={()=>{if(i===0)play('wrong');close();pop(i===0?[1,2]:dialogs.filter(x=>x!==i))}}>Close</button></article>)}<button className="gold" onClick={()=>{close(dialogs.length);pop([])}}>Close all</button></>}
 </dialog></main>
}
createRoot(document.getElementById('root')!).render(<App/>)



