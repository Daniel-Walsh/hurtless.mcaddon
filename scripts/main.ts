import { world, system, Player } from "@minecraft/server";

const RESISTANCE_ID = "resistance";
const DURATION = 20000000; // Effectively permanent
const AMPLIFIER = 3; // 60% reduction → mobs deal ~40% damage (adjust 3=60%, 4=80%)
const SHOW_PARTICLES = false; // No annoying particles

function ensureResistance(player: Player) {
  if (!player.getEffect(RESISTANCE_ID)) {
    player.addEffect(RESISTANCE_ID, DURATION, {
      amplifier: AMPLIFIER,
      showParticles: SHOW_PARTICLES,
    });
  }
}

// Apply the effect on spawn/rejoin/respawn
world.afterEvents.playerSpawn.subscribe((event) => {
  system.runTimeout(() => ensureResistance(event.player), 20);
});

// Re-apply on an interval timer (covers rare clears, like drinking milk)
system.runInterval(() => {
  for (const player of world.getPlayers()) {
    ensureResistance(player);
  }
}, 200); // 20 ticks per second; 200 ÷ 20 = 10 seconds
