// Personal games run on their own clock. No world event is started or stopped here.
import {system,world} from '@minecraft/server'
import {tick,loc,town,get,put,guard,msg,info,play,particles,dist,menu,give,credit,travel,stamp} from './common.js'
import {arcadeRows} from './arcade.js'
import {startRace,tickRace,endRace} from './soloRace.js'

const rounds=new Map()
const games={
 lights:['Лови снежинки',75,'Собери восемь голубых снежинок по кругу у ёлки. Иди по стрелке сквозь каждую искру.'],
 aim:['Снежный тир',75,'Возьми снежки и попади в шесть золотых кругов на полу. Стреляй с линии старта. После попадания цель смещается.'],
 chase:['Лови воришку',80,'Верни три посылки. Догоняй воришку у ёлки и нажимай на него. После каждого касания он ускользает.'],
 boss:['Ледяной великан',90,'Попади в великана восемь раз снежком или подойди и коснись его. Когда пойдёт морозная волна, отбеги от центра.'],
 sled:['Гонка на санках',140,'Встань на землю и отпусти приседание. После посадки двигайся вперёд. На углах поворачивай направо. Присесть — выход.'],
 foot:['Забег по льду',140,'Пробеги через шесть ворот по порядку без транспорта. На углах поворачивай направо. Следуй подсказкам на экране.']
}
const pickups=[[0,-12],[5,-8],[8,-6],[10,0],[9,6],[6,9],[0,10],[-6,7],[-12,0],[-9,-6],[-4,-8]]
const targetZ=[-39,-44,-34,-42,-36,-39]
const arena=s=>s.id==='aim'||s.id==='boss'
const race=s=>s.id==='sled'||s.id==='foot'
const seconds=s=>Math.max(0,Math.ceil((s.until-tick())/20))
const time=s=>Math.max(.05,(tick()-s.start)/20)
const record=(p,id)=>get(p,'soloBest_'+id,0)
const label=n=>n.toFixed(2)+' с'
const remaining=s=>s.id==='lights'||s.id==='boss'?8:s.id==='chase'?3:6
const scoreLine=s=>s.pts+'/'+remaining(s)+'  §f· '+seconds(s)+' с'
export function playing(p){return rounds.has(p.id)}
export function soloButton(p){
 const s=rounds.get(p.id)
 return [s?games[s.id][0]+'\n§8'+scoreLine(s):'Играть одному\n§8Девять мини-игр',()=>solo(p),'textures/blocks/moroz_prize_cup']
}
export function solo(p){
 if(!town(p))return
 const s=rounds.get(p.id)
 if(s){
   menu(p,games[s.id][0],games[s.id][2]+'\n§b'+scoreLine(s),[
     ['Продолжить',()=>{}],
     ['Начать заново',()=>{if(close(p.id,s,p))begin(p,s.id)}],
     ['Выбрать другую игру',()=>{if(close(p.id,s,p))solo(p)}],
     ['Закончить раунд',()=>{if(close(p.id,s,p))msg(p,'Раунд остановлен.')}]
   ])
   return
 }
 const last=get(p,'soloLast','')
 const rows=Object.keys(games).map(id=>{
    const [title,duration]=games[id],best=record(p,id)
    return [title+'\n§8'+duration+' с'+(best?' · рекорд '+label(best):''),()=>begin(p,id)]
 })
 if(games[last])rows.unshift(['Ещё раз · '+games[last][0],()=>begin(p,last)])
 menu(p,'Играть одному','§6Выбери игру для старта.§r Шесть игр на карте перенесут тебя к старту. Последние три проходят в книге. Для остановки открой книгу, с санок сойди кнопкой «Присесть».',[...rows,...arcadeRows(p,()=>solo(p))])
}
function close(id,s,p){
 if(!s||rounds.get(id)!==s)return false
 rounds.delete(id)
 if(race(s))guard(()=>endRace(p,s))
 if(s.mob)guard(()=>s.mob.remove())
 return true
}
function done(p,s,n,reason){
 if(!close(p.id,s,p)||!town(p))return
 put(p,'soloLast',s.id)
 if(!n){msg(p,reason+' В книге можно сразу сыграть ещё раз.');return}
 const best=record(p,s.id),improved=!best||n<best
 if(improved)put(p,'soloBest_'+s.id,n)
 play(p,'random.levelup')
 const title='§6'+games[s.id][0]+' §r· '+label(n)+(improved?' §a★ Личный рекорд':' · рекорд '+label(best))
 info(p,title);msg(p,title+'§r. Повторный старт в книге.')
 stamp(p,'snow')
 const key='soloPay_'+s.id,now=Date.now()
 if(now>=get(p,key,0)){
   put(p,key,now+60000)
   credit(p,6,'Личная победа')
 }else msg(p,'Рекорд засчитан. Получать снежинки за эту игру можно раз в минуту.')
}
function loadBalls(p,s){
 if(s.reload>tick())return
 const bag=p.getComponent('minecraft:inventory')?.container
 if(!bag)return false
 for(let i=0;i<bag.size;i++)if(bag.getItem(i)?.typeId==='minecraft:snowball')return true
 if(!bag.emptySlotsCount)return false
 s.reload=tick()+40
 return give(p,'minecraft:snowball',16)
}
function begin(p,id){
 if(!town(p)||playing(p))return
 if(p.getComponent('minecraft:riding'))return msg(p,'Сначала слезь с транспорта или встань с сиденья.')
 const [name,limit,rules]=games[id]
 const s={id,start:tick(),until:tick()+Number(limit)*20,pts:0,next:0,reload:0,offset:Math.random()<.5?1:-1,
   win:(who,n)=>done(who,s,n,''),fail:(who,reason)=>done(who,s,0,reason)}
 rounds.set(p.id,s)
 try{
   if(race(s)){
     if(!startRace(p,id==='foot',s)){close(p.id,s,p);return}
   }else{
     if(arena(s)&&loadBalls(p,s)===false&&id==='aim')return s.fail(p,'Для снежков нужна свободная ячейка.')
     if(!(arena(s)?travel(p,74,-39):travel(p,0,-12)))return close(p.id,s,p)
     p.setRotation(arena(s)?{x:8,y:-90}:{x:0,y:id==='lights'?s.offset*-52:-45})
   }
   msg(p,'§6'+name+' §r· '+rules+' Книга — повтор или выход.')
 }catch(e){s.fail(p,'Не удалось выйти на старт. Встань на землю и попробуй снова.')}
}
function point(p,x,z,y,id,r){
 for(let i=0;i<10;i++){
   const a=i*Math.PI/5
   particles(p.dimension,{x:x+.5+r*Math.cos(a),y,z:z+.5+r*Math.sin(a)},id)
 }
 particles(p.dimension,loc(x,z,y+.18),'minecraft:endrod')
}
function direction(p,x,z){
 const a=Math.atan2(p.location.x-x-.5,z+.5-p.location.z)*180/Math.PI-p.getRotation().y
 return ['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(a/45)+16)%8]+' '+Math.round(dist(p,x,z))+' м'
}
function hit(p,s){
 if(tick()<s.next||tick()>=s.until||!town(p)||rounds.get(p.id)!==s)return
 s.next=tick()+(s.id==='chase'?25:6)
 play(p,'random.orb',.65,1+.1*s.pts)
 if(++s.pts===remaining(s))s.win(p,time(s))
 else info(p,'§aЕсть! §f'+scoreLine(s))
}
function target(p,s){
 const z=targetZ[s.pts]
 point(p,83,z,64.14,'moroz:gold',1.9)
 info(p,(dist(p,74,-39)>3?'§cВернись на старт '+direction(p,74,-39):'§eКруг · X 83 Z '+z+' '+direction(p,83,z))+' §f· '+scoreLine(s))
}
function gather(p,s){
 const [x,z]=pickups[(pickups.length+s.offset*(1+s.pts))%pickups.length]
 point(p,x,z,64.9,'moroz:ice',.7)
 info(p,'§bСнежинки '+scoreLine(s)+' · §e'+direction(p,x,z))
 if(dist(p,x,z)<1.85&&Math.abs(p.location.y-64)<2.5)hit(p,s)
}
function opponent(p,s){
 const chase=s.id==='chase',t=tick()-s.start,a=t/(chase?87:59)+(chase?s.pts*.96:0),r=chase?10.7:4
 const x=(chase?0:83)+r*Math.cos(a),z=(chase?0:-39)+r*Math.sin(a)
 const where=loc(x,z,chase?64.55:64)
 if(!s.mob||!(typeof s.mob.isValid==='function'?s.mob.isValid():s.mob.isValid)){
   s.mob=p.dimension.spawnEntity(chase?'moroz:thief':'moroz:ice_boss',where)
   s.mob.addTag('posad_practice')
 }
 s.mob.teleport(where,{rotation:{x:0,y:a*57.296}})
 s.mob.nameTag='§e'+p.name+' §f· '+(chase?'Посылки ':'Великан ')+(remaining(s)-s.pts)
 const warning=!chase&&t%120>92
 if(warning)point(p,83,-39,64.4,'moroz:ice',6)
 if(!chase&&t>=120&&t%120<4&&dist(p,83,-39)<6)guard(()=>p.addEffect('slowness',35,{amplifier:1}))
 info(p,(warning?'§bОтбеги от центра!':(chase?'§eКоснись воришки ':'§bЦелься в великана ')+direction(p,x,z))+' §f· '+scoreLine(s))
}
export function soloTouch(p,e){
 const s=rounds.get(p.id)
 if(!s?.mob||s.mob.id!==e.id)return false
 if(dist(p,e.location.x-.5,e.location.z-.5)<=6)hit(p,s)
 return true
}
// One dispatcher per hit. A winning throw must not also score in the public match.
export function soloProjectile(e,entity){
 const p=e.source,s=rounds.get(p.id)
 if(!s||e.projectile.typeId!=='minecraft:snowball')return
 if(entity){
   if(s.id==='boss'&&s.mob&&e.getEntityHit()?.entity?.id===s.mob.id&&dist(p,83,-39)<16)hit(p,s)
   return
 }
 if(s.id!=='aim'||dist(p,74,-39)>3)return
 const b=e.getBlockHit()?.block
 if(!b||b.y!==63)return
 const d=Math.hypot(b.x-83,b.z-targetZ[s.pts])
 if(d<=2)hit(p,s)
 else play(p,'random.click',.4,.75)
}
world.afterEvents.playerLeave.subscribe(({playerId})=>close(playerId,rounds.get(playerId),undefined))
system.runInterval(()=>{
 for(const [id,s] of rounds){
   const p=world.getAllPlayers().find(v=>v.id===id)
   if(!p||!town(p)){close(id,s,p);continue}
   try{
     if(tick()>=s.until){s.fail(p,'Время вышло. Успел '+s.pts+' из '+remaining(s)+'.');continue}
     if(race(s)){tickRace(p,s);continue}
     if((arena(s)?dist(p,83,-39)>19:dist(p,0,0)>22)||Math.abs(p.location.y-64)>9){s.fail(p,'Ты покинул площадку.');continue}
     if(arena(s)&&tick()%20===0&&loadBalls(p,s)===false&&tick()%140===0)msg(p,'Освободи ячейку для снежков.')
     if(s.id==='aim')target(p,s)
     else if(s.id==='lights')gather(p,s)
     else opponent(p,s)
   }catch(e){
     console.warn('Posad solo '+s.id+' '+String(e))
     s.fail(p,'Площадка недоступна.')
   }
 }
},4)
// Remove only our own unloaded practice actors when their chunks return.
system.runInterval(()=>{
 const alive=new Set(Array.from(rounds.values(),s=>s.mob?.id))
 for(const actor of world.getDimension('overworld').getEntities({tags:['posad_practice']}))if(!alive.has(actor.id))guard(()=>actor.remove())
},160)
