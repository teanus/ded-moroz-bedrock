import { world, system, ItemStack } from "@minecraft/server";

// Each player has independent progress, stored only inside this world.
const stops = [
    [3, -24, "между торговыми рядами"],
    [-30, -17, "к северу от катка"],
    [16, 15, "у южного края выставки"],
    [26, 26, "у пряничного домика на востоке"],
    [-2, 24, "у крыльца резиденции"]
];
const prizes = ["gift_red", "winter_house", "gift_ice", "squirrel", "ice_stag", "matryoshka",
    "gift_gold", "star_lamp", "citrus_crate", "blini", "window_amber", "pine_bauble",
    "bauble_trio", "armchair", "penguin", "caramel_roosters", "scarf_hare", "gift_tower",
    "firebird", "wall_clock", "plaza_lamp", "gramophone", "midnight_clock", "kids_sled",
    "fox", "bullfinch", "gift_ender", "gift_pile", "crystal_tree", "carousel", "frost_throne"];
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
function calendar(p) {
    const day = Math.floor(Date.now()/86400000);
    if (p.getDynamicProperty("moroz:gift_day") === day) {
        p.sendMessage("§eСегодня посылка уже получена. Следующая придёт после полуночи по UTC.");
        return;
    }
    const index = Number(p.getDynamicProperty("moroz:gift_index") || 0) % prizes.length;
    if (gift(p,prizes[index])) {
        p.setDynamicProperty("moroz:gift_day",day);
        p.setDynamicProperty("moroz:gift_index",index+1);
        p.sendMessage("§aНовогодняя почта · Посылка " + (index+1) + " из 31. Возвращайся завтра!");
        stars(p);
    }
}
const last = new Map();
function ready(p) {
    if (system.currentTick-(last.get(p.id) ?? -50) < 12) return false;
    last.set(p.id,system.currentTick);
    return true;
}
world.afterEvents.playerLeave.subscribe(e => last.delete(e.playerId));
world.afterEvents.playerInteractWithBlock.subscribe(e => {
    const {player:p,block:b} = e;
    const type=b.typeId;
    if (type!=="moroz:winter_mail" && !type.startsWith("moroz:gift_")) return;
    if (e.isFirstEvent===false || !ready(p)) return;
    if (type==="moroz:winter_mail") {
        calendar(p);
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
});
world.afterEvents.playerInteractWithEntity.subscribe(e => {
    const {player:p,target:t}=e;
    if (!["anexy:ded_moroz","anexy:snegurochka"].includes(t.typeId) || !ready(p)) return;
    p.sendMessage((t.typeId==="anexy:ded_moroz"?"§cДед Мороз":"§bСнегурочка")+"§r » "+
        (p.hasTag("moroz_town") ? hint(p) : "С Новым годом! Поставь новогоднюю почту и забирай подарок каждый день."));
});
system.runInterval(()=>{
    for (const p of world.getAllPlayers()) {
        if (p.dimension.id!=="minecraft:overworld") continue;
        if (!p.hasTag("moroz_town") && distance(p.location,{x:0,y:64,z:-30})<196) {
            const mark=p.dimension.getBlock({x:0,y:60,z:-30});
            if (mark?.typeId==="minecraft:emerald_block" && p.dimension.getBlock({x:2,y:64,z:-28})?.typeId==="moroz:winter_mail") {
                p.addTag("moroz_town");
                p.sendMessage("§bЗимний посад §f· Нажми «Использовать» на почтовом ящике у входа. Найди пять подарков по подсказкам!");
            }
        }
        if (!p.hasTag("moroz_town")) continue;
        if (distance(p.location,{x:0,y:64,z:-10})<25) p.onScreenDisplay.setActionBar("§bСнегурочка §r» "+hint(p));
    }
},30);
