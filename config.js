// PROTOTYPE - NOT FOR PRODUCTION
// Question: 10 分钟的自动射击＋三选一成长，能否在浏览器里保持清晰、有压力又不卡顿，并让四种敌人行为一眼可读？
// Date: 2026-11-12
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)

  // ---- player -------------------------------------------------------------------------
  player_speed: { value: 285, min: 120, max: 520, step: 5 }, // px/s
  player_max_hp: { value: 100, min: 40, max: 300, step: 5 },
  player_radius: { value: 15, min: 8, max: 26, step: 1 }, // px
  invuln_time: { value: 0.85, min: 0.2, max: 2, step: 0.05 }, // s
  hit_shake: { value: 12, min: 0, max: 30, step: 1 },
  hit_flash: { value: 0.45, min: 0, max: 1, step: 0.05 },
  camera_lookahead: { value: 80, min: 0, max: 200, step: 5 }, // px ahead of movement
  camera_lerp: { value: 7, min: 1, max: 20, step: 0.5 }, // per second

  // ---- auto attack --------------------------------------------------------------------
  fire_interval: { value: 0.46, min: 0.08, max: 1.2, step: 0.01 }, // s between volleys
  bullet_damage: { value: 10, min: 2, max: 50, step: 1 },
  bullet_speed: { value: 650, min: 200, max: 1200, step: 10 }, // px/s
  bullet_life: { value: 1.15, min: 0.3, max: 3, step: 0.05 }, // s
  bullet_radius: { value: 6, min: 2, max: 14, step: 1 },
  attack_range: { value: 620, min: 200, max: 1600, step: 20 },
  pickup_radius: { value: 300, min: 20, max: 500, step: 5 },
  crystal_cap: { value: 280, min: 40, max: 600, step: 10 },

  // ---- progression --------------------------------------------------------------------
  xp_base: { value: 5, min: 1, max: 20, step: 1 },
  xp_growth: { value: 3, min: 0, max: 10, step: 1 },
  repair_heal: { value: 0.35, min: 0.1, max: 1, step: 0.05 }, // fraction of max hp

  // ---- the horde ----------------------------------------------------------------------
  enemy_cap: { value: 230, min: 40, max: 600, step: 10 },
  spawn_start: { value: 1.05, min: 0.2, max: 3, step: 0.05 }, // s between spawn ticks
  spawn_min: { value: 0.32, min: 0.08, max: 1, step: 0.01 },
  spawn_ramp: { value: 300, min: 60, max: 900, step: 10 }, // s to reach spawn_min
  spawn_batch: { value: 2, min: 1, max: 5, step: 1 }, // max spawns per tick at full ramp
  spawn_dist_min: { value: 720, min: 400, max: 1200, step: 10 },
  spawn_dist_max: { value: 920, min: 500, max: 1500, step: 10 },
  enemy_hp_growth: { value: 0.30, min: 0, max: 2, step: 0.05 }, // multiplier per minute
  enemy_damage_growth: { value: 0.12, min: 0, max: 2, step: 0.02 }, // multiplier per minute
  enemy_bullet_life: { value: 2.6, min: 0.5, max: 5, step: 0.1 },
  enemy_bullet_radius: { value: 7, min: 3, max: 16, step: 1 },

  // ---- wave timings -------------------------------------------------------------------
  elite_warn_time: { value: 285, min: 30, max: 600, step: 1 },
  elite_time: { value: 300, min: 30, max: 600, step: 1 },
  boss_warn_time: { value: 525, min: 30, max: 600, step: 1 },
  boss_time: { value: 540, min: 30, max: 600, step: 1 },
  victory_time: { value: 600, min: 60, max: 1200, step: 10 },

  // ---- swarm: a small dart that runs straight at you -----------------------------------
  swarm_hp: { value: 8, min: 1, max: 80, step: 1 },
  swarm_speed: { value: 105, min: 20, max: 260, step: 5 },
  swarm_damage: { value: 6, min: 1, max: 40, step: 1 },
  swarm_radius: { value: 11, min: 4, max: 30, step: 1 },
  swarm_xp: { value: 1, min: 1, max: 20, step: 1 },

  // ---- shooter: keeps its distance and fires aimed shots -------------------------------
  shooter_hp: { value: 20, min: 2, max: 160, step: 1 },
  shooter_speed: { value: 62, min: 10, max: 180, step: 2 },
  shooter_damage: { value: 9, min: 1, max: 50, step: 1 },
  shooter_radius: { value: 15, min: 5, max: 36, step: 1 },
  shooter_xp: { value: 3, min: 1, max: 30, step: 1 },
  shooter_range: { value: 280, min: 80, max: 600, step: 10 },
  shooter_fire: { value: 2.2, min: 0.3, max: 6, step: 0.1 },
  shooter_bullet_speed: { value: 245, min: 80, max: 500, step: 5 },
  shooter_bullet_damage: { value: 8, min: 1, max: 40, step: 1 },

  // ---- charger: slow, telegraphs, then dashes -----------------------------------------
  charger_hp: { value: 70, min: 5, max: 400, step: 5 },
  charger_speed: { value: 48, min: 10, max: 160, step: 2 },
  charger_damage: { value: 16, min: 2, max: 70, step: 1 },
  charger_radius: { value: 22, min: 8, max: 48, step: 1 },
  charger_xp: { value: 6, min: 1, max: 50, step: 1 },
  charger_telegraph: { value: 0.65, min: 0.15, max: 2, step: 0.05 },
  charger_dash_speed: { value: 520, min: 100, max: 1000, step: 10 },
  charger_dash_time: { value: 0.32, min: 0.1, max: 1, step: 0.02 },
  charger_cooldown: { value: 2.8, min: 0.5, max: 8, step: 0.1 },
  charger_trigger: { value: 330, min: 80, max: 700, step: 10 },

  // ---- elite / boss -------------------------------------------------------------------
  elite_hp_mult: { value: 4, min: 1, max: 12, step: 0.5 },
  elite_damage_mult: { value: 1.4, min: 1, max: 3, step: 0.1 },
  elite_radius_mult: { value: 1.3, min: 1, max: 2.5, step: 0.1 },
  elite_xp_mult: { value: 6, min: 1, max: 20, step: 0.5 },
  elite_death_bullets: { value: 12, min: 0, max: 32, step: 1 },
  boss_hp: { value: 1600, min: 100, max: 6000, step: 50 },
  boss_speed: { value: 38, min: 5, max: 120, step: 1 },
  boss_damage: { value: 24, min: 2, max: 100, step: 1 },
  boss_radius: { value: 48, min: 16, max: 100, step: 1 },
  boss_xp: { value: 60, min: 10, max: 300, step: 5 },
  boss_fire: { value: 2.6, min: 0.4, max: 8, step: 0.1 },
  boss_bullet_speed: { value: 215, min: 60, max: 500, step: 5 },
  boss_bullet_damage: { value: 12, min: 1, max: 60, step: 1 },
  boss_bullet_count: { value: 16, min: 4, max: 40, step: 1 },
  boss_summon_fire: { value: 6, min: 1, max: 20, step: 0.5 },

  // ---- upgrades: values applied per stack ---------------------------------------------
  upg_fire_rate: { value: 0.15, min: 0.02, max: 0.6, step: 0.01 }, // +15% rate per stack
  upg_damage: { value: 0.20, min: 0.02, max: 1, step: 0.01 }, // +20% damage per stack
  upg_speed: { value: 0.08, min: 0.01, max: 0.3, step: 0.01 }, // +8% move speed per stack
  upg_pickup: { value: 0.25, min: 0.02, max: 1, step: 0.01 }, // +25% pickup radius per stack
  upg_vitality_hp: { value: 20, min: 2, max: 80, step: 1 },
  upg_vitality_heal: { value: 20, min: 0, max: 80, step: 1 },
  upg_shield_damage: { value: 12, min: 1, max: 60, step: 1 },
  upg_shield_radius: { value: 78, min: 30, max: 180, step: 2 },
  upg_shield_hit_cd: { value: 0.35, min: 0.05, max: 1.5, step: 0.05 },

  // ---- caps on how many times an upgrade can be taken ---------------------------------
  max_fire_rate: { value: 8, min: 1, max: 20, step: 1 },
  max_damage: { value: 8, min: 1, max: 20, step: 1 },
  max_multishot: { value: 5, min: 0, max: 10, step: 1 },
  max_pierce: { value: 6, min: 0, max: 12, step: 1 },
  max_speed: { value: 8, min: 1, max: 20, step: 1 },
  max_pickup: { value: 8, min: 1, max: 20, step: 1 },
  max_vitality: { value: 8, min: 1, max: 20, step: 1 },
  max_shield: { value: 6, min: 0, max: 12, step: 1 },

  // ---- first-minute teaching ----------------------------------------------------------
  tutorial_time: { value: 9, min: 2, max: 30, step: 1 }, // s the two hints stay on screen
  message_time: { value: 2.6, min: 0.5, max: 6, step: 0.1 },
};
