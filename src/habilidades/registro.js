import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { assets, audio } from "../motor/recursos.js";
import { Wn_2 as Wn, translate, translateText } from "../i18n/traducao.js";
import { SheetSprite } from "../motor/sprite-animado.js";
import { GG_2 as GG, groundRing } from "../efeitos/circulos-magicos.js";
import { Tf_2 as Tf, VG, ZE, kf, lightningStrike } from "../efeitos/raios-desenho.js";
import { extStat, hooks, oO_2 as oO } from "../efeitos/escudos-e-faiscas.js";
import { GP } from "../regras/status-do-jogador.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill, StrikeSkill } from "./base.js";
import { PulseSkill } from "./tipo-pulso.js";
import { TriggeredSkill } from "./tipo-zona.js";
import { fxSprite } from "./tipo-zeny.js";
import {
  Es_2 as Es,
  Nf_2 as Nf,
  anchorTo,
  burstParticles,
  effectAt,
  f8_2 as f8,
  fxTexture,
  g8_2 as g8,
  hitSpark,
  m8_2 as m8,
} from "../dados/atributos.js";
import { V8_2 as V8 } from "../efeitos/pocoes.js";
import { hk, nf, ru } from "../regras/melhorias.js";
import { Ns } from "../efeitos/sagrado.js";
import { CT, MT, Qi } from "../efeitos/luz-sagrada.js";
import { fc, sK } from "../_ordem/nucleo.js";

