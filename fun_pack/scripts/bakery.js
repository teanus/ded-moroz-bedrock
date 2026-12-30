import {get,menu,msg} from './common.js'

const recipes = [
 ['Тульский пряник','tula_pryanik','cd_press','pryanik'],
 ['Медовик','food_medovik','cd_scene_ginger','medovik']
]
const ease=(f,a,b)=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,(f-a)/(b-a))))
const wait=(p,i)=>Math.ceil((get(p,recipes[i][2])-Date.now())/1000)

export function open(zone,p,c){
 const s=c.state
 function order(i){
  if(!c.inside(p))return msg(p,'Загляни в пекарню к Алёне.')
  if(s.job&&s.job.i!==i)return msg(p,'Алёна уже начала другую выпечку. Загляни на минутку к столу.')
  if(wait(p,i)>0)return msg(p,'Следующая порция через '+wait(p,i)+' с.')
  if(!s.job)s.job={i,guests:new Set(),start:c.t,from:s.here}
  s.job.guests.add(p.id)
  msg(p,'§6Алёна §r» Оставайся у стола. Как услышишь звонок, выпечка готова!')
 }
 const batch=s.job
 const rows=batch?[[ 'Присоединиться · '+recipes[batch.i][0],()=>order(batch.i) ]]:
   recipes.map(([title],i)=>[title+'\n§8'+(i?'С кремом и ягодами':'Можно упаковать в подарок'),()=>order(i)])
 menu(p,'Пекарня Алёны',s.job?'Алёна готовит заказ. Присоединяйся, пока не прозвенел звонок.':
  '«Я замешу тесто, а ты выбери, что испечём!»\n\nОставь свободную ячейку. Через 11 секунд получишь выпечку. Пряник можно отнести на стол под красным бантом.',rows)
}

export function tick(zone,c){
 const s=c.state,j=s.job
 const t=Math.round(10*(c.t-(j?.start??s.start??0)))
 const f=t%140
 const i=j?.i??(s.last!=null&&f>=110?s.last:Math.floor(t/140)%2)
 const x=37.5,y=65.067,z=33.5
 const across=ease(f,19,32),back=ease(f,56,69),toDoor=ease(f,77,96),serve=ease(f,96,109)
 const shift=j?.from?1-ease(f,0,11):0
 const hx=x-1+across+.94*back-1.88*toDoor+1.94*serve-2*ease(f,119,139)+(shift?(j.from.x-x+1)*shift:0)
 const hz=z+1.05+.75*(back-toDoor)+(shift?(j.from.z-z-1.05)*shift:0)
 s.here={x:hx,z:hz}
 c.host('host_ginger',hx,64,hz,f>=61&&f<85?48:180,
     f>=110&&f<119?'wave':f<19||f>=32&&f<=56||f>=66&&f<=78?'work':'idle')
 c.prop('board','bake_board',x,65,z,180)
 const roll=f>=32&&f<56
 if(f<=21){
   c.prop('spoon','bake_spoon',x-1+.17*Math.cos(f*.63),65.365,z+.17*Math.sin(f*.63),36*f)
 }else{
   c.prop('spoon','bake_spoon',x-1.12,65.36,z,65)
 }
 c.prop('pin','bake_pin',x,roll?y+.18:y+.11,z+(roll ? .23*Math.cos(f*Math.PI/5) : .35),180)
 if(f>=19&&f<39)c.prop('dough','bake_dough',x-1+across,y+.36*(1-across)+.33*Math.sin(Math.PI*across),z)
 if(f>=39&&f<56)c.prop('flat','bake_flat',x,y,z)
 if(f>=56&&f<110){
   const slide=ease(f,56,72)-ease(f,81,101)
   const px=x+serve,pz=z+2.39*slide
   const py=y+.04-.76*slide+.33*Math.sin(Math.PI*slide)+.07*serve
   c.prop('tray','bake_peel',px,py,pz,0)
   if(f<72||f>81)c.prop('food','bake_'+(f<72?'flat':recipes[i][3]),px,py+.025,pz,180)
 }
 if(f>=110)c.prop('food','bake_'+recipes[i][3],x+1,y+.059,z,180)
 if(f===1)c.sound('random.splash',x-1,y,z,.17,1.1)
 if(roll&&f%5===0)c.sound('step.wood',x,y,z,.22,1.18)
 if(f>=68&&f<=91&&f%4===0){
   c.fx('steam',37.75,65,36.62)
   c.fx('gold',x,64.49,35.9)
 }
 if(f===72)c.sound('random.fizz',x,y,36,.25,1.1)
 if(f===110){c.fx('gold',38.5,65.56,z);c.sound('note.chime',x,y,z,.6,1.44)}
 if(!j)return
 if(f===1||f===32||f===66||f===89)c.announce('§6Алёна §f· '+(f<32?'Замешиваю тесто':f<66?'Раскатываю скалкой':f<89?'Пора в печь!':'Пахнет мёдом!'))
 if(t<110)return
 s.last=i;s.start=j.start;delete s.job
 for(const p of c.players){
  if(j.guests.has(p.id)&&c.inside(p)&&c.offer(p,recipes[i][1],1,60))
   msg(p,'§6Алёна §r» '+(i?'Держи медовик! Хорошо идёт с чаем.':'Твой пряник готов! Отнеси его к упаковочному столу или съешь.'))
 }
}
