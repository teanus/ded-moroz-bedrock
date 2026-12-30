// All routes are local to the settlement. Only the gear and free-roaming
// vehicles can be requested in a different world.
import {world, system, EquipmentSlot, ItemStack} from "@minecraft/server";
const rail=[[0, -114], [114, -114], [114, 0], [114, 114], [0, 114], [-114, 114], [-114, 0], [-114, -114]];
const nodes=rail.map(([x,z])=>({x:x+.5,y:64.01,z:z+.5}));
const stationNames=["Северный вокзал","Восточная","Южная","Западная"];
const leg=114, circumference=nodes.length*leg;
const vehicles=["sled","troika","scooter"];
const gear=["skates","skis"];
const trains=new Set(), hired=new Map();
const valid=e=>{try{return !!e&&(typeof e.isValid==="function"?e.isValid():e.isValid===true);}catch{return false;}};
const tell=(p,text)=>{try{p.onScreenDisplay.setActionBar(text);}catch{}};
const riders=e=>e.getComponent("minecraft:rideable")?.getRiders()||[];
function dispose(e){try{if(valid(e)){e.getComponent("minecraft:rideable")?.ejectRiders();e.remove();}}catch{}}
function fx(d,particle,location){try{d.spawnParticle(particle,location);}catch{}}
function sound(d,id,where,volume=.55,pitch=1){try{d.playSound(id,where,{volume,pitch});}catch{}}
const posDist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const hasTag=p=>p.dimension.id==="minecraft:overworld" && p.hasTag("moroz_town");
let warned=false;
function report(e){
    if(!warned)console.warn("Moroz. Transport: "+String(e));
    warned=true;
}
function equip(p,k){
    const equ=p.getComponent("minecraft:equippable"), bag=p.getComponent("minecraft:inventory")?.container;
    if(!equ||!bag)return false;
    const worn=equ.getEquipment(EquipmentSlot.Feet);
    if (worn){
        tell(p,worn.typeId==="moroz:"+k?"§eЭта пара уже на тебе.":"§eСначала освободи слот обуви.");
        return false;
    }
    let pair, slot=-1;
    for(let i=0;i<bag.size;i++){
        const it=bag.getItem(i);
        if(it?.typeId==="moroz:"+k){pair=it;slot=i;break;}
    }
    if(!equ.setEquipment(EquipmentSlot.Feet,pair||new ItemStack("moroz:"+k)))return false;
    if (slot>=0){
        try{bag.setItem(slot,undefined);}catch(err){equ.setEquipment(EquipmentSlot.Feet,undefined);throw err;}
    }
    tell(p,k==="skis"?"§bЛыжи · разгон на снегу":"§bКоньки · разгон на льду");
    return true;
}
export function ride(p,k){
    if(!valid(p))return false;
    let mount;
    try{
        if(gear.includes(k))return equip(p,k);
        if(!vehicles.includes(k))return false;
        if(p.getComponent("minecraft:riding") || p.isSneaking){
            tell(p,"§eСначала встань и отпусти приседание.");
            return false;
        }
        const dim=p.dimension,at=p.location,r=p.getRotation();
        const free=dim.getBlock({x:at.x,y:at.y+2,z:at.z});
        if (!free?.isAir||!p.isOnGround || p.isInWater){
            tell(p,"§eВстань на открытой ровной площадке и попробуй ещё раз.");
            return false;
        }
        const w=k==="troika" ? .84 : .36;
        for (const x of [-w,w])for(const z of [-w,w]){
            const here=dim.getBlock({x:at.x+x,y:at.y+.72,z:at.z+z});
            if(!here?.isAir && !["minecraft:snow_layer","minecraft:short_grass"].includes(here?.typeId)){
                tell(p,"§eДля транспорта нужно больше места. Встань в центре дорожки.");
                return false;
            }
        }
        mount=dim.spawnEntity("moroz:"+k,{x:at.x,y:at.y+.03,z:at.z});
        mount.setRotation({x:0,y:r.y});
        if(!mount.getComponent("minecraft:rideable")?.addRider(p)){
            dispose(mount);tell(p,"§eПосадка не удалась. Освободи площадку.");return false;
        }
        const previous=hired.get(p.id);
        if(valid(previous)&&!riders(previous).length)dispose(previous);
        hired.set(p.id,mount);
        tell(p,"§bУправление движением · нажми «Присесть», чтобы сойти");
        return true;
    } catch(err){dispose(mount);report(err);return false;}
}
const ice=new Set(["minecraft:packed_ice","minecraft:ice","minecraft:blue_ice","minecraft:frosted_ice","moroz:blue_ice","moroz:frost_bricks"]);
const snow=new Set(["minecraft:snow","minecraft:snow_layer","minecraft:powder_snow","moroz:shingle_snow"]);
function footwear(p){
    const feet=p.getComponent("minecraft:equippable")?.getEquipment(EquipmentSlot.Feet);
    if(!feet || !gear.includes(feet.typeId.slice(6)) || !feet.typeId.startsWith("moroz:") || p.getComponent("minecraft:riding"))return;
    const at=p.location;
    const floor=p.dimension.getBlock({x:at.x,y:at.y-.22,z:at.z});
    const skis=feet.typeId==="moroz:skis",surface=skis?snow:ice;
    if(!surface.has(floor?.typeId) && !(skis&&p.dimension.getBlock(at)?.typeId==="minecraft:snow_layer"))return;
    const speed=p.getEffect("speed");
    const strength=skis?2:3;
    if(!speed || (speed.amplifier<=strength && speed.duration<12))p.addEffect("speed",22,{amplifier:strength,showParticles:false});
    const v=p.getVelocity();
    if(Math.hypot(v.x,v.z)>.1){
        fx(p.dimension,"moroz:actor_snow",{x:at.x-v.x,y:at.y+.1,z:at.z-v.z});
    }
}
system.runInterval(()=>{
    for(const p of world.getAllPlayers())try{footwear(p);}catch{}
    for(const [owner,m] of hired){
        try{
            if(!valid(m)||!riders(m).length){dispose(m);hired.delete(owner);continue;}
            const v=m.getVelocity();
            if(Math.hypot(v.x,v.z)>.1){
                const at=m.location;
                fx(m.dimension,"moroz:actor_snow",{x:at.x-2*v.x,y:at.y+.14,z:at.z-2*v.z});
                if(m.typeId==="moroz:troika" && system.currentTick%24===0)
                    sound(m.dimension,"random.orb",at,.16,1.78);
            }
        }catch{hired.delete(owner);}
    }
},6);
world.afterEvents.playerLeave.subscribe(({playerId})=>{
    const e=hired.get(playerId);
    if(valid(e))dispose(e);
    hired.delete(playerId);
});

