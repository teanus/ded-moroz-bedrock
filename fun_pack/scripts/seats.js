import { world, system } from "@minecraft/server";

// Surface height and offset towards the front, in sixteenths of a block.
// The sled and rocking horse face across the length of the furniture model.
const seats = new Map([
    ["moroz:rocking_chair",[6.2,1,0]],
    ["moroz:bath_bench",[7.2,1,0]],
    ["moroz:station_seat",[7.2,1,0]],
    ["moroz:cafe_chair",[8.2,1,0]],
    ["moroz:ice_throne",[7.2,1,0]],
    ["moroz:park_bench",    [6.16, 1,    0]],
    ["moroz:carved_chair",  [8.25, 1,    0]],
    ["moroz:armchair",      [6.45, 1.8,  0]],
    ["moroz:winter_sofa",   [6.45, 2.1,  0]],
    ["moroz:frost_throne",  [6.73, 1.4,  0]],
    ["moroz:kids_sled",     [5.00, 1.2, 90]],
    ["moroz:rocking_horse", [9.15, -0.5,90]]
]);
const yaw = { south: 0, west: 90, north: 180, east: -90 };
const anchorType = "moroz:seat_anchor";
const active = new Map();
const key = (dim, p) => [dim.id, p.x, p.y, p.z].join("/");
const facing = b => b.permutation.getState("minecraft:cardinal_direction") || "north";

export function canSit(typeId) {
    return seats.has(typeId);
}

function tell(player, text) {
    try { player.onScreenDisplay.setActionBar(text); } catch { /* Player disconnected. */ }
}

function removeMount(mount) {
    try { mount.getComponent("minecraft:rideable")?.ejectRiders(); } catch { /* Already unloaded. */ }
    try { mount.remove(); } catch { /* Transient mounts never persist to disk. */ }
}

function vacate(id) {
    const entry = active.get(id);
    if (!entry) return;
    active.delete(id);
    removeMount(entry.mount);
}

function overheadClear(dim, pos) {
    for (const dy of [1, 2]) {
        if (!dim.getBlock({x:pos.x, y:pos.y + dy, z:pos.z})?.isAir) return false;
    }
    return true;
}

// Called from a writable event only. No teleporting or replacing furniture.
export function sit(player, block) {
    const type = block.typeId;
    if (!canSit(type)) return false;
    let mount;
    try {
        if (player.isSneaking || player.getComponent("minecraft:riding")) return false;
        const {dimension:dim, location:pos} = block;
        if (player.dimension.id !== dim.id) return false;
        const eye = player.getHeadLocation();
        if (Math.hypot(eye.x-pos.x-.5, eye.y-pos.y-.5, eye.z-pos.z-.5) > 6.5) return false;
        if (!overheadClear(dim, pos)) {
            tell(player, "§eЧтобы сесть, освободи два блока над сиденьем.");
            return false;
        }
        const face = facing(block);
        const [height, forward, turn] = seats.get(type);
        const angle = (yaw[face]+turn+540)%360-180;
        const radians = angle*Math.PI/180;
        const center = {
            x:pos.x+.5-Math.sin(radians)*forward/16,
            y:pos.y+height/16+.015,
            z:pos.z+.5+Math.cos(radians)*forward/16
        };
        const id = key(dim, pos);
        if (active.has(id)) {
            tell(player, "§eМесто уже занято.");
            return false;
        }
        // Also check for a live mount retained across a script reload.
        for (const old of dim.getEntities({type:anchorType, location:center, maxDistance:.4})) {
            if (old.getComponent("minecraft:rideable")?.getRiders().length) {
                tell(player, "§eМесто уже занято.");
                return false;
            }
            removeMount(old);
        }
        mount = dim.spawnEntity(anchorType, center);
        mount.setRotation({x:0,y:angle});
        if (!mount.getComponent("minecraft:rideable")?.addRider(player)) {
            removeMount(mount);
            tell(player, "§eСейчас сесть не получается.");
            return false;
        }
        active.set(id, {mount, pos, face, type, rider:player.id});
        try { player.setRotation({x:0,y:angle}); } catch { /* Seat yaw is already set. */ }
        tell(player, "§bЧтобы встать, нажми «Присесть».");
        return true;
    } catch {
        if (mount) removeMount(mount);
        tell(player, "§eСейчас сесть не получается.");
        return false;
    }
}

world.afterEvents.playerLeave.subscribe(({playerId}) => {
    for (const [id, seat] of active) if (seat.rider === playerId) vacate(id);
});
world.afterEvents.playerBreakBlock.subscribe(({block}) => {
    vacate(key(block.dimension, block.location));
});
system.runInterval(() => {
    // Check only occupied seats. This also catches explosions, /setblock and pistons.
    for (const [id, seat] of active) {
        try {
            const dim = seat.mount.dimension;
            const block = dim.getBlock(seat.pos);
            const rider = seat.mount.getComponent("minecraft:rideable")?.getRiders()[0];
            if (!rider || rider.id !== seat.rider || rider.isSneaking ||
                block?.typeId !== seat.type || facing(block) !== seat.face ||
                !overheadClear(dim, seat.pos)) vacate(id);
        } catch {
            vacate(id);
        }
    }
}, 5);
