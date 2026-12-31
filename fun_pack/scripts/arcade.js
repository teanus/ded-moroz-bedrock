import {menu,town,get,put,credit,play} from './common.js'

// Every board lives only as long as its own chain of forms. No global round,
// player references in timers or subscriptions to the festival scheduler.
const item=id=>'textures/items/moroz_'+id
/** @type {[string,string,typeof lights,string][]} */
const games=[
 ['Огни на ёлке','Запомни узор',lights,item('hat_berry')],
 ['Заказ Дарьи','Угадай три угощения',order,item('tula_pryanik')],
 ['Склад подарков','Найди четыре пары',pairs,item('skates')]
]
const best=(p,id)=>get(p,'arcadeBest'+id,0)
function shuffle(values){
 const a=values.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
export function arcadeRows(p,back){
 return games.map(([title,caption,,icon],i)=>[
  title+'\n§8'+caption+' · '+best(p,i)+'/100',()=>start(p,back,i),icon
 ])
}
function start(p,back,i){
 if(!town(p))return
 const [title,,game]=games[i]
 let done=false
 function page(body,rows){
  menu(p,title,body,[...rows,['← К играм',back]].map(([text,action,icon])=>
   [text,()=>{if(!done&&town(p))action()},icon]))
 }
 function finish(won,score,summary){
  if(done)return
  done=true
  const before=best(p,i),key='arcadeNext'+i,now=Date.now()
  const wait=Math.ceil((get(p,key,0)-now)/1000)
  if(score>before)put(p,'arcadeBest'+i,score)
  let prize=''
  if(won){
   if(wait>0)prize='\nНовый приз через '+wait+' с. Рекорд можно улучшить уже сейчас.'
   else{
    put(p,key,now+60000)
    credit(p,3,title)
    prize='\n§2Приз за победу · +3 ❄§r'
   }
  }
  play(p,won?'random.levelup':'random.pop',.45)
  menu(p,title,(won?'§2Победа!':'§6Попробуй ещё!')+'§r '+summary+
   '\nСчёт '+score+'/100 · '+(score>before?'новый рекорд!':'рекорд '+before)+prize,
   [['Сыграть ещё',()=>start(p,back,i)],['← К играм',back]])
 }
 game(p,page,finish)
}

function lights(p,page,finish){
 const lamps=['§c1 Красный','§92 Синий','§23 Зелёный','§64 Золотой']
 const colors=['ruby','ice','aurora','gold']
 const line=shuffle([0,1,2,3]).slice(0,3)
 let selected=0,retry=true
 const list=a=>a.map(i=>lamps[i]+'§r').join(' · ')
 function preview(missed=false){
  selected=0
  page('Узор '+(line.length-2)+'/5 · '+(retry?'есть вторая попытка':'последний шанс')+
   (missed?'\nПерепутал огни? Взгляни ещё раз.':'\nЗапомни порядок. Когда огни погаснут, зажги их по очереди.')+
   '\n\n'+list(line),[['Запомнил · погасить огни',choose]])
 }
 function choose(){
  page('Узор '+(line.length-2)+'/5 · зажги огонь '+(selected+1)+' из '+line.length+
   '\n'+(selected?list(line.slice(0,selected))+' · ?':'С какого начнём?'),
   lamps.map((lamp,i)=>[lamp,()=>{
    if(i!==line[selected]){
     if(!retry)return finish(false,Math.max(0,(line.length-3)*20+selected-10),'Верный узор\n'+list(line))
     retry=false
     play(p,'random.pop',.45)
     return preview(true)
    }
    play(p,'random.orb',.45)
    if(++selected<line.length)return choose()
    if(line.length===7)return finish(true,retry?100:90,'Все пять узоров сияют!')
    line.push(Math.floor(Math.random()*lamps.length))
    preview()
   },'textures/particle/moroz_'+colors[i]]))
 }
 preview()
}

function order(p,page,finish){
 const foods=['Мандарин','Пряник','Какао','Леденец','Медовик']
 const icons=['food_mandarin','tula_pryanik','food_cocoa','food_lollipop','food_medovik']
 const secret=shuffle([0,1,2,3,4]).slice(0,3)
 const answer=secret.map(n=>foods[n]).join(' · ')
 const history=[],tray=[]
 let closest=0
 function serve(){
  const exact=tray.filter((n,i)=>n===secret[i]).length
  const moved=tray.filter(n=>secret.includes(n)).length-exact
  if(exact===3)return finish(true,100-10*history.length,'Заказ собран! Попыток · '+(history.length+1)+'\n'+answer)
  closest=Math.max(closest,exact*15+moved*5)
  history.push(tray.map(n=>n+1).join(' ')+'   →   на месте '+exact+', переставить '+moved)
  if(history.length===6)return finish(false,closest,'Дарья ждала такой заказ\n'+answer)
  tray.length=0
  play(p,'random.pop',.45)
  choose()
 }
 function choose(){
  const rows=tray.length===3?[['Подать заказ',serve]]:foods.flatMap((name,i)=>tray.includes(i)?[]:[
   [(i+1)+' · '+name,()=>{tray.push(i);choose()},item(icons[i])]
  ])
  if(tray.length)rows.push(['Убрать последнее',()=>{tray.pop();choose()}])
  page('Попытка '+(history.length+1)+'/6 · угадай три разных угощения и их порядок.\n'+
   (history.length?'«Переставить» — угадано, но лежит не там.\n'+history.join('\n')+'\n':'')+
   '\nПоднос · '+(tray.map(n=>(n+1)+' '+foods[n]).join(' / ')||'пуст'),rows)
 }
 choose()
}

function pairs(p,page,finish){
 const names=['Коньки','Лыжи','Чай','Пряник']
 const board=shuffle([0,0,1,1,2,2,3,3])
 const found=new Set()
 let turns=0
 const label=i=>'№'+(i+1)+' · '+names[board[i]]
 function open(first=-1,note=''){
  const rows=[]
  for(let i=0;i<board.length;i++){
   if(found.has(i)||i===first)continue
   rows.push(['Коробка №'+(i+1),()=>{
    if(first<0)return open(i)
    const match=board[first]===board[i]
    turns++
    const reveal=label(first)+' и '+label(i)
    if(match){
     found.add(i);found.add(first)
     play(p,'random.orb',.45)
     if(found.size===8)return finish(true,100-10*(turns-4),reveal+'\nВсе пары собраны. Ходов · '+turns)
    }
    if(turns===10)return finish(false,found.size*5,reveal+'\nПар собрано · '+found.size/2+'/4')
    if(match)return open(-1,'Пара! '+reveal)
    page('Ход '+turns+'/10 · запомни, что где лежит.\n'+reveal,
     [['Закрыть обе коробки',()=>open()]])
   },item('midnight_locket')])
  }
  page('Ход '+(turns+1)+'/10 · пар '+found.size/2+'/4\n'+
   (first<0?(note||'Открывай по две коробки. Найди четыре пары одинаковых подарков.'):
    'Открыта '+label(first)+'. Где вторая?'),rows)
 }
 open()
}
