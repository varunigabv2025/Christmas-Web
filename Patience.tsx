import React,{useState,useEffect} from 'react'
import {Gift,TimerReset} from 'lucide-react'

type Props={short:boolean;done:()=>void;say:(line:string)=>void}
export default function Patience({short,done,say}:Props){
 const [tries,reset]=useState(0)
 const duration=short?2400:3800
 const [remaining,tick]=useState(duration)
 const [claimed,claim]=useState(false)
 const limit=short?3:5
 const furious=tries>=limit
 useEffect(()=>{
   if(!claimed)return
   const start=performance.now()
   const timer=setInterval(()=>{
     const left=Math.max(0,(furious?1100:duration)-(performance.now()-start))
     tick(left)
     if(left===0){clearInterval(timer);done()}
   },60)
   return()=>clearInterval(timer)
 },[claimed,tries])
 function bait(){
   if(!claimed){claim(true);say('Great. Now do the exact opposite.');return}
   if(furious)return
   tick(duration)
   reset(tries+1)
   say(tries+1===limit?'Fine! Take it. My mouse needs a holiday.':remaining<950?'You were SO close. I almost felt bad.':['You pressed it. I literally put up a sign.','It works every time.','That click cost you another 3.8 seconds.','One more and I’m calling the elves.'][tries])
 }
 return <>
 <div className="eyebrow">{!claimed?'✦ Delivery complete ✦':furious?'Santa surrendered':'Final patience test'}</div>
 <h2>{!claimed?'Your greeting is ready!':furious?'Okay, you win.':'Don’t click for '+(duration/1000)+' seconds.'}</h2>
 <div className="trap" key={tries}>
 <strong>{!claimed?'100%':furious?'🎁':(remaining/1000).toFixed(1)+'s'}</strong>
 <progress max={duration} value={claimed?duration-remaining:duration}/>
 </div>
 <button className={'gold bait '+(claimed&&!furious?'tempt':'')} onClick={bait} disabled={furious}>{claimed?<TimerReset/>:<Gift/>}{!claimed?'Claim my greeting':furious?'Opening…':tries===0?'Skip the wait':tries===1?'Skip for real':'I promise this works'}</button>
 <p aria-live="polite">{!claimed?'No more tricks. Santa’s honour.':furious?'Too many clicks. The elves gave up.':tries?'Timer reset × '+tries+' • Hands off the button!':'Every button press resets the clock.'}</p>
 </>
}
