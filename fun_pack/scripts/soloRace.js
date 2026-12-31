import {dist,guard,info,msg,particles,play,stamp,tick,town,travel} from './common.js'
import {ride} from './transport.js'

// Same clockwise lap as the town race. The last gate is the start/finish line.
const gates=[[101,35],[101,63],[101,91],[75,91],[75,63],[75,35]]
const mounted=p=>p.getComponent('minecraft:riding')?.entityRidingOn
const atStart=p=>dist(p,75,35)

export function startRace(p,foot,s){
 if(!town(p)||mounted(p)){msg(p,'Встань с сиденья и вернись в посад, чтобы выйти на старт.');return false}
 if(!foot&&p.isSneaking){msg(p,'Отпусти приседание перед посадкой в санки.');return false}
 if(!travel(p,75,35))return false
 p.setRotation({x:0,y:-90})
 Object.assign(s,{foot,pts:0,checkpoint:0,setup:tick(),ready:false,moving:false,boarded:false,rideId:null,shine:0})
 return true
}

function prepare(p,s,now){
 if(now-s.setup>160)return s.fail(p,'Не удалось встать на старт. Отключи полёт, отпусти приседание или выбери забег пешком.')
 if(atStart(p)>4)return s.fail(p,'Ты покинул старт до сигнала. Запусти круг ещё раз.')
 if(!s.foot&&s.boarded){
   const e=mounted(p)
   if(!e)return
   if(e.typeId!=='moroz:sled'||(s.rideId&&e.id!==s.rideId))return s.fail(p,'Для заезда нужны стартовые санки.')
   s.rideId=e.id
   stamp(p,'ride')
 }else{
   if(mounted(p))return s.fail(p,'Сначала встань с сиденья.')
   // The destination chunk and ground contact may take several ticks to settle.
   if(p.isFlying||!p.isOnGround||(!s.foot&&p.isSneaking)){
     info(p,'§eОпустись на лёд и отпусти приседание')
     return
   }
   if(!s.foot){
     if(now-s.setup<8)return
     if(!ride(p,'sled'))return s.fail(p,'Посадка не удалась. Освободи старт или выбери забег пешком.')
     s.boarded=true
     s.rideId=mounted(p)?.id
     return
   }
 }
 s.ready=true
 s.last={...p.location,t:now}
 play(p,'note.chime',.8,1.3)
}

function gatesAndTrail(p,s,x,z,d){
 const gate=s.checkpoint,alongX=gate===0||gate===3
 // Two red posts and a gold arch. Only the next gate and one leading arrow light up.
 const dot=(offset,h,id)=>particles(p.dimension,{x:x+.5+(alongX?0:offset),z:z+.5+(alongX?offset:0),y:64+h},id)
 for(const side of [-3,3])for(const h of [.3,1.1,1.9])dot(side,h,'moroz:ruby')
 for(let a=-3;a<=3;a++)dot(a,3.2-a*a*.07,'moroz:gold')
 if(d<=7)return
 const dx=(x+.5-p.location.x)/d,dz=(z+.5-p.location.z)/d
 for(const a of [-2,-1,0,1,2]){
   const ahead=5-Math.abs(a)*.6
   particles(p.dimension,{x:p.location.x+ahead*dx+a*.45*dz,y:64.32,z:p.location.z+ahead*dz-a*.45*dx},'moroz:gold')
 }
}

function bearing(p,x,z){
 const yaw=Math.atan2(p.location.x-x-.5,z+.5-p.location.z)*180/Math.PI
 const delta=((yaw-p.getRotation().y)%360+540)%360-180
 return Math.abs(delta)<27?'Прямо':Math.abs(delta)>148?'Развернись':delta>0?'Правее':'Левее'
}

export function tickRace(p,s){
 const now=tick()
 if(!s.ready)return prepare(p,s,now)
 const vehicle=mounted(p)
 if(s.foot?!!vehicle:vehicle?.id!==s.rideId)
   return s.fail(p,s.foot?'Забег проходят пешком.':'Ты сошёл с санок. Можно сразу начать новый круг.')
 const {x:px,y:py,z:pz}=p.location
 if(p.isFlying||Math.abs(py-64)>3||Math.hypot(px-s.last.x,pz-s.last.z)>2*(now-s.last.t)+2)
   return s.fail(p,'Останься на льду. Полёт и переносы прерывают заезд.')
 s.last={x:px,z:pz,t:now}
 if(!s.moving&&atStart(p)>.8){
   s.moving=true
   s.start=now
   s.until=now+140*20
 }
 const elapsed=s.moving?(now-s.start)/20:0
 const [x,z]=gates[s.checkpoint],d=dist(p,x,z)
 if(now>=s.shine){
   s.shine=now+12
   gatesAndTrail(p,s,x,z,d)
 }
 // A turn can be clipped at either edge, but the last lap marker is a line.
 const finish=s.checkpoint===gates.length-1
 const zInGate=finish?pz<=z+.8&&pz>=z-4:Math.abs(pz-z-.5)<=4.5
 if(Math.abs(px-x-.5)<=4.5&&zInGate){
   s.pts=++s.checkpoint
   if(s.pts===gates.length)return s.win(p,elapsed)
   play(p,'random.orb',.7,1+s.pts*.12)
   s.shine=0
   return
 }
 const remain=Math.ceil((s.until-now)/20),clock=remain<=20?'§cОсталось '+remain+' с':elapsed.toFixed(1)+' с'
 info(p,!s.moving?'§aСтарт! §fВперёд к золотой арке':('§6'+(s.checkpoint===5?'Финиш':'Ворота '+(s.checkpoint+1)+'/6')+
   ' §f· '+bearing(p,x,z)+' '+Math.ceil(d)+' м · '+clock))
}

export function endRace(p,s){
 // Never remove someone else's mount. transport.js reclaims the empty rental.
 if(!p||s.foot||!s.boarded)return
 guard(()=>{
   const e=mounted(p)
   if(e?.typeId==='moroz:sled'&&s.rideId===e.id)
     e.getComponent('minecraft:rideable')?.ejectRider(p)
 })
}
