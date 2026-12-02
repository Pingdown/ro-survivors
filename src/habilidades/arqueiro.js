import { Container } from "../../vendor/pixi/pixi-n177.js";
import { audio } from "../motor/recursos.js";
import { PX_PER_METER } from "../motor/camera.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { vecLength } from "../entidades/atores.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill } from "./base.js";
import { Cn_2 as Cn, ProjectileSkill, d8, sk, u8 } from "./tipo-projetil.js";
import { TriggeredSkill } from "./tipo-zona.js";
import { anchorTo, effectAt, hitSpark } from "../dados/atributos.js";
import { Ak, Ck, Ek, Lk, Mk, Pk, Rk, S7, Tk, iy, kk, ly, qk, wk, y7, zk } from "../regras/melhorias.js";
import { rT } from "../efeitos/raios.js";
import { F7, U7, V7, j7 } from "../efeitos/flechas.js";
import { aW, eW, pT } from "../efeitos/tornado.js";
import { cW, dW, iW, lW, mW, uW } from "../efeitos/espinhos.js";
import { gW_2 as gW } from "../efeitos/fogo-e-fumaca.js";
import { Ci, definePassive, defineWeaponSkill } from "./registro.js";

const Lh = 5;
const LM = 0.9;
const DM = (t) => 2 + Math.floor((t - 1) / 2);
defineWeaponSkill(
  "arrow_shower",
  "Arrow Shower",
  "ac_shower",
  (t) =>
    t === 1
      ? `Abanico de flechas hacia el grupo: golpea a todos los que pilla delante y los empuja. Dispara 2 andanadas. Con niveles y cartas, hasta ${Lh} andanadas; cada una pega un ${Math.round((1 - LM) * 100)}% menos que la anterior. El área lo alarga cada vez menos.`
      : t % 2 === 1 && DM(t) <= Lh
        ? "+1 andanada y +15% daño."
        : "+15% daño.",
  (t) =>
    new d8(t, {
      cd: constant(3.2),
      dmg: scaleByLevel(22, 0.15),
      range: constant(300),
      areaExp: 0.5,
      maxVolleys: Lh,
      volleyDecay: LM,
      angle: 60,
      volleys: (e) => Math.min(Lh, DM(e)),
      gap: 0.16,
      sound: "arrowstorm",
      hit: () => ({ knock: 90, hitFx: (e, a) => hitSpark(e, a), sound: "hit_arrow" }),
      fx: (e, a, o, s, n, r, i) => new F7(e, a, o, s, n, r, i === 0 ? 1.2 : 1),
      onVolley: (e, a, o, s, n, r, i, l) => {
        const d = e.runItems.deityLevel("arrow_shower");
        if (d) {
          f9(e, a, o, s, n, r, i * qk(d), l);
        }
      },
    }),
);
const l9 = 0.55;
defineWeaponSkill(
  "arrow_rain",
  "Arrow Rain",
  "ac_arrowrain",
  (t) =>
    t === 1
      ? "Disparas una andanada de flechas al cielo que poco después cae sobre el grupo marcado."
      : "+2 flechas y +15% daño.",
  (t) =>
    new Cn(t, {
      cd: constant(3.2),
      dmg: scaleByLevel(18, 0.15),
      ticks: (e) => 10 + 2 * e,
      interval: 0.06,
      area: scaleByLevel(92, 0.06),
      tickRadius: 34,
      delay: l9,
      sound: "arrowstorm",
      tickSound: "hit_arrow",
      hit: () => ({ knock: 40 }),
      fxStart: (e, a, o, s, n, r, i) => (eW(e, a, o, s, n, i + 34, r, r + 1.4), null),
      fxTick: (e, a, o) => aW(e, a, o),
      onEnd: (game, a, o, s, n, r) => {
        const i = game.runItems.deityLevel("arrow_rain");
        if (!i) return;
        const l = s + 34;
        game.addFx(new iW(game, a, o, l, iy));
        for (let d = 1; d * ly <= iy; d++)
          game.schedule(d * ly, () => {
            for (const c of game.enemiesInRadius(a, o, l))
              game.damageEnemy(c, n * wk(i), {
                ...r,
                src: "arrow_rain",
                part: "Campo de flechas",
                slow: y7,
                knock: 0,
                fromX: a,
                fromY: o,
                hitFx: undefined,
                sound: undefined,
              });
          });
      },
    }),
);
const FM = 0.2;
const BM = 1.5;
defineWeaponSkill(
  "retreat",
  "Retirada",
  "ac_retreat",
  (t) =>
    t === 1
      ? `Saltas hacia atrás, lejos del enemigo más cercano, y al aterrizar le disparas una flecha potente que atraviesa a todos los que hay en línea. Eres inmune al daño durante ${String(BM).replace(".", ",")} s.`
      : "+20% daño.",
  (t) =>
    new u8(t, {
      cd: constant(3),
      dmg: scaleByLevel(20, 0.2),
      range: 260,
      dash: 2.6 * PX_PER_METER,
      dashTime: FM,
      immune: BM,
      shot: 9 * PX_PER_METER,
      width: 34,
      speed: 2600,
      sound: "ef_hiding",
      hit: () => ({ hitFx: (e, a) => hitSpark(e, a), sound: "hit_arrow" }),
      dashFx: (e, a, o) => dW(e, a, o, FM * 1e3),
      shotFx: (e, a, o, s) => new pT(e, a, o, s),
      onLand: (game) => {
        const a = game.runItems.deityLevel("retreat");
        if (a) {
          game.addChargeBuff("windWalk", Ek, "retreat");
          game.addBuff("speed", kk(a), Pk, "retreat");
          game.addFx(new cW(game, game.player, () => game.buffValue("windWalk")));
        }
      },
    }),
);
const jM = 0.18;
const IM = 140;
const G0 = 0.26;
const HM = 22;
const d9 = 0.5;
defineWeaponSkill(
  "arcane_shot",
  "Arcane Shot",
  "ac_arcaneshot",
  (t) =>
    t === 1
      ? "Disparo arcano al centro del grupo más grande que tengas a tiro: al impactar suelta un pulso que atrae de golpe hacia él a los monstruos de alrededor (salvo jefes)."
      : "+20% daño.",
  (t) => {
    let e = { t: -1, x: 0, y: 0 };
    return new ProjectileSkill(t, {
      moreTargets: true,
      countCards: 3,
      cd: constant(2.6),
      dmg: scaleByLevel(19.8, 0.2),
      count: constant(1),
      target: "cluster",
      clusterR: (a, o) => IM * a.stats.areaMult * (1 + o.mod(a).area),
      range: 520,
      splash: constant(45),
      splashPct: 0.6,
      delay: jM,
      sound: "ef_soulstrike",
      hit: (a, o) => ({
        hitFx: (s, n) => hitSpark(s, n),
        afterHit: (s, n, r, i) => {
          if (!(s.time - e.t < 0.1 && i.fromX === e.x && i.fromY === e.y)) {
            e = { t: s.time, x: i.fromX ?? 0, y: i.fromY ?? 0 };
            h9(s, n.x, n.y, IM * s.stats.areaMult * (1 + o.mod(s).area), o.power(s));
          }
        },
      }),
      fx: (a, o, s) => (uW(a, o, s, jM * 1e3), null),
    });
  },
);
const c9 = 3;
const u9 = 45;
const m9 = 1.5;
function h9(game, e, a, o, s = 1) {
  game.addFx(new gW(game, e, a, o, G0 * 1e3));
  const n = game
      .enemiesInRadius(e, a, o)
      .filter((d) => !d.dead && !d.def.boss)
      .map((d) => ({ e: d, x0: d.x, y0: d.y })),
    r = game.runItems.deityLevel("arcane_shot"),
    i = 1 / 30,
    l = Math.ceil(G0 / i);
  for (let d = 1; d <= l; d++) {
    const c = d / l,
      u = c * c;
    game.schedule(c * G0, () => {
      for (const m of n) {
        if (m.e.dead) continue;
        const h = vecLength(m.x0 - e, m.y0 - a) || 1,
          p = Math.min(h, HM + (h - HM) * (1 - u));
        m.e.x = e + ((m.x0 - e) / h) * p;
        m.e.y = a + ((m.y0 - a) / h) * p;
        m.e.kx = 0;
        m.e.ky = 0;
        if (!(c < 1)) {
          m.e.stunUntil = Math.max(m.e.stunUntil, game.time + d9);
          if (r) {
            game.applyStatus(m.e, { mark: Tk(r), markTime: zk });
            groundRing(game, m.e, 30, 11832575, 320);
          }
        }
      }
      if (c >= 1 && game.stats.elemConverge > 0 && n.some((m) => !m.e.dead && m.e.burnUntil > game.time)) {
        p9(game, e, a, s);
      }
    });
  }
}
function p9(t, e, a, o) {
  const s = c9 * PX_PER_METER * t.stats.areaMult;
  rT(t, e, a, s);
  t.shake(0.18, 5);
  audio.play("ef_firehit", 0.45, 3);
  const n = u9 * o;
  for (const r of t.enemiesInRadius(e, a, s))
    t.damageEnemy(r, n, {
      src: "arcane_shot",
      part: "Convergencia elemental",
      burn: m9,
      knock: 120,
      fromX: e,
      fromY: a,
      ...Ci,
    });
}
const NM = 0.38;
const GM = 2;
const OM = 1.8;
defineWeaponSkill(
  "fire_arrow",
  "Flecha ígnea",
  "ac_firearrow",
  (t) =>
    t === 1
      ? "Flecha de fuego en parábola sobre el enemigo más cercano: revienta como una bola de fuego que daña y quema a los del impacto, y salpica fuego más lejos que quema a los de alrededor."
      : "+20% daño y +6% área.",
  (t) => {
    let e = -1,
      a = 0;
    return new ProjectileSkill(t, {
      cd: constant(2.8),
      dmg: scaleByLevel(12.1, 0.2),
      count: constant(1),
      target: "nearest",
      range: 480,
      splash: scaleByLevel(70, 0.06),
      splashPct: 1,
      delay: NM,
      sound: "ef_firearrow",
      hit: (o, s) => ({
        burn: GM,
        afterHit: (n, r, i) => {
          if (n.time - e < 0.1 || a <= 0) return;
          e = n.time;
          const l = i * (GM + (s.mod(n).hit.burn ?? 0));
          for (const d of n.enemiesInRadius(r.x, r.y, a * OM)) {
            if (!(d.dead || vecLength(d.x - r.x, d.y - r.y) <= a)) {
              n.ignite(d, l, t);
            }
          }
        },
      }),
      fx: (o, s, n, r) => ((a = r), mW(o, s, n, r, NM * 1e3, r * OM), null),
    });
  },
);
function f9(game, e, a, o, s, n, r, i) {
  const l = s * Rk,
    d = Math.min(Math.PI / 3, n * 1.25);
  game.schedule(S7, () => {
    game.addFx(new j7(game, e, a, o, l, d, 0.45));
    for (const c of sk(game, e, a, o, l, d))
      game.damageEnemy(c, r, {
        ...i,
        src: "arrow_shower",
        part: "Galerna",
        slow: Lk,
        knock: 0,
        fromX: e,
        fromY: a,
        hitFx: undefined,
        sound: undefined,
      });
  });
}
const VM = 0.5;
defineWeaponSkill(
  "arrow_repel",
  "Arrow Repel",
  "ac_chargearrow",
  (t) =>
    t === 1
      ? `Flecha enorme que atraviesa a todos y los empuja lejos. Si disparas varias, a cada enemigo solo le hace el daño entero la primera que le alcanza; las demás, un ${Math.round(VM * 100)}%.`
      : "+25% daño.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(3),
      dmg: scaleByLevel(48, 0.25),
      count: constant(1),
      repeatHit: VM,
      speed: 720,
      aim: "spread",
      pierce: constant(99),
      radius: 18,
      life: 1.2,
      view: () => new Container(),
      model: (e, a) => new V7(e, a),
      orient: null,
      hit: () => ({
        knock: 380,
        hitFx: (e, a) => hitSpark(e, a),
        afterHit: (e, a) => U7(e, a.x, a.y, e.player.x, e.player.y),
      }),
      hitSound: "hit_arrow",
    }),
);
definePassive(
  "owls_eye",
  "Owl's Eye",
  "ac_owl",
  5,
  () => "+4% de probabilidad de crítico.",
  (t, e) => (t.critChance += 0.04 * e),
);
definePassive(
  "vultures_eye",
  "Vulture's Eye",
  "ac_vulture",
  5,
  () => "+10% velocidad de proyectiles y +6% de área.",
  (t, e) => {
    t.projSpeedMult += 0.1 * e;
    t.areaMult += 0.06 * e;
  },
);
defineWeaponSkill(
  "concentration",
  "Improve Concentration",
  "ac_concentration",
  () => "Durante 10 s: +12% de AGI y de DEX.",
  (t) =>
    new TriggeredSkill(t, constant(20), (game, a, o) => {
      if (!game.nearestEnemy(500)) return false;
      audio.play("ac_concentration", 0.5);
      game.player.cast();
      game.addFx(anchorTo(effectAt("str_concentration", game.player.x, game.player.y, 1, 0), game.player));
      game.addBuff("agiDex", o.eff("agiDex"), 10 * o.dur(game), o.id);
      game.recomputeStats();
      game.schedule(10 * o.dur(game) + 0.01, () => game.recomputeStats());
      const s = game.runItems.deityLevel("concentration");
      if (s) {
        game.addBuff("trueSight", Ak(s), 10 * o.dur(game), o.id);
        game.addBuff("trueSightPierce", Mk, 10 * o.dur(game), o.id);
        game.addBuff("crit", Ck, 10 * o.dur(game), o.id);
        game.addFx(new lW(game, game.player, 10 * o.dur(game)));
      }
      return true;
    }),
  6,
);
definePassive(
  "making_arrow",
  "Arrow Crafting",
  "ac_makingarrow",
  2,
  () => "+1 proyectil en todas tus habilidades de disparo.",
  (t, e) => (t.extraProjectiles += e),
);
