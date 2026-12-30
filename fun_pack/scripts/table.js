import { world, system, ItemStack } from "@minecraft/server";

const TEA = "moroz:tea", PRYANIK = "moroz:tula_pryanik";
const notice = (p, text) => p.onScreenDisplay.setActionBar(text);
const dishes = {
    mandarins: ["Мандарин", "speed", 12],
    gingerbread: ["Медовая крыша", "regeneration", 5],
    hot_cocoa: ["Горячее какао", "regeneration", 7],
    holiday_cake: ["Зимняя ягода", "speed", 15],
    cookies: ["Имбирное печенье", "jump_boost", 12],
    olivier: ["Оливье", "regeneration", 6],
    caviar: ["Бутерброд с икрой", "water_breathing", 25],
    pirozhki: ["Пирожок с капустой", "regeneration", 6],
    citrus_crate: ["Сочный мандарин", "speed", 12],
    shuba: ["Селёдка под шубой", "water_breathing", 25],
    blini: ["Блины с мёдом", "jump_boost", 15],
    mors: ["Клюквенный морс", "speed", 15],
    pelmeni: ["Горячие пельмени", "regeneration", 7],
    poppy_roll: ["Маковый рулет", "night_vision", 30],
    caramel_roosters: ["Леденец-петушок", "jump_boost", 15]
};
const figurines = {
    squirrel: ["Прыжок белки", "jump_boost", 15],
    scarf_hare: ["Заячий скок", "jump_boost", 18],
    fox: ["Лисий взгляд", "night_vision", 30],
    penguin: ["Нырок пингвина", "water_breathing", 25],
    polar_bear: ["Ледяная броня", "resistance", 10],
    bullfinch: ["Лёгкость снегиря", "slow_falling", 15],
    felt_boots: ["Быстрые валенки", "speed", 15]
};
const label = {
    regeneration: "регенерация", speed: "скорость", jump_boost: "прыгучесть",
    slow_falling: "плавное падение", water_breathing: "подводное дыхание",
    night_vision: "ночное зрение", resistance: "сопротивление"
};
const specials = ["samovar", "tea_tray", "tula_tray", "bells", "wall_clock",
    "trail_sign", "matryoshka", "nutcracker"];
const supported = new Set([...Object.keys(dishes), ...Object.keys(figurines), ...specials]
    .map(k => "moroz:" + k));

export function canUse(id) { return supported.has(id); }

