import {menu,msg} from './common.js'

const X=87.5, Z=-82.5, DURATION=16
const titles=['Мишка-жонглёр','Огонёк и золотое кольцо','Полёт Жар-птицы']
const {sin,cos,PI}=Math
const facing=(dx,dz)=>Math.atan2(-dx,dz)*180/PI

export function open(zone,p,c){
 const names=['Три шара над цилиндром','Лисёнок на манеже','Огненные крылья под куполом']
 const rows=titles.map((title,i)=>[title+'\n§8'+names[i],()=>{
   if(!c.inside(p)){msg(p,'Вернись к манежу, чтобы выбрать номер.');return}
   c.state.request=i
   msg(p,'Фома объявляет номер «'+title+'»!')
 }])
 rows.push(['Игра Фомы\n§8Повтори четыре символа',()=>c.original(p)])
 return menu(p,'Афиша зимнего цирка',
   'Сейчас на манеже §6«'+titles[c.state.act??0]+'»§r. Представления идут по кругу. Выбери номер, и Фома начнёт его для всех зрителей.',rows)
}

function juggle(c,t,finale){
 const x=X+1.4*sin(t*PI/6)
 c.prop('bear','circus_bear',x,64,Z,-14*sin(t*PI/3))
 if(finale)c.fx('gold',x,67.2,Z+.55)
}

// A two-metre aperture. The fox's centre passes through it at the apex of each leap.
function leap(c,t,finale){
 const a=t*PI/2
 const distance=3.7*sin(a), y=2.16+.45*sin(a/2)**2
 // Tilt the whole run towards the door to reveal the aperture from the entrance.
 const angle=36+13*sin(a/2), theta=angle*PI/180
 const x=X+distance*cos(theta), z=Z+distance*sin(theta)
 c.prop('hoop','circus_ring',X,64+y,Z,angle)
 c.prop('fox','actor:fox',x,64+(y-.4)*cos(a)**2,z,
   angle+facing(cos(a),.17),16*sin(2*a))
 if(Math.abs(distance)<1.3)c.fx('gold',x,64+y,z)
}

function flight(c,t,finale){
 // Bank through a figure eight, climbing to the lanterns before the curtain call.
 const a=t*PI/4, x=3.55*sin(a), z=2.35*sin(2*a)
 const y=66.5+3*(1-cos(a))+.5*sin(2*a)
 c.prop('phoenix','firebird',X+x,y,Z+z,facing(3.55*cos(a),4.7*cos(2*a)),-15*sin(a))
 c.fx('gold',X+x,y,Z+z)
 if(finale)c.fx('minecraft:endrod',X+x,y+.5,Z+z)
}

const acts=[juggle,leap,flight]
export function tick(zone,c){
 const s=c.state
 if(s.start===undefined || s.request!==undefined || c.t-s.start>=DURATION){
   s.act=s.request??(((s.act??-1)+1)%acts.length)
   s.start=c.t
   delete s.request
   s.beat=-1
   c.announce('§6Фома §f✦ На манеже «'+titles[s.act]+'»!')
   c.sound('random.levelup',X,65,Z,.4,1.15)
 }
 const t=c.t-s.start, finale=t>=14, beat=Math.floor(5*t)
 c.host('host_circus',85.5,64,-74.5,t<2?0:-165,t<2||finale?'wave':'idle')
 for(const side of [-1,1])for(const row of [-1,1]){
   c.prop('box'+side+'_'+row,'circus_guests',X+side*8,
     65+(finale ? .22*Math.abs(sin(8*t+row)) : 0),Z+row*.85,side*90)
 }
 acts[s.act](c,t,finale)
 if(s.beat===beat)return
 s.beat=beat
 if(s.act===1&&beat>0&&beat%10===0)c.sound('random.orb',X,66,Z,.45,1.25)
 if(beat===70)c.sound('firework.blast',X,69,Z,.35,1.25)
 if(finale||beat%4===0){
   for(const side of [-1,1]){
     const a=beat*PI/10
     c.fx(finale?'gold':'minecraft:endrod',X+side*4.6*cos(a),finale?67+sin(a):64.3,Z+side*4.6*sin(a))
   }
 }
}
