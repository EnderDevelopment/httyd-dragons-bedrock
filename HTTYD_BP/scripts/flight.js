import { world, system } from "@minecraft/server";
import { species } from "./species.js";
import { tamer } from "./tamer.js";

// Flight: distinct flight styles per species, ridden control, autopilot when flying solo.
export const flight = {
  tick(d) {
    const s = species(d.typeId);
    if (!s) return;
    let riders = [];
    try {
      const rc = d.getComponent("minecraft:rideable");
      riders = rc ? rc.getRiders() : [];
    } catch (e) { }
    const ridden = riders.length > 0;

    if (ridden) {
      const p = riders[0];
      const dir = p.getViewDirection();
      if (p.isJumping) d.applyImpulse({ x: 0, y: 0.16, z: 0 });
      if (p.isSneaking) d.applyImpulse({ x: 0, y: -0.14, z: 0 });
      const imp = 0.11;
      d.applyImpulse({ x: dir.x * imp, y: 0, z: dir.z * imp });
      d.addTag("flying");
      system.runTimeout(() => { try { d.removeTag("flying"); } catch (e) { } }, 20);
    }
    if (!ridden && d.hasTag("flying")) {
      const v = d.getVelocity();
      if (v.y < -0.05) d.applyImpulse({ x: 0, y: 0.08, z: 0 });
    }
  }
};
