import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { settings } from "../config/preferencias.js";
import { assets } from "../motor/recursos.js";
import { Er } from "../motor/cena.js";
import { SheetSprite, yl } from "../motor/sprite-animado.js";
import { Qp } from "../efeitos/poses.js";
import { lO } from "../dados/fases-e-save.js";
import { pw_2 as pw } from "../motor/png.js";
import { RP, detSin, fV, pV_2 as pV, random } from "../motor/sprite-de-personagem.js";

function vecLength(t, e) {
  return Math.sqrt(t * t + e * e);
}
const yu = 700 / lO;
const JV = 450;
const E0 = 700;
const gw = 2600;
const vw = 320;
function wr(t, e) {
  const duration = t.duration;
  t.speed = duration > 0 ? duration / e : 1;
}
class cJ {
  constructor(e, a) {
    __publicField(this, "view", new Container());
    __publicField(this, "sprite");
    __publicField(this, "shadow");
    __publicField(this, "x", 0);
    __publicField(this, "y", 0);
    __publicField(this, "facingX", 0);
    __publicField(this, "facingY", 1);
    __publicField(this, "moving", false);
    __publicField(this, "castLock", 0);
    __publicField(this, "hurtFlash", 0);
    __publicField(this, "dead", false);
    __publicField(this, "sitting", false);
    __publicField(this, "def");
    __publicField(this, "idleAction");
    __publicField(this, "castAction");
    __publicField(this, "attackAction");
    __publicField(this, "rushLeft", 0);
    this.def = e;
    this.shadow = Er(new Graphics().ellipse(0, 0, 16, 6).fill({ color: 0, alpha: 0.35 }), "shadow", 0, 0.4);
    this.sprite = new pV(a);
    const o = !!(a.weapon || a.shield);
    this.idleAction = o ? "ready" : "idle";
    this.castAction =
      (e.castAction === "attack" || e.castAction === "attack2") && a.weapon ? pw(a) : e.castAction;
    this.attackAction = pw(a);
    this.view.addChild(this.shadow, this.sprite);
  }
  cast() {
    this.pose(this.castAction);
  }
  rush(e) {
    if (!this.dead) {
      this.sprite.play("walk", true, true);
      wr(this.sprite, yu * 0.35);
      this.sprite.cartAhead = true;
      this.castLock = e;
      this.rushLeft = e;
    }
  }
  attack() {
    this.pose(this.attackAction);
  }
  pose(e) {
    if (!this.dead) {
      this.sprite.play(e, false, true);
      wr(this.sprite, 350);
      this.castLock = 350;
    }
  }
  update(e, a, o) {
    const s = e * 1e3;
    if (this.dead) {
      this.sprite.update(s);
      return;
    }
    this.moving = a !== 0 || o !== 0;
    if (this.moving) {
      this.sitting = false;
      this.facingX = a;
      this.facingY = o;
    }
    this.sprite.dir = yl(this.facingX, this.facingY);
    if (this.rushLeft > 0) {
      this.rushLeft -= s;
      if (this.rushLeft <= 0) {
        this.sprite.cartAhead = false;
      }
    }
    if (this.castLock > 0) {
      this.castLock -= s;
    } else {
      if (this.moving) {
        if (this.sprite.actionName !== "walk") {
          this.sprite.play("walk");
          wr(this.sprite, yu * 0.85);
        }
      } else {
        if (this.sprite.actionName !== (this.sitting ? "sit" : this.idleAction)) {
          this.sprite.play(this.sitting ? "sit" : this.idleAction);
          this.sprite.speed = 1;
        }
      }
    }
    this.sprite.update(s);
    if (this.hurtFlash > 0) {
      this.hurtFlash -= s;
      this.sprite.tint = this.hurtFlash > 0 ? 16744576 : 16777215;
    }
    this.view.position.set(this.x, this.y);
    this.view.zIndex = this.y;
  }
  die() {
    this.dead = true;
    this.sprite.play("dead", false, true);
    this.sprite.tint = 16777215;
  }
  revive() {
    this.dead = false;
    this.castLock = 0;
    this.sprite.play(this.idleAction);
    this.sprite.speed = 1;
  }
}
const uJ = 1.5;
class mJ {
  constructor(e, a, o, s, n = false) {
    __publicField(this, "view", new Container());
    __publicField(this, "sprite");
    __publicField(this, "def");
    __publicField(this, "x");
    __publicField(this, "y");
    __publicField(this, "_hp", 0);
    __publicField(this, "hpFloor", 0);
    __publicField(this, "maxHp");
    __publicField(this, "damage");
    __publicField(this, "attackCd", 0);
    __publicField(this, "nid", 0);
    __publicField(this, "netX", 0);
    __publicField(this, "netY", 0);
    __publicField(this, "netVx", 0);
    __publicField(this, "netVy", 0);
    __publicField(this, "netAge", 0);
    __publicField(this, "netHp", 0);
    __publicField(this, "netPaid", false);
    __publicField(this, "killed", false);
    __publicField(this, "trap", false);
    __publicField(this, "netDeadSent", false);
    __publicField(this, "netTo", 0);
    __publicField(this, "netMine", true);
    __publicField(this, "netCC", [0, 0, 0, 0]);
    __publicField(this, "state", "move");
    __publicField(this, "stateTime", 0);
    __publicField(this, "flinchAt", 0);
    __publicField(this, "slowUntil", 0);
    __publicField(this, "zoneSlowUntil", 0);
    __publicField(this, "speedMult", 1);
    __publicField(this, "frostStacks", 0);
    __publicField(this, "incoming", 0);
    __publicField(this, "chillUntil", 0);
    __publicField(this, "poisonUntil", 0);
    __publicField(this, "poisonDps", 0);
    __publicField(this, "poisonTick", 0);
    __publicField(this, "poisons", new Map());
    __publicField(this, "bleedDps", 0);
    __publicField(this, "bleedUntil", 0);
    __publicField(this, "bleedTick", 0);
    __publicField(this, "bleedSrc", { part: "Sangrado" });
    __publicField(this, "wound", 0);
    __publicField(this, "woundN", 0);
    __publicField(this, "burnDps", 0);
    __publicField(this, "burnUntil", 0);
    __publicField(this, "burnTick", 0);
    __publicField(this, "burnAcc", 0);
    __publicField(this, "burnSrc");
    __publicField(this, "burnNoChain", false);
    __publicField(this, "fireKill", false);
    __publicField(this, "freezeUntil", 0);
    __publicField(this, "petrified", false);
    __publicField(this, "stunUntil", 0);
    __publicField(this, "blindUntil", 0);
    __publicField(this, "blindDir", 0);
    __publicField(this, "markUntil", 0);
    __publicField(this, "markSrcs", null);
    __publicField(this, "markVals", null);
    __publicField(this, "markEnds", null);
    __publicField(this, "zenyMarkUntil", 0);
    __publicField(this, "vendMarkUntil", 0);
    __publicField(this, "preyUntil", 0);
    __publicField(this, "meltForMammo", 0);
    __publicField(this, "meltForBasic", 0);
    __publicField(this, "strafeVolley", 0);
    __publicField(this, "chainedUntil", 0);
    __publicField(this, "weakUntil", 0);
    __publicField(this, "revUntil", 0);
    __publicField(this, "totUntil", 0);
    __publicField(this, "t3Dmg", 0);
    __publicField(this, "t3Fx", false);
    __publicField(this, "weak", 0);
    __publicField(this, "overlays", new Map());
    __publicField(this, "kx", 0);
    __publicField(this, "ky", 0);
    __publicField(this, "flash", 0);
    __publicField(this, "removed", false);
    __publicField(this, "hitBy", new Map());
    __publicField(this, "busyUntil", 0);
    __publicField(this, "castLockUntil", 0);
    __publicField(this, "guard", 0);
    __publicField(this, "guardUntil", 0);
    __publicField(this, "onGuardHit", null);
    __publicField(this, "hiddenUntil", 0);
    __publicField(this, "skillCap", 99);
    __publicField(this, "bornAt", 0);
    __publicField(this, "fusePhase", 0);
    __publicField(this, "fused", false);
    __publicField(this, "gemMult", 1);
    __publicField(this, "los", false);
    __publicField(this, "losAt", 0);
    __publicField(this, "elite");
    __publicField(this, "aura", null);
    __publicField(this, "t3Aura", null);
    __publicField(this, "faceX", 0);
    __publicField(this, "faceY", 1);
    this.def = e;
    this.elite = n;
    this.x = a;
    this.y = o;
    this.maxHp = this.hp = Math.round(e.hp * s * (n ? 6 : 1));
    this.damage = Math.round(e.damage * (n ? 1.5 : 1));
    const r = Er(
      new Graphics().ellipse(0, 0, e.radius, e.radius * 0.4).fill({ color: 0, alpha: 0.3 }),
      "shadow",
      0,
      0.35,
    );
    if (n || e.aura !== undefined) {
      const aura = e.aura ?? 16762940,
        l = n ? 1 : 1.3;
      this.aura = Er(
        new Graphics()
          .ellipse(0, 0, e.radius * 1.8 * l, e.radius * 0.75 * l)
          .fill({ color: aura, alpha: 0.5 }),
        "additive",
        aura,
        1,
      );
      this.aura.blendMode = "add";
      this.view.addChild(this.aura);
    }
    this.sprite = new SheetSprite(assets.sheet(e.sprite ?? e.id), "walk");
    this.sprite.playSounds = !!e.boss;
    this.sprite.scale.set((e.scale ?? 1) * (n ? 1.35 : 1));
    wr(this.sprite, yu);
    this.sprite.time = random() * 1e3;
    this.view.addChild(r, this.sprite);
    this.view.position.set(a, o);
  }
  get hp() {
    return this._hp;
  }
  set hp(e) {
    this._hp = this.hpFloor > 0 ? Math.max(this.hpFloor, e) : e;
  }
  addMark(e, a, o, s) {
    const markSrcs = this.markSrcs ?? (this.markSrcs = []),
      markVals = this.markVals ?? (this.markVals = []),
      markEnds = this.markEnds ?? (this.markEnds = []);
    let idx = markSrcs.indexOf(e);
    if (idx >= 0) {
      if (markEnds[idx] > s) {
        markVals[idx] = Math.max(markVals[idx], a);
        markEnds[idx] = Math.max(markEnds[idx], o);
      } else {
        markVals[idx] = a;
        markEnds[idx] = o;
      }
    } else {
      for (idx = 0; idx < markEnds.length && markEnds[idx] > s; idx++);
      markSrcs[idx] = e;
      markVals[idx] = a;
      markEnds[idx] = o;
    }
    if (o > this.markUntil) {
      this.markUntil = o;
    }
  }
  markSum(e) {
    if (this.markUntil <= e) return 0;
    const markVals = this.markVals,
      markEnds = this.markEnds;
    let s = 0;
    for (let n = 0; n < markEnds.length; n++) {
      if (markEnds[n] > e) {
        s += markVals[n];
      }
    }
    return s;
  }
  markOf(e, a) {
    if (this.markUntil <= a) return 0;
    const idx = this.markSrcs.indexOf(e);
    return idx >= 0 && this.markEnds[idx] > a ? this.markVals[idx] : 0;
  }
  get dead() {
    return this.state === "dead";
  }
  setState(e) {
    switch (((this.state = e), (this.stateTime = 0), e)) {
      case "move":
        this.sprite.play("walk");
        wr(this.sprite, yu);
        break;
      case "attack":
        this.sprite.play("attack", false, true);
        wr(this.sprite, JV);
        break;
      case "hurt":
        this.sprite.play("hurt", false, true);
        wr(this.sprite, 220);
        break;
      case "dead":
        if (this.def.flee) {
          const a = vecLength(this.faceX, this.faceY) || 1;
          this.faceX = -this.faceX / a;
          this.faceY = -this.faceY / a;
          this.sprite.play("walk");
          wr(this.sprite, yu * 0.6);
          break;
        }
        this.sprite.play("die", false, true);
        wr(this.sprite, E0);
        break;
    }
  }
  face(e, a) {
    this.faceX = e;
    this.faceY = a;
    if (!Qp) {
      this.sprite.dir = yl(e, a);
    }
  }
  stopped(e) {
    return this.freezeUntil > e || this.stunUntil > e;
  }
  hardAura() {
    if (this.t3Aura) return;
    const radius = this.def.radius;
    this.t3Aura = new Graphics();
    this.t3Aura.addChild(
      Er(
        new Graphics().ellipse(0, 0, radius * 3, radius * 1.25).fill({ color: 9059839 }),
        "shadow",
        9059839,
        0.55,
      ),
    );
    this.t3Aura.addChild(
      Er(
        new Graphics().ellipse(0, 0, radius * 2, radius * 0.85).fill({ color: 12160255 }),
        "additive",
        12160255,
        0.6,
      ),
    );
    this.view.addChildAt(this.t3Aura, Math.max(0, this.view.getChildIndex(this.sprite)));
  }
  updateView(e, a) {
    if (((this.stateTime += e), Qp)) {
      if (this.flash > 0) {
        this.flash -= e;
      }
      if (this.state === "dead" && this.stateTime > (this.def.flee ? gw : E0 * 1.2)) {
        this.removed = true;
      }
      return;
    }
    this.sprite.dir = yl(this.faceX, this.faceY);
    const o = this.freezeUntil > a;
    if (
      (!o && this.stunUntil <= a && this.sprite.update(e),
      this.flash > 0 && (this.flash -= e),
      this.state === "dead")
    ) {
      if (this.def.flee) {
        this.x += this.faceX * vw * (e / 1e3);
        this.y += this.faceY * vw * (e / 1e3);
        const s = this.stateTime / gw;
        if (s > 0.7) {
          this.view.alpha = Math.max(0, 1 - (s - 0.7) / 0.3);
        }
        if (s > 1) {
          this.removed = true;
        }
      } else {
        const s = this.stateTime / E0;
        if (s > 0.6) {
          this.view.alpha = Math.max(0, 1 - (s - 0.6) / 0.6);
        }
        if (s > 1.2) {
          this.removed = true;
        }
      }
      this.sprite.tint = 16777215;
      this.setOverlay("ice", false, a);
      this.setOverlay("stun", false, a);
      this.setOverlay("poison", false, a);
      this.setOverlay("zeny", false, a);
    } else {
      let tint = this.def.tint ?? 16777215;
      if (this.markUntil > a) {
        tint = 16756912;
      }
      if (this.revUntil > a) {
        tint = 16757866;
      }
      if (this.totUntil > a) {
        tint = 9433248;
      }
      if (this.weakUntil > a) {
        tint = 13153520;
      }
      if (this.poisonUntil > a) {
        tint = 13933823;
      }
      if (this.slowUntil > a) {
        tint = 11590911;
      }
      if (o) {
        tint = this.petrified ? 9211020 : 10475775;
      }
      if (this.flash > 0) {
        tint = 16740464;
      }
      const fuse = this.def.fuse;
      if (fuse) {
        const r = Math.min(1, (a - this.bornAt) / fuse.secs);
        this.fusePhase += (e / 1e3) * (1 + 9 * r * r);
        if (this.fusePhase % 1 < 0.5) {
          tint = 16734780;
        }
      }
      this.sprite.tint = tint;
      this.setOverlay("ice", o && !this.petrified, a);
      this.setOverlay("stun", this.stunUntil > a, a);
      this.setOverlay("poison", this.poisonUntil > a, a);
      this.setOverlay("zeny", this.zenyMarkUntil > a || this.vendMarkUntil > a, a);
    }
    for (const s of this.overlays.values()) {
      if (s.visible) {
        s.update(e);
      }
    }
    if (
      (this.t3Aura && (this.t3Aura.alpha = this.dead ? 0 : 0.75 + 0.25 * detSin(this.stateTime / 220)),
      this.aura)
    ) {
      const s = this.def.aura !== undefined && !this.elite;
      this.aura.alpha = this.dead
        ? 0
        : s
          ? 0.7 + 0.25 * detSin(this.stateTime / 180)
          : 0.35 + 0.25 * detSin(this.stateTime / 180);
      if (!this.dead && this.flash <= 0 && this.sprite.tint === 16777215) {
        this.sprite.tint = s ? QV(this.def.aura, 0.45) : 16771488;
      }
    }
    this.view.position.set(this.x, this.y);
    this.view.zIndex = this.y;
  }
  setOverlay(e, a, o) {
    let s = this.overlays.get(e);
    if (!a) {
      if (s) {
        s.visible = false;
      }
      return;
    }
    if (!s) {
      const scale = this.def.scale ?? 1,
        r = -(this.sprite.height || 60) * 0.9;
      if (e === "ice") {
        s = new SheetSprite(assets.sheet("fx_freeze"), "a0");
        s.scale.set(0.45 * scale * (this.def.radius / 16));
        s.alpha = 0.85;
      } else {
        if (e === "stun") {
          s = new SheetSprite(assets.sheet("fx_stun"), "a0");
          s.y = r;
        } else {
          if (e === "zeny") {
            s = new SheetSprite(assets.sheet("fx_coin"), "a0");
            s.y = r - 14;
            s.scale.set(2);
          } else {
            s = new SheetSprite(assets.sheet("fx_poison"), "a0");
            s.tint = 13933823;
            s.y = r * 0.6;
            s.alpha = 0.8;
          }
        }
      }
      s.loop = true;
      this.view.addChild(s);
      this.overlays.set(e, s);
    }
    s.visible = true;
  }
}
class FP {
  constructor(e, a, o, s, n, r, i = {}) {
    __publicField(this, "view");
    __publicField(this, "x");
    __publicField(this, "y");
    __publicField(this, "vx");
    __publicField(this, "vy");
    __publicField(this, "damage");
    __publicField(this, "pierce");
    __publicField(this, "pierceMult", 1);
    __publicField(this, "lastMult", 1);
    __publicField(this, "castHit");
    __publicField(this, "repeatMult", 1);
    __publicField(this, "bossTarget");
    __publicField(this, "bossTargetMult", 1);
    __publicField(this, "bossExtraMult", 1);
    __publicField(this, "rampPerHit", 0);
    __publicField(this, "life");
    __publicField(this, "radius");
    __publicField(this, "aimX");
    __publicField(this, "aimY");
    __publicField(this, "aimDist", 0);
    __publicField(this, "splash");
    __publicField(this, "h0", NaN);
    __publicField(this, "hSlope", 0);
    __publicField(this, "travel", 0);
    __publicField(this, "sound", "");
    __publicField(this, "hitOpts", {});
    __publicField(this, "hitFx");
    __publicField(this, "returns", false);
    __publicField(this, "returning", false);
    __publicField(this, "ghost", false);
    __publicField(this, "orient", 0);
    __publicField(this, "maxLife", 2);
    __publicField(this, "drag", 0);
    __publicField(this, "carried", []);
    __publicField(this, "vortex", 0);
    __publicField(this, "model");
    __publicField(this, "surge", false);
    __publicField(this, "holy", 0);
    __publicField(this, "trail");
    __publicField(this, "hit", new Set());
    __publicField(this, "dead", false);
    __publicField(this, "spin", 0);
    __publicField(this, "baseScale", 1);
    this.view = e;
    this.x = a;
    this.y = o;
    this.vx = s;
    this.vy = n;
    this.damage = r;
    this.pierce = i.pierce ?? 0;
    this.life = i.life ?? 2;
    this.radius = i.radius ?? 12;
    Object.assign(this, i);
    this.maxLife = this.life;
    this.baseScale = e.scale.x;
    e.position.set(a, o);
  }
}
class hJ {
  constructor(e, a, o, s, n, r) {
    __publicField(this, "view", new Container());
    __publicField(this, "sprite");
    __publicField(this, "x");
    __publicField(this, "y");
    __publicField(this, "value");
    __publicField(this, "kind");
    __publicField(this, "ref", 0);
    __publicField(this, "jewel", "");
    __publicField(this, "src", "");
    __publicField(this, "quality", -1);
    __publicField(this, "beam", null);
    __publicField(this, "magnet", false);
    __publicField(this, "vacuum", false);
    __publicField(this, "nid", 0);
    __publicField(this, "fadeAt", 0);
    __publicField(this, "retryAt", 0);
    __publicField(this, "dead", false);
    __publicField(this, "bob", random() * Math.PI * 2);
    __publicField(this, "glow", null);
    this.kind = e;
    this.x = a;
    this.y = o;
    this.value = s;
    this.view.addChild(
      Er(new Graphics().ellipse(0, 0, 9, 3.5).fill({ color: 0, alpha: 0.3 }), "shadow", 0, 0.3),
    );
    if (r !== undefined) {
      this.glow = Er(new Graphics().ellipse(0, 0, 18, 7).fill({ color: r, alpha: 0.6 }), "additive", r, 1);
      this.glow.blendMode = "add";
      this.view.addChild(this.glow);
    }
    this.sprite = new Sprite(n);
    this.sprite.anchor.set(0.5, 0.8);
    this.view.addChild(this.sprite);
    this.view.position.set(a, o);
  }
  update(e) {
    this.bob += e * 4;
    this.view.position.set(this.x, this.y);
    this.sprite.y = -6 + detSin(this.bob) * 3;
    if (this.glow) {
      this.glow.alpha = 0.4 + 0.3 * detSin(this.bob * 1.5);
    }
  }
}
const Ic = { ms: 1500, rise: 140, fall: 290, right: 260, size: 2.125 };
class pJ {
  constructor(e, a, o, s, n, r = 1.6, i = false) {
    __publicField(this, "view", new Container());
    __publicField(this, "x");
    __publicField(this, "y");
    __publicField(this, "lift");
    __publicField(this, "offX", 0);
    __publicField(this, "scale");
    __publicField(this, "life", 0);
    __publicField(this, "duration");
    __publicField(this, "dead", false);
    __publicField(this, "vx", (random() - 0.5) * 40);
    __publicField(this, "straight", settings.straightNumbers);
    __publicField(this, "lift0");
    __publicField(this, "size", 1);
    __publicField(this, "bump", 1);
    this.x = a;
    this.y = o;
    this.lift = this.lift0 = s;
    this.scale = r;
    this.duration = this.straight ? 900 : Ic.ms;
    this.draw(e, n, i);
  }
  setValue(e, a, o) {
    for (const s of this.view.removeChildren()) s.destroy();
    this.draw(e, a, o);
    this.life = Math.min(this.life, 150);
    this.bump = 1.35;
  }
  draw(e, a, o) {
    const s = assets.sheet("fx_numbers").action("a0").dirs[0],
      n = String(Math.max(0, Math.round(e)));
    let r = 0;
    const i = [];
    for (const d of n) {
      const c = s[Number(d)],
        sprite = new Sprite(c);
      sprite.anchor.set(0, 0.5);
      sprite.x = r;
      sprite.tint = a;
      r += c.frame.width - 1;
      i.push(sprite);
    }
    for (const d of i) d.x -= r / 2;
    const l = o ? assets.iconTextures.get("crit_burst") : undefined;
    if (l) {
      const sprite = new Sprite(l);
      sprite.anchor.set(0.5);
      sprite.scale.set(Math.max(0.55, (r + 14) / l.width));
      this.view.addChild(sprite);
    }
    this.view.addChild(...i);
  }
  update(e) {
    this.life += e;
    const a = Math.min(1, this.life / this.duration);
    this.bump = Math.max(1, this.bump - e * 0.0025);
    if (this.straight) {
      this.lift += e * 0.06;
      this.offX += (this.vx * e) / 1e3;
      this.view.alpha = a < 0.6 ? 1 : Math.max(0, 1 - (a - 0.6) / 0.4);
    } else {
      this.lift = this.lift0 + Ic.rise * detSin(1.5 * Math.PI * a) - Ic.fall * a;
      this.offX = Ic.right * a;
      this.size = Ic.size * (1 - a);
      this.view.alpha = 1 - a;
    }
    if (this.life >= this.duration) {
      this.dead = true;
    }
  }
}
function QV(t, e) {
  const a = (o) => Math.round(((t >> o) & 255) * (1 - e) + 255 * e);
  return (a(16) << 16) | (a(8) << 8) | a(0);
}
function ZV() {
  return { rng: RP(), locals: new Map() };
}
let Td = ZV();
function fJ() {
  return Td;
}
function gJ(t) {
  if (t !== Td) {
    Td.rng = RP();
    Td = t;
    fV(t.rng);
  }
}
function x1(t, e) {
  return () => {
    let a = Td.locals.get(t);
    if (a === undefined) {
      a = e();
      Td.locals.set(t, a);
    }
    return a;
  };
}
const Ap = { dmg: [2, 4], poison: [2, 4], cd: [0.5, 1.2] };
const pd = { damageMult: [2, 4], critMult: [2, 4], haste: [0.8, 1.7], expMult: [0.5, 2], maxHp: [1, 3] };
const BP = [0.7, 2];
const bw = 50;
const yw = 10;
function P0(t) {
  const e = t - bw;
  return e <= 0 ? t : bw + 2 * yw * (Math.sqrt(1 + e / yw) - 1);
}
const S1 = x1("dimin", () => ({ off: false }));
function vJ(t) {
  S1().off = !t;
}
const _u = (t, e) => (S1().off ? t : li(t, e));
function li(t, e) {
  const a = t - e[0];
  return a <= 0 ? t : e[0] + a / (1 + a / (e[1] - e[0]));
}
const Yb = (t, e) => _u(e, pd[t]);
function _w(t, e, a) {
  if (S1().off) return e(t, a);
  const damageMult = t.damageMult,
    critMult = t.critMult,
    haste = t.haste,
    expMult = t.expMult,
    maxHp = t.maxHp;
  e(t, a);
  t.damageMult = damageMult + li(t.damageMult - damageMult, pd.damageMult);
  t.critMult = critMult + li(t.critMult - critMult, pd.critMult);
  t.haste = haste + li(t.haste - haste, pd.haste);
  t.expMult = expMult + li(t.expMult - expMult, pd.expMult);
  if (maxHp > 0) {
    t.maxHp = maxHp * (1 + li(t.maxHp / maxHp - 1, pd.maxHp));
  }
}
function Xb(t, e) {
  const a = Ap[t];
  return a ? _u(e, a) : e;
}
const tf = ["fire", "water", "wind"];
function of(t) {
  return tf.filter((e, a) => t.infuse & (1 << a));
}
function eU(t, e) {
  t.infuse |= 1 << tf.indexOf(e);
}
const aU = (1 / 0.6 - 1) / 99;
const jP = 0.002;
const tU = 0.003;
const oU = jP / 2;

export {
  Ap as Ap_2,
  BP,
  FP,
  P0,
  Xb,
  Yb,
  ZV,
  _u as _u_2,
  _w as _w_2,
  aU as aU_2,
  cJ,
  eU,
  fJ,
  gJ,
  hJ,
  jP,
  li,
  mJ,
  oU,
  of,
  pJ,
  pd,
  tU as tU_2,
  tf,
  uJ,
  vJ,
  vecLength,
  x1,
};
