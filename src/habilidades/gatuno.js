import { audio } from "../motor/recursos.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { ZE, lightningStrike } from "../efeitos/raios-desenho.js";
import { eP } from "../efeitos/carrinho.js";
import { $G_2 as $G, ZG, sP } from "../efeitos/moedas-e-sombras.js";
import { a6, t6 } from "../efeitos/chuva-de-moedas.js";
import { nP } from "../efeitos/nuvens-de-poeira.js";
import { d6_2 as d6, i6, rP } from "../efeitos/kunai.js";
import { Zu, u6_2 as u6 } from "../efeitos/sombra.js";
import { i1, p6_2 as p6 } from "../efeitos/poses.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import { detPow } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { StrikeSkill, Zo_2 as Zo, kr } from "./base.js";
import { Cn_2 as Cn, ProjectileSkill } from "./tipo-projetil.js";
import { PulseSkill } from "./tipo-pulso.js";
import { TriggeredSkill, jf } from "./tipo-zona.js";
import { If } from "./tipo-zeny.js";
import { anchorTo, effectAt, fxTexture, mm } from "../dados/atributos.js";
import { bk, f7, l7, ny, pk, sy, vk, z1 } from "../regras/melhorias.js";
import { F0, jk, lf_2 as lf, oM } from "./parametros.js";
import { SKILLS, definePassive, defineWeaponSkill } from "./registro.js";
import { skillState } from "./novico.js";
import { fc } from "../_ordem/nucleo.js";

