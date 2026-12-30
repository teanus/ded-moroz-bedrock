import {menu,msg,get,stamp,play} from './common.js'
const toys=[['toy_train','Паровозик'],['toy_robot','Заводной робот'],['rocking_horse','Лошадка-качалка']]
const phases=['Точим липовую заготовку','Расписываем игрушку','Заводим ключиком','Укладываем в коробку']
const phase=t=>t<3?0:t<6?1:t<9?2:3
const cycle=11
const remaining=p=>Math.ceil((get(p,'cd_scene_toys')-Date.now())/1000)
export function open(zone,p,c){
 const s=c.state,delay=remaining(p)
 const status=()=>s.owner?'Марфа делает игрушку «'+toys[s.index][1]+'». Подожди ещё '+Math.ceil(cycle-c.t+s.start)+' с.':''
 const rows=toys.map(([id,name],i)=>[name,()=>{
  if(!c.inside(p))return msg(p,'Подойди к мастерице в доме игрушек.')
  if(s.owner)return msg(p,status())
  if(remaining(p)>0)return msg(p,'Дай краске высохнуть ещё '+remaining(p)+' с.')
  s.index=i;s.start=c.t;s.owner=p.id;s.last=-1
  msg(p,'§6Марфа §r» Смотри на станок. Через 11 секунд заберёшь игрушку. Освободи ячейку и оставайся в мастерской.')
  play(p,'random.click')
 },'textures/blocks/moroz_'+id])
 rows.push(['Заглянуть в лавку',()=>c.original(p)])
 menu(p,'Марфа · Чудо-станок',status()||(delay>0?'Краска сохнет. Следующий заказ через '+delay+' с.':'Три щепки, капля краски и немного новогоднего волшебства. Что тебе выточить? Заказ бесплатный, раз в минуту.'),rows)
}
export function tick(zone,c){
 const s=c.state
 if(s.start===undefined){s.start=c.t;s.index=0}
 const p=c.players.find(q=>q.id===s.owner&&c.inside(q))
 if(!p)delete s.owner
 if(c.t-s.start>=cycle-.001){
  if(p&&c.offer(p,toys[s.index][0],1,60)){
   stamp(p,'toy');play(p,'random.levelup',.55,1.35)
   msg(p,'§6Марфа §r» Твоя игрушка «'+toys[s.index][1]+'» готова. Можешь поставить её дома!')
  }
  delete s.owner
  s.index=(s.index+1)%toys.length;s.start=c.t;s.last=-1
 }
 const t=c.t-s.start,k=phase(t),x=51.5,z=40.5,y=65,a=Math.sin(t*5)
 c.prop('machine','lathe',x,y,z,180)
 // Reach the brass wheel from the side, then turn towards the customer.
 c.host('host_toys',49.52+.09*Math.sin(t*2),64,40.73+.52*Math.cos(t*.571),
   k===3?-155:-98-18*Math.cos(t*.571),k<2?'work':k===2?'idle':'wave')
 if(!k){
  c.prop('blank','spindle',x,y,z,180)
  if(Math.round(t*10)%3===0)c.fx('gold',x+.48*a,y+.5,z-.19)
 }else if(k<3){
  c.prop('product','block:'+toys[s.index][0],x,y+.21+(k===2?.3*Math.abs(a):0),z,180+Math.max(0,t-6)*120)
  if(k===1){
   c.prop('brush','tassel',x+.31*Math.sin(t*3),y+.82+.14*a,z-.32,180)
   if(Math.round(t*10)%4===0)c.fx('ice',x+.31*Math.sin(t*3),y+.82+.14*a,z-.32)
  }
 }else c.prop('box','block:gift_red',x,y+.25+.06*a,z,180)
 if(s.last===k)return
 s.last=k
 if(s.owner)c.announce('§6Марфа §f· '+phases[k])
 if(k)c.fx('gold',x,y+1,z)
 c.sound(['step.wood','random.pop','random.click','random.orb'][k],x,y,z,.37,1+.1*k)
}
