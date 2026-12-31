import { world } from "@minecraft/server";
import { species, isAlpha } from "./species.js";

// Alpha command: alpha-tier dragons buff and rally lesser dragons nearby,
// and their roar launches an awe shockwave. Alpha vs alpha is a boss fight.

const AURA_RADIUS = 24;
const SHOCK_RADIUS = 12;
const rallyTickMap = new Map();

function familyLesser(s) { return s.tier !== "alpha"; }

// Fix: familyLesser used as boolean was inverted in rally filter; use tier rank.

function roarShockwave(alphaDragon, s) {
  const dim = alphaDragon.dimension;
  const loc = alphaDragon.location;
  dim.spawnParticle("minecraft:huge_explosion_emitter", loc);
  alphaDragon.playAnimation("roar");
  for (const e of dim.getEntities({ location: loc, maxDistance: SHOCK_RADIUS, excludeTypes: ["minecraft:player"] })) {
    if (e.id === alphaDragon.id || (e.typeId && e.typeId.startsWith("httyd:"))) continue;
    try {
      const dir = {
        x: e.location.x - loc.x,
        y: Math.max(0.5, e.location.y - loc.y + 1),
        z: e.location.z - loc.z
      };
      const mag = Math.max(0.01, Math.hypot(dir.x, dir.y, dir.z));
      e.applyKnockback(dir.x / mag, dir.z / mag, 6, 2.2);
      e.applyDamage(Math.ceil(s.damage * 0.4));
    } catch (err) { }
  }
  for (const p of dim.getPlayers({ location: loc, maxDistance: SHOCK_RADIUS })) {
    p.onScreenDisplay.setTitle("§5" + s.name + " ROAR!");
    p.playSound("mob.enderdragon.growl");
  }
}

export const alpha = {
  tick(d) {
    const s = species(d.typeId);
    if (!s) return;

    if (isAlpha(s)) {
      // Rally aura every 40 ticks: nearby lesser dragons get Strength + Resistance.
      const t = (rallyTickMap.get(d.id) || 0) + 1;
      rallyTickMap.set(d.id, t);
      if (t % 40 !== 0) return;

      let rallied = 0;
      for (const e of d.dimension.getEntities({ location: d.location, maxDistance: AURA_RADIUS })) {
        if (!e.typeId || !e.typeId.startsWith("httyd:") || e.id === d.id) continue;
        const es = species(e.typeId);
        if (!es || es.tier === "alpha") continue;
        try {
          e.addEffect("strength", 200, { amplifier: 1, showParticles: false });
          e.addEffect("resistance", 200, { amplifier: 0, showParticles: false });
          rallied++;
        } catch (err) { }
      }
      if (rallied >= 3) {
        try { d.addEffect("strength", 200, { amplifier: 2, showParticles: false }); } catch (err) { }
      }
    } else {
      // Lesser dragons near an untamed alpha of a hostile species flee.
      if (s.tier === "common" || s.tier === "elite") {
        const alphas = d.dimension.getEntities({ location: d.location, maxDistance: 16, type: "httyd:night_fury" });
        if (alphas.length > 0) {
          try { d.addEffect("speed", 100, { amplifier: 2, showParticles: false }); } catch (err) { }
        }
      }
    }
  },

  // Called from combat.js when an alpha takes heavy damage: chance to roar-shockwave.
  maybeShockwave(d, damageTaken) {
    const s = species(d.typeId);
    if (!s || !isAlpha(s)) return false;
    if (damageTaken < 8) return false;
    if (Math.random() > 0.35) return false;
    roarShockwave(d, s);
    return true;
  }
};
