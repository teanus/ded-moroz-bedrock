// All visitors in one venue see a single performance. Outside a venue there are no timers per prop.
import {world,system} from '@minecraft/server'
import {get,put,msg,menu,play,give,town,info,credit,guard} from './common.js'
import {card,start} from './walk.js'
import {places} from './town51.js'
import {poseCitizen,releaseCitizen} from './actors.js'
import * as woods from './forest52.js'
import * as north from './express52.js'
import * as ring from './circus52.js'
import * as toys from './workshop.js'
import * as bakery from './bakery.js'
import * as postal from './postal.js'
import * as sweets from './sweetshop.js'

// bounds of the room, warmup margin, cast member, programme title
const venues={
 toys:[toys,45,58,32,44,6,'host_toys','Заводная мастерская'],
 circus:[ring,76,99,-94,-71,8,'host_circus','Жар-птица под куполом'],
 station:[north,-16,17,-116,-93,13,'host_station','Огни Северного экспресса'],
 factory:[north,-66,-47,-94,-78,7,'baker','Фабрика пряников'],
 bath:[woods,-97,-80,-59,-45,7,'host_bath','Пар да сбитень'],
 hut:[woods,-94,-79,-10,5,8,'yaga','Баба-яга и кот Баюн'],
 ginger:[bakery,28,41,28,38,5,'host_ginger','Пекарня Алёны'],
 post:[postal,-34,-17,-93,-78,6,'postman','Почта Феди'],
 sweets:[sweets,-58,-43,34,47,6,'','Пряничная лавка']
}
const zones=Object.keys(venues),active=new Map(),noted=new Set()
const tour=['toys','circus','station','factory','bath','hut']
let actions={}
export function configure(f){actions=f}
const valid=e=>!!e&&(typeof e.isValid==='function'?e.isValid():e.isValid===true)
const remove=e=>guard(()=>{if(valid(e))e.remove()})
function warn(key,e){
 if(noted.has(key))return
 noted.add(key);console.warn('Posad · '+key+' '+String(e))
}
function near(k,p,pad=0){
 const [_,left,right,front,back]=venues[k]
 const {x,y,z}=p.location
 return x>=left-pad&&x<=right+pad&&z>=front-pad&&z<=back+pad&&y>=63-pad&&y<=68+pad
}
function marks(p){return tour.filter(k=>get(p,'wonder_'+k,false)).length}
export function programme(p,back){
 if(!town(p))return
 const rows=tour.map(k=>{
  const v=places[k],done=get(p,'wonder_'+k,false)
  return [(done?'§2★ §r':'☆ ')+venues[k][7]+'\n§8'+v.title,()=>{
   if(near(k,p,1))launch(p,k)
   else card(p,k,()=>programme(p,back),venues[k][7])
  },'textures/blocks/moroz_'+v.icon]
 })
 rows.unshift(['Начать прогулку по шести местам',()=>start(p,tour[0],3)])
 for(const k of ['ginger','post','sweets']){
  rows.push([venues[k][7]+'\n§8Дополнительное занятие',()=>{
   if(near(k,p,1))launch(p,k)
   else card(p,k,()=>programme(p,back),venues[k][7])
  },'textures/blocks/moroz_'+places[k].icon])
 }
 rows.push(['← К путеводителю',back])
 menu(p,'Шесть чудес · '+marks(p)+'/6','Загляни в каждое здание хотя бы на пять секунд. За шесть звёзд получишь 31 снежинку. Издалека кнопка покажет дорогу, внутри откроет занятие.',rows)
}
function visit(k,c,p){
 if(get(p,'wonder_'+k,false))return
 if(!near(k,p)){c.visits.delete(p.id);return}
 if(!c.visits.has(p.id))c.visits.set(p.id,system.currentTick)
 if(system.currentTick-c.visits.get(p.id)<100)return
 c.visits.delete(p.id)
 put(p,'wonder_'+k,true)
 const total=marks(p)
 play(p,'random.orb',.43,1+total*.09)
 msg(p,'§6★ '+venues[k][7]+' §r· '+total+'/6 чудес')
 if(total===6)credit(p,31,'Все шесть чудес посада!')
}
function make(k){
 const d=world.getDimension('overworld')
 const state={},props=new Map(),visits=new Map()
 let train,last=-100
 const c={
  t:0,state,visits,props,players:[],frame:0,
  inside(p){return !!guard(()=>active.get(k)===c&&town(p)&&near(k,p,1.5))},
  prop(slot,key,x,y,z,yaw=0,pitch=0){
   try{
    let prev=props.get(slot),e=prev?.e
    if(!prev||prev.key!==key||!valid(e)){
     if(e)remove(e)
     props.delete(slot)
     e=d.spawnEntity('moroz:scene_'+key.replace(':','_'),{x,y,z})
     if(!valid(e))return
     prev={key,e}
     props.set(slot,prev)
    }
    prev.used=true
    const ry=((yaw%360)+540)%360-180
    if(x!==prev.x||y!==prev.y||z!==prev.z||ry!==prev.ry||pitch!==prev.pitch){
     e.teleport({x,y,z},{rotation:{x:pitch,y:ry},keepVelocity:false})
     Object.assign(prev,{x,y,z,ry,pitch})
    }
    return e
   }catch(err){warn(key,err)}
  },
  host:poseCitizen,
  fx(id,x,y,z){guard(()=>d.spawnParticle(id.includes(':')?id:'moroz:'+id,{x,y,z}))},
  sound(id,x,y,z,volume=.5,pitch=1){guard(()=>d.playSound(id,{x,y,z},{volume,pitch}))},
  announce(text){
   for(const p of c.players)guard(()=>{
    if(!get(p,'walk','')&&near(k,p,2)&&!p.getComponent('minecraft:riding'))info(p,text)
   })
  },
  train(){
   if(system.currentTick-last>=10||!valid(train)&&train){
    last=system.currentTick
    train=guard(()=>d.getEntities({type:'moroz:train',tags:['mf_train'],location:{x:.5,y:64,z:-113.5},maxDistance:36,closest:1})[0])
   }
   return guard(()=>valid(train)?train.location:undefined)
  },
  original(p){if(c.inside(p))actions[k](p)},
  offer(p,id,n=1,delay=60){
   if(!c.inside(p))return false
   const key=k==='factory'||(k==='ginger'&&id==='tula_pryanik')?'cd_press':'cd_scene_'+k
   const wait=Math.ceil((get(p,key)-Date.now())/1000)
   if(wait>0){info(p,'Следующий подарок через '+wait+' с');return false}
   if(!give(p,id,n))return false
   put(p,key,Date.now()+1000*delay)
   return true
  }
 }
 active.set(k,c)
 return c
}
function launch(p,k){
 if(!town(p)||!near(k,p,4))return false
 venues[k][0].open(k,p,active.get(k)||make(k))
 return true
}
export function showHost(p,role){
 const k=zones.find(q=>venues[q][6]===role)
 return !!k&&launch(p,k)
}
// Dynamic actions only apply at their original address, even if a player places copies elsewhere.
import {controls} from './venue_blocks.js'
export function sceneAt(p,b){
 if(!b.typeId.startsWith('moroz:')||!town(p))return
 const {x,y,z}=b.location
 const row=controls[x+','+y+','+z]
 if(row&&row[1]===b.typeId)return row[0]
}
export function showBlock(p,b){
 const k=sceneAt(p,b)
 return !!k&&launch(p,k)
}
function shutdown(k,c){
 for(const v of c.props.values())remove(v.e)
 c.props.clear();c.players=[];c.visits.clear()
 if(venues[k][6])releaseCitizen(venues[k][6])
 active.delete(k)
}
function update(k,viewers){
 let c=active.get(k)
 if(!viewers.length){
  if(c)shutdown(k,c)
  return
 }
 if(!c)c=make(k)
 c.t=c.frame++/10
 c.players=viewers
 for(const id of c.visits.keys())if(!viewers.some(p=>p.id===id))c.visits.delete(id)
 if(tour.includes(k))for(const p of viewers)visit(k,c,p)
 for(const v of c.props.values())v.used=false
 venues[k][0].tick(k,c)
 for(const [slot,v] of c.props)if(!v.used){remove(v.e);c.props.delete(slot)}
}
let sweep=0
system.runInterval(()=>{
 const guests=world.getAllPlayers().filter(town)
 for(const k of zones){
  try{update(k,guests.filter(p=>near(k,p,venues[k][5])))}
  catch(err){warn(k,err)}
 }
 // Clean up any transient actors left in chunks that unloaded on fast travel.
 if(++sweep%50===0&&guests.length)guard(()=>{
  const keep=new Set()
  for(const c of active.values())for(const v of c.props.values())if(valid(v.e))keep.add(v.e.id)
  for(const e of world.getDimension('overworld').getEntities({families:['moroz_scene']}))if(!keep.has(e.id))remove(e)
 })
},2)
