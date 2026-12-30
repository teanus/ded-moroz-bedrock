// Switches only change the lamp state: preserving orientation, support face and other add-on states.
const switches = new Set([
    "frost_lantern", "gilded_lantern", "candle_wreath", "star_lamp", "tabletop_fir",
    "snowman_lamp", "window_arch", "winter_house", "crystal_tree", "northern_brazier",
    "hearth", "pine_swags", "fairy_chain", "fir_fence", "plaza_lamp", "wall_lantern", "northern_star"
].map(id => "moroz:" + id));

export function canSwitch(typeId) {
    return switches.has(typeId);
}

export function toggleLight(player, block) {
    if (!canSwitch(block.typeId)) return false;
    const key = "moroz:off";
    const current = block.permutation;
    const off = current.getState(key);
    if (typeof off !== "boolean") return false;
    block.setPermutation(current.withState(key, !off));
    player.playSound("random.click", { pitch: off ? 1.24 : 0.76, volume: 0.48 });
    player.onScreenDisplay.setActionBar(off ? "§eСвет включён" : "§7Свет выключен");
    return true;
}