// Track servings per player rather than per block, so replacing a dish does not reset it.
function wait(p, key) {
    const left = Math.ceil(((p.getDynamicProperty(key) || 0) - Date.now()) / 1000);
    if (left <= 0) return false;
    notice(p, "§7Подожди ещё " + left + " с.");
    return true;
}
function effect(p, id, seconds) {
    const current = p.getEffect(id);
    if (current && (current.amplifier > 0 || current.duration >= seconds * 20)) return;
    p.addEffect(id, seconds * 20, { amplifier: 0, showParticles: false });
}
function sendSound(p, id, pitch = 1) {
    p.playSound(id, { volume: 0.65, pitch });
}
function puff(b, particle, height, dx=0, dz=0) {
    const { x, y, z } = b.location;
    try {
        b.dimension.spawnParticle(particle, { x:x+.5+dx, y:y+height, z:z+.5+dz });
    } catch { /* An unloaded chunk or world height boundary may reject a particle. */ }
}
function pour(b, samovar) {
    const dir = b.permutation.getState("minecraft:cardinal_direction");
    const [x,z] = { north:[0,-1], south:[0,1], east:[1,0], west:[-1,0] }[dir] || [0,-1];
    const loc=b.location, dim=b.dimension, id=b.typeId;
    for (let t=0; t<18; t+=2) {
        system.runTimeout(() => {
            let blk;
            try { blk=dim.getBlock(loc); } catch { return; }
            if (blk?.typeId!==id) return;
            if (t%4===0) puff(blk, "moroz:steam", samovar ? .92 : .69);
            if (samovar) puff(blk,"moroz:tea_drop",.28,x*.411,z*.411);
        },t+1);
    }
}
function take(p,b,tea) {
    const key=tea ? "moroz:next_tea" : "moroz:next_pryanik";
    if (wait(p,key)) return;
    const inv=p.getComponent("minecraft:inventory")?.container;
    if (!inv) return;
    if (tea) {
        for (let i=0; i<inv.size; i++) {
            if (inv.getItem(i)?.typeId===TEA) {
                notice(p,"§bВ рюкзаке уже есть чай. Выбери чашку и удерживай «Использовать».");
                return;
            }
        }
    }
    if (inv.addItem(new ItemStack(tea ? TEA : PRYANIK,1))) {
        notice(p,"§eОсвободи место в рюкзаке.");
        return;
    }
    p.setDynamicProperty(key,Date.now()+(tea ? 45000 : 60000));
    if (tea) {
        notice(p,"§bЧай налит! Выбери чашку и удерживай «Использовать».");
        pour(b,b.typeId==="moroz:samovar");
        sendSound(p,"random.drink",1.45);
    } else {
        notice(p,"§6В рюкзаке тульский пряник. Съешь его, когда проголодаешься.");
        sendSound(p,"random.pop",.92);
        puff(b,"minecraft:villager_happy",.45);
    }
}
world.afterEvents.itemCompleteUse.subscribe(({itemStack,source})=>{
    if (source.typeId!=="minecraft:player" || itemStack?.typeId!==TEA) return;
    effect(source,"regeneration",6);
    notice(source,"§bЧай из самовара · регенерация на 6 с");
});
/** @type {Array<[string,number,number]>} */
const routes = [
    ["Ёлка",0,0], ["Каток",-31,-2], ["Резиденция",0,27],
    ["Выставка",17,-21], ["Почта",2,-28], ["Календарь",0,-27],
    ["Пряничная лавка",-51,34], ["Мастерская",51,32], ["Ледяной павильон",-52,-24]
];
function directions(p,b) {
    const inTown=p.hasTag("moroz_town") && p.dimension.id==="minecraft:overworld";
    if (!inTown) {
        const dir=b.permutation.getState("minecraft:cardinal_direction");
        const name={ north:"Север",south:"Юг",west:"Запад",east:"Восток" }[dir];
        notice(p,"§b"+name+" · X "+b.location.x+" · Z "+b.location.z);
        return;
    }
    const i=Number(p.getDynamicProperty("moroz:route") || 0) % routes.length;
    const [place,x,z]=routes[i];
    p.setDynamicProperty("moroz:route",(i+1)%routes.length);
    const dx=x-Math.floor(p.location.x),dz=z-Math.floor(p.location.z);
    const angle=Math.round(Math.atan2(dz,dx)*4/Math.PI);
    const heading=["восток","юго-восток","юг","юго-запад","запад","северо-запад","север","северо-восток"][(angle+8)%8];
    const distance=Math.round(Math.hypot(dx,dz));
    notice(p,"§e"+place+" §f· "+(distance<2 ? "ты на месте" : heading+", "+distance+" м")+" · X "+x+" Z "+z);
}
const games=new Map();
world.afterEvents.playerLeave.subscribe(e=>games.delete(e.playerId));
function openDoll(p,b) {
    // Five increasingly small particle circles. Tap the same doll before it closes.
    const {x,y,z}=b.location;
    const id=b.dimension.id+"/"+[x,y,z].join("/");
    const previous=games.get(p.id);
    const now=system.currentTick;
    if (previous && previous.next>now) return;
    const step=previous && previous.id===id && previous.until>now ? previous.step+1 : 1;
    games.set(p.id,{id,step,until:step===5 ? now : now+80,next:now+(step===5 ? 200 : 12)});
    sendSound(p,"random.pop",.65+step*.17);
    for (let n=0;n<10;n++) {
        const r=.51-step*.07, a=n*Math.PI/5;
        puff(b,step===5 ? "minecraft:villager_happy" : "minecraft:endrod",.7+step*.1,r*Math.cos(a),r*Math.sin(a));
    }
    if (step===5) {
        notice(p,"§eВсе пять матрёшек! §fПлавное падение на 15 с");
        effect(p,"slow_falling",15);
    } else {
        notice(p,"§eМатрёшки "+step+"/5 §f· нажми ещё раз за 4 с");
    }
}
export function useItem(p,b) {
    if (!canUse(b.typeId)) return false;
    const k=b.typeId.slice(6);
    if (k==="samovar" || k==="tea_tray" || k==="tula_tray") {
        take(p,b,k!=="tula_tray");
    } else if (dishes[k] || figurines[k]) {
        const food=!!dishes[k];
        const key=food ? "moroz:next_taste" : "moroz:next_figurine";
        if (wait(p,key)) return true;
        const [title,id,seconds]=dishes[k]||figurines[k];
        effect(p,id,seconds);
        p.setDynamicProperty(key,Date.now()+(food ? 45000 : 30000));
        if (k==="hot_cocoa" || k==="pelmeni") puff(b,"moroz:steam",.68);
        puff(b,"minecraft:villager_happy",food ? .46 : .96);
        sendSound(p,food ? (k==="hot_cocoa" || k==="mors" ? "random.drink" : "random.eat") : "random.pop");
        notice(p,"§6"+title+" §f· "+label[id]+" на "+seconds+" с");
    } else if (k==="matryoshka") {
        openDoll(p,b);
    } else if (k==="trail_sign") {
        directions(p,b);
    } else if (k==="wall_clock") {
        const minutes=Math.floor((world.getTimeOfDay()+6000)%24000*.06);
        const pad=n=>String(n).padStart(2,"0");
        notice(p,"§eВремя в мире · "+pad(Math.floor(minutes/60))+":"+pad(minutes%60));
        sendSound(p,"random.click");
    } else if (k==="bells") {
        b.dimension.playSound("block.bell.hit",b.center(),{volume:.7,pitch:1.16});
        puff(b,"minecraft:endrod",.68);
    } else if (k==="nutcracker") {
        sendSound(p,"random.click",.72);
        puff(b,"minecraft:villager_happy",.95);
        const loc=b.location,dim=b.dimension;
        system.runTimeout(()=>{
            try {
                if (dim.getBlock(loc)?.typeId==="moroz:nutcracker")
                    dim.playSound("random.pop",loc,{volume:.5,pitch:1.23});
            } catch { /* The toy was unloaded. */ }
        },4);
    }
    return true;
}
