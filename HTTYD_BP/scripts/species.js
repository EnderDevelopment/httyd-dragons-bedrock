// Species table: stats and traits — "Dragons of the Archipelago" tier overhaul.
// Tiers: common, elite, guardian, alpha. Alphas are huge and command lesser dragons.
export const DRAGONS = {
  "httyd:night_fury":        { name: "Night Fury",         tier: "alpha",    health: 300, damage: 30, speed: 0.14, scale: 3.0, breath: "plasma",          breathDamage: 28, breathRange: 60, blast: true,  flight: "stealth",   rideable: true, passives: ["sonar", "stealth_dive", "night_vision", "alpha_command"] },
  "httyd:light_fury":        { name: "Light Fury",         tier: "alpha",    health: 280, damage: 26, speed: 0.15, scale: 2.8, breath: "plasma",          breathDamage: 24, breathRange: 55, blast: true,  flight: "stealth",   rideable: true, passives: ["camouflage", "night_vision", "alpha_command"] },
  "httyd:deadly_nadder":     { name: "Deadly Nadder",      tier: "elite",    health: 160, damage: 18, speed: 0.11, scale: 2.0, breath: "magnesium_fire",  breathDamage: 18, breathRange: 30,               flight: "flapping",  rideable: true, passives: ["spike_shot", "keen_sense"] },
  "httyd:groncicle":         { name: "Groncicle",          tier: "elite",    health: 220, damage: 20, speed: 0.09, scale: 2.2, breath: "ice",             breathDamage: 16, breathRange: 28,               flight: "soaring",   rideable: true, passives: ["frost_aura"] },
  "httyd:gronckle":          { name: "Gronckle",           tier: "common",   health: 240, damage: 22, speed: 0.07, scale: 1.8, breath: "lava_gob",        breathDamage: 18, breathRange: 20,               flight: "hovering",  rideable: true, passives: ["lava_rocks", "thick_hide"] },
  "httyd:hotburple":         { name: "Hotburple",          tier: "common",   health: 260, damage: 22, speed: 0.06, scale: 1.9, breath: "lava_gob",        breathDamage: 18, breathRange: 20,               flight: "hovering",  rideable: true, passives: ["lava_rocks", "sleeping_veil"] },
  "httyd:monstrous_nightmare":{ name: "Monstrous Nightmare",tier: "elite",   health: 200, damage: 21, speed: 0.11, scale: 2.1, breath: "kerosene_gel",    breathDamage: 20, breathRange: 32,               flight: "flapping",  rideable: true, passives: ["self_ignition", "land_scorch"] },
  "httyd:hideous_zippleback":{ name: "Hideous Zippleback", tier: "elite",    health: 230, damage: 19, speed: 0.08, scale: 2.3, breath: "gas_spark",       breathDamage: 22, breathRange: 26,               flight: "flapping",  rideable: true, passives: ["two_heads", "gas_cloud"] },
  "httyd:stormcutter":       { name: "Stormcutter",        tier: "guardian", health: 260, damage: 24, speed: 0.10, scale: 2.6, breath: "rings_of_fire",   breathDamage: 20, breathRange: 36,               flight: "quad_wing", rideable: true, passives: ["healing_wings", "omniscient_gaze"] },
  "httyd:cloudjumper":       { name: "Stormcutter Elder",  tier: "alpha",    health: 320, damage: 28, speed: 0.10, scale: 3.2, breath: "rings_of_fire",   breathDamage: 24, breathRange: 40,               flight: "quad_wing", rideable: true, passives: ["healing_wings", "pack_leader", "alpha_command"] },
  "httyd:rumblehorn":        { name: "Rumblehorn",         tier: "guardian", health: 250, damage: 24, speed: 0.10, scale: 2.4, breath: "rock_shot",       breathDamage: 20, breathRange: 30,               flight: "charging",  rideable: true, passives: ["tracker", "armored_charge"] },
  "httyd:crimson_goregutter":{ name: "Crimson Goregutter", tier: "guardian", health: 300, damage: 26, speed: 0.08, scale: 2.7, breath: "lava_gob",        breathDamage: 20, breathRange: 24,               flight: "gliding",   rideable: true, passives: ["axe_horns", "thunder_stomp"] },
  "httyd:deathgripper":      { name: "Deathgripper",       tier: "elite",    health: 200, damage: 24, speed: 0.12, scale: 2.0, breath: "acid",            breathDamage: 20, breathRange: 32,               flight: "flapping",  rideable: true, passives: ["venom_sting", "paralysis_venom"] },
  "httyd:sandwrath":         { name: "Sand Wraith",        tier: "elite",    health: 170, damage: 17, speed: 0.13, scale: 2.0, breath: "sand_blast",      breathDamage: 16, breathRange: 34,               flight: "desert_dart", rideable: true, passives: ["sand_cloak"] },
  "httyd:snaptrapper":       { name: "Snaptrapper",        tier: "elite",    health: 220, damage: 19, speed: 0.09, scale: 2.2, breath: "triple_gas",      breathDamage: 20, breathRange: 24,               flight: "flapping",  rideable: true, passives: ["triple_head", "lure_scent"] },
  "httyd:thunderdrum":       { name: "Thunderdrum",        tier: "guardian", health: 240, damage: 24, speed: 0.10, scale: 2.5, breath: "sonic_boom",      breathDamage: 22, breathRange: 26,               flight: "dolphin",   rideable: true, passives: ["sonic_boom", "amphibious"] },
  "httyd:changewing":        { name: "Changewing",         tier: "elite",    health: 170, damage: 18, speed: 0.12, scale: 2.0, breath: "acid",            breathDamage: 16, breathRange: 30,               flight: "flapping",  rideable: true, passives: ["camouflage", "hypnotic_gaze"] },
  "httyd:skrill":            { name: "Skrill",             tier: "guardian", health: 200, damage: 22, speed: 0.14, scale: 2.1, breath: "lightning",       breathDamage: 26, breathRange: 48,               flight: "bolt_dart", rideable: true, passives: ["storm_rider", "electric_field"] },
  "httyd:boneknapper":       { name: "Boneknapper",        tier: "guardian", health: 230, damage: 21, speed: 0.10, scale: 2.4, breath: "roar_blast",      breathDamage: 18, breathRange: 26,               flight: "soaring",   rideable: true, passives: ["bone_armor", "calming_song"] },
  "httyd:whispering_death":  { name: "Whispering Death",   tier: "elite",    health: 220, damage: 22, speed: 0.09, scale: 2.2, breath: "rings_of_fire",   breathDamage: 18, breathRange: 24,               flight: "burrow",    rideable: true, passives: ["tunneling", "spike_halo"] },
  "httyd:screaming_death":   { name: "Screaming Death",    tier: "alpha",    health: 400, damage: 32, speed: 0.10, scale: 3.5, breath: "rings_of_fire",   breathDamage: 24, breathRange: 30,               flight: "burrow",    rideable: true, passives: ["tunneling", "supersonic_scream", "giant_hide", "alpha_command"] },
  "httyd:typhoomerang":      { name: "Typhoomerang",       tier: "guardian", health: 240, damage: 22, speed: 0.12, scale: 2.4, breath: "spiral_fire",     breathDamage: 20, breathRange: 32,               flight: "cyclone",   rideable: true, passives: ["self_light", "fire_tornado"] },
  "httyd:woolhowl":          { name: "Woolly Howl",        tier: "elite",    health: 200, damage: 19, speed: 0.12, scale: 2.1, breath: "ice",             breathDamage: 16, breathRange: 34,               flight: "soaring",   rideable: true, passives: ["frost_aura", "mood_fire"] }
};

export function species(typeId) {
  return DRAGONS[typeId];
}

export const SPECIES_IDS = Object.keys(DRAGONS);
export const TIERS = { common: 1, elite: 2, guardian: 3, alpha: 4 };

// Dragons below alpha tier obey nearby alpha dragons of the same handler-or-wild state.
export function isAlpha(s) {
  return s && s.tier === "alpha";
}
