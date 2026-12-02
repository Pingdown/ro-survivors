import { audio } from "../motor/recursos.js";
import { PX_PER_METER } from "../motor/camera.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import { random } from "../motor/sprite-de-personagem.js";
import { constant, scaleByLevel, um } from "../itens/qualidades.js";
import { Cn_2 as Cn, ProjectileSkill, c8 } from "./tipo-projetil.js";
import { M1_2 as M1 } from "./tipo-orbes.js";
import { jf } from "./tipo-zona.js";
import { A1 } from "./tipo-zeny.js";
import { Hu, effectAt, fxTexture, hitSpark, hm, x8_2 as x8 } from "../dados/atributos.js";
import { I8_2 as I8 } from "../efeitos/brasas.js";
import { Sk, _k, b7, v7, xk } from "../regras/melhorias.js";
import { E7 } from "./parametros.js";
import { _d_2 as _d, nT_2 as nT, oT_2 as oT, sT_2 as sT, tT } from "./cartas-de-skill.js";
import { L7, R7, iT_2 as iT } from "../efeitos/raios.js";
import { R1_2 as R1, pT } from "../efeitos/tornado.js";
import { Ci, Nr_2 as Nr, Uf, definePassive, defineWeaponSkill, fm_2 as fm, kT } from "./registro.js";
import { K9_2 as K9 } from "../_ordem/nucleo.js";

const t9 = 1.8;
const TT = 1.4;
const Ai =
  (t, e = t9) =>
  (a) =>
    t(a) * e;
