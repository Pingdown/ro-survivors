import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { audio } from "../motor/recursos.js";
import { detAtan2, detCos, detSin } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { Skill, Zo_2 as Zo, mergeSkillCfg } from "./base.js";

function Fw(t, e) {
  return t <= 1 ? 0 : Math.max(e, ((t - 1) * e) / (Math.PI * 2));
}
class jf extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    __publicField(this, "zones", []);
    this.cfg = o;
  }
  aspects() {
    return this.cfg.single ? ["dmg", "cd", "area", "duration"] : ["dmg", "cd", "count", "area", "duration"];
  }
  countUnit() {
    return "celda";
  }
  countCardCap() {
    return this.cfg.countCards ?? null;
  }
  targetInfo() {
    return "area";
  }
  cooldown() {
    return this.cfg.cd(this.level);
  }
  spot(a) {
    if (this.cfg.at) return this.cfg.at(a, this);
    if (this.cfg.on) return this.cfg.on(a, this);
    const o = a.priorityEnemies(1, 420)[0];
    if (!o) return null;
    const player = a.player,
      n = a.leadPoint(o, this.finalCastTime(a)),
      r = detAtan2(n.y - player.y, n.x - player.x),
      i = vecLength(n.x - player.x, n.y - player.y),
      near = this.cfg.near,
      d =
        near !== undefined
          ? Math.max(near, i - this.cfg.cellRadius * 0.6)
          : Math.min(110, Math.max(40, i * 0.6));
    return { x: player.x + detCos(r) * d, y: player.y + detSin(r) * d };
  }
  aim(a) {
    const o = this.spot(a);
    if (!o) return null;
    if (this.cfg.at)
      return { kind: "self", r: this.cfg.cellRadius * a.stats.areaMult * (1 + this.mod(a).area) };
    const s = Math.round(this.cfg.cells(this.level)) + (this.cfg.single ? 0 : this.mod(a).count);
    return this.cfg.disc
      ? {
          kind: "ground",
          x: o.x,
          y: o.y,
          r:
            (Fw(s, this.cfg.gap ?? 34) + this.cfg.cellRadius) *
            a.stats.areaMult *
            (this.cfg.gapArea ? 1 + this.mod(a).area : 1),
        }
      : {
          kind: "ground",
          x: o.x,
          y: o.y,
          r: ((s * (this.cfg.gap ?? 34)) / 2 + this.cfg.cellRadius) * a.stats.areaMult,
        };
  }
  fire(a, o) {
    const cfg = this.cfg,
      n = this.cfg.at
        ? this.cfg.at(a, this)
        : (o == null ? undefined : o.kind) === "ground"
          ? o
          : this.spot(a);
    if (!n) return false;
    this.shot = { kind: "ground", x: n.x, y: n.y, r: 0 };
    const player = a.player;
    Zo(a, n.x, n.y);
    player.cast();
    if (cfg.sound) {
      audio.play(cfg.sound, 0.45, 2);
    }
    this.place(a, n.x, n.y);
    return true;
  }
  place(game, o, s) {
    var v, g;
    const cfg = this.cfg,
      player = game.player,
      i = detAtan2(s - player.y, o - player.x),
      l = Math.round(cfg.cells(this.level)) + (cfg.single ? 0 : this.mod(game).count),
      d = -detSin(i),
      c = detCos(i),
      u = game.time + cfg.duration(this.level) * (1 + this.mod(game).duration),
      m = 1 + this.mod(game).area,
      h = (cfg.gap ?? 34) * game.stats.areaMult * (cfg.gapArea ? m : 1),
      p = cfg.disc ? Fw(l, h) : 0,
      f = cfg.disc ? 0 : (((v = cfg.spin) == null ? undefined : v.call(cfg, game)) ?? 0);
    for (let b = 0; b < l; b++) {
      let x,
        y,
        M = 0;
      if (cfg.disc) {
        const A = ((b - 1) / Math.max(1, l - 1)) * Math.PI * 2 + i;
        x = b === 0 ? o : o + detCos(A) * p;
        y = b === 0 ? s : s + detSin(A) * p * 0.75;
      } else {
        M = (b - (l - 1) / 2) * h;
        x = o + d * M;
        y = s + c * M * 0.75;
      }
      let w = null;
      if (cfg.view) {
        w = cfg.view();
        w.position.set(x, y);
        w.zIndex = y;
        game.entityLayer.addChild(w);
      }
      const C = { x, y, until: u, tick: 0, view: w, spin: f, cx: o, cy: s, a: i + Math.PI / 2, o: M },
        E =
          (g = cfg.fx) == null
            ? undefined
            : g.call(cfg, game, x, y, (u - game.time) * 1e3, game.stats.areaMult * m);
      if (E && f) {
        E.anchor = C;
      }
      if (E) {
        game.addFx(E);
      }
      this.zones.push(C);
    }
  }
  update(a, o) {
    super.update(a, o);
    this.tickZones(a, o);
  }
  tickZones(a, o) {
    var l, d, c, u, m, h;
    const cfg = this.cfg,
      n = this.mod(o),
      r = cfg.dmg(this.level) * (1 + n.dmg);
    for (const zone of this.zones) {
      if (
        (zone.view && "update" in zone.view && zone.view.update(a * 1e3),
        zone.spin &&
          ((zone.a += zone.spin * a),
          (zone.x = zone.cx + detCos(zone.a) * zone.o),
          (zone.y = zone.cy + detSin(zone.a) * zone.o * 0.75),
          (l = zone.view) == null || l.position.set(zone.x, zone.y)),
        (zone.tick -= a),
        zone.tick <= 0)
      ) {
        zone.tick = cfg.tick;
        const v = cfg.cellRadius * o.stats.areaMult * (1 + n.area);
        for (const g of o.enemiesInRadius(zone.x, zone.y, v)) {
          if (cfg.zoneSlow) {
            g.zoneSlowUntil = Math.max(g.zoneSlowUntil, o.time + cfg.tick + 0.1);
          }
          o.damageEnemy(g, r, {
            fromX: zone.x,
            fromY: zone.y,
            ...mergeSkillCfg(
              ((d = cfg.hit) == null ? undefined : d.call(cfg, this.level, this)) ?? {},
              n.hit,
            ),
          });
        }
        if ((c = cfg.onTick) != null) {
          c.call(cfg, o, zone.x, zone.y, v, this);
        }
      }
      const f = zone.until - o.time;
      if (f < 0.4 && zone.view) {
        zone.view.alpha = Math.max(0, f / 0.4);
      }
    }
    const i = this.zones.filter((zone) => zone.until > o.time);
    for (const zone of this.zones) {
      if (!(zone.until > o.time)) {
        if ((u = zone.view) != null) {
          u.destroy({ children: true });
        }
        if ((h = cfg.onEnd) != null) {
          h.call(
            cfg,
            o,
            zone.x,
            zone.y,
            r,
            mergeSkillCfg(((m = cfg.hit) == null ? undefined : m.call(cfg, this.level, this)) ?? {}, n.hit),
          );
        }
      }
    }
    this.zones = i;
  }
  clearScene(a) {
    super.clearScene(a);
    this.destroy();
  }
  destroy() {
    var a;
    for (const zone of this.zones) {
      if ((a = zone.view) != null) {
        a.destroy({ children: true });
      }
    }
    this.zones = [];
  }
}
class TriggeredSkill extends Skill {
  constructor(a, o, s, n = ["cd", "duration"]) {
    super(a);
    __publicField(this, "cd");
    __publicField(this, "onFire");
    __publicField(this, "caps");
    __publicField(this, "lowHp", 0);
    this.cd = o;
    this.onFire = s;
    this.caps = n;
  }
  aspects() {
    return this.caps;
  }
  countUnit() {
    return "carga";
  }
  dur(a) {
    return 1 + this.mod(a).duration;
  }
  cooldown() {
    return this.cd(this.level);
  }
  fire(a) {
    return this.lowHp > 0 && a.hp > a.stats.maxHp * this.lowHp ? false : this.onFire(a, this.level, this);
  }
  onLowHp(a) {
    return this.lowHp <= 0 ||
      (this.timer > 0 && !this.waiting) ||
      this.isCasting() ||
      !this.onFire(a, this.level, this)
      ? false
      : (this.startCooldown(a), true);
  }
}

export { TriggeredSkill, jf };