const AT = {
  bash: 5,
  sword_dance: 13,
  magnum: 10,
  provoke: 15,
  demoralizing_shout: 20,
  shield_bash: 10,
  endure: 25,
  hp_recovery: 20,
  firebolt: 6,
  coldbolt: 6,
  lightning: 7,
  soul_strike: 3.5,
  napalm: 6,
  frost_diver: 7,
  fire_wall: 14,
  thunderstorm: 12,
  sight: 20,
  double_strafe: 3,
  arrow_shower: 10,
  arrow_rain: 10,
  retreat: 9,
  arcane_shot: 6,
  fire_arrow: 8,
  arrow_repel: 8,
  concentration: 25,
  heal: 10,
  holy_light: 6,
  ruwach: 20,
  decrease_agi: 14,
  signum_crucis: 15,
  aqua_benedicta: 14,
  blessing: 25,
  holy_smite: 5,
  envenom: 2.5,
  sand_attack: 7,
  poison_bomb: 11.5,
  shadowstep: 16,
  fan_of_knives: 9,
  caltrops: 9,
  throw_stone: 6,
  hiding: 20,
  mammonite: 4.5,
  cart_revolution: 9,
  zeny_rain: 9,
  cart_rush: 8,
  vending: 13,
  crazy_uproar: 25,
  enlarge_weight: 50,
  tornado_kick: 8,
  heel_drop: 6,
  roundhouse: 8,
  counter_kick: 6,
  sprint: 18,
  shuriken: 4,
  kunai: 5,
  huuma: 8,
  flaming_petals: 10,
  lightning_strike: 12,
  triple_action: 4,
  rapid_shower: 6,
  spread_attack: 8,
  desperado: 12,
  ground_drift: 10,
  tracking: 10,
};
const ET = {
  bash: ["melee", "single", "physical", "neutral"],
  magnum: ["aura", "area", "melee", "physical", "fire"],
  sword_dance: ["aura", "area", "melee", "physical", "neutral"],
  provoke: ["aura", "area", "neutral"],
  demoralizing_shout: ["aura", "area", "melee", "physical", "neutral"],
  shield_bash: ["melee", "projectile", "pierce", "physical", "neutral"],
  endure: ["buff"],
  hp_recovery: ["buff"],
  firebolt: ["ranged_strike", "multi", "burst", "magic", "fire"],
  coldbolt: ["ranged_strike", "multi", "burst", "magic", "water"],
  lightning: ["ranged_strike", "multi", "burst", "magic", "wind"],
  soul_strike: ["ranged_strike", "multi", "burst", "magic", "ghost"],
  napalm: ["ranged_strike", "area", "magic", "ghost"],
  frost_diver: ["ranged_strike", "single", "magic", "water"],
  fire_wall: ["ground", "area", "persistent", "magic", "fire"],
  sight: ["orbit", "magic", "fire"],
  thunderstorm: ["ground", "area", "magic", "wind"],
  double_strafe: ["projectile", "single", "physical", "neutral"],
  arrow_shower: ["ranged_strike", "area", "physical", "neutral"],
  arrow_rain: ["ground", "area", "physical", "neutral"],
  retreat: ["projectile", "single", "pierce", "physical", "neutral"],
  arcane_shot: ["ranged_strike", "single", "physical", "hybrid", "ghost"],
  fire_arrow: ["ranged_strike", "area", "physical", "hybrid", "fire"],
  arrow_repel: ["projectile", "pierce", "physical", "neutral"],
  concentration: ["buff"],
  heal: ["aura", "area", "magic", "holy"],
  holy_light: ["ranged_strike", "multi", "magic", "holy"],
  ruwach: ["orbit", "magic", "holy"],
  decrease_agi: ["aura", "area", "magic", "holy"],
  signum_crucis: ["ground", "area", "persistent", "magic", "holy"],
  aqua_benedicta: ["ground", "area", "persistent", "magic", "holy"],
  blessing: ["buff"],
  holy_smite: ["melee", "single", "physical", "holy"],
  envenom: ["melee", "single", "physical", "neutral"],
  sand_attack: ["melee", "area", "physical", "earth"],
  poison_bomb: ["melee", "area", "physical", "neutral"],
  shadowstep: ["buff", "melee", "physical"],
  fan_of_knives: ["melee", "aura", "area", "physical", "neutral"],
  caltrops: ["melee", "ground", "area", "persistent", "physical", "neutral"],
  throw_stone: ["melee", "projectile", "single", "physical", "neutral"],
  hiding: ["buff"],
  mammonite: ["melee", "single", "physical", "neutral"],
  cart_revolution: ["melee", "area", "physical", "neutral"],
  zeny_rain: ["melee", "ground", "area", "physical", "neutral"],
  cart_rush: ["melee", "area", "physical", "neutral"],
  vending: ["melee", "ground", "area", "physical", "neutral"],
  crazy_uproar: ["buff"],
  enlarge_weight: ["buff"],
  tornado_kick: ["aura", "area", "physical", "neutral"],
  heel_drop: ["melee", "single", "physical", "neutral"],
  roundhouse: ["aura", "area", "physical", "neutral"],
  counter_kick: ["aura", "area", "physical", "neutral"],
  sprint: ["buff"],
  shuriken: ["projectile", "single", "physical", "neutral"],
  kunai: ["projectile", "single", "physical", "neutral"],
  huuma: ["projectile", "pierce", "return", "physical", "neutral"],
  flaming_petals: ["ground", "area", "magic", "fire"],
  lightning_strike: ["aura", "area", "magic", "wind"],
  triple_action: ["projectile", "single", "physical", "neutral"],
  rapid_shower: ["projectile", "single", "physical", "neutral"],
  spread_attack: ["aura", "area", "physical", "neutral"],
  desperado: ["aura", "area", "physical", "neutral"],
  ground_drift: ["ground", "area", "physical", "neutral"],
  tracking: ["ranged_strike", "single", "physical", "neutral"],
  atk_bow: ["projectile", "single", "physical", "neutral"],
  atk_gun: ["projectile", "single", "physical", "neutral"],
  atk_shuriken: ["projectile", "single", "physical", "neutral"],
  atk_rod: ["projectile", "single", "magic", "neutral"],
  atk_infused: ["projectile", "single", "magic", "neutral"],
  atk_infused_melee: ["melee", "single", "magic", "neutral"],
  atk_sword: ["melee", "single", "physical", "neutral"],
  atk_twohand: ["melee", "single", "physical", "neutral"],
  atk_axe2: ["melee", "single", "physical", "neutral"],
  atk_axe: ["melee", "single", "physical", "neutral"],
  atk_spear: ["melee", "single", "physical", "neutral"],
  atk_lance: ["melee", "single", "physical", "neutral"],
  atk_dagger: ["melee", "single", "physical", "neutral"],
  atk_blunt: ["melee", "single", "physical", "neutral"],
  atk_fist: ["melee", "single", "physical", "neutral"],
  atk_katar: ["melee", "single", "physical", "neutral"],
  atk_knuckle: ["melee", "single", "physical", "neutral"],
  atk_book: ["melee", "single", "physical", "neutral"],
  atk_instrument: ["projectile", "single", "physical", "neutral"],
  atk_whip: ["ranged_strike", "single", "physical", "neutral"],
};
function cf(t) {
  const e = ET[t];
  if (!e) throw new Error(`Skill sin etiquetas: ${t}`);
  return [...e, ...(Kf[t] ? ["cast"] : []), ...(t.startsWith("atk_") ? ["basic"] : [])];
}
function j1(t) {
  return (
    t.find((e) => ["neutral", "fire", "water", "wind", "earth", "holy", "ghost"].includes(e)) ?? "neutral"
  );
}
const Uf = 1.5;
const PT = {
  bash: "single",
  sword_dance: "aoe",
  magnum: "aoe",
  provoke: "control",
  demoralizing_shout: "control",
  shield_bash: "projectile",
  endure: "buff",
  hp_recovery: "buff",
  firebolt: "multi",
  coldbolt: "multi",
  lightning: "multi",
  soul_strike: "multi",
  napalm: "aoe",
  fire_wall: "zone",
  frost_diver: "single",
  sight: "orbit",
  thunderstorm: "aoe",
  double_strafe: "projectile",
  arrow_shower: "aoe",
  arrow_rain: "aoe",
  retreat: "single",
  arcane_shot: "single",
  fire_arrow: "aoe",
  arrow_repel: "projectile",
  concentration: "buff",
  heal: "aoe",
  holy_light: "multi",
  ruwach: "orbit",
  decrease_agi: "control",
  signum_crucis: "zone",
  aqua_benedicta: "zone",
  blessing: "buff",
  holy_smite: "single",
  envenom: "single",
  sand_attack: "aoe",
  poison_bomb: "aoe",
  shadowstep: "buff",
  fan_of_knives: "aoe",
  caltrops: "zone",
  hiding: "buff",
  throw_stone: "projectile",
  mammonite: "single",
  cart_revolution: "aoe",
  zeny_rain: "aoe",
  cart_rush: "aoe",
  vending: "zone",
  crazy_uproar: "buff",
  enlarge_weight: "buff",
  tornado_kick: "aoe",
  heel_drop: "single",
  roundhouse: "aoe",
  counter_kick: "aoe",
  sprint: "buff",
  shuriken: "projectile",
  kunai: "projectile",
  huuma: "projectile",
  flaming_petals: "aoe",
  lightning_strike: "aoe",
  triple_action: "projectile",
  rapid_shower: "projectile",
  spread_attack: "aoe",
  desperado: "aoe",
  ground_drift: "aoe",
  tracking: "single",
  atk_bow: "projectile",
  atk_gun: "projectile",
  atk_shuriken: "projectile",
  atk_rod: "projectile",
  atk_infused: "projectile",
  atk_infused_melee: "single",
  atk_sword: "single",
  atk_twohand: "single",
  atk_spear: "single",
  atk_lance: "single",
  atk_axe2: "single",
  atk_axe: "single",
  atk_dagger: "single",
  atk_blunt: "single",
  atk_fist: "single",
  atk_katar: "single",
  atk_knuckle: "single",
  atk_book: "single",
  atk_instrument: "projectile",
  atk_whip: "single",
};
function uf(t) {
  const e = PT[t];
  if (!e) throw new Error(`Skill sin tipo: ${t}`);
  return e;
}
const SKILLS = {};
const I1 = (t = 1) => {
  const sheetSprite = new SheetSprite(assets.sheet("fx_arrow"), "a2");
  sheetSprite.scale.set(t);
  return sheetSprite;
};
const Ur = (t, e = 1, a = false, o = 16777215) => {
  const sprite = new Sprite(fxTexture(t));
  sprite.anchor.set(0.5);
  sprite.scale.set(e);
  sprite.tint = o;
  if (a) {
    sprite.blendMode = "add";
  }
  return sprite;
};
const kT = () => [1, 2, 3, 4, 5, 6].map((t) => fxTexture("tex_firebolt" + t));
const Nr = { hitFx: (t, e) => hitSpark(t, e), sound: "ef_hit2" };
const Gs = { hitFx: (t, e) => hitSpark(t, e) };
const pc = { hitFx: (t, e) => hitSpark(t, e), sounds: m8 };
const Ci = {
  hitFx: (t, e) => Nf(["str_firehit1", "str_firehit2", "str_firehit3"], t, e, 0.55, 0),
  sound: "ef_firehit",
};
const fm = {
  hitFx: (t, e) => Nf(["str_windhit1", "str_windhit2", "str_windhit3"], t, e, 0.55, 0),
  sounds: ["hit_fist1", "hit_fist2", "hit_fist3"],
};
function Wf(t) {
  const desc = t.desc;
  t.desc = (a, o) => translateText(desc(a, o));
  SKILLS[t.id] = Wn(t, ["name"]);
}
const hy = 8;
function defineWeaponSkill(t, e, a, o, s, n = hy) {
  Wf({
    id: t,
    name: e,
    icon: a,
    kind: "weapon",
    maxLevel: n,
    desc: o,
    type: uf(t),
    tags: cf(t),
    create: (r = t) => {
      const i = s(r);
      i.type = uf(t);
      i.tags = cf(t);
      i.element = j1(i.tags);
      i.effects = CT[t] ?? [];
      const l = AT[t];
      if (l === undefined) throw new Error(`Skill sin enfriamiento: ${t}`);
      const d = i.cooldown();
      if (i.type !== "buff" && i.type !== "control" && i.type !== "orbit" && d > 0 && l > d) {
        i.dmgScale = Math.min(Uf, Math.sqrt(l / d));
      }
      i.cdBase = l;
      const c = Kf[t];
      if (c) {
        i.castKind = c[0];
        i.castTime = GP[i.castKind];
        i.castByLevel = Tp[t] ?? null;
        i.castOffset = py[t] ?? 0;
      }
      return i;
    },
  });
}
const Tp = {
  thunderstorm: (t) => 1 + (4 * (t - 1)) / (hy - 1),
  fire_wall: (t) => 2 - (t - 1) / (hy - 1),
  soul_strike: () => 1,
  aqua_benedicta: () => 1,
  decrease_agi: () => 1.5,
};
const py = { firebolt: -0.1, lightning: 0.2 };
const Kf = {
  firebolt: ["single", "fire"],
  coldbolt: ["single", "water"],
  lightning: ["single", "wind"],
  soul_strike: ["single", "ghost"],
  napalm: ["single", "ghost"],
  frost_diver: ["single", "water"],
  fire_wall: ["area", "fire"],
  thunderstorm: ["area", "wind"],
  holy_light: ["single", "holy"],
  decrease_agi: ["area", "holy"],
  signum_crucis: ["area", "holy"],
  aqua_benedicta: ["area", "holy"],
  arrow_repel: ["single", "neutral"],
  huuma: ["single", "neutral"],
  flaming_petals: ["area", "fire"],
  lightning_strike: ["area", "wind"],
  tracking: ["single", "neutral"],
  ground_drift: ["area", "neutral"],
};
function definePassive(t, e, a, o, s, n) {
  Wf({ id: t, name: e, icon: a, kind: "passive", maxLevel: o, desc: s, passive: n });
}
const XW = 70;
const JW = {
  label: "Probabilidad de aturdir",
  byRarity: [0.01, 0.02, 0.03, 0.04, 0.05],
  max: 0.4,
  fmt: "pct",
};
const QW = 1.2;
const xM = new Map();
function ZW(t) {
  const e = t.dmgRiderValue();
  if (e <= 0) return Nr;
  let a = xM.get(e);
  if (!a) {
    xM.set(e, (a = { ...Nr, stun: QW, stunChance: e }));
  }
  return a;
}
defineWeaponSkill(
  "bash",
  "Bash",
  "sm_bash",
  (t) =>
    t === 1
      ? "Golpe potente al enemigo más cercano. Sus cartas de daño le dan probabilidad de aturdir."
      : "+3% daño y +10% alcance.",
  (t) => {
    const strikeSkill = new StrikeSkill(t, {
      cd: constant(0.9),
      dmg: scaleByLevel(183.75 / Uf, 0.03),
      range: scaleByLevel(100, 0.1),
      hit: (a, o) => ZW(o),
      sound: "ef_bash",
      fx: (a) => Es(a.player.x, a.player.y),
      slam: { r: XW, fx: V8 },
    });
    strikeSkill.dmgRider = JW;
    return strikeSkill;
  },
);
const e9 = 0.25;
const SM = new WeakMap();
hooks.hit.push((t, e, a, o) => {
  if (o.src !== "bash" || a <= 0 || !t.runItems.deityLevel("bash")) return;
  let s = SM.get(t);
  if (!s) {
    SM.set(t, (s = { at: -1 / 0, n: 0 }));
  }
  if (t.time - s.at > e9) {
    s.at = t.time;
    s.n = 0;
  }
  s.n++;
  t.addBuff("bashGuard", nf.reduction, s.at + nf.secs * s.n - t.time, "bash");
});
hooks.hurt.push((t, e) => {
  const a = e > 0 ? t.buffValue("bashGuard") : 0;
  return a > 0 ? Math.max(1, Math.round(e * (1 - a))) : e;
});
const wM = { secs: 10, stacks: 2 };
const qh = { secs: 30, dmg: 0.35, cd: 90 };
const MM = new WeakMap();
function CM(game, e) {
  const player = game.player;
  if (e) {
    game.addFx(Ns(game, player.x, player.y, { r: 46, h: 360, color: 16769658, ms: 900, sparks: 40 }));
    game.addFx(fxSprite("fx_angel", player.x, player.y, { ms: 1200 }));
    groundRing(game, player, 140, 16766810, 700);
    game.addFx(
      anchorTo(
        burstParticles(player.x, player.y, fxTexture("tex_pok3"), 18, 16773280, 1200, 160, 0.5),
        player,
      ),
    );
    audio.play("ef_angelus", 0.6);
  } else {
    game.addFx(Ns(game, player.x, player.y, { r: 30, h: 220, color: 13217914, ms: 700, sparks: 14 }));
    groundRing(game, player, 120, 14204794, 800);
    game.addFx(
      anchorTo(
        burstParticles(player.x, player.y, fxTexture("tex_pok3"), 22, 14207120, 1100, 128, 0.4),
        player,
      ),
    );
    audio.play("ef_endure", 0.35);
  }
}
const a9 = { secs: 3 };
const AM = new WeakMap();
hooks.hurt.push((t, e) => {
  if (e <= 0) return e;
  const a = extStat(t, "guardUp"),
    o = t.time - (AM.get(t) ?? -1 / 0) >= a9.secs;
  AM.set(t, t.time);
  return a <= 0 || !o
    ? e
    : (groundRing(t, t.player, 46, 14674175, 280), Math.max(1, Math.round(e * (1 - Math.min(0.9, a)))));
});
hooks.hurt.push((t, e) => {
  if (e <= 0) return e;
  if (t.hp - e <= 0 && extStat(t, "lastBreath") && t.time >= (MM.get(t) ?? 0)) {
    MM.set(t, t.time + qh.cd);
    t.healPlayer(t.stats.maxHp);
    t.addBuff("lastBreath", qh.dmg, qh.secs, "endure");
    CM(t, true);
    t.events.onAnnounce(translate("¡Último aliento!"));
    t.schedule(qh.secs, () => {
      if (!t.player.dead) {
        CM(t, false);
      }
    });
    return 0;
  }
  const a = extStat(t, "wallRage");
  if (a > 0) {
    const o = Math.min(wM.stacks, Math.round(t.buffValue("wallRage") / a) + 1);
    t.addBuff("wallRage", a * o, wM.secs, "provoke", o);
  }
  return e;
});
hooks.damageMult.push((t) => (1 + t.buffValue("wallRage")) * (1 + t.buffValue("lastBreath")));
hooks.damageMult.push((t, e, a) => {
  var s, n;
  const o = extStat(t, "areaSkillDmg");
  return o > 0 &&
    a.src &&
    (n = (s = SKILLS[a.src]) == null ? undefined : s.tags) != null &&
    n.includes("area")
    ? 1 + o
    : 1;
});
const zp = { dmg: 0.25, burn: 2.5, time: 5 };
hooks.damageMult.push((t, e, a) => (a.src === "magnum" && extStat(t, "magnumInferno") > 0 ? zp.dmg : 1));
hooks.hit.push((t, e, a, o) => {
  if (!(a <= 0 || e.dead || o.src !== "magnum" || extStat(t, "magnumInferno") <= 0)) {
    t.ignite(e, (a / zp.dmg) * zp.burn, "magnum", false, zp.time);
  }
});
defineWeaponSkill(
  "magnum",
  "Magnum Break",
  "sm_magnum",
  (t) => (t === 1 ? "Explosión de fuego a tu alrededor que repele enemigos." : "+20% daño y +12% área."),
  (t) =>
    new PulseSkill(t, {
      halo: 16752704,
      cd: constant(4),
      dmg: scaleByLevel(28 * 1.3, 0.2),
      radius: scaleByLevel(115 * 1.25, 0.12),
      hit: () => ({ knock: 260 }),
      sound: "ef_magnumbreak",
      fx: (e, a, o) => (g8(e, a, o), null),
      cast: (e, a) => {
        groundRing(e, e.player, a, 16752704);
        GG(e, e.player, a, 16752704);
        if (e.runItems.deityLevel("magnum")) {
          groundRing(e, e.player, a * 1.15, 16738848, 520);
          e.igniteWeapon(ru.buff);
        }
      },
    }),
);
const EM = 0.44;
const PM = 0.8;
defineWeaponSkill(
  "sword_dance",
  "Sword Dance",
  "kn_brandishspear",
  () =>
    `Danza de espadas: crece desde ti y se abre en tres pulsos de tajos, cada uno más lejos. Lo que tienes cerca recibe todos, pero solo el primero le hace el daño entero; los demás, un ${Math.round(PM * 100)}%.`,
  (t) =>
    new PulseSkill(t, {
      halo: 14674175,
      cd: constant(9),
      dmg: scaleByLevel(14 * Math.sqrt(9 / 3) * 0.65, 0.2),
      radius: scaleByLevel(185, 0.08),
      ticks: constant(3),
      maxTicks: 4,
      grow: EM,
      repeatHit: PM,
      hit: () => Gs,
      sound: "hit_sword",
      fx: () => null,
      fixedRadius: (e) => {
        if (!extStat(e, "danceReach")) return null;
        const weapon = e.weapons.find((weapon2) => fc(weapon2.id));
        return weapon instanceof StrikeSkill ? weapon.reach(e) : null;
      },
      cast: (game, a, o, s) => {
        const n = (o - 1) * s * 1e3 + 700,
          r = game.runItems.deityLevel("sword_dance");
        game.addFx(VG(game, game.player, a, 0, n, r > 0, 5, EM * 1e3));
        if (r) {
          game.schedule((o - 1) * s, () => game.chargeWeapon(r, hk));
        }
      },
    }),
);
defineWeaponSkill(
  "provoke",
  "Provoke",
  "sm_provoke",
  (t) => `Provoca a los enemigos cercanos: reciben +${15 + 5 * t}% de daño durante 5 s.`,
  (t) =>
    new PulseSkill(t, {
      halo: 16734790,
      cd: constant(6),
      dmg: constant(0),
      radius: scaleByLevel(170, 0.08),
      hit: (e, a) => ({
        mark: a.eff("mark"),
        markTime: a.eff("markTime"),
        hitFx: (o, s) => effectAt("str_provoke", o, s, 0.8, 0),
      }),
      sound: "swordman_provoke",
      fx: () => null,
      cast: (e, a) => {
        var o;
        groundRing(e, e.player, a, 16734790);
        if (e.runItems.deityLevel("provoke")) {
          e.chainProvoked(
            a,
            ((o = e.weapons.find((weapon) => weapon.id === "provoke")) == null
              ? undefined
              : o.eff("markTime")) ?? 5,
          );
        }
      },
    }),
  6,
);
defineWeaponSkill(
  "demoralizing_shout",
  "Demoralizing Shout",
  "dc_scream",
  (t) =>
    `Grito que desmoraliza a los enemigos cercanos: hacen un ${18 + 2 * t}% menos de daño durante 6 s. También les hace un poco de daño.`,
  (t) =>
    new PulseSkill(t, {
      halo: 12166120,
      cd: constant(6),
      dmg: scaleByLevel(8 * 1.25, 0.15),
      radius: scaleByLevel(170, 0.08),
      hit: (e, a) => ({ weaken: a.eff("weaken"), weakenTime: 6, knock: 18, hitFx: (o, s) => kf(o, s) }),
      sound: "ef_rageburst",
      fx: () => null,
      cast: (game, a) => {
        const o = game.runItems.deityLevel("demoralizing_shout");
        game.addFx(ZE(game, game.player, a, o > 0));
        if (o) {
          game.stealMorale(a, o);
        }
        game.addFx(anchorTo(f8(27, game.player.x, game.player.y, 175), game.player));
      },
    }),
  6,
);
const kM = 0.25;
defineWeaponSkill(
  "shield_bash",
  "Shield Bash",
  "sm_shieldbash",
  (t) =>
    t === 1
      ? `Proyectas un escudo de luz hacia el enemigo más cercano: golpea a todo lo que atraviesa. Si lanzas varios, a cada enemigo solo le hace el daño entero el primero que le alcanza; los demás, un ${Math.round(kM * 100)}%. Requiere escudo.`
      : "+25% daño.",
  (t) =>
    new ConfiguredSkill(t, {
      countCards: 2,
      targetCards: 3,
      bossMain: () => sK.shield_bash,
      cd: constant(10),
      dmg: scaleByLevel(52, 0.25),
      count: constant(1),
      repeatHit: kM,
      speed: 434,
      aim: "spread",
      spread: 0.3,
      pierce: constant(99),
      radius: 68,
      life: 0.57,
      windup: 0.5,
      formAt: 60,
      surge: true,
      ringWhen: (e) => e.runItems.deityLevel("shield_bash") > 0,
      reach: true,
      cover: true,
      aspects: ["dmg", "cd", "count", "targets", "area", "reach"],
      view: () => new Container(),
      orient: null,
      sound: "ef_shieldpress",
      model: (game, a) =>
        new oO(game, a * 2, {
          launch: (o, s) => {
            game.shake(0.18, 6);
            game.addFx(lightningStrike(game, o, s, 70 * a));
            audio.play("ef_magnumbreak", 0.35, 2);
          },
          end: (o, s) => {
            game.shake(0.12, 4);
            game.addFx(lightningStrike(game, o, s, 55 * a));
            audio.play("ef_hit2", 0.5, 3);
          },
        }),
      hit: () => ({ knock: 150, hitFx: (e, a) => Tf(e, a, 2) }),
    }),
);
SKILLS.shield_bash.needsShield = true;
definePassive(
  "sword_mastery",
  "Sword Mastery",
  "sm_sword",
  5,
  () => "+8% de daño.",
  (t, e) => (t.damageMult += 0.08 * e),
);
definePassive(
  "two_hand",
  "Two-Hand Mastery",
  "sm_twohand",
  5,
  () => "+8% de área y alcance.",
  (t, e) => (t.areaMult += 0.08 * e),
);
defineWeaponSkill(
  "endure",
  "Endure",
  "sm_endure",
  (t) => `Aguantas los golpes: recibes -${20 + 4 * t}% de daño durante 8 s.`,
  (t) =>
    new TriggeredSkill(t, constant(18), (game, a, o) => {
      if (!game.enemiesInRadius(game.player.x, game.player.y, 200).length) return false;
      audio.play("ef_endure", 0.5);
      game.player.cast();
      game.addFx(anchorTo(Es(game.player.x, game.player.y), game.player));
      const s = (8 + extStat(game, "endureSecs")) * o.dur(game);
      game.addBuff("reduction", Math.min(MT, o.eff("reduction") + game.stats.endureReduction), s, o.id);
      const n = extStat(game, "endureHeal");
      if (n > 0 && game.hp < game.stats.maxHp) {
        game.healPlayer((game.stats.maxHp - game.hp) * n);
      }
      const r = game.runItems.deityLevel("endure");
      if (r) {
        game.raiseBastion(r, s);
      }
      return true;
    }),
  6,
);
defineWeaponSkill(
  "hp_recovery",
  "Increase HP Recovery",
  "sm_recovery",
  () =>
    `Regeneras un ${Math.round(Qi.pct * 100)}% de tu vida máxima por segundo durante ${Qi.secs} s. Solo se lanza con menos del ${Math.round(Qi.below * 100)}% de vida.`,
  (t) =>
    new TriggeredSkill(t, constant(15), (game, a, o) =>
      game.hp >= game.stats.maxHp * Qi.below
        ? false
        : (audio.play("heal", 0.4),
          game.addFx(
            anchorTo(
              burstParticles(
                game.player.x,
                game.player.y,
                fxTexture("tex_pok3"),
                10,
                12124088,
                1100,
                128,
                0.3,
              ),
              game.player,
            ),
          ),
          game.addBuff("regen", game.stats.maxHp * o.eff("heal"), Qi.secs * o.dur(game), o.id),
          game.runItems.deityLevel("hp_recovery") && game.plantYggdrasil(Qi.secs * o.dur(game)),
          true),
    ),
  6,
);
definePassive(
  "auto_berserk",
  "Auto Berserk",
  "sm_autoberserk",
  3,
  (t) => `Con menos del 40% de vida haces +${20 * t}% de daño.`,
  (t, e) => (t.lowHpDamage += 0.2 * e),
);

export {
  AT as AT_2,
  Ci,
  ET,
  Gs,
  I1,
  Kf as Kf_2,
  Nr as Nr_2,
  PT as PT_2,
  SKILLS,
  Tp,
  Uf,
  Ur,
  Wf as Wf_2,
  cf as cf_2,
  definePassive,
  defineWeaponSkill,
  fm as fm_2,
  j1,
  kT,
  pc,
  py as py_2,
  uf,
};
