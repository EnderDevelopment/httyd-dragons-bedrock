// Entry point for the Dragons of the Archipelago behavior pack.
import { system, world } from "@minecraft/server";
import { tamer } from "./tamer.js";
import { dragonBrain } from "./brain.js";
import { flight } from "./flight.js";
import { combat } from "./combat.js";
import { abilities } from "./abilities.js";
import { rescue } from "./rescue.js";
import { alpha } from "./alpha.js";
import { SPECIES_IDS } from "./species.js";

const TICK = 5;

// Main loop: drives every httyd dragon.
system.runInterval(() => {
  for (const dimId of ["overworld", "nether", "the_end"]) {
    let dragons = [];
    try {
      dragons = world.getDimension(dimId).getEntities({ families: ["httyd_dragon"] });
    } catch (e) { continue; }
    for (const d of dragons) {
      try { dragonBrain.tick(d); } catch (e) { }
      try { flight.tick(d); } catch (e) { }
      try { combat.tick(d); } catch (e) { }
      try { abilities.tick(d); } catch (e) { }
      try { alpha.tick(d); } catch (e) { }
    }
  }
}, TICK);

// Falling-player rescue watch.
system.runInterval(() => {
  try { rescue.tick(); } catch (e) { }
}, TICK);

tamer.listen();

world.afterEvents.playerSpawn.subscribe((ev) => {
  if (!ev.initialSpawn) return;
  ev.player.onScreenDisplay.setActionBar("§bDragons of the Archipelago loaded. Sneak-look to offer food; empty-hand click to ride.");
});

// Hurt hook: alphas roar-shockwave when badly hurt.
world.afterEvents.entityHurt.subscribe((ev) => {
  const d = ev.hurtEntity;
  if (!d || !d.typeId || !d.typeId.startsWith("httyd:")) return;
  try { combat.onHurt(d, ev.damage); } catch (e) { }
});

// A tamed dragon that strikes its own handler gets upset, not loyal.
world.afterEvents.entityHitEntity.subscribe((ev) => {
  const dmg = ev.damagingEntity;
  const hit = ev.hitEntity;
  if (dmg && dmg.typeId && dmg.typeId.startsWith("httyd:") && hit.typeId === "minecraft:player") {
    dragonBrain.upset(dmg, hit);
  }
});
