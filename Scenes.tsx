import React,{useState,useRef,useEffect} from 'react'
export function Winter({level,rain}:{level:number,rain:string}){
 return <div className="winter" aria-hidden>
 <svg className="lights" viewBox="0 0 1400 100" preserveAspectRatio="none"><path d="M0 0 Q350 115 700 0 Q1050 115 1400 0" fill="none" stroke="#162317" strokeWidth="4"/>
 {Array.from({length:42},(_,i)=>{let x=(i+.5)/21%1;return <g key={i} transform={'translate('+((i+.5)*1400/42)+' '+(230*x*(1-x))+')'}><rect x="-3" width="6" height="8" fill="#a87b34"/><ellipse cy="12" rx="4" ry="7" fill="#fff5b6"/></g>})}</svg>
 {[4,9,93,97].map((x,i)=><i className={'bauble b'+i} key={x} style={{left:x+'%',top:[27,19,21,33][i]+'%'}}>❄</i>)}
 <svg className="forest" viewBox="0 0 1400 300" preserveAspectRatio="none"><defs><g id="fir">{[0,1,2,3,4,5,6].map(i=><g key={i} transform={'translate(0 '+i*30+') scale('+(0.32+i*.14)+')'}><path fill="#0b433a" d="M0 -50 Q-28 5 -73 36 L-47 33 -60 45 Q0 28 60 45 L47 33 73 36 Q28 5 0 -50"/><path fill="#c4e0d6" d="M0 -50 Q-22 -2 -65 31 L-28 18 -34 26 0 13 34 26 28 18 65 31 Q20 -5 0 -50"/></g>)}</g></defs>
 {Array.from({length:32},(_,i)=><use key={i} href="#fir" transform={'translate('+i*46+' '+(200+32*Math.sin(i*19))+') scale(.55)'} opacity=".22"/>)}
 {[0,1].map(i=><g key={i} transform={i?'translate(1400 0) scale(-1 1)':''}><use href="#fir" x="165" y="190" opacity=".35"/><use href="#fir" x="91" y="105" opacity=".65"/><use href="#fir" transform="translate(9 56) scale(1.23)"/></g>)}
 <path fill="#d9ebe6" d="M0 247 Q230 220 480 276 T990 268 Q1200 222 1400 239 V300 H0Z"/><path fill="#fffdf3" d="M0 257 Q260 304 680 277 T1400 259 V300 H0Z"/></svg>
 {Array.from({length:55+level*18},(_,i)=><span key={i} style={{left:i*31.27%100+'%',animationDuration:7+i%11+'s',animationDelay:-(i*3.73%17)+'s',fontSize:6+i%17}}>{i%11?'•':'❄'}</span>)}
 {rain&&Array.from({length:38},(_,i)=><b key={i} style={{left:i*37%100+'%',animationDelay:i%11*.12+'s',color:['#ffbd48','#f55','#8edec2'][i%3]}}>{rain}</b>)}</div>
}
export function Snow({done,short,say}:{done:()=>void,short:boolean,say:(s:string)=>void}){
 const scoop=useRef(0),ref=useRef<HTMLCanvasElement>(null),extra=useRef(false)
 const [progress,set]=useState(0)
 function drift(x:number,y:number,r:number){
 const c=ref.current!.getContext('2d')!
 c.globalCompositeOperation='source-over';c.fillStyle='#edfaff';c.beginPath();c.arc(x,y,r,0,7);c.fill()
 c.fillStyle='#b2d8e8';c.font='28px serif';c.fillText('❄',x-10,y+8)}
 useEffect(()=>{for(let i=0;i<50;i++)drift(i%10*60+30,Math.floor(i/10)*50,56)
 let n=0;const t=setInterval(()=>{if(++n>10)clearInterval(t);else drift(n*57,220-n%3*18,38)},280);return()=>clearInterval(t)},[])
 function clear(x:number,y:number){
 const c=ref.current!.getContext('2d')!;c.globalCompositeOperation='destination-out';c.beginPath();c.arc(x,y,short?69:49,0,7);c.fill()
 let a=c.getImageData(0,0,600,230).data,k=0
 for(let i=3;i<a.length;i+=76)if(!a[i])k++
 let p=Math.round(k*7600/a.length)
 if(p>20&&!extra.current){extra.current=true;drift(285,115,60);say('Oops. Forecast says one more snowball.');return}
 set(p);if(p>=60)done()
 }
 const stroke=(e:React.PointerEvent<HTMLCanvasElement>)=>{let r=e.currentTarget.getBoundingClientRect();clear((e.clientX-r.left)*600/r.width,(e.clientY-r.top)*230/r.height)}
 return <><div className="snow"><strong>Merry Christmas!</strong><canvas width="600" height="230" ref={ref} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);stroke(e)}} onPointerMove={e=>{if(e.buttons)stroke(e)}}/></div><p>Drag to shovel • {progress}% cleared of 60%</p><button onClick={()=>clear(42+scoop.current%7*85,38+Math.floor(scoop.current++/7)%3*77)}>Shovel a scoop</button></>
}
export function saveCard(rows:string[],title:string){
 const el=document.createElement('canvas');el.width=1200;el.height=920;const c=el.getContext('2d')!
 c.fillStyle='#05382e';c.fillRect(0,0,1200,920);c.strokeStyle='#ffd890';c.lineWidth=3;c.strokeRect(30,30,1140,860);c.strokeRect(40,40,1120,840)
 c.textAlign='center';c.fillStyle='#ffd890';c.font='32px Georgia';c.fillText('✦   MERRY CRISIS   •   NORTH POLE   ✦',600,120)
 c.font='bold 50px Georgia';c.fillText('Your Official Christmas Survival Certificate',600,222,1070)
 c.font='italic 66px Georgia';c.fillText(title,600,335)
 c.fillStyle='#fff9e8';c.font='36px Arial';rows.forEach((s,i)=>c.fillText(s,600,430+i*58))
 c.font='italic 34px Georgia';c.fillText('May your next website be easier.',600,834)
 const link=document.createElement('a');link.download='Merry-Crisis.png';link.href=el.toDataURL();link.click()
}

