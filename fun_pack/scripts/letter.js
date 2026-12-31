// Each chapter is saved on its reader. No quest items occupy the inventory on the way.
import {world,ItemStack} from '@minecraft/server'
import {get,put,menu,msg,play,later,town,dist,guard} from './common.js'
import {townTime} from './clock53.js'
import {places} from './town51.js'

const key='midnight_letter', title='Последнее письмо до полуночи'
const icon='textures/items/moroz_midnight_locket'
const art=id=>'textures/blocks/moroz_'+id
// The guide supplies its own navigation callbacks. The clock can finish the story
// even when nobody has opened a form since the server restarted.
let routes,programme,book
export function configureLetter(card,events,guide){routes=card;programme=events;book=guide}
const chapters=[
 null,
 {place:'post',role:'postman',name:'Федя',task:'Найти письмо Вари',object:'почтовый стол',bounds:[-34,-17,-93,-78]},
 {place:'factory',role:'baker',name:'Дарья',task:'Испечь знак для папы',object:'пряничный пресс',bounds:[-66,-47,-94,-78]},
 {place:'toys',role:'host_toys',name:'Марфа',task:'Собрать фонарь',object:'резной стол под вывеской',bounds:[45,58,32,44]},
 {place:'hut',role:'yaga',name:'Баба-яга',task:'Разбудить огонёк',object:'метлу (X −83 Z −3)',bounds:[-94,-79,-10,5]},
 {place:'station',role:'host_station',name:'Семён',task:'Отправить письмо',object:'билетную кассу',bounds:[-16,17,-116,-93]},
 {place:'tree',task:'Зажечь фонарь у ёлки'}
]
const motifs=[
 {shape:'звезду',mark:'Звезда',color:'золотой',flavor:'мёд',light:'янтарный',train:'Янтарь',icon:'star_lamp'},
 {shape:'снежинку',mark:'Снежинка',color:'белой',flavor:'сахарную пудру',light:'серебряный',train:'Иней',icon:'crystal_tree'}
]
function read(p){
 const data=get(p,key,'')
 return data?JSON.parse(data):{rev:0,step:0,part:0,pattern:0,last:0,done:0,pending:false}
}
function save(p,s){
 s.rev++
 put(p,key,JSON.stringify(s))
}
function inside(p,c){
 const [x0,x1,z0,z1]=c.bounds,{x,y,z}=p.location
 return x>=x0-1&&x<x1+2&&z>=z0-1&&z<z1+2&&y>=62&&y<=68
}
function atTree(p){return dist(p,0,0)<=18&&p.location.y>=62&&p.location.y<=76}
function destination(c){
 if(c.place==='tree')return 'Подойди к главной ёлке, X 0 Z 0. Оставайся в пределах 18 блоков на площади до двенадцатого удара.'
 const v=places[c.place]
 return v.title+' · вход X '+v.x+' Z '+v.z+'. Нажми пустой рукой на '+c.object+' или поговори с жителем ('+c.name+').'
}
// The player can move, cancel, reconnect or hear the last stroke with a menu open.
function show(p,s,heading,text,rows,local=false){
 const rev=s.rev
 menu(p,heading,text,rows.map(([label,fn,image])=>[label,()=>{
   if(!town(p))return
   if(read(p).rev!==rev){journal(p);return}
   if(local&&!inside(p,chapters[s.step])){msg(p,destination(chapters[s.step]));return}
   fn()
 },image]))
}
function route(p,c){
 routes(p,c.place,()=>journal(p),c.task+'\n'+destination(c))
}
function chime(p,pitch=1){
 if(get(p,'fx',true))play(p,'random.orb',.45,pitch)
}
function next(p,s,reply){
 s.step++;s.part=0
 save(p,s);chime(p,1+s.step*.08)
 const c=chapters[s.step]
 msg(p,'§e'+reply+'§r\n'+destination(c))
 journal(p,reply)
}
function cancel(p,s){
 show(p,s,'Вернуть конверт Феде?','Текущий путь придётся начать заново. Уже полученный медальон и другие поручения сохранятся.',[
   ['Продолжить путь',()=>journal(p)],
   ['Вернуть письмо',()=>{
     s.step=0;s.part=0
     save(p,s)
     msg(p,'Федя убрал письмо в ящик. Начать заново можно из путеводителя.')
   }]
 ])
}
function ending(p,s){
 const m=motifs[s.last]
 show(p,s,'Медальон «До полуночи»','§6'+p.name+', с Новым годом!§r\n\n«Я узнала его ещё на перроне. На фуражке снег, а в руке пряник. Мы разломили '+m.shape+' пополам и загадали одно желание на двоих. Спасибо за свет!»\n§3Варя§r\n\n«Пусть и у тебя в окне всегда горит огонёк. Домой ведь легче идти, когда знаешь, что тебя ждут».\n§cДед Мороз§r',[
   ['К моему письму',()=>journal(p),icon],['Закрыть',()=>{}]
 ])
}
function deliver(p,s){
 if(!s.pending||read(p).rev!==s.rev)return
 const ok=guard(()=>{
   const bag=p.getComponent('minecraft:inventory')?.container
   if(!bag||bag.emptySlotsCount===0)return false
   const it=new ItemStack('moroz:midnight_locket',1)
   it.keepOnDeath=true
   it.setLore(['§6Память о двенадцатом ударе','§b'+p.name,'§7Используй, чтобы прочитать письмо.'])
   return !bag.addItem(it)
 })
 if(!ok){
   msg(p,'§eФедя хранит твой медальон. §rОсвободи ячейку и нажми «Забрать медальон» в разделе «Последнее письмо» путеводителя.')
   return
 }
 s.pending=false;save(p,s)
 msg(p,'§6Медальон «До полуночи» теперь у тебя! §rВозьми его в руку и используй, чтобы прочитать ответ Вари.')
 chime(p,1.42)
}
export function letterMidnight(people){
 // Called by the shared festival at stroke 12 only. A station bell never reaches here.
 for(const p of people)guard(()=>{
   if(!town(p))return
   const s=read(p)
   if(s.step!==6)return
   if(!atTree(p)){
     msg(p,'§6Семён §r· Не увидел фонаря у ёлки. Письмо со мной! Жду тебя у ёлки на следующий бой курантов.')
     return
   }
   s.last=s.pattern;s.step=0;s.part=0;s.done++;s.pending=s.done===1
   save(p,s)
   msg(p,'§6Варя §r· Папа! Я здесь! Видишь '+motifs[s.last].light+' огонёк?')
   msg(p,'§cДед Мороз §r· '+p.name+', с Новым годом! Письмо дошло, и Варин папа успел к ёлке. Спасибо тебе, мой добрый почтальон!')
   if(s.pending)deliver(p,s)
   else msg(p,'В медальоне новое письмо Вари. Его можно перечитать и в путеводителе.')
 })
}
export function letterButton(p){
 const s=read(p)
 const sub=s.pending?'Забрать медальон':s.step?s.step+'/6 · '+chapters[s.step].task:s.done?'Ответ Вари · пройти ещё раз':'Сказка до полуночи'
 return ['Последнее письмо\n§8'+sub,()=>journal(p),icon]
}
function journal(p,note=''){
 if(!town(p))return
 const s=read(p),c=chapters[s.step]
 const rows=[]
 let body=''
 if(!c){
   if(s.done)body='Варя встретила папу у ёлки. В медальоне лежит письмо с её ответом.'
   else body='«Уже стемнело, а папин поезд всё не идёт. Если в метели зажечь наш огонёк, он найдёт дорогу к ёлке».\n§3Варя§r\n\nНа почте осталось одно письмо. Вместе с пятью жителями доведи его до адресата. На двенадцатом ударе курантов тебя ждёт медальон.'
   if(s.pending){
     body+='\n\nФедя хранит твою награду. Нужна одна свободная ячейка.'
     rows.push(['Забрать медальон',()=>deliver(p,s),icon])
   }
   if(s.done)rows.push(['Прочитать ответ',()=>ending(p,s),icon])
   if(!s.pending){
     if(s.done)body+='\nМожно выбрать другой узор. Медальон выдаётся один раз.'
     rows.push([s.done?'Пройти ещё раз':'Взяться за письмо',()=>next(p,s,'Федя · Скорее на почту, помоги разобрать конверты!'),art('letter_desk')])
   }
 }else{
   body=(note?'§3'+note+'§r\n\n':'')+'§6'+s.step+'/6 · '+c.task+'§r\n'+destination(c)
   if(s.step>=3)body+='\nПечать · '+motifs[s.pattern].mark+'   /   Свет · '+motifs[s.pattern].light
   if(s.step===3&&s.part)body+='\nСборка фонаря · '+s.part+'/3'
   if(s.step===6){
     body+='\n\nЧасы посада · '+townTime()+'\nПо расписанию шествие начинается в 23:00. Дождись общего «Боя курантов» из афиши. Если опоздаешь, приходи на следующий бой.'
     if(atTree(p))body+='\n§2Ты на месте. Фонарь зажжётся сам!§r'
   }
   rows.push(['Показать дорогу\n§8'+places[c.place].title,()=>route(p,c),art(places[c.place].icon)])
   if(s.step===6)rows.push(['Открыть афишу',()=>programme(p),art('station_clock')])
   rows.push(['Отказаться от поручения',()=>cancel(p,s)])
 }
 rows.push(['← Путеводитель',()=>book(p)])
 show(p,s,title,body,rows)
}
function choice(p,s,prompt,answers,correct,hint,success){
 const c=chapters[s.step]
 const rows=answers.map((answer,i)=>[answer,()=>{
   if(i===correct){success();return}
   show(p,s,c.name+' · Подсказка',hint,[['Попробовать снова',()=>work(p,s)],['К письму',()=>journal(p)]],true)
 }])
 rows.push(['К письму',()=>journal(p)])
 show(p,s,c.name+' · '+c.task,prompt,rows,true)
}
function work(p,s){
 const m=motifs[s.pattern]
 switch(s.step){
   case 1:
     choice(p,s,'«Варя нарисовала на конверте папину работу. Он ведёт поезд, а на его фуражке две золотые полоски. Найдёшь письмо?»',
       ['Паровоз · одна полоса','Сани · две полосы','Паровоз · две полосы'],2,
       'Проверь и рисунок, и число полосок на фуражке.',
       ()=>next(p,s,'Федя · Вот оно! Внутри просьба. «Папа, я у ёлки. Ищи огонёк в форме нашего любимого пряника».'))
     break
   case 2:
     if(!s.part){
       show(p,s,'Дарья · Форма для пряника','«Семья Вари каждый год печёт два пряника. Один отдадим машинисту, второй станет образцом для фонаря. Какой узор отпечатать?»',
         motifs.map((v,i)=>[v.mark+' в '+v.color+' глазури',()=>{
           s.pattern=i;s.part=1;save(p,s);chime(p);work(p,s)
         },art(v.icon)]),true)
     }else{
       choice(p,s,'«На '+m.shape+' нужна глазурь '+(s.pattern?'белая, как снег':'золотая, с пасеки')+'. Что добавим в миску?»',
         ['Мёд','Смородину','Сахарную пудру'],s.pattern?2:0,
         'Попробуй добавить '+m.flavor+'.',
         ()=>next(p,s,'Дарья · Готово! Один пряник в конверт, второй покажи Марфе.'))
     }
     break
   case 3:{
     const actions=['Поставить стекло','Вырезать узор','Согнуть ободок']
     const order=[2,1,0]
     const progress=order.slice(0,s.part).map(i=>'§2✓ '+actions[i]+'§r').join('\n')
     choice(p,s,'«Сначала делаем круг из жести. На ободке вырежи '+m.shape+', а стекло вставь последним».\n\n'+progress+'\nШаг '+(s.part+1)+' из 3.',
       actions,order[s.part],'Стекло может лопнуть под резцом. Сначала ободок, потом узор, в конце стекло.',
       ()=>{
         if(s.part===2){next(p,s,'Марфа · Вьюга гасит любую свечу. Попроси у Яги живой огонь.');return}
         s.part++;save(p,s);chime(p,1+.15*s.part);work(p,s)
       })
     break
   }
   case 4:
     choice(p,s,'«Знаю я слово, от которого огонь проснётся. Кот Баюн запрятал его в начале каждой строки».\n\nСнег занёс порог.\nВетер стих за дверью.\nЕль качнула веткой.\nТише, спит метель.',
       ['Снег','Свет','Ветер'],1,'Прочти первые буквы четырёх строк сверху вниз.',
       ()=>next(p,s,'Баба-яга · Ух, какой '+m.light+' огонёк! На вокзал теперь. Семён знает, как передать письмо.'))
     break
   case 5:
     choice(p,s,'«Машинист ведёт экспресс „'+m.train+'“. Жду его за пять минут до полуночи. Куда отправить конверт?»\n\n§3Почтовая ведомость§r\nI   · 23:50 · Янтарь\nII  · 23:55 · Иней\nIII · 23:55 · Янтарь',
       ['Путь I','Путь II','Путь III'],s.pattern?1:2,
       'Ищи «'+m.train+'» в строке с временем 23:55. Это расписание из письма, часы ждать не нужно.',
       ()=>next(p,s,'Семён · Письмо доставлю в кабину. А ты неси фонарь к ёлке!'))
 }
}
// Intercept only the current stop, only on the map. Offer the ordinary activity
// in the same form without starting or stopping any shared performance.
export function letterAt(p,place,role,ordinary){
 if(!town(p)||(!place&&!role))return false
 const s=read(p),c=chapters[s.step]
 if(!c?.bounds||(c.place!==place&&c.role!==role)||!inside(p,c))return false
 show(p,s,c.name+' · '+places[c.place].short,'§6'+title+'§r\n'+c.task+'. Можно вернуться позже. Письмо останется в путеводителе.',[
   ['По письму · '+s.step+'/6\n§8'+c.task,()=>work(p,s),icon],
   ['Обычные дела\n§8'+places[c.place].title,ordinary,art(places[c.place].icon)],
   ['Весь путь',()=>journal(p)]
 ],true)
 return true
}
world.beforeEvents.worldInitialize.subscribe(e=>{
 e.itemComponentRegistry.registerCustomComponent('moroz:read_locket',{onUse({source:p}){
   later(()=>{
     if(!town(p)){msg(p,'Письмо можно открыть в «Зимнем посаде».');return}
     const s=read(p)
     if(s.done)ending(p,s)
     else journal(p)
   })
 }})
})
