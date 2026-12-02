import { audio } from "../motor/recursos.js";
import { formatDecimal, translate } from "../i18n/traducao.js";
import { oP } from "../efeitos/moedas-e-sombras.js";
import { Qu } from "../efeitos/arco-de-golpe.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  Cs,
  Ed,
  armorBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  fleeBonus,
  hasteBonus,
  lm,
  moveSpeedBonus,
  ps_2 as ps,
  regenBonus,
  yi_2 as yi,
} from "../dados/itens.js";
import { nextRandom } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill, StrikeSkill, Zo_2 as Zo } from "../habilidades/base.js";
import { ProjectileSkill } from "../habilidades/tipo-projetil.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { A1, nk } from "../habilidades/tipo-zeny.js";
import { Es_2 as Es, hitSpark } from "../dados/atributos.js";
import { SKILLS } from "../habilidades/registro.js";
import { HIT_SOUNDS, defineSkill, fc } from "../habilidades/vending-e-classes-extras.js";
import { BASIC } from "./arvores.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { JK, Wo_2 as Wo, Wr, c5, d5, e$, pctComma, scaledDmg, u5_2 as u5, us } from "./cavaleiro.js";

const { onPath, sm, sh } = talentKit;
const Ws = (t) => {
  var e;
  return ((e = SKILLS[t]) == null ? undefined : e.name) ?? t;
};
const is = (t) => `${formatDecimal(t * 100, 1)}%`;
const Dd = (t) => formatDecimal(t, 1);
const m5 = { damage: "de daño", crit: "de crítico", speed: "de velocidad" };
const MC = (t, e) => t.weapons.find((weapon) => weapon.id === e);
const Rs = (t, e) => `fin.${t}.${e}`;
function Ni(t, e, a, o, s) {
  return onPath(t, {
    name: e,
    icon: a,
    maxRank: 1,
    stat: (n, r) => lm(o, () => "")(1).apply(n, r),
    desc: () => `${s()}.`,
  });
}
function a$(t, e, a) {
  const o = e.aim(t);
  if (o !== null) {
    e.fireBoosted(t, o, a);
  }
}
const h5 = [];
const p5 = [];
const f5 = new Set();
const g5 = [];
const v5 = new Set();
const b5 = [];
const y5 = [];
const CC = new WeakMap();
function K0(t, e, a) {
  let o = CC.get(t);
  if (!o) {
    CC.set(t, (o = new Map()));
  }
  return t.time - (o.get(e) ?? -99) < a ? false : (o.set(e, t.time), true);
}
hooks.hit.push((t, e, a, o) => {
  const src = o.src;
  if (!(!src || o.part)) {
    if (fc(src))
      for (const n of h5) {
        if (!extStat(t, Rs("auto", n.skill)) || nextRandom() >= n.chance || !K0(t, `auto.${n.skill}`, 0.4))
          continue;
        const r = MC(t, n.skill);
        if (r) {
          a$(t, r, n.mult);
        }
      }
    for (const n of p5) {
      if (n.skill !== src || !extStat(t, Rs("field", src)) || !K0(t, `field.${src}`, 0.6)) continue;
      const r = a * n.pctPerSec;
      Wr(t, e.x, e.y, 80 * t.stats.areaMult, n.secs, 1, [16770984, 16774872], (i) => {
        for (const l of i) t.damageEnemy(l, r, { src, part: "Zona", final: true });
      });
    }
    if (f5.has(src) && extStat(t, Rs("chain", src))) {
      const n = t.enemiesInRadius(e.x, e.y, 220).find((r) => r !== e && !r.dead);
      if (n) {
        t.schedule(0.12, () => !n.dead && t.damageEnemy(n, a * 0.5, { src, part: "Rebote" }));
      }
    }
    for (const n of g5) {
      if (
        n.skill === src &&
        extStat(t, Rs("execute", src)) &&
        !e.dead &&
        !e.def.boss &&
        e.hp > 0 &&
        e.hp < e.maxHp * n.hp
      ) {
        t.damageEnemy(e, e.maxHp * 3, { src, part: "Remate" });
      }
    }
    if (v5.has(src) && extStat(t, Rs("refresh", src)) && e.hp <= 0 && K0(t, `refresh.${src}`, 1)) {
      const n = MC(t, src);
      if (n) {
        n.timer = Math.min(n.timer, 0.3);
      }
    }
    for (const n of b5) {
      if (n.skill === src && extStat(t, Rs("leech", src))) {
        t.healPlayer(a * n.v);
      }
    }
  }
});
hooks.cast.push((t, e) => {
  for (const a of y5) {
    if (a.skill === e.id && extStat(t, Rs("empower", e.id))) {
      t.addBuff(a.buff, a.v, a.secs, e.id);
    }
  }
});
const procTalents = {
  auto(t, e, a, o, s = 0.12, n = 0.6) {
    h5.push({ skill: e, chance: s, mult: n });
    return Ni(t, a, o, Rs("auto", e), () =>
      translate(
        "Tus ataques básicos tienen un {a} de probabilidad de lanzar {skill} gratis, con un {b} de su daño",
        { a: is(s), b: is(n), skill: Ws(e) },
      ),
    );
  },
  heavy(t, e, a, o, s = 1.5, n = 0.5) {
    return onPath(
      t,
      sm(
        a,
        o,
        e,
        { dmg: s, area: n },
        () =>
          translate("{skill} hace un {a} más de daño en un {b} más de área.", {
            a: is(s),
            b: is(n),
            skill: Ws(e),
          }),
        1,
      ),
    );
  },
  echo(t, e, a, o) {
    return onPath(
      t,
      sm(
        a,
        o,
        e,
        { double: 1 },
        () => translate("{skill} sale siempre dos veces seguidas.", { skill: Ws(e) }),
        1,
      ),
    );
  },
  field(t, e, a, o, s = 0.15, n = 4) {
    p5.push({ skill: e, pctPerSec: s, secs: n });
    return Ni(t, a, o, Rs("field", e), () =>
      translate(
        "Donde golpea {skill} queda una zona {a} s que hace cada segundo un {b} de su golpe a los que están dentro",
        { a: Dd(n), b: is(s), skill: Ws(e) },
      ),
    );
  },
  chain(t, e, a, o) {
    f5.add(e);
    return Ni(t, a, o, Rs("chain", e), () =>
      translate("Cada golpe de {skill} rebota a otro enemigo cercano con la mitad del daño", {
        skill: Ws(e),
      }),
    );
  },
  execute(t, e, a, o, s = 0.2) {
    g5.push({ skill: e, hp: s });
    return Ni(t, a, o, Rs("execute", e), () =>
      translate("{skill} remata a los enemigos que no son jefes y se quedan por debajo del {a} de vida", {
        a: is(s),
        skill: Ws(e),
      }),
    );
  },
  refresh(t, e, a, o) {
    v5.add(e);
    return Ni(t, a, o, Rs("refresh", e), () =>
      translate("Si {skill} mata a un enemigo, se recarga al momento (como mucho una vez por segundo)", {
        skill: Ws(e),
      }),
    );
  },
  leech(t, e, a, o, s = 0.1) {
    b5.push({ skill: e, v: s });
    return Ni(t, a, o, Rs("leech", e), () =>
      translate("{skill} te cura un {a} del daño que hace", { a: is(s), skill: Ws(e) }),
    );
  },
  empower(t, e, a, o, s, n, r = 5) {
    y5.push({ skill: e, buff: s, v: n, secs: r });
    return Ni(t, a, o, Rs("empower", e), () =>
      translate("Lanzar {skill} te da un {a} más {what} durante {b} s", {
        a: is(n),
        b: Dd(r),
        what: translate(m5[s]),
        skill: Ws(e),
      }),
    );
  },
  long(t, e, a, o, s = 1) {
    return onPath(
      t,
      sm(
        a,
        o,
        e,
        { duration: s },
        () => translate("{skill} dura un {a} más.", { a: is(s), skill: Ws(e) }),
        1,
      ),
    );
  },
  quick(t, e, a, o, s = 0.6) {
    return onPath(
      t,
      sm(
        a,
        o,
        e,
        { cd: s },
        () => translate("{skill} se recarga un {a} más rápido.", { a: is(1 - 1 / (1 + s)), skill: Ws(e) }),
        1,
      ),
    );
  },
  more(t, e, a, o, s = 3) {
    return onPath(
      t,
      sm(
        a,
        o,
        e,
        { count: s },
        () => translate("{skill} llega a {a} objetivos más.", { a: s, skill: Ws(e) }),
        1,
      ),
    );
  },
  control(t, e, a, o, s, n = 1) {
    const r = s === "freeze" ? { freeze: n, freezeChance: 1 } : { stun: n, stunChance: 1 };
    return onPath(t, {
      ...sh(
        a,
        e,
        () => r,
        () =>
          translate(
            s === "freeze"
              ? "{skill} congela {a} s a todos los que golpea."
              : "{skill} aturde {a} s a todos los que golpea.",
            { a: Dd(n), skill: Ws(e) },
          ),
        1,
      ),
      icon: o,
    });
  },
};
const t$ = [
  [1, 3, 6],
  [4, 6, 7],
];
const o$ = [0, 1, 2, 4, 5, 7, 8];
function buildClassTree(t, e, a) {
  const { at } = talentKit,
    s = [
      at(0, 0, "s1", a(t, e.skills[0])),
      at(3, 3, "s2", a(t, e.skills[1])),
      ...e.passives.map((passive, i) => at(o$[i], 2, `p${i}`, passive)),
    ],
    n = {};
  e.paths.forEach((path, i) => {
    const l = i < 2 ? 0 : 1,
      d = i % 2 === 0 ? "a" : "b",
      c = `${e.skills[l]}.${d}`,
      u = l * 3 + (i % 2),
      m = `s${l + 1}`;
    n[c] = { name: path.name, desc: path.desc };
    path.steps.forEach((step, p) =>
      s.push(at(t$[l][p], u, `s${l + 1}${d}${p + 1}`, { ...step, path: c }, p === 0 ? m : undefined)),
    );
    s.push(at(9, u, `s${l + 1}${d}f`, { ...path.final, path: c }));
  });
  return { name: e.name, icon: e.icon, desc: e.desc, paths: n, talents: s };
}
const _5 = [];
hooks.cast.push((t, e) => {
  for (const a of _5) {
    const o = a.skill === e.id ? extStat(t, a.k) : 0;
    if (o) {
      t.addBuff(a.buff, o, a.secs, e.id);
    }
  }
});
const ti = (t) => talentKit.sk(t);
const oi = (t, e) => t * Math.max(1, e);
const talentEffects = {
  bleed: (t, e, a, o = 3) =>
    talentKit.ic(
      sh(
        t,
        e,
        (s) => ({ bleed: 0.15 * s }),
        (s) =>
          translate("{skill} hace sangrar un {a} de su daño en 3 s.", { a: is(oi(0.15, s)), skill: ti(e) }),
        o,
      ),
      a,
    ),
  mark: (t, e, a, o = 3) =>
    talentKit.ic(
      sh(
        t,
        e,
        (s) => ({ mark: 0.05 * s, markTime: 4 }),
        (s) =>
          translate("Los que golpea {skill} reciben un +{a} de daño durante 4 s.", {
            a: is(oi(0.05, s)),
            skill: ti(e),
          }),
        o,
      ),
      a,
    ),
  stun: (t, e, a, o = 0.08, s = 3) =>
    talentKit.ic(
      sh(
        t,
        e,
        talentKit.stunHit(o),
        (n) => translate("{skill} aturde con un {a} de probabilidad.", { a: is(oi(o, n)), skill: ti(e) }),
        s,
      ),
      a,
    ),
  weaken: (t, e, a, o = 3) =>
    talentKit.ic(
      sh(
        t,
        e,
        (s) => ({ weaken: 0.08 * s, weakenTime: 5 }),
        (s) =>
          translate("Los que golpea {skill} hacen un {a} menos de daño durante 5 s.", {
            a: is(oi(0.08, s)),
            skill: ti(e),
          }),
        o,
      ),
      a,
    ),
  slow: (t, e, a, o = 3) =>
    talentKit.ic(
      sh(
        t,
        e,
        (s) => ({ slow: 0.5 * s }),
        (s) => translate("{skill} ralentiza {a} s a los que golpea.", { a: Dd(oi(0.5, s)), skill: ti(e) }),
        o,
      ),
      a,
    ),
  blind: (t, e, a, o = 3) =>
    talentKit.ic(
      sh(
        t,
        e,
        (s) => ({ blind: 0.6 * s }),
        (s) => translate("{skill} ciega {a} s a los que golpea.", { a: Dd(oi(0.6, s)), skill: ti(e) }),
        o,
      ),
      a,
    ),
  crit: (t, e, a, o = 3) =>
    talentKit.ic(
      sh(
        t,
        e,
        (s) => ({ critDmg: 0.1 * s }),
        (s) =>
          translate("Los críticos de {skill} hacen un +{a} de daño.", { a: is(oi(0.1, s)), skill: ti(e) }),
        o,
      ),
      a,
    ),
  castBuff(t, e, a, o, s, n = 6, r = 3) {
    const i = `step.${o}.${e}`;
    _5.push({ k: i, skill: e, buff: o, secs: n });
    return {
      name: t,
      icon: a,
      maxRank: r,
      stat: (l, d) => lm(i, () => "")(s).apply(l, d),
      desc: (l) =>
        translate("Lanzar {skill} te da un {a} más {what} durante {b} s.", {
          a: is(oi(s, l)),
          b: Dd(n),
          what: translate(m5[o]),
          skill: ti(e),
        }),
    };
  },
};
const { trees, sd, sc, sn, sa, sh: sh_3, st, sm: sm_3, ic: icRt, wpn, dec } = talentKit;
const Ih = "knight";
defineSkill(
  "brandish_spear",
  "Brandish Spear",
  "pr_brandishspear",
  { cd: 8, type: "aoe", tags: ["melee", "area", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Barres con el arma todo lo que tienes delante desde el Peco: daña y aparta a los enemigos del abanico."
      : "+20% daño y +8% área.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(8),
      dmg: scaleByLevel(46, 0.2),
      range: scaleByLevel(165, 0.08),
      sound: "hit_sword",
      hit: () => ({ knock: 150, ...HIT_SOUNDS.LENS_ONLY }),
      cone: { pct: 1, angle: 130, fx: (e, a, o, s, n, r) => Qu(e, a, o, s, n, r, 14674175) },
    }),
);
const PC = 380;
const X0 = 6;
const x5 = 0.4;
defineSkill(
  "charge_attack",
  "Charge Attack",
  "kn_chargeatk",
  {
    cd: 9,
    type: "single",
    tags: ["melee", "single", "physical", "neutral"],
    effects: [{ key: "stun", label: "Aturdimiento", base: 0.8, step: 0.15, fmt: "s" }],
  },
  () =>
    `El Peco carga contra el enemigo más fuerte a ${Math.round(PC / 60)} m: lo golpea con más fuerza cuanto más lejos estaba (hasta el doble) y lo aturde.`,
  (t) =>
    new TriggeredSkill(
      t,
      constant(9),
      (game, a, o) => {
        const player = game.player,
          n = o.mod(game),
          r = PC * game.stats.reachMult * (1 + n.reach),
          i = JK(game, r);
        if (!i) return false;
        const l = { x: player.x, y: player.y },
          d = vecLength(i.x - player.x, i.y - player.y) || 1,
          c = { x: i.x - ((i.x - player.x) / d) * 30, y: i.y - ((i.y - player.y) / d) * 30 };
        if (game.walk) {
          [c.x, c.y] = game.walk.nearestWalkable(c.x, c.y);
        }
        Zo(game, i.x, i.y);
        player.cast();
        audio.play("ef_bash", 0.5);
        const u = extStat(game, "chargePath"),
          m = [],
          h = [];
        for (let p = 1; p <= X0; p++)
          game.schedule((p * 0.18) / X0, () => {
            const f = p / X0;
            if (
              (([player.x, player.y] = [l.x + (c.x - l.x) * f, l.y + (c.y - l.y) * f]),
              h.push({ x: player.x, y: player.y }),
              u)
            )
              for (const v of game.enemiesInRadius(player.x, player.y, 40)) {
                if (v !== i && !m.includes(v)) {
                  m.push(v);
                  game.damageEnemy(
                    v,
                    scaledDmg(game, o, 60) * x5 * u,
                    Wo(game, o, { part: "Arrollar", knock: 160, fromX: player.x, fromY: player.y }),
                  );
                }
              }
          });
        game.schedule(0.2, () => {
          if ((game.addFx(oP(game, h, 600, () => {})), i.dead)) return;
          const p = Math.min(1, d / r);
          game.addFx(Es(i.x, i.y));
          game.damageEnemy(
            i,
            scaledDmg(game, o, 60) * (1 + p),
            Wo(game, o, {
              stun: o.eff("stun"),
              stunChance: 1,
              knock: 120,
              fromX: player.x,
              fromY: player.y,
              ...HIT_SOUNDS.LENS,
            }),
          );
        });
        return true;
      },
      ["dmg", "cd"],
    ),
);
defineSkill(
  "pierce",
  "Pierce",
  "kn_pierce",
  { cd: 4.5, type: "single", tags: ["melee", "single", "burst", "physical", "neutral"] },
  (t) => (t === 1 ? "Tres estocadas seguidas al enemigo más cercano." : "+20% daño."),
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(4.5),
      dmg: scaleByLevel(17, 0.2),
      count: constant(1),
      target: "nearest",
      range: 140,
      melee: true,
      burst: () => 3,
      burstGap: 0.09,
      hit: () => ({ knock: 20, ...HIT_SOUNDS.LENS }),
      fx: () => null,
      sound: "hit_sword",
    }),
);
defineSkill(
  "spear_boomerang",
  "Spear Boomerang",
  "kn_spearboomerang",
  { cd: 7, type: "projectile", tags: ["melee", "projectile", "pierce", "return", "physical", "neutral"] },
  (t) => (t === 1 ? "Lanzas tu lanza: atraviesa a todos los enemigos y vuelve a tus manos." : "+20% daño."),
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(7),
      dmg: scaleByLevel(30, 0.2),
      count: constant(1),
      speed: 520,
      aim: "spread",
      pierce: constant(99),
      returns: true,
      radius: 22,
      life: 1.2,
      spin: 0,
      view: () => A1("fx_spear", 1.1, false),
      orient: 0,
      sound: "spear_boomerang",
      hit: () => ({ hitFx: (e, a) => hitSpark(e, a) }),
    }),
);
defineSkill(
  "auto_counter",
  "Counter Attack",
  "kn_autocounter",
  { cd: 5, type: "aoe", tags: ["melee", "area", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Cuando un enemigo te golpea, le devuelves un contraataque muy fuerte (y uno menor a los de alrededor)."
      : "+20% daño y +10% área.",
  (t) =>
    new nk(t, {
      cd: constant(5),
      dmg: scaleByLevel(48, 0.2),
      radius: scaleByLevel(90, 0.1),
      sound: "autocounter",
      hit: () => HIT_SOUNDS.LENS,
    }),
);
const r$ = 150;
const i$ = 220;
const kC = 0.6;
defineSkill(
  "bowling_bash",
  "Bowling Bash",
  "kn_bowlingbash",
  { cd: 6, type: "single", tags: ["melee", "single", "burst", "physical", "neutral"] },
  (t) =>
    t === 1
      ? `Dos golpes de espadón al enemigo más cercano que lo lanzan por los aires: los que están detrás reciben un ${pctComma(kC)} del golpe y salen despedidos.`
      : "+20% daño.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(6),
      (game, a, o) => {
        const player = game.player,
          n = o.mod(game);
        let r = null,
          i = r$ * game.stats.reachMult * (1 + n.reach);
        for (const v of game.enemiesInRadius(player.x, player.y, i)) {
          const g = vecLength(v.x - player.x, v.y - player.y);
          if (!v.dead && g <= i) {
            [r, i] = [v, g];
          }
        }
        if (!r) return false;
        const l = r;
        Zo(game, l.x, l.y);
        player.cast();
        const d = vecLength(l.x - player.x, l.y - player.y) || 1,
          [c, u] = [(l.x - player.x) / d, (l.y - player.y) / d],
          [m, h] = [l.x, l.y],
          p = scaledDmg(game, o, 32),
          f = i$ * (1 + n.area);
        for (let v = 0; v < 2; v++)
          game.schedule(v * 0.1, () => {
            if (!l.dead) {
              audio.play("ef_bash", 0.5);
              game.addFx(Es(l.x, l.y));
              game.damageEnemy(
                l,
                p,
                Wo(game, o, { knock: v ? f : 0, fromX: player.x, fromY: player.y, ...HIT_SOUNDS.LENS }),
              );
            }
          });
        game.schedule(0.22, () => {
          const [v, g] = [m + c * f * 0.5, h + u * f * 0.5];
          for (const b of game.enemiesInRadius(v, g, f * 0.5 + 40)) {
            if (b === l || b.dead) continue;
            const x = (b.x - m) * c + (b.y - h) * u,
              y = Math.abs((b.x - m) * u - (b.y - h) * c);
            if (!(x < 0 || x > f || y > 40)) {
              game.damageEnemy(
                b,
                p * 2 * kC,
                Wo(game, o, {
                  part: "Bolos",
                  knock: 140,
                  fromX: m,
                  fromY: h,
                  hitFx: (M, w) => hitSpark(M, w),
                }),
              );
            }
          }
        });
        return true;
      },
      ["dmg", "cd"],
    ),
);
const l$ = (t) => scaledStatTalent("Pisotón", "lg_trample", us.trample, t, c5, 5);
const Hh = (t, e, a, o = 3) =>
  icRt(
    sh_3(
      t,
      e,
      (s) => ({ bleed: 0.15 * s }),
      (s) => `${talentKit.skSrc(e)} hace sangrar un ${15 * Math.max(1, s)}% de su daño en 3 s.`,
      o,
    ),
    a,
  );
const J0 = (t, e, a, o = 3) =>
  icRt(
    sh_3(
      t,
      e,
      (s) => ({ mark: 0.05 * s, markTime: 4 }),
      (s) => `Los que golpea ${talentKit.skSrc(e)} reciben un +${5 * Math.max(1, s)}% de daño durante 4 s.`,
      o,
    ),
    a,
  );
const Nh = (t, e, a, o, s = 3) =>
  icRt(
    sh_3(
      t,
      e,
      talentKit.stunHit(o),
      (n) => `${talentKit.skSrc(e)} aturde con un ${Math.round(o * 100) * Math.max(1, n)}% de probabilidad.`,
      s,
    ),
    a,
  );
trees(Ih, [
  buildClassTree(
    Ih,
    {
      name: "Caballería",
      icon: "kn_riding",
      desc: "Riding te monta en el Peco Peco: pisotón, galope, Brandish Spear y Charge Attack.",
      skills: ["brandish_spear", "charge_attack"],
      paths: [
        {
          name: "Barrido montado",
          desc: "Brandish Spear barre más, frena y aparta a la horda, hasta aturdirla entera.",
          steps: [
            icRt(sa("Barrido amplio", "brandish_spear", 0.1, 3), "lg_overbrand"),
            icRt(
              sh_3(
                "Barrido aplastante",
                "brandish_spear",
                (t) => ({ slow: 0.6 * t }),
                (t) => `Brandish Spear ralentiza ${dec(0.6 * Math.max(1, t))} s.`,
                3,
              ),
              "lg_earthdrive",
            ),
            icRt(
              sh_3(
                "Empuje de lanza",
                "brandish_spear",
                (t) => ({ knock: 60 * t }),
                (t) => `Brandish Spear empuja ${60 * Math.max(1, t)} px más.`,
                2,
              ),
              "ms_bash",
            ),
          ],
          final: procTalents.control(
            "brandish_spear.a",
            "brandish_spear",
            "Barrido demoledor",
            "ms_berserk",
            "stun",
            1,
          ),
        },
        {
          name: "Lanza feroz",
          desc: "Brandish Spear pega más y más a menudo, y acaba siendo un tajo devastador.",
          steps: [
            icRt(sd("Brandish Spear mejorado", "brandish_spear", 0.08, 3), "lg_pinpointattack"),
            icRt(sc("Barrido rápido", "brandish_spear", 0.06, 3), "ms_bowlingbash"),
            Hh("Corte profundo", "brandish_spear", "ms_magnum", 2),
          ],
          final: procTalents.heavy("brandish_spear.b", "brandish_spear", "Brandish de guerra", "ms_parrying"),
        },
        {
          name: "Arrollar",
          desc: "Charge Attack llega más lejos, aturde y atropella a todos los del camino.",
          steps: [
            icRt(sc("Espuelas", "charge_attack", 0.08, 3), "ra_wugrider"),
            sm_3(
              "Galope tendido",
              "lg_banishingpoint",
              "charge_attack",
              { reach: 0.15, dmg: 0.05 },
              (t) => `Charge Attack llega un ${15 * t}% más lejos y hace +${5 * t}% de daño.`,
              3,
            ),
            Nh("Carga aturdidora", "charge_attack", "ms_reflectshield", 0.1, 2),
          ],
          final: scaledStatTalent(
            "Arrollar",
            "lg_exeedbreak",
            "chargePath",
            1,
            () =>
              `Charge Attack atropella a los enemigos del camino: reciben un ${pctComma(x5)} de su golpe y salen despedidos`,
            1,
          ),
        },
        {
          name: "Carga sin fin",
          desc: "Charge Attack pega más, debilita y marca, y si mata vuelve a estar lista.",
          steps: [
            icRt(sd("Embestida de lanza", "charge_attack", 0.08, 3), "gd_extension"),
            icRt(
              sh_3(
                "Carga intimidante",
                "charge_attack",
                (t) => ({ weaken: 0.1 * t, weakenTime: 5 }),
                (t) =>
                  `Charge Attack hace que el enemigo haga un ${10 * Math.max(1, t)}% menos de daño durante 5 s.`,
                3,
              ),
              "gd_gloryguild",
            ),
            J0("Lanza marcada", "charge_attack", "gd_glorywounds", 2),
          ],
          final: procTalents.refresh(
            "charge_attack.b",
            "charge_attack",
            "Carga incansable",
            "gd_guardresearch",
          ),
        },
      ],
      passives: [
        d5("Riding", "kn_riding"),
        l$(4),
        scaledStatTalent("Galope", "rk_dragontraining", us.gallop, 0.03, u5, 5),
        st("Cavalier Mastery", "kn_cavaliermastery", moveSpeedBonus(0.02), 5),
        st("Silla de guerra", "rk_abundance", armorBonus(0.4), 5),
        st("Peco acorazado", "rk_millenniumshield", damageReductionBonus(0.015), 5),
        st("Brío", "lg_piety", Cs(0.02), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Ih,
    {
      name: "Lanza",
      icon: "kn_spearmastery",
      desc: "Pierce y Spear Boomerang: estocadas y lanzas que vuelven.",
      skills: ["pierce", "spear_boomerang"],
      paths: [
        {
          name: "Estocada múltiple",
          desc: "Pierce alcanza a más enemigos, más a menudo, y cada estocada salta a otro.",
          steps: [
            icRt(sn("Estocada doble", "pierce", 1, 2, "objetivo"), "lg_rayofgenesis"),
            icRt(sc("Estocadas veloces", "pierce", 0.06, 3), "gd_guardup"),
            Hh("Herida abierta", "pierce", "dk_hackandslasher", 3),
          ],
          final: procTalents.chain("pierce.a", "pierce", "Estocada en cadena", "gd_guild_storage"),
        },
        {
          name: "Perforación",
          desc: "Pierce rompe la armadura, pega críticos más fuertes y remata a los heridos.",
          steps: [
            icRt(sd("Pierce mejorado", "pierce", 0.06, 3), "rk_runemastery"),
            J0("Romper armadura", "pierce", "rk_crushstrike", 3),
            icRt(
              sh_3(
                "Punta certera",
                "pierce",
                (t) => ({ critDmg: 0.1 * t }),
                (t) => `Los críticos de Pierce hacen un +${10 * Math.max(1, t)}% de daño.`,
                2,
              ),
              "gd_hawkeyes",
            ),
          ],
          final: procTalents.execute("pierce.b", "pierce", "Estocada final", "gd_kafracontract"),
        },
        {
          name: "Lanza que vuelve",
          desc: "Más lanzas, más rápidas, hasta que tus golpes las lanzan solos.",
          steps: [
            icRt(sn("Dos lanzas", "spear_boomerang", 1, 2, "lanza"), "dk_chargingpierce"),
            sm_3(
              "Vuelo raso",
              "dk_stormslash",
              "spear_boomerang",
              { speed: 0.15, area: 0.1 },
              (t) => `Spear Boomerang vuela un ${15 * t}% más rápido y es un ${10 * t}% más grande.`,
              3,
            ),
            icRt(sc("Lanzamiento rápido", "spear_boomerang", 0.06, 3), "gd_leadership"),
          ],
          final: procTalents.auto("spear_boomerang.a", "spear_boomerang", "Lanza refleja", "gd_regeneration"),
        },
        {
          name: "Lanza del dragón",
          desc: "Una lanza más pesada que aturde y desgarra, hasta un golpe enorme.",
          steps: [
            icRt(sd("Lanza arrojadiza", "spear_boomerang", 0.08, 3), "dk_dragonic_pierce"),
            Nh("Lanza aturdidora", "spear_boomerang", "gd_restore", 0.08, 3),
            Hh("Lanza sangrante", "spear_boomerang", "gd_soulcold", 2),
          ],
          final: procTalents.heavy(
            "spear_boomerang.b",
            "spear_boomerang",
            "Lanza dracónica",
            "hn_doublebowlingbash",
          ),
        },
      ],
      passives: [
        wpn(st("Spear Mastery", "kn_spearmastery", damageBonus(0.03), 5), ["창", "양손창"]),
        st("Punta templada", "lk_fury", critBonus(0.01), 5),
        st("Alcance de lanza", "lg_hesperuslit", Ed(0.04), 5),
        st("Ímpetu", "dk_vigor", hasteBonus(0.02), 5),
        st("Golpe certero", "ig_overslash", critDamageBonus(0.08), 5),
        wpn(icRt(sd("Lanza pesada", BASIC, 0.05, 5), "dk_madness_crusher"), ["창", "양손창"]),
        st("Lancero", "hn_mega_sonic_blow", ps(0.03), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Ih,
    {
      name: "Espadón",
      icon: "kn_twohandquicken",
      desc: "Counter Attack y Bowling Bash: la espada a dos manos, para aguantar el golpe y devolverlo.",
      skills: ["auto_counter", "bowling_bash"],
      paths: [
        {
          name: "Contragolpe",
          desc: "Counter Attack salta más a menudo, más amplio, desarma y te cura.",
          steps: [
            icRt(sc("Reflejos de duelista", "auto_counter", 0.08, 3), "lmn_se_book_s"),
            icRt(sa("Contraataque amplio", "auto_counter", 0.12, 3), "ig_imperial_pressure"),
            icRt(
              sh_3(
                "Desarme",
                "auto_counter",
                (t) => ({ weaken: 0.1 * t, weakenTime: 5 }),
                (t) =>
                  `Counter Attack desarma: el atacante hace un ${10 * Math.max(1, t)}% menos de daño durante 5 s.`,
                2,
              ),
              "gc_weaponblocking",
            ),
          ],
          final: procTalents.leech(
            "auto_counter.a",
            "auto_counter",
            "Sangre por sangre",
            "hn_napalm_vulcan_strike",
            0.15,
          ),
        },
        {
          name: "Riposta",
          desc: "Counter Attack pega más fuerte, aturde y te deja los básicos cargados.",
          steps: [
            icRt(sd("Contraataque mejorado", "auto_counter", 0.08, 3), "gc_counterslash"),
            scaledStatTalent("Riposta", "gc_crossimpact", us.riposte, 0.1, e$, 3),
            Nh("Contra aturdidor", "auto_counter", "hn_rulebreak", 0.08, 2),
          ],
          final: procTalents.heavy(
            "auto_counter.b",
            "auto_counter",
            "Contraataque devastador",
            "hn_selfstudy_socery",
          ),
        },
        {
          name: "Bolos",
          desc: "Bowling Bash lanza más lejos, aturde y rebota de enemigo en enemigo.",
          steps: [
            sm_3(
              "Lanzamiento",
              "cr_shrink",
              "bowling_bash",
              { area: 0.15 },
              (t) => `Bowling Bash lanza al enemigo un ${15 * t}% más lejos y pilla a más por el camino.`,
              3,
            ),
            Nh("Golpe aturdidor", "bowling_bash", "dk_servant_w_phantom", 0.08, 3),
            icRt(sc("Bowling Bash rápido", "bowling_bash", 0.06, 2), "hn_selfstudy_tatics"),
          ],
          final: procTalents.chain("bowling_bash.a", "bowling_bash", "Pleno", "dk_dragonic_breath"),
        },
        {
          name: "Espadón brutal",
          desc: "Bowling Bash pega más, desgarra y rompe, y remata a los heridos.",
          steps: [
            icRt(sd("Bowling Bash mejorado", "bowling_bash", 0.08, 3), "dk_servantweapon"),
            Hh("Golpe sangrante", "bowling_bash", "kr_chop_chop", 3),
            J0("Rompehuesos", "bowling_bash", "kr_claw_wave", 2),
          ],
          final: procTalents.execute(
            "bowling_bash.b",
            "bowling_bash",
            "Remate de espadón",
            "kr_double_slash",
          ),
        },
      ],
      passives: [
        wpn(st("Filo de espadón", "dk_twohanddef", damageBonus(0.03), 5), ["양손검"]),
        st("Guardia alta", "ml_autoguard", armorBonus(0.5), 5),
        st("Sangre fría", "lg_reflectdamage", regenBonus(0.15), 5),
        st("Al límite", "hn_overcoming_crisis", yi(0.05), 5),
        st("Postura de duelo", "ig_guard_stance", fleeBonus(0.01), 5),
        st("Duelista", "hn_breakinglimit", ps(0.03), 5),
        st("Templanza", "kr_earth_bud", Cs(0.02), 5),
      ],
    },
    learnSkillTalent,
  ),
]);

export { buildClassTree, procTalents, talentEffects };
