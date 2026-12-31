import { world, system } from "@minecraft/server";
import { species } from "./species.js";
import { alpha } from "./alpha.js";

// Combat: breath attacks and melee specials per species.
const COOLDOWN = new Map();

export const combat = {
  cdLeft(id) { return COOLDOWN.get(id) || 0; },

  tick(d) {
    const s = species(d.typeId);
    if (!s) return;
    if (this.cdLeft(d.id) > 0) {
      COOLDOWN.set(d.id, this.cdLeft(d.id) - 1);
      return;
    }
    let target = null;
    try { target = d.getTarget(); } catch (e) { }
    if (target) {
      this.breath(d, target, s);
      COOLDOWN.set(d.id, s.breathRange >= 30 ? 120 : 80);
    }
  },

  breath(d, target, s) {
    const tloc = target.location, dloc = d.location;
    const dx = tloc.x - dloc.x, dy = tloc.y - dloc.y, dz = tloc.z - dloc.z;
    const len = Math.max(0.01, Math.hypot(dx, dy, dz));
    const dir = { x: dx / len, y: dy / len, z: dz / len };
    const dim = d.dimension;
    const steps = Math.min(24, Math.max(6, Math.floor(s.breathRange / 2)));
    for (let i = 1; i <= steps; i++) {
      const px = dloc.x + dir.x * i, py = dloc.y + 1.2 + dir.y * i, pz = dloc.z + dir.z * i;
      try { dim.spawnParticle(particleFor(s.breath), { x: px, y: py, z: pz }); } catch (e) { }
      if (i === steps) {
        try {
          dim.createExplosion({ x: px, y: py, z: pz }, s.blast ? 2 : 1, { breaksBlocks: false, causesFire: s.breath.includes("fire") });
        } catch (e2) { }
        try { target.setOnFire(3, s.breath.includes("fire")); } catch (e3) { }
        try { target.applyDamage(s.breathDamage, { cause: "entityAttack", damagingEntity: d }); } catch (e4) { }
      }
    }
  },

  // Alphas retaliate against big hits with a roar shockwave.
  onHurt(d, damage) {
    try { alpha.maybeShockwave(d, damage); } catch (e) { }
  }
};

function particleFor(breath) {
  switch (breath) {
    case "plasma": return "minecraft:dragon_breath_trail";
    case "ice": return "minecraft:snowball_poof_particle";
    case "lightning": return "minecraft:sparkler_emitter";
    case "acid": return "minecraft:balloon_gas_particle";
    case "gas_spark":
    case "triple_gas": return "minecraft:balloon_gas_particle";
    case "sonic_boom": return "minecraft:sonic_explosion";
    case "lava_gob": return "minecraft:lava_particle";
    case "magnesium_fire":
    case "kerosene_gel":
    case "rings_of_fire":
    case "spiral_fire": return "minecraft:basic_flame_particle";
    default: return "minecraft:smoke_particle";
  }
}
