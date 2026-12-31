// One shared mechanical clock. Each festival minute takes 20 server ticks.
// Only the original two sockets are writable.
import {world,system} from '@minecraft/server'
import {tick,put,get,guard,visitors,town,info,particles} from './common.js'
import {bells} from './belfry.js'

const ring=[[0,5],[3,4],[4,3],[5,0],[4,-3],[3,-4],[0,-5],[-3,-4],[-4,-3],[-5,0],[-4,3],[-3,4]]
const gold='minecraft:gold_block',lit='minecraft:sea_lantern',hour='minecraft:red_concrete'
const minute='minecraft:polished_deepslate',empty='minecraft:air'
const code=(x,y)=>(x+5)*11+y+5
function hands(time){
 const pixels=new Map()
 function ray(turn,r,color){
   const a=turn*2*Math.PI
   for(let i=1;i<=r;i++)pixels.set(code(Math.round(i*Math.sin(a)),Math.round(i*Math.cos(a))),color)
 }
 ray((time%60)/60,4,minute)
 ray(time/720,2,hour)
 return pixels
}
const faces=[1,-1].map(side=>({side,z:-101+side*9,old:null,frame:'',next:0}))
function draw(dim,f,time,lights,now){
 const frame=time+','+lights
 if(f.frame===frame&&now<f.next)return
 const block=(x,y)=>dim.getBlock({x:f.side*x,y:79+y,z:f.z})
 // An unloaded half must retry, and removing a hub deliberately disables that face.
 if(block(0,0)?.typeId!==gold||!block(-5,0)||!block(5,0))return
 const pixels=hands(time)
 const reconcile=now>=f.next||!f.old
 const edits=reconcile?[]:Array.from(new Set([...f.old.keys(),...pixels.keys()]))
 if(reconcile){
   for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++){
     if(x*x+y*y>0&&x*x+y*y<=21)edits.push(code(x,y))
   }
 }
 for(const key of edits){
    const b=block(Math.floor(key/11)-5,key%11-5)
    const want=pixels.get(key)||empty
    if(!b||b.typeId===want)continue
    if(b.typeId===hour||b.typeId===minute||b.typeId===empty||b.typeId==='minecraft:snow_layer')b.setType(want)
 }
 for(let i=0;i<12;i++){
    const [x,y]=ring[i],b=block(x,y),v=i<lights?lit:gold
    if(b&&b.typeId!==v&&(b.typeId===gold||b.typeId===lit))b.setType(v)
 }
 if(reconcile)f.next=now+200
 f.old=pixels
 f.frame=frame
}
// Minutes on the dial are shared by the sky, the shops and the festival.
// World time in ticks is offset from dawn, town time from midnight.
let current,previous,wind,lastPulse=-1000,pulseCount=0,litCount=0
let sky,displayed
const skyTicks=m=>(18000+Math.round(Math.floor(m)*1000/60))%24000
const dialMinutes=t=>Math.round(((t+6000)%24000)*6/5)/20
const dimension=()=>world.getDimension('overworld')
export function minuteOfDay(){
 if(current===undefined)current=get(world,'townMinute',1230)
 return current%1440
}
// UI actions can run between two tower updates. Consult the actual sky for
// those checks. The program may also ask about a future festival minute.
export function isTownNight(m=dialMinutes(world.getTimeOfDay())){
 return m>=1140||m<300
}
export function townTime(){
 const min=Math.floor(minuteOfDay())
 return String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0')
}
export function festivalTime(){
 return wind?tick()-wind.at:-1
}
export function windClock(offset=0){
 const start=minuteOfDay()
 if(sky===undefined)sky=world.getTimeOfDay()
 // The organizer starts a full parade. A time command can join one in progress.
 wind={start,at:tick()-offset}
 current=offset>=1200?0:1380+offset/20
 put(world,'midnightSerial',get(world,'midnightSerial')+1)
}
export function releaseClock(cancel=false){
 if(!wind)return
 if(cancel&&wind.start>=1380)put(world,'skipTonight',true)
 put(world,'afterParty',!cancel)
 current=cancel?wind.start:0
 if(!cancel)put(world,'skipTonight',false)
 wind=undefined
 put(world,'townMinute',current)
 litCount=0
 previous=tick()
}
function hit(group,n,festival){
 const dim=dimension()
 lastPulse=tick()
 pulseCount=n
 bells(dim,0,n)
 for(const x of [-10.5,11.5]){
    for(let j=0;j<10;j++){
       const a=2*Math.PI*j/10
       particles(dim,{x: x+2*Math.cos(a),y:75.5+.6*Math.sin(a),z:-94.5+2*Math.sin(a)},j%3?'moroz:gold':'moroz:ice')
    }
 }
 for(const p of group)guard(()=>{
   if(!get(p,'fx',true))return
   const {x,y,z}=p.location
   const dx=.5-x,dy=76-y,dz=-94.5-z,d=Math.hypot(dx,dy,dz)
   if(!festival&&d>=72)return
   // Project the direction into the audible range of each listener. Never play
   // a second dimension-wide copy, even when several players share a platform.
   const k=Math.min(1,4/Math.max(d,1))
   const volume=festival ? .89-.28*Math.min(d/155,1) : .65*(1-d/72)
   p.playSound('moroz.fx.tower',{volume,pitch:n%2 ? .94 : .93,location:{x:x+k*dx,y:y+1+k*dy,z:z+k*dz}})
 })
}
export function ringStation(p,b){
 const {x,y,z}=b.location
 if(!town(p)||!((x===5&&y===65&&z===-97)||(x===-4&&y===64&&z===-110)))return false
 if(wind)info(p,'§6Куранты · идёт праздничный бой')
 else if(tick()-lastPulse<100)info(p,'§eДай звону стихнуть…')
 else{
   hit(visitors(),pulseCount+1,false)
   info(p,'§6Время посада · '+townTime()+' §f✦ Звонницы над перроном')
 }
 return true
}
export function newYearStrike(group,n){
 if(n===1)put(world,'clockGifted',true)
 litCount=n
 for(const f of faces)guard(()=>draw(dimension(),f,0,litCount,tick()))
 hit(group,n,true)
 for(const p of group)guard(()=>info(p,'§6'+(n===12?'С Новым годом!  ':'Куранты  ')+'§e'+n+' §fиз 12'))
}
// Check the actual sky BEFORE writing it. A command or sleep supersedes the
// schedule, including during a manual show. Preserve non-round command values
// until the next dial minute rather than snapping them back to its beginning.
function followSky(now,before){
 const raw=world.getTimeOfDay()
 const expected=sky??skyTicks(before)
 const natural=previous!==undefined&&raw!==expected&&world.gameRules?.doDayLightCycle&&
   raw===(expected+now-previous)%24000
 sky=raw
 if(raw===expected||natural)return false
 current=dialMinutes(raw)
 // A rewind across midnight must not award another gift or start a second
 // automatic performance. Leave the organizer's explicit replay available.
 const replay=get(world,'clockGifted',false)
 put(world,'skipTonight',replay&&current>=1380)
 put(world,'afterParty',false)
 if(wind){
   if(!replay&&(current>=1380||current===0)){
     wind.start=current
     wind.at=now-(current===0?1200:Math.round((current-1380)*20))
   }else{
     wind=undefined
     litCount=0
   }
 }
 return true
}
export function towerStep(people,elapsed){
 const now=tick()
 if(!people.length){previous=undefined;return}
 const before=minuteOfDay()
 const changed=followSky(now,before)
 if(!changed&&wind&&elapsed>=0){
    current=elapsed>=1200 ? 0 : 1380+elapsed/20
 }else if(!changed&&!wind){
    current=((Math.round(before*20)+Math.max(0,now-(previous??now)))%28800)/20
    if(current<before)put(world,'skipTonight',false)
    if(before<100&&current>=100)put(world,'afterParty',false)
    if(Math.floor(current/60)!==Math.floor(before/60)&&now-lastPulse>=100)hit(people,pulseCount+1,false)
 }
 const light=Math.floor(current)
 if(changed||displayed!==light){
   if(light>=100&&light<1380&&get(world,'clockGifted',false))put(world,'clockGifted',false)
   if(!changed){
     const target=skyTicks(light)
     world.setTimeOfDay(target)
     sky=target
   }
   displayed=light
   put(world,'townMinute',current)
 }
 previous=now
 const dim=dimension()
 for(const f of faces)guard(()=>draw(dim,f,Math.floor(current)%720,litCount,now))
 if(now-lastPulse>=40&&now%20<5)bells(dim,9999)
 return changed
}
system.runInterval(()=>{
 const elapsed=tick()-lastPulse
 if(elapsed>0&&elapsed<=42)bells(dimension(),elapsed,pulseCount)
},2)
