import { world, system } from "@minecraft/server";
import { tamer } from "./tamer.js";

// Rescue: tamed dragons catch falling players they trust.
const WATCH = new Map();
const CAUGHT = new Set();

export const rescue = {
  tick() {
    for (const p of world.getAllPlayers()) {
      const loc = p.location;
      if (!p.isFalling && !p.isInWater) WATCH.set(p.id, loc);
      if (!p.isFalling) continue;
      if (CAUGHT.has(p.id)) continue;
      const dragons = p.dimension.getEntities({ location: loc, maxDistance: 16, families: ["httyd_dragon"] });
      let dragon = null;
      for (const d of dragons) {
        if (!d.hasTag("tamed")) continue;
        const m = tamer.getMemory(d.id);
        if (m.handler === p.id || (m.players[p.id] && m.players[p.id].trust >= 40)) { dragon = d; break; }
      }
      if (!dragon) continue;
      const base = WATCH.get(p.id);
      if (base && loc.y < base.y - 6) {
        CAUGHT.add(p.id);
        try { dragon.teleport({ x: loc.x, y: loc.y + 1.5, z: loc.z }); } catch (e) { }
        try { p.addEffect("slow_falling", 200, { showParticles: false }); slowFall(p); } catch (e2) { }
        try { p.onScreenDisplay.setActionBar("§bA dragon caught you!"); } catch (e3) { }
        system.runTimeout(() => CAUGHT.delete(p.id), 600);
      }
    }
  }
};

function slowFall(p) {
  try { p.addEffect("slow_falling", 200, { showParticles: false }); } catch (e) { }
}
