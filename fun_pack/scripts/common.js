import {world,system,ItemStack} from '@minecraft/server'
import {ActionFormData} from '@minecraft/server-ui'

export const tick=()=>system.currentTick
export const day=()=>Math.floor(Date.now()/86400000)
export const visitors=()=>world.getAllPlayers().filter(town)
export const town=p=>p.hasTag("moroz_town") && p.dimension.id==="minecraft:overworld"
/** @typedef {import('@minecraft/server').World | import('@minecraft/server').Entity} Holder */
/** @overload
 * @param {Holder} p
 * @param {string} k
 * @param {string} d
 * @returns {string} */
/** @overload
 * @param {Holder} p
 * @param {string} k
 * @param {boolean} d
 * @returns {boolean} */
/** @overload
 * @param {Holder} p
 * @param {string} k
 * @param {number} [d]
 * @returns {number} */
/** @param {Holder} p
 * @param {string} k
 * @param {number|string|boolean} [d] */
export function get(p,k,d=0){return p.getDynamicProperty('moroz:'+k)??d}
export const put=(p,k,v)=>p.setDynamicProperty('moroz:'+k,v)
export const loc=(x,z,y=64)=>({x:x+.5,y,z:z+.5})
export const dist=(p,x,z)=>Math.hypot(p.location.x-x-.5,p.location.z-z-.5)
export const info=(p,s)=>p.onScreenDisplay.setActionBar(s)
export const msg=(p,s)=>p.sendMessage('§b✦ §r'+s)
export const play=(p,id,volume=.7,pitch=1)=>{try{p.playSound(id,{volume,pitch})}catch{}}
export const particles=(d,at,id='minecraft:endrod')=>{try{d.spawnParticle(id,at)}catch{}}
export function later(fn,t=1){system.runTimeout(()=>{try{fn()}catch{}},t)}
export const guard=fn=>{try{return fn()}catch{return undefined}}
export function give(p,id,n=1){
 const bag=p.getComponent('minecraft:inventory')?.container
 if(!bag)return false
 const s=new ItemStack(id.includes(':')?id:'moroz:'+id,n)
 if(n>1 && !bag.emptySlotsCount){msg(p,'Освободи одну ячейку.');return false}
 if(bag.addItem(s)){msg(p,'Нужно место в инвентаре.');return false}
 return true
}
export function take(p,id,n=1){
 const bag=p.getComponent("minecraft:inventory")?.container
 if(!bag)return false
 for(let i=0;i<bag.size;i++){
   const s=bag.getItem(i)
   if(s?.typeId!==id||s.amount<n)continue
   if(s.amount===n)bag.setItem(i);else{s.amount-=n;bag.setItem(i,s)}
   return true
 }
 return false
}
export function travel(p,x,z){
 if(!town(p)||p.getComponent('minecraft:riding')){msg(p,'Перейди в посад и встань с сиденья.');return false}
 try{
   const dst=loc(x,z)
   p.teleport(dst,{checkForBlocks:true,keepVelocity:false})
   play(p,'random.orb',.45);return true
 }catch{msg(p,'Не удалось переместиться. Проверь свободный проход у входа.');return false}
}
const open=new Set()
export async function menu(p,title,body,rows){
 const id=p.id
 if(open.has(id))return
 open.add(id)
 try{
   const f=new ActionFormData().title(title).body(body)
   for(const [name,,image] of rows)f.button(name,image)
   const r=await f.show(p)
   if(!r.canceled&&r.selection!=null){
      const action=rows[r.selection]?.[1]
      if(action)system.run(()=>{try{action()}catch(e){console.warn('Posad action '+String(e))}})
   }
 }catch(e){guard(()=>msg(p,'Закрой другие окна и повтори действие.'))}
 finally{open.delete(id)}
}
export function credit(p,n,why){
 const v=get(p,'flakes')+n
 put(p,'flakes',v);msg(p,'§e+'+n+' ❄ §f'+why+' §7· баланс '+v);play(p,'random.orb',.4)
}
export function buy(p,n,fn){
 if(get(p,'flakes')<n){msg(p,'Не хватает снежинок. Выполни задание из путеводителя.');return false}
 if(!fn())return false
 put(p,'flakes',get(p,'flakes')-n);info(p,'§e❄ Осталось '+get(p,'flakes'));return true
}
export function cooldown(p,key,seconds){
 const n=Date.now(),k='cd_'+key, left=Math.ceil((get(p,k)-n)/1000)
 if(left>0){info(p,'Ещё '+left+' с');return false}
 put(p,k,n+1000*seconds);return true
}
export const tasks={
 meal:['Попробуй новое угощение',5],ride:['Прокатись на транспорте',8],letter:['Доставь письмо',12],
 snow:['Поучаствуй в событии',12],wish:['Загадай желание на почте',6],star:['Загляни в телескоп',5],
 stage:['Выступи в цирке',8],tea:['Выпей чай или съешь пряник',6],toy:['Включи игрушку или телевизор',5],
 bake:['Упакуй пряник на фабрике',10],bath:['Согрейся в бане',6],riddle:['Реши загадку Бабы-яги',8]
}
export function todays(){
 const all=Object.keys(tasks),base=(day()*5)%all.length
 return [0,4,8].map(i=>all[(base+i)%all.length])
}
export function stamp(p,key){
 if(!get(p,'seen_'+key)){
   put(p,'seen_'+key,true)
   if(key in tasks){credit(p,3,'Новое достижение · '+tasks[key][0]);put(p,'achievements',get(p,'achievements')+1)}
 }
 if(todays().includes(key)&&get(p,'daily_'+key)!==day()){
   put(p,'daily_'+key,day());credit(p,tasks[key][1],'Задание дня')
 }
}
export function init(p){
 if(!get(p,'welcomed')){
   put(p,'welcomed',true);credit(p,25,'Добро пожаловать на фестиваль!')
 }
 if(!get(p,'book_given')&&give(p,'guide')){
   put(p,'book_given',true)
   msg(p,'§6Путеводитель в инвентаре §f· используй его или доску у входа. Открой «Шесть чудес» и загляни на представление.')
 }
}
export function host(p){return p.hasTag('moroz_host')||get(world,'host','')===p.id}
export function registerHost(p){if(town(p)&&!get(world,'host',''))put(world,'host',p.id)}
