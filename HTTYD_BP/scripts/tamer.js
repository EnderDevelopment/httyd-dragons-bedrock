import { world, system } from "@minecraft/server";
import { species } from "./species.js";

// Taming: reads body language, remembers players, builds trust over time.
const MEMORY = new Map();

export const tamer = {
  getMemory(id) {
    if (!MEMORY.has(id)) MEMORY.set(id, { players: {}, handler: undefined, mood: "calm", petCount: 0 });
    return MEMORY.get(id);
  },
  findPlayer(id) { return world.getAllPlayers().find(p => p.id === id); },
  listen() {
    world.afterEvents.playerInteractWithEntity.subscribe((ev) => {
      const d = ev.target;
      const p = ev.player;
      if (!d || !d.typeId || !d.typeId.startsWith("httyd:")) return;
      const s = species(d.typeId);
      if (!s) return;
      const m = this.getMemory(d.id);
      const rec = m.players[p.id] || (m.players[p.id] = { trust: 0, strikes: 0, fed: 0 });
      let held = "";
      try {
        const eq = p.getComponent("minecraft:equippable");
        const it = eq ? eq.getEquipment("Mainhand") : undefined;
        held = it ? it.typeId : "";
      } catch (e) { }
      if (FISH.has(held)) {
        rec.trust = Math.min(100, rec.trust + 15);
        rec.fed++;
        system.run(() => {
          try { d.playSound("mob.hoglin.convertedToZombified", { pitch: 1.4 }); } catch (e2) { }
          p.onScreenDisplay.setActionBar("§a" + s.name + " eats from your hand. Trust " + Math.floor(rec.trust) + "%.");
          if (rec.trust >= 60 && !d.hasTag("tamed")) d.addTag("httyd_ready");
        });
      } else if (held === "minecraft:leash") {
        system.run(() => {
          try { p.onScreenDisplay.setActionBar("§7" + s.name + " eyes the leash warily."); } catch (e2) { }
        });
      } else {
        system.run(() => {
          try { p.onScreenDisplay.setActionBar("§7" + s.name + " trust " + Math.floor(rec.trust) + "%. Feed raw fish."); } catch (e2) { }
        });
      }
    });
  },
  tick(d) {
    const m = this.getMemory(d.id);
    const s = species(d.typeId);
    if (!s) return;
    const near = d.dimension.getEntities({ location: d.location, maxDistance: 8, type: "minecraft:player" });
    for (const p of near) {
      const rec = m.players[p.id] || (m.players[p.id] = { trust: 0, strikes: 0, fed: 0 });
      const crouched = p.isSneaking;
      const facing = sameDir(d.getViewDirection(), p.getViewDirection());
      if (crouched && facing) rec.trust += 0.4;
      else if (crouched) rec.trust += 0.2;
      else if (facing) rec.trust += 0.1;
      else rec.trust += 0.05;
      rec.trust = Math.min(rec.trust, 100);
      if (rec.trust >= 60 && !d.hasTag("tamed")) {
        d.addTag("tamed");
        d.addTag("owner_" + p.id);
        m.handler = p.id;
        d.nameTag = s.name + " (" + p.name + "'s)";
        d.playSound("mob.enderdragon.growl", { pitch: 0.7 });
        p.onScreenDisplay.setActionBar("§a" + s.name + " accepts you. Hold fish and right-click to sit/follow.");
      }
      if (d.hasTag("tamed") && m.handler === p.id) {
        if (system.currentTick % 200 === 0) {
          m.petCount++;
          p.onScreenDisplay.setActionBar("§7" + s.name + " nuzzles you. Trust " + Math.floor(rec.trust) + "%.");
        }
      }
    }
  }
};

const FISH = new Set([
  "minecraft:cod", "minecraft:salmon", "minecraft:tropical_fish", "minecraft:pufferfish"
]);

function sameDir(a, b) {
  const dot = a.x * b.x + a.y * b.y + a.z * b.z;
  return dot > 0.75;
}
