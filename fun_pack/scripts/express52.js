import {menu, msg, get, info} from './common.js'

const clamp = a => Math.min(1, Math.max(0,a))
const between = (frame,start,end) => clamp((frame-start)/(end-start))
const ornaments = {snowflake:'Снежинка',holly:'Рябина'}

// The physical press and the line use the same 60-second allowance.
// Orders belong to the active scene. No delayed closures hold player objects.
function order(c,p,pattern) {
    if (!c.inside(p)) return
    const s=c.state
    const left=Math.ceil((get(p,'cd_press')-Date.now())/1000)
    if (left>0) return info(p,'§eСледующий пряник через '+left+' с')
    if (!s.batch) {
        s.origin=s.frame ?? Math.round(c.t*10)
        s.batch={pattern,workers:new Set()}
    }
    if ((s.frame??s.origin)-s.origin>=78)
        return info(p,'§eПартия уже на выдаче. Закажи следующую через пару секунд.')
    s.batch.workers.add(p.id)
    msg(p,'Дарья: «'+ornaments[s.batch.pattern]+'»! Смотри на ленту слева от входа. Останься в цехе до звонка.')
}

function stationMenu(p,c) {
    const train=c.train()
    const status=train && Math.abs(train.x-.5)<.45 && Math.abs(train.z+113.5)<1
        ? '§aСостав у перрона' : '§bЖдём состав'
    return menu(p,'Северный вокзал',status+
        '\n§rКольцевой экспресс идёт на Восточную, Южную и Западную. Для посадки нажми на знак у путей или открой меню транспорта. Чтобы выйти, присядь.',[
        ['На поезд и другой транспорт',()=>{if(c.inside(p)) c.original(p)}],
        ['Зажечь путевые огни',()=>{
            if (!c.inside(p)) return
            const s=c.state
            if(s.frame < s.lights+55) return
            s.lights=s.frame??Math.round(c.t*10)
            c.sound('note.chime',.5,66,-108.5,.65,1.4)
            msg(p,'Семён: гляди на перрон! Огоньки побегут в сторону Восточной.')
        }]
    ])
}

export function open(zone,p,c) {
    if(zone==='station') return stationMenu(p,c)
    const current=c.state.batch
    return menu(p,'Пряничная фабрика',
        'Выбери узор. Дарья поставит тесто на ленту, пресс опустится, печь подрумянит корочку. Когда прозвенит звонок, получишь пряник. Его можно съесть или отнести за пресс к упаковочному столу.',
        current ? [['Присоединиться · '+ornaments[current.pattern],()=>order(c,p,current.pattern)]] :
        [['Белая глазурь · Снежинка',()=>order(c,p,'snowflake')],
         ['Ягоды и листья · Рябина',()=>order(c,p,'holly')]])
}

function station(c) {
    const {t,state:s}=c
    const f=s.frame
    c.prop('southFace','chimes',.5,79.5,-90.74,0)
    c.prop('northFace','chimes',.5,79.5,-110.26,180)
    if(f>0 && f%600===0) c.sound('moroz.fx.chime',.5,68,-97,.55,.93)
    const train=c.train()
    const here=train && Math.abs(train.z+113.5)<1.5 && train.x>0 && train.x<21
    const departing=here && train.x>.76 && train.x>s.lastX+.002
    if(departing && !s.departing && train.x<4) {
        s.lights=f
        c.sound('note.chime',.5,68,-109,.5,.85)
    }
    s.departing=!!departing
    s.lastX=here ? train.x : undefined
    if(departing) {
        for(const side of [-1,1]) {
            c.fx('gold',train.x-1,64.4,train.z+side*1.25)
            if(f%3===0) c.fx('ice',train.x-6,65+Math.sin(t*4+side),train.z+side*1.3)
        }
    }
    // A light wave under the roof, outside the clearance envelope.
    const age=f-s.lights
    if(age>=0 && age<55) {
        const x=-16+age*.6
        c.fx('gold',x,66.2+Math.sin(age*.45),-110.5)
        c.fx('ice',x,68+Math.sin(age*.45+1.57),-116.5)
        if(age%6===0) c.fx('mint_mote',x,69.2,-113.5)
    }
    if(f%6===0) {
        const a=t*.61
        c.fx('gold',.5+5*Math.sin(a),79.5+5*Math.cos(a),-90.8)
    }
    c.prop('board','departures',.5,66.875,-104.5)
    const step=f%220
    const along=between(step,30,96)-between(step,132,198)
    const walk=(step>30&&step<96)||(step>132&&step<198)
    c.host('host_station',-1.35,64,-96.5-9.6*along,step<30||step>=132 ? 0 : 180,
           walk ? 'stride' : departing || step<12 ? 'wave':'idle')
    c.prop('waiting','traveller',-5.4,64,-108.52,departing?-140:175)
    c.prop('holiday','tourist',6.5,64,-109.45,departing?-165:138)
    c.prop('kiosk','tourist',-4.9,64,-97.55,13)
    const hop=Math.abs(Math.sin(t*3))
    c.prop('bunny','actor:hare',-4.35,64+hop*.12,-108.59,160+Math.sin(t*.6)*27)
}

