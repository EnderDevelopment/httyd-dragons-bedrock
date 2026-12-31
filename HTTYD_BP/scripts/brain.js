import { world, system } from "@minecraft/server";
import { species } from "./species.js";
import { tamer } from "./tamer.js";
import { alpha } from "./alpha.js";

// Brain: mood, memory of threats, loyalty behaviour, and body language tells.
const THREATS = new Map(); // dragonId -> Set of threat ids

function nearest(d, ents, r) {
  let best = null, bd = r * r;
  for (const e of ents) {
    if (e.id === d.id) continue;
    const dx = e.location.x - d.location.x, dy = e.location.y - d.location.y, dz = e.location.z - d.location.z;
    const dd = dx * dx + dy * dy + dz * dz;
    if (dd < bd) { best = e; bd = dd; }
  }
  return best;
}

export const dragonBrain = {
  noteThreat(d, e) {
    if (!THREATS.has(d.id)) THREATS.set(d.id, new Set());
    THREATS.get(d.id).add(e.id);
    THREATS.get(d.id).add(e.typeId);
    const m = tamer.getMemory(d.id);
    m.mood = "aggressive";
  },

  upset(d, player) {
    const m = tamer.getMemory(d.id);
    m.mood = "aggressive";
    const rec = m.players[player.id];
    if (rec) rec.trust = Math.max(0, rec.trust - 25);
    try { d.playSound("mob.enderdragon.growl"); } catch (e) { }
  },

  tick(d) {
    const s = species(d.typeId);
    if (!s) return;
    tamer.tick(d);
    const m = tamer.getMemory(d.id);
    const mood = m.mood;
    const threats = d.dimension.getEntities({ location: d.location, maxDistance: 16, excludeTypes: ["minecraft:player", "minecraft:item", "minecraft:arrow", "minecraft:xp_orb"] });
    const t = nearest(d, threats, 16);
    if (t && mood !== "aggressive" && !d.hasTag("tamed")) {
      if (system.currentTick % 60 === 0) {
        try { d.lookAt(t.location); } catch (e) { }
        try { d.dimension.spawnParticle("minecraft:smoke_particle", d.location); } catch (e2) { }
      }
      m.mood = "wary";
    }
    if (t && mood === "aggressive") {
      try { d.kill(t); } catch (e) { }
      try { d.teleport(t.location, { facingLocation: t.location }); } catch (e) { try { d.lookAt(t.location); } catch (e2) { } }
      if (system.currentTick % 40 === 0) { try { d.playSound("mob.enderdragon.growl"); } catch (e2) { } }
    }
    if (d.hasTag("tamed") && m.handler) {
      const p = tamer.findPlayer(m.handler);
      if (p && !d.hasTag("httyd_sitting")) {
        const dd = dist2(d.location, p.location);
        if (dd > 144) {
          try { d.teleport(p.location, { facingLocation: p.location }); } catch (e) { }
        } else if (dd > 36) {
          try { d.lookAt(p.location); } catch (e2) { }
        }
      }
    }
    if (system.currentTick % 200 === 0 && mood !== "calm") m.mood = "calm";
  }
};

function dist2(a, b) {
  const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
  return dx * dx + dy * dy + dz * dz;
}
