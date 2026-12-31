import {soloButton,playing,soloTouch,soloProjectile} from './solo.js'
import {letterMidnight} from './letter.js'
import {minuteOfDay,isTownNight,towerStep,townTime,festivalTime,windClock,releaseClock,newYearStrike} from './clock53.js'
import {world,system} from '@minecraft/server'
import {guard,menu,stamp,credit,info,play,particles,later,dist,loc,day,tick,visitors,town,get,put,host,give,msg,travel} from './common.js'
import {ride} from './transport.js'
import {score,fx} from './music.js'
const shows={
 clock:['Бой курантов',116,'Дед Мороз со Снегурочкой идут от резиденции к ёлке. В полночь встречаемся у ёлки. После салюта заговори с жителем!'],
 storm:['Метель',95,'Ищи сияющие снежинки вокруг ёлки. Пройди сквозь них, чтобы собрать.'],
 chase:['Похищенные подарки',100,'Догони воришку на круговой дорожке у главной ёлки. Трижды нажми на него, чтобы вернуть посылки.'],
 fight:['Снежная битва',110,'Вступи через афишу. Бросай снежки в соперников на арене. Можно играть одному против мишеней.'],
 race:['Гонки на санках',160,'На старте сядь в сани. Езжай на восток, проезжай светящиеся ворота по порядку и вернись на старт.'],
 spruce:['Нарядите ёлку',140,'Подбирайте игрушки у сияющих точек вокруг ёлки. Отнесите их к подставке на 0 64 -8. Нужно шесть.'],
 aurora:['Северное сияние',90,'С 19:00 до 05:00 посмотри на север над площадью или в телескоп у обсерватории.'],
 lamps:['Фестиваль фонариков',100,'Запускай бумажные фонарики через путеводитель или на подставке 2 64 -14.'],
 santa:['Тайный Дед Мороз',95,'Выбери подарок в меню до конца события. Посылки получат случайные участники. Если ты один, обмен пройдёт с Дедом Морозом.'],
 boss:['Снежный голем',130,'На арене бросай снежки в голема или нажимай на него с близкого расстояния. Уклоняйся от морозных волн.']
}
const keys=Object.keys(shows),course=[[101,35],[101,63],[101,91],[75,91],[75,63],[75,35]]
let show,rest=4800
const ordinary=keys.filter(k=>k!=='clock')
function nextSlot(at){
 const slot=get(world,'program',0)%ordinary.length
 // Postpone a daytime aurora instead of losing it for an entire rotation.
 if(isTownNight(at)&&get(world,'auroraPending',false)&&ordinary[slot]!=='aurora'){
   return {id:'aurora',next:slot}
 }
 const index=ordinary[slot]==='aurora'&&!isTownNight(at)?(slot+1)%ordinary.length:slot
 return {id:ordinary[index],next:(index+1)%ordinary.length,postpone:index!==slot}
}
const beforeParade=()=>get(world,'skipTonight',false)?2820-minuteOfDay():Math.max(0,1380-minuteOfDay())
function scheduleText(){
 if(!get(world,'auto',true))return 'Ручной запуск у организатора'
 const next=nextSlot((minuteOfDay()+rest/20)%1440).id,left=beforeParade()
 if(left<=Math.ceil(rest/20)+shows[next][1]+2)return 'Шествие от резиденции в 23:00 · через '+Math.ceil(left)+' с'
 return 'Следом · '+shows[next][0]+' через '+Math.ceil(rest/20)+' с'
}
const name=()=>shows[show?.id]?.[0]
export function eventName(){return name()||'Перерыв'}
const left=()=>Math.ceil((show.until-tick())/20)
const nearArena=p=>dist(p,83,-39)<14.7
const arena=()=>['boss','fight'].includes(show?.id)
const d=()=>world.getDimension('overworld')
const announce=s=>visitors().forEach(p=>guard(()=>msg(p,s)))
const spark=(x,y,z,id='minecraft:endrod')=>particles(d(),{x,y,z},id)
function ring(x,y,z,r,n,fx){
 for(let j=0;j<n;j++){const a=2*Math.PI*j/n;spark(x+.5+r*Math.cos(a),y,z+.5+r*Math.sin(a),fx)}
}
function rocket(x,z){
 const y=84+Math.random()*12
 for(let t=0;t<9;t++)later(()=>spark(x,66+(y-66)*t/9,z,'moroz:gold'),t*2+1)
 for(let j=1;j<=4;j++)later(()=>{
  for(let k=0;k<20;k++){
   const a=k*2.4,s=1-2*k/20,r=j*Math.sqrt(1-s*s)
   spark(x+r*Math.cos(a),y+s*j,z+r*Math.sin(a),['moroz:ruby','moroz:ice','moroz:gold'][k%3])
  }
  if(j===1)guard(()=>d().playSound('firework.blast',{x,y:y-10,z},{volume:2}))
 },17+j*2)
}
export function fireworks(p){
 const {x,z}=p.location
 rocket(x+4,z-5)
}
function prize(p,n,reason){
 if(show.paid.has(p.id))return
 show.paid.add(p.id);stamp(p,'snow');credit(p,n,reason)
 put(p,'event_'+show.id,true)
}
function entry(p){
 if(!show.users.has(p.id))show.users.set(p.id,{name:p.name,pts:0,checkpoint:0,next:0})
 return show.users.get(p.id)
}
function flakes(){
 const points=[]
 for(let i=0;i<10;i++){
  const a=i*.6283+.09,r=i%2?9:12
  points.push([Math.round(r*Math.cos(a)),Math.round(r*Math.sin(a))])
 }
 return points
}
function begin(id,offset=0){
 if(show||!shows[id])return
 if(id==='aurora'&&!isTownNight()){
   announce('Северное сияние видно только ночью, с 19:00 до 05:00 по часам посада.')
   return
 }
 if(id!=='clock'&&get(world,'auto',true)&&beforeParade()<=shows[id][1]+2){
   announce('Скоро шествие. Дождись праздника или отключи расписание на пульте, чтобы начать другой раунд.')
   return
 }
 if(id==='clock')windClock(offset)
 const start=tick()-offset
 const duration=id==='aurora'&&minuteOfDay()<300?Math.min(shows[id][1],300-minuteOfDay()):shows[id][1]
 show={id,until:start+Math.ceil(duration*20),start,paid:new Set(),users:new Map(),points:flakes(),total:0,hp:12+Math.min(24,visitors().length*3),mob:null,stage:0}
 score(({clock:'midnight',aurora:'night',storm:'night',boss:'midnight',santa:'palace',race:'market'})[id]||'posad')
 announce('§6'+name()+' §f· '+shows[id][2]+' §bОткрой путеводитель → Афиша.')
}
function deliver(p){
 const parcel=get(p,'secret','')
 if(parcel && give(p,parcel)){
  put(p,'secret','');msg(p,'§dТайный Дед Мороз оставил тебе подарок!')
 }
}
function exchange(players,s){
 const group=players.filter(p=>s.users.get(p.id)?.gift&&!get(p,'secret',''))
 for(let i=group.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[group[i],group[j]]=[group[j],group[i]]}
 group.forEach((p,i)=>{
  const other=group[(i+1)%group.length]
  put(p,'secret',group.length===1?'gift_gold':s.users.get(other.id).gift)
  deliver(p);prize(p,9,'Тайный обмен')
 })
}
function finish(cancel=false){
 const s=show
 if(!s)return
 if(s.id==='clock')releaseClock(cancel)
 if(!cancel){
 const players=visitors()
 if(s.id==='santa')exchange(players,s)
 if(s.id==='fight'){
  const totals=[0,0]
  for(const u of s.users.values())if(u.team!=null)totals[u.team]+=u.pts
  announce('§bЛёд '+totals[0]+' §f· §cОгонь '+totals[1])
  for(const p of players){const a=s.users.get(p.id);if(a?.team!=null && a.pts)prize(p,totals[a.team]>=totals[1-a.team]?22:10,'Битва')}
 }
 if(s.id==='fight'||s.id==='race'){
  const rows=Array.from(s.users.values()).filter(u=>s.id==='race'?u.time:u.pts).sort((a,b)=>s.id==='race'?a.time-b.time:b.pts-a.pts)
  if(rows.length)announce('§6Лучшие · '+rows.slice(0,5).map(u=>u.name+' '+(u.time?u.time.toFixed(2)+' с':u.pts)).join(' / '))
 }
 }
 guard(()=>s.mob?.remove())
 announce('§e'+name()+(cancel?' · остановлено организатором':' · завершено'))
 show=undefined;rest=4800;score('')
}
function balls(p){
 const u=entry(p)
 if((u.ammo||0)>tick())return
 const bag=p.getComponent('minecraft:inventory')?.container
 if(!bag)return
 for(let i=0;i<bag.size;i++)if(bag.getItem(i)?.typeId==='minecraft:snowball')return
 u.ammo=tick()+(give(p,'minecraft:snowball',16)?40:140)
}
function join(p){
 if(!show||!town(p))return
 if(playing(p)&&show.id!=='clock'){msg(p,'Сначала заверши личный раунд в книге.');return}
 const id=show.id,u=entry(p)
 if(id==='race'){
  if(u.time){msg(p,'Финиш уже засчитан. Результат '+u.time.toFixed(2)+' с.');return}
  if(dist(p,75,35)>5&&!travel(p,75,35))return
  later(()=>{
   if(show?.id!=='race'||!show.users.has(p.id)||dist(p,75,35)>7)return
   p.setRotation({x:0,y:-90})
   if(p.getComponent('minecraft:riding')?.entityRidingOn?.typeId==='moroz:sled'||ride(p,'sled')){
    u.launch=tick();u.checkpoint=0;msg(p,'§eСтарт! Сначала на восток к 101 35. Не выходи из санок.')
   }
  },10)
 }else if(arena()){
  if(id==='fight'&&u.team==null)u.team=Array.from(show.users.values()).filter(a=>a.team!=null).length%2
  if(!nearArena(p)&&!travel(p,u.team?92:74,-39))return
  balls(p)
  if(id==='fight')msg(p,u.team?'§cТы в команде Огня':'§bТы в команде Льда')
 }else if(id==='santa'){
  const token=show
  menu(p,name(),'Выбери одну бесплатную посылку для другого участника. До конца обмена оставайся в мире.',[
    ...[['gift_red','Алая звезда'],['plush_bear','Плюшевый мишка'],['toy_train','Паровозик'],['amber_tea','Янтарный чай']].map(([k,v])=>[v,()=>{if(token===show){u.gift=k;msg(p,'Подарок упакован · '+v)}}])])
 }else if(id==='lamps')launchLamp(p)
 else if(id==='aurora'){if(isTownNight()){travel(p,-86,36);prize(p,8,'Звёздный вечер')}}
 else if(dist(p,0,0)>16)travel(p,0,-12)
}
export function launchLamp(p){
 const u=show?.id==='lamps'?entry(p):undefined
 if(u&&tick()<u.next)return
 if(u){u.next=tick()+55;prize(p,9,'Фестиваль огней')}
 const {x,y,z}=p.location,dim=p.dimension
 particles(dim,{x,y:y+1.4,z:z-1},'moroz:lantern')
 play(p,'firework.launch',.45)
}
export function addOrnament(p){
 if(show?.id!=='spruce'){msg(p,'В афише есть событие «Нарядите ёлку».');return}
 const u=entry(p)
 if(!u.pts||dist(p,0,-8)>5){msg(p,'Подбери огонёк у ёлки и подойди к подставке 0 64 -8.');return}
 show.total+=u.pts;u.pts=0;u.help=true;play(p,'random.levelup')
 announce('§6Украшений на ёлке · '+Math.min(6,show.total)+'/6')
 if(show.total>=6){
  for(const q of visitors())if(show.users.get(q.id)?.help){prize(q,20,'Общая ёлка');give(q,'bauble_box')}
  rocket(7,5);finish()
 }
}
function strike(p){
 if(!show||!town(p)||!nearArena(p)||show.id!=='boss'||!show.mob)return
 const u=entry(p)
 if(tick()<u.next)return
 u.next=tick()+9;u.pts++
 const m=show.mob.location
 ring(m.x,m.y+2,m.z,1.4,8,'moroz:ice')
 if(--show.hp<=0){
  for(const q of visitors())if(show.users.get(q.id)?.pts){prize(q,25,'Победа над големом');give(q,'frozen_crown')}
  rocket(83,-39);finish()
 }
}
export function touchOpponent(p,e){
 if(playing(p)){soloTouch(p,e);return}
 if(!show||show.mob?.id!==e.id||!town(p))return
 if(show.id==='boss'){strike(p);return}
 if(show.id!=='chase'||dist(p,0,0)>18)return
 const u=entry(p)
 if(tick()<u.next)return
 u.next=tick()+35;u.pts++;play(p,'random.pop')
 announce('§6Посылки возвращены · '+(++show.total)+'/3')
 if(show.total===3){
  for(const q of visitors())if(show.users.get(q.id)?.pts){prize(q,15,'Погоня');give(q,'gift_red')}
  finish()
 }
}
world.afterEvents.entityHitEntity.subscribe(e=>{if(e.damagingEntity.typeId==='minecraft:player')guard(()=>touchOpponent(e.damagingEntity,e.hitEntity))})
world.afterEvents.projectileHitEntity.subscribe(e=>guard(()=>{
 if(e.source&&playing(e.source))return soloProjectile(e,true)
 if(!arena()||e.projectile.typeId!=='minecraft:snowball')return
 const p=e.source,t=e.getEntityHit()?.entity
 if(!p||!t||!town(p)||!nearArena(p))return
 if(show.id==='boss'&&show.mob?.id===t.id)return strike(p)
 const u=show.users.get(p.id),other=show.users.get(t.id)
 if(show.id==='fight'&&u?.team!=null&&other?.team!=null&&other.team!==u.team&&nearArena(t)){u.pts++;play(p,'random.orb')}
}))
world.afterEvents.projectileHitBlock.subscribe(e=>guard(()=>{
 if(e.source&&playing(e.source))return soloProjectile(e,false)
 if(show?.id!=='fight'||e.projectile.typeId!=='minecraft:snowball'||!e.source||!nearArena(e.source))return
 const u=show.users.get(e.source.id),hit=e.getBlockHit()?.block
 if(u?.team!=null&&hit&&Math.hypot(hit.x-83,hit.z+39)<=2.8){u.pts++;play(e.source,'random.orb')}
}))

