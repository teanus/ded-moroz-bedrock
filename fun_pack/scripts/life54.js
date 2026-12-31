// Shared town time. No global path search or private copies of the cast.
import {world,system} from '@minecraft/server'
import {get,put,guard,town,visitors,tick,menu,msg,play,give,particles,travel} from './common.js'
import {minuteOfDay,townTime,festivalTime} from './clock53.js'
import {choreograph,castNames,whereNow,citizenNumber,actorsLive} from './actors.js'
import {dailyPaths as routes} from './daily_paths.js'
import {atmosphere} from './atmosphere.js'

const heading=(dx,dz)=>Math.atan2(-dx,dz)*180/Math.PI
const clamp=t=>Math.max(0,Math.min(1,t))
const wishes=[
 'Пусть в новом году твой дом никогда не пустует!','Загадай желание, пока в небе горят последние искры.',
 'Пусть снег липнет к варежкам и хорошо лепится!','А я загадал, чтобы зима не кончалась.',
 'Издалека пришла открытка. Там всего три слова — «Мы тебя ждём».','В «Севере» для тебя всегда найдётся свободный номер.',
 'Пусть лёд искрится под коньками!','Держи мандарин на дорожку!','Пусть всегда будет с кем делить гостинцы.',
 'Время горячего чая. Заходи после салюта!','Этот пряник я испекла специально к празднику.',
 'Не бойся заблудиться. Огонёк в избушке покажет дорогу.','Огонёк ходит кругами и радостно виляет хвостом.',
 'Пушок подталкивает свёрток лапкой.','Искра оставила тебе подарок у ёлки.',
 'Счастливого пути! Впереди целый год путешествий.','Гляди, сразу три падающие звезды!',
 'Из пустой шляпы — подарок для тебя!','Пусть твоя сказка хорошо кончится и ещё лучше продолжится.',
 'Слышишь, последняя нота всё ещё звенит над крышами?','Завтра первый лёд твой. Прокачу с ветерком!',
 'Я спрятала сюрприз под бантом. Только не тряси!','Мёда положила побольше, как ты любишь.',
 'Новогодняя примета — кто поделится мандарином, тот найдёт друга.','С морозца заходи греться. Сбитень уже готов!'
]
const prizes=['gift_red','gift_berry','food_lollipop','food_baranka','food_mandarin','food_cocoa','gift_berry','food_mandarin','food_sushki','tea','tula_pryanik','food_sbiten','gift_red','food_baranka','gift_berry','toy_train','star_lamp','gift_red','fairy_books','music_box','gift_berry','toy_robot','food_medovik','food_mandarin','food_sbiten']
const phase=t=>t<0?'normal':t<1200?'parade':t<1680?'midnight':'after'
const serial=()=>get(world,'midnightSerial')
const evening=i=>1080+(i*31)%91
const morning=i=>360+(i*19)%47
const length=path=>path.length-1
function stop([x,z],action='resting',yaw=180){return {x:x+.5,y:64,z:z+.5,action,yaw}}
function follow(path,progress,reverse=false){
 const end=length(path),v=clamp(progress)*end
 if(!end)return stop(path[0])
 const j=Math.min(Math.floor(v),end-1),a=reverse?end-j:j,b=a+(reverse?-1:1)
 const [x,z]=path[a],dx=path[b][0]-x,dz=path[b][1]-z
 return {x:x+.5+(v-j)*dx,y:64,z:z+.5+(v-j)*dz,action:'parade',yaw:heading(dx,dz)}
}
/** @returns {[number,boolean]} */
function partTime(i,t){
 // Two pauses on the red carpet and at the turn behind the fir.
 const f=(t-(i===1?12:0))/20
 if(f<5)return [0,true]
 if(f<18)return [(f-5)*.32/13,false]
 if(f<21)return [.32,true]
 if(f<39)return [.32+(f-21)*.42/18,false]
 if(f<42)return [.74,true]
 return [.74+.26*clamp((f-42)/13),f>=55]
}
const last=path=>path[path.length-1]
function eveningStatus(i,m){
 const r=routes[i],out=evening(i),back=morning(i),dur=Math.max(3,length(r.evening)/1.67)
 if(m>=back+dur&&m<out)return 'work'
 if(m>=back&&m<back+dur)return 'opening'
 if(m>=out&&m<out+dur)return 'closing'
 return 'home'
}
const stalls=[
 {i:7,x:10,z:-23,text:'У Северины\nПодарки\nи наряды',hello:'Северина · Лавка открыта! Заходите за подарками.'},
 {i:8,x:-10,z:-31,text:'У Любавы\nМандарины\nи сладости',hello:'Любава · Доброе утро! Только что привезли мандарины.'}
]
function stallStatus(d,players,m,t){
 for(const s of stalls)guard(()=>{
   const state=eveningStatus(s.i,m)
   const status=t>=0?'На празднике':state==='work'?'Открыто':state==='opening'?'Скоро откроем':'До утра'
   if(s.previous===status)return
   const near=players.filter(p=>Math.hypot(p.location.x-s.x,p.location.z-s.z)<26)
   if(!near.length)return
   const sign=d.getBlock({x:s.x,y:66,z:s.z})?.getComponent('minecraft:sign')
   if(!sign)return
   const old=sign.getText()?.trim()
   if(old!==s.text&&!['На празднике','Открыто','Скоро откроем','До утра'].some(q=>old===s.text+'\n'+q))return
   const next=s.text+'\n'+status
   if(old!==next)sign.setText(next)
   if(s.previous==='Скоро откроем'&&status==='Открыто'){
     for(const p of near){msg(p,s.hello);if(get(p,'fx',true))play(p,'random.orb',.42)}
     for(let k=0;k<6;k++)particles(d,{x:s.x+.5-.24*s.x,y:65.8,z:s.z+Math.sin(k*2)},'moroz:gold')
   }
   s.previous=status
 })
}
let started=-1,departures=[]
const shopkeepers=new Set([4,10,11,15,17,21,22,24])
const service=new Map(),respond=new Map()
function itinerary(m,elapsed){
 // A manually triggered celebration can begin while somebody is walking home.
 if(elapsed<0){started=-1;return}
 if(started===serial())return
 started=serial()
 departures=routes.map((r,i)=>{
   if(i<2)return r.party
   const point=whereNow(i),road=r.evening
   let near=0,best=1e9
   for(let j=0;j<road.length;j++){
     const d=Math.hypot(road[j][0]+.5-point.x,road[j][1]+.5-point.z)
     if(d<best){best=d;near=j}
   }
   return near<=length(road)/2 ? road.slice(1,near+1).reverse().concat(r.workParty) : road.slice(near,-1).concat(r.party)
 })
}
function planned(r,i,m,t,returning,players){
 const end=last(r.party),face=heading(-end[0],-end[1])
 if(t>=0){
    if(t<1200){
      if(i<2){
        const [progress,pause]=partTime(i,t)
        const place=follow(r.party,progress)
        if(pause)place.action='salute'
        if(progress>=1)place.yaw=face
        return place
      }
      const path=departures[i]||r.party
      const dur=Math.max(40,Math.min(1080,length(path)*9))
      const start=Math.max(0,1080-dur-(i*59)%180)
      if(t<start)return stop(path[0],'resting',face)
      if(t<start+dur)return follow(path,(t-start)/dur)
      return stop(end,'salute',face)
    }
    if(t<1680){
      const n=Math.floor((t-1200)/40)
      const target=n*2
      const yaw=heading(11*Math.cos(target)-end[0],11*Math.sin(target)-end[1])
      return stop(end,((i+n)%4===0)?'salute':'look_up',yaw)
    }
    const pair=pairFor(i)
    if(pair&&t>=pair.start-15&&t<pair.start+80){
       const [x,z]=last(routes[pair.a===i?pair.b:pair.a].party)
       return stop(end,'exchange',heading(x-end[0],z-end[1]))
    }
    return stop(end,((i+Math.floor(t/64))%3===0)?'salute':'dance',face)
 }
 if(returning&&m<100){
    const delay=2+(i*7)%13,duration=Math.max(3,length(r.party)/2.4)
    if(m<delay)return stop(end,'salute',face)
    if(m<delay+duration)return follow(r.party,(m-delay)/duration,true)
 }
 const state=eveningStatus(i,m)
 if(state==='work'){service.delete(i);return null}
 const duration=Math.max(3,length(r.evening)/1.67)
 if(state==='closing')return follow(r.evening,(m-evening(i))/duration)
 if(state==='opening')return follow(r.evening,(m-morning(i))/duration,true)
 // Hosts take a break but walk back to their own counter when guests arrive.
 // The same tagged citizen handles the order. The parade always takes priority.
 if(shopkeepers.has(i)){
    const n=length(r.evening),[x,z]=r.evening[0]
    const prev=service.get(i)??n
    const near=players.some(p=>Math.hypot(p.location.x-x-.5,p.location.z-z-.5)<(prev===0?17:14))
    const d=Math.max(0,Math.min(n,prev+(near?-.28:.28)))
    service.set(i,d)
    if(!d)return null
    if(d<n)return d<prev?follow(r.evening,1-d/n,true):follow(r.evening,d/n)
 }
 const [x,z]=last(r.evening)
 return stop([x,z],'resting',i<2?180:heading(-x,-z))
}
// Pair neighbours around the tree. The packages move along a short arc, away from the trunk.
const at=i=>last(routes[i].party)
const pairs=[]
function pairFor(i){return pairs.find(row=>row.a===i||row.b===i)}
function pairUp(){
 const sorted=routes.map((_,i)=>i).filter(i=>i!==0).sort((i,j)=>Math.atan2(at(i)[0],at(i)[1])-Math.atan2(at(j)[0],at(j)[1]))
 for(let n=0;n<12;n++)pairs.push({a:sorted[2*n],b:sorted[2*n+1],start:1710+n*40,e:null})
}
const valid=e=>!!e&&guard(()=>typeof e.isValid==='function'?e.isValid():e.isValid)
function parcels(dim,guests,t){
 for(const row of pairs)guard(()=>{
   const {a,b,start}=row,dt=t-start
   if(dt<0||dt>66||!guests.length){
      if(valid(row.e))row.e.remove()
      row.e=null;return
   }
   const from=whereNow(a),to=whereNow(b)
   const u=dt/66,k=u*u*(3-2*u)
   const pos={x:from.x+(to.x-from.x)*k,y:from.y+.83+4.6*u*(1-u),z:from.z+(to.z-from.z)*k}
   if(!guests.some(p=>Math.hypot(p.location.x-pos.x,p.location.z-pos.z)<42))return
   if(!valid(row.e))row.e=dim.spawnEntity(a%2?'moroz:parade_red':'moroz:parade_berry',pos)
   row.e.teleport(pos,{rotation:{x:0,y:360*k-180}})
   if(dt%8<2)particles(dim,pos,'moroz:gold')
 })
}
function decorate(party,d,near,t){
 if(!near.length)return
 if(t<1200){
    if(t%6<2)for(let i=0;i<2;i++){
      const l=party[i]
      particles(d,{x:l.x+Math.sin(t/9+i)*.45,y:l.y+.4+Math.sin(t/11)*.24,z:l.z},i?'moroz:ice':'moroz:gold')
    }
    if(t%120<2)for(const p of near)if(get(p,'fx',true))play(p,'moroz.fx.bells',.18,1.08)
 }else{
    // Each stroke sends a spiral up the boughs. The last one reaches the star.
    const f=(t-1200)%480
    if(f<40&&t<1680){
       const n=Math.floor((t-1200)/40),u=f/40
       const height=n===11?24*u:19*u
       const radius=Math.max(2,7.9-height*.27)
       for(let j=0;j<4;j++){
          const a=j*Math.PI/2+u*5+n
          particles(d,{x:.5+Math.cos(a)*radius,y:65.5+height,z:.5+Math.sin(a)*radius},n===11?'moroz:gold':['moroz:gold','moroz:ice','moroz:ruby'][(n+j)%3])
       }
    }
    if(t%12<2)for(let i=Math.floor(t/12)%4;i<party.length;i+=4){
      const l=party[i]
      particles(d,{x:l.x,y:l.y+2.05,z:l.z},['moroz:gold','moroz:ruby','moroz:ice'][i%3])
    }
    if(t>=1680&&t%54<2){
      const pos=party[Math.floor(t/54)%party.length]
      particles(d,{x:pos.x,y:pos.y+2,z:pos.z},'moroz:lantern')
    }
 }
}
let warned=false,nextSweep=0,clockPhase='',since=0
function warn(e){if(!warned){console.warn('Posad streets '+e);warned=true}}
function pulse(){
 const players=visitors(),time=tick(),t=festivalTime(),stage=phase(t),m=minuteOfDay()
 if(stage!==clockPhase){clockPhase=stage;since=time}
 if(time%4<2)try{atmosphere(players,m,stage,time-since)}catch(e){warn(e)}
 const d=world.getDimension('overworld')
 if(!players.length||!actorsLive()){
    choreograph([],players);parcels(d,[],-1)
    return
 }
 if(time%20<2)stallStatus(d,players,m,t)
 itinerary(m,t)
 if(!pairs.length)pairUp()
 const returning=m<100&&get(world,'afterParty',false)
 if(t>=0)service.clear()
 const roster=routes.map((r,i)=>planned(r,i,m,t,returning,players))
 if(t>=1200)for(const [i,until] of respond)if(until>time)roster[i].action='salute'
 choreograph(roster,players)
 const near=players.filter(p=>Math.hypot(p.location.x,p.location.z)<48)
 if(t>=0)decorate(roster,d,near,t)
 parcels(d,near,t)
 if(time>=nextSweep){
   nextSweep=time+100
   guard(()=>{
    for(const e of d.getEntities({families:['moroz_parade_parcel']})){
     if((e.typeId==='moroz:parade_red'||e.typeId==='moroz:parade_berry')&&!pairs.some(r=>r.e?.id===e.id))e.remove()
    }
   })
 }
}
system.runInterval(()=>{try{pulse()}catch(e){warn(e)}},2)

