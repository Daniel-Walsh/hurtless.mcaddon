import { world, system } from "@minecraft/server";
const RESISTANCE_ID = "resistance";
const DURATION = 20000000; // Effectively permanent
const AMPLIFIER = 3; // 60% reduction → mobs deal ~40% damage (adjust 3=60%, 4=80%)
const SHOW_PARTICLES = false; // No annoying particles
function ensureResistance(player) {
    if (!player.getEffect(RESISTANCE_ID)) {
        player.addEffect(RESISTANCE_ID, DURATION, {
            amplifier: AMPLIFIER,
            showParticles: SHOW_PARTICLES,
        });
    }
}
// Apply/maintain on spawn/rejoin/respawn
world.afterEvents.playerSpawn.subscribe((event) => {
    system.runTimeout(() => ensureResistance(event.player), 20);
});
// Maintenance (covers milk clear—rare)
system.runInterval(() => {
    for (const player of world.getPlayers()) {
        ensureResistance(player);
    }
}, 200); // Every 10 seconds
//# sourceMappingURL=main.js.map