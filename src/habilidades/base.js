import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { audio } from "../motor/recursos.js";
import { PX_PER_METER } from "../motor/camera.js";
import { translate } from "../i18n/traducao.js";
import { rr, yl, zG } from "../motor/sprite-animado.js";
import { IG, Ju_2 as Ju, Pr, groundRing } from "../efeitos/circulos-magicos.js";
import { Qu } from "../efeitos/arco-de-golpe.js";
import { fu, hooks } from "../efeitos/escudos-e-faiscas.js";
import { $b, detAtan2, detCos, detPow, detSin, nextRandom } from "../motor/sprite-de-personagem.js";
import { Ap_2 as Ap, FP, Xb, _u_2 as _u, vecLength } from "../entidades/atores.js";
import { MU_2 as MU, UP, VP, gU, sf } from "../regras/status-do-jogador.js";
import {
  BU_2 as BU,
  Cw,
  DU_2 as DU,
  Ew_2 as Ew,
  GU,
  HU,
  LU_2 as LU,
  NU_2 as NU,
  OU_2 as OU,
  Rw,
  TU_2 as TU,
  Tw_2 as Tw,
  UU,
  VU,
  XP,
  YP,
  jU_2 as jU,
  k0_2 as k0,
  kh,
  ml_2 as ml,
  qU_2 as qU,
  qw_2 as qw,
  w1,
  zU,
  zd,
  zw_2 as zw,
} from "../itens/qualidades.js";