// The 912-block line is a closed circuit. Each car samples its own point,
// so the two coaches follow the locomotive through all four turns.
function point(route){
    const u=(route%circumference+circumference)%circumference;
    const i=Math.floor(u/leg),fraction=u/leg-i;
    const a=nodes[i],b=nodes[(i+1)%nodes.length];
    return {x:a.x+(b.x-a.x)*fraction,y:a.y,z:a.z+(b.z-a.z)*fraction};
}
function heading(route){
    const a=point(route-1.7),b=point(route+1.7);
    return {x:0,y:Math.atan2(a.x-b.x,b.z-a.z)*180/Math.PI};
}
function stopNear(p){
    if(!hasTag(p)||Math.abs(p.location.y-64)>4)return -1;
    for(let i=0;i<nodes.length;i+=2){
        if(posDist(p.location,nodes[i])<12)return i;
    }
    const {x,z}=p.location;
    return Math.abs(x-.5)<12&&z<=-91&&z>=-115 ? 0 : -1;
}
function retire(t){
    trains.delete(t);
    for(const e of t.cars)dispose(e);
}
function spawnTrain(dim,i){
    const t={cars:[],route:i*leg,next:(i+2)*leg,station:i,until:0,moving:false,started:false,speed:0};
    try{
        for(let j=0;j<3;j++){
            const pos=t.route-4.21*j;
            const body=dim.spawnEntity(j?"moroz:coach":"moroz:train",point(pos));
            t.cars.push(body);
            body.setRotation(heading(pos));
            body.addTag("mf_train");
        }
        trains.add(t);
        return t;
    }catch(err){retire(t);report(err);return undefined;}
}
function atStation(dim,i){
    for (const t of trains)if(!t.moving&&t.station===i&&valid(t.cars[0]))return t;
    for (const t of trains)if(valid(t.cars[0])&&posDist(t.cars[0].location,nodes[i])<18)return undefined;
    return spawnTrain(dim,i);
}
export function boardTrain(p){
    if (!valid(p))return false;
    try{
        const index=stopNear(p);
        if(index<0){
            tell(p,"§eДля посадки подойди к остановке. Вокзал · 0 64 -94");return false;
        }
        if(p.getComponent("minecraft:riding")||p.isSneaking){
            tell(p,"§eСначала встань и отпусти приседание.");return false;
        }
        const t=atStation(p.dimension,index);
        if(!t){tell(p,"§eПоезд проходит станцию. Попробуй ещё раз после его отъезда.");return false;}
        const seat=t.cars[0].getComponent("minecraft:rideable");
        if(!seat?.addRider(p)){tell(p,"§eВ кабине заняты оба места. Дождись отправления.");return false;}
        tell(p,"§bОтправление через несколько секунд. Нажми «Присесть», чтобы выйти.");
        return true;
    }catch(err){report(err);return false;}
}
function drive(t){
    const e=t.cars[0];
    if(t.cars.some(c=>!valid(c))){retire(t);return;}
    const now=system.currentTick;
    const passengers=riders(e);
    if(!passengers.length){
        if(t.moving)retire(t);
        else {t.started=false;t.until=0;}
        return;
    }
    if(!t.moving){
        if(!t.started){
            t.started=true;t.until=now+70;
            sound(e.dimension,"note.chime",e.location,.85,1.3);
        }
        if(now<t.until){
            if(now%10===0)for(const p of passengers)
                tell(p,"§6"+stationNames[t.station/2]+" §f· отправление через "+Math.ceil((t.until-now)/20)+" с · присесть для выхода");
            return;
        }
        t.moving=true;
        sound(e.dimension,"note.flute",e.location,.92,.8);
        sound(e.dimension,"note.flute",e.location,.69,1.2);
    }
    // A second party may already be waiting at our destination. The empty
    // display train yields its platform. Occupied trains leave independently.
    if(t.next-t.route<17){
        for (const other of trains){
            if(other===t||!valid(other.cars[0]))continue;
            if(posDist(other.cars[0].location,point(t.next))<14){
                if(!riders(other.cars[0]).length)retire(other);
                else {
                    e.clearVelocity();
                    t.speed=0;
                    for(const p of passengers)tell(p,"§eОжидаем свободный путь");
                    return;
                }
            }
        }
    }
    const remaining=t.next-t.route;
    t.speed=Math.min(.425,t.speed+.009,Math.max(.04,Math.sqrt(remaining*.017)));
    t.route=Math.min(t.next,t.route+t.speed);
    const aim=point(t.route), here=e.location, yaw=heading(t.route);
    // Move the real locomotive by its velocity so the passengers remain
    // attached. The two unoccupied visual coaches are aligned separately.
    e.setRotation(yaw);
    e.clearVelocity();
    if(posDist(aim,here)>3||Math.abs(aim.y-here.y)>3){
        for(const p of passengers)tell(p,"§eОстановка для проверки пути. Садись на ближайшей станции.");
        retire(t);return;
    }
    const limit=v=>Math.max(-.68,Math.min(.68,v));
    e.applyImpulse({x:limit(aim.x-here.x),y:limit(aim.y-here.y),z:limit(aim.z-here.z)});
    for(let j=1;j<3;j++){
        const railAt=t.route-j*4.21;
        t.cars[j].teleport(point(railAt),{rotation:heading(railAt)});
    }
    if(now%6===0){
        const plume=point(t.route+1.07);
        fx(e.dimension,"moroz:steam",{x:plume.x,y:plume.y+2.7,z:plume.z});
    }
    if(now%11===0)sound(e.dimension,"step.wood",here,.41,now%22 ? .68 : .87);
    if(now%20===0)for(const p of passengers)
        tell(p,"§6"+stationNames[(t.next/leg/2)%4]+" §f· "+Math.ceil(remaining)+" м · присесть для выхода");
    if(t.route===t.next){
        t.station=(t.next/leg)%nodes.length;
        t.route=t.station*leg;t.next=t.route+leg*2;
        t.speed=0;t.until=now+120;t.moving=false;
        sound(e.dimension,"note.chime",aim,.81,.82);
        // Cancel residual movement on the following tick, after the last step.
        system.run(()=>{try{if(valid(e)&&!t.moving)e.clearVelocity();}catch{}});
    }
}
system.runInterval(()=>{
    for(const t of trains){
        try {drive(t);}catch(err){retire(t);report(err);}
    }
},1);
system.runInterval(()=>{
    const near=new Set();
    for(const p of world.getAllPlayers()){
        const i=stopNear(p);if(i<0)continue;
        near.add(i);
        try{atStation(p.dimension,i);}catch(err){report(err);}
    }
    for(const t of trains){
        try{
            if(!valid(t.cars[0])||(!t.moving&&!near.has(t.station)&&!riders(t.cars[0]).length))retire(t);
        }catch{retire(t);}
    }
},20);
