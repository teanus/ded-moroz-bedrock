// Winter Town residents. Only a verified town spawns the public cast automatically.
import { world, system } from "@minecraft/server";
const streets = {"train": [[0, -114], [114, -114], [114, 0], [114, 114], [0, 114], [-114, 114], [-114, 0], [-114, -114]], "postman": [-24, -84], "vendor": [88, -7], "vendor2": [50, -83], "waiter": [-50, 85], "baker": [-55, -84], "yaga": [-85, -5], "transport": [75, 31]};
const namespace = "moroz:";
const animalNames = {fox:"Лисёнок Огонёк", hare:"Заяц Пушок", squirrel:"Белочка Искра"};
const cast = [
    ["ded","Дед Мороз",[-2,-10],165,5],
    ["sneg","Снегурочка",[1,-10],195,5],
    ["snowman","Снеговик Морковкин",[4,-14],105,4],
    ["snowman","Снеговик Сугробкин",[-4,-14],-105,4],
    ["postman","Почтальон Федя",streets.postman,0,3],
    ["vendor","Купчиха Агата",streets.vendor,90,4],
    ["vendor","Купчиха Варвара",streets.vendor2,0,3],
    ["vendor","Купчиха Северина",[7,-21],90,2.5],
    ["vendor","Купчиха Любава",[-7,-29],-90,2.5],
    ["waiter","Официант Степан",streets.waiter,180,4],
    ["baker","Пряничница Дарья",streets.baker,0,3],
    ["yaga","Баба-яга",streets.yaga,180,5],
    ["fox",animalNames.fox,[5,10],130,6],
    ["hare",animalNames.hare,[-10,9],-90,5],
    ["squirrel",animalNames.squirrel,[10,-9],80,6]
,["host_station", "Проводник Семён", [-2, -97], 0, 2.1], ["host_observatory", "Астроном Ася", [-84, 41], 180, 2.1], ["host_circus", "Фокусник Фома", [85, -75], 0, 2.1], ["host_story", "Сказочница Ульяна", [-32, 31], 180, 2.1], ["host_melody", "Музыкант Лев", [41, -39], 180, 2.1], ["host_rental", "Мастер коньков Яша", [-53, 3], 180, 2.1], ["host_toys", "Мастерица Марфа", [49, 35], 180, 2.1], ["host_ginger", "Пекарь Алёна", [36, 31], 180, 2.1], ["host_citrus", "Лавочница Злата", [-42, -35], 180, 2.1], ["host_bath", "Банщик Егор", [-87, -56], 180, 2.1]].map(([role,name,coords,yaw,radius],i)=>({
    role:String(role),name:String(name),x:Number(coords[0])+.5,y:64,z:Number(coords[1])+.5,
    yaw:Number(yaw),radius:Number(radius),tag:"mf_site_"+i
}));
const roles=new Set(cast.map(a=>a.role));
const keyLive="moroz:village_live", petChoice="moroz:companion";
const valid=e=>{try {return !!e && (typeof e.isValid==="function" ? e.isValid() : e.isValid===true);}catch{return false;}};
const xyz=p=>({x:p.x,y:p.y,z:p.z});
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
const residents = new Map(), pets=new Map(), paused=new Map();
let warning=false;
function warn(err){
    if (!warning) console.warn("Moroz. Residents: "+String(err));
    warning=true;
}
function remove(e){try{ if(valid(e))e.remove(); }catch{}}
export function actorRole(entity){
    const id=entity?.typeId||"";
    if (!id.startsWith(namespace)) return undefined;
    const k=id.slice(namespace.length);
    return roles.has(k)||k==="train" ? k : undefined;
}
export function actorsLive(){return world.getDynamicProperty(keyLive)!==false;}
function mode(e,kind){
    if (!valid(e) || e.getDynamicProperty("moroz:motion")===kind) return;
    e.triggerEvent(namespace+kind);
    e.setDynamicProperty("moroz:motion",kind);
}
function stand(e,site){
    mode(e,"pose");
    e.clearVelocity();
    e.teleport(xyz(site),{rotation:{x:0,y:site.yaw}});
}
export function setActorsLive(on){
    world.setDynamicProperty(keyLive,!!on);
    paused.clear();
    for(const site of cast) {
        const e=residents.get(site.tag);
        if (!valid(e)) continue;
        try {if(on)mode(e,"walk");else stand(e,site);}catch(err){warn(err);}
    }
    // Manual summons in active chunks share the same walk/pose preference.
    for(const id of ["overworld","nether","the_end"]){
        try{
            for(const e of world.getDimension(id).getEntities({families:["moroz_guest"]})) {
                if(e.hasTag("mf_citizen") || e.hasTag("mf_companion"))continue;
                mode(e,on?"walk":"pose");
                if(!on)e.clearVelocity();
            }
        }catch(err){warn(err);}
    }
    return !!on;
}
function citizen(dim,site,on){
    let e=residents.get(site.tag);
    if (!valid(e)){
        const matches=dim.getEntities({tags:["mf_citizen",site.tag],type:namespace+site.role});
        e=matches[0];
        for(const extra of matches.slice(1))remove(extra);
        if(!e){
            e=dim.spawnEntity(namespace+site.role,xyz(site));
            if(!valid(e))return;
            e.addTag("mf_citizen");e.addTag(site.tag);
            e.nameTag=site.name;
            e.setRotation({x:0,y:site.yaw});
        }
        residents.set(site.tag,e);
    }
    if(on&&(working.has(site.role)||journeys.has(site.tag)))return;
    const here=e.location, gap=distance(here,site);
    if (!on){
        if (gap>.26 || e.getDynamicProperty("moroz:motion")!=="pose")stand(e,site);
    }else{
        if (gap>site.radius || here.y<63 || here.y>65.5){
            e.teleport(xyz(site),{rotation:{x:0,y:site.yaw}});
            e.clearVelocity();
        }
        mode(e,(paused.get(e.id)||0)>system.currentTick?"pose":"walk");
    }
}
function toss(a,b){
    if(!valid(a)||!valid(b)||a.dimension.id!==b.dimension.id)return;
    const dim=a.dimension, start=a.location, goal=b.location;
    const span=distance(start,goal);
    if(span<2 || span>18)return;
    const dx=goal.x-start.x,dz=goal.z-start.z;
    a.setRotation({x:0,y:Math.atan2(-dx,dz)*180/Math.PI});
    paused.set(a.id,system.currentTick+18);mode(a,"pose");
    const n=16;
    for(let i=1;i<=n;i++)system.runTimeout(()=>{
        try {
            if(!valid(a)||!valid(b)||!actorsLive())return;
            const t=i/n, dot={
                x:start.x+dx*t,
                y:start.y+1.43+(goal.y-start.y)*t+4*t*(1-t)*Math.min(2.7,span*.23),
                z:start.z+dz*t
            };
            // A harmless arc of powder. No vanilla projectile or combat target.
            dim.spawnParticle("moroz:actor_snow",dot);
            if(i===n){
                dim.playSound("step.snow",dot,{volume:.38,pitch:1.31});
                for(let j=0;j<5;j++)
                    dim.spawnParticle("moroz:actor_snow",{x:dot.x+Math.sin(j*1.27)*.38,y:dot.y+.04*j,z:dot.z+Math.cos(j*1.27)*.38});
            }
        }catch{}
    },i);
}
function summonPet(p,role){
    let pet;
    try{
        const dim=p.dimension;
        const {x,y,z}=p.location;
        let loc={x,y,z};
        for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
            const test={x:x+dx,y,z:z+dz};
            if(dim.getBlock(test)?.isAir && !dim.getBlock({...test,y:y-1})?.isAir){
                loc=test;break;
            }
        }
        pet=dim.spawnEntity(namespace+role,loc);
        if (!valid(pet))return false;
        pet.addTag("mf_companion");
        pet.nameTag=animalNames[role]+" · "+p.name;
        const tame=pet.getComponent("minecraft:tameable");
        if(!tame || (!tame.isTamed && !tame.tame(p)))throw new Error("Companion could not be bonded");
        mode(pet,"follow");
        pet.setDynamicProperty("moroz:keeper",p.id);
        remove(pets.get(p.id));
        pets.set(p.id,pet);
        return true;
    }catch(err){ remove(pet);warn(err);return false; }
}
export function callPet(p,role){
    if (role==="none"){
        p.setDynamicProperty(petChoice,undefined);
        remove(pets.get(p.id));pets.delete(p.id);return true;
    }
    if (!Object.prototype.hasOwnProperty.call(animalNames,role))return false;
    const old=pets.get(p.id);
    if (valid(old) && actorRole(old)===role && old.dimension.id===p.dimension.id){
        old.teleport(p.location);
        return true;
    }
    if(!summonPet(p,role))return false;
    p.setDynamicProperty(petChoice,role);
    return true;
}
function companion(p){
    const role=String(p.getDynamicProperty(petChoice)||"none");
    if(!Object.prototype.hasOwnProperty.call(animalNames,role))return;
    let pet=pets.get(p.id);
    if(!valid(pet)){
        for(const e of p.dimension.getEntities({tags:["mf_companion"],type:namespace+role})){
            if(e.getDynamicProperty("moroz:keeper")!==p.id)continue;
            if(!valid(pet)) {pet=e;pets.set(p.id,e);}else remove(e);
        }
    }
    if(!valid(pet)||pet.dimension.id!==p.dimension.id){summonPet(p,role);return;}
    if(distance(p.location,pet.location)>18)pet.teleport(p.location);
    mode(pet,"follow");
}
world.afterEvents.playerLeave.subscribe(({playerId})=>{remove(pets.get(playerId));pets.delete(playerId);});
world.afterEvents.playerInteractWithEntity.subscribe(({player,target})=>{
    if(!valid(target)||!target.hasTag("mf_citizen")||!actorsLive())return;
    try{
        if(working.has(actorRole(target))||journeys.has("mf_site_"+citizenNumber(target)))return;
        paused.set(target.id,system.currentTick+70);
        mode(target,"pose");
        const delta=player.location, from=target.location;
        target.setRotation({x:0,y:Math.atan2(from.x-delta.x,delta.z-from.z)*180/Math.PI});
    }catch(err){warn(err);}
});
world.afterEvents.entitySpawn.subscribe(({entity})=>{
    try {
        if(!valid(entity)||!roles.has(actorRole(entity)))return;
        system.run(()=>{
            try {
                if(!valid(entity)||entity.hasTag("mf_companion")||entity.hasTag("mf_citizen"))return;
                mode(entity,actorsLive()?"walk":"pose");
            }catch(err){warn(err);}
        });
    }catch{}
});
let turn=0;
system.runInterval(()=>{
    for(const [id,deadline] of paused)if(deadline<=system.currentTick)paused.delete(id);
    const guests=world.getAllPlayers(),on=actorsLive();
    for(const p of guests)try{companion(p);}catch(err){warn(err);}
    const near=guests.filter(p=>p.dimension.id==="minecraft:overworld"&&p.hasTag("moroz_town"));
    const dim=world.getDimension("overworld");
    for(const site of cast){
        try {
            const e=residents.get(site.tag);
            if(on&&journeys.has(site.tag))continue;
            if(!near.some(p=>distance(site,p.location)<(valid(e)?46:31))){
                if (valid(e))remove(e);
                residents.delete(site.tag);
                continue;
            }
            if(!dim.getBlock(xyz(site)))continue;
            citizen(dim,site,on);
        } catch(err){warn(err);}
    }
    if(!on)return;
    turn++;
    if(turn%4===0){
        const a=residents.get(cast[2].tag),b=residents.get(cast[3].tag);
        if(!journeys.has(cast[2].tag)&&valid(a)&&valid(b)&&!paused.has(a.id)&&!paused.has(b.id)){
            try{ if(turn%8===0)toss(a,b);else toss(b,a); }catch{}
        }
    }
},20);