function bakery(c) {
    const s=c.state
    const elapsed=s.frame-(s.origin??0)
    const f=elapsed%110
    if (s.batch && elapsed>=110) delete s.batch
    const pattern=s.batch?.pattern??(Math.floor(elapsed/110)%2?'holly':'snowflake')
    const press=between(f,20,25)-between(f,27,33)
    const x=-59.5
    // The dough first stops under the die, traverses the oven, then receives icing.
    const z=-81.5-2*between(f,1,20)-4*between(f,32,78)
    c.prop('line','tula_line',x,65,-84.5)
    c.prop('die','tula_press',x,65,-83.5)
    c.prop('stamp','tula_stamp',x,65.67-.36*press,-83.5)
    c.prop('oven','tula_oven',x,65,-85.5)
    if (f<96) {
        const key=f<24?'dough':f<55?'blank':f<72?'crust':pattern
        c.prop('biscuit','tula_'+key,x,65.16,z)
    } else {
        c.prop('wrapped','block:gift_berry',x,65.16,-87.5-(f-96)*.14)
    }
    if(f===1) c.sound('step.wood',x,65,-81.5,.32,.8)
    if(f===25) {
        c.fx('actor_snow',x,65.35,z)
        c.sound('random.anvil_land',x,65,z,.09,1.45)
    }
    if(f%8===0) c.fx('steam',x,66.9,-85.5)
    if(f===50) c.sound('random.fizz',x,66,z,.25,1.35)
    if(f>=66&&f<=76) c.fx(pattern==='snowflake'?'ice':'ruby',x,65.5,z)
    if(f===78) c.sound('note.chime',x,66,z,.52,1.5)
    if(f===96) c.fx('gold',x,65.7,-87.5)
    const back=between(f,80,109)
    const walking=f<20 || f>32 && f<78 || f>80
    c.host('baker',-58.42,64,z+back*6,walking ? (back>0 ? 0 : 180) : 90,
           walking?'stride':'work')
    if (!s.batch) return
    const workers=s.batch.workers
    for (const p of c.players) {
        if (!workers.has(p.id) || !c.inside(p)) continue
        if (f<78) {
            if(f%12===0) info(p,'§6Дарья §f· '+(f<20?'Кладём тесто':f<36?'Печатаем узор':f<64?'Выпекаем в печи':'Наносим глазурь'))
        } else {
            workers.delete(p.id)
            if(c.offer(p,'tula_pryanik',1,60)) {
                msg(p,'§6Дарья §f· Пряник готов! Упаковочный стол под красным бантом за прессом превратит его в подарок.')
            }
        }
    }
}

export function tick(zone,c) {
    c.state.frame=Math.round(c.t*10)
    if(zone==='station') station(c)
    else if(zone==='factory') bakery(c)
}
