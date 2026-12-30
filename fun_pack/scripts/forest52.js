import {menu,msg} from './common.js'

const {sin,cos,PI}=Math
const facing=(dx,dz)=>Math.atan2(-dx,dz)*180/PI
const ease=x=>.5-.5*cos(PI*Math.max(0,Math.min(1,x)))
const variants={hut:['Рябиновый огонёк','Северное сияние'],bath:['Берёзовый пар','Хвойный пар']}

// One shared performance per room. Friends can join a round in progress.
export function open(zone,p,c){
 const s=c.state,hut=zone==='hut'
 const join=variant=>{
   if(!c.inside(p)){msg(p,hut?'Загляни в избушку.':'Возвращайся в баню.');return}
   if(!s.round)s.round={variant,guests:new Set(),from:s.progress??0}
   s.round.guests.add(p.id)
   msg(p,'§e'+variants[zone][s.round.variant]+' §f· '+(hut?
    'Смотри на котёл. Баюн уже несёт рябину!':'Иди за Егором к каменке. Садись на свободный полок.'))
 }
 const choices=s.round?[[ 'Присоединиться\n§8'+variants[zone][s.round.variant],()=>join(s.round?.variant??0) ]]:
   variants[zone].map((name,i)=>[name+'\n§8'+(hut?'Позвать Баюна':'Пойти с Егором'),()=>join(i)])
 choices.push([hut?'Загадка Бабы-яги\n§8Ягоды и сахар для зелья':'Поддать пару\n§8Восстановить здоровье',()=>{
   if(c.inside(p))c.original(p)
 }])
 return menu(p,hut?'Баба-яга и кот Баюн':'Банщик Егор',
   hut?'«У меня и кот летает, и ложка сама пляшет. Какой огонь зажжём под Новый год?»\n\nДосмотри колдовство до конца и получишь морс. Для зелья скорости реши загадку и нажми на котёл.':
   '«Кому берёзки, кому ёлочки? Шапку на макушку, да поближе к каменке!»\n\nСправа парная, слева купель. После пара Егор угостит тебя сбитнем.',choices)
}

function hut(c,t,n,variant,show){
 const x=-89.5,z=-2.5
 const color=variant?'mint_mote':'ruby'
 // Bayun carries rowan from the windowsill. The witch turns to meet him
 // before leaning over the cauldron. The spoon stays inside the 13 px rim.
 const start=show?.from??0
 const u=start+(1-start)*ease((t-.6)/3.3)-ease((t-9)/4)
 c.state.progress=u
 const bx=-82.8-6.01*u,bz=-4.2+1.19*u
 const by=64.88+.61*u+.5*sin(u*PI)+.088*sin(t*PI)
 c.prop('bayun','bayun',bx,by,bz,t>9&&t<13?-72:118+43*u,6*sin(t*PI))
 c.prop('dry','herbs',-89.5,67,-5.5)
 c.prop('dry2','herbs',-83.5,67,-5.5)
 c.prop('caps','toadstools',-92.5,64,-6.5,152)
 c.prop('caps2','toadstools',-81.5,64,-8.5,-87)
 c.host('yaga',x+.31*(1-u),64,z+1.09,128+52*u+6*sin(t*3)*u,t<3?'wave':t<10?'work':'idle')
 if(t<4.9){
   const drop=ease((t-3.9))
   c.prop('berries','rowan',bx+(x-bx)*drop,by-.23+(64.59-by+.23)*drop,bz+(z-bz)*drop,t*150)
 }
 const spin=t*4.4
 if(t>=4.9&&t<10.5){
   const lift=.29*(1-ease((t-4.9)*2))+.44*ease((t-9.7)*1.25)
   c.prop('spoon','forest_spoon',x+.156*cos(spin),64.59+lift,z+.156*sin(spin),90-t*252,23)
 }
 if(n%4===0)c.fx('lilac_mote',x+.18*cos(spin),64.75,z+.18*sin(spin))
 if(t>1&&t<12&&n%3===0)c.fx(color,bx,by-.08,bz)
 if(t>=5&&t<10){
   const y=64.72+(t-5)*.32
   for(const sign of [-1,1]){
     c.fx(sign===1?color:'gold',x+sign*.41*cos(spin),y,z+sign*.41*sin(spin))
   }
 }
 if(n===12)c.sound('mob.cat.meow',bx,by,bz,.53,1.15)
 if(n===49)c.sound('random.splash',x,64.7,z,.45,1.23)
 if(n===72&&show)c.announce('§dБаба-яга §f· Ложка, ложка, повернись, зимний лес, в котле зажгись!')
 if(n===99)c.sound('moroz.fx.chime',x,65,z,.48,variant?1.36:1.03)
 if(t>=9.9&&t<11.4){
   // Five-point star reflected over the cauldron, or an aurora curtain.
   const angle=(n-99)*4*PI/5
   for(let i=0;i<3;i++){
     const a=angle+i*2*PI/5
     if(variant)c.fx(i===1?'ice':'mint_mote',x+sin(a)*1.3,66.12+.34*sin(t*5+a),z+.33*cos(a))
     else c.fx(i===1?'gold':color,x+.91*sin(a),65.84+.91*cos(a),z-.37)
   }
 }
}