const H1 = 1.25;
const $f = 1;
const N1 = 380;
const G1 = 10.580625;
const o9 = 4;
const O1 = (t, e) => 1 + Math.floor((t - 1) / o9);
hooks.cast.push((t, e) => {
  if (e.id !== "firebolt" || !t.runItems.deityLevel("firebolt")) return;
  const burnRamp = t.burnRamp;
  if (burnRamp.until <= t.time) {
    burnRamp.n = 0;
  }
  burnRamp.n = Math.min(_d.max, burnRamp.n + 1);
  burnRamp.until = t.time + _d.secs;
});
defineWeaponSkill(
  "firebolt",
  "Fire Bolt",
  "mg_firebolt",
  (t) =>
    t === 1
      ? "Bolas de fuego que caen del cielo sobre enemigos cercanos al azar. Cada nivel añade un bolt más (uno cada 4 mejoras, y sin cartas de daño)."
      : t % 2 === 1
        ? "+2 bolas."
        : "+25% daño.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(1.3),
      dmg: Ai((e) => G1 * 0.95 * (1 + 0.25 * Math.floor(e / 2))),
      count: um(1, 2),
      targetStep: $f,
      target: "random",
      range: N1,
      delay: 0.45,
      castSounds: ["ef_firearrow", "ef_firearrow2", "ef_firearrow3"],
      hit: () => Ci,
      burst: O1,
      fx: (e, a, o) => Hu(a, o, kT(), 450, 0.55),
    }),
);
const s9 = 1.7;
defineWeaponSkill(
  "coldbolt",
  "Cold Bolt",
  "mg_coldbolt",
  (t) =>
    t === 1
      ? "Saetas de hielo que caen del cielo y ralentizan (pueden aprender a congelar). Cada nivel añade un bolt más (uno cada 4 mejoras, y sin cartas de daño)."
      : t % 2 === 1
        ? "+2 saetas."
        : "+25% daño.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(1.6),
      dmg: Ai((e) => G1 * (1 + 0.25 * Math.floor(e / 2))),
      count: um(2, 2),
      targetStep: $f,
      target: "random",
      range: N1,
      delay: 0.45,
      castSounds: ["ef_icearrow1", "ef_icearrow2", "ef_icearrow3"],
      burst: O1,
      hit: () => ({ slow: s9, sounds: ["hit_fist3", "hit_fist4"] }),
      fx: (e, a, o) => (hm(e, a, o), Hu(a, o, [fxTexture("tex_icearrow")], 450, 0.55)),
    }),
);
defineWeaponSkill(
  "lightning",
  "Lightning Bolt",
  "mg_lightningbolt",
  (t) =>
    t === 1
      ? "Rayos sobre enemigos aleatorios. Cada nivel añade un bolt más (uno cada 4 mejoras, y sin cartas de daño)."
      : t % 2 === 0
        ? "+2 rayos."
        : "+25% daño.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(2.2),
      dmg: Ai((e) => G1 * 1.21 * (1 + 0.25 * Math.floor((e - 1) / 2))),
      count: (e) => 1 + Math.floor(e / 2),
      targetStep: $f,
      target: "random",
      range: N1,
      sound: "ef_lightbolt",
      hit: () => fm,
      burst: O1,
      delay: 0.45,
      fxOnHit: true,
      fx: (e, a, o) => effectAt("str_lightning", a, o, 0.75, 0),
      cast: true,
    }),
);
defineWeaponSkill(
  "soul_strike",
  "Soul Strike",
  "mg_soulstrike",
  (t) =>
    t === 1
      ? "Almas que vuelan curvadas hacia el enemigo (eficaz contra fantasmas). Cada nivel añade un alma más."
      : "+1 alma y +10% daño.",
  (t) =>
    (() => {
      let e = 0;
      return new ProjectileSkill(t, {
        cd: constant(1.7),
        dmg: Ai(scaleByLevel(10.35 * 1.25, 0.1)),
        count: constant(1),
        targetStep: $f,
        bonusTargets: (a, o) => {
          const s = a.buffValue("soulCharge");
          if (o) {
            a.clearBuff("soulCharge");
          }
          return s;
        },
        burst: (a) => 2 + a,
        burstGap: 0.15,
        target: "nearest",
        range: 420,
        delay: 0.25,
        sound: "ef_soulstrike",
        hit: () => ({ ...Nr }),
        fx: (a, o, s) => (x8(a, a.player, { x: o, y: s }, e++), null),
      });
    })(),
);
const TM = { delay: 0.3, stun: 0.8 };
function n9(t, e, a, o) {
  t.schedule(TM.delay, () => {
    iT(t, e, a, o);
    for (const s of t.enemiesInRadius(e, a, o)) {
      if (!s.def.boss) {
        t.applyStatus(s, { stun: TM.stun });
      }
    }
  });
}
defineWeaponSkill(
  "napalm",
  "Napalm Beat",
  "mg_napalmbeat",
  (t) =>
    t === 1
      ? "Golpe fantasma sobre el enemigo cercano y los de alrededor. Un instante después, un eco fantasma aturde 0,8 s a los de la zona (salvo jefes)."
      : "+20% daño y +10% área.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(1.2),
      dmg: Ai(scaleByLevel(20 * 1.25 * 1.15, 0.2)),
      count: constant(1),
      target: "nearest",
      range: 380,
      splash: scaleByLevel(55 * 1.35 * 1.15, 0.1),
      burst: () => 1,
      burstGap: 0.15,
      sound: "ef_napalmbeat",
      hit: () => Nr,
      onStrike: n9,
      fx: (e, a, o, s) => (iT(e, a, o, s), null),
    }),
);
const qd = 1.2;
const N0 = 1.5;
defineWeaponSkill(
  "fire_wall",
  "Fire Wall",
  "mg_firewall",
  (t) =>
    t === 1
      ? "Levanta un muro de fuego entre tú y los enemigos. Los que están dentro van un 25% más lentos."
      : "+2 llamas, +15% daño, más duración y menos casteo.",
  (t) => {
    const e = new jf(t, {
      countCards: 4,
      cd: constant(5),
      dmg: Ai(scaleByLevel(10.35 * H1, 0.15), TT),
      cells: (a) => 3 + 2 * (a - 1),
      duration: (a) => 3 + 0.4 * a,
      tick: 0.35,
      zoneSlow: true,
      cellRadius: 26 * qd * N0,
      gap: 34 * qd * N0,
      near: PX_PER_METER,
      fx: (a, o, s, n) =>
        effectAt(random() < 0.5 ? "str_firewall1" : "str_firewall2", o, s, 0.7 * qd * N0, 0, n),
      hit: () => ({ knock: 120, ...Ci }),
      sound: "ef_firewall",
      spin: (a) => (a.runItems.deityLevel("fire_wall") ? E7 : 0),
    });
    e.countStep = 2;
    return e;
  },
);
const r9 = 0.3;
defineWeaponSkill(
  "frost_diver",
  "Frost Diver",
  "mg_frostdiver",
  (t) =>
    t === 1
      ? "Estela de hielo por el suelo que congela al enemigo. No hace daño: solo control."
      : "+0,3 s de congelación.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(2.4),
      dmg: constant(0),
      count: constant(1),
      target: "nearest",
      range: 420,
      delay: 0.55,
      sound: "ef_frostdiver",
      moreTargets: true,
      countCards: 2,
      onStrike: (e, a, o, s, n, r) => {
        if (r && !n.dead && n.freezeUntil > e.time && e.runItems.deityLevel("frost_diver")) {
          e.frostDiverBolt(n);
        }
      },
      hit: (e, a) => ({
        freeze: a.eff("freeze") + r9 * (e - 1),
        freezeChance: 1,
        hitFx: (o, s) => effectAt("str_freeze", o, s, 0.9, 0),
        sound: "ef_frostdiver2",
      }),
      fx: (e, a, o) => new L7(e, e.player.x, e.player.y, a, o, 550),
    }),
);
const zM = { every: 3, reach: 300, time: 1.2 };
const RM = 10;
const qM = 2;
const i9 = 70;
defineWeaponSkill(
  "sight",
  "Sight",
  "mg_sight",
  (t) =>
    t === 1
      ? `Llamas que giran a tu alrededor durante ${RM} s y queman lo que tocan. Mientras están encendidas, cada ${zM.every} s salen disparadas hasta media distancia y vuelven, quemando todo lo que cruzan.`
      : "+1 llama y +15% daño.",
  (t) =>
    new M1(t, {
      uptime: RM,
      cdFromCast: true,
      noDurationCards: true,
      countCards: 4,
      count: (e) => e + 1,
      radius: i9,
      fixedRing: true,
      speed: 4.8,
      dmg: Ai(scaleByLevel(12.65 * H1 * 1.2, 0.15), TT),
      hitCd: 0.6,
      touch: 22 * qM,
      touchGrow: true,
      view: () => {
        const e = A1("fx_sight", 0.9 * qM);
        e.loop = true;
        return e;
      },
      sound: "ef_firehit",
      wave: zM,
      pulse: {
        every: sT,
        on: (e) => (e.runItems.deityLevel("sight") ? (audio.play("ef_firehit", 0.3, 2), true) : false),
        fn: (game, a, o, s, n) => {
          const r = oT * PX_PER_METER * game.stats.areaMult,
            i = effectAt(random() < 0.5 ? "str_firehit1" : "str_firehit2", a, o, 0.6 * (r / 48), 0);
          if (i) {
            game.addFx(i);
          }
          const l = s * tT(game.runItems.deityLevel("sight"));
          for (const d of game.enemiesInRadius(a, o, r))
            game.damageEnemy(d, l, { ...n, ...Ci, knock: 0, fromX: a, fromY: o, part: "Sightrasher" });
        },
      },
    }),
  6,
);
const zT = 1.1;
hooks.damageMult.push((t, e, a) => (a.src === "thunderstorm" && t.stats.firestorm ? zT : 1));
defineWeaponSkill(
  "thunderstorm",
  "Thunderstorm",
  "mg_thunderstorm",
  (t) => (t === 1 ? "Tormenta eléctrica sobre un grupo de enemigos." : "+20% daño, +10% área y más casteo."),
  (t) =>
    new Cn(t, {
      cd: constant(5),
      dmg: Ai(scaleByLevel(21.735 * H1 * 1.25, 0.2)),
      ticks: constant(7),
      interval: 0.16,
      area: scaleByLevel(95 * qd, 0.1),
      tickRadius: 45 * qd,
      hit: (e, a) => (a.element === "fire" ? Ci : fm),
      fxStart: (e, a, o, s, n, r, i) => (
        e.stats.stormVortex && e.vortexPull(s, n, i, K9),
        e.stats.firestorm
          ? (audio.play("ef_firewall", 0.45, 2), I8(e, s, n, i, 7 * 0.16))
          : (audio.play("magician_thunderstorm", 0.45, 2), effectAt("str_thunderstorm", s, n, 0.7 * qd, 0))
      ),
      fxTick: () => null,
      onEnd: (e, a, o, s, n, r, i) => {
        const l = e.runItems.deityLevel("thunderstorm");
        if (!l) return;
        const d = !!e.stats.firestorm;
        R7(e, a, o, s, d);
        audio.play(d ? "ef_firewall" : "magician_thunderstorm", 0.6, 2);
        for (const c of e.enemiesInRadius(a, o, s))
          e.damageEnemy(c, n * nT(l) * i, {
            ...r,
            knock: 180,
            fromX: a,
            fromY: o,
            part: "Lord of Vermilion",
          });
      },
    }),
);
definePassive(
  "sp_recovery",
  "Increase SP Recovery",
  "mg_srecovery",
  5,
  () => "+6 de Celeridad.",
  (t, e) => (t.haste += 0.06 * e),
);
definePassive(
  "energy_coat",
  "Energy Coat",
  "mg_energycoat",
  5,
  () => "-6% de daño recibido.",
  (t, e) => (t.damageReduction += 0.06 * e),
);
definePassive(
  "stone_curse",
  "Stone Curse",
  "mg_stonecurse",
  5,
  () => "+2% de probabilidad de petrificar al golpear.",
  (t, e) => (t.petrifyChance += 0.02 * e),
);
const Rp = { dmg: 0.08, secs: 3 };
hooks.hit.push((t, e, a, o) => {
  if (o.src === t.basicAttack && !e.dead && extStat(t, "preyMark") > 0) {
    e.preyUntil = t.time + Rp.secs;
  }
});
hooks.damageMult.push((t, e, a) =>
  a.src === "double_strafe" && e.preyUntil > t.time ? 1 + extStat(t, "preyMark") : 1,
);
defineWeaponSkill(
  "double_strafe",
  "Double Strafe",
  "ac_double",
  (t) =>
    t === 1
      ? "Salva muy rápida de flechas que vuelan curvadas hacia el enemigo más cercano, alternando de lado."
      : "+20% daño.",
  (t) =>
    new c8(t, {
      cd: constant(0.9),
      dmg: (e) => ((56 * 0.85) / Uf) * (1 + 0.2 * (e - 1)),
      count: constant(2),
      fixedCount: true,
      combo: true,
      range: 600,
      gap: 0.05,
      flight: 0.13,
      hitSound: "hit_arrow",
      hit: () => ({ normalMult: 1.25, hitFx: (e, a) => hitSpark(e, a) }),
      fx: (e, a, o, s, n) => new R1(e, a, o, s, n),
      sharp: (e) =>
        e.runItems.deityLevel("double_strafe")
          ? {
              mult: _k(),
              crit: xk,
              beyond: Sk * PX_PER_METER,
              width: v7,
              speed: b7,
              fx: (o, s, n, r) => new pT(o, s, n, r),
            }
          : null,
    }),
);

export { Rp as Rp_2, zT as zT_2 };
