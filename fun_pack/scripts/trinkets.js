import { world, system } from "@minecraft/server";
const models = {
    terembox:["Резиденция Деда Мороза",0,27],
    clock_tower:["Мастерская игрушек",51,32],
    forest_hut:["Ледяной павильон",-52,-24],
    winter_post:["Новогодняя почта",2,-28],
    windmill:["Торговые ряды",0,-23],
    sweet_shop:["Тульская пряничная лавка",-51,34]
};
const wishes=[
    "Пусть в новом году хватит алмазов даже на мотыгу!",
    "Желаю всегда находить дорогу домой, даже без компаса.",
    "Пусть первый сундук в крепости окажется самым удачным!",
    "Делись печеньем, и друзья найдут тебя даже в метель.",
    "Загадай желание у ёлки. Снежинки уже несут его на север.",
    "Пусть рядом всегда будет тот, кто подаст факел в темноте.",
    "Желаю уютного дома, верного волка и большой карты открытий.",
    "Пусть за следующим холмом ждёт деревня, а в ней — горячий чай."
];
const extras = new Set(["fortune_box","confetti","snow_dome","honey_pot",...Object.keys(models)].map(k=>"moroz:"+k));
export function canPlay(id){return extras.has(id);}
const timers=new Map();
world.afterEvents.playerLeave.subscribe(e=>timers.delete(e.playerId));
function sparkle(b,snow) {
    const loc={...b.location},dim=b.dimension,id=b.typeId;
    for(let j=0;j<12;j++) system.runTimeout(()=>{
        try {
            if (dim.getBlock(loc)?.typeId!==id) return;
            for(let i=0;i<4;i++){
                const a=j*.8+i*Math.PI/2,r=snow ? .37:.12+j*.095;
                const h=snow?1.25-j*.07:.66+j*.48-j*j*.029;
                const kind=snow?"minecraft:endrod":["minecraft:totem_particle","minecraft:basic_flame_particle","minecraft:endrod","minecraft:villager_happy"][i];
                dim.spawnParticle(kind,{x:loc.x+.5+r*Math.cos(a),y:loc.y+h,z:loc.z+.5+r*Math.sin(a)});
            }
        } catch {}
    },j*2+1);
}
export function play(p,b){
    const k=b.typeId.slice(6);
    if (k in models) {
        const [name,x,z]=models[k];
        p.onScreenDisplay.setActionBar(p.hasTag("moroz_town")?"§6"+name+" §f· X "+x+"  Z "+z:"§eСказочные домики · "+(1+Object.keys(models).indexOf(k))+"/6");
        p.playSound("random.orb",{pitch:1.45,volume:.35});
        return;
    }
    if(k==="honey_pot"){
        const now=Date.now();
        const left=Math.ceil(((p.getDynamicProperty("moroz:next_honey")||0)-now)/1000);
        if(left>0){p.onScreenDisplay.setActionBar("§7Ещё "+left+" с.");return;}
        if(!p.getEffect("absorption")) p.addEffect("absorption",400,{amplifier:0,showParticles:false});
        p.setDynamicProperty("moroz:next_honey",now+60000);
        p.playSound("random.drink",{volume:.65});
        p.onScreenDisplay.setActionBar("§6Липовый мёд · защитные сердца на 20 с");
        return;
    }
    if ((timers.get(p.id)??0)>system.currentTick) return;
    timers.set(p.id,system.currentTick+50);
    if(k==="fortune_box"){
        const n=Number(p.getDynamicProperty("moroz:wish")??Math.floor(Math.random()*wishes.length));
        p.setDynamicProperty("moroz:wish",(n+1)%wishes.length);
        p.sendMessage("§6✦ Пожелание §f"+wishes[n]);
        p.playSound("random.pop",{pitch:1.4});
    } else {
        sparkle(b,k==="snow_dome");
        p.playSound("random.pop",{pitch:k==="confetti" ? .7:1.7});
    }
}