function bath(c,t,n,variant,show){
 c.prop('bather1','bather_birch',-86.5,64,-50.5,-90)
 c.prop('bather2','bather_tea',-81.5,64,-49.5,90)
 c.prop('rack1','birch_rack',-86.5,67,-50)
 c.prop('rack2','birch_rack',-81.5,67,-50)
 // The bath attendant walks through the open centre of the arch, turns
 // towards the bucket, takes a scoop and pours water on the stones.
 const start=show?.from??0
 const u=start+(1-start)*ease(t/4.5)-ease((t-10.4)/4.5)
 c.state.progress=u
 const x=-85.5+1.39*u,z=-53.5+6.02*u
 const pour=ease((t-5)/1.55)-ease((t-7.65)/1.45)
 const yaw=t<4.5?facing(1.39,6.02):t<10.4?-31+61*pour:167
 c.host('host_bath',x,64,z,yaw,t>=4.5&&t<9.1?'work':t>=9.1&&t<10.4?'wave':'idle')
 if(t>=4.5&&t<9.1){
   c.prop('scoop','bath_dipper',-83.5-pour,64.66+.56*pour,-46.83,-39+67*pour,35*pour)
 }
 if(n%8===0){
   c.fx('steam',-84.5,65,-46.5)
   c.fx('steam',-92.3+1.5*cos(t),64.03,-50.07+1.5*sin(t))
 }
 if(n===45)c.sound('random.splash',-83.5,65,-46.5,.44,1.26)
 if(n===61){
   c.sound('moroz.fx.kettle',-84.5,65,-46.5,.61,.92)
   if(show)c.announce(variant?'§aЕгор §f· Вдохни поглубже. Чуешь, как в ельнике после снега?':
     '§6Егор §f· Пар до потолка, а пахнет июньской берёзой!')
 }
 if(t>=6.1&&t<10.6){
   if(t<7.7)c.fx('tea_drop',-84.5,65.24,-46.5)
   const d=(t-6.1)
   c.fx('steam',-84.5+.56*sin(5*t),65.02+.18*d,-46.5-.97*d)
   if(n%2===0)c.fx(variant?'mint_mote':'gold',-84.5+1.39*cos(5*t),65.65+.17*d,-46.5-d)
 }
}

export function tick(zone,c){
 const s=c.state,show=s.round
 if(show&&show.start===undefined){
   show.start=c.t
   s.start=c.t
 }
 const t=(c.t-(s.start??0))%16, n=Math.round(t*10)
 const variant=show?.variant??Math.floor((c.t-(s.start??0))/16)%2
 if(zone==='hut')hut(c,t,n,variant,show)
 else bath(c,t,n,variant,show)
 if(show&&c.t-show.start>=11.5){
   delete s.round
   for(const p of c.players){
     if(!show.guests.has(p.id)||!c.inside(p))continue
     const steam=zone==='bath'
     if(steam)c.original(p)
     if(c.offer(p,steam?'food_sbiten':'food_mors',1,60)){
       msg(p,steam?'§6Егор §f· С лёгким паром! Держи пряный сбитень.':
         '§dБаба-яга §f· Звёзды в небо, морс в кружку. Держи, пока тёплый!')
     }
   }
 }
}
