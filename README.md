# Heralds of Hide and Sky: The HTTYD Dragons Add-on (Minecraft Bedrock)

Heralds of Hide and Sky is a Minecraft Bedrock behavior and resource pack add-on that brings 23 dragons inspired by How to Train Your Dragon into your world, each with its own species profile of health, damage, speed, scale size, breath attack, flight style, and passive traits. Dragons are driven by a script-based AI with mood states, memory of threatening players, per-player trust values, body-language reading (sneaking and eye contact build trust), taming through feeding raw fish, rideable flight with pitch control, automatic rescue of falling trusted players, alpha-tier dragons that rally lesser dragons and unleash roar shockwaves, and new items including Dragon Scale and wearable Dragon Scale Armor.

## Features

- 23 dragon species across four tiers: common, elite, guardian, and alpha
- Species-specific breath attacks (plasma, fire, ice, lightning, acid, sonic boom, sand blast, and more) with particle trails, damage, fire, and small non-destructive explosions
- Script AI: mood (calm, wary, aggressive), threat memory, trust per player, upset reactions when hit by their own handler
- Body-language taming: crouch and face a dragon to slowly build trust, then feed raw fish (cod, salmon, tropical fish, pufferfish) to accelerate it; taming completes at 60% trust
- Tamed dragons follow their handler and teleport to them when left far behind
- Rideable flight: look direction steers, jump climbs, sneak descends; solo flying dragons auto-hover instead of plummeting
- Rescue system: a tamed dragon you trust catches you when you fall more than 6 blocks and grants slow falling
- Alpha dragons (Night Fury, Light Fury, Cloudjumper, Screaming Death) buff nearby lesser dragons with Strength and Resistance, and roar-shockwave (knockback, damage, screen title, sound) when badly hurt
- Species passives implemented via scripts: sonar glowing of monsters, wild camouflage invisibility (Changewing), healing-wings regeneration aura (Stormcutters), frost aura slowness (Groncicle, Woolly Howl), electric field ignition (Skrill), scorch and self-light particles (Monstrous Nightmare, Typhoomerang)
- Custom idle, walk, fly, and roar animations with an animation controller
- New items: Dragon Scale (stackable material) and Dragon Scale Armor (8 protection, 640 durability, chest slot)
- Dragons automatically attack hostile monsters, are nameable, and drop experience when killed by players

## Install

1. Download the add-on package containing the behavior pack (HTTYD_BP) and the resource pack (HTTYD_RP).
2. On Windows: double-click each `.mcpack`/pack files, or copy the `HTTYD_BP` and `HTTYD_RP` folders into `com.mojang/behavior_packs` and `com.mojang/resource_packs` respectively. On mobile, open the pack files with Minecraft to import them.
3. Create or edit a world. Under Add-Ons, activate **HTTYD Dragons BP** (behavior) and the matching resource pack.
4. Enable the "Beta APIs" experiment for the world (the scripts use the `@minecraft/server` API, version 1.9.0).
5. Start the world. An on-screen message confirms the add-on loaded.

## Use

1. Find dragons in your world (use spawn eggs from the creative menu or `/summon httyd:night_fury`).
2. Approach calmly. Crouch and look at the dragon (matching its gaze) to build trust slowly; watch the action bar for its mood and trust percentage.
3. Hold raw cod or salmon and interact to feed it, raising trust faster. At 60% trust the dragon is tamed and named after you.
4. Interact with empty hands to ride. While flying: look where you want to go, hold jump to climb, sneak to descend.
5. If you fall from your dragon, a nearby tamed dragon that trusts you will catch you and give you slow falling.
6. Beware alpha dragons: they hit hard and retaliate against heavy damage with a roar shockwave that knocks back and damages everything nearby.
7. Use Dragon Scales to craft or obtain Dragon Scale Armor for strong chest protection.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/854952e4-4f86-4e50-bad7-0bea4e4068d0?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=854952e4-4f86-4e50-bad7-0bea4e4068d0
