import { world, system, ItemStack } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";

export const ID = "moroz:advent_calendar";
const REWARDS = [
    ["gift_red","Алая звезда"], ["winter_house","Заснеженный домик"], ["gift_ice","Первый лёд"],
    ["squirrel","Белка с золотым орешком"], ["ice_stag","Ледяной олень"], ["matryoshka","Зимняя матрёшка"],
    ["gift_gold","Золотая парча"], ["star_lamp","Полярная звезда"], ["citrus_crate","Ящик мандаринов"],
    ["blini","Блины с мёдом и ягодами"], ["window_amber","Янтарный огонёк"], ["pine_bauble","Ёлочная шишка"],
    ["bauble_trio","Подвеска «Три шара»"], ["armchair","Бархатное кресло"], ["penguin","Пингвин на коньках"],
    ["caramel_roosters","Леденцы-петушки"], ["scarf_hare","Заяц в шарфе"], ["gift_tower","Пирамидка подарков"],
    ["firebird","Жар-птица"], ["wall_clock","Часы с кукушкой"], ["plaza_lamp","Фонарь на площади"],
    ["gramophone","Граммофон"], ["midnight_clock","Полуночные куранты"], ["kids_sled","Детские санки"],
    ["fox","Лисичка"], ["bullfinch","Снегирь на рябине"], ["gift_ender","Полярное сияние"],
    ["gift_pile","Подарки под ёлку"], ["crystal_tree","Хрустальная ель"], ["carousel","Карусель"],
    ["frost_throne","Трон Деда Мороза"]
];
const animating = new Map(), forms = new Set(), viewers = new Map();
const key = b => [b.dimension.id,b.x??b.location.x,b.y??b.location.y,b.z??b.location.z].join("/");
const distance = (p,b) => Math.hypot(p.location.x-b.location.x-.5,p.location.y-b.location.y-.5,p.location.z-b.location.z-.5);
const alive = (p,b) => b?.typeId===ID && p.dimension.id===b.dimension.id && distance(p,b)<7;
const giftKey = "moroz:gift_index", dayKey = "moroz:gift_day";
function state(p) {
    const today=Math.floor(Date.now()/86400000);
    const previous=Number(p.getDynamicProperty(dayKey)??-1);
    const done=Math.max(0,Math.min(31,Math.trunc(Number(p.getDynamicProperty(giftKey)) || 0)));
    const canClaim=previous<today;
    return {today,done,canClaim,next:done===31 ? 1 : done+1};
}
function paint(b,count,frame=0) {
    if (b.typeId!==ID) return;
    let perm=b.permutation;
    if (perm.getState("moroz:page")===(count>>3) &&
        perm.getState("moroz:index")===(count&7) && perm.getState("moroz:frame")===frame) return;
    perm=perm.withState("moroz:page",count>>3).withState("moroz:index",count&7).withState("moroz:frame",frame);
    b.setPermutation(perm);
}
function view(p,b,done) {
    const k=key(b);
    viewers.set(k,{id:p.id,until:system.currentTick+130});
    if (!animating.has(k)) paint(b,done);
}
function animate(p,b,n) {
    const k=key(b),dim=b.dimension,loc={...b.location},token={};
    animating.set(k,token);
    viewers.set(k,{id:p.id,until:system.currentTick+130});
    try {paint(b,n-1,1);p.playSound("random.click",{pitch:.85,volume:.65});} catch {}
    for(let frame=2;frame<=7;frame++) {
        system.runTimeout(()=>{
            if (animating.get(k)!==token) return;
            try {
                const block=dim.getBlock(loc);
                if (block?.typeId!==ID) {animating.delete(k);return;}
                if (frame<7) paint(block,n-1,frame);
                else {
                    paint(block,n);
                    try {p.playSound("random.orb",{pitch:1.35,volume:.6});} catch {}
                    for (let i=0;i<7;i++) {
                        dim.spawnParticle("minecraft:endrod",{x:loc.x+.1+.12*i,y:loc.y+1.1+Math.sin(i*.6)*.25,z:loc.z+.5});
                    }
                }
            } catch { /* Looking at a reloaded calendar restores the persisted player state. */ }
            finally {if (frame===7) animating.delete(k);}
        },frame===7?18:(frame-1)*2);
    }
}
function stamp(n) { return String(n).padStart(2,"0"); }
function status(s) {
    if (!s.canClaim) return "Сегодня подарок уже получен. Следующий после 00:00 UTC.";
    return s.done===31 ? "Все 31 получены! Можно начать новый круг." : "Можно открыть окошко "+s.next+".";
}
// Hit position is relative to the north-west lower corner of the block.
// The calendar has 5 rows of 6, with the final large window above them.
export function hitDay(b,hit) {
    if (!hit) return 0;
    const f=b.permutation.getState("minecraft:cardinal_direction");
    const u=({north:1-hit.x,south:hit.x,east:1-hit.z,west:hit.z})[f]*16;
    const v=hit.y*16;
    if (v>=12.16 && v<=14.84 && Math.abs(u-8)<=2.7) return 31;
    const col=Math.floor((u-.8)/2.4),row=Math.floor((12.135-v)/2.23);
    return col>=0 && col<6 && row>=0 && row<5 ? 1+col+6*row : 0;
}
function claim(p,b,n) {
    const s=state(p);
    if (!s.canClaim || n!==s.next) {p.sendMessage("§e"+status(s));return;}
    if (b && (!alive(p,b) || animating.has(key(b)))) {
        p.sendMessage("§eПодойди к свободному календарю.");return;
    }
    const [id,label]=REWARDS[n-1];
    const bag=p.getComponent("minecraft:inventory")?.container;
    if (!bag) return;
    const rest=bag.addItem(new ItemStack("moroz:"+id,1));
    if (rest) {p.sendMessage("§eОсвободи ячейку. Окошко осталось закрытым.");return;}
    p.setDynamicProperty(dayKey,s.today);
    p.setDynamicProperty(giftKey,n);
    if (b) animate(p,b,n);
    p.sendMessage("§a✓ "+n+"/31 §f"+label+(n===31?" §6Все подарки собраны!":""));
}
async function show(p,b,selected=0){
    if (forms.has(p.id)) return;
    const s=state(p),uid=p.id;
    forms.add(uid);
    try {
        const summary=selected ? (selected<=s.done ?
            "§aПолучено · "+stamp(selected)+" · "+REWARDS[selected-1][1] :
            "§7День "+stamp(selected)+" пока закрыт.") : "";
        const form=new ActionFormData().title("Адвент · "+s.done+"/31")
            .body((summary?summary+"\n§r":"")+status(s)+"\nПочта и календарь выдают одну общую награду в сутки.");
        const choices=[];
        if (s.canClaim) {
            form.button("§eОткрыть окошко "+s.next+(s.done===31?" · новый круг":""));
            choices.push(s.next);
        }
        for (let n=1;n<=31;n++) {
            const msg=n<=s.done?"§a✓ "+stamp(n)+" · "+REWARDS[n-1][1]:
                (n===s.next && s.canClaim?"§e★ "+stamp(n)+" · Можно открыть":"§7"+stamp(n)+" · Закрыто");
            form.button(msg);
            choices.push(n);
        }
        const response=await form.show(p);
        if (response.canceled || response.selection===undefined || !alive(p,b)) return;
        const n=choices[response.selection];
        if (n===s.next && s.canClaim && !(s.done===31 && response.selection!==0)) claim(p,b,n);
        else if(n) p.sendMessage(n<=s.done?"§a✓ День "+n+" · "+REWARDS[n-1][1]:"§e"+status(s));
    } catch {try {p.sendMessage("§eЗакрой другие окна и нажми на календарь ещё раз.");} catch {}}
    finally {forms.delete(uid);}
}
export function calendar(p,b,hit,face) {
    if (!alive(p,b)) return;
    const s=state(p);
    view(p,b,s.done);
    const n=(!face || String(face).toLowerCase()===b.permutation.getState("minecraft:cardinal_direction")) ? hitDay(b,hit) : 0;
    if (n===s.next && s.canClaim && s.done<31 && !p.isSneaking) claim(p,b,n);
    else show(p,b,n);
}
export function mail(p,b){
    const s=state(p);
    let nearby;
    for(const [x,y,z] of [[-2,1,1],[-1,0,0],[1,0,0],[0,0,1],[0,0,-1]]) {
        try {
            const a=b.dimension.getBlock({x:b.location.x+x,y:b.location.y+y,z:b.location.z+z});
            if (alive(p,a)) {nearby=a;break;}
        } catch {}
    }
    if (nearby) view(p,nearby,s.done);
    claim(p,nearby,s.next);
}
world.afterEvents.playerLeave.subscribe(({playerId})=>{forms.delete(playerId);});
// The physical surface belongs to one viewer at a time. The reward record is always personal.
system.runInterval(()=>{
    for (const [k,v] of viewers) if (v.until<=system.currentTick) viewers.delete(k);
    for (const p of world.getAllPlayers()) {
        try {
            const b=p.getBlockFromViewDirection({maxDistance:5})?.block;
            if (b?.typeId!==ID) continue;
            const k=key(b),s=state(p);
            if (!animating.has(k) && (!viewers.has(k) || viewers.get(k).id===p.id)) {
                paint(b,s.done);
                if(!viewers.has(k)) viewers.set(k,{id:p.id,until:system.currentTick+15});
            }
            p.onScreenDisplay.setActionBar("§6Адвент §f"+s.done+"/31  ·  "+(s.canClaim?"§eОткрой "+s.next:"§aПолучено")+"  ·  §fРамка — список");
        } catch {}
    }
},10);
