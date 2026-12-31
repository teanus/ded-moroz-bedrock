import {festivalTime} from './clock53.js'
// Route fields are calculated on the finished world, including the signposts and stalls.
// A direction is local to one player. No server-wide particle trails or terrain edits.
import {world,system} from '@minecraft/server'
import {get,put,guard,info,msg,menu,dist,travel,play,town,give} from './common.js'
import {places,signs} from './town51.js'
import {flows,span} from './flow.js'
import {onCourse} from './events.js'

const districts=[
 ['Ярмарка и центр','market tree home rink rental oldexpo','festival_board'],
 ['Северная улица','post factory bath station palace circus','letter_desk'],
 ['Старые переулки','story ginger sweets toys citrus melody ice','fairy_books'],
 ['Лесная окраина','hut observatory tea expo','telescope'],
 ['Восток и спорт','hotel arena race','prize_cup'],
 ['Вокзал и остановки','station platform west south east','train_stop']
]
const walks=[
 ['Знакомство с посадом','market tree home story sweets tea'],
 ['По следам письма','post factory tea hut tree'],
 ['Вечер огней','melody palace circus hotel observatory'],
 ['Шесть чудес','toys circus station factory bath hut']
]
const current=p=>get(p,'walk','')
const half=(span-1)/2
const stride=[0,-span,1,span,-1]
const wind=['','север','восток','юг','запад']
const offsets=[[0,0],[0,-1],[1,0],[0,1],[-1,0]]
const fields=new Map()
const visit=new Map()
const icon=k=>'textures/blocks/moroz_'+k
function unpack(k){
 if(fields.has(k))return fields.get(k)
 const data=new Uint8Array(span*span),s=flows[k]
 let pos=0,i=0
 while(i<s.length){
  const dir='XNESW'.indexOf(s[i++])
  let n=0
  while(i<s.length&&s.charCodeAt(i)<58)n=10*n+s.charCodeAt(i++)-48
  data.fill(dir,pos,pos+n)
  pos+=n
 }
 fields.set(k,data)
 return data
}
export function step(k,x,z){
 if(Math.abs(x)>half||Math.abs(z)>half)return null
 const card=places[k],a=unpack(k)
 let at=(z+half)*span+x+half
 if(!a[at]&&(x!==card.x||z!==card.z))return null
 const dir=a[at]
 let length=0,ahead=0
 while(a[at]&&length<650){
  if(a[at]===dir&&length===ahead)ahead++
  at+=stride[a[at]]
  length++
 }
 return length>=650?null:{length,dir,ahead}
}
function nearest(p,ids=Object.keys(places)){
 let best=ids[0],short=Infinity
 for(const key of ids){
  const q=places[key],d=dist(p,q.x,q.z)
  if(d<short){short=d;best=key}
 }
 return best
}
function overview(key){
 const v=places[key]
 return (v.who?'§6'+v.who+'§r\n':'')+v.hint
}
function eta(p,v){return Math.round(dist(p,v.x,v.z))+' м'}
function face(p,dir){
 const yaw=p.getRotation().y
 const a=(Math.round(((dir*90+90)-yaw)/45)%8+8)%8
 return ['↑ прямо','↗ правее','→ направо','↘ назад вправо','↓ развернись','↙ назад влево','← налево','↖ левее'][a]
}
function entered(p,k){
 const v=places[k]
 put(p,'walk','')
 info(p,'§e★ '+v.title+' §r· Ты на месте!')
 play(p,'random.orb',.45,1.12)
 msg(p,'§b'+v.title+'§r · '+overview(k))
 const route=walks[get(p,'stroll',-1)]
 if(route){
  const ids=route[1].split(' '),next=ids[ids.indexOf(k)+1]
  if(next){put(p,'nextPoint',next);msg(p,'Следом — '+places[next].title+'. Когда осмотришься, открой книгу и нажми «Продолжить прогулку».')}
  else{end(p);msg(p,'§eПрогулка «'+route[0]+'» завершена!')}
 }
}
function end(p){
 put(p,'walk','');put(p,'stroll',-1);put(p,'nextPoint','')
}
function cancel(p){
 end(p);info(p,'Пеший маршрут выключен.')
}
export function start(p,k,tour=-1){
 if(!town(p)||!places[k])return
 end(p);put(p,'stroll',tour);put(p,'walk',k)
 msg(p,'§eПешком · '+places[k].title+'§r. Следуй стрелке. В книге можно остановить маршрут или сразу перейти к цели.')
 update(p)
}
function flash(p,key){
 const a=places[key]
 if(!town(p)||!a)return
 if(travel(p,a.x,a.z)){
  end(p)
  if(a.door)guard(()=>p.setRotation({x:0,y:a.face==='south'?180:0}))
  msg(p,'§b'+a.title+'§r · '+overview(key))
 }
}
function update(p){
 if(festivalTime()>=1000&&festivalTime()<1680)return
 if(!town(p)||p.getComponent('minecraft:riding')||onCourse(p))return
 const k=current(p),x=Math.floor(p.location.x),z=Math.floor(p.location.z)
 if(!k){
  // Greet passers-by once upon crossing a real doorway. No chat spam at the market.
  if(get(p,'silentDoors',false))return
  const last=visit.get(p.id)
  if(last&&dist(p,places[last].x,places[last].z)<9)return
  if(last)visit.delete(p.id)
  for(const key in places){
   const v=places[key]
   if(v.door&&Math.abs(x-v.door[0])<=1&&Math.abs(z-v.door[1])<=1){
    visit.set(p.id,key);info(p,'§e'+v.title+'§r · '+(v.who||'Коснись таблички у входа'));return
   }
  }
  return
 }
 if(!places[k]){end(p);return}
 const v=places[k]
 if(p.location.y>=68&&x>=76&&x<=96&&z<=5&&z>=-13){info(p,'§eК выходу §r· Спустись по лестнице в холл гостиницы');return}
 const hit=step(k,x,z)
 if(hit&&hit.length<=1&&Math.abs(p.location.y-64)<2.2){visit.set(p.id,k);entered(p,k);return}
 if(!hit||!hit.dir||Math.abs(p.location.y-64)>2){
  info(p,'§e'+v.title+' §r· Выйди на дорожку · X '+v.x+' Z '+v.z);return
 }
 info(p,'§e'+face(p,hit.dir)+' §r· '+wind[hit.dir]+' '+hit.ahead+' м §b| §f'+(v.short||v.title)+' · '+hit.length+' м')
}
system.runInterval(()=>{for(const p of world.getAllPlayers())guard(()=>update(p))},10)
world.afterEvents.playerLeave.subscribe(e=>visit.delete(e.playerId))
export function card(p,key,prev=()=>routes(p),label=''){
 if(!town(p)||!places[key])return
 const v=places[key]
 const rows=[
  ['Вести пешком',()=>start(p,key),icon(v.icon)],
  [v.door?'Переместиться ко входу':'Переместиться к месту',()=>flash(p,key)],
  ['Все маршруты',()=>routes(p)],['← Назад',prev]]
 if(current(p)||get(p,'nextPoint',''))rows.splice(2,0,['Остановить маршрут',()=>cancel(p)])
 menu(p,v.title,(label?'§3'+label+'§r\n\n':'')+overview(key)+'\n\nX '+v.x+' · Z '+v.z+'  /  '+eta(p,v)+' по прямой',rows)
}
function browse(p,title,ids,people=false){
 const rows=ids.map(k=>{
  const v=places[k]
  return [(people?v.who:v.title)+'\n§8'+(people?v.title:eta(p,v)+(v.who?' · '+v.who:'')),
   ()=>card(p,k,()=>browse(p,title,ids,people)),icon(v.icon)]
 })
 menu(p,title,people?'Выбери, с кем поговорить. Жители гуляют около своих рабочих мест.':'Нажми на место, чтобы узнать, что там делать. Расстояние по прямой.',[...rows,['← Все маршруты',()=>routes(p)]])
}
function tours(p){
 menu(p,'Прогулки по посаду','Выбери маршрут. На каждой остановке можно осмотреться. Для следующего отрезка снова открой книгу.',
 [...walks.map(([name,text],i)=>[name+' · '+text.split(' ').length+' мест',()=>{
  const ids=text.split(' ')
  menu(p,name,ids.map((k,j)=>(j+1)+'. '+places[k].title).join('\n'),[['Начать прогулку',()=>start(p,ids[0],i)],['← Назад',()=>tours(p)]])
 }]),['← К карте',()=>routes(p)]])
}
export function where(p){
 if(!town(p))return
 const ids=Object.keys(places).sort((a,b)=>dist(p,places[a].x,places[a].z)-dist(p,places[b].x,places[b].z))
 browse(p,'Рядом со мной',ids.slice(0,5))
}
export function people(p){browse(p,'Кто где живёт',Object.keys(places).filter(k=>places[k].who),true)}
export function resume(p){
 const next=get(p,'nextPoint',''),active=current(p)
 if(next&&places[next])return ['Продолжить прогулку\n§8'+places[next].title,()=>start(p,next,get(p,'stroll',-1))]
 if(active&&places[active])return ['Текущий путь · '+places[active].title,()=>card(p,active)]
}
export function routes(p,board=''){
 if(!town(p)){msg(p,'Пешие маршруты доступны в готовом мире «Зимний посад».');return}
 const q=places[nearest(p)]
 const opts=[['Что рядом со мной?',()=>where(p),icon('compass')],['Кто где живёт',()=>people(p),icon('telephone')],['Прогулки по посаду',()=>tours(p),icon('fairy_books')]]
 for(const [title,keys,pic] of districts)opts.push([title+'\n§8'+keys.split(' ').length+' мест',()=>browse(p,title,keys.split(' ')),icon(pic)])
 if(resume(p))opts.unshift(resume(p),['Остановить маршрут',()=>cancel(p)])
 opts.push(['Книга в инвентарь',()=>book(p)],['Подсказки у дверей · '+(get(p,'silentDoors',false)?'выкл':'вкл'),()=>{put(p,'silentDoors',!get(p,'silentDoors',false));routes(p)}])
 menu(p,'Карта посада · 30 мест',(board?'§3'+board+'§r\n':'')+'Рядом · '+q.title+'\nВыбери место и нажми «Вести пешком» или сразу переместись к нему.',opts)
}
function book(p){
 const bag=p.getComponent('minecraft:inventory')?.container
 if(!bag)return
 for(let i=0;i<bag.size;i++)if(bag.getItem(i)?.typeId==='moroz:guide'){msg(p,'Путеводитель уже в инвентаре.');return}
 if(give(p,'guide')){put(p,'book_given',true);msg(p,'Возьми книгу и нажми «Использовать».')}
}
export function signAt(p,b){
 if(!town(p)||b.typeId!=='minecraft:birch_wall_sign')return
 const {x,y,z}=b.location
 const item=signs[x+','+y+','+z]
 if(!item)return
 return ()=>item.dest?card(p,item.dest,()=>routes(p),item.kind==='room'?item.text.join(' '):''):roadSign(p,item)
}
const arrows={
 'Вокзал':'station','Почта':'post','Дворец':'palace','Ярмарка':'market','Ёлка':'tree',
 'Календарь':'market','Самовар':'market','Пряники':'sweets','Каток':'rink','Выставка':'expo',
 'Мандарины':'citrus','Музыка':'melody','Дом музыки':'melody','Цирк':'circus','Фабрика':'factory',
 'Баня':'bath','К бане':'bath','К гонкам':'race','Арена':'arena','Гостиница':'hotel',
 'Звёзды':'observatory','К звёздам':'observatory','Телескоп':'observatory','Избушка':'hut',
 'Павильон':'ice','Прокат':'rental','Чайная':'tea','Сказки':'story','Лавка':'sweets','Площадь':'tree',
 'Резиденция':'home','Игрушки':'toys','Центр':'tree','Дед Мороз':'home','Гонки':'race','Старт':'race'
}
function roadSign(p,item){
 const options=[]
 for(const label of item.text){
  const token=label.replace(/[↑↓←→]/g,'').trim()
  let k=arrows[token]
  if(token==='Поезд'||token==='Перрон')k=nearest(p,['platform','west','east','south'])
  if(token==='Выставка'&&p.location.z<0)k='oldexpo'
  if(token==='Пряники'&&p.location.x>15)k='ginger'
  if(token==='Пряники'&&Math.abs(p.location.x)<8)k='market'
  if(!k)continue
  options.push([label+'\n§8'+eta(p,places[k]),()=>card(p,k,()=>roadSign(p,item)),icon(places[k].icon)])
 }
 if(!options.length){routes(p);return}
 options.push(['Все маршруты и путеводитель',()=>routes(p)])
 menu(p,'Уличный указатель','Выбери надпись, чтобы посмотреть путь. Стрелки на табличке видны со стороны улицы.',options)
}