let WU = 0;
function mergeSkillCfg(t, e) {
  const a = { ...t };
  for (const [key, value] of Object.entries(e)) {
    if (typeof value == "number") {
      a[key] = (a[key] ?? 0) + value;
    } else {
      if (a[key] === undefined && key !== "tags") {
        a[key] = value;
      }
    }
  }
  if (e.tags) {
    const o = { ...t.tags };
    for (const [key, value] of Object.entries(e.tags)) {
      if (!t[key]) {
        o[key] = value;
      }
    }
    a.tags = o;
  }
  return a;
}
const KU = 0.6;
const QP = new Set(["firebolt", "coldbolt", "lightning"]);
const $U = 520 / 380;
const YU = 180;
const Lw = 450;
class Skill {
  constructor(e) {
    __publicField(this, "id");
    __publicField(this, "effects", []);
    __publicField(this, "effUp", {});
    __publicField(this, "effPeers", null);
    __publicField(this, "level", 1);
    __publicField(this, "rank", 1);
    __publicField(this, "type", "single");
    __publicField(this, "tags", []);
    __publicField(this, "basicExp", 0.5);
    __publicField(this, "noRepeat", false);
    __publicField(this, "cdBase", null);
    __publicField(this, "dmgScale", 1);
    __publicField(this, "timer", 0.4);
    __publicField(this, "up", LU());
    __publicField(this, "history", []);
    __publicField(this, "isBolt");
    __publicField(this, "castTime", 0);
    __publicField(this, "countStep", 1);
    __publicField(this, "castByLevel", null);
    __publicField(this, "castOffset", 0);
    __publicField(this, "castKind", "single");
    __publicField(this, "element", "neutral");
    __publicField(this, "casting", null);
    __publicField(this, "durNote", "");
    __publicField(this, "dmgRider", null);
    __publicField(this, "dmgSpeed", false);
    __publicField(this, "cdTotal", 0);
    __publicField(this, "waiting", true);
    __publicField(this, "casts", 0);
    __publicField(this, "cdExtra", 0);
    __publicField(this, "rush", 0);
    __publicField(this, "rushStep", Cr.step);
    __publicField(this, "rushLeft", 0);
    __publicField(this, "heat", 0);
    __publicField(this, "echo", null);
    __publicField(this, "shot");
    __publicField(this, "mirrorMult", 1);
    this.id = e;
    this.isBolt = QP.has(e);
  }
  has(e) {
    return this.tags.includes(e);
  }
  power(e) {
    const a = this.has("hybrid")
      ? e.stats.powerHybrid * (1 + e.stats.hybridDmg)
      : this.has("magic")
        ? e.stats.powerMagic
        : this.has("physical")
          ? this.has("melee")
            ? e.stats.powerMelee
            : e.stats.powerRanged
          : 1;
    if (this.has("basic")) {
      const stats2 = e.stats,
        jumpHybrid = this.has("hybrid")
          ? stats2.jumpHybrid
          : this.has("magic")
            ? stats2.jumpMagic
            : this.has("physical")
              ? this.has("melee")
                ? stats2.jumpMelee
                : stats2.jumpRanged
              : 1;
      return detPow(a / jumpHybrid, Math.min(1, this.basicExp + stats2.basicExpBonus)) * jumpHybrid;
    }
    const stats = e.stats,
      s = gU.includes(this.id)
        ? 1
        : this.has("hybrid")
          ? stats.skillHybrid
          : this.has("magic")
            ? stats.skillMagic
            : this.has("physical")
              ? this.has("melee")
                ? stats.skillMelee
                : stats.skillRanged
              : 1;
    return this.has("area") ? a * s * (1 + stats.areaSkillDmg) : a * s;
  }
  poisonX(e) {
    return this.has("physical") && !this.has("hybrid") ? e.stats.poisonIntX : 1;
  }
  piercesAll() {
    return false;
  }
  targetInfo() {
    return null;
  }
  cardsGive(e) {
    return this.upgradeAspects().includes(e);
  }
  claimHold() {
    return 0;
  }
  aim(e) {
    return { kind: "self", r: 0 };
  }
  finalCastTime(e) {
    const o = (this.castTime > 0 ? this.mod(e).cast : 0) + e.buffValue("castHaste"),
      s = VP(
        this.castByLevel ? this.castByLevel(this.level) : this.castTime,
        this.castKind,
        o ? { ...e.stats, castHaste: e.stats.castHaste + o } : e.stats,
      );
    return this.castOffset ? Math.max(0, s + UP(this.castOffset, this.castKind, e.stats)) : s;
  }
  isCasting() {
    return !!this.casting;
  }
  aspects() {
    return ["dmg", "cd"];
  }
  speedKey() {
    return "projSpeed";
  }
  dmgRiderValue(e = 0) {
    const dmgRider = this.dmgRider;
    return dmgRider ? Math.min(dmgRider.max, (this.effUp[k0] ?? 0) + e) : 0;
  }
  dmgRiderStep(e) {
    var a;
    return ((a = this.dmgRider) == null ? undefined : a.byRarity[e]) ?? 0;
  }
  dmgRiderText(e = 0) {
    const dmgRider = this.dmgRider;
    return dmgRider
      ? `${translate(dmgRider.label)}: ${kh({ label: dmgRider.label, fmt: dmgRider.fmt }, this.dmgRiderValue(e))}`
      : "";
  }
  countCardCap() {
    return null;
  }
  pulseRoom() {
    return 1 / 0;
  }
  targetCardCap() {
    return null;
  }
  targetCardMax() {
    return this.cardsGive("targets")
      ? (this.targetCardCap() ?? Ew("targets"))
      : this.countUnit() === "objetivo" && this.cardsGive("count")
        ? (this.countCardCap() ?? Rw) * this.countStep
        : 0;
  }
  countUnit() {
    return "proyectil";
  }
  areaIsReach() {
    return false;
  }
  eff(e) {
    const effect = this.effects.find((effect2) => effect2.key === e);
    return effect ? this.effAt(effect, this.effCount(e)) : 0;
  }
  effCount(e) {
    let a = this.effUp[e] ?? 0;
    if (this.effPeers) for (let o = 0; o < this.effPeers.length; o++) a += this.effPeers[o].effUp[e] ?? 0;
    return a;
  }
  effAt(e, a) {
    const o = e.step * a,
      s = e.base + (e.key === "poison" ? _u(o, Ap.poison) : o);
    return e.max === undefined ? s : Math.min(e.max, s);
  }
  upgradeAspects() {
    const aspects = HU[this.type].aspects;
    return this.aspects().filter((a) => aspects.includes(a));
  }
  rollUpgrade(e) {
    const a = XP(),
      o = this.pierceRoom(e),
      s = qw.includes(this.id),
      n = e == null ? undefined : e.upBanned.get(this.id);
    if (a < ml) return this.withDmgSpeed(this.rollPart(a, undefined, false, o, s, n, e));
    const r = this.rollPart(zU, undefined, true, o, s, n, e);
    if (!r) return null;
    const i = this.rollPart(TU, r, true, r.aspect === "pierce" ? o - r.amount : o, s, n, e);
    return this.withDmgSpeed(i ? { ...r, rarity: ml, parts: [r, i] } : { ...r, rarity: ml });
  }
  rollTower(e, a) {
    return this.withDmgSpeed(
      this.rollPart(
        e,
        undefined,
        false,
        this.pierceRoom(a),
        qw.includes(this.id),
        a == null ? undefined : a.upBanned.get(this.id),
        a,
      ),
    );
  }
  withDmgSpeed(e) {
    if (!e || !this.dmgSpeed) return e;
    const parts = e.parts ?? [e],
      o = [];
    let s = Ew("speed") - this.up.speed;
    for (const n of parts) {
      if (n.aspect !== "dmg" || s <= 1e-9) continue;
      const r = Math.min(s, qU(n.rarity));
      s -= r;
      o.push({ aspect: "speed", rarity: n.rarity, amount: r });
    }
    return o.length ? { ...e, parts: [...parts, ...o] } : e;
  }
  pierceRoom(e) {
    return 1 / 0;
  }
  areaFixed(e) {
    return false;
  }
  countLeft() {
    if (UU.includes(this.id)) return 0;
    const e = this.countCardCap();
    return e !== null
      ? e - this.up.count / this.countStep
      : zw.includes(this.countUnit())
        ? 0
        : this.countUnit() === "objetivo"
          ? Rw - this.up.count / this.countStep
          : VU.includes(this.countUnit())
            ? Math.min(GU, this.pulseRoom()) - this.up.count / this.countStep
            : Tw.includes(this.id)
              ? NU - this.up.count / this.countStep
              : 1 / 0;
  }
  rollPart(e, a, o = false, s = 1 / 0, n = false, r, i) {
    var v;
    const l = this.effects.filter(
        (effect) =>
          (!effect.when || (!!i && effect.when(i))) &&
          (effect.max === undefined || this.eff(effect.key) < effect.max - 1e-9) &&
          !(r != null && r.has(`effect:${effect.key}`)),
      ),
      d = this.countLeft(),
      c = d <= 0 || (o && d < 1 / 0),
      u = Tw.includes(this.id),
      m = this.upgradeAspects().filter(
        (g) =>
          !(c && g === "count") &&
          !(n && g === "dmg") &&
          !(o && u && g === "targets") &&
          !(r != null && r.has(g)) &&
          !(g === "area" && this.areaFixed(i)),
      ),
      h = m.length + l.length;
    if (!h) return null;
    if (nextRandom() * h < l.length) {
      const g = l[Math.floor(nextRandom() * l.length)],
        b = ((v = g.byRarity) == null ? undefined : v[e]) ?? (g.int ? YP(e) : w1[e].mult),
        amount = (a == null ? undefined : a.aspect) === "effect" && a.effect === g.key ? a.amount : 0,
        y = this.effAt(g, this.effCount(g.key) + amount + b);
      return {
        aspect: "effect",
        effect: g.key,
        rarity: e,
        amount: b,
        text: `${translate(g.label)}: ${kh(g, y)}`,
      };
    }
    const p = a && a.aspect !== "effect" ? { ...this.up, [a.aspect]: this.up[a.aspect] + a.amount } : this.up,
      f = DU(m, p, e, s, this.targetCardCap());
    return f
      ? f.aspect === "count" && d < 1 / 0
        ? { ...f, rarity: Cw, amount: this.countStep }
        : f.aspect === "targets" && u
          ? { ...f, rarity: Cw, amount: 1 }
          : f.aspect === "count" && this.countStep !== 1
            ? { ...f, amount: f.amount * this.countStep }
            : f
      : null;
  }
  localUpgrade(e) {
    const a = (r, i) => {
      const effect =
        r.aspect === "effect" ? this.effects.find((effect2) => effect2.key === r.effect) : undefined;
      return effect
        ? {
            ...r,
            text: `${translate(effect.label)}: ${kh(effect, this.effAt(effect, this.effCount(effect.key) + i + r.amount))}`,
          }
        : r;
    };
    if (!e.parts) return a(e, 0);
    const [o, s] = e.parts,
      n = [
        a(o, 0),
        ...(s ? [a(s, o.aspect === "effect" && s.effect === o.effect ? o.amount : 0)] : []),
        ...e.parts.slice(2),
      ];
    return { ...e, parts: n };
  }
  applyUpgrade(e) {
    this.rank++;
    for (const a of e.parts ?? [e]) {
      if (a.aspect === "effect" && a.effect) {
        this.effUp[a.effect] = (this.effUp[a.effect] ?? 0) + a.amount;
      } else {
        this.up[a.aspect] += a.amount;
      }
      this.history.push({
        text: zd(a, this.countUnit(), this.speedKey(), this.durNote),
        rarity: e.rarity,
        aspect: a.aspect,
        effect: a.effect,
      });
    }
    if (this.dmgRider && (e.parts ?? [e]).some((a) => a.aspect === "dmg")) {
      this.effUp[k0] = (this.effUp[k0] ?? 0) + this.dmgRiderStep(e.rarity);
    }
  }
  upgradeSummary(e, a = true) {
    const map = new Map();
    for (const r of this.history) {
      if (!a && r.aspect === "effect") continue;
      const i = r.aspect === "effect" ? `effect:${r.effect}` : r.aspect;
      map.set(i, Math.max(map.get(i) ?? 0, r.rarity));
    }
    const s = [...map.keys()],
      n = {
        dmg: e.dmg,
        cd: e.cd,
        count: e.count,
        area: e.area,
        pierce: e.pierce,
        speed: e.speed,
        duration: e.duration,
      };
    for (const [key, value] of Object.entries(n)) {
      if (value && !map.has(key)) {
        s.push(key);
      }
    }
    return s.map((r) => {
      if (r.startsWith("effect:")) {
        const effect = this.effects.find((effect2) => effect2.key === r.slice(7));
        return {
          text: effect
            ? `${translate(effect.label)}: +${kh(effect, this.eff(effect.key) - effect.base)}`
            : translate("Efecto más fuerte"),
          rarity: map.get(r) ?? -1,
        };
      }
      const i = r,
        d = (n[i] ?? 0) + Xb(i, this.up[i]),
        c = zd({ aspect: i, amount: d }, this.countUnit(), this.speedKey(), this.durNote),
        u = i === "dmg" && this.dmgRiderValue() > 0 ? this.dmgRiderText() : "";
      return { text: u ? `${c} · ${u}` : c, rarity: map.get(r) ?? -1 };
    });
  }
  usesTargetCharge() {
    return !this.has("basic") && this.type !== "buff" && this.type !== "orbit" && !jU.has(this.id);
  }
  towerExtra(e) {
    const ext = e.stats.ext,
      towerTargets = ext.towerTargets ?? 0,
      towerProj = ext.towerProj ?? 0,
      towerRepeat = ext.towerRepeat ?? 0,
      towerPierce = ext.towerPierce ?? 0;
    if (!towerTargets && !towerProj && !towerRepeat && !towerPierce) return BU;
    const i = this.aspects(),
      l = this.countUnit(),
      d =
        l === "objetivo"
          ? towerTargets
          : l === "carga" || zw.includes(l)
            ? 0
            : l === "proyectil" || l === "flecha"
              ? towerProj
              : towerRepeat;
    return {
      count: i.includes("count") ? d : 0,
      targets: i.includes("targets") ? towerTargets : 0,
      pierce: i.includes("pierce") ? towerPierce : 0,
    };
  }
  areaRaw(e) {
    return e.stats.areaRun + e.skillMod(this.id).areaRun + e.sharedUpgrades(this).up.area;
  }
  mod(e) {
    const a = e.skillMod(this.id),
      o = e.sharedUpgrades(this).up,
      s = this.usesTargetCharge() && e.buffValue("targets") > 0,
      n = (this.has("basic") && this.mirrorMult === 1 && e.buffValue("shadowBasic")) || 1,
      r = this.rush * this.rushStep,
      i =
        (1 + a.dmg + _u(o.dmg, Ap.dmg)) *
          (1 + r) *
          this.power(e) *
          this.dmgScale *
          (s ? 1 + e.chargeDmg : 1) *
          this.mirrorMult *
          n -
        1,
      l = this.towerExtra(e),
      d = { ...a.hit, src: this.id };
    if (n > 1) {
      d.shadowBasic = true;
    }
    return {
      dmg: i,
      cd: a.cd + r + _u(o.cd, Ap.cd),
      count: a.count + o.count + (s ? 1 : 0) + l.count,
      cast: a.cast,
      double: a.double,
      bolts: a.bolts,
      targets: a.targets + l.targets,
      area: MU(e.stats, a.area - a.areaRun, a.areaRun + o.area),
      areaRun: 0,
      reach: a.reach + o.reach,
      pierce: a.pierce + o.pierce + l.pierce,
      speed: a.speed + o.speed,
      duration: a.duration + o.duration,
      splash: a.splash,
      splashR: a.splashR,
      cone: Math.min(1, a.cone),
      hit: d,
    };
  }
  finalCooldown(e) {
    var o;
    const a = kr.skills.includes(this.id) ? e.buffValue("adrenaline") / 100 : 0;
    return (
      (this.cdBase ?? this.cooldown()) *
      sf(e.stats.haste + this.mod(e).cd + e.buffValue("haste") / 100 + a) *
      (((o = e.endless) == null ? undefined : o.cdMult) ?? 1)
    );
  }
  tickRush(e, a) {
    const o = a.runItems.deityLevel(this.id);
    if (o) {
      if (!(this.rush && (this.rushLeft -= e) > 0)) {
        this.rush = this.rush >= Cr.max ? 1 : this.rush + 1;
        this.rushLeft += Cr.secs;
        if (this.rushLeft <= 0) {
          this.rushLeft = Cr.secs;
        }
        this.rushStep = Pp(o);
        this.heat = Math.max(0, this.rush - zG + 1);
        a.addChargeBuff("basicRush", this.rush * this.rushStep, this.id, Cr.max * this.rushStep, this.rush);
      }
    }
  }
  cdFraction() {
    return this.waiting || this.cdTotal <= 0 ? 0 : Math.max(0, Math.min(1, this.timer / this.cdTotal));
  }
  startCooldown(e) {
    if (this.usesTargetCharge() && e.spendBuff("targets") && e.chargeDmg > 0) {
      groundRing(e, e.player, 80, 16738858, 380);
    }
    this.timer = this.cdTotal = this.finalCooldown(e) + this.cdExtra;
    this.cdExtra = 0;
    this.waiting = false;
    this.casts++;
  }
  update(e, a) {
    if (!On(this)) return this.step(e, a);
    this.tickRush(e, a);
    rr.v = this.heat;
    try {
      this.step(e, a);
    } finally {
      rr.v = 0;
    }
  }
  step(e, a) {
    if (
      (this.echo && (this.echo.left -= e) <= 0 && this.fireEcho(a),
      !(!this.casting && ((this.timer -= e), this.timer > 0)))
    ) {
      a.aimer = On(this) ? null : this;
      try {
        if (this.casting) return this.tickCast(e, a);
        if (this.finalCastTime(a) > 0) return this.beginCast(a);
        if (this.release(a)) {
          if (a.aimer) {
            a.claim(this, this.shot, this.claimHold());
          }
          this.startCooldown(a);
        } else {
          this.idle();
        }
      } finally {
        a.aimer = null;
      }
    }
  }
  release(e, a) {
    if (((this.shot = a), !this.fire(e, a))) return false;
    for (const n of hooks.cast) n(e, this);
    if (e.stats.sonicBlow > 0 && kr.skills.includes(this.id)) {
      e.addBuff("adrenaline", kr.haste, kr.seconds, "bs_adrenaline");
    }
    const o = this.type !== "buff" && this.type !== "orbit" && !this.noRepeat,
      s = o && !On(this) && e.spendBuff("windWalk");
    if (o && (s || nextRandom() < e.stats.doubleChance + this.mod(e).double)) {
      this.echo = { left: XU, aim: this.shot };
    }
    e.onSkillCast(this);
    if (e.stats.fireMirror > 0 && this.type !== "buff" && this.type !== "orbit" && e.isFire(this)) {
      this.fireMirror(e);
    }
    return true;
  }
  fireBoosted(e, a, o) {
    const shot = this.shot;
    this.mirrorMult = o;
    try {
      this.fire(e, a);
    } finally {
      this.mirrorMult = 1;
      this.shot = shot;
    }
  }
  fireMirror(e) {
    const shot = this.shot;
    let o = null;
    if ((shot == null ? undefined : shot.kind) === "enemy") {
      const s = Pr(shot),
        n = e
          .nearestEnemies(s.length + 16, 700)
          .filter((r) => !r.dead && !s.includes(r))
          .slice(0, s.length);
      if (n.length) {
        o = { kind: "enemy", e: n[0], all: n, only: true };
      }
    } else if ((shot == null ? undefined : shot.kind) === "ground") {
      const s = e.randomVisibleEnemies(24).find((n) => vecLength(n.x - shot.x, n.y - shot.y) > 160);
      if (s) {
        o = { kind: "ground", x: s.x, y: s.y, r: shot.r };
      }
    }
    if (o) {
      this.mirrorMult = e.stats.fireMirror;
      try {
        this.fire(e, o);
      } finally {
        this.mirrorMult = 1;
        this.shot = shot;
      }
    }
  }
  fireEcho(e) {
    const aim = this.echo.aim;
    if (((this.echo = null), (aim == null ? undefined : aim.kind) !== "enemy")) return void this.fire(e, aim);
    const o = this.echoAim(e, aim);
    if (o) {
      this.fire(e, o);
    }
  }
  echoAim(e, a) {
    const o = Pr(a).filter((s) => !s.dead);
    return o.length ? { kind: "enemy", e: o[0], all: o, only: true } : null;
  }
  idle() {
    this.timer = 0.15;
    this.waiting = true;
  }
  beginCast(e) {
    const a = this.aim(e);
    if (!a) return this.idle();
    const o = this.finalCastTime(e);
    if (e.aimer) {
      e.claim(this, a, o);
    }
    const s = { aim: a, progress: 0, done: false };
    this.casting = { st: s, left: o, total: o };
    e.casts.push(s);
    if (a.kind === "enemy") {
      Zo(e, a.e.x, a.e.y);
    }
    e.player.cast();
    audio.play("ef_beginspell", 0.3, 2);
    IG(e, s, o * 1e3, this.element);
  }
  tickCast(e, a) {
    const casting = this.casting;
    if (
      ((casting.left -= e),
      (casting.st.progress = Math.min(1, 1 - casting.left / casting.total)),
      casting.st.aim.kind === "enemy" && Pr(casting.st.aim).some((s) => s.dead))
    ) {
      const s = Pr(casting.st.aim).filter((r) => !r.dead),
        n = s.length ? { kind: "enemy", e: s[0], all: s } : this.aim(a);
      if (!n) return this.endCast(a, false);
      casting.st.aim = n;
    }
    if (casting.left <= 0) {
      this.endCast(a, true);
    }
  }
  clearScene(e) {
    this.echo = null;
    if (this.casting) {
      this.endCast(e, false);
    }
  }
  endCast(e, a) {
    const casting = this.casting;
    casting.st.done = true;
    this.casting = null;
    e.casts.splice(e.casts.indexOf(casting.st), 1);
    if (a && this.release(e, casting.st.aim)) {
      if (e.aimer) {
        e.claim(this, this.shot, this.claimHold());
      }
      this.startCooldown(e);
    } else {
      this.idle();
    }
  }
  saveState() {
    return {
      id: this.id,
      level: this.level,
      rank: this.rank,
      up: { ...this.up },
      effUp: { ...this.effUp },
      history: [...this.history],
    };
  }
  loadState(e) {
    this.level = e.level;
    this.rank = e.rank;
    this.up = { ...this.up, ...e.up };
    this.effUp = { ...e.effUp };
    this.history = [...e.history];
  }
  onPlayerHit(e, a) {}
  onLowHp(e) {
    return false;
  }
  destroy(e) {}
}
const XU = 0.2;
function Bf(t, e, a) {
  const o = e ? Pr(e).filter((s) => !s.dead) : [];
  return (e == null ? undefined : e.kind) === "enemy" && e.only
    ? o
    : o.length
      ? [...o, ...t.filter((s) => !o.includes(s))].slice(0, Math.max(1, a))
      : t;
}
function xn(t) {
  return t.length ? { kind: "enemy", e: t[0], all: t } : null;
}
function On(t) {
  return t.id.startsWith("atk_");
}
function Hr(t, e, a, o) {
  return On(e) ? t.nearestEnemies(a, o) : t.priorityEnemies(a, o);
}
function Qb(t, e, a) {
  return e * t.stats.reachMult * (1 + a.reach) + 30;
}
function Iu(t, e) {
  return e.splash > 0 && e.splashR > 0 ? e.splashR * PX_PER_METER * t.stats.areaMult * (1 + e.area) : 0;
}
function ZP(t, e, a, o, s = {}) {
  if (o <= 0 || a <= 0) return;
  groundRing(t, { x: e.x, y: e.y }, o, 16765562, 300);
  const n = { ...s, fromX: e.x, fromY: e.y, part: "Salpicadura" };
  for (const r of t.enemiesInRadius(e.x, e.y, o)) {
    if (r !== e) {
      t.damageEnemy(r, a, n);
    }
  }
}
const Dw = (8 * Math.PI) / 180;
const kr = { skills: ["fan_of_knives", "throw_stone", "sand_attack"], haste: 40, dmg: 0.35, seconds: 5 };
const JU = 90;
const ek = 22;
function Zb(game, e, a, o, s, n, r) {
  if (o <= 0) return;
  const player = game.player,
    l = detAtan2(e.y - player.y, e.x - player.x),
    d = (((r == null ? undefined : r.angle) ?? JU) / 2) * (Math.PI / 180),
    c = r ? r.fx(game, player.x, player.y, l, a, d) : Qu(game, player.x, player.y, l, a, d);
  if (c) {
    game.addFx(c);
  }
  const u = { ...s, fromX: player.x, fromY: player.y, part: r ? undefined : "Cono" };
  for (const m of game.enemiesInRadius(player.x, player.y, a)) {
    if (n.has(m) || m.dead) continue;
    let h = detAtan2(m.y - player.y, m.x - player.x) - l;
    h = detAtan2(detSin(h), detCos(h));
    if (!(Math.abs(h) > d + Math.min(0.6, ek / Math.max(1, vecLength(m.x - player.x, m.y - player.y))))) {
      n.add(m);
      game.damageEnemy(m, o, u);
    }
  }
}
function cc(t, e) {
  if (On(e)) {
    t.player.attack();
  } else {
    t.player.cast();
  }
}
function Zo(t, e, a) {
  const player = t.player;
  player.facingX = e - player.x;
  player.facingY = a - player.y;
  player.sprite.dir = yl(player.facingX, player.facingY);
}
function QU(t, e, a, o) {
  const s = Hr(t, e, 1, o);
  if (!s.length || a <= 1) return s;
  const player = t.player,
    r = t.nearestEnemies(40, o).filter((c) => c !== s[0]),
    i = [s[0]],
    l = (c) => detAtan2(c.y - player.y, c.x - player.x),
    d = (c, u) => Math.abs(detAtan2(detSin(c - u), detCos(c - u)));
  for (; i.length < a && r.length; ) {
    let c = 0,
      u = -1;
    r.forEach((m, h) => {
      const p = Math.min(...i.map((f) => d(l(m), l(f))));
      if (p > u) {
        [c, u] = [h, p];
      }
    });
    i.push(r.splice(c, 1)[0]);
  }
  return i;
}
const ak = 99;
const ZU = 8;
const tk = 0.75;
const e8 = 0.2;
function a8(t, e) {
  if (t >= ak) return t;
  const a = t > 0 ? 1 : 0;
  let o = a;
  const s = Math.min(tk, e);
  for (; o < a + ZU && nextRandom() < s; ) o++;
  return o;
}
const t8 = (t) => (t === "활" ? e8 : 0);
function o8(t) {
  var e;
  return t8((e = t.loadout.weapon) == null ? undefined : e.wtype);
}
class ConfiguredSkill extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    this.cfg = o;
  }
  countCardCap() {
    return this.cfg.countCards ?? null;
  }
  targetCardCap() {
    return this.cfg.targetCards ?? null;
  }
  pierceChance(a, o = this.mod(a)) {
    return o.pierce + a.buffValue("trueSightPierce") + o8(a) + a.stats.pierceChance;
  }
  pierceRoom(a) {
    return a ? tk - (this.pierceChance(a) - a.buffValue("trueSightPierce")) : 1 / 0;
  }
  aspects() {
    return this.cfg.aspects
      ? this.cfg.aspects
      : [
          "dmg",
          "cd",
          "count",
          ...(this.cfg.aim === "ring" ? [] : ["targets"]),
          ...(this.piercesAll() ? [] : ["pierce"]),
          "speed",
          ...(this.has("pierce") ? ["area"] : []),
        ];
  }
  piercesAll() {
    var a, o;
    return (((o = (a = this.cfg).pierce) == null ? undefined : o.call(a, 1)) ?? 0) >= ak;
  }
  targetInfo() {
    return this.cfg.aim === "ring"
      ? "area"
      : this.piercesAll()
        ? "pierce"
        : { n: 1, grows: this.cardsGive("targets") };
  }
  cooldown() {
    return this.cfg.cd(this.level);
  }
  count(a) {
    return Math.max(1, Math.round(this.cfg.count(this.level))) + a.stats.extraProjectiles + this.mod(a).count;
  }
  targets(a) {
    return 1 + this.up.targets + this.mod(a).targets;
  }
  aim(a) {
    const range = this.cfg.range ?? 600;
    return this.cfg.aim === "ring"
      ? a.nearestEnemy(range)
        ? { kind: "self", r: 0 }
        : null
      : xn(Hr(a, this, this.targets(a), range));
  }
  fire(game, o) {
    var x, y, M, w;
    const cfg = this.cfg,
      level = this.level,
      r = this.mod(game),
      i = this.count(game),
      range = cfg.range ?? 600,
      player = game.player,
      c = [],
      u = ((x = cfg.bossMain) == null ? undefined : x.call(cfg)) ?? 1,
      m = ((y = cfg.bossExtra) == null ? undefined : y.call(cfg)) ?? 1,
      h = cfg.aim !== "ring" && !!((M = cfg.ringWhen) != null && M.call(cfg, game));
    if (cfg.aim === "ring" || h) {
      if (!game.nearestEnemy(range)) return false;
      const C = h ? i * this.targets(game) : i,
        E = nextRandom() * Math.PI * 2;
      for (let A = 0; A < C; A++) c.push({ a: E + (A / C) * Math.PI * 2, k: h ? 0 : A });
    } else {
      const C = this.targets(game),
        E = Bf(cfg.cover ? QU(game, this, C, range) : Hr(game, this, C, range), o, C);
      if (!E.length) return false;
      this.shot = xn(E) ?? undefined;
      Zo(game, E[0].x, E[0].y);
      if (!o && !On(this)) {
        Ju(game, E);
      }
      const spread = cfg.spread ?? 0.12;
      for (const S of E) {
        const k = Math.max(40, vecLength(S.x - player.x, S.y - player.y));
        let q = i > 1 ? (cfg.cover ? spread : Math.min(spread, $b(24 / (i - 1) / k))) : 0;
        const R = i > 1 && (On(this) || !!cfg.openFan) && Dw > q;
        if (R) {
          q = Dw;
        }
        const I = R && i % 2 === 0 ? $b(12 / k) : -1;
        for (let H = 0; H < i; H++) {
          const j = H - (i - 1) / 2,
            G = I >= 0 ? Math.sign(j) * (I + (Math.abs(j) - 0.5) * q) : j * q;
          c.push({ x: S.x, y: S.y - 30, a: G, k: H, t: u !== 1 && S.def.boss ? S : undefined });
        }
      }
    }
    if ((cc(game, this), cfg.sound && !cfg.windup && audio.play(cfg.sound, 0.35, 3), cfg.castFx)) {
      const C = cfg.castFx(game, player.x, player.y);
      if (C) {
        game.addFx(C);
      }
    }
    const p = cfg.dmg(level) * (1 + r.dmg),
      f = mergeSkillCfg(((w = cfg.hit) == null ? undefined : w.call(cfg, level, this)) ?? {}, r.hit);
    if (this.id === game.basicAttack) {
      f.volley = ++WU;
    }
    const set = cfg.repeatHit !== undefined ? new Set() : undefined,
      g = cfg.speed * game.stats.projSpeedMult * (1 + r.speed),
      b = this.has("pierce") ? game.stats.areaMult * (1 + r.area) : 1;
    c.forEach((C) => {
      const E = cfg.windup && cfg.model ? this.formModel(game, cfg, C, b) : null,
        A = () => {
          var j, G, N, W, ne, pe;
          const k = E ? E.x : game.player.x,
            q = E ? E.y - 30 : game.player.y - 35;
          if (E) {
            if ((G = (j = E.model).form) != null) {
              G.call(j, 1);
            }
            if (cfg.sound) {
              audio.play(cfg.sound, 0.35, 3);
            }
          }
          const R = C.x === undefined ? C.a : detAtan2(C.y - q, C.x - k) + C.a,
            I = C.x === undefined ? 0 : vecLength(C.x - k, C.y - q),
            H = cfg.view(R);
          H.scale.set(H.scale.x * b, H.scale.y * b);
          game.addProjectile(
            new FP(H, k, q, detCos(R) * g, detSin(R) * g, p, {
              aimDist: I,
              aimX: C.x === undefined ? undefined : k + detCos(R) * I,
              aimY: C.x === undefined ? undefined : q + detSin(R) * I,
              pierce: a8(cfg.pierce ? Math.round(cfg.pierce(level)) : 0, this.pierceChance(game, r)),
              pierceMult: ((N = cfg.pierceHit) == null ? undefined : N.call(cfg, game)) ?? 1,
              lastMult: ((W = cfg.lastHit) == null ? undefined : W.call(cfg, game)) ?? 1,
              castHit: set,
              repeatMult: cfg.repeatHit ?? 1,
              bossTarget: C.t,
              bossTargetMult: u,
              bossExtraMult: C.k > 0 ? m : 1,
              rampPerHit: ((ne = cfg.rampHit) == null ? undefined : ne.call(cfg, game)) ?? 0,
              splash: r.splash > 0 ? { pct: r.splash, r: Iu(game, r) } : undefined,
              life: (cfg.life ?? 1.6) * (cfg.reach ? ((1 + r.reach) * cfg.speed) / g : 1),
              surge: !!cfg.surge,
              drag: f.drag ?? 0,
              vortex: f.vortex ?? 0,
              holy: f.holyTrail ?? 0,
              model: E ? E.model : (pe = cfg.model) == null ? undefined : pe.call(cfg, game, b),
              radius: (cfg.radius ?? 12) * b,
              spin: cfg.spin ?? 0,
              orient: cfg.orient === undefined ? 0 : cfg.orient,
              returns: !!cfg.returns,
              sound: cfg.hitSound ?? "",
              hitOpts: f,
              hitFx: cfg.hitFx,
            }),
          );
        },
        S = (cfg.windup ?? 0) + (cfg.stagger && C.k > 0 ? C.k * cfg.stagger : 0);
      if (S > 0) {
        game.schedule(S, A);
      } else {
        A();
      }
    });
    return true;
  }
  formModel(game, o, s, n) {
    const r = o.model(game, n),
      i = { model: r, x: game.player.x, y: game.player.y },
      l = (o.windup ?? 0) * 1e3,
      formAt = o.formAt ?? 34;
    let c = 0;
    const u = (m) => {
      var b;
      const player = game.player,
        p = s.x === undefined ? s.a : detAtan2(s.y + 5 - player.y, s.x - player.x) + s.a,
        f = Math.min(1, c / l),
        v = Math.max(0, (f - fu) / (1 - fu)),
        g = 12 * (1 - (1 - v) * (1 - v));
      i.x = player.x + detCos(p) * (formAt - g);
      i.y = player.y + detSin(p) * (formAt - g);
      if ((b = r.form) != null) {
        b.call(r, f);
      }
      r.update(i.x, i.y, p, m / 1e3, Math.min(1, f * 4));
    };
    u(0);
    game.addFx({
      view: new Container(),
      update(m) {
        c += m;
        return c >= l ? true : (u(m), false);
      },
    });
    return i;
  }
}
const s8 = ["dmg", "cd", "reach", "count"];
const n8 = ["dmg", "cd", "count"];
const Th = { range: 600, speed: 700, life: 1.1, radius: 10 };
class StrikeSkill extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    __publicField(this, "bowShot", null);
    __publicField(this, "firedBow", false);
    this.cfg = o;
  }
  shoots(a) {
    var o;
    return (
      !!this.cfg.bow && (this.bowShot ?? ((o = a.loadout.weapon) == null ? undefined : o.wtype) === "활")
    );
  }
  aspects() {
    return this.cfg.cone
      ? this.cfg.coneByReach
        ? ["dmg", "cd", "reach", "count"]
        : ["dmg", "cd", "area"]
      : this.cfg.bow && this.bowShot
        ? n8
        : s8;
  }
  countUnit() {
    return "objetivo";
  }
  countCardCap() {
    return On(this) ? OU : null;
  }
  areaIsReach() {
    return true;
  }
  targetInfo() {
    return this.cfg.cone ? "area" : { n: 1, grows: this.cardsGive("count") };
  }
  hitDamage(a) {
    return this.cfg.dmg(this.level) * (1 + this.mod(a).dmg);
  }
  hitOpts(a) {
    var o, s;
    return {
      ...mergeSkillCfg(
        ((s = (o = this.cfg).hit) == null ? undefined : s.call(o, this.level, this)) ?? {},
        this.mod(a).hit,
      ),
      power: this.power(a),
      poisonX: this.poisonX(a),
    };
  }
  cooldown() {
    return this.cfg.cd(this.level);
  }
  reach(a) {
    if (this.shoots(a)) return Th.range;
    const o = this.mod(a);
    return Qb(
      a,
      this.cfg.range(this.level),
      this.cfg.cone && !this.cfg.coneByReach ? { ...o, reach: o.reach + o.area } : o,
    );
  }
  targets(a) {
    const o = this.mod(a);
    return 1 + o.count + o.targets;
  }
  pick(a, o) {
    const cfg = this.cfg,
      n = this.mod(a),
      r = this.reach(a);
    if (!(o > 1 && n.cone > 0 && cfg.slam)) return Hr(a, this, o, r);
    const i = Hr(a, this, 1, r)[0];
    if (!i) return [];
    const l = cfg.slam.r * a.stats.areaMult * (1 + n.area);
    return r8(a, i, o, r, l);
  }
  aim(a) {
    return xn(this.pick(a, this.targets(a)));
  }
  fire(game, o) {
    var p, f;
    const cfg = this.cfg,
      level = this.level,
      r = this.mod(game),
      i = this.targets(game),
      l = Bf(this.pick(game, i), o, i);
    if (!l.length) return false;
    this.shot = xn(l) ?? undefined;
    const player = game.player;
    Zo(game, l[0].x, l[0].y);
    cc(game, this);
    if (!o && !On(this)) {
      Ju(game, l);
    }
    const c = cfg.dmg(level) * (1 + r.dmg),
      u = {
        ...mergeSkillCfg(((p = cfg.hit) == null ? undefined : p.call(cfg, level, this)) ?? {}, r.hit),
        power: this.power(game),
        poisonX: this.poisonX(game),
      };
    if (((this.firedBow = this.shoots(game)), this.firedBow)) {
      this.shootArrows(game, l, c, u, r);
      return true;
    }
    if (cfg.sound) {
      audio.play(cfg.sound, 0.45, 3);
    }
    const set = new Set(l),
      h = r.cone > 0 && !cfg.cone && !cfg.slam && On(this) ? c * (1 + ok) : c;
    for (const v of l) {
      if (v.dead) continue;
      const g = (f = cfg.fx) == null ? undefined : f.call(cfg, game, v);
      if (g) {
        game.addFx(g);
      }
      game.damageEnemy(v, h, { knock: 40, fromX: player.x, fromY: player.y, ...u });
      if (cfg.cone) {
        Zb(game, v, this.reach(game), c * Math.max(cfg.cone.pct, r.cone), { knock: 40, ...u }, set, cfg.cone);
      } else {
        if (r.cone > 0 && cfg.slam) {
          i8(
            game,
            v,
            cfg.slam.r * game.stats.areaMult * (1 + r.area),
            c * r.cone,
            { knock: 40, ...u },
            set,
            cfg.slam.fx,
          );
        } else {
          if (r.cone > 0) {
            Zb(game, v, this.reach(game), c * r.cone, { knock: 40, ...u }, set);
          }
        }
      }
      ZP(game, v, c * r.splash, Iu(game, r), u);
    }
    return true;
  }
  shootArrows(a, o, s, n, r) {
    const player = a.player;
    if (this.cfg.sound) {
      audio.play(this.cfg.sound, 0.45, 3);
    }
    const l = player.x,
      d = player.y - 35,
      c = Th.speed * a.stats.projSpeedMult,
      u = r.splash > 0 ? { pct: r.splash, r: Iu(a, r) } : undefined;
    for (const m of o) {
      const h = m.x,
        p = m.y - 30,
        f = detAtan2(p - d, h - l);
      a.addProjectile(
        new FP(new Container(), l, d, detCos(f) * c, detSin(f) * c, s, {
          aimDist: vecLength(h - l, p - d),
          aimX: h,
          aimY: p,
          splash: u,
          life: Th.life,
          radius: Th.radius,
          model: this.cfg.bow.model(a),
          orient: null,
          sound: "hit_arrow",
          hitOpts: { knock: 40, ...n },
        }),
      );
    }
  }
}
const ok = 0.6;
const Cr = { step: 0.05, perRank: 0.01, max: 10, secs: 3 };
const Pp = (t) => Cr.step + Cr.perRank * Math.max(0, t - 1);
function r8(t, e, a, o, s) {
  const player = t.player,
    r = t.enemiesInRadius(player.x, player.y, o).filter((c) => !c.dead),
    map = new Map(r.map((c) => [c, t.enemiesInRadius(c.x, c.y, s).filter((u) => !u.dead)])),
    l = [e],
    set = new Set(map.get(e) ?? t.enemiesInRadius(e.x, e.y, s));
  for (set.add(e); l.length < a; ) {
    let c = null,
      u = -1,
      m = -1;
    for (const h of r) {
      if (l.includes(h)) continue;
      const p = (map.get(h) ?? []).reduce((v, g) => v + (set.has(g) ? 0 : 1), 0),
        f = Math.min(...l.map((v) => vecLength(v.x - h.x, v.y - h.y)));
      if (p > u || (p === u && f > m)) {
        c = h;
        u = p;
        m = f;
      }
    }
    if (!c) break;
    l.push(c);
    for (const h of map.get(c) ?? []) set.add(h);
  }
  return l;
}
function i8(game, e, a, o, s, n, r) {
  const i = r(game, e.x, e.y, a);
  if ((i && game.addFx(i), o <= 0)) return;
  const l = { ...s, fromX: e.x, fromY: e.y };
  for (const d of game.enemiesInRadius(e.x, e.y, a)) {
    if (!(n.has(d) || d.dead)) {
      n.add(d);
      game.damageEnemy(d, o, l);
    }
  }
}

export {
  $U as $U_2,
  Bf as Bf_2,
  ConfiguredSkill,
  Cr,
  Hr,
  Iu,
  JU,
  KU as KU_2,
  Lw,
  On,
  Pp as Pp_2,
  QP,
  Qb as Qb_2,
  Skill,
  StrikeSkill,
  YU,
  ZP,
  Zb,
  Zo as Zo_2,
  cc as cc_2,
  ek,
  kr,
  mergeSkillCfg,
  ok,
  t8 as t8_2,
  tk,
  xn as xn_2,
};