function race(p,s){
 const u=s.users.get(p.id)
 if(!u?.launch||u.time)return
 if(p.getComponent('minecraft:riding')?.entityRidingOn?.typeId!=='moroz:sled'){
  if(tick()-u.launch>40){u.launch=0;msg(p,'Сход с дистанции. Запишись на старт снова.')}
  return
 }
 const [x,z]=course[u.checkpoint],t=(tick()-u.launch)/20
 if(tick()%10===0)ring(x,64.8,z,2,10,'moroz:gold')
 info(p,'§eВорота '+(u.checkpoint+1)+'/6 · X '+x+' Z '+z+' · '+t.toFixed(1)+' с')
 if(dist(p,x,z)>4.5)return
 if(++u.checkpoint<6){play(p,'random.orb');return}
 u.time=t;prize(p,20,'Финиш')
 if(t<get(p,'best',Infinity))put(p,'best',t)
 if(t<get(world,'raceTime',Infinity)){put(world,'raceTime',t);put(world,'raceName',p.name)}
 announce('§6Финиш · '+p.name+' · '+t.toFixed(2)+' с')
}
function actor(s,people,t){
 const chase=s.id==='chase'
 if(!people.some(p=>chase?dist(p,0,0)<24:nearArena(p)))return
 const a=t/(chase?90:52),r=chase?11:4
 const pos=loc((chase?0:83)+r*Math.cos(a),(chase?0:-39)+r*Math.sin(a),chase?64.65:64)
 if(!s.mob || !(typeof s.mob.isValid==='function'?s.mob.isValid():s.mob.isValid)){
  s.mob=d().spawnEntity(chase?'moroz:thief':'moroz:ice_boss',pos)
  s.mob.addTag('posad_event')
 }
 s.mob.teleport(pos,{rotation:{x:0,y:a*57.296}})
 s.mob.nameTag=chase?'§6Похититель · '+(3-s.total):'§bЛедяной великан · '+s.hp+' ♥'
 if(!chase&&t%100<5){
   ring(83,64.8,-39,7,32,'moroz:ice')
   for(const p of people)if(!playing(p)&&dist(p,83,-39)<7)p.addEffect('slowness',46,{amplifier:1})
 }
}
function step(){
 const people=visitors()
 const changed=guard(()=>towerStep(people,show?.id==='clock'?tick()-show.start:-1))
 if(!people.length){if(show)finish(true);return}
 if(changed&&show?.id==='clock'){
   const position=festivalTime()
   if(position<0){finish(true);return}
   show.start=tick()-position
   show.until=show.start+Number(shows.clock[1])*20
 }
 if(show?.id==='aurora'&&!isTownNight())finish()
 const m=minuteOfDay()
 const atMidnight=changed&&m===0&&!get(world,'clockGifted',false)
 if(show?.id!=='clock'&&get(world,'auto',true)&&(beforeParade()===0||atMidnight)){
   if(show)finish()
   begin('clock',atMidnight?1200:Math.round((m-1380)*20))
 }
 if(!show){
  if(!get(world,'auto',true))return
  rest=Math.max(0,rest-5)
  if(rest||people.every(playing))return
  const slot=nextSlot(m)
  if(beforeParade()>shows[slot.id][1]+2){
   begin(slot.id)
   put(world,'program',slot.next)
   if(slot.postpone||slot.id==='aurora')put(world,'auroraPending',!!slot.postpone)
  }
  return
 }
 const s=show
 const t=tick()-s.start
 if(left()<=0){finish();return}
 if(s.id==='clock'){
   if(t>=480&&!s.half){s.half=true;announce('§bДед Мороз §r· Жду вас у ёлки! В «Жизни посада» можно присоединиться к шествию.')}
   if(t<1200 && t>=1000)for(const p of people)info(p,'§6До полуночи  §e'+Math.ceil((1200-t)/20)+' §fсек.')
   if(t>=1200 && t<1680&&s.stage<=Math.floor((t-1200)/40)){
    const n=++s.stage
    newYearStrike(people,n)
    if(n===12){
      guard(()=>letterMidnight(people))
      announce('§6Снегурочка §r· Теперь заговори с кем-нибудь у ёлки. У нас для тебя подарки!')
      rocket(-16,-4);rocket(16,4)
    }
    rocket(11*Math.cos(n*2),11*Math.sin(n*2))
    const [x,z]=[[0,-74],[44,-63],[-54,-42],[59,24],[-51,51],[0,54]][(n-1)%6]
    if(people.some(p=>dist(p,x,z)<85))rocket(x,z)
    for(const p of people){
      if(n===1){msg(p,'§6С Новым годом!');if(!get(p,'savedBox',false)&&!give(p,'gift_gold'))put(p,'savedBox',true);prize(p,12,'Бой курантов')}
      if(dist(p,0,0)>32&&n%2)fireworks(p)
    }
   }
 }
 if(s.id==='boss'||s.id==='chase')guard(()=>actor(s,people,t))
 if(s.id==='fight'&&t%10<5)ring(83,64.25,-39,2,9,'moroz:gold')
 if(s.id==='spruce'&&t%15<5)for(let i=0;i<s.total;i++)ring(0,67+i*2,0,7-i*.65,9,i%2?'moroz:gold':'moroz:ruby')
 for(const p of people)guard(()=>{
   if(playing(p))return
   if(s.id==='race')race(p,s)
   if(s.id==='aurora'&&t%20<5){
     const {x,z}=p.location
     for(let i=-12;i<=12;i++)spark(x+i*2.5,85+5*Math.sin(i*.46+t*.021),z-23+Math.cos(i*.7)*4,i%4?'moroz:aurora':'moroz:violet')
     if(t>=200)prize(p,7,'Полярная ночь')
   }
   if(s.id==='lamps'&&t%90<5)particles(d(),{x:p.location.x+Math.random()*12-6,y:66,z:p.location.z-6},'moroz:lantern')
   if(s.id==='storm'){
     const {x,z}=p.location
     for(let j=0;j<7;j++)spark(x+Math.random()*14-7,71,z+Math.random()*14-7,'moroz:blizzard')
     if(t%120<5)fx(p,'wind',.4)
   }
   if((s.id==='storm'||s.id==='spruce')&&dist(p,0,0)<19){
    const u=entry(p),storm=s.id==='storm'
    for(let i=0;i<s.points.length;i++){
      const [x,z]=s.points[i]
      if((u[i]||0)>tick())continue
      spark(x+.5,65+.33*Math.sin(i+t*.1),z+.5,storm?'moroz:ice':'moroz:gold')
      if(dist(p,x,z)<1.8&&Math.abs(p.location.y-64)<3){
        u[i]=tick()+300;u.pts++;play(p,'random.orb')
        if(storm){credit(p,1,'Редкая снежинка');if(u.pts>=5)prize(p,12,'Пять снежинок')}
        else msg(p,'§6Игрушек '+u.pts+' · отнеси к подставке 0 64 -8')
      }
    }
   }
   if(arena()&&nearArena(p)&&t%20<5){
     const a=s.users.get(p.id)
     if(a&&tick()>(a.ammo||0))balls(p)
     if(s.id==='fight'&&a?.team!=null)info(p,(a.team?'§cОгонь':'§bЛёд')+' · очки '+a.pts+' · '+left()+' с')
   }
 })
}
system.runInterval(()=>{try{step()}catch(e){console.warn('Festival step '+String(e));guard(()=>finish(true));show=undefined;rest=4800;score('')}},5)
system.runInterval(()=>{
 for(const p of visitors())guard(()=>{
  if(get(p,'savedBox',false)&&(/** @type {import('@minecraft/server').EntityInventoryComponent} */ (p.getComponent('minecraft:inventory')))?.container?.emptySlotsCount&&give(p,'gift_gold'))put(p,'savedBox',false)
   if(get(p,'secret','')&&(/** @type {import('@minecraft/server').EntityInventoryComponent} */ (p.getComponent('minecraft:inventory')))?.container?.emptySlotsCount)deliver(p)
 })
 for(const e of d().getEntities({tags:['posad_event']}))if(!show?.mob||e.id!==show.mob.id)guard(()=>e.remove())
},140)
export function admin(p){
 if(!host(p)||!town(p))return
 const auto=get(world,'auto',true)
 menu(p,'Пульт организатора','Мировые события видны всем в посаде. Шествие начинается в 23:00. Другие события идут по очереди с перерывами по четыре минуты. «Бой курантов» перенесёт город к началу шествия.',[
  ['Расписание · '+(auto?'вкл':'выкл'),()=>{if(host(p)){put(world,'auto',!auto);admin(p)}}],
  ...(show?[[ 'Остановить · '+name(),()=>{if(host(p))finish(true)}]]:keys.map(k=>[shows[k][0],()=>{if(host(p)&&town(p))begin(k)}]))
 ])
}
export function events(p){
 if(!town(p)){msg(p,'Для фестивальных событий открой мир «Зимний посад».');return}
 const s=show, record=Number(get(world,'raceTime',0))
 const text=(s?name()+' · '+left()+' с\n'+shows[s.id][2]+(s.id==='fight'?' Целься в сияющую звезду на полу в центре арены 83 64 -39.':''):scheduleText())+
 (record?'\nРекорд · '+get(world,'raceName','')+' · '+record.toFixed(2)+' с':'')
 menu(p,'Афиша посада','§6Время посада · '+townTime()+'§r\n'+text,[
  ...(s?[[s.id==='lamps'?'Запустить фонарик':s.id==='santa'?'Выбрать посылку':'Участвовать',()=>{if(s===show)join(p)}]]:[]),
  soloButton(p),
  ...(host(p)?[['§6Пульт организатора',()=>admin(p)]]:[]),
  ...keys.map(k=>[(get(p,'event_'+k)?'§a✓ ':'')+shows[k][0],()=>details(p,k)])
 ])
}

export function onCourse(p){return playing(p)||!!show&&["fight","race"].includes(show.id)&&show.users.has(p.id)}

function details(p,k){
 if(!town(p))return
 const current=show
 const rows=[soloButton(p),['← К афише',()=>events(p)]]
 if(current?.id===k)rows.unshift(['Участвовать',()=>{if(current===show)join(p);else events(p)}])
 else if(!current&&host(p))rows.unshift(['Начать для всех',()=>{
   if(show||!town(p)||!host(p)||playing(p)){events(p);return}
   begin(k)
   if(show?.id===k)join(p)
 }])
 menu(p,shows[k][0],shows[k][2]+' Время события · '+shows[k][1]+' с.'+(current&&current.id!==k?' Сейчас идёт «'+name()+'».':''),rows)
}
