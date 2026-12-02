import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { audio } from "../motor/recursos.js";
import { lightningStrike } from "../efeitos/raios-desenho.js";
import { QG_2 as QG, e6 } from "../efeitos/moedas-e-sombras.js";
import { z6 } from "../efeitos/particulas.js";
import { D6 } from "../efeitos/fragmentos.js";
import { H6, N6 } from "../efeitos/combinacoes-elementais.js";
import { detAtan2, detCos, detSin, nextRandom, random } from "../motor/sprite-de-personagem.js";
import { of, vecLength } from "../entidades/atores.js";
import { constant, scaleByLevel, um } from "../itens/qualidades.js";
import { ConfiguredSkill, StrikeSkill } from "./base.js";
import { Cn_2 as Cn, ProjectileSkill } from "./tipo-projetil.js";
import { PulseSkill } from "./tipo-pulso.js";
import { TriggeredSkill } from "./tipo-zona.js";
import { A1, Hf_2 as Hf, If, P1, nk, rk } from "./tipo-zeny.js";
import { anchorTo, effectAt, hitSpark, ik, uc_2 as uc, v8_2 as v8 } from "../dados/atributos.js";
import { c7, eM_2 as eM, rf, u7 } from "../regras/melhorias.js";
import { vT_2 as vT } from "../efeitos/fogo-e-fumaca.js";
import { CT, ST, wT } from "../efeitos/luz-sagrada.js";
import {
  AT_2 as AT,
  Ci,
  ET,
  Gs,
  Kf_2 as Kf,
  Nr_2 as Nr,
  PT_2 as PT,
  SKILLS,
  Ur,
  Wf_2 as Wf,
  cf_2 as cf,
  definePassive,
  defineWeaponSkill,
  fm_2 as fm,
  j1,
  pc,
  uf,
} from "./registro.js";

