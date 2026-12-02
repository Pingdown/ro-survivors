import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { audio } from "../motor/recursos.js";
import { groundRing, r1 } from "../efeitos/circulos-magicos.js";
import { detPow } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { Skill, mergeSkillCfg } from "./base.js";

class PulseSkill extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    this.cfg = o;
  }
  aspects() {
    const cfg = this.cfg,
      o = ["cd", "area"];
    if (cfg.dmg(1) > 0) {
      o.push("dmg");
    }
    if (cfg.ticks) {
      o.push("count");
    }
    return o;
  }
  countUnit() {
    return "pulso";
  }
  pulseRoom() {
    const cfg = this.cfg;
    return cfg.maxTicks !== undefined && cfg.ticks
      ? Math.max(0, cfg.maxTicks - Math.round(cfg.ticks(this.level)))
      : 1 / 0;
  }
  targetInfo() {
    return "area";
  }
  cooldown() {
    return this.cfg.cd(this.level);
  }
  deityBase(a) {
    return this.cfg.deityBase && a.runItems.deityLevel(this.id) > 0 ? this.cfg.deityBase : null;
  }
  areaFixed(a) {
    var o, s;
    return !!a && ((s = (o = this.cfg).fixedRadius) == null ? undefined : s.call(o, a)) != null;
  }
  radiusNow(a, o) {
    var s, n, r;
    return (
      ((n = (s = this.cfg).fixedRadius) == null ? undefined : n.call(s, a)) ??
      this.cfg.radius(this.level) *
        (((r = this.deityBase(a)) == null ? undefined : r.area) ?? 1) *
        a.stats.areaMult *
        (1 + o.area)
    );
  }
  aim(a) {
    const o = this.radiusNow(a, this.mod(a));
    return this.cfg.needEnemies !== false && !this.inRing(a, o + 30).length ? null : { kind: "self", r: o };
  }
  inRing(a, o) {
    const player = a.player,
      n = (this.cfg.inner ?? 0) * o,
      r = a.enemiesInRadius(player.x, player.y, o);
    return n > 0 ? r.filter((i) => vecLength(i.x - player.x, i.y - player.y) >= n) : r;
  }
  fire(game) {
    var p, f;
    const cfg = this.cfg,
      level = this.level,
      n = this.mod(game),
      r = this.deityBase(game),
      i = this.radiusNow(game, n),
      player = game.player;
    if (cfg.needEnemies !== false && !this.inRing(game, i + 30).length) return false;
    player.cast();
    if (cfg.sound) {
      audio.play(cfg.sound, 0.45, 2);
    }
    const d = cfg.dmg(level) * ((r == null ? undefined : r.first) ?? 1) * (1 + n.dmg),
      c = (cfg.ticks ? Math.round(cfg.ticks(level)) : 1) + (cfg.ticks ? n.count : 0),
      u = cfg.grow !== undefined ? (c > 1 ? cfg.grow / (c - 1) : 0) : (cfg.interval ?? 0.15);
    if ((p = cfg.cast) != null) {
      p.call(cfg, game, i, c, u, d);
    }
    const m = mergeSkillCfg(((f = cfg.hit) == null ? undefined : f.call(cfg, level, this)) ?? {}, n.hit),
      set = cfg.repeatHit !== undefined ? new Set() : null;
    for (let v = 0; v < c; v++) {
      const g = cfg.grow !== undefined ? (i * (v + 1)) / c : i;
      game.schedule(v * u, () => {
        if (cfg.cast) {
          if (cfg.grow !== undefined) {
            groundRing(game, player, g, cfg.halo, 300);
          }
        } else {
          if (cfg.inner) {
            r1(game, player, g, cfg.inner, cfg.halo);
          } else {
            groundRing(game, player, g, cfg.halo);
          }
        }
        const b = cfg.fx(game, player.x, player.y, g);
        if (b) {
          game.addFx(b);
        }
        let x = 0;
        const y = cfg.tickDecay !== undefined ? d * detPow(cfg.tickDecay, v) : d,
          M = cfg.knockFirst && v > 0 ? { ...m, knock: 0 } : m;
        for (const w of this.inRing(game, g))
          if (d > 0) {
            const repeatHit = set ? (set.has(w) ? cfg.repeatHit : (set.add(w), 1)) : 1;
            game.damageEnemy(w, y * repeatHit, { fromX: player.x, fromY: player.y, ...M });
          } else if ((game.applyStatus(w, { fromX: player.x, fromY: player.y, ...m }), m.hitFx && x++ < 8)) {
            const C = m.hitFx(w.x, w.y);
            if (C) {
              game.addFx(C);
            }
          }
      });
    }
    return true;
  }
}

export { PulseSkill };