const Fh = { secs: 1.8, ambush: 4 };
hooks.damageMult.push((t) => t.stats.ext.jobDmg ?? 1);
hooks.damageMult.push((t, e, a) =>
  a.src && kr.skills.includes(a.src) && t.buffValue("adrenaline") > 0 ? 1 + kr.dmg : 1,
);
hooks.damageMult.push((t) => 1 + t.buffValue("ambush"));
const R9 = "del daño al salir";
defineWeaponSkill(
  "hiding",
  "Hiding",
  "tf_hiding",
  () =>
    `Cada cierto tiempo te ocultas ${String(Fh.secs).replace(".", ",")} s: los enemigos no te tocan y vas más rápido. Al salir haces un 10% más de daño durante ${Fh.ambush} s.`,
  (t) => {
    const triggeredSkill = new TriggeredSkill(t, constant(12), (game, o, s) => {
      if (!game.enemiesInRadius(game.player.x, game.player.y, 90).length) return false;
      audio.play("ef_hiding", 0.5);
      const secs = Fh.secs;
      if (
        (game.hidePlayer(secs),
        game.schedule(secs, () => game.addBuff("ambush", s.eff("dmg"), Fh.ambush * s.dur(game), s.id)),
        game.stats.hideFan > 0 && game.schedule(secs, () => H9(game, game.stats.hideFan)),
        game.runItems.deityLevel("hiding"))
      ) {
        const player = game.player;
        game.addFx(Zu(game, player.x, player.y, oM * 0.8, 1200, [10132132, 13158608, 6974068], 0.45));
        for (const i of game.enemiesInRadius(player.x, player.y, oM))
          game.applyStatus(i, { blind: jk, knock: 160, fromX: player.x, fromY: player.y });
      }
      return true;
    });
    triggeredSkill.durNote = R9;
    return triggeredSkill;
  },
  6,
);
const XM = 0.45;
const fy = 4.5;
const q9 = 66 / fy;
const L9 = 11;
function D9(game, e, a, o, s) {
  game.addFx(Zu(game, e, a, o, ny * 1e3, [13147376, 10514648, 8015024], 0.32));
  for (let n = 1; n * 0.5 <= ny; n++)
    game.schedule(n * 0.5, () => {
      for (const r of game.enemiesInRadius(e, a, o))
        game.applyStatus(r, { src: "poison_bomb", poison: s, slow: f7, tags: { poison: "Nube tóxica" } });
    });
}
defineWeaponSkill(
  "poison_bomb",
  "Poison Bomb",
  "tf_poisonbomb",
  (t) =>
    t === 1
      ? `Lanzas un frasco de veneno contra un grupo de enemigos: al reventar los daña a todos y los envenena con fuerza durante ${String(fy).replace(".", ",")} s.`
      : "+20% daño y +8% área.",
  (t) => {
    const projectileSkill = new ProjectileSkill(t, {
      cd: constant(11.5),
      dmg: scaleByLevel(12, 0.2),
      count: constant(1),
      target: "nearest",
      range: 300,
      splash: scaleByLevel(110, 0.08),
      splashPct: 1,
      apart: 170,
      delay: XM,
      sound: "nj_throw",
      hit: (a, o) => ({ poison: q9 * o.eff("poison"), poisonTime: fy - 3, knock: 60 }),
      fx: (game, o, s, n) =>
        nP(
          game,
          game.player,
          { x: o, y: s },
          XM * 1e3,
          () => {
            game.addFx(i6(game, o, s, n));
            audio.play("ef_venomsplasher", 0.5, 2);
            if (game.runItems.deityLevel("poison_bomb")) {
              D9(game, o, s, n, L9 * projectileSkill.eff("poison"));
            }
          },
          fxTexture("tex_poisonbottle"),
        ),
    });
    return projectileSkill;
  },
);
const JM = 420;
const QM = 2;
const ZM = 0.5;
const eC = 0.5;
const F9 = 0.18;
function B9(t, e, a) {
  var s;
  let weapon = t.weapons.find((weapon2) => weapon2.id === "caltrops");
  if (!weapon) {
    if (((s = skillState().spareCaltrops) == null ? undefined : s.g) !== t) {
      skillState().spareCaltrops = { g: t, w: SKILLS.caltrops.create() };
    }
    weapon = skillState().spareCaltrops.w;
  }
  audio.play("ef_trapon", 0.35, 2);
  weapon.place(t, e, a);
}
hooks.start.push(() => {
  var t;
  if ((t = skillState().spareCaltrops) != null) {
    t.w.destroy();
  }
  skillState().spareCaltrops = null;
});
hooks.tick.push((t, e) => {
  const spareCaltrops = skillState().spareCaltrops;
  if ((spareCaltrops == null ? undefined : spareCaltrops.g) === t) {
    spareCaltrops.w.tickZones(e, t);
  }
});
const BT = 2;
const jT = 6;
defineWeaponSkill(
  "shadowstep",
  "Shadowstep",
  "tf_shadowstep",
  () =>
    `Apareces a la espalda del enemigo más fuerte que tengas cerca y lo aturdes; durante ${QM} s tienes un 15% más de Flee y vas un ${ZM * 100}% más rápido. Tras cada salto eres inmune al daño ${String(eC).replace(".", ",")} s.`,
  (t) =>
    new TriggeredSkill(
      t,
      constant(14),
      (game, a, o) => {
        const player = game.player,
          n = game.enemiesInRadius(player.x, player.y, JM).filter((p) => !p.dead);
        if (!n.length) return false;
        const r = n.sort((p, f) => +!!f.def.boss - +!!p.def.boss || f.hp - p.hp)[0],
          i = (p) => {
            const f = vecLength(p.x - player.x, p.y - player.y) || 1,
              v = 34;
            let [g, b] = [p.x + ((p.x - player.x) / f) * v, p.y + ((p.y - player.y) / f) * v];
            if (game.walk) {
              [g, b] = game.walk.nearestWalkable(g, b);
            }
            const x = { x: player.x, y: player.y };
            [player.x, player.y] = [g, b];
            Zo(game, p.x, p.y);
            game.addFx(rP(game, x, { x: g, y: b }));
            audio.play("ef_hiding", 0.5);
            p.stunUntil = Math.max(p.stunUntil, game.time + o.eff("stun") * (p.def.boss ? 0.5 : 1));
            game.addBuff("immune", 1, eC, o.id);
            return { x: g, y: b };
          },
          l = game.runItems.deityLevel("shadowstep"),
          d = (p, f) => {
            if (l) {
              groundRing(game, { x: p, y: f }, F0, 9071288, 450);
              game.addFx(Zu(game, p, f, F0 * 0.7, 700, [2759226, 4863080, 9071288], 0.4));
              for (const v of game.enemiesInRadius(p, f, F0))
                game.damageEnemy(v, 0, {
                  src: o.id,
                  part: "Danza de sombras",
                  stun: 1,
                  stunChance: 1,
                  knock: 90,
                  fromX: p,
                  fromY: f,
                  numColor: 13150463,
                });
            }
          },
          { x: c, y: u } = i(r),
          m = QM * o.dur(game);
        game.addBuff("flee", o.eff("flee"), m, o.id);
        game.addBuff("speed", ZM, m, o.id);
        if (game.stats.stepDmg > 0) {
          game.addBuff("damage", game.stats.stepDmg, m, o.id);
        }
        if (game.stats.stepPickup > 0) {
          game.addBuff("pickup", game.stats.stepPickup, m, o.id);
        }
        if (extStat(game, "stepLifesteal") > 0) {
          game.addBuff("lifesteal", extStat(game, "stepLifesteal"), 1, o.id);
        }
        d(c, u);
        const stepChain = game.stats.stepChain;
        if (stepChain > 0) {
          const weapon = game.weapons.find((weapon2) => fc(weapon2.id)),
            f = (b, x) => {
              B9(game, b.x, b.y);
              if (weapon && x === stepChain) {
                game.addBuff("shadowBasic", jT, BT, o.id);
              }
            };
          f({ x: c, y: u }, 0);
          const set = new Set([r]);
          let g = r;
          for (let b = 1; b <= stepChain; b++)
            game.schedule(b * F9, () => {
              if (player.dead) return;
              const x = game.enemiesInRadius(player.x, player.y, JM).filter((C) => !C.dead && !set.has(C)),
                M =
                  (b === stepChain && game.basicAttack === "atk_dagger" && weapon instanceof StrikeSkill
                    ? I9(game, x, weapon.reach(game))
                    : x.sort((C, E) => +!!E.def.boss - +!!C.def.boss || E.hp - C.hp)[0]) ??
                  (g.dead ? undefined : g);
              if (!M) return;
              set.add(M);
              g = M;
              const w = i(M);
              f(w, b);
              d(w.x, w.y);
            });
        }
        return true;
      },
      ["cd"],
    ),
  6,
);
const j9 = 24;
function I9(t, e, a) {
  let o,
    s = -1;
  const n = Math.min(e.length, j9);
  for (let r = 0; r < n; r++) {
    const i = e[r],
      l = t.enemiesInRadius(i.x, i.y, a);
    let d = 0;
    for (let c = 0; c < l.length; c++) {
      if (!l[c].dead) {
        d++;
      }
    }
    if (d > s || (d === s && o && i.hp > o.hp)) {
      [o, s] = [i, d];
    }
  }
  return o;
}
function IT(game, e, a, o, s) {
  const n = effectAt("str_dkb1", e, a, o / 110, 0);
  if (n instanceof i1) {
    game.addFx(n.only([8]));
  }
  return d6(game, e, a, o, s);
}
const HT = 2;
const NT = 0.3;
const GT = 17;
const aC = 3;
const gy = 0.8;
defineWeaponSkill(
  "fan_of_knives",
  "Fan of Knives",
  "tf_fanofknives",
  (t) =>
    t === 1
      ? `Lanzas dos abanicos de cuchillos seguidos a tu alrededor que golpean a todos los enemigos cercanos. Con cartas, hasta ${aC} abanicos; cada uno pega un ${Math.round((1 - gy) * 100)}% menos que el anterior.`
      : "+20% daño y +10% área.",
  (t) =>
    new PulseSkill(t, {
      halo: 14674175,
      cd: constant(5),
      dmg: scaleByLevel(GT, 0.2),
      radius: scaleByLevel(140, 0.1),
      ticks: constant(HT),
      maxTicks: aC,
      tickDecay: gy,
      knockFirst: true,
      deityBase: lf,
      interval: NT,
      sound: "ef_dancingknife",
      hit: () => ({ knock: 70, sound: "hit_sword", hitFx: (e, a) => effectAt("str_dkhit", e, a, 0.35, 0) }),
      fx: (e, a, o, s) => IT(e, a, o, s, 12),
    }),
);
function H9(game, e) {
  var d;
  const player = game.player;
  if (player.dead) return;
  const weapon =
      game.weapons.find((weapon2) => weapon2.id === "fan_of_knives") ??
      (d = skillState()).looseFan ??
      (d.looseFan = SKILLS.fan_of_knives.create()),
    s = weapon.mod(game),
    n = game.runItems.deityLevel("fan_of_knives") > 0 ? lf : null,
    r =
      scaleByLevel(140, 0.1)(weapon.level) *
      ((n == null ? undefined : n.area) ?? 1) *
      game.stats.areaMult *
      (1 + s.area),
    i = scaleByLevel(GT, 0.2)(weapon.level) * ((n == null ? undefined : n.first) ?? 1) * (1 + s.dmg) * e,
    l = HT + Math.max(0, Math.round(s.count));
  audio.play("ef_dancingknife", 0.5, 2);
  for (let c = 0; c < l; c++)
    game.schedule(c * NT, () => {
      if (player.dead) return;
      groundRing(game, player, r, 14674175);
      game.addFx(IT(game, player.x, player.y, r, 20));
      const u = i * detPow(gy, c);
      for (const m of game.enemiesInRadius(player.x, player.y, r))
        game.damageEnemy(m, u, {
          ...s.hit,
          src: "fan_of_knives",
          part: "Salida de las sombras",
          knock: c === 0 ? 90 : 0,
          fromX: player.x,
          fromY: player.y,
          sound: "hit_sword",
        });
    });
}
defineWeaponSkill(
  "caltrops",
  "Caltrops",
  "tf_caltrops",
  (t) =>
    t === 1
      ? "Siembras un círculo de abrojos entre tú y los enemigos: los que lo pisan reciben daño y van más lentos."
      : "+1 abrojo, +15% daño y más duración.",
  (t) =>
    new jf(t, {
      cd: constant(9),
      dmg: scaleByLevel(7, 0.15),
      cells: (e) => 4 + Math.floor(e / 2),
      duration: (e) => 4 + 0.3 * e,
      tick: 0.5,
      cellRadius: 28 * 1.2,
      gap: 34 * 1.2,
      gapArea: true,
      disc: true,
      fx: (e, a, o, s, n) => u6(e, a, o, s, n * 1.2),
      hit: () => ({ slow: 0.6, knock: 0 }),
      sound: "ef_trapon",
    }),
);
definePassive(
  "double_attack",
  "Double Attack",
  "tf_double",
  5,
  () => "+5% de doble casteo.",
  (t, e) => (t.doubleChance += 0.05 * e),
);
definePassive(
  "improve_dodge",
  "Improve Dodge",
  "tf_miss",
  5,
  () => "+4% de Flee y +3% de velocidad.",
  (t, e) => {
    t.flee += 0.04 * e;
    t.speedMult += 0.03 * e;
  },
);
definePassive(
  "steal",
  "Steal",
  "tf_steal",
  5,
  () => "+6% de probabilidad de que un monstruo suelte EXP extra.",
  (t, e) => (t.extraGemChance += 0.06 * e),
);
const tC = { dmg: 0.35, meters: 1.5 };
const tl = { dmg: 0.05, secs: 3.5 };
hooks.damageMult.push((t, e, a) => {
  const o = extStat(t, "meltdown");
  return o
    ? a.src === "mammonite"
      ? e.meltForMammo > t.time
        ? 1 + o
        : 1
      : a.src === t.basicAttack && e.meltForBasic > t.time
        ? 1 + o
        : 1
    : 1;
});
hooks.hit.push((t, e, a, o) => {
  if (!(o.part || e.dead || !extStat(t, "meltdown"))) {
    if (o.src === t.basicAttack) {
      e.meltForMammo = t.time + tl.secs;
    } else {
      if (o.src === "mammonite") {
        e.meltForBasic = t.time + tl.secs;
      }
    }
  }
});
defineWeaponSkill(
  "mammonite",
  "Mammonite",
  "mc_mammonite",
  (t) => (t === 1 ? "Golpe de zeny muy potente al enemigo cercano." : "+15% daño."),
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(4.5),
      dmg: scaleByLevel(142.5, 0.15),
      count: constant(1),
      target: "nearest",
      range: 120,
      melee: true,
      fx: (e, a, o) => (
        audio.play("ef_hit2", 0.6, 8),
        e.schedule(0.03, () => audio.play("ef_coin2", 0.7, 8)),
        effectAt("str_maemor", a, o, 0.9, 0)
      ),
      hit: () => ({ knock: 140 }),
      boost: (game, a) => {
        const zenyCost = a.mod(game).hit.zenyCost ?? 0;
        if (zenyCost <= 0) return null;
        if (!game.endless) {
          if (game.zeny < zenyCost) return null;
          game.zeny -= zenyCost;
        }
        game.addFx(If(game.player.x, game.player.y));
        return { dmg: tC.dmg, splash: a.eff("maxSplash"), splashM: tC.meters, byReach: true };
      },
    }),
);
const oC = 0.4;
const OT = scaleByLevel(46, 0.2);
defineWeaponSkill(
  "cart_revolution",
  "Cart Revolution",
  "mc_cartrevolution",
  (t) =>
    t === 1
      ? "Estrellas el carro contra un enemigo: golpea y lanza lejos a todos los que tiene alrededor."
      : "+20% daño y +8% área.",
  (t) => {
    const projectileSkill = new ProjectileSkill(t, {
      cd: constant(9),
      dmg: OT,
      count: constant(1),
      target: "nearest",
      range: 260,
      splash: scaleByLevel(112.5, 0.08),
      splashPct: 1,
      soloMult: (a) => 1 + a.stats.cartSolo,
      apart: 170,
      delay: oC,
      flight: true,
      hit: () => ({ knock: 340 }),
      fx: (game, o, s, n) => {
        const r = projectileSkill.mod(game),
          i = 1 + r.dmg;
        return eP(game, game.player, { x: o, y: s }, (oC / (1 + r.speed)) * 1e3, () => {
          const l = effectAt("str_cartrevolution", o, s, 1, 0);
          if (l) {
            game.addFx(l);
          }
          game.addFx(lightningStrike(game, o, s, n));
          game.shake(0.14, 4);
          audio.play("ef_magnumbreak", 0.45, 2);
          if (game.runItems.deityLevel("cart_revolution")) {
            VT(game, projectileSkill, o, s, n, z1, new Set(game.enemiesInRadius(o, s, n)), i);
          }
        });
      },
    });
    return projectileSkill;
  },
);
function VT(game, e, a, o, s, n, r, i) {
  if (n <= 0) return;
  let l = null,
    d = -1;
  for (const u of game.enemiesInRadius(a, o, s + l7)) {
    if (r.has(u)) continue;
    const m = (u.x - a) * (u.x - a) + (u.y - o) * (u.y - o);
    if (m > d) {
      d = m;
      l = u;
    }
  }
  if (!l) return;
  const c = { x: l.x, y: l.y };
  game.addFx(
    eP(
      game,
      { x: a, y: o },
      c,
      300,
      () => {
        const u = s * 0.75,
          m = OT(e.level) * i * sy[z1 - n];
        for (const p of game.enemiesInRadius(c.x, c.y, u)) {
          const f = r.has(p) ? m * pk : m;
          r.add(p);
          game.damageEnemy(p, f, {
            src: "cart_revolution",
            part: "Rebote",
            knock: 260,
            fromX: c.x,
            fromY: c.y,
          });
        }
        const h = effectAt("str_cartrevolution", c.x, c.y, 0.8, 0);
        if (h) {
          game.addFx(h);
        }
        game.addFx(lightningStrike(game, c.x, c.y, u));
        game.addFx(ZG(game, c.x, c.y, u * 0.8, 6));
        audio.play("ef_magnumbreak", 0.35, 2);
        VT(game, e, c.x, c.y, s, n - 1, r, i);
      },
      true,
      60,
    ),
  );
}
const sC = 3;
defineWeaponSkill(
  "crazy_uproar",
  "Crazy Uproar",
  "mc_loud",
  (t, e) =>
    `Grito de guerra: tus ${sC + ((e == null ? undefined : e.count) ?? 0)} siguientes skills alcanzan a 1 enemigo más.`,
  (t) =>
    new TriggeredSkill(
      t,
      constant(14),
      (game, a, o) => {
        if (!game.nearestEnemy(400)) return false;
        audio.play("mc_loud", 0.5);
        game.player.cast();
        const s = anchorTo(effectAt("str_loud", game.player.x, game.player.y, 1, 0), game.player);
        if (s) {
          game.addFx(s);
        }
        const n = game.runItems.deityLevel("crazy_uproar");
        game.addChargeBuff("targets", sC + o.mod(game).count + (n ? 1 : 0), o.id);
        game.chargeDmg = n ? vk(n) : 0;
        if (n) {
          ZE(game, game.player, 170, true);
          game.addFx(sP(game, 16734762, 6e4, () => game.buffValue("targets") > 0));
        }
        return true;
      },
      ["cd"],
    ),
  5,
);
definePassive(
  "overcharge",
  "Overcharge",
  "mc_overcharge",
  5,
  () => "+8% de EXP.",
  (t, e) => (t.expMult += 0.08 * e),
);
definePassive(
  "discount",
  "Discount",
  "mc_discount",
  5,
  () => "+25% curación de la carne y +30% de carne.",
  (t, e) => {
    t.potionMult += 0.25 * e;
    t.potionDropMult += 0.3 * e;
  },
);
const Ii = { reduction: 0.8, slow: 0.25, heal: 0.2, seconds: 4, radius: 190, knock: 420 };
const N9 = 30;
const G9 = 650;
defineWeaponSkill(
  "enlarge_weight",
  "Enlarge Weight Limit",
  "mc_inccarry",
  () =>
    "Al bajar del 20% de vida plantas el carro: te curas un 20% de tu vida máxima, empujas a los de alrededor y recibes -80% de daño durante 4 s, pero te mueves un 25% más lento.",
  (t) => {
    const triggeredSkill = new TriggeredSkill(t, constant(50), (game, o, s) => {
      const player = game.player,
        r = Ii.seconds * s.dur(game);
      audio.play("ef_magnumbreak", 0.5, 2);
      audio.play("ef_beginspell", 0.4);
      player.cast();
      game.shake(0.2, 6);
      const i = game.enemiesInRadius(player.x, player.y, Ii.radius);
      for (const c of i) game.applyStatus(c, { knock: Ii.knock, fromX: player.x, fromY: player.y });
      game.addFx($G(game, player, Ii.radius, i));
      const l = anchorTo(p6("str_guardstance", player.x, player.y, N9, r * 1e3 - G9), player);
      if (l) {
        game.addFx(l);
      }
      game.addBuff("brace", Ii.reduction, r, s.id);
      game.addBuff("slow", Ii.slow, r, s.id);
      game.healPlayer(game.stats.maxHp * Ii.heal);
      const d = game.runItems.deityLevel("enlarge_weight");
      if (d) {
        game.healPlayer(game.stats.maxHp * bk(d));
        game.addFx(sP(game, 16762960, r * 1e3));
        mm(game, player.x, player.y, () => player);
      }
      return true;
    });
    triggeredSkill.lowHp = 0.2;
    return triggeredSkill;
  },
  6,
);
const O9 = 10;
const ai = { radius: 126.5, pulses: 3, interval: 0.55, delay: 0.3 };
defineWeaponSkill(
  "zeny_rain",
  "Zeny Rain",
  "mc_zenyrain",
  (t) =>
    t === 1
      ? `Haces llover zeny sobre una zona: ${ai.pulses} pulsos: el primero que toca a cada enemigo lo aturde 1,2 s y todos, durante 10 s, hacen que Mammonite pegue +50% a los tocados. A los jefes no los aturde: durante ese tiempo reciben un 30% más de daño de todo.`
      : "+20% daño.",
  (t) => {
    const e = (o) => ai.radius * o.stats.areaMult * (1 + a.mod(o).area * 0.5),
      a = new Cn(t, {
        cd: constant(9),
        dmg: scaleByLevel(11, 0.2),
        ticks: constant(ai.pulses),
        interval: ai.interval,
        area: constant(0),
        tickRadius: ai.radius,
        scatter: false,
        delay: ai.delay,
        hit: () => ({ zenyMark: O9 }),
        onceHit: { stun: 1.2 },
        sound: "ef_coin2",
        tickSound: "ef_coin",
        selfCast: (o) => o.stats.zenySelf > 0,
        fxStart: (o, s, n, r, i, l) => {
          const d = ai.pulses + a.mod(o).count;
          return a6(o, r, i, e(o), (l + d * ai.interval) * 1e3, o.runItems.deityLevel("zeny_rain") > 0);
        },
        fxTick: (o, s, n, r) => t6(o, s, n, r, o.runItems.deityLevel("zeny_rain") > 0),
      });
    return a;
  },
);

export { BT as BT_2, jT as jT_2, tl as tl_2 };
