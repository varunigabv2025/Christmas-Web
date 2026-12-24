import React,{useEffect,useState,useRef} from 'react'
import type {Clip} from './Mischief'
import './halloween.css'

type Props={short:boolean;still:boolean;play:(s:Clip)=>void;say:(s:string)=>void;done:()=>void}
export function Haunt(){
 return <div className="haunt" aria-hidden="true">
 {Array.from({length:9},(_,i)=><i key={i} style={{left:(i*37)%95+'%',animationDelay:-i*.73+'s',fontSize:24+i%4*11}}>{i%3?'🦇':'👻'}</i>)}
 </div>
}
export function Thief({short,still,play,say,done}:Props){
 const [caught,hit]=useState(0),[miss,fail]=useState(0),[turn,move]=useState(0)
 const goal=short?2:5
 const frozen=still||short||miss>=3||turn>=12
 const position=[4,0,8,2,6,1,5,7,3][turn%9]
 useEffect(()=>{
   if(frozen)return
   const t=setTimeout(()=>move(n=>n+1),Math.max(850,1650-caught*200))
   return()=>clearTimeout(t)
 },[turn,frozen,caught])
 function grab(i:number){
   if(i!==position){
     play('no');fail(n=>n+1)
     say(miss>=2?'Fine. I glued the ghost down.':'That’s a pumpkin. Different department.')
     return
   }
   play('spring')
   if(caught+1===goal){done();return}
   hit(n=>n+1);move(n=>n+1)
   say(['It slipped through your fingers. Literally.','Boo. Again.','I think it likes you.','One more. It brought a lawyer.'][caught])
 }
 return <>
 <div className="eyebrow">Holiday recovery • 1 / 3</div>
 <h2>Catch the ghost!</h2>
 <p>It stole Christmas. Tap 👻 to get it back.</p>
 <div className="patch">{Array.from({length:9},(_,i)=><button key={i} aria-label={i===position?'Catch ghost':'Pumpkin '+(i+1)} onClick={()=>grab(i)}><span key={String(i===position)}>{i===position?'👻':'🎃'}</span></button>)}</div>
 <h3>{caught} / {goal} catches</h3>
 </>
}
const dates=[
 ['OCT','31','Halloween','🎃'],
 ['APR','01','April Fools!','🤡'],
 ['DEC','24','Christmas Eve','🧦'],
 ['DEC','26','Boxing Day','📦'],
 ['DEC','25','Christmas','🎄']
]
export function Calendar({short,still,say,play,done}:Props){
 const [page,flip]=useState(0),[busy,spin]=useState(false)
 const [month,day,title,symbol]=dates[page]
 useEffect(()=>{
   if(!busy)return
   const t=setTimeout(()=>{
     const next=short?(page===0?3:4):page+1
     flip(next);spin(false)
     play(next===4?'bell':'wrong')
     say(['','You really thought it was December?','Close enough? No?','Oops. Skipped a day.','Right date. Now power up the lights.'][next])
   },still?80:short?360:850)
   return()=>clearTimeout(t)
 },[busy])
 useEffect(()=>{
   if(page!==4)return
   const t=setTimeout(done,short?600:1050)
   return()=>clearTimeout(t)
 },[page])
 return <>
 <div className="eyebrow">Holiday recovery • 2 / 3</div>
 <h2>Find December 25</h2>
 <div className="calendarWrap">
 <div className={'calendarCard'+(busy?' flipping':'')} key={page}><b>{month}</b><strong>{day}</strong><small>{symbol} {title}</small></div>
 {busy&&[0,1,2,3].map(i=><i key={i} style={{animationDelay:i*.09+'s'}}>{['13','32','00','404'][i]}</i>)}
 </div>
 <button className="gold flipDate" disabled={busy||page===4} onClick={()=>{play('tape');spin(true)}}>{busy?'Recalculating time…':page===4?'Date accepted!':page===3?'Go back ONE day':page===2?'Just one more day':'Go to Christmas'}</button>
 </>
}
export function Lights({short,still,play,say,done}:Props){
 const [held,hold]=useState(false),[power,set]=useState(0),[auto,latch]=useState(false)
 const [stolen,steal]=useState(false)
 const finished=useRef(false)
 const duration=short?1300:still?2100:3500
 const charging=held||auto
 useEffect(()=>{
   if(!charging||power>=100)return
   const t=setInterval(()=>set(n=>Math.min(100,n+100*50/duration)),50)
   return()=>clearInterval(t)
 },[charging,duration,stolen,power>=100])
 useEffect(()=>{
   if(!short&&!still&&!stolen&&power>=97){
     steal(true);set(48);play('no');say('I plugged in my toaster. Keep holding!')
   }else if(power>=100&&!finished.current){
     finished.current=true;play('bell');say('Okay. NOW you can have Christmas.')
   }
 },[power])
 useEffect(()=>{
   if(!finished.current)return
   const timer=setTimeout(done,short?400:850)
   return()=>clearTimeout(timer)
 },[power>=100])
 function release(){
   hold(false)
   if(!finished.current&&!auto&&power<98){set(n=>Math.floor(n*.6));say('You let go! The lights are leaking.')}
 }
 return <>
 <div className="eyebrow">Holiday recovery • 3 / 3</div>
 <h2>Power the tree</h2>
 <div className="treePower" style={{'--charge':power/100} as React.CSSProperties}>
 <span>🎄</span>{Array.from({length:10},(_,i)=><i key={i} className={power>i*10?'lit':''} style={{rotate:i*36+'deg'}}/>)}</div>
 <h3>{Math.floor(power)}% {stolen&&power<100?'• Toaster connected!':''}</h3>
 <button className="gold charge" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);hold(true)}} onPointerUp={release} onPointerCancel={release} onKeyDown={e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();hold(true)}}} onKeyUp={e=>{if(['Enter',' '].includes(e.key))release()}} onBlur={()=>hold(false)} onContextMenu={e=>e.preventDefault()}>
 {finished.current?'Lights on!':charging?'DON’T LET GO!':'Hold to light up'}</button>
 <button className="lockPower" onClick={()=>latch(!auto)}>{auto?'Stop charging':'Can’t hold? Switch on'}</button>
 </>
}
