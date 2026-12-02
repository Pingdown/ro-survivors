import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { audio } from "../motor/recursos.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { kf } from "../efeitos/raios-desenho.js";
import { s6 } from "../efeitos/nuvens-de-poeira.js";
import { Zu } from "../efeitos/sombra.js";
import { c1, extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import { detCos, detSin, nextRandom } from "../motor/sprite-de-personagem.js";
import { vecLength, x1 } from "../entidades/atores.js";
import { constant, scaleByLevel, um } from "../itens/qualidades.js";
import { ConfiguredSkill, StrikeSkill, mergeSkillCfg } from "./base.js";
import { ProjectileSkill } from "./tipo-projetil.js";
import { PulseSkill } from "./tipo-pulso.js";
import { M1_2 as M1 } from "./tipo-orbes.js";
import { TriggeredSkill, jf } from "./tipo-zona.js";
import { rk } from "./tipo-zeny.js";
import { burstParticles, fxTexture, hitSpark, mm, p8 } from "../dados/atributos.js";
import { g7, ry, yk } from "../regras/melhorias.js";
import {
  A7,
  Bk,
  Fk,
  Gk,
  Hk,
  Ik,
  Jk,
  Kk,
  M7,
  Nk,
  Ok,
  Qk,
  Uk,
  Vk,
  Wk,
  Xk,
  Zk,
  cy,
  df_2 as df,
  dy,
  sM,
} from "./parametros.js";
import { vT_2 as vT } from "../efeitos/fogo-e-fumaca.js";
import {
  B1_2 as B1,
  DW,
  GW,
  IW,
  KW,
  LW,
  NW,
  Ns,
  PW,
  RW,
  WW,
  _T_2 as _T,
  bM,
  bT_2 as bT,
  jW,
  on,
  qW,
  xT_2 as xT,
  yM,
  yT,
  zW,
} from "../efeitos/sagrado.js";
import { Gs, Nr_2 as Nr, SKILLS, Uf, Ur, definePassive, defineWeaponSkill } from "./registro.js";

const g9 = 12.6;
const v9 = 140;
const RT = 400;
const UM = 4;
const Dh = new WeakMap();
function b9(t) {
  const e = extStat(t, "basilicaHp");
  if (!e) return;
  const a = Dh.get(t);
  if (!!a && a.stats === t.stats) {
    t.stats.maxHp -= a.hp;
  } else {
    t.hp += e;
  }
  t.stats.maxHp += e;
  const s = t.time + UM;
  Dh.set(t, { stats: t.stats, hp: e, until: s });
  t.schedule(UM, () => {
    const n = Dh.get(t);
    if (!(!n || n.until > s)) {
      Dh.delete(t);
      if (n.stats === t.stats) {
        t.stats.maxHp -= n.hp;
        t.hp = Math.min(t.hp, t.stats.maxHp);
      }
    }
  });
}
function y9(t, e) {
  const player = t.player;
  let o = null,
    s = 0;
  for (const n of t.enemiesInRadius(player.x, player.y, RT).slice(0, 40)) {
    if (n.dead) continue;
    const len = t.enemiesInRadius(n.x, n.y, e).length;
    if (len > s) {
      [o, s] = [n, len];
    }
  }
  return o;
}
function _9(t, e, a) {
  const player = t.player,
    s = t
      .enemiesInRadius(player.x, player.y, RT)
      .slice(0, 40)
      .filter((r) => !r.dead)
      .map((r) => ({ e: r, n: t.enemiesInRadius(r.x, r.y, e).length }));
  s.sort((r, i) => i.n - r.n);
  const n = [];
  for (const r of s) {
    if (n.length < a && n.every((i) => vecLength(i.x - r.e.x, i.y - r.e.y) > e)) {
      n.push(r.e);
    }
  }
  return n;
}
const skillState = x1("skilldefs", () => ({
  fountainRun: false,
  judgeTick: false,
  spareAqua: null,
  spareCaltrops: null,
  spareCart: null,
  blessingBase: null,
  sentinelRing: null,
  smiteAt: -1,
  looseFan: null,
  aquaHealAt: -1 / 0,
}));
hooks.start.push((t) => (skillState().fountainRun = extStat(t, "fountain") > 0));
class x9 extends TriggeredSkill {
  aspects() {
    return skillState().fountainRun ? [...super.aspects(), "count"] : super.aspects();
  }
  countUnit() {
    return "objetivo";
  }
}
defineWeaponSkill(
  "heal",
  "Heal",
  "al_heal",
  (t) =>
    t === 1
      ? `Pulso de luz: te cura y daña a los enemigos de alrededor (eficaz contra no-muertos y sombra). Lo que cura de más con la vida llena se guarda como Gracia: tu siguiente Heal lo suelta como daño extra (hasta +${yM * 100}%).`
      : "+curación, +daño y +área.",
  (t) =>
    new x9(
      t,
      constant(5.5),
      (game, a, o) => {
        const player = game.player,
          n = o.mod(game),
          r = v9 * (1 + 0.08 * (a - 1)) * game.stats.areaMult * (1 + n.area),
          i = game.hp >= game.stats.maxHp,
          l = extStat(game, "fountain") > 0,
          d = 1 + (l ? Math.round(n.count) : 0),
          c = l ? _9(game, r, i ? d : d - 1) : [],
          u = [
            ...(i ? [] : [{ x: player.x, y: player.y, on: false }]),
            ...c.map((b) => ({ x: b.x, y: b.y, on: true })),
          ];
        if (!c.length && !game.enemiesInRadius(player.x, player.y, r + 30).length && i) return false;
        if (!u.length) {
          u.push({ x: player.x, y: player.y, on: false });
        }
        const m = game.buffValue("grace"),
          h = yM * (1 + extStat(game, "graceDmg")),
          p = g9 * (1 + 0.25 * (a - 1)) * (1 + n.dmg) * (1 + m * h);
        player.cast();
        audio.play("heal", 0.5);
        const f = o.eff("heal") * (1 + game.stats.matk / 150),
          v = Math.max(0, f - (game.stats.maxHp - game.hp));
        game.healPlayer(f);
        game.shareParty({ src: "heal", heal: f });
        b9(game);
        for (const { x: b, y: x, on: on2 } of u) {
          if (on2) {
            game.addFx(Ns(game, b, x, { r: 30, h: 300, color: 12577023, ms: 450, sparks: 16 }));
          } else {
            mm(game, player.x, player.y, () => game.player);
          }
          bM(game, b, x, r);
          if (m > 0) {
            PW(game, b, x, r * 1.1);
          }
          for (const M of game.enemiesInRadius(b, x, r))
            game.damageEnemy(M, p, { knock: 60, fromX: b, fromY: x, src: o.id });
          if (l) {
            C9(game, b, x);
          }
        }
        if (m > 0) {
          game.clearBuff("grace");
          audio.play("ef_angelus", 0.45);
        }
        if (v > 0) {
          game.addBuff("grace", Math.min(1, v / f), 60, o.id);
        }
        const g = game.runItems.deityLevel("heal");
        if (g) {
          const b = (p / (1 + m * h)) * Nk(g);
          for (let x = 1; x <= Ik; x++)
            game.schedule(x, () => {
              const player2 = game.player;
              game.healPlayer(f * Hk);
              bM(game, player2.x, player2.y, r);
              for (const M of game.enemiesInRadius(player2.x, player2.y, r))
                game.damageEnemy(M, b, {
                  knock: 30,
                  fromX: player2.x,
                  fromY: player2.y,
                  src: o.id,
                  part: "Coluceo",
                });
            });
        }
        return true;
      },
      ["dmg", "cd", "area"],
    ),
);
const WM = scaleByLevel(90 * 1.15 * 1.15, 0.35);
const KM = scaleByLevel(90, 0.25);
const qp = 80;
const qT = 0.35;
const Uu = 0.1;
function LT(t, e, a, o, s, n) {
  const r = t.runItems.deityLevel("holy_light");
  if (!r) return;
  const i = s * Gk(r),
    l = Math.max(60, o);
  t.schedule(Uu, () => NW(t, e, a, l, dy * 1e3));
  for (let d = 1; d * cy <= dy; d++)
    t.schedule(Uu + d * cy, () => {
      GW(t, e, a, l);
      for (const c of t.enemiesInRadius(e, a, l))
        t.damageEnemy(c, i, { src: n, part: "Judex", fromX: e, fromY: a });
    });
}
defineWeaponSkill(
  "holy_light",
  "Holy Light",
  "al_holylight",
  (t) =>
    t === 1
      ? "Columna de luz sagrada sobre los jefes a la vista y, si no hay, sobre el grupo de enemigos más grande: golpe muy potente que también alcanza a los de alrededor (eficaz contra no-muertos y sombra)."
      : t % 3 === 0
        ? "+1 objetivo."
        : "+35% daño.",
  (t) => {
    const projectileSkill = new ProjectileSkill(t, {
      cd: constant(2.5),
      dmg: WM,
      count: um(1, 3),
      target: "cluster",
      bossFirst: true,
      clusterR: (a, o) => qp * a.stats.areaMult * (1 + o.mod(a).area),
      range: 480,
      splash: constant(qp),
      splashPct: qT,
      delay: Uu,
      hit: () => ({ hitFx: (a, o) => hitSpark(a, o) }),
      fx: (game, o, s, n) => {
        const r = qp;
        game.addFx(Ns(game, o, s, { r: r * 0.8, h: 380, color: 16767351, ms: 600, sparks: 34 }));
        game.schedule(Uu, () => game.addFx(on(game, o, s, r * 1.3, 16774344, 16760906, 380)));
        LT(game, o, s, n, WM(projectileSkill.level) * (1 + projectileSkill.mod(game).dmg), t);
        return null;
      },
    });
    return projectileSkill;
  },
);
const Ld = { secs: 6, max: 4, dmg: 1.5 };
class S9 extends M1 {
  constructor() {
    super(...arguments);
    __publicField(this, "sentinels", []);
    __publicField(this, "sentinelOnly", false);
  }
  bonusOrbDmg() {
    return Ld.dmg;
  }
  alwaysOn() {
    return this.sentinelOnly;
  }
  ringLeader(a) {
    if (!this.sentinelOnly) return null;
    for (const weapon of a.weapons) if (weapon.id === "ruwach" && weapon !== this) return weapon;
    return null;
  }
  baseOrbs(a) {
    return this.sentinelOnly ? 0 : super.baseOrbs(a);
  }
  hasSentinels(a) {
    return this.bonusOrbs(a) > 0;
  }
  power(a) {
    return Math.max(a.stats.powerMelee, a.stats.powerMagic);
  }
  addSentinel(a) {
    const o = a.time + Ld.secs;
    if (this.sentinels.length < Ld.max) {
      this.sentinels.push(o);
      return;
    }
    let s = 0;
    for (let n = 1; n < this.sentinels.length; n++) {
      if (this.sentinels[n] < this.sentinels[s]) {
        s = n;
      }
    }
    this.sentinels[s] = o;
  }
  bonusOrbs(a) {
    let o = 0;
    for (let s = 0; s < this.sentinels.length; s++) {
      if (this.sentinels[s] > a.time) {
        this.sentinels[o++] = this.sentinels[s];
      }
    }
    this.sentinels.length = o;
    return o;
  }
}
const $M = 1.25;
const YM = 10;
defineWeaponSkill(
  "ruwach",
  "Ruwach",
  "al_ruwach",
  (t) =>
    t === 1
      ? `Orbes de luz que giran a tu alrededor durante ${YM} s como un escudo: dañan y apartan a los enemigos que tocan, y siguen girando (eficaz contra no-muertos y sombra). Escala con tu ATK o tu MATK, el mayor.`
      : "+1 orbe y +35% daño.",
  (t) => {
    let e = 0,
      a = 0;
    return new S9(t, {
      uptime: YM,
      cdFromCast: true,
      noDurationCards: true,
      countCards: 4,
      touchGrow: true,
      touch: 22 * $M,
      count: (o) => 1 + Math.ceil(o / 2),
      radius: 100,
      speed: 4,
      dmg: A9,
      hitCd: 0.5,
      sound: "ef_ruwach",
      view: () => new Container(),
      onOrb: (o, s, n) => LW(o, s, n, $M),
      hit: () => ({}),
      onTouch: (o, s) => {
        if (!o.runItems.deityLevel("ruwach") || s.dead) return;
        o.applyStatus(s, { blind: Ok });
        if (o.time >= a) {
          a = o.time + 1;
          e = Uk;
          if (e > 0) {
            B1(o, o.player.x, o.player.y);
          }
        }
        const n = Math.min(e, Vk);
        if (!(n <= 0)) {
          e -= n;
          o.trickleHeal(n * o.stats.maxHp);
        }
      },
    });
  },
  6,
);
defineWeaponSkill(
  "decrease_agi",
  "Decrease AGI",
  "al_decagi",
  () =>
    `Onda que ralentiza a los enemigos de alrededor y les hace un poco de daño sagrado. Holy Light y Ruwach hacen +${_T * 100}% de daño a los ralentizados.`,
  (t) => {
    let e = 0;
    return new PulseSkill(t, {
      halo: 11061503,
      cd: constant(5),
      dmg: scaleByLevel(12.6, 0.15),
      radius: scaleByLevel(170, 0.08),
      sound: "ef_decagility",
      fx: () => null,
      hit: (a, o) => ({
        slow: o.eff("slow"),
        hitFx: (s, n) => (e ? kf(s, n) : p8(s, n, false)),
        ...(e ? { weaken: df(e), weakenTime: o.eff("slow"), mark: df(e), markTime: o.eff("slow") } : {}),
      }),
      cast: (a, o) => {
        e = a.runItems.deityLevel("decrease_agi");
        DW(a, a.player.x, a.player.y, o);
      },
    });
  },
  6,
);
function w9(t, e) {
  const player = t.player;
  return t.enemiesInRadius(player.x, player.y, e + 30).length ? { x: player.x, y: player.y } : null;
}
const Lp = 2;
function M9(game, e, a, o) {
  const weapon = game.weapons.find((weapon2) => weapon2.id === "holy_light"),
    n = weapon == null ? undefined : weapon.mod(game),
    r = Lp,
    i = (m) => (m.def.boss ? 2e9 : m.elite ? 1e9 : 0) + m.hp,
    l = game
      .enemiesInRadius(e, a, o)
      .filter((m) => !m.dead)
      .sort((m, h) => i(h) - i(m))
      .slice(0, r);
  if (!l.length) return;
  const d = weapon && n ? KM(weapon.level) * (1 + n.dmg) : KM(1) * game.stats.powerMagic,
    c = weapon && n ? qp * game.stats.areaMult * (1 + n.area) : 50 * game.stats.areaMult,
    u = mergeSkillCfg({ hitFx: (m, h) => hitSpark(m, h) }, (n == null ? undefined : n.hit) ?? {});
  for (const m of l) {
    const h = m.x,
      p = m.y;
    game.addFx(Ns(game, h, p, { r: 32, h: 340, color: 16767351, ms: 520 }));
    game.schedule(Uu, () => {
      for (const f of game.enemiesInRadius(h, p, c))
        game.damageEnemy(f, f === m ? d : d * qT, {
          ...u,
          src: "signum_crucis",
          part: "Juicio divino",
          fromX: h,
          fromY: p,
        });
    });
    if (weapon) {
      LT(game, h, p, c, d, "signum_crucis");
    }
  }
}
const Xl = { r: 170, secs: 6, mark: 2 };
defineWeaponSkill(
  "signum_crucis",
  "Signum Crucis",
  "al_crucis",
  (t) =>
    t === 1
      ? `Consagras el suelo a tu alrededor con un círculo sagrado durante ${Xl.secs} s: cada segundo daña a los enemigos que están dentro y los marca. Los marcados reciben más daño de todas tus skills sagradas (eficaz contra no-muertos y sombra).`
      : "+15% daño y más duración.",
  (t) => {
    let e = null;
    const a = new jf(t, {
      cd: constant(15),
      dmg: scaleByLevel(10, 0.15),
      cells: constant(1),
      duration: scaleByLevel(Xl.secs, 0.06),
      tick: 1,
      cellRadius: Xl.r,
      single: true,
      sound: "ef_signum",
      at: (o) => w9((e = o), Xl.r * o.stats.areaMult * (1 + a.mod(o).area)),
      hit: (o, s) => ({
        hitFx: (n, r) => (e && RW(e, n, r), null),
        afterHit: (n, r, i) => {
          const l = n.runItems.deityLevel("signum_crucis");
          yT(n, r, s.eff("holy") + (l ? Wk : 0), Xl.mark, l ? i * Kk(l) : 0);
        },
      }),
      fx: (o, s, n, r) => zW(o, s, n, Xl.r * o.stats.areaMult * (1 + a.mod(o).area), r),
      onTick: (game, s, n, r) => {
        game.addFx(on(game, s, n, r, 16773296, 16760906, 420));
        if (extStat(game, "divineJudgement") && (skillState().judgeTick = !skillState().judgeTick)) {
          M9(game, s, n, r);
        }
      },
    });
    return a;
  },
);
hooks.start.push(() => {
  var t;
  if ((t = skillState().spareAqua) != null) {
    t.w.destroy();
  }
  skillState().spareAqua = null;
});
hooks.tick.push((t, e) => {
  const spareAqua = skillState().spareAqua;
  if ((spareAqua == null ? undefined : spareAqua.g) === t) {
    spareAqua.w.tickZones(e, t);
  }
});
function C9(t, e, a) {
  var s;
  let weapon = t.weapons.find((weapon2) => weapon2.id === "aqua_benedicta");
  if (!weapon) {
    if (((s = skillState().spareAqua) == null ? undefined : s.g) !== t) {
      skillState().spareAqua = { g: t, w: SKILLS.aqua_benedicta.create() };
    }
    weapon = skillState().spareAqua.w;
  }
  weapon.place(t, e, a);
}
const br = { r: 110, tick: 1, secs: 6 };
defineWeaponSkill(
  "aqua_benedicta",
  "Aqua Benedicta",
  "al_holywater",
  (t) =>
    t === 1
      ? `Derramas agua bendita sobre el grupo de enemigos más cercano: el charco dura ${br.secs} s, cada segundo daña a los enemigos que lo pisan y te cura mientras estés dentro.`
      : "+15% daño y más duración.",
  (t) => {
    let e = null;
    const a = new jf(t, {
      cd: constant(14),
      dmg: scaleByLevel(8.1, 0.15),
      cells: constant(1),
      duration: scaleByLevel(br.secs, 0.06),
      tick: br.tick,
      cellRadius: br.r,
      single: true,
      sound: "water_spray",
      on: (o) => {
        e = o;
        const s = y9(o, br.r * o.stats.areaMult * (1 + a.mod(o).area));
        return s ? o.leadPoint(s, a.finalCastTime(o)) : null;
      },
      hit: () => ({ hitFx: (o, s) => (e && qW(e, o, s), null) }),
      fx: (o, s, n, r) => jW((e = o), s, n, br.r * o.stats.areaMult * (1 + a.mod(o).area), r),
      onTick: (o, s, n, r) => {
        const i = skillState(),
          player = o.player,
          d = a.eff("heal") * br.tick * (1 + o.stats.matk / 150) * (1 + extStat(o, "aquaHeal"));
        if (
          !(o.time - i.aquaHealAt < br.tick - 1e-6 && o.time >= i.aquaHealAt) &&
          vecLength(player.x - s, player.y - n) <= r
        ) {
          i.aquaHealAt = o.time;
          o.healPlayer(d);
        }
        o.shareParty({
          src: "aqua_benedicta",
          heal: d,
          area: [Math.round(s), Math.round(n), Math.round(r)],
        });
      },
      onEnd: (o, s, n, r, i) => {
        const l = o.runItems.deityLevel("aqua_benedicta");
        if (!l) return;
        const d = a.mod(o),
          c = br.r * o.stats.areaMult * (1 + d.area),
          u = Xk * (1 + d.duration),
          m = Jk + Math.max(0, Math.round(d.targets)),
          h = WW(o, s, n, c, u * 1e3);
        for (let p = 1; p <= u; p++)
          o.schedule(p, () => {
            const player = o.player,
              v = a.eff("heal") * A7 * (1 + o.stats.matk / 150);
            if (vecLength(player.x - s, player.y - n) <= c * 1.3) {
              o.trickleHeal(v);
              B1(o, player.x, player.y);
            }
            o.shareParty({
              src: "aqua_benedicta",
              heal: v,
              area: [Math.round(s), Math.round(n), Math.round(c * 1.3)],
            });
            const g = o
              .enemiesInRadius(s, n, c * 1.6)
              .filter((b) => !b.dead)
              .sort((b, x) => vecLength(b.x - s, b.y - n) - vecLength(x.x - s, x.y - n))
              .slice(0, m);
            for (const b of g) {
              KW(o, h.top(), b.x, b.y);
              o.schedule(0.16, () =>
                o.damageEnemy(b, r * Qk(l), {
                  ...i,
                  src: t,
                  part: "Epiclesis",
                  fromX: s,
                  fromY: n,
                  hitFx: undefined,
                }),
              );
            }
          });
      },
    });
    return a;
  },
);
const fd = 12;
function DT(t, e) {
  audio.play("ef_blessing", 0.5);
  bT(t, t.player.x, t.player.y);
  t.addBuff("blessing", e.eff("dmg"), fd * e.dur(t), e.id);
  t.addBuff("castHaste", e.eff("cast"), fd * e.dur(t), e.id);
  if (extStat(t, "blessHaste")) {
    t.addBuff("haste", extStat(t, "blessHaste"), fd * e.dur(t), e.id);
  }
  const a = t.runItems.deityLevel("blessing");
  if (a) {
    t.addBuff("regen", sM(a) * (1 + t.stats.matk / 150), fd * e.dur(t), e.id);
  }
  const o = fd * e.dur(t),
    s = [
      ["blessing", e.eff("dmg"), o],
      ["castHaste", e.eff("cast"), o],
    ];
  if (extStat(t, "blessHaste")) {
    s.push(["haste", extStat(t, "blessHaste"), o]);
  }
  if (a) {
    s.push(["regen", sM(a) * (1 + t.stats.matk / 150), o]);
  }
  t.shareParty({ src: "blessing", buffs: s });
}
c1.blessing = (t, e, a) => {
  audio.play("ef_blessing", 0.35);
  bT(t, e, a);
};
c1.aqua_benedicta = (t, e, a) => B1(t, e, a);
c1.heal = (t, e, a) => {
  audio.play("heal", 0.35);
  mm(t, e, a, () => t.player);
};
defineWeaponSkill(
  "blessing",
  "Blessing",
  "al_blessing",
  () => `Te bendices durante ${fd} s: más daño y castes más rápido.`,
  (t) => new TriggeredSkill(t, constant(20), (e, a, o) => (e.player.cast(), DT(e, o), true)),
  6,
);
hooks.hit.push((t, e, a, o) => {
  var s;
  if (!(o.src !== t.basicAttack || o.part || nextRandom() >= extStat(t, "blessProc"))) {
    DT(
      t,
      t.weapons.find((weapon) => weapon.id === "blessing") ??
        (s = skillState()).blessingBase ??
        (s.blessingBase = SKILLS.blessing.create()),
    );
  }
});
defineWeaponSkill(
  "holy_smite",
  "Golpe sagrado",
  "pr_macemastery",
  () =>
    `Mazazo bendito al enemigo más cercano: un golpe físico brutal que lo aturde un instante. Bendice tu arma por cada enemigo que golpea: tus siguientes ataques básicos hacen +${xT * 100}% de daño y sueltan una onda sagrada que alcanza a los de alrededor. Requiere maza, nudillos o libro.`,
  (t) => {
    const projectileSkill = new ProjectileSkill(t, {
      cd: constant(5),
      dmg: scaleByLevel(390.99999999999994, 0.3),
      count: constant(1),
      target: "nearest",
      range: 110,
      melee: true,
      moreTargets: true,
      hit: () => ({ knock: 150, stun: 0.4, ...Gs }),
      fx: (a, o, s) => {
        audio.play("ef_hit2", 0.6, 8);
        IW(a, o, s);
        const n =
            Math.round(projectileSkill.eff("fervor") + extStat(a, "fervorCharges")) +
            (a.runItems.deityLevel(t) ? Zk : 0),
          r = skillState().smiteAt === a.time;
        skillState().smiteAt = a.time;
        a.addChargeBuff("fervor", (r ? a.buffValue("fervor") : 0) + n, t);
        E9(a);
        return null;
      },
    });
    return projectileSkill;
  },
);
SKILLS.holy_smite.weapons = ["클럽", "너클", "책"];
const A9 = scaleByLevel(22, 0.35);
function E9(t) {
  if (!extStat(t, "sentinel")) return;
  let sentinelRing = skillState().sentinelRing;
  if (!sentinelRing) {
    sentinelRing = skillState().sentinelRing = SKILLS.ruwach.create();
    sentinelRing.sentinelOnly = true;
  }
  sentinelRing.addSentinel(t);
}
hooks.tick.push((t, e) => {
  const sentinelRing = skillState().sentinelRing;
  if (sentinelRing != null && sentinelRing.hasSentinels(t)) {
    sentinelRing.update(e, t);
  }
});
hooks.start.push(() => {
  var t;
  if ((t = skillState().sentinelRing) != null) {
    t.destroy();
  }
  skillState().sentinelRing = null;
});
definePassive(
  "increase_agi",
  "Increase AGI",
  "al_incagi",
  5,
  () => "+8% velocidad y +4 de Celeridad.",
  (t, e) => {
    t.speedMult += 0.08 * e;
    t.haste += 0.04 * e;
  },
);
definePassive(
  "angelus",
  "Angelus",
  "al_angelus",
  5,
  () => "+2 de armadura.",
  (t, e) => (t.armor += 2 * e),
);
definePassive(
  "divine_protection",
  "Divine Protection",
  "al_dp",
  5,
  () => "-5% de daño recibido y +20 de HP máximo.",
  (t, e) => {
    t.damageReduction += 0.05 * e;
    t.maxHp += 20 * e;
  },
);
definePassive(
  "demon_bane",
  "Demon Bane",
  "al_demonbane",
  5,
  () => "+12% de daño a jefes y no-muertos.",
  (t, e) => (t.bossUndeadMult += 0.12 * e),
);
defineWeaponSkill(
  "envenom",
  "Envenom",
  "tf_poison",
  (t) =>
    t === 1
      ? "Puñalada rápida que envenena (daño continuo). Con arco, dispara una flecha de veneno."
      : "+20% daño y veneno.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(0.5),
      dmg: scaleByLevel(92 / Uf, 0.2),
      range: constant(85),
      hit: (e, a) => ({
        poison: 37.95 * a.eff("poison"),
        hitFx: (o, s) => burstParticles(o, s, fxTexture("tex_pok1"), 10, 16757759, 1e3, 128, 0.5),
      }),
      sound: "ef_poisonattack",
      bow: { model: (e) => new vT(e, 1, true) },
    }),
);
function P9(game, e, a, o) {
  game.addFx(Zu(game, e, a, o, ry * 1e3, [14270606, 12884570, 15259824], 0.35));
  for (let s = 1; s * 0.4 <= ry; s++)
    game.schedule(s * 0.4, () => {
      for (const n of game.enemiesInRadius(e, a, o)) game.applyStatus(n, { blind: g7, slow: yk });
    });
}
const k9 = 100;
defineWeaponSkill(
  "sand_attack",
  "Sand Attack",
  "tf_sprinklesand",
  (t) =>
    `Lanzas un puñado de arena en abanico: daña a todos los enemigos que tienes delante y los ciega ${String(Math.round((2 + 0.3 * t) * 10) / 10).replace(".", ",")} s (deambulan sin atacar).`,
  (t) =>
    new StrikeSkill(t, {
      cd: constant(2.4),
      dmg: scaleByLevel(22, 0.2),
      range: scaleByLevel(180, 0.06),
      sound: "nj_throw",
      hit: (e, a) => ({ blind: a.eff("blind"), knock: 30, sound: "ef_hit2" }),
      cone: {
        pct: 1,
        angle: k9,
        fx: (e, a, o, s, n, r) => (
          e.runItems.deityLevel("sand_attack") &&
            P9(e, a + detCos(s) * n * 0.6, o + detSin(s) * n * 0.6, n * 0.5),
          s6(e, a, o, s, n, r)
        ),
      },
    }),
);
defineWeaponSkill(
  "throw_stone",
  "Throw Stone",
  "tf_throwstone",
  (t) =>
    t === 1
      ? "Tira una piedra al enemigo más cercano: un buen golpe que lo aturde."
      : "+25% daño y aturdimiento más largo.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(2.5),
      dmg: scaleByLevel(32.4 * 1.05, 0.25),
      count: constant(1),
      speed: 560,
      aim: "spread",
      radius: 11,
      life: 1.1,
      spin: 10,
      view: () => Ur("tex_stone", 0.8),
      sound: "nj_throw",
      openFan: true,
      countCards: 3,
      targetCards: 1,
      aspects: ["dmg", "cd", "count", "targets"],
      hit: (e, a) => ({
        stun: a.eff("stun"),
        stunChance: 1,
        ...Nr,
        afterHit: (o, s, n) => {
          z9(o, s, n);
          if (o.runItems.deityLevel("throw_stone")) {
            FT(o, s, n, Fk, new Set([s]));
          }
        },
      }),
    }),
);
const T9 = 80;
function z9(game, e, a) {
  const o = extStat(game, "stoneShatter");
  if (o <= 0) return;
  const s = T9 * game.stats.areaMult;
  groundRing(game, e, s, 14207144, 320);
  game.addFx(burstParticles(e.x, e.y, fxTexture("tex_pok3"), 10, 13351064, 500, s, 0.2));
  for (const n of game.enemiesInRadius(e.x, e.y, s)) {
    if (n !== e && !n.dead) {
      game.damageEnemy(n, a * o, {
        src: "throw_stone",
        part: "Esquirlas",
        knock: 70,
        fromX: e.x,
        fromY: e.y,
        ...Nr,
        final: true,
      });
    }
  }
}
function FT(game, e, a, o, s) {
  if (o <= 0) return;
  const n = game
    .enemiesInRadius(e.x, e.y, M7)
    .filter((l) => !s.has(l) && !l.dead)
    .sort((l, d) => vecLength(l.x - e.x, l.y - e.y) - vecLength(d.x - e.x, d.y - e.y))[0];
  if (!n) return;
  s.add(n);
  const [r, i] = [e.x, e.y];
  game.addFx(rk(Ur("tex_stone", 0.8), r, i, n.x, n.y, 260));
  game.schedule(0.26, () => {
    if (n.dead) return;
    const l = a * Bk;
    game.damageEnemy(n, l, {
      src: "throw_stone",
      part: "Rebote",
      stun: 1,
      stunChance: 1,
      knock: 60,
      fromX: r,
      fromY: i,
      ...Nr,
      final: true,
    });
    FT(game, n, l, o - 1, s);
  });
}

export { Ld, Lp as Lp_2, skillState };