export function meetResident(p,e,ordinary){
 if(!town(p)||!actorsLive()||festivalTime()<1200)return false
 const i=citizenNumber(e)
 if(i<0)return false
 const year=serial(),name=castNames()[i]
 const here=()=>town(p)&&year===serial()&&festivalTime()>=1200&&valid(e)&&Math.hypot(e.location.x-p.location.x,e.location.z-p.location.z)<8
 const rows=[]
 if(get(p,'partyGift')!==year)rows.push(['Принять подарок',()=>{
    if(!here()||get(p,'partyGift')===year)return
    if(give(p,prizes[i])){
      put(p,'partyGift',year)
      msg(p,'§6'+name+' §r· С праздником, '+p.name+'!')
      play(p,'random.levelup',.45,1.4)
      particles(p.dimension,e.location,'moroz:gold')
    }
 }])
 rows.push(['Поздравить в ответ',()=>{
   if(!here())return
   respond.set(i,tick()+52)
   msg(p,'§a'+p.name+' §r· С Новым годом! §6'+name+' §rмашет тебе в ответ.')
   particles(p.dimension,{...e.location,y:e.location.y+2.1},'moroz:gold')
   play(p,'random.orb',.5)
 }],['Обычные дела',ordinary])
 menu(p,name,wishes[i]+'\n\n'+(get(p,'partyGift')===year?'Гостинец уже у тебя.':'Можно принять один гостинец за праздник. Выбирай, у кого!'),rows)
 return true
}
function names(p){
 const m=minuteOfDay(),t=festivalTime()
 const rows=castNames().map((name,i)=>{
   const r=routes[i],s=whereNow(i),status=eveningStatus(i,m)
   const hint=!actorsLive()?'позирует':t>=0?'празднует':m<85&&get(world,'afterParty',false)?'после праздника':status==='work'||service.get(i)===0?'на работе':status==='opening'?'на работу':status==='closing'?'на отдых':r.label
   return [name+'\n§8'+Math.floor(s.x)+' · '+Math.floor(s.z),()=>{
      const at=whereNow(i)
      menu(p,name,hint+'\nX '+Math.floor(at.x)+' · Z '+Math.floor(at.z)+'\nПосле закрытия лавок можно пользоваться станками и столами.',[['Обновить список',()=>names(p)]])
   }]
 })
 menu(p,'Где сейчас жители','Координаты X и Z в момент открытия списка. Высота улиц — 64.',rows)
}
export function dayBook(p,events,guide){
 if(!town(p))return
 const t=festivalTime(),m=minuteOfDay()
 const state=t>=1680?'Обмен подарками у ёлки':t>=1200?'Куранты и салют':t>=0?'Шествие к ёлке':m<360?'Ночь':m<480?'Лавки открываются':m<1020?'Рабочий день':'Вечер'
 const body='§6'+townTime()+'  ·  '+state+'§r\n\n06:00  Жители идут на работу\n17:00  Фонарщик зажигает огни\n18:00  Первые лавки закрываются\n23:00  Шествие от резиденции\n00:00  Куранты, салют и подарки\n\n'+
   (!actorsLive()?'Включён режим фото. Организатор может вернуть жителей к прогулкам.':!get(world,'auto',true)||get(world,'skipTonight',false)?'Автоматический праздник на эту ночь выключен. Запуск в афише.':'Час посада проходит за минуту игры. На время салюта и танцев часы замирают.')+
   '\nВечером станки, печи и почта по-прежнему работают.'
 const rows=[['Где сейчас жители',()=>names(p)],['К главной ёлке',()=>travel(p,0,-12)],['К резиденции',()=>travel(p,0,24)],['К торговым рядам',()=>travel(p,0,-30)],['Открыть афишу',()=>events(p)],['← В путеводитель',()=>guide(p)]]
 if(t>=0&&t<1200)rows.unshift(['Догнать шествие',()=>{const z=whereNow(0).z;if(z>16)travel(p,0,24);else if(z>1)travel(p,5,9);else travel(p,0,-12)}])
 menu(p,'Жизнь посада',body,rows)
}
