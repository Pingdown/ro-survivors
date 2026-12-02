import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { audio } from "../motor/recursos.js";
import { detCos, detSin, nextRandom } from "../motor/sprite-de-personagem.js";
import { sf } from "../regras/status-do-jogador.js";
import { Skill, mergeSkillCfg } from "./base.js";

class M1 extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    __publicField(this, "orbs", []);
    __publicField(this, "orbScale", []);
    __publicField(this, "orbBack", []);
    __publicField(this, "angle", nextRandom() * Math.PI * 2);
    __publicField(this, "holder", new Container());
    __publicField(this, "added", false);
    __publicField(this, "activeLeft", 0);
    __publicField(this, "waveT", -1);
    __publicField(this, "waveWait", 0);
    __publicField(this, "wavePeaked", false);
    __publicField(this, "pulseT", 0);
    __publicField(this, "ringR", 0);
    this.cfg = o;
  }
  alwaysOn() {
    return false;
  }
  ringLeader(a) {
    return null;
  }
  aspects() {
    return this.cfg.permanent
      ? this.cfg.wave
        ? ["dmg", "cd", "count", "area", "speed"]
        : ["dmg", "count", "area", "speed"]
      : this.cfg.noDurationCards
        ? ["dmg", "cd", "count", "area", "speed"]
        : ["dmg", "cd", "count", "area", "speed", "duration"];
  }
  countUnit() {
    return "orbe";
  }
  countCardCap() {
    return this.cfg.countCards ?? null;
  }
  targetInfo() {
    return "area";
  }
  speedKey() {
    return "orbitSpeed";
  }
  cooldown() {
    return this.cfg.wave ? this.cfg.wave.every : 10;
  }
  fire() {
    return true;
  }
  update(a, o) {
    var v, g, b, x;
    const cfg = this.cfg;
    if (!this.added) {
      o.fxLayer.addChild(this.holder);
      this.added = true;
    }
    const n = this.mod(o);
    if (((cfg.permanent || this.alwaysOn()) && (this.activeLeft = 1 / 0), this.activeLeft <= 0)) {
      if (((this.holder.visible = false), (this.timer -= a), this.timer > 0)) return;
      if (!o.nearestEnemy(350)) {
        this.timer = 0.15;
        this.waiting = true;
        return;
      }
      this.waiting = false;
      this.activeLeft = cfg.uptime * (1 + n.duration);
      if (cfg.cdFromCast) {
        this.startCooldown(o);
      }
      o.player.cast();
      if (cfg.sound) {
        audio.play(cfg.sound, 0.35, 2);
      }
    }
    if (
      ((this.holder.visible = true),
      (this.activeLeft -= a),
      cfg.cdFromCast && (this.timer -= a),
      this.activeLeft <= 0)
    ) {
      if (cfg.onEnd) {
        const player2 = o.player,
          len = this.orbs.length,
          w = cfg.radius * o.stats.areaMult * (1 + n.area),
          C = this.orbs.map((orb, A) => ({
            x: player2.x + detCos(this.angle + (A / len) * Math.PI * 2) * w,
            y: player2.y + detSin(this.angle + (A / len) * Math.PI * 2) * w,
          }));
        cfg.onEnd(
          o,
          C,
          player2.x,
          player2.y,
          cfg.dmg(this.level) * (1 + n.dmg),
          mergeSkillCfg(((v = cfg.hit) == null ? undefined : v.call(cfg, this.level, this)) ?? {}, n.hit),
        );
      }
      if (!cfg.cdFromCast) {
        this.startCooldown(o);
      }
      return;
    }
    const r = this.baseOrbs(n),
      i = r + this.bonusOrbs(o);
    for (; this.orbs.length < i; ) {
      const y = cfg.view();
      this.holder.addChild(y);
      this.orbs.push(y);
      this.orbScale.push(y.scale.x);
    }
    for (; this.orbs.length > i; ) {
      this.orbs.pop().destroy({ children: true });
      this.orbScale.pop();
    }
    const player = o.player;
    let radius = cfg.fixedRing ? cfg.radius : cfg.radius * o.stats.areaMult * (1 + n.area);
    const c = this.ringLeader(o);
    if (c && c.ringR > 0) {
      radius = c.ringR;
    }
    if (c && c.ringR > 0 && c.activeLeft > 0) {
      this.angle = c.angle + Math.PI / Math.max(1, c.orbs.length);
    } else {
      this.angle += a * cfg.speed * (1 + n.speed);
    }
    this.ringR = radius;
    const u = cfg.dmg(this.level) * (1 + n.dmg),
      wave = cfg.wave;
    if (wave) {
      const y = wave.reach * o.stats.areaMult * (1 + n.area);
      if (
        (this.waveT < 0 &&
          ((this.waveWait -= a),
          this.waveWait <= 0 &&
            o.nearestEnemy(y) &&
            ((this.waveT = 0),
            (this.wavePeaked = false),
            (this.waveWait = (this.finalCooldown(o) * cfg.wave.every) / (this.cdBase ?? this.cooldown())),
            cfg.sound && audio.play(cfg.sound, 0.35, 2))),
        this.waveT >= 0)
      ) {
        this.waveT += a;
        const M = this.waveT / wave.time;
        if (M >= 1) {
          this.waveT = -1;
        } else {
          radius += (y - radius) * (M < 1 / 3 ? M * 3 : M < 2 / 3 ? 1 : (1 - M) * 3);
          if (!this.wavePeaked && M >= 1 / 3) {
            this.wavePeaked = true;
            if ((b = wave.onPeak) != null) {
              b.call(
                wave,
                o,
                this.angle,
                i,
                radius,
                u,
                mergeSkillCfg(
                  ((g = cfg.hit) == null ? undefined : g.call(cfg, this.level, this)) ?? {},
                  n.hit,
                ),
              );
            }
          }
        }
      }
    }
    const h = (cfg.touch ?? 22) * (cfg.touchGrow ? o.stats.areaMult * (1 + n.area) : 1),
      p = u * this.bonusOrbDmg();
    let f = null;
    if (cfg.pulse && (this.pulseT -= a) <= 0) {
      this.pulseT = cfg.pulse.every;
      if (cfg.pulse.on(o)) {
        f = mergeSkillCfg(((x = cfg.hit) == null ? undefined : x.call(cfg, this.level, this)) ?? {}, n.hit);
      }
    }
    this.orbs.forEach((orb, M) => {
      var S, k, q, R, I;
      const w = this.angle + (M / i) * Math.PI * 2,
        C = player.x + detCos(w) * radius,
        E = player.y + detSin(w) * radius;
      if (f) {
        cfg.pulse.fn(o, C, E, M < r ? u : p, f);
      }
      const A = o.screenPos(C, E, 25);
      if (
        (orb.position.set(A.x, A.y),
        orb.scale.set(o.pixelScale(C, E) * this.orbScale[M]),
        "update" in orb && typeof orb.update == "function" && orb.update(a * 1e3),
        cfg.onOrb && !(this.orbBack[M] > 0) && cfg.onOrb(o, C, E),
        cfg.pop)
      ) {
        const H = (this.orbBack[M] = Math.max(0, (this.orbBack[M] ?? 0) - a));
        if (((orb.visible = H <= 0), H > 0 || !o.enemiesInRadius(C, E, 24).some((N) => !N.dead))) return;
        const j = cfg.pop.radius * o.stats.areaMult * (1 + n.area),
          G = mergeSkillCfg(((S = cfg.hit) == null ? undefined : S.call(cfg, this.level, this)) ?? {}, n.hit);
        for (const N of o.enemiesInRadius(C, E, j))
          o.damageEnemy(N, u, { knock: 70, fromX: C, fromY: E, ...G });
        if ((q = (k = cfg.pop).fx) != null) {
          q.call(k, o, C, E, j);
        }
        if (cfg.sound) {
          audio.play(cfg.sound, 0.25, 3);
        }
        this.orbBack[M] = cfg.pop.respawn * sf(n.cd);
        return;
      }
      for (const H of o.enemiesInRadius(C, E, h)) {
        if (!((H.hitBy.get(this) ?? 0) > 0)) {
          H.hitBy.set(this, cfg.hitCd * sf(n.cd));
          o.damageEnemy(H, M < r ? u : p, {
            knock: 50,
            fromX: player.x,
            fromY: player.y,
            ...mergeSkillCfg(
              ((R = cfg.hit) == null ? undefined : R.call(cfg, this.level, this)) ?? {},
              n.hit,
            ),
          });
          if ((I = cfg.onTouch) != null) {
            I.call(cfg, o, H);
          }
          if (cfg.sound) {
            audio.play(cfg.sound, 0.2, 2);
          }
        }
      }
    });
  }
  baseOrbs(a) {
    return Math.round(this.cfg.count(this.level)) + a.count;
  }
  bonusOrbDmg() {
    return 1;
  }
  bonusOrbs(a) {
    return 0;
  }
  clearScene(a) {
    super.clearScene(a);
    this.holder.visible = false;
  }
  destroy() {
    this.holder.destroy({ children: true });
  }
}

export { M1 as M1_2 };