// Take over only the named town resident. Manual summons and pets retain their usual AI.
const working=new Set()
export function poseCitizen(role,x,y,z,yaw=0,gesture='idle'){
 if(!actorsLive())return
 const site=cast.find(a=>a.role===role)
 if(!site)return
 if(journeys.has(site.tag))return
 working.add(role)
 const e=residents.get(site.tag)
 if(!valid(e))return
 try{
  const at=e.location,p={x,y,z}
  const step=Math.hypot(at.x-x,at.z-z)
  const pose=gesture==='idle'&&step>.038&&step<.6?'stride':gesture
  mode(e,pose)
  if(distance(at,p)>.012||Math.abs(e.getRotation().y-yaw)>.3){
   e.teleport(p,{rotation:{x:0,y:(yaw+540)%360-180},keepVelocity:false})
  }
 }catch(err){warn(err)}
}
export function releaseCitizen(role){
 if(!working.delete(role))return
 const site=cast.find(a=>a.role===role)
 if(!site||journeys.has(site.tag))return
 const e=residents.get(site.tag)
 if(!valid(e))return
 try{stand(e,site);if(actorsLive())mode(e,'walk')}catch(err){warn(err)}
}


// This registry owns the same transient citizens as the shop routines.
// A traveller has one entity and one home tag, including duplicate roles.
const journeys=new Map()
export function castNames(){return cast.map(s=>s.name)}
export function citizenNumber(e){
 if(!valid(e)||!e.hasTag('mf_citizen'))return -1
 return cast.findIndex(s=>e.hasTag(s.tag))
}
export function whereNow(i){
 const s=cast[i],e=residents.get(s.tag)
 if(valid(e))return e.location
 return journeys.get(s.tag)||s
}
export function choreograph(targets,guests){
 const d=world.getDimension('overworld')
 const ok=actorsLive()
 for(let i=0;i<cast.length;i++){
   const s=cast[i],next=ok&&targets[i],last=journeys.get(s.tag)
   let e=residents.get(s.tag)
   try{
     if(!next){
       if(!last)continue
       journeys.delete(s.tag)
       if(valid(e)){
         if(!guests.some(p=>distance(p.location,s)<46)){
           remove(e);residents.delete(s.tag)
         }else{
           stand(e,s)
           if(ok)mode(e,'walk')
         }
       }
       continue
     }
     journeys.set(s.tag,next)
     if(!guests.some(p=>distance(p.location,next)<(valid(e)?52:45))){
       if(valid(e))remove(e)
       residents.delete(s.tag)
       continue
     }
     const cell=Math.floor(next.x)+','+Math.floor(next.z)
     if(!valid(e)||last?.cell!==cell||system.currentTick%20<2){
       const b=d.getBlock({x:Math.floor(next.x),y:64,z:Math.floor(next.z)})
       const above=d.getBlock({x:Math.floor(next.x),y:65,z:Math.floor(next.z)})
       if(!b||!above||(!b.isAir&&b.typeId!=='minecraft:air'&&b.typeId!=='minecraft:snow_layer'&&!b.typeId.startsWith('moroz:rug_'))||(!above.isAir&&above.typeId!=='minecraft:air')){
         if(valid(e))remove(e)
         residents.delete(s.tag)
         continue
       }
       next.floor=b.typeId==='minecraft:snow_layer' ? ((Number(b.permutation?.getState('height'))||0)+1)/8 : b.typeId.startsWith('moroz:rug_') ? .055 : 0
     }else next.floor=last.floor
     next.cell=cell
     next.y=64+next.floor
     if(!valid(e)){
       citizen(d,{...s,...xyz(next)},true)
       e=residents.get(s.tag)
       if(!valid(e))continue
     }
     const spin=(next.yaw+540)%360-180
     mode(e,next.action)
     if(distance(e.location,next)>.01||Math.abs(e.getRotation().y-spin)>.8){
       e.teleport(xyz(next),{rotation:{x:0,y:spin},keepVelocity:false})
     }
   }catch(err){
     // A train or a teleport may have unloaded the viewer's last chunk.
     if(!valid(e))residents.delete(s.tag)
     else warn(err)
   }
 }
}
