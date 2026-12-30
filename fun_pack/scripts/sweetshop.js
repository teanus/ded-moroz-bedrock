import {get,msg,menu} from './common.js'

const products=[
 ['Баранка с маком','food_baranka','poppy'],
 ['Горячий шоколад','food_cocoa','chocolate']
]
const ease=(f,a,b)=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,(f-a)/(b-a))))
export function open(zone,p,c){
 const s=c.state,order=s.order
 const choose=i=>{
  if(!c.inside(p))return msg(p,'Вернись в пряничную лавку.')
  const wait=Math.ceil((get(p,'cd_scene_sweets')-Date.now())/1000)
  if(wait>0)return msg(p,'Плюш угостит тебя снова через '+wait+' с.')
  if(s.order&&s.order.i!==i)return msg(p,'Зайка занят другим заказом. Выбери «Присоединиться».')
  if(!s.order)s.order={i,start:c.t,guests:new Set(),from:s.shift??0}
  s.order.guests.add(p.id)
  msg(p,'§6Плюш §r» Жди у самовара, я уже бегу!')
 }
 const rows=order?[['Присоединиться · '+products[order.i][0],()=>choose(order.i)]]:
   products.map(([title],i)=>[title,()=>choose(i)])
 return menu(p,'Зайка Плюш · Пряничная лавка',
  '«Хочешь к чаю баранку с маком? А может, горячего шоколада?»\n\nПлюш принесёт угощение на подносе через 8 секунд. Останься в лавке и освободи ячейку.',rows)
}

export function tick(zone,c){
 const s=c.state,o=s.order,n=Math.round((c.t-(o?.start??s.start??0))*10)
 const f=n%120,i=o?.i??(f>=80&&s.last!=null?s.last:Math.floor(n/120)%2)
 const shift=(o?.from??0)*(1-ease(f,0,19))+ease(f,43,80)-ease(f,92,119)
 s.shift=shift
 const x=-51.5-1.95*shift,z=41.88
 const hop=(f>43&&f<80||f>92||f<19&&o?.from) ? .185*Math.abs(Math.sin(f*.41)) : 0
 c.prop('hare','plyush',x,64+hop,z,180)
 if(f<43){
  c.prop('blank','bake_flat',-51.5,65,40.5,180)
  c.prop('roller','bake_pin',-51.5,65.179,40.5+.23*Math.cos(f*Math.PI/5),180)
  if(f%10===0)c.sound('step.wood',-51.5,65,40.5,.15,1.44)
 }else{
  c.prop('roller','bake_pin',-51.5,65.11,40.22,180)
  const y=64.61+hop+.025*Math.sin(c.t*4*Math.PI/3)
  c.prop('goodie','poppy',x-.2,y,z-.51,180)
  c.prop('cup','chocolate',x+.16,y,z-.51,180)
  if(f%7===0)c.fx('steam',x+.16,y+.28,z-.51)
 }
 if(f===79){
  c.sound('random.orb',x,65,z,.41,1.5)
  c.fx('gold',x+(i ? .16 : -.2),65.23,z-.5)
 }
 if(!o||n<80)return
 s.start=o.start;s.last=i;delete s.order
 for(const p of c.players)if(o.guests.has(p.id)&&c.inside(p)&&c.offer(p,products[i][1],1,60)){
  msg(p,'§6Плюш §r» '+products[i][0]+' для тебя. Приятного аппетита!')
 }
}