const ni = { dmg: 115, seconds: ST, lure: 280 * 1.15 * 0.75, knock: 260, perSecond: 0.04 };
const nC = 0.5;
const rC = 0.33;
const yQ = ni.seconds;
const iC = { dmg: 1.5, mark: 10 };
const W9 = 90;
const lC = 0.5;
const dC = 0.2;
defineWeaponSkill(
  "vending",
  "Vending",
  "mc_vending",
  (t) =>
    t === 1
      ? `Plantas una máquina expendedora: los ${wT} enemigos más cercanos van a por ella durante ${String(ni.seconds).replace(".", ",")} s y cada golpe que recibe le hace escupir una cápsula que explota sobre uno de ellos. A los jefes del círculo, que no van a por ella, les tira una cada ${String(lC).replace(".", ",")} s. Luego revienta en una lluvia de zeny que daña a los de alrededor, entero hasta un tercio del círculo y luego menos cuanto más lejos (un ${Math.round(nC * 100)}% en el borde), con un ${Math.round(ni.perSecond * 100)}% más de daño por cada segundo que ha durado.`
      : "+20% daño y +8% área.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(13),
      (game, a, o) => {
        const player = game.player,
          n = game.runItems.deityLevel("vending") > 0,
          r = scaleByLevel(ni.lure, 0.08)(a) * game.stats.areaMult * (1 + o.mod(game).area),
          i = r * (n ? rf.lure : 1);
        if (!game.enemiesInRadius(player.x, player.y, i).length) return false;
        const l = player.x,
          d = player.y;
        player.cast();
        audio.play("ef_coin2", 0.5, 2);
        const c = o.eff("secs") * o.dur(game),
          u = 1 + ni.perSecond * c,
          m = (game.stats.ext.vendDouble ?? 0) > 0 ? game.stats.doubleChance + o.mod(game).double : 0;
        let h = 0;
        const p = () => {
            if (!(game.time < h)) {
              h = game.time + u7;
              f();
              if (m > 0 && nextRandom() < m) {
                game.schedule(dC, f);
              }
            }
          },
          f = () => {
            const x = game.enemiesInRadius(l, d, 220),
              y = x[Math.floor(nextRandom() * x.length)];
            if (!y) return;
            const M = detAtan2(y.y - d, y.x - l) + (nextRandom() - 0.5) * 0.6,
              w = Math.max(W9 + nextRandom() * 50, vecLength(y.x - l, y.y - d));
            b({ x: l + detCos(M) * w, y: d + detSin(M) * w });
          },
          v = () => {
            g();
            if (m > 0 && nextRandom() < m) {
              game.schedule(dC, g);
            }
          },
          g = () => {
            const x = game.enemiesInRadius(l, d, i);
            let y = null,
              M = 0;
            for (const w of x) {
              if (w.def.boss && !w.dead && nextRandom() * ++M < 1) {
                y = w;
              }
            }
            if (y) {
              b({ x: y.x, y: y.y });
            }
          },
          b = (x) => {
            audio.play("ef_coin", 0.3, 3);
            game.addFx(
              e6(
                game,
                { x: l, y: d },
                x,
                () => {
                  const y = o.mod(game),
                    M = (game.stats.ext.greatMerchant ?? 0) > 0,
                    w = scaleByLevel(ni.dmg, 0.2)(a) * (1 + y.dmg) * c7 * u * (M ? iC.dmg : 1),
                    C = game.time + iC.mark;
                  for (const E of game.enemiesInRadius(x.x, x.y, eM)) {
                    if (M && E.vendMarkUntil < C) {
                      E.vendMarkUntil = C;
                    }
                    game.damageEnemy(E, E.def.boss ? w * rK : w, {
                      src: "vending",
                      part: "Cápsula",
                      knock: 120,
                      fromX: x.x,
                      fromY: x.y,
                    });
                  }
                  game.addFx(lightningStrike(game, x.x, x.y, eM));
                  audio.play("ef_hit2", 0.3, 3);
                },
                () => audio.play("ef_coin", 0.15, 4),
              ),
            );
          };
        o.cdExtra = c;
        game.addFx(
          QG(
            game,
            l,
            d,
            i,
            c * 1e3,
            () => {
              const x = o.mod(game),
                y = r,
                M = scaleByLevel(ni.dmg, 0.2)(a) * (1 + x.dmg) * u;
              for (const C of game.enemiesInRadius(l, d, y)) {
                const E = Math.min(1, Math.max(0, (vecLength(C.x - l, C.y - d) / y - rC) / (1 - rC)));
                game.damageEnemy(C, M * (1 - (1 - nC) * E), {
                  ...x.hit,
                  knock: ni.knock,
                  fromX: l,
                  fromY: d,
                });
              }
              const w = effectAt("str_cartrevolution", l, d, 1.2, 0);
              if (w) {
                game.addFx(w);
              }
              game.addFx(lightningStrike(game, l, d, y));
              for (let C = 0; C < 4; C++)
                game.addFx(If(l + (random() - 0.5) * 50, d + (random() - 0.5) * 30));
              game.shake(0.18, 5);
              audio.play("ef_magnumbreak", 0.5, 2);
              audio.play("ef_coin2", 0.6, 2);
            },
            {
              onHit: p,
              onBoss: v,
              bossEvery: lC * 1e3,
              deity: n,
              speed: n ? rf.speed : 1,
              max: Math.round(o.eff("lure")),
              blastR: r,
            },
          ),
        );
        return true;
      },
      ["dmg", "cd", "area"],
    ),
);
definePassive(
  "pushcart",
  "Pushcart",
  "mc_pushcart",
  5,
  () => "+5% de daño y +15 de HP máximo.",
  (t, e) => {
    t.damageMult += 0.05 * e;
    t.maxHp += 15 * e;
  },
);
defineWeaponSkill(
  "tornado_kick",
  "Tornado Kick",
  "tk_stormkick",
  (t) => (t === 1 ? "Patada giratoria que golpea y repele a tu alrededor." : "+20% daño y +10% área."),
  (t) =>
    new PulseSkill(t, {
      halo: 14741759,
      cd: constant(2.2),
      dmg: scaleByLevel(24, 0.2),
      radius: scaleByLevel(105, 0.1),
      hit: () => ({ knock: 220, ...pc }),
      fx: (e, a, o, s) => (v8(e, a, o, s), null),
    }),
);
defineWeaponSkill(
  "heel_drop",
  "Heel Drop",
  "tk_downkick",
  (t) => `Talonazo al enemigo cercano que lo aturde ${(1 + 0.15 * t).toFixed(1).replace(".", ",")} s.`,
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(2.6),
      dmg: scaleByLevel(30, 0.2),
      count: constant(1),
      target: "nearest",
      range: 140,
      melee: true,
      hit: (e, a) => ({ stun: a.eff("stun"), stunChance: 1, ...pc }),
      fx: () => null,
    }),
);
defineWeaponSkill(
  "roundhouse",
  "Roundhouse",
  "tk_turnkick",
  (t) => (t === 1 ? "Patada circular que golpea y lanza a los de alrededor." : "+20% daño y +10% área."),
  (t) =>
    new PulseSkill(t, {
      halo: 16773328,
      cd: constant(1.8),
      dmg: scaleByLevel(22, 0.2),
      radius: scaleByLevel(95, 0.1),
      hit: () => ({ knock: 280, ...pc }),
      fx: () => null,
    }),
);
defineWeaponSkill(
  "counter_kick",
  "Counter Kick",
  "tk_counter",
  (t) =>
    `Al recibir un golpe contraatacas (cada ${Math.max(1, 4 - 0.4 * t)
      .toFixed(1)
      .replace(".", ",")} s) con daño en área.`,
  (t) =>
    new nk(t, {
      cd: (e) => Math.max(1, 4 - 0.4 * e),
      dmg: scaleByLevel(35, 0.25),
      radius: scaleByLevel(90, 0.08),
      sound: "hit_fist2",
      fx: (game, a, o) => {
        for (const s of ["str_counter_bottom", "str_counter"]) {
          const n = effectAt(s, a, o, 1, 0);
          if (n) {
            game.addFx(n);
          }
        }
      },
    }),
  6,
);
defineWeaponSkill(
  "sprint",
  "Sprint",
  "tk_run",
  (t) => `Echas a correr: +${30 + 5 * t}% de velocidad durante 5 s.`,
  (t) =>
    new TriggeredSkill(t, constant(12), (game, a, o) =>
      game.nearestEnemy(400)
        ? (audio.play("ef_incagility", 0.45),
          game.addFx(anchorTo(effectAt("str_dust", game.player.x, game.player.y, 0.8, 0), game.player)),
          game.addBuff("speed", o.eff("speed"), 5 * o.dur(game), o.id),
          true)
        : false,
    ),
  6,
);
definePassive(
  "peaceful_break",
  "Peaceful Break",
  "tk_hptime",
  5,
  () => "+2 HP por segundo mientras estás quieto.",
  (t, e) => (t.regenStill += 2 * e),
);
definePassive(
  "kihop",
  "Kihop",
  "tk_power",
  5,
  () => "+6% de daño.",
  (t, e) => (t.damageMult += 0.06 * e),
);
definePassive(
  "mild_wind",
  "Mild Wind",
  "tk_sevenwind",
  5,
  () => "+7% de área y +2% de crítico.",
  (t, e) => {
    t.areaMult += 0.07 * e;
    t.critChance += 0.02 * e;
  },
);
defineWeaponSkill(
  "shuriken",
  "Throw Shuriken",
  "nj_syuriken",
  (t) => (t === 1 ? "Shurikens que perforan." : t % 2 === 1 ? "+1 shuriken." : "+25% daño."),
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(0.8),
      dmg: (e) => 13 * (1 + 0.25 * Math.floor(e / 2)),
      count: um(1, 2),
      speed: 540,
      aim: "each",
      stagger: 0.06,
      pierce: (e) => 1 + Math.floor(e / 4),
      spin: 18,
      radius: 12,
      view: () => Ur("tex_shuriken", 1),
      sound: "nj_throw",
      hit: () => ({ hitFx: (e, a) => hitSpark(e, a) }),
    }),
);
defineWeaponSkill(
  "kunai",
  "Throw Kunai",
  "nj_kunai",
  (t) => (t === 1 ? "Abanico de kunais muy rápidos." : t % 2 === 0 ? "+1 kunai." : "+20% daño."),
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(1.2),
      dmg: (e) => 11 * (1 + 0.2 * Math.ceil((e - 1) / 2)),
      count: (e) => 3 + Math.floor(e / 2),
      speed: 760,
      aim: "spread",
      spread: 0.13,
      radius: 10,
      life: 0.9,
      view: () => Ur("tex_kunai", 1),
      orient: Math.PI / 4,
      sound: "nj_throw",
      hit: () => ({ hitFx: (e, a) => hitSpark(e, a) }),
    }),
);
defineWeaponSkill(
  "huuma",
  "Throw Huuma Shuriken",
  "nj_huuma",
  (t) => (t === 1 ? "Shuriken gigante que va y vuelve atravesándolo todo." : "+20% daño."),
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(3),
      dmg: scaleByLevel(26, 0.2),
      count: constant(1),
      speed: 380,
      aim: "spread",
      pierce: constant(99),
      returns: true,
      spin: 14,
      radius: 28,
      life: 1.8,
      view: () => Ur("tex_huuma", 2.4),
      sound: "nj_throw",
      hit: () => ({ hitFx: (e, a) => hitSpark(e, a) }),
    }),
);
defineWeaponSkill(
  "flaming_petals",
  "Flaming Petals",
  "nj_kouenka",
  (t) => (t === 1 ? "Pétalos de fuego que caen sobre un grupo." : "+1 pétalo y +15% daño."),
  (t) =>
    new Cn(t, {
      cd: constant(2.8),
      dmg: scaleByLevel(16, 0.15),
      ticks: (e) => 3 + e,
      interval: 0.1,
      area: scaleByLevel(80, 0.06),
      tickRadius: 34,
      fxTick: (e, a, o) => (
        ik(["ef_firearrow", "ef_firearrow2", "ef_firearrow3"], 0.3),
        effectAt("str_firehit", a, o, 0.8, 0)
      ),
    }),
);
defineWeaponSkill(
  "lightning_strike",
  "Lightning Strike",
  "nj_raigekisai",
  (t) => (t === 1 ? "Descarga eléctrica a tu alrededor." : "+20% daño y +10% área."),
  (t) =>
    new PulseSkill(t, {
      halo: 11065599,
      cd: constant(4),
      dmg: scaleByLevel(26, 0.2),
      radius: scaleByLevel(130, 0.1),
      sound: "ef_thunderstorm",
      fx: (e, a, o, s) => effectAt("str_setsudan", a, o, s / 130, 0),
    }),
);
definePassive(
  "dagger_throwing",
  "Dagger Throwing Practice",
  "nj_tobidougu",
  5,
  () => "+8% de daño y +6% velocidad de proyectiles.",
  (t, e) => {
    t.damageMult += 0.08 * e;
    t.projSpeedMult += 0.06 * e;
  },
);
definePassive(
  "cicada",
  "Cicada Skin Shed",
  "nj_utsusemi",
  5,
  () => "+5% de Flee.",
  (t, e) => (t.flee += 0.05 * e),
);
definePassive(
  "ninja_soul",
  "Soul",
  "nj_nen",
  5,
  () => "+10% de daño, -5 HP máximo.",
  (t, e) => {
    t.damageMult += 0.1 * e;
    t.maxHp -= 5 * e;
  },
);
defineWeaponSkill(
  "triple_action",
  "Triple Action",
  "gs_tripleaction",
  (t) => (t === 1 ? "Tres disparos en abanico." : t % 2 === 1 ? "+1 bala." : "+25% daño."),
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(1),
      dmg: (e) => 12 * (1 + 0.25 * Math.floor(e / 2)),
      count: um(3, 2),
      speed: 800,
      aim: "spread",
      spread: 0.14,
      radius: 9,
      life: 0.9,
      view: (e) => P1(e),
      sound: "gs_tripleaction",
      castFx: (e, a, o) => uc("fx_tripleaction", a, o),
    }),
);
defineWeaponSkill(
  "rapid_shower",
  "Rapid Shower",
  "gs_rapidshower",
  (t) => (t === 1 ? "Ráfaga de balas contra el enemigo más cercano." : "+1 bala y +10% daño."),
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(1.6),
      dmg: scaleByLevel(10, 0.1),
      count: (e) => 4 + e,
      speed: 850,
      aim: "spread",
      spread: 0.03,
      stagger: 0.05,
      radius: 9,
      life: 0.9,
      view: (e) => P1(e),
      sound: "gs_rapidshower",
      castFx: (e, a, o) => uc("fx_rapidshower", a, o),
    }),
);
defineWeaponSkill(
  "spread_attack",
  "Spread Attack",
  "gs_spreadattack",
  (t) => (t === 1 ? "Escopetazo que alcanza a todos a tu alrededor." : "+20% daño y +8% área."),
  (t) =>
    new PulseSkill(t, {
      halo: 16770728,
      cd: constant(1.8),
      dmg: scaleByLevel(26, 0.2),
      radius: scaleByLevel(120, 0.08),
      hit: () => ({ knock: 200 }),
      sound: "gunfire",
      fx: (e, a, o) => uc("fx_spread", a, o),
    }),
);
defineWeaponSkill(
  "desperado",
  "Desperado",
  "gs_desperado",
  (t) => (t === 1 ? "Disparas en todas direcciones a tu alrededor." : "+1 ráfaga y +15% daño."),
  (t) =>
    new PulseSkill(t, {
      halo: 16770728,
      cd: constant(4.5),
      dmg: scaleByLevel(9, 0.15),
      radius: scaleByLevel(140, 0.06),
      ticks: (e) => 3 + Math.ceil(e / 2),
      interval: 0.14,
      sound: "gs_desperado",
      fx: (e, a, o) => uc("fx_desperado", a, o),
    }),
);
defineWeaponSkill(
  "ground_drift",
  "Ground Drift",
  "gs_grounddrift",
  (t) => (t === 1 ? "Granada que explota sobre un grupo." : "+20% daño y +10% área."),
  (t) =>
    new Cn(t, {
      cd: constant(3.2),
      dmg: scaleByLevel(34, 0.2),
      ticks: constant(1),
      interval: 0,
      area: constant(0),
      tickRadius: 75,
      delay: 0.5,
      scatter: false,
      hit: () => ({ knock: 220, ...Nr }),
      sound: "gunfire",
      fxStart: (e, a, o, s, n, r) => rk(A1("fx_grounddrift", 1.4, false), a, o, s, n, r * 1e3),
      fxTick: () => null,
    }),
);
defineWeaponSkill(
  "tracking",
  "Tracking",
  "gs_tracking",
  (t) => (t === 1 ? "Disparo certero al enemigo más fuerte a la vista." : "+25% daño."),
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(3.5),
      dmg: scaleByLevel(70, 0.25),
      count: constant(1),
      target: "strongest",
      sound: "gunfire",
      hit: () => ({ hitFx: (e, a) => uc("fx_tracking", e, a, { lift: 30 }) }),
      fx: (e) => anchorTo(effectAt("str_tracking", e.player.x, e.player.y, 1, 0), e.player),
    }),
);
definePassive(
  "single_action",
  "Single Action",
  "gs_singleaction",
  5,
  () => "+6% de daño y +3% de crítico.",
  (t, e) => {
    t.damageMult += 0.06 * e;
    t.critChance += 0.03 * e;
  },
);
definePassive(
  "snake_eye",
  "Snake Eye",
  "gs_snakeeye",
  5,
  () => "+10% velocidad de proyectiles y +6% de área.",
  (t, e) => {
    t.projSpeedMult += 0.1 * e;
    t.areaMult += 0.06 * e;
  },
);
definePassive(
  "chain_action",
  "Chain Action",
  "gs_chainaction",
  5,
  () => "+5% de doble casteo.",
  (t, e) => (t.doubleChance += 0.05 * e),
);
definePassive(
  "madness_canceller",
  "Madness Canceller",
  "gs_madnesscancel",
  5,
  () => "+6 de Celeridad.",
  (t, e) => (t.haste += 0.06 * e),
);
function defineSimpleWeaponSkill(t, e, a, o) {
  Wf({
    id: t,
    name: e,
    icon: "",
    kind: "weapon",
    maxLevel: 10,
    desc: () => a,
    type: uf(t),
    tags: cf(t),
    create: () => {
      const s = o(t);
      s.type = uf(t);
      s.tags = cf(t);
      s.element = j1(s.tags);
      return s;
    },
  });
}
defineSimpleWeaponSkill("atk_bow", "Ataque: Arco", "Dispara una flecha al enemigo más cercano.", (t) => {
  const configuredSkill = new ConfiguredSkill(t, {
    bossExtra: () => nK,
    cd: constant(0.75),
    dmg: constant(36),
    count: constant(1),
    speed: 700,
    aim: "spread",
    radius: 10,
    life: 1.1,
    view: () => new Container(),
    model: (a, o) => new vT(a, o),
    orient: null,
    hitSound: "hit_arrow",
    hit: () => ({ hitFx: (a, o) => hitSpark(a, o) }),
    aspects: ["dmg", "cd", "count", "targets", "pierce"],
  });
  configuredSkill.dmgSpeed = true;
  return configuredSkill;
});
defineSimpleWeaponSkill(
  "atk_gun",
  "Ataque: Arma de fuego",
  "Dispara una bala al enemigo más cercano.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(0.6),
      dmg: constant(10),
      count: constant(1),
      speed: 850,
      aim: "spread",
      radius: 9,
      life: 0.9,
      view: (e) => P1(e),
      sound: "gunfire",
    }),
);
defineSimpleWeaponSkill(
  "atk_shuriken",
  "Ataque: Huuma",
  "Lanza un shuriken que atraviesa a un enemigo.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(0.85),
      dmg: constant(12),
      count: constant(1),
      speed: 560,
      aim: "spread",
      pierce: constant(1),
      spin: 18,
      radius: 12,
      view: () => Ur("tex_shuriken", 1.2),
      sound: "nj_throw",
      hit: () => ({ hitFx: (e, a) => hitSpark(e, a) }),
    }),
);
defineSimpleWeaponSkill(
  "atk_rod",
  "Ataque: Báculo",
  "Proyectil mágico hacia el enemigo más cercano.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(0.85),
      dmg: constant(12),
      count: constant(1),
      speed: 520,
      aim: "each",
      radius: 10,
      life: 1.4,
      view: () => Hf(10473727, 16777215, 6),
      orient: null,
      hitSound: "ef_firehit",
    }),
);
const K9 = 2;
const cC = { fire: "firebolt", water: "coldbolt", wind: "lightning" };
const WT = 0.75;
const $9 = 0.2;
const Y9 = 2;
const X9 = "atk_infused";
const J9 = { fire: "so_fire_insignia", water: "so_water_insignia", wind: "so_wind_insignia" };
function Q9(game, e) {
  const a = e.includes("fire") ? Ci : e.includes("wind") ? fm : { sound: "ef_frostdiver2" };
  return {
    ...a,
    hitFx: (o, s) => (game.addFx(D6(game, e, o, s)), "hitFx" in a && a.hitFx ? a.hitFx(o, s) : V1()),
  };
}
function Z9(t, e) {
  const a = e.includes("fire") ? Ci : e.includes("wind") ? fm : { sound: "ef_frostdiver2" };
  return {
    ...("sound" in a ? { sound: a.sound } : { sounds: a.sounds }),
    hitFx: (o, s) => (N6(t, e, o, s), V1()),
  };
}
const V1 = () => ({ view: new Container(), update: () => true });
class eK extends ConfiguredSkill {
  constructor() {
    super(...arguments);
    __publicField(this, "game", null);
    __publicField(this, "els", ["fire"]);
  }
  fire(a, o) {
    this.game = a;
    const s = of(a.stats);
    if (s.length) {
      this.els = s;
    }
    this.element = this.els[0];
    return super.fire(a, o);
  }
  mod(a) {
    const o = super.mod(a),
      s = of(a.stats),
      n = 1 + WT * s.length;
    return {
      ...o,
      dmg: (1 + o.dmg) * n - 1,
      targets: o.targets + (s.includes("fire") ? 1 : 0),
      pierce: o.pierce + (s.includes("water") ? $9 : 0),
      count: o.count + (s.includes("wind") ? Y9 : 0),
    };
  }
}
defineSimpleWeaponSkill(
  "atk_infused",
  "Ataque: Infusión elemental",
  "Proyectil mágico del elemento infusionado (+75% de daño; fuego +1 objetivo, hielo +20% de perforación, rayo +2 proyectiles); con varias infusiones, las combina en un solo disparo con todo y más daño (+150% con dos, +225% con tres).",
  (t) => {
    const e = new eK(t, {
      cd: constant(0.85),
      dmg: constant(12),
      count: constant(1),
      speed: 560,
      aim: "each",
      radius: 10,
      life: 1.4,
      orient: null,
      view: () => new Container(),
      model: (a) => z6(a, e.els),
      hitFx: V1,
      hit: () => (e.game ? Q9(e.game, e.els) : {}),
    });
    return e;
  },
);
const KT = "atk_infused_melee";
const _Q = (t) => t === X9 || t === KT;
const uC = {
  atk_dagger: { cd: 0.45, dmg: 9, range: 75, sound: "attack_dagger" },
  atk_fist: { cd: 0.55, dmg: 11, range: 70 },
  atk_blunt: { cd: 1, dmg: 18.8, range: 85, sound: "ef_hit2" },
};
const mC = { angle: 90, pct: 1 };
const aK = 0.25;
const tK = 0.1;
class $T extends StrikeSkill {
  constructor() {
    super(...arguments);
    __publicField(this, "game", null);
    __publicField(this, "els", ["fire"]);
    __publicField(this, "base", "atk_dagger");
  }
  fire(a, o) {
    this.game = a;
    const s = of(a.stats);
    if (s.length) {
      this.els = s;
    }
    this.element = this.els[0];
    return super.fire(a, o);
  }
  mod(a) {
    const o = super.mod(a),
      s = of(a.stats),
      n = 1 + WT * s.length;
    return {
      ...o,
      dmg: (1 + o.dmg) * n - 1,
      targets: o.targets + (s.includes("fire") ? 1 : 0),
      reach: o.reach + (s.includes("water") ? aK : 0),
      double: o.double + (s.includes("wind") ? tK : 0),
    };
  }
}
defineSimpleWeaponSkill(
  KT,
  "Ataque: Infusión elemental (cuerpo a cuerpo)",
  "Tajo mágico del elemento infusionado que barre en cono a los que tienes delante (+75% de daño; fuego +1 objetivo, hielo +25% de alcance, rayo +10% de doble casteo); con varias infusiones, las combina con más daño (+150% con dos, +225% con tres).",
  (t) => {
    const e = () => uC[a.base] ?? uC.atk_dagger,
      a = new $T(t, {
        cd: () => e().cd,
        dmg: () => e().dmg,
        range: () => e().range,
        hit: () => (a.game ? Z9(a.game, a.els) : {}),
        cone: { pct: mC.pct, angle: mC.angle, fx: (o, s, n, r, i, l) => H6(o, a.els, s, n, r, i, l) },
        coneByReach: true,
      });
    return a;
  },
);
function xQ(t, e) {
  if (t instanceof $T) {
    t.base = e;
  }
}
defineSimpleWeaponSkill(
  "atk_sword",
  "Ataque: Espada",
  "Tajo al enemigo más cercano.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(0.98),
      dmg: constant(18.4),
      range: constant(90),
      sound: "hit_sword",
      hit: () => Gs,
    }),
);
defineSimpleWeaponSkill(
  "atk_twohand",
  "Ataque: Espada a dos manos",
  "Tajo lento y muy potente.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(1.6),
      dmg: constant(37.6),
      range: constant(110),
      hit: () => Gs,
      sound: "hit_sword",
    }),
);
defineSimpleWeaponSkill(
  "atk_axe",
  "Ataque: Hacha",
  "Hachazo pesado que empuja al enemigo.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(1.27),
      dmg: constant(25),
      range: constant(90),
      hit: () => ({ knock: 100, ...Gs }),
      sound: "ef_hit2",
    }),
);
defineSimpleWeaponSkill(
  "atk_axe2",
  "Ataque: Hacha a dos manos",
  "Hachazo lento y brutal que empuja al enemigo.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(1.9),
      dmg: constant(46.8),
      range: constant(115),
      hit: () => ({ knock: 140, ...Gs }),
      sound: "hit_sword",
    }),
);
defineSimpleWeaponSkill(
  "atk_spear",
  "Ataque: Lanza",
  "Estocada larga al enemigo más cercano.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(1.12),
      dmg: constant(19.6),
      range: constant(130),
      sound: "hit_sword",
      hit: () => Gs,
    }),
);
defineSimpleWeaponSkill(
  "atk_lance",
  "Ataque: Lanza a dos manos",
  "Estocada larga y muy potente.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(1.75),
      dmg: constant(38.3),
      range: constant(145),
      hit: () => Gs,
      sound: "hit_sword",
    }),
);
defineSimpleWeaponSkill(
  "atk_dagger",
  "Ataque: Daga",
  "Puñaladas muy rápidas al enemigo más cercano.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(0.45),
      dmg: constant(9),
      range: constant(75),
      sound: "attack_dagger",
      hit: () => Gs,
    }),
);
defineSimpleWeaponSkill(
  "atk_blunt",
  "Ataque: Maza",
  "Golpe contundente que empuja.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(1),
      dmg: constant(18.8),
      range: constant(85),
      hit: () => ({ knock: 90, ...Gs }),
      sound: "ef_hit2",
    }),
);
defineSimpleWeaponSkill(
  "atk_fist",
  "Ataque: Puños",
  "Golpes y patadas rápidos a corta distancia.",
  (t) => new StrikeSkill(t, { cd: constant(0.55), dmg: constant(11), range: constant(70), hit: () => pc }),
);
defineSimpleWeaponSkill(
  "atk_katar",
  "Ataque: Katar",
  "Dos cuchillas a la vez: golpes rápidos al enemigo más cercano.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(0.62),
      dmg: constant(13.2),
      range: constant(80),
      sound: "attack_dagger",
      hit: () => Gs,
    }),
);
defineSimpleWeaponSkill(
  "atk_knuckle",
  "Ataque: Nudillos",
  "Puñetazos muy rápidos al enemigo más cercano.",
  (t) => new StrikeSkill(t, { cd: constant(0.5), dmg: constant(10.8), range: constant(72), hit: () => pc }),
);
defineSimpleWeaponSkill(
  "atk_book",
  "Ataque: Libro",
  "Golpe con el libro que empuja al enemigo.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(0.95),
      dmg: constant(17.6),
      range: constant(85),
      hit: () => ({ knock: 70, ...Gs }),
      sound: "ef_hit2",
    }),
);
defineSimpleWeaponSkill(
  "atk_instrument",
  "Ataque: Instrumento",
  "Una nota que vuela hasta el enemigo más cercano.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(0.8),
      dmg: constant(13.6),
      count: constant(1),
      speed: 520,
      aim: "spread",
      radius: 11,
      life: 1,
      view: () => Ur("tex_pok1", 0.55, true, 16769696),
      orient: null,
      hitSound: "hit_fist2",
    }),
);
defineSimpleWeaponSkill(
  "atk_whip",
  "Ataque: Látigo",
  "Latigazo largo al enemigo más cercano.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(0.9),
      dmg: constant(15.5),
      range: constant(150),
      sound: "hit_sword",
      hit: () => Gs,
    }),
);
const oK = {
  활: "atk_bow",
  권총: "atk_gun",
  라이플: "atk_gun",
  샷건: "atk_gun",
  수리검: "atk_shuriken",
  롯드: "atk_rod",
  검: "atk_sword",
  양손검: "atk_twohand",
  창: "atk_spear",
  양손창: "atk_lance",
  양손도끼: "atk_axe2",
  단검: "atk_dagger",
  클럽: "atk_blunt",
  도끼: "atk_axe",
  카타르: "atk_katar",
  너클: "atk_knuckle",
  책: "atk_book",
  악기: "atk_instrument",
  채찍: "atk_whip",
};
function SQ(t) {
  return (t && oK[t]) || "atk_fist";
}
function wQ(t) {
  var e;
  return j1(((e = SKILLS[t]) == null ? undefined : e.tags) ?? []);
}
const MQ = {
  bash: 0.65,
  envenom: 0.65,
  throw_stone: 0.65,
  mammonite: 0.65,
  double_strafe: 0.35,
  holy_smite: 0.35,
  ruwach: 0.35,
  heel_drop: 0.35,
  triple_action: 0.35,
  tracking: 0.35,
  firebolt: 0.4,
  coldbolt: 0.4,
  lightning: 0.4,
  soul_strike: 0.4,
  holy_light: 0.65,
  sight: 0.4,
  thunderstorm: 0.4,
  arrow_rain: 0.4,
  decrease_agi: 0.4,
  tornado_kick: 0.4,
  roundhouse: 0.4,
  flaming_petals: 0.4,
  lightning_strike: 0.4,
  spread_attack: 0.4,
  desperado: 0.4,
  ground_drift: 0.4,
  meteor_storm: 0.4,
  fire_pillar: 0.4,
  frost_nova: 0.4,
  storm_gust: 0.4,
  lord_of_vermilion: 0.4,
  heavens_drive: 0.4,
  dissonance: 0.4,
  benedictio: 0.4,
  magnus_exorcismus: 0.4,
  full_moon_kick: 0.4,
  magnum: 0.55,
  sword_dance: 0.55,
  provoke: 0.55,
  demoralizing_shout: 0.55,
  fan_of_knives: 0.55,
  zeny_rain: 0.55,
  grand_cross: 0.55,
  raid: 0.55,
  axe_tornado: 0.55,
  rush_quake: 0.55,
  greed: 0.55,
  ore_discovery: 0.55,
  cart_revolution: 0.8,
};
const CQ = { sword: 0.65, shadow: 0.2, jobs: ["swordsman", "archer"] };
const AQ = 0.65;
const sK = { shield_bash: 1.4 };
const nK = 0.75;
const rK = 0.25;
function fc(t) {
  return t.startsWith("atk_");
}
function defineSkill(t, e, a, o, s, n, r = 8) {
  if (SKILLS[t]) throw new Error(`Skill repetida: ${t}`);
  AT[t] = o.cd;
  PT[t] = o.type;
  ET[t] = o.tags;
  if (o.cast) {
    Kf[t] = o.cast;
  }
  if (o.effects) {
    CT[t] = o.effects;
  }
  defineWeaponSkill(t, e, a, s, n, r);
}
function YT(t, e, a, o = "") {
  Wf({ id: t, name: e, icon: a, kind: "passive", maxLevel: 1, desc: () => o });
}
const HIT_SOUNDS = { LENS: Nr, LENS_ONLY: Gs, FIST: pc, FIREHIT: Ci, WINDHIT: fm };
const EQ = {
  shadowstep: { n: 1, grows: false },
  charge_attack: { n: 1, grows: false },
  back_stab: { n: 1, grows: false },
  new_moon_kick: { n: 1, grows: false },
  blitz_beat: { n: 1, grows: true },
  divest_weapon: { n: 2, grows: true },
  detecting: { n: 3, grows: true },
  cart_rush: "pierce",
  bowling_bash: "pierce",
  shield_charge: "pierce",
  claymore_trap: "area",
  sandman: "area",
  lullaby: "area",
  venom_dust: "area",
  graffiti: "area",
  demonstration: "area",
  volcano: "area",
  deluge: "area",
  sanctuary: "area",
  warmth_sun: "area",
  abracadabra: "area",
};

export {
  AQ,
  CQ,
  EQ,
  HIT_SOUNDS,
  J9,
  K9 as K9_2,
  KT as KT_2,
  MQ,
  SQ,
  X9 as X9_2,
  YT as YT_2,
  _Q,
  cC as cC_2,
  defineSkill,
  fc,
  nK,
  rK,
  sK,
  wQ,
  xQ,
  yQ,
};
