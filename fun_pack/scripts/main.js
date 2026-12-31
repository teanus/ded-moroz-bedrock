import './snow.js'
import {sceneAt} from './theatre.js'
import {signAt} from './walk.js'
import {activate,handles,discover,guide} from "./guide5.js";
import {fx} from "./music.js";
import { world, system, ItemStack } from "@minecraft/server";
import { ID, calendar, mail } from "./calendar.js";
import { canSit, sit } from "./seats.js";
import { canUse, useItem } from "./table.js";
import { canSwitch, toggleLight } from "./lighting.js";
import { canPlay, play } from "./trinkets.js";

// Each player has independent progress, stored only inside this world.
const stops = [
    [3, -24, "между торговыми рядами"],
    [-30, -17, "к северу от катка"],
    [16, 15, "у южного края выставки"],
    [26, 26, "у пряничного домика на востоке"],
    [-2, 24, "у крыльца резиденции"]
];
const progress = p => Number(p.getDynamicProperty("moroz:parcel_mask") || 0);
const distance = ({x,y,z},a) => (x-a.x)**2+(y-a.y)**2+(z-a.z)**2;
function gift(p, name, count=1) {
    const inv = p.getComponent("minecraft:inventory")?.container;
    if (!inv) return false;
    const stack = new ItemStack("moroz:" + name, count);
    const rest = inv.addItem(stack);
    if (rest) p.dimension.spawnItem(rest,p.location);
    return true;
}
function hint(p) {
    const mask = progress(p);
    const missing = stops.findIndex((_,i) => !(mask & (1 << i)));
    if (missing < 0) return "Все пять подарков найдены. С Новым годом!";
    const [x,z,where] = stops[missing];
    return "Ищи фиолетовый подарок на светлой звезде " + where + " (§b" + x + ", 64, " + z + "§r).";
}
function stars(p) {
    const pos = p.location, dim=p.dimension;
    for (let t=1; t<=7; t++) {
        system.runTimeout(() => {
            for (let j=0;j<12;j++) {
                const a=Math.PI*j/6;
                try {
                    dim.spawnParticle("minecraft:endrod", {x:pos.x+t*.45*Math.cos(a),y:pos.y+3+Math.sin(t*.43)*2,z:pos.z+t*.45*Math.sin(a)});
                } catch { return; } // The player may already have left the area.
            }
        },t*2);
    }
}
const last = new Map();
function ready(p) {
    if (system.currentTick-(last.get(p.id) ?? -50) < 12) return false;
    last.set(p.id,system.currentTick);
    return true;
}
world.afterEvents.playerLeave.subscribe(e => last.delete(e.playerId));
function interact(p,b,hit,face) {
    const type=b.typeId;
    if (type===ID) return calendar(p,b,hit,face);
    if (sceneAt(p,b)||handles(type)) return activate(p,b);
    if (type==="moroz:samovar") fx(p,"kettle");
    if (canSit(type)) return sit(p,b);
    if (canUse(type)) return useItem(p,b);
    if (canSwitch(type)) return toggleLight(p,b);
    if (canPlay(type)) return play(p,b);
    if (type==="moroz:winter_mail") {
        mail(p,b);
        if (p.hasTag("moroz_town")) p.sendMessage(hint(p));
        return;
    }
    if (!p.hasTag("moroz_town") || type!=="moroz:gift_ender") {
        p.sendMessage(p.hasTag("moroz_town") ? hint(p) : "§bЗа посылкой загляни на почту Деда Мороза.");
        return;
    }
    const {x,y,z}=b.location;
    const i=stops.findIndex(([u,v])=>x===u && z===v && y===64);
    if (i<0 || p.dimension.id!=="minecraft:overworld") {p.sendMessage(hint(p));return;}
    const old=progress(p), mask=old|(1<<i);
    if (old===mask) {p.sendMessage(hint(p));return;}
    const total=stops.filter((_,j)=>(mask&(1<<j))!==0).length;
    if (!gift(p,mask===31?"frost_throne":"gift_gold")) return;
    p.setDynamicProperty("moroz:parcel_mask",mask);
    p.onScreenDisplay.setTitle("§eПодарки " + total + "/5");
    p.sendMessage("§a"+hint(p));
    stars(p);
}
// Capture the real hit position even if the underlying decorative block has no built-in action.
world.beforeEvents.playerInteractWithBlock.subscribe(e => {
    if (e.isFirstEvent===false) return;
    const p=e.player,b=e.block,id=b.typeId;
    if (e.itemStack?.typeId==="moroz:guide") {
        e.cancel=true;
        if (ready(p)) system.run(()=>guide(p));
        return;
    }
    if (e.itemStack) return;
    const sign=signAt(p,b);
    if(sign){
        e.cancel=true;
        if(ready(p))system.run(sign);
        return;
    }
    if (id.startsWith("moroz:")) system.run(()=>{try{discover(p,id)}catch{}});
    if (!(id===ID || id==="moroz:winter_mail" || id==="moroz:gift_ender" ||
        sceneAt(p,b) || handles(id) || canUse(id) || canSit(id) || canPlay(id) || canSwitch(id))) return;
    if (p.isSneaking && id!==ID) return;
    e.cancel=true;
    if (!ready(p)) return;
    const loc={...b.location}, dim=b.dimension, hit=e.faceLocation && {...e.faceLocation}, face=e.blockFace;
    system.run(()=>{
        try {
            const current=dim.getBlock(loc);
            if (p.dimension.id===dim.id && current?.typeId===id && distance(p.location,loc)<64)
                interact(p,current,hit,face);
        } catch (err) {
            console.warn("Moroz interaction "+id+": "+String(err));
        }
    });
});
world.afterEvents.playerInteractWithEntity.subscribe(e => {
    const {player:p,target:t}=e;
    if (!["anexy:ded_moroz","anexy:snegurochka"].includes(t.typeId) || !ready(p)) return;
    p.sendMessage((t.typeId==="anexy:ded_moroz"?"§cДед Мороз":"§bСнегурочка")+"§r » "+
        (p.hasTag("moroz_town") ? hint(p) : "С Новым годом! Открой окошко календаря и забери подарок."));
});
system.runInterval(()=>{
    for (const p of world.getAllPlayers()) {
        if (p.dimension.id!=="minecraft:overworld") continue;
        if (!p.hasTag("moroz_town") && distance(p.location,{x:0,y:64,z:-30})<196) {
            const mark=p.dimension.getBlock({x:0,y:60,z:-30});
            if (mark?.typeId==="minecraft:emerald_block" && p.dimension.getBlock({x:2,y:64,z:-28})?.typeId==="moroz:winter_mail") {
                p.addTag("moroz_town");
                p.sendMessage("§bЯрмарка §f· Нажми на цифру 1 на календаре. Открой в книге «Жизнь посада». В 23:00 выходи к дому Деда Мороза на 0 64 24.");
            }
        }
        if (!p.hasTag("moroz_town")) continue;
        if (!p.getDynamicProperty("moroz:book_given") && distance(p.location,{x:0,y:64,z:-10})<25) p.onScreenDisplay.setActionBar("§bСнегурочка §r» "+hint(p));
    }
},30);
