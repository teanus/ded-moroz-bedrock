import {soloButton,solo} from './solo.js'
import {dayBook,meetResident} from './life54.js'
import {townTime,ringStation,isTownNight} from './clock53.js'
import {letterAt,letterButton,configureLetter} from './letter.js'
import {sceneAt as letterSite} from './theatre.js'
import {configure,showHost,showBlock,programme} from './theatre.js'
import {world,system,ItemStack,EquipmentSlot} from '@minecraft/server'

import {tick,day,town,get,put,guard,loc,dist,msg,info,menu,give,take,play,particles,later,stamp,tasks,todays,credit,buy,cooldown,init,host,registerHost,travel} from './common.js'
import {actorsLive,setActorsLive,actorRole,callPet} from './actors.js'
import {ride,boardTrain} from './transport.js'
import {foods} from './feast.js'
import {events,eventName,addOrnament,launchLamp,touchOpponent,fireworks} from './events.js'
import {jukebox,fx} from './music.js'
import {sit} from './seats.js'
import {catalog,phased} from './index5.js'
import {routes,people,where,resume,start,card} from './walk.js'
function route(p){routes(p)}
function milestones(p){
 const record=get(p,'best',0)
 menu(p,'Мои открытия','§6❄ '+get(p,'flakes')+' снежинок §r· достижений '+get(p,'achievements')+'/12\n'+
  'Дневные задания до 00:00 UTC\n'+todays().map(k=>(get(p,'daily_'+k)===day()?'§a✓ ':'§8○ ')+tasks[k][0]+' · '+tasks[k][1]+' ❄').join('\n')+'§r\n'+(record?'Лучший круг · '+record.toFixed(2)+' с':''),[
  ['Книга коллекции · '+get(p,'collected')+'/250',()=>collection(p)],
  ['Достижения',()=>menu(p,'Личные достижения','За каждое первое действие ты получаешь три снежинки.',Object.keys(tasks).map(k=>[(get(p,'seen_'+k)?'§2✓ ':'○ ')+tasks[k][0],()=>milestones(p)]))],
  ['Мои письма и поручения',()=>post(p)],['Экспедиция в лабиринт',()=>maze(p)],['Вернуться',()=>guide(p)]])
}
const positions=new Map(catalog.map(([id],j)=>[id,j]))
function owned(p,i){return (get(p,'book'+Math.floor(i/24)) & (1<<(i%24)))!==0}
export function discover(p,id){
 const i=positions.get(id.slice(6))
 if(i==null||owned(p,i))return
 const k='book'+Math.floor(i/24),count=get(p,'collected')+1
 put(p,k,get(p,k)|(1<<(i%24)));put(p,'collected',count)
 if(count%10===0)credit(p,count===250?125:5,'В коллекции '+count+'/250')
}
function collection(p,start=0){
 const cards=catalog.slice(start,start+10).map(([id,name],j)=>[(owned(p,start+j)?'§2✓ ':'○ ')+name,()=>msg(p,name+' · moroz:'+id),'textures/blocks/moroz_'+id])
 menu(p,'Книга коллекции · '+(start/10+1)+'/25','Используй блок пустой рукой или поставь его. За каждые десять открытий — 5 ❄. За полную коллекцию — 125 ❄.',[
  ['Следующая страница →',()=>collection(p,(start+10)%250)],...cards,['← Назад',()=>collection(p,(start+240)%250)],['К достижениям',()=>milestones(p)]])
}
function snackShop(p){
 menu(p,'Чайная «У самовара»','У тебя '+get(p,'flakes')+' ❄. Выбери блюдо за 2 ❄. Чтобы поесть, удерживай «Использовать».',
 foods.map(([id,name])=>[name+' · 2 ❄',()=>buy(p,2,()=>give(p,id))]))
}
const suits=[['royal','Морозный боярин'],['berry','Рябиновая ночь'],['pine','Еловый карнавал']]
function dress(p,id){
 const eq=p.getComponent('minecraft:equippable')
 if(!eq)return false
 const slots=[EquipmentSlot.Head,EquipmentSlot.Chest],now=slots.map(s=>eq.getEquipment(s))
 if(now.some(item=>item&&!/^moroz:(hat|coat)_/.test(item.typeId))){msg(p,'Освободи слоты головы и нагрудника.');return false}
 const next=id?[new ItemStack('moroz:hat_'+id),new ItemStack('moroz:coat_'+id)]:[undefined,undefined]
 try{
  for(let j=0;j<2;j++)if(!eq.setEquipment(slots[j],next[j]))throw Error('outfit')
  return true
 }catch{slots.forEach((s,j)=>eq.setEquipment(s,now[j]));return false}
}
function shop(p){
 const goods=[['ice_dragon',18,'Ледяной дракон'],['star_lamp',9,'Полярная звезда'],['plush_bear',8,'Плюшевый мишка'],['music_box',10,'Музыкальная шкатулка'],['gift_tower',10,'Башня подарков'],['crystal_tree',16,'Хрустальная ель']]
 const unlock=(k,n,action)=>get(p,'own_'+k)?action():buy(p,n,()=>{if(!action())return false;put(p,'own_'+k,true);return true})
 const cost=(k,n)=>get(p,'own_'+k)?' · выбрать':' · '+n+' ❄'
 menu(p,'Лавка Агаты','Баланс · '+get(p,'flakes')+' ❄. Купленные костюмы и питомцы останутся в гардеробе.',[
 ['Угощения',()=>snackShop(p)],
 ...goods.map(([k,n,label])=>[label+' · '+n+' ❄',()=>buy(p,n,()=>give(p,k))]),
 ...suits.map(([id,title])=>[title+cost(id,15),()=>unlock(id,15,()=>dress(p,id))]),
 ['Снять костюм',()=>dress(p,'')],
 ...[['fox','Лисёнок Огонёк'],['hare','Заяц Пушок'],['squirrel','Белочка Искра']].map(([k,v])=>[v+cost(k,20),()=>unlock(k,20,()=>callPet(p,k))]),
 ['Отпустить питомца',()=>callPet(p,'none')]])
}
function transport(p){
 menu(p,'Зимний прокат','Прокат бесплатный. Встань на ровную площадку. Для коньков и лыж освободи слот обуви. Для выхода из транспорта нажми «Присесть».',[
 ...[['sled','Санки'],['troika','Тройка с санями'],['scooter','Снегокат'],['skates','Коньки'],['skis','Лыжи']].map(([id,n])=>[n,()=>{if(ride(p,id))stamp(p,'ride')}]),
 ['На поезд',()=>{if(town(p)&&boardTrain(p))stamp(p,'ride')}],
 ...(town(p)?[['К северной платформе',()=>travel(p,0,-111)]]:[])])
}
const wishes=['Пусть на ярмарке идёт снег!','Хочу прокатиться под звёздами.','Пусть у каждого будет тёплый дом.','Хочу найти путь к ледяному кладу.']
const addresses=[['Фабрика · пряничница Дарья',-55,-84],['Чайная · Степан',-50,85],['Избушка · Баба-яга',-85,-5],['Площадь · Дед Мороз',0,-10]]
function post(p){
 const n=get(p,'letter',-1),dest=addresses[n]
 const status=dest?'Письмо ждут здесь · '+dest[0]+' ('+dest[1]+', '+dest[2]+'). Подойди и сдай через меню почты.':'Возьми заказ и отнеси письмо адресату.'
 menu(p,'Новогодняя почта',(town(p)?status:'Здесь можно отправить желание.')+'\nМоё желание · '+get(p,'wishText','пока не выбрано'),[
 ['Написать Деду Морозу',()=>menu(p,'Письмо с желанием','Выбери открытку. Дед Мороз ответит в чате.',wishes.map((text,i)=>[text,()=>{
  put(p,'wishText',text);stamp(p,'wish')
  later(()=>msg(p,'§cДед Мороз §f· '+['Приходи на метель. В сугробах спрятались снежинки.','На северной платформе тебя ждёт поезд!','В гостинице шесть комнат. Загляни к Агате.','Ищи золотую метку у дворца, а в конце — сундук.'][i]),55)
 }]))],
 ...(town(p)?[[dest?'Сдать посылку':'Взять письмо',()=>{
   if(!town(p)||get(p,'letter',-1)!==n)return
   if(!dest){put(p,'letter',get(p,'delivered')%addresses.length);post(p);return}
   if(dist(p,dest[1],dest[2])>9){msg(p,status);return}
   put(p,'letter',-1);put(p,'delivered',get(p,'delivered')+1);stamp(p,'letter');credit(p,7,'Посылка вручена')
 }],...(dest?[[ 'Вести к адресату',()=>start(p,['factory','tea','hut','tree'][n])]]:[]),['Маршруты',()=>route(p)],letterButton(p)]:[])])
}
function maze(p){
 if(!town(p))return
 if(dist(p,48,-83)<=5&&!get(p,'maze')){
  put(p,'maze',true);msg(p,'Найди сокровищницу за ледяными стенами на севере.')
 }else if(get(p,'maze')&&dist(p,48,-100)<5&&get(p,'mazeDay')!==day()){
  if(give(p,'ice_dragon')){put(p,'maze',false);put(p,'mazeDay',day());credit(p,20,'Клад ледяного дворца')}
 }else msg(p,get(p,'mazeDay')===day()?'Клад уже получен. Вернись завтра.':get(p,'maze')?'Найди сундук · 48 64 -100.':'Начни у метки · 48 64 -83 в Ледяном дворце.')
}
function hotel(p){
 const rooms=[[80,64,-1],[92,64,-1],[80,70,-1],[92,70,-1],[80,70,-7],[92,70,-7]]
 menu(p,'Гостиница «Север»','В комнате можно отдохнуть у камина. Проживание до конца дня UTC стоит 3 ❄.',rooms.map(([x,y,z],i)=>['№ '+(i+1)+' '+['Рябина','Льдинка','Хвойный бор','Куранты','Игрушки','Звездопад'][i]+'\n§8'+(y===64?'первый':'второй')+' этаж',()=>{
  if(!town(p))return
  buy(p,get(p,'hotelDay')===day()?0:3,()=>{
   if(p.getComponent('minecraft:riding'))return false
   if(!p.tryTeleport(loc(x,z,y),{checkForBlocks:true}))return false
   put(p,'hotelDay',day());p.addEffect('regeneration',160);fx(p,'fire');return true
  })
 }]))
}
function riddle(p){
 const q=[['Без рук, без ног, а на окне рисует.','Мороз','Пламя','Сугроб'],['Зимой и летом одним цветом.','Ель','Клён','Туман'],['С неба звездой, в ладошке водой.','Снежинка','Месяц','Льдинка'],['Зимой греет, летом спит, а в трубу дымит.','Печь','Шарф','Самовар']][get(p,'puzzle')%4]
 const offset=Math.floor(Math.random()*3)
 menu(p,'Баба-яга',q[0],[0,1,2].map(i=>[q[1+(i+offset)%3],()=>{
  if((i+offset)%3){msg(p,'Баба-яга · Попробуй ещё разок!');return}
  if(!cooldown(p,'puzzle',45))return
  put(p,'puzzle',get(p,'puzzle')+1);stamp(p,'riddle');credit(p,4,'Загадка')
  msg(p,'§5Секрет Бабы-яги §f· в котле смешай ягоды с сахаром, чтобы получить зелье скорости.')
  give(p,'minecraft:sweet_berries');give(p,'minecraft:sugar')
 }]))
}
function cauldron(p){
 const bag=p.getComponent('minecraft:inventory').container
 const a=Array.from({length:bag.size},(_,i)=>bag.getItem(i)?.typeId)
 if(!a.includes('minecraft:sweet_berries')||!a.includes('minecraft:sugar')){msg(p,'Для зелья нужны сладкие ягоды и сахар. Отгадай загадку.');return}
 if(take(p,'minecraft:sweet_berries')&&take(p,'minecraft:sugar')){p.addEffect('speed',2400,{amplifier:1});play(p,'random.drink');msg(p,'§dЛесное зелье · скорость II на две минуты')}
}
function bake(p,pack=false){
 if(pack){
  if(!take(p,'moroz:tula_pryanik')){msg(p,'Принеси тульский пряник. Нажми на пряничный пресс или загляни в лавку.');return}
  if(give(p,'gift_berry')){stamp(p,'bake');credit(p,3,'Праздничная упаковка')}else give(p,'tula_pryanik')
  return
 }
 if(cooldown(p,'press',60)&&give(p,'tula_pryanik')){fx(p,'fire');msg(p,'Тульский пряник готов. Отнеси к упаковочному столу или удерживай «Использовать».')}
}
function circus(p){
 const seq=Array.from({length:4},()=>Math.floor(Math.random()*3))
 const icons=['§c●','§b◆','§e★']
 let part=0
 const step=()=>menu(p,'Цирк · Жонглёр','Повтори показанный порядок. Номер '+(part+1)+'/4',icons.map((icon,i)=>[icon,()=>{
   if(seq[part]!==i){msg(p,'Номер сорвался! Попробуй ещё раз.');return}
   play(p,'random.orb',.6,1+.1*part)
   if(++part<4)step()
   else{fx(p,'crowd');fireworks(p);stamp(p,'stage');if(cooldown(p,'circus',80))credit(p,8,'Аплодисменты')}
 }]))
 p.onScreenDisplay.setTitle(seq.map(v=>icons[v]).join(' '),{fadeInDuration:2,stayDuration:52,fadeOutDuration:6})
 for(let j=0;j<16;j++)later(()=>{const {x,y,z}=p.location;particles(p.dimension,{x:x+Math.sin(j*.7),z:z-2,y:y+2+Math.abs(Math.sin(j*.5))*1.8},['moroz:ruby','moroz:ice','moroz:gold'][j%3])},j*3+1)
 later(step,65)
}
function chess(p){
 const q=[['Шах на одной вертикали. Какая фигура бьёт вдоль неё через свободные клетки?','Ладья','Слон','Конь'],['Какая фигура ходит буквой Г?','Конь','Пешка','Ладья'],['Чем взять фигуру на b2 с a1 по диагонали?','Слон','Ладья','Конь']][get(p,'chess')%3]
 const n=Math.floor(Math.random()*3)
 menu(p,'Задачи за доской',q[0],[0,1,2].map(j=>[q[1+(n+j)%3],()=>{
  if((n+j)%3===0){put(p,'chess',get(p,'chess')+1);if(cooldown(p,'chess',60))credit(p,4,'Шахматная задача')}else msg(p,'Подумай ещё раз.')
 }]))
}
const phases=new Set(phased),playing=new Map()
function animate(b,count=12){
 const pos={...b.location},dim=b.dimension,key=[dim.id,pos.x,pos.y,pos.z].join('/'),id=b.typeId
 if(playing.has(key)){playing.delete(key);b.setPermutation(b.permutation.withState('moroz:phase',0));return}
 const token={}
 playing.set(key,token)
 function next(i){
  if(playing.get(key)!==token)return
  try{
   const o=dim.getBlock(pos)
   if(!o||o.typeId!==id||i>=count){
    playing.delete(key)
    if(o?.typeId===id)o.setPermutation(o.permutation.withState('moroz:phase',0))
    return
   }
   o.setPermutation(o.permutation.withState('moroz:phase',1+i%3))
   later(()=>next(i+1),id==='moroz:retro_tv'?12:6)
  }catch{playing.delete(key)}
 }
 next(0)
}
function countBirds(p,b){
 const {x,y,z}=b.location
 for(let i=0;i<8;i++)later(()=>particles(b.dimension,{x:x+.5-i*.05,y:y+1+i*.04,z:z+.45},'moroz:gold'),i*5+1)
 play(p,'mob.parrot.idle')
}
const tales=[
 ['Серебряная тропа','Заяц провёл почтальона по застывшему следу звезды. На рассвете снег скрыл дорогу, но все письма оказались под ёлкой.'],
 ['Часы у Дарьи','Мастер спрятал в курантах пряничную шестерёнку. В полночь по всей улице запахло корицей. Так в посаде придумали отмечать Новый год.'],
 ['Сон фонарщика','Старик зажёг последнюю свечу и уснул. Снегири перенесли искорки на небо, чтобы путники нашли дорогу. С тех пор над посадом танцует сияние.']
]
function readBook(p){menu(p,'Сказки посада','Выбери сказку.',tales.map(([name,story])=>[name,()=>menu(p,name,story,[['К полке',()=>readBook(p)]])]))}
function bath(p,b){
 const c=b.center()
 for(let i=0;i<16;i++)later(()=>particles(b.dimension,{x:c.x,y:c.y+.5,z:c.z},'moroz:steam'),i*3+1)
 p.addEffect('regeneration',160);stamp(p,'bath');fx(p,'kettle');info(p,'§bС лёгким паром! Восстановление на 8 с')
}
function stars(p){
 stamp(p,'star')
 if(!isTownNight()){
  info(p,'§bАся §f· Сияние видно с 19:00 до 05:00. Сейчас '+townTime()+'.')
  return
 }
 const {x,z}=p.location
 // Recheck each pulse so a time command can end the observation.
 function wave(j){
  if(!isTownNight()||p.dimension.id!=='minecraft:overworld')return
  for(let i=-10;i<=10;i++)particles(p.dimension,{x:x+2*i,y:p.location.y+19+Math.sin(i*.5+j*.55)*3,z:z-19},i%5?'moroz:aurora':'moroz:violet')
  if(j<8)later(()=>wave(j+1),17)
 }
 later(()=>wave(0),1)
 info(p,'§bПосмотри на север над горизонтом')
}
const hosts={"host_station":["station","Проводник Семён","Перрон за залом ожидания. Садись на кольцевой поезд, а на нужной остановке нажми «Присесть».","На поезд",transport],
"host_observatory":["observatory","Астроном Ася","С 19:00 до 05:00 посмотри на север, чуть выше горизонта. Там появляются ленты северного сияния.","Посмотреть на звёзды",stars],
"host_circus":["circus","Фокусник Фома","Сейчас появятся четыре символа. Запомни их по порядку!","Повторить фокус",circus],
"host_story":["story","Сказочница Ульяна","С дороги отдохни у огня. С какой сказки начнём?","Послушать сказку",readBook],
"host_melody":["melody","Музыкант Лев","У каждой улицы свой напев. А здесь можно включить любой из шести.","Выбрать мелодию",jukebox],
"host_rental":["rental","Мастер коньков Яша","Освободи слот обуви, выбери коньки и выходи на каток. Сани лучше брать снаружи.","Открыть прокат",transport],
"host_toys":["toys","Мастерица Марфа","Покажу, что мы сделали к празднику. Выбирай подарок или костюм.","Заглянуть в лавку",shop],
"host_ginger":["ginger","Пекарь Алёна","Подержи мой пряник! Упаковочный стол превратит его в подарок.","Испечь пряник",bake],
"host_citrus":["citrus","Лавочница Злата","Хочешь мандарин? Выбери его в меню и сними кожуру перед едой.","Угощения",snackShop],
"host_bath":["bath","Банщик Егор","Каменка в дальней части бани. Нажми на неё, чтобы поддать пару и восстановить здоровье.","Открыть путеводитель",guide]}
function talk(p,role,name=''){
 if(!letterAt(p,'',role,()=>ordinaryTalk(p,role,name)))ordinaryTalk(p,role,name)
}
function ordinaryTalk(p,role,name){
 if(showHost(p,role))return
 if(hosts[role]){
  const [key,title,line,call,fn]=hosts[role]
  menu(p,title,line,[[call,()=>fn(p)],['Об этом месте',()=>card(p,key)],['Кто где живёт',()=>people(p)],['Путеводитель',()=>guide(p)]])
  return
 }
 if(name==='Купчиха Агата'){
  menu(p,'Агата · гостиница «Север»','Покажу свободные комнаты. На втором этаже есть номер с игрушками и комната со звёздами.',[['Выбрать номер',()=>hotel(p)],['Лавка',()=>shop(p)],['Маршруты',()=>route(p)]])
  return
 }
 if(name==='Купчиха Варвара'){
  menu(p,'Варвара · ледяной дворец','Коснись метки у входа в лабиринт. На развилках ищи золотые звёзды.',[['Моя экспедиция',()=>maze(p)],['Лавка',()=>shop(p)],['Маршруты',()=>route(p)]])
  return
 }
 const names={ded:'Дед Мороз',sneg:'Снегурочка',postman:'Почтальон Федя',vendor:'Купчиха Агата',baker:'Пряничница Дарья',yaga:'Баба-яга',snowman:'Снеговик Морковкин',waiter:'Официант Степан',fox:'Лисёнок Огонёк',hare:'Заяц Пушок',squirrel:'Белочка Искра'}
 if(!names[role])return
 const options={
  ded:['Взгляни, сколько писем! Поможешь разнести их по посаду?','Письма и поручения',post],
  sneg:['На площади всегда найдётся занятие. Взгляни на афишу!','Сегодня на площади',events],
  postman:['Открытки разобраны. Выбери письмо для отправки.','Почтовый стол',post],
  vendor:['Приглядел подарок? У меня есть ещё и зимние наряды.','Зимняя лавка',shop],
  baker:['Попробуй мой пряник и упакуй его в подарок.','Испечь пряник',bake],
  yaga:['Справишься с загадкой — подскажу рецепт.','Загадка',riddle],
  snowman:['А снежки метать умеешь? Приходи на арену!','Афиша',events],
  waiter:['С мороза? Выбирай, что подать.','Меню',snackShop]
 }
 const [line,title,fn]=options[role]||['Хочешь взять меня на прогулку?','Питомцы',shop]
 menu(p,name||names[role],line,[[title,()=>fn(p)],['Письма и поручения',()=>post(p)],['Показать дорогу',()=>route(p)],['Путеводитель',()=>guide(p)]])
}
function sport(p){if(town(p))solo(p);else events(p)}
const actions={
 festival_board:guide,market_sign:shop,gift_exchange:events,race_start:sport,snow_fort:sport,prize_cup:sport,festival_ticket:events,
 tree_stand:addOrnament,lantern_stand:launchLamp,firework_rack:fireworks,tea_counter:snackShop,table_menu:snackShop,
 vinyl_player:jukebox,music_box:jukebox,gramophone:jukebox,telephone:p=>talk(p,'ded'),toy_train:transport,
 train_stop:p=>{if(town(p)&&boardTrain(p))stamp(p,'ride');else transport(p)},conductor_cap:transport,
 railway_bell:(p,b)=>ringStation(p,b)||fx(p,'bells'),post_horn:p=>fx(p,'bells'),desk_calendar:p=>milestones(p),fairy_books:readBook,chess,
 parcel_box:post,letter_desk:post,postcard_rack:post,mailbag:post,telescope:stars,star_map:stars,orrery:stars,
 bath_stove:bath,steam_tub:bath,bath_broom:bath,steam_bucket:bath,wash_basin:bath,
 gift_bow:shop,plush_bear:shop,ice_throne:(p,b)=>sit(p,b),rocking_chair:(p,b)=>sit(p,b),
 bath_bench:(p,b)=>sit(p,b),station_seat:(p,b)=>sit(p,b),cafe_chair:(p,b)=>sit(p,b),
 packing_desk:p=>bake(p,true),russian_oven:p=>bake(p),ginger_press:p=>bake(p),mixing_bowl:p=>bake(p),
 riddle_book:riddle,magic_cauldron:cauldron,crystal_orb:riddle,treasure_vault:maze,maze_marker:maze,
 winter_feeder:countBirds,bird_table:countBirds,bauble_box:addOrnament,
 yard_clock:p=>fx(p,'chime'),station_clock:p=>fx(p,'chime'),snow_angel:p=>p.addEffect('slow_falling',160),
 puppet_stage:circus,ticket_counter:(p,b)=>town(p)&&Math.abs(b.location.x)<=10&&b.location.z<=-92?transport(p):circus(p),juggling_clubs:circus,magician_hat:circus,striped_drum:circus,circus_ball:circus,
 tea_kettle:p=>{fx(p,'kettle');snackShop(p)},street_arch:route,trail_sign:route
}
export function handles(id){const k=id.slice(6);return id.startsWith('moroz:')&&(phases.has(k)||typeof actions[k]==='function')}
export function activate(p,b){
 if(!letterAt(p,letterSite(p,b),'',()=>ordinaryBlock(p,b)))ordinaryBlock(p,b)
}
function ordinaryBlock(p,b){
 if(showBlock(p,b))return
 const k=b.typeId.slice(6)
 if(phases.has(k)){
   animate(b,['fairy_lights','aquarium','retro_tv','snow_lamp'].includes(k)?60:13)
   play(p,'random.click');stamp(p,'toy')
 }
 if(actions[k])actions[k](p,b)
}
export function guide(p){
 const here=town(p),admin=here&&host(p)
 const arr=[
 ['Афиша · '+eventName(),()=>events(p)],['Маршруты по карте',()=>route(p)],['Задания и коллекция',()=>milestones(p)],
 ['Письма и пожелания',()=>post(p)],['Транспорт',()=>transport(p)],['Лавка и гардероб',()=>shop(p)],
 ['Чайная',()=>snackShop(p)],['Музыка и звуки',()=>jukebox(p)]
 ]
 if(here){
  arr.splice(2,0,['Кто где живёт',()=>people(p),'textures/blocks/moroz_telephone'],['Что рядом со мной?',()=>where(p),'textures/blocks/moroz_compass'])
  arr.splice(2,0,['Шесть чудес\n§8Цирк, волшебство и ремёсла',()=>programme(p,()=>guide(p)),'textures/blocks/moroz_northern_star'])
  const active=resume(p)
  if(active)arr.unshift(active)
  arr.push(['Гостиница',()=>hotel(p)])
 }
 if(admin)arr.push(['Герои · '+(actorsLive()?'гуляют':'позируют'),()=>{if(host(p)){setActorsLive(!actorsLive());guide(p)}}])
 if(here){
   arr.unshift(soloButton(p))
   arr.splice(4,0,['Жизнь посада\n§8'+townTime()+' · жители и шествие',()=>dayBook(p,events,guide),'textures/blocks/moroz_clock_tower'],letterButton(p))
 }
 menu(p,'Зимний посад · 5.4.1','§6❄ '+get(p,'flakes')+' снежинок §r· '+get(p,'collected')+'/250 блоков\n«Жизнь посада» покажет, где сейчас жители. Нажимай на таблички и предметы пустой рукой.',arr)
}
world.beforeEvents.worldInitialize.subscribe(e=>{
 e.itemComponentRegistry.registerCustomComponent('moroz:open_guide',{onUse({source}){later(()=>guide(source))}})
})
world.afterEvents.itemCompleteUse.subscribe(({source:p,itemStack:i})=>{
 if(p.typeId!=='minecraft:player')return
 if(['moroz:tula_pryanik','moroz:tea'].includes(i?.typeId))stamp(p,'tea')
 if(i?.typeId?.startsWith('moroz:food_'))stamp(p,'meal')
})
world.afterEvents.playerPlaceBlock.subscribe(e=>{if(e.block.typeId.startsWith('moroz:'))discover(e.player,e.block.typeId)})
world.afterEvents.playerInteractWithEntity.subscribe(({player:p,target:t})=>{
 if(['moroz:ice_boss','moroz:thief'].includes(t.typeId)){touchOpponent(p,t);return}
 const role=actorRole(t),name=t.nameTag
 if(role&&role!=='train')later(()=>{
   const normal=()=>talk(p,role,name)
   if(!meetResident(p,t,normal))normal()
 })
})
system.runInterval(()=>{
 for(const p of world.getAllPlayers())if(town(p))guard(()=>{registerHost(p);if(!get(p,'book_given'))init(p)})
},60)

configure({
 hut:riddle,circus,station:transport,factory:p=>bake(p),toys:shop,post,ginger:p=>bake(p),sweets:snackShop,
 bath:p=>{
  const stove=p.dimension.getBlock({x:-85,y:64,z:-47})
  if(stove?.typeId==='moroz:bath_stove')bath(p,stove)
 }
})

configureLetter(card,events,guide)
