import {menu,get,put,msg,play} from './common.js'
const choices=['Дарье на фабрику','Степану в чайную','Бабе-яге в избушку','Деду Морозу на площадь']
const smooth=x=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,x)))
export function open(zone,p,c){
 if(get(p,'letter',-1)!==-1)return c.original(p)
 const s=c.state
 const rows=choices.map((title,i)=>[title,()=>{
  if(!c.inside(p))return msg(p,'Вернись на почту за письмом.')
  if(get(p,'letter',-1)!==-1)return c.original(p)
  if(!s.jobs){s.start=c.t;s.jobs=new Map()}
  if(s.jobs.has(p.id))return msg(p,'Твоё письмо уже у Феди. Подожди у стойки.')
  if(c.t-s.start>4)return msg(p,'Письма уже в полёте! Попробуй через пару секунд.')
  s.jobs.set(p.id,i)
  msg(p,'§6Федя §r» Ставлю печать! Останься у стойки, письмо само прилетит к тебе.')
 }])
 rows.push(['Пожелания и доставка',()=>c.original(p)])
 menu(p,'Почта · Крылатые письма','Кому отнесёшь письмо? За восемь секунд Федя поставит печать и вручит тебе поручение. Награду получишь у адресата.',rows)
}
export function tick(zone,c){
 const s=c.state
 const f=Math.round((c.t-(s.start??0))*10)%86
 const x=-24.5,z=-85.5
 const slide=smooth(f/22),fly=smooth((f-40)/40)
 const rx=x+1.15*(1-slide),ry=65.08+.39*(1-slide)+.24*Math.sin(Math.PI*slide)
 c.host('postman',rx,64,-86.53,f<40?4:-10,f<13?'idle':f<42?'work':'wave')
 if(f<40){
  c.prop('envelope',f<30?'postal_letter':'postal_sealed',rx,ry,z,22*(1-slide))
  if(f>=13){
   const push=smooth((f-22)/8)-smooth((f-30)/9)
   c.prop('stamp','postal_stamp',rx,ry+.07+.77*(1-push),z,f*3)
  }
  if(f===30){c.sound('step.wood',x,65,z,.7,.67);c.fx('gold',x,65.23,z)}
 }else if(f<80){
  const guests=s.jobs?c.players.filter(p=>s.jobs.has(p.id)&&c.inside(p)).slice(0,4):[]
  if(!guests.length)guests.push(null)
  guests.forEach((p,i)=>{
   const goal=p?.location||{x:-25.5,y:64,z:z+4.2}
   const dx=x+(goal.x-x)*fly+.6*Math.sin(Math.PI*2*fly)
   const dz=z+(goal.z-z)*fly
   const dy=65.08+(goal.y-63.9)*fly+1.25*Math.sin(Math.PI*fly)
   c.prop(i?'copy'+i:'envelope','postal_sealed',dx,dy,dz,30*Math.cos(fly*2*Math.PI))
   if(f%6===0)c.fx('gold',dx,dy,dz)
  })
 }
 if(f===80){
  c.sound('random.orb',x,65,z+4,.33,1.35)
  if(!s.jobs)return
  const jobs=s.jobs
  delete s.jobs
  for(const p of c.players){
   if(!jobs.has(p.id)||!c.inside(p)||get(p,'letter',-1)!==-1)continue
   const i=jobs.get(p.id)
   put(p,'letter',i)
   play(p,'random.pop')
   msg(p,'§6Федя §r» Неси письмо '+choices[i]+'. Открой в книге «Письма и пожелания» → «Вести к адресату». В конце пути нажми «Сдать посылку».')
  }
 }
}
