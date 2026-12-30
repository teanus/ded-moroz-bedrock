import {system,world} from '@minecraft/server'
import {town,play,menu,get,put,tick,dist,guard,info} from './common.js'
export const tracks={posad:'Зимний посад',citrus:'Мандариновый вечер',market:'Снежная ярмарка',night:'Полярная ночь',midnight:'До полуночи',palace:'Резиденция Деда Мороза'}
const voices=new Map()
let special=''
export function score(key){special=key}
export function fx(p,id,vol=.5){if(get(p,'fx',true))play(p,'moroz.fx.'+id,vol)}
function zone(p){
 const {x,z}=p.location
 if(special)return special
 if((Math.abs(x)<18&&z>22&&z<51)||dist(p,48,-90)<16)return 'palace'
 if(dist(p,-86,45)<14||dist(p,-52,-18)<10||dist(p,-87,-5)<10)return 'night'
 if([[-51,40],[51,38],[-34,33],[34,33],[-40,-33],[39,-37],[-51,5],[86,-6],[-52,86],[-57,-84],[-89,-54],[-26,-85]].some(([a,b])=>dist(p,a,b)<11))return 'citrus'
 if((Math.abs(x)<15&&z>=-35&&z<-12)||dist(p,87,-78)<15||dist(p,84,-39)<16)return 'market'
 const t=world.getTimeOfDay()
 if(t>=13500&&t<23000)return 'night'
 return 'posad'
}
function adjust(p,force=false){
 const pref=get(p,'music','auto'),target=pref==='auto'?(town(p)?zone(p):'off'):pref
 const old=voices.get(p.id)
 if(!force && (!old&&target==='off'||old?.key===target))return
 if(!force && old&&tick()-old.t<50&&!special)return
 if(target==='off'){if(old)p.stopMusic();voices.delete(p.id);return}
 if(!tracks[target])return
 p.playMusic('moroz.music.'+target,{fade:1.6,loop:true,volume:get(p,'volume',.52)})
 voices.set(p.id,{key:target,t:tick()})
 if(pref!=='auto'||force)info(p,'§b♫ '+tracks[target])
}
export function jukebox(p){
 const select=k=>{put(p,'music',k);adjust(p,true)}
 const volume=get(p,'volume',.52),amb=get(p,'fx',true)
 menu(p,'Музыка посада','Сейчас · '+(tracks[voices.get(p.id)?.key]||'тишина')+'\nРежим · '+(get(p,'music','auto')==='auto'?'по местам и событиям':'ручной'),[
 ['Автоматически по карте',()=>select('auto')],['Остановить музыку',()=>select('off')],
 ['Громкость · '+Math.round(100*volume)+' %',()=>{put(p,'volume',volume<.4?.52:volume<.7?.82:.24);adjust(p,true);jukebox(p)}],
 ['Звуки окружения · '+(amb?'вкл':'выкл'),()=>{put(p,'fx',!amb);jukebox(p)}],
 ...Object.entries(tracks).map(([k,v])=>['♫  '+v,()=>select(k)])])
}
world.afterEvents.playerLeave.subscribe(e=>voices.delete(e.playerId))
system.runInterval(()=>{
 for(const p of world.getAllPlayers())guard(()=>{
   adjust(p)
   if(!town(p)||tick()%100>=20||!get(p,'fx',true))return
   const {x,z}=p.location
   if(dist(p,0,-22)<13||dist(p,87,-78)<12)fx(p,'crowd',.22)
   else if(dist(p,0,-10)<8||p.getComponent('minecraft:riding'))fx(p,'bells',.23)
   else if(zone(p)==='citrus')fx(p,'fire',.29)
   else if(Math.hypot(p.getVelocity().x,p.getVelocity().z)>.09&&p.isOnGround&&Math.max(Math.abs(x),Math.abs(z))>22)fx(p,'snow',.23)
 })
},20)
