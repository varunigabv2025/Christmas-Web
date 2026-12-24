import React,{useEffect,useRef,useState} from 'react'
import {MousePointer2} from 'lucide-react'

const clips=['bell','spring','no','tick','wrong','hurry','win','tape','glitch','bonk'] as const
export type Clip=typeof clips[number]
export function useEffects(){
 const [muted,setMuted]=useState(true)
 const [volume,setVolume]=useState(55)
 const bank=useRef(new Map<Clip,HTMLAudioElement>())
 const enabled=useRef(false)
 const loudness=useRef(55)
 function play(key:Clip){
   if(!enabled.current||!loudness.current)return
   const voice=['wrong','hurry','win'].includes(key)
   bank.current.forEach((a,k)=>{
     if(['wrong','hurry','win'].includes(k)===voice&&!a.paused)a.pause()
   })
   const a=bank.current.get(key)??new Audio('./fx/'+key+'.ogg')
   bank.current.set(key,a)
   a.volume=loudness.current/100
   a.currentTime=0
   void a.play().catch(()=>{})
 }
 function adjustVolume(n:number){
   loudness.current=n
   setVolume(n)
   bank.current.forEach(a=>a.volume=n/100)
 }
 function toggle(){
   enabled.current=!enabled.current
   setMuted(!enabled.current)
   if(enabled.current){
     if(!loudness.current)adjustVolume(55)
     play('bell')
   }else bank.current.forEach(a=>a.pause())
 }
 useEffect(()=>()=>bank.current.forEach(a=>a.pause()),[])
 return {muted,volume,play,toggle,adjustVolume}
}

export function Parade({round}:{round:number}){
 return <div className="parade" aria-hidden="true" key={round}>
 <span>🦌🦌🦌🛷</span>
 <strong>{['REINDEER CROSSING','PLEASE IGNORE THIS ANIMATION','THIS IS SAVING YOU TIME','URGENT • DELIVERY OF NOTHING'][round%4]}</strong>
 <span>🎁</span></div>
}
export function ClickEcho({point}:{point:{x:number;y:number;id:number}}){
 return <div className="echo" aria-hidden="true" key={point.id} style={{left:point.x,top:point.y}}>
 {[0,1,2,3,4,5].map(i=><div key={i} style={{rotate:i*60+'deg'}}><MousePointer2 fill="#fff3c2" stroke="#6b160f"/></div>)}
 <b>{['AGAIN?!','NICE TRY','MISSED ME','+0 POINTS'][point.id%4]}</b></div>
}
export function Audit({finish,short}:{finish:()=>void;short:boolean}){
 const [frame,set]=useState(0)
 const notes=['Counting the wrinkles…','Ironing the wrapping paper…','Putting the wrinkles back…','Absolutely nothing achieved.']
 useEffect(()=>{
   let timer=setTimeout(()=>frame===3?finish():set(frame+1),short?480:890)
   return()=>clearTimeout(timer)
 },[frame])
 return <div className="audit">
 <div className="eyebrow">Mandatory delay</div>
 <h2>{notes[frame]}</h2>
 <div className="carousel" aria-hidden="true"><span>🎁</span>{['🧦','🍪','🎄','🔔'].map((s,i)=><i key={s} style={{rotate:i*90+'deg'}}>{s}</i>)}</div>
 <progress value={[99,98,2,100][frame]} max="100"/>
 <h3>{[99,98,2,100][frame]}% necessary</h3>
 </div>
}
