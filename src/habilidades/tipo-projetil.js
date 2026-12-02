import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { audio } from "../motor/recursos.js";
import { PX_PER_METER } from "../motor/camera.js";
import { Ju_2 as Ju, Pr } from "../efeitos/circulos-magicos.js";
import { detAtan2, detCos, detPow, detSin, nextRandom, random } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { IU_2 as IU } from "../itens/qualidades.js";
import {
  $U_2 as $U,
  Bf_2 as Bf,
  Hr,
  Iu,
  KU_2 as KU,
  Lw,
  On,
  QP,
  Qb_2 as Qb,
  Skill,
  YU,
  ZP,
  Zb,
  Zo_2 as Zo,
  cc_2 as cc,
  ek,
  mergeSkillCfg,
  xn_2 as xn,
} from "./base.js";

function sk(t, e, a, o, s, n) {
  return t.enemiesInRadius(e, a, s).filter((r) => {
    if (r.dead) return false;
    let i = detAtan2(r.y - a, r.x - e) - o;
    i = detAtan2(detSin(i), detCos(i));
    return Math.abs(i) <= n + Math.min(0.6, ek / Math.max(1, vecLength(r.x - e, r.y - a)));
  });
}
const l8 = 120;
class d8 extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    this.cfg = o;
  }
  aspects() {
    return ["dmg", "cd", "area", "count"];
  }
  countUnit() {
    return "andanada";
  }
  pulseRoom() {
    const cfg = this.cfg;
    return cfg.maxVolleys !== undefined
      ? Math.max(0, cfg.maxVolleys - Math.round(cfg.volleys(this.level)))
      : 1 / 0;
  }
  targetInfo() {
    return "area";
  }
  cooldown() {
    return this.cfg.cd(this.level);
  }
  reach(a) {
    const o = a.stats.areaMult * (1 + this.mod(a).area);
    return this.cfg.range(this.level) * (this.cfg.areaExp === undefined ? o : detPow(o, this.cfg.areaExp));
  }
  half(a) {
    const o = 1 + (a.stats.areaMult * (1 + this.mod(a).area) - 1) * 0.5;
    return (Math.min(l8, this.cfg.angle * o) / 2) * (Math.PI / 180);
  }
  inCone(a, o, s, n, r) {
    return sk(a, o, s, n, r, this.half(a));
  }
  bestAngle(a) {
    const player = a.player,
      s = this.reach(a),
      n = a.enemiesInRadius(player.x, player.y, s).filter((c) => !c.dead);
    if (!n.length) return null;
    const r = n.length > 16 ? IU(n, 16) : n,
      i = (c) => (c.def.boss ? 6 : c.elite ? 3 : 1);
    let l = null,
      d = -1;
    for (const c of r) {
      const u = detAtan2(c.y - player.y, c.x - player.x),
        m = this.inCone(a, player.x, player.y, u, s),
        h = m.reduce((p, f) => p + i(f), 0);
      if (h > d) {
        d = h;
        l = { ang: u, ts: m };
      }
    }
    return l;
  }
  aim(a) {
    const o = this.bestAngle(a);
    return o ? xn(o.ts) : null;
  }
  fire(game, o) {
    var g;
    const cfg = this.cfg,
      level = this.level,
      r = this.mod(game),
      player = game.player;
    let l;
    const d = o ? Pr(o).filter((b) => !b.dead) : [];
    if (d.length) l = detAtan2(d[0].y - player.y, d[0].x - player.x);
    else {
      const b = this.bestAngle(game);
      if (!b) return false;
      l = b.ang;
    }
    const c = this.reach(game),
      u = this.inCone(game, player.x, player.y, l, c);
    this.shot = xn(u) ?? undefined;
    Zo(game, player.x + detCos(l), player.y + detSin(l));
    cc(game, this);
    if (!o && u.length) {
      Ju(game, u);
    }
    const m = cfg.dmg(level) * (1 + r.dmg),
      h = {
        ...mergeSkillCfg(((g = cfg.hit) == null ? undefined : g.call(cfg, level, this)) ?? {}, r.hit),
        power: this.power(game),
        poisonX: this.poisonX(game),
      },
      p = Math.max(1, Math.round(cfg.volleys(level)) + r.count),
      f = player.x,
      v = player.y;
    for (let b = 0; b < p; b++)
      game.schedule(b * cfg.gap, () => {
        var M;
        if (cfg.sound) {
          audio.play(cfg.sound, 0.4, 3);
        }
        const x = cfg.fx(game, f, v, l, c, this.half(game), b);
        if (x) {
          game.addFx(x);
        }
        const y = cfg.volleyDecay !== undefined ? m * detPow(cfg.volleyDecay, b) : m;
        for (const w of this.inCone(game, f, v, l, c)) game.damageEnemy(w, y, { fromX: f, fromY: v, ...h });
        if ((M = cfg.onVolley) != null) {
          M.call(cfg, game, f, v, l, c, this.half(game), y, h);
        }
      });
    return true;
  }
}
class c8 extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    this.cfg = o;
  }
  aspects() {
    return this.cfg.fixedCount ? ["dmg", "cd", "targets"] : ["dmg", "cd", "count", "targets"];
  }
  countUnit() {
    return this.cfg.fixedCount ? "objetivo" : "flecha";
  }
  targetInfo() {
    return { n: 1, grows: this.cardsGive("targets") };
  }
  cooldown() {
    return this.cfg.cd(this.level);
  }
  count(a) {
    const o = Math.max(1, Math.round(this.cfg.count(this.level)));
    return this.cfg.fixedCount ? o : o + a.stats.extraProjectiles + this.mod(a).count;
  }
  targets(a) {
    return 1 + this.up.targets + this.mod(a).targets;
  }
  aim(a) {
    return xn(Hr(a, this, this.targets(a), this.cfg.range));
  }
  sharpShot(game, o, s, n, r, i, l) {
    const d = detAtan2(s.y - o.y, s.x - o.x),
      c = vecLength(s.x - o.x, s.y - o.y) + i.beyond,
      u = detCos(d),
      m = detSin(d),
      h = i.fx(game, o, { x: o.x + u * c, y: o.y + m * c }, (c / i.speed) * 1e3);
    if (h) {
      game.addFx(h);
    }
    for (const p of game.enemiesInRadius(o.x + (u * c) / 2, o.y + (m * c) / 2, c / 2 + i.width)) {
      const f = (p.x - o.x) * u + (p.y - o.y) * m,
        v = Math.abs(-(p.x - o.x) * m + (p.y - o.y) * u);
      if (f < 0 || f > c || v > i.width) continue;
      const g = !!p.def.boss;
      game.schedule(f / i.speed, () => {
        if (!p.dead) {
          game.damageEnemy(p, n * i.mult, {
            ...r,
            critBonus: (r.critBonus ?? 0) + (g ? 0 : i.crit),
            part: "Sharp Shooting",
            knock: 60,
            fromX: o.x,
            fromY: o.y,
            combo: p === s ? l : undefined,
          });
        }
      });
    }
  }
  fire(game, o) {
    var f, v;
    const cfg = this.cfg,
      level = this.level,
      r = this.mod(game),
      i = this.targets(game),
      l = Bf(Hr(game, this, i, cfg.range), o, i);
    if (!l.length) return false;
    this.shot = xn(l) ?? undefined;
    Zo(game, l[0].x, l[0].y);
    cc(game, this);
    if (!o) {
      Ju(game, l);
    }
    const d = this.count(game),
      c = cfg.dmg(level) * (1 + r.dmg),
      u = {
        ...mergeSkillCfg(((f = cfg.hit) == null ? undefined : f.call(cfg, level, this)) ?? {}, r.hit),
        power: this.power(game),
        poisonX: this.poisonX(game),
      },
      m = cfg.flight / (game.stats.projSpeedMult * (1 + r.speed)),
      h = ((v = cfg.sharp) == null ? undefined : v.call(cfg, game)) ?? null,
      p = cfg.combo ? l.map(() => ({ total: 0, last: 0, crit: false })) : null;
    for (let g = 0; g < d; g++)
      game.schedule(g * cfg.gap, () => {
        if (cfg.sound) {
          audio.play(cfg.sound, 0.3, 4);
        }
        const player = game.player;
        if (h && g === d - 1) {
          l.forEach((x, y) =>
            this.sharpShot(game, { x: player.x, y: player.y }, x, c, u, h, p == null ? undefined : p[y]),
          );
          return;
        }
        l.forEach((x, y) => {
          const M = x.dead && !p ? game.nearestEnemies(1, cfg.range).find((A) => !A.dead) : x;
          if (!M) return;
          const w = { x: M.x, y: M.y },
            C = (g + y) % 2 === 0 ? 1 : -1,
            E = cfg.fx(game, { x: player.x, y: player.y }, w, C, m * 1e3, g);
          if (E) {
            game.addFx(E);
          }
          game.schedule(m, () => {
            if (M.dead && p) return game.comboEcho(M, p[y], { sound: cfg.hitSound, ...u });
            if (!(M.dead || vecLength(M.x - w.x, M.y - w.y) > 60)) {
              game.damageEnemy(M, c, {
                fromX: player.x,
                fromY: player.y,
                sound: cfg.hitSound,
                ...u,
                combo: p == null ? undefined : p[y],
              });
            }
          });
        });
      });
    return true;
  }
}
class u8 extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    this.cfg = o;
    this.noRepeat = true;
  }
  aspects() {
    return ["dmg", "cd"];
  }
  targetInfo() {
    return "pierce";
  }
  cooldown() {
    return this.cfg.cd(this.level);
  }
  aim(a) {
    return xn(a.nearestEnemies(1, this.cfg.range));
  }
  fire(game, o) {
    var g;
    const cfg = this.cfg,
      player = game.player,
      i = (o ? Pr(o).filter((b) => !b.dead) : [])[0] ?? game.nearestEnemies(1, cfg.range)[0];
    if (!i) return false;
    this.shot = xn([i]) ?? undefined;
    const l = this.mod(game),
      d = cfg.dmg(this.level) * (1 + l.dmg),
      c = {
        ...mergeSkillCfg(((g = cfg.hit) == null ? undefined : g.call(cfg, this.level, this)) ?? {}, l.hit),
        power: this.power(game),
        poisonX: this.poisonX(game),
      },
      u = vecLength(player.x - i.x, player.y - i.y) || 1,
      m = { x: player.x, y: player.y };
    let [h, p] = [player.x + ((player.x - i.x) / u) * cfg.dash, player.y + ((player.y - i.y) / u) * cfg.dash];
    if (game.walk) {
      [h, p] = game.walk.nearestWalkable(h, p);
    }
    const f = { x: h, y: p };
    if (cfg.sound) {
      audio.play(cfg.sound, 0.45, 2);
    }
    cfg.dashFx(game, m, f);
    Zo(game, i.x, i.y);
    game.addBuff("immune", 1, Math.max(cfg.dashTime + 0.1, cfg.immune ?? 0), this.id);
    const v = 6;
    for (let b = 1; b <= v; b++)
      game.schedule((cfg.dashTime * b) / v, () => {
        const x = 1 - (1 - b / v) * (1 - b / v);
        player.x = m.x + (f.x - m.x) * x;
        player.y = m.y + (f.y - m.y) * x;
      });
    game.schedule(cfg.dashTime, () => {
      var A;
      cc(game, this);
      if ((A = cfg.onLand) != null) {
        A.call(cfg, game, f.x, f.y);
      }
      const b = i.dead ? m.x : i.x,
        x = i.dead ? m.y : i.y,
        y = detAtan2(x - f.y, b - f.x);
      Zo(game, b, x);
      const M = detCos(y),
        w = detSin(y),
        C = { x: f.x + M * cfg.shot, y: f.y + w * cfg.shot },
        E = cfg.shotFx(game, f, C, (cfg.shot / cfg.speed) * 1e3);
      if (E) {
        game.addFx(E);
      }
      for (const S of game.enemiesInRadius(
        f.x + (M * cfg.shot) / 2,
        f.y + (w * cfg.shot) / 2,
        cfg.shot / 2 + cfg.width,
      )) {
        const k = (S.x - f.x) * M + (S.y - f.y) * w,
          q = Math.abs(-(S.x - f.x) * w + (S.y - f.y) * M);
        if (!(k < 0 || k > cfg.shot || q > cfg.width)) {
          game.schedule(k / cfg.speed, () => {
            if (!S.dead) {
              game.damageEnemy(S, d, { knock: 80, fromX: f.x, fromY: f.y, ...c });
            }
          });
        }
      }
    });
    return true;
  }
}
class ProjectileSkill extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    __publicField(this, "hold", 0);
    this.cfg = o;
    this.countStep = o.targetStep ?? 1;
  }
  targetCount(a) {
    var l;
    const cfg = this.cfg,
      s = this.mod(a),
      targetStep = cfg.targetStep ?? 1,
      r = Math.round(cfg.count(1)),
      count = a.sharedUpgrades(this).up.count;
    return (
      r +
      (Math.round(cfg.count(this.level)) - r + s.count - count + s.targets) * targetStep +
      count +
      (((l = cfg.bonusTargets) == null ? undefined : l.call(cfg, a, false)) ?? 0)
    );
  }
  aspects() {
    const a = ["cd"];
    if (this.cfg.dmg(1) > 0) {
      a.unshift("dmg");
    }
    if (this.type !== "single" || this.cfg.moreTargets) {
      a.push("count");
    }
    if (this.cfg.splash) {
      a.push("area");
    }
    if (this.cfg.melee) {
      a.push("reach");
    }
    return a;
  }
  targetInfo() {
    return { n: Math.max(1, Math.round(this.cfg.count(1))), grows: this.cardsGive("count") };
  }
  countCardCap() {
    return this.cfg.countCards ?? null;
  }
  countUnit() {
    return "objetivo";
  }
  cooldown() {
    return this.cfg.cd(this.level);
  }
  claimHold() {
    return this.hold;
  }
  pick(a, o) {
    var n;
    const cfg = this.cfg;
    if (this.isBolt) {
      const range = cfg.range ?? 380,
        i = a.randomEnemiesOrVisible(o, range);
      return !a.aimer || !i.some((l) => a.claimed(l)) ? i : a.randomEnemiesOrVisible(o, range * $U);
    }
    if (cfg.target === "nearest") {
      const r = cfg.melee ? Qb(a, cfg.range ?? 120, this.mod(a)) : (cfg.range ?? 160);
      if (!cfg.apart || o <= 1) return Hr(a, this, o, r);
      const i = Hr(a, this, Math.max(20, o * 6), r),
        l = [];
      for (const d of i) {
        if (l.length < o && l.every((c) => vecLength(c.x - d.x, c.y - d.y) >= cfg.apart)) {
          l.push(d);
        }
      }
      for (const d of i) {
        if (l.length < o && !l.includes(d)) {
          l.push(d);
        }
      }
      return l;
    }
    if (cfg.target === "strongest") return a.strongestVisibleEnemies(o);
    if (cfg.target === "cluster") {
      const r = ((n = cfg.clusterR) == null ? undefined : n.call(cfg, a, this)) ?? 90;
      if (!cfg.bossFirst) return a.clusterTargets(o, r);
      const i = a.strongestVisibleEnemies(1 / 0).filter((l) => l.def.boss);
      return [...i, ...a.clusterTargets(o + i.length, r).filter((l) => !l.def.boss)].slice(0, o);
    }
    return a.randomVisibleEnemies(o, true);
  }
  aim(a) {
    return xn(this.pick(a, this.targetCount(a)));
  }
  echoAim(a, o) {
    if (!this.isBolt) return super.echoAim(a, o);
    const s = Pr(o),
      n = this.targetCount(a),
      aimer = a.aimer;
    a.aimer = this;
    let i;
    try {
      i = this.pick(a, n + s.length)
        .filter((l) => !s.includes(l))
        .slice(0, n);
    } finally {
      a.aimer = aimer;
    }
    for (const l of s) {
      if (i.length < n && !l.dead) {
        i.push(l);
      }
    }
    return i.length ? { kind: "enemy", e: i[0], all: i, only: true } : null;
  }
  fire(game, o) {
    var A, S, k, q;
    const cfg = this.cfg,
      level = this.level,
      r = this.mod(game),
      i = this.targetCount(game);
    if ((A = cfg.bonusTargets) != null) {
      A.call(cfg, game, true);
    }
    const l = Bf(this.pick(game, i), o, i);
    if (!l.length) return false;
    this.shot = xn(l) ?? undefined;
    if (!o && !On(this)) {
      Ju(game, l);
    }
    if (cfg.cast !== false) {
      Zo(game, l[0].x, l[0].y);
      cc(game, this);
    }
    if (cfg.sound && !cfg.fxOnHit) {
      audio.play(cfg.sound, 0.4, 3);
    }
    const d = ((S = cfg.boost) == null ? undefined : S.call(cfg, game, this)) ?? null,
      c =
        cfg.dmg(level) *
        (1 + r.dmg) *
        (1 + ((d == null ? undefined : d.dmg) ?? 0)) *
        (game.stats.allColdBolt && QP.has(this.id) ? KU : 1),
      u = ((k = cfg.splash) == null ? undefined : k.call(cfg, level)) ?? 0,
      m = u > 0 ? u * game.stats.areaMult * (1 + r.area) : 0,
      h = d ? { ...r, splash: r.splash + d.splash, splashR: Math.max(r.splashR, d.splashM) } : r,
      p =
        d != null && d.byReach
          ? Math.max(Iu(game, r), d.splashM * PX_PER_METER * game.stats.reachMult * (1 + r.reach))
          : Iu(game, h),
      f = mergeSkillCfg(((q = cfg.hit) == null ? undefined : q.call(cfg, level, this)) ?? {}, r.hit),
      v = cfg.burst ? Math.max(1, Math.round(cfg.burst(game.sharedUpgrades(this).rank, game)) + r.bolts) : 1,
      burstGap = cfg.burstGap ?? 0.1,
      b = cfg.delay && cfg.flight ? cfg.delay / (1 + r.speed) : (cfg.delay ?? 0);
    this.hold = b + (v - 1) * burstGap;
    const x = cfg.melee && r.cone > 0 ? Qb(game, cfg.range ?? 120, r) : 0,
      set = new Set(l),
      isBolt = this.isBolt && m <= 0,
      w = isBolt && !!cfg.delay,
      C = c * 0.9;
    let E = false;
    for (let R = 0; R < l.length * v; R++) {
      const I = R % v;
      let H = l[Math.floor(R / v)];
      const j = () => {
          if (H.dead || (w && H.incoming >= H.hp)) {
            const Pe = isBolt ? game.nearestEnemyTo(H.x, H.y, YU, H, w) : null;
            if (Pe) H = Pe;
            else if (I > 0) return;
          }
          const N = H;
          if ((w && (N.incoming += C), !cfg.fxOnHit)) {
            const Pe = cfg.fx(game, H.x, H.y, m);
            if (Pe) {
              game.addFx(Pe);
            }
          }
          if (cfg.castSounds) {
            audio.play(cfg.castSounds[Math.floor(random() * cfg.castSounds.length)], 0.35, 4);
          }
          const W = H.x,
            ne = H.y,
            pe = () => {
              var Ue;
              if ((w && (N.incoming = Math.max(0, N.incoming - C)), cfg.fxOnHit)) {
                if ((H.dead && isBolt && (H = game.nearestEnemyTo(W, ne, Lw, H) ?? H), H.dead)) return;
                const Z = cfg.fx(game, H.x, H.y, m);
                if (Z) {
                  game.addFx(Z);
                }
                if (cfg.sound && !E) {
                  E = true;
                  audio.play(cfg.sound, 0.4, 3);
                }
              }
              const Pe = { fromX: W, fromY: ne, ...f };
              if (m > 0) {
                const Z = game.enemiesInRadius(W, ne, m),
                  ge = cfg.soloMult && Z.length === 1 ? cfg.soloMult(game) : 1;
                for (const ke of Z) game.damageEnemy(ke, ke === H ? c * ge : c * (cfg.splashPct ?? 0.7), Pe);
              } else {
                if (H.dead && isBolt) {
                  H = game.nearestEnemyTo(W, ne, Lw, H) ?? H;
                }
                if (!H.dead) {
                  game.damageEnemy(H, c, { ...Pe, fromX: game.player.x, fromY: game.player.y });
                }
              }
              if (x > 0 && I === 0) {
                Zb(game, H, x, c * r.cone, f, set);
              }
              ZP(game, H, c * h.splash, p, f);
              if ((Ue = cfg.onStrike) != null) {
                Ue.call(cfg, game, W, ne, m, H, R === 0);
              }
            };
          if (b) {
            game.schedule(b, pe);
          } else {
            pe();
          }
        },
        G = I * burstGap;
      if (G > 0) {
        game.schedule(G, j);
      } else {
        j();
      }
    }
    return true;
  }
}
class Cn extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    this.cfg = o;
  }
  aspects() {
    return ["dmg", "cd", "count", "area"];
  }
  countUnit() {
    return "pulso";
  }
  targetInfo() {
    return "area";
  }
  cooldown() {
    return this.cfg.cd(this.level);
  }
  radii(a) {
    const o = this.mod(a);
    return {
      area: this.cfg.area(this.level) * a.stats.areaMult * (1 + o.area),
      tr: this.cfg.tickRadius * a.stats.areaMult * (1 + o.area * 0.5),
    };
  }
  spot(a) {
    var i, l;
    const { area, tr } = this.radii(a);
    if ((l = (i = this.cfg).selfCast) != null && l.call(i, a)) {
      const player = a.player;
      return a.nearestEnemy(area + tr) ? { x: player.x, y: player.y } : null;
    }
    const n = a.clusterSpot(area + tr * 0.5, true);
    if (!n) return null;
    const r = a.leadPoint(n.e, this.finalCastTime(a) + (this.cfg.delay ?? 0));
    return { x: n.x + r.x - n.e.x, y: n.y + r.y - n.e.y };
  }
  aim(a) {
    const o = this.spot(a);
    if (!o) return null;
    const { area, tr } = this.radii(a);
    return { kind: "ground", x: o.x, y: o.y, r: area + tr };
  }
  fire(game, o) {
    var b;
    const cfg = this.cfg,
      level = this.level,
      r = (o == null ? undefined : o.kind) === "ground" ? o : this.spot(game);
    if (!r) return false;
    this.shot = { kind: "ground", x: r.x, y: r.y, r: 0 };
    const i = r.x,
      l = r.y,
      d = this.mod(game),
      { area, tr } = this.radii(game),
      m = cfg.dmg(level) * (1 + d.dmg),
      h = mergeSkillCfg(((b = cfg.hit) == null ? undefined : b.call(cfg, level, this)) ?? {}, d.hit);
    Zo(game, i, l);
    game.player.cast();
    if (cfg.sound) {
      audio.play(cfg.sound, 0.45, 2);
    }
    const delay = cfg.delay ?? 0;
    if (cfg.fxStart) {
      const x = cfg.fxStart(game, game.player.x, game.player.y, i, l, delay, area);
      if (x) {
        game.addFx(x);
      }
    }
    const f = Math.round(cfg.ticks(level)) + d.count,
      v = cfg.onceHit ? mergeSkillCfg(h, cfg.onceHit) : null,
      set = v ? new Set() : null;
    for (let x = 0; x < f; x++)
      game.schedule(delay + x * cfg.interval, () => {
        let y = i,
          M = l;
        if (cfg.scatter !== false) {
          const C = nextRandom() * Math.PI * 2,
            E = Math.sqrt(nextRandom()) * area;
          y += detCos(C) * E;
          M += detSin(C) * E * 0.7;
        }
        const w = cfg.fxTick(game, y, M, tr);
        if (w) {
          game.addFx(w);
        }
        if (cfg.tickSound) {
          audio.play(cfg.tickSound, 0.3, 3);
        }
        for (const C of game.enemiesInRadius(y, M, tr)) {
          let E = h;
          if (set && !set.has(C)) {
            set.add(C);
            E = v;
          }
          game.damageEnemy(C, m, { fromX: y, fromY: M, ...E });
        }
      });
    if (cfg.onEnd) {
      game.schedule(delay + f * cfg.interval, () => cfg.onEnd(game, i, l, area, m, h, f));
    }
    return true;
  }
}

export { Cn as Cn_2, ProjectileSkill, c8, d8, sk, u8 };
