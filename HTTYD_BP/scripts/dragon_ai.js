import { system, world } from "@minecraft/server";
import { tamer } from "./tamer.js";
import { dragonBrain } from "./brain.js";
import { flight } from "./flight.js";
import { combat } from "./combat.js";
import { abilities } from "./abilities.js";
import { rescue } from "./rescue.js";
import { alpha } from "./alpha.js";

// Main loop: drives every httyd dragon each 5 ticks.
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
}, 5);

// Falling-player rescue watch, checked every 5 ticks.
system.runInterval(() => {
  try { rescue.tick(); } catch (e) { }
}, 5);

tamer.listen();

world.afterEvents.playerSpawn.subscribe((ev) => {
  if (!ev.initialSpawn) return;
  ev.player.onScreenDisplay.setActionBar("§bDragons of the Archipelago loaded. Sneak-look to offer food; empty-hand click to ride.");
});

// A tamed dragon that strikes its own handler gets upset, not loyal.
world.afterEvents.entityHitEntity.subscribe((ev) => {
  const dmg = ev.damagingEntity;
  const hit = ev.hitEntity;
  if (dmg && dmg.typeId && dmg.typeId.startsWith("httyd:") && hit.typeId === "minecraft:player") {
    dragonBrain.upset(dmg, hit);
  }
});
