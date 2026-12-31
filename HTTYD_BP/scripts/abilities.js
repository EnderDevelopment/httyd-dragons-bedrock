import { system } from "@minecraft/server";
import { species } from "./species.js";

// Abilities: per-species passive ability loop.
export const abilities = {
  tick(d) {
    const s = species(d.typeId);
    if (!s) return;
    const nearby = d.dimension.getEntities({ location: d.location, maxDistance: 10, excludeTypes: ["minecraft:player"] });

    if (s.passives.includes("sonar") && system.currentTick % 100 === 0) {
      for (const e of nearby) {
        try { if (e.matches({ families: ["monster"] })) e.addEffect("glowing", 100, { showParticles: false }); } catch (e2) { }
      }
    }
    if (s.passives.includes("camouflage") && !d.hasTag("tamed")) {
      if (system.currentTick % 200 === 0) { try { d.addEffect("invisibility", 160, { showParticles: false }); } catch (e2) { } }
    }
    if (s.passives.includes("healing_wings") && system.currentTick % 100 === 0) {
      for (const e of nearby) { try { e.addEffect("regeneration", 90, { showParticles: false }); } catch (e2) { } }
    }
    if (s.passives.includes("frost_aura") && system.currentTick % 80 === 0) {
      for (const e of nearby) { try { e.addEffect("slowness", 60, { amplifier: 1, showParticles: false }); } catch (e2) { } }
    }
    if (s.passives.includes("land_scorch") && system.currentTick % 200 === 0) {
      try { d.dimension.spawnParticle("minecraft:basic_flame_particle", { x: d.location.x, y: d.location.y - 0.5, z: d.location.z }); } catch (e2) { }
    }
    if (s.passives.includes("self_light") && system.currentTick % 20 === 0) {
      try { d.dimension.spawnParticle("minecraft:basic_flame_particle", d.location); } catch (e2) { }
    }
    if (s.passives.includes("electric_field") && system.currentTick % 200 === 0) {
      for (const e of nearby) { try { e.setOnFire(3, true); } catch (e2) { } }
      try { d.dimension.spawnParticle("customfireworks_sparkle", d.location); } catch (e2) { }
    }
  }
};
