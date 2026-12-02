import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Ri, itemDisplayName, kn } from "../itens/refino.js";
import { ml } from "../interface/escolha-de-cartas.js";
import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { TILE, assets, itemIconUrl, zu } from "../motor/recursos.js";
import { PX_PER_METER, QH, TE, ZH, cameraRig } from "../motor/camera.js";
import { translate } from "../i18n/traducao.js";
import { Er } from "../motor/cena.js";
import { SheetSprite, yl } from "../motor/sprite-animado.js";
import { jobInfo, jobName, promotionsFor } from "../dados/classes.js";
import { MONSTERS } from "../dados/monstros.js";
import { EQUIP_SLOTS, ITEMS, OX } from "../dados/itens.js";
import { Pd, iJ } from "../motor/sprite-de-personagem.js";
import { cJ, mJ } from "../entidades/atores.js";
import { QUALITIES, qualityColor } from "../itens/qualidades.js";
import { f8_2, fxTexture } from "../dados/atributos.js";
import { LQ } from "../talentos/arvores.js";

function i8(a) {
  var i;
  const e = ITEMS[a.id],
    t = { itemId: a.id, quality: a.quality, affixes: a.affixes, ilvl: a.ilvl, tier: a.tier },
    s = kn(t),
    n = [s.atk ? `+${s.atk} ATK` : "", s.matk ? `+${s.matk} MATK` : "", s.def ? `DEF ${s.def}` : ""]
      .filter(Boolean)
      .join(" · "),
    o =
      (e == null ? undefined : e.slot) === "weapon"
        ? LQ(e.wtype ?? "")
        : translate(
            ((i = EQUIP_SLOTS.find((equipSlot) => equipSlot.gear === (e == null ? undefined : e.slot))) ==
            null
              ? undefined
              : i.name) ?? "",
          );
  return {
    color: qualityColor(a.quality),
    icon: itemIconUrl(a.id),
    badge: QUALITIES[a.quality].name,
    name: itemDisplayName(t),
    sub: o.charAt(0).toUpperCase() + o.slice(1),
    lines: [
      n,
      ...OX(Ri(t)),
      a.unid ? translate("Sin identificar: sus propiedades se revelan al terminar") : "",
    ].filter(Boolean),
  };
}
function vA(a) {
  return new Promise((e) =>
    ml({
      title: translate("¡Recompensa!"),
      subtitle: a.length > 1 ? translate("Elige una pieza") : translate("Historia superada"),
      hint: "",
      cards: a.map((t) => i8(t)),
      onPick: (t) => e(a[t]),
    }),
  );
}
function wA(a, e) {
  const t = promotionsFor(a.id);
  return new Promise((s) =>
    ml({
      title: translate("¡Ascenso de job!"),
      subtitle: translate("Elige tu 2nd job"),
      hint: "",
      cards: t.map((n) => ({
        color: "#7fb2ff",
        icon: assets.icons.get(`job_${n.id === "bard" && e === "f" ? "dancer" : n.id}`) ?? "",
        badge: translate("2nd job"),
        name: jobName(n, e),
        sub: translate("Desde {job}", { job: jobName(a, e) }),
        lines: [n.desc],
      })),
      onPick: (n) => s(t[n]),
    }),
  );
}
const HALF_CELL = TILE / 2;
const cellCenter = (a, e) => ({ x: (a + 0.5) * HALF_CELL, y: (e + 0.5) * HALF_CELL });
function cameraShot(a, e, t, s, n, o = 38) {
  return { eye: cellCenter(a, e), h: t, at: cellCenter(s, n), fov: o };
}
const byId = (a) => document.getElementById(a);
class Cc {
  constructor(e, t, s, n = "gunslinger") {
    __publicField(this, "p");
    __publicField(this, "hold", null);
    __publicField(this, "goal", null);
    this.sheets = e;
    this.p = new cJ(jobInfo(n), e);
    this.p.x = t;
    this.p.y = s;
  }
  get x() {
    return this.p.x;
  }
  get y() {
    return this.p.y;
  }
  face(e, t) {
    const dist = Math.hypot(e - this.p.x, t - this.p.y);
    if (dist > 0) {
      [this.p.facingX, this.p.facingY] = [(e - this.p.x) / dist, (t - this.p.y) / dist];
    }
  }
  update(e, t = 0, s = 0) {
    if (this.goal) {
      const goal = this.goal,
        dist = Math.hypot(goal.x - this.p.x, goal.y - this.p.y),
        i = goal.speed * e;
      if (dist <= i) {
        [this.p.x, this.p.y] = [goal.x, goal.y];
        this.goal = null;
        goal.done();
      } else {
        t = (goal.x - this.p.x) / dist;
        s = (goal.y - this.p.y) / dist;
        this.p.x += t * i;
        this.p.y += s * i;
      }
    }
    if (this.hold) {
      this.p.sprite.dir = yl(this.p.facingX, this.p.facingY);
      this.p.sprite.play(this.hold, this.hold !== "dead");
      this.p.sprite.update(e * 1e3);
      this.p.view.position.set(this.p.x, this.p.y);
      this.p.view.zIndex = this.p.y;
    } else {
      this.p.update(e, t, s);
    }
  }
}
class r8 {
  constructor(e, t, s, n = 1) {
    __publicField(this, "view", new Container());
    __publicField(this, "sprite");
    __publicField(this, "goal", null);
    __publicField(this, "fx", 0);
    __publicField(this, "fy", 1);
    this.x = t;
    this.y = s;
    const o = Er(new Graphics().ellipse(0, 0, 14, 5.5).fill({ color: 0, alpha: 0.3 }), "shadow", 0, 0.35);
    this.sprite = new SheetSprite(assets.sheet(e), "idle");
    this.sprite.scale.set(n);
    this.view.addChild(o, this.sprite);
    this.update(0);
  }
  face(e, t) {
    const dist = Math.hypot(e - this.x, t - this.y);
    if (dist > 0) {
      [this.fx, this.fy] = [(e - this.x) / dist, (t - this.y) / dist];
    }
  }
  swap(e) {
    this.sprite.sheet = assets.sheet(e);
    this.sprite.play("idle", true, true);
  }
  update(e) {
    if (this.goal) {
      const goal = this.goal,
        dist = Math.hypot(goal.x - this.x, goal.y - this.y),
        n = goal.speed * e;
      if (dist <= n) {
        [this.x, this.y] = [goal.x, goal.y];
        this.goal = null;
        goal.done();
      } else {
        this.face(goal.x, goal.y);
        this.x += ((goal.x - this.x) / dist) * n;
        this.y += ((goal.y - this.y) / dist) * n;
      }
    }
    this.sprite.dir = yl(this.fx, this.fy);
    this.sprite.update(e * 1e3);
    this.view.position.set(this.x, this.y);
    this.view.zIndex = this.y;
  }
}
class kA {
  constructor(game) {
    __publicField(this, "clock", 0);
    __publicField(this, "seed", 1592594996);
    __publicField(this, "loops", new Map());
    __publicField(this, "target", null);
    __publicField(this, "cleanup", []);
    __publicField(this, "waits", []);
    __publicField(this, "trail", []);
    __publicField(this, "route", null);
    __publicField(this, "routeAt", -1);
    __publicField(this, "sayDone", null);
    __publicField(this, "typing", null);
    __publicField(this, "fadeEl");
    __publicField(this, "playerView", null);
    __publicField(this, "curCam", null);
    __publicField(this, "faceSeq", 0);
    this.g = game;
    const t = h8();
    for (let o = 0; o < kS; o++) {
      const i = game.groundSprite(t, false, false);
      i.size = 1.1 * HALF_CELL;
      i.visible = false;
      this.trail.push(i);
    }
    const s = () => this.advance(),
      n = (ev) => {
        if (!(game.state !== "cutscene" || !this.sayDone)) {
          if (ev.key === " " || ev.key === "Enter" || ev.key === "Escape") {
            ev.preventDefault();
            s();
          }
        }
      };
    byId("story").addEventListener("pointerdown", s);
    window.addEventListener("keydown", n);
    this.fadeEl = document.createElement("div");
    this.fadeEl.id = "story-fade";
    document.body.appendChild(this.fadeEl);
    this.cleanup.push(() => {
      byId("story").removeEventListener("pointerdown", s);
      window.removeEventListener("keydown", n);
      this.fadeEl.remove();
    });
  }
  destroy() {
    this.cleanup.forEach((e) => e());
    for (const e of this.trail) e.dispose();
    p8();
  }
  onKill(e) {}
  walkable(e, t) {
    return this.g.walk ? this.g.walk.nearestWalkable(e, t) : [e, t];
  }
  rnd() {
    this.seed = (this.seed + 1831565813) >>> 0;
    let seed = this.seed;
    seed = Math.imul(seed ^ (seed >>> 15), seed | 1);
    seed ^= seed + Math.imul(seed ^ (seed >>> 7), seed | 61);
    return ((seed ^ (seed >>> 14)) >>> 0) / 4294967296;
  }
  cue(e, t = 0) {}
  update(e) {
    this.clock += e;
    for (let t = this.waits.length - 1; t >= 0; t--) {
      if (this.clock < this.waits[t].until) continue;
      this.waits.splice(t, 1)[0].done();
    }
    for (const t of this.loops.values()) {
      if (!(this.clock < t.next)) {
        t.next = this.clock + t.every;
        t.fn();
      }
    }
    if (this.typing) {
      this.typing.shown = Math.min(this.typing.text.length, this.typing.shown + e * 55);
      byId("story-text").textContent = this.typing.text.slice(0, Math.floor(this.typing.shown));
      if (this.typing.shown >= this.typing.text.length) {
        this.typing = null;
      }
    }
    this.step(e, this.g.state === "cutscene");
  }
  render() {
    var b;
    const e = this.g,
      target = this.target,
      walk = e.walk;
    for (const v of this.trail) v.visible = false;
    if (!target || e.state !== "playing" || !walk) return;
    const player = e.player;
    if (Math.hypot(target.x - player.x, target.y - player.y) < 3 * HALF_CELL) return;
    const o = `${target.x},${target.y}|${walk.warpsKey}`;
    if (((b = this.route) == null ? undefined : b.key) !== o && !this.planRoute(o)) return;
    let route = this.route;
    for (
      ;
      route.leg + 1 < route.legs.length &&
      Math.hypot(
        route.legs[route.leg + 1].pts[0].x - player.x,
        route.legs[route.leg + 1].pts[0].y - player.y,
      ) <
        5 * HALF_CELL;
    )
      route.leg++;
    let r = xS(route.legs[route.leg], player.x, player.y);
    if (r.dist > u8 * HALF_CELL || !walk.lineClear(player.x, player.y, r.x, r.y)) {
      if (this.clock - this.routeAt < 0.5 || !this.planRoute(o)) return;
      route = this.route;
      r = xS(route.legs[route.leg], player.x, player.y);
    }
    const { pts, len } = route.legs[route.leg],
      u = len[len.length - 1],
      h = d8 * HALF_CELL,
      m = (this.clock * 1.6 * HALF_CELL) % h,
      f = r.s + 1.2 * HALF_CELL,
      g = Math.min(u, r.s + c8 * HALF_CELL);
    let y = 1,
      p = 0;
    for (let v = Math.ceil((f - m) / h) * h + m; v <= g && p < kS; v += h) {
      for (; y < pts.length - 1 && len[y] < v; ) y++;
      const [x, k] = [pts[y - 1], pts[y]],
        M = (v - len[y - 1]) / Math.max(1, len[y] - len[y - 1]),
        E = this.trail[p++];
      E.visible = true;
      E.x = x.x + (k.x - x.x) * M;
      E.y = x.y + (k.y - x.y) * M;
      E.rotation = l8 * Math.atan2(k.y - x.y, k.x - x.x);
      E.alpha = 0.85 * Math.max(0, Math.min(1, (v - f) / h, (g - v) / (1.5 * h) + (g >= u ? 0.6 : 0)));
    }
  }
  planRoute(e) {
    const t = this.g,
      target = this.target;
    this.routeAt = this.clock;
    const n = t.walk.route(t.player.x, t.player.y, target.x, target.y);
    return n
      ? ((this.route = {
          key: e,
          leg: 0,
          legs: n.map((o) => {
            const i = [0];
            for (let r = 1; r < o.length; r++)
              i.push(i[r - 1] + Math.hypot(o[r].x - o[r - 1].x, o[r].y - o[r - 1].y));
            return { pts: o, len: i };
          }),
        }),
        true)
      : ((this.route = null), false);
  }
  begin() {
    if (this.g.state !== "cutscene") {
      this.g.clearCombatFx();
    }
    this.playerView ?? (this.playerView = { zoom: cameraRig.targetZoom, yaw: cameraRig.targetYaw });
    this.g.state = "cutscene";
    document.body.classList.add("cutscene");
    byId("story").classList.remove("hidden");
    byId("story").querySelector(".story-box").classList.add("hidden");
    byId("quest").classList.add("hidden");
  }
  end() {
    this.g.camFocus = null;
    this.loops.delete("cam");
    this.loops.delete("pan");
    cameraRig.rig = null;
    this.curCam = null;
    if (this.playerView) {
      cameraRig.targetZoom = this.playerView.zoom;
      cameraRig.targetYaw = this.playerView.yaw;
      this.playerView = null;
    }
    this.g.state = "playing";
    document.body.classList.remove("cutscene");
    byId("story").classList.add("hidden");
    if (this.target || byId("quest-text").textContent) {
      byId("quest").classList.remove("hidden");
    }
  }
  quest(e, t) {
    byId("quest-text").textContent = e;
    this.target = t;
    const questEl = byId("quest");
    if (this.g.state !== "cutscene") {
      questEl.classList.remove("hidden");
    }
    questEl.classList.add("flash");
    setTimeout(() => questEl.classList.remove("flash"), 400);
  }
  questText(e) {
    byId("quest-text").textContent = e;
  }
  say(e, t, s = false) {
    const n = this.speakers[e];
    byId("story").querySelector(".story-box").classList.remove("hidden");
    const storyNameEl = byId("story-name");
    storyNameEl.textContent = s ? `${n.name} (${translate("a lo lejos")})` : n.name;
    storyNameEl.style.color = n.color;
    this.drawFace(n);
    this.typing = { text: t, shown: 0 };
    byId("story-text").textContent = "";
    return new Promise((i) => (this.sayDone = i));
  }
  async chooseReward() {
    var o;
    const e = this.g,
      t = ((o = e.storyRewards) == null ? undefined : o.call(e)) ?? [];
    if (!t.length) return;
    const storyEl = byId("story");
    storyEl.classList.add("hidden");
    const n = await vA(t);
    e.storyLoot = [n];
    storyEl.classList.remove("hidden");
  }
  hush() {
    byId("story").querySelector(".story-box").classList.add("hidden");
  }
  advance() {
    if (this.typing) {
      byId("story-text").textContent = this.typing.text;
      this.typing = null;
      return;
    }
    const sayDone = this.sayDone;
    this.sayDone = null;
    if (sayDone != null) {
      sayDone();
    }
  }
  wait(e) {
    return new Promise((t) => this.waits.push({ until: this.clock + e, done: t }));
  }
  focus(e, t, s = 0.6) {
    const n = this.g;
    if (s <= 0) {
      this.loops.delete("cam");
      n.camFocus = { x: e, y: t };
      return;
    }
    const camFocus = n.camFocus ?? { x: n.player.x, y: n.player.y },
      clock = this.clock;
    this.loop("cam", 0, () => {
      const r = Math.min(1, (this.clock - clock) / s),
        l = r * r * (3 - 2 * r);
      n.camFocus = { x: camFocus.x + (e - camFocus.x) * l, y: camFocus.y + (t - camFocus.y) * l };
      if (r >= 1) {
        this.loops.delete("cam");
      }
    });
  }
  shot(e, t, s, n = 0, o = 0) {
    cameraRig.rig = null;
    this.curCam = null;
    this.loops.delete("pan");
    this.focus(e, t, o);
    cameraRig.targetZoom = s;
    cameraRig.targetYaw = n;
    if (o <= 0) {
      cameraRig.zoom = s;
      cameraRig.yaw = n;
    }
  }
  cut(e) {
    this.loops.delete("cam");
    this.loops.delete("pan");
    this.applyCam(e);
  }
  pan(e, t, s) {
    this.loops.delete("cam");
    const clock = this.clock,
      o = (i, r, l) => i + (r - i) * l;
    this.loop("pan", 0, () => {
      const i = Math.min(1, (this.clock - clock) / s),
        r = i * i * (3 - 2 * i);
      this.applyCam({
        eye: { x: o(e.eye.x, t.eye.x, r), y: o(e.eye.y, t.eye.y, r) },
        h: o(e.h, t.h, r),
        at: { x: o(e.at.x, t.at.x, r), y: o(e.at.y, t.at.y, r) },
        fov: o(e.fov, t.fov, r),
      });
      if (i >= 1) {
        this.loops.delete("pan");
      }
    });
    return this.wait(s);
  }
  applyCam(e) {
    this.curCam = e;
    const t = e.eye.x - e.at.x,
      s = e.eye.y - e.at.y,
      dist = Math.hypot(t, s) || 1,
      o = e.h * PX_PER_METER,
      angle = Math.atan2(t, s);
    this.g.camFocus = { x: e.at.x, y: e.at.y };
    cameraRig.yaw = cameraRig.targetYaw = angle;
    cameraRig.rig = { pitch: Math.atan2(o, dist), orbit: Math.hypot(dist, o), fov: e.fov };
  }
  async backToPlayer(e = 0.8) {
    const player = this.g.player,
      playerView = this.playerView ?? { zoom: cameraRig.targetZoom, yaw: cameraRig.targetYaw };
    if (!this.curCam || !cameraRig.rig) {
      this.shot(player.x, player.y, playerView.zoom, playerView.yaw, e);
      await this.wait(e);
      return;
    }
    const n = QH(playerView.zoom),
      o = ZH(playerView.zoom),
      i = Math.cos(n) * o,
      r = {
        eye: { x: player.x + Math.sin(playerView.yaw) * i, y: player.y + Math.cos(playerView.yaw) * i },
        h: (Math.sin(n) * o) / PX_PER_METER,
        at: { x: player.x, y: player.y },
        fov: TE(playerView.zoom),
      };
    await this.pan(this.curCam, r, e);
    cameraRig.rig = null;
    this.curCam = null;
    cameraRig.zoom = cameraRig.targetZoom = playerView.zoom;
    cameraRig.yaw = cameraRig.targetYaw = playerView.yaw;
    this.g.camFocus = null;
  }
  closeUp(e, t = 0.5, s = 0, n = 0) {
    this.shot(e.x, e.y - 0.6 * HALF_CELL, t, s, n);
  }
  emote(e, t, s = 100) {
    this.g.addFx(f8_2(t, e.x, e.y, s, 1400));
  }
  walk(e, t, s, n = 150) {
    const [o, i] = this.g.walk ? this.g.walk.nearestWalkable(t, s) : [t, s];
    return new Promise((r) => (e.goal = { x: o, y: i, speed: n, done: r }));
  }
  fadeOut(e, t) {
    const clock = this.clock,
      n = "fade" + Math.random();
    this.loop(n, 0, () => {
      const o = Math.min(1, (this.clock - clock) / t);
      for (const i of e) i.alpha = 1 - o;
    });
    return this.wait(t).then(() => {
      this.loops.delete(n);
      for (const o of e) o.alpha = 0;
    });
  }
  blackout(e, t = 0.8) {
    this.fadeEl.style.transitionDuration = `${t}s`;
    this.fadeEl.classList.toggle("on", e === 1);
    return this.wait(t);
  }
  loop(e, t, s) {
    this.loops.set(e, { every: t, next: this.clock, fn: s });
  }
  portal(e, t, s, n = 1) {
    const o = fxTexture("tex_ring_blue");
    if (!o) return;
    const i = this.g;
    i.cylinder(e, t, {
      texture: o,
      bottom: 1.3 * HALF_CELL * n,
      top: 1.6 * HALF_CELL * n,
      height: 3 * HALF_CELL * n,
      duration: 1400,
      alpha: 0.6,
      color: s,
      animation: 1,
      rotate: true,
      fade: true,
    });
    i.cylinder(e, t, {
      texture: o,
      bottom: 0.8 * HALF_CELL * n,
      top: 1.1 * HALF_CELL * n,
      height: 4 * HALF_CELL * n,
      duration: 1400,
      delay: 300,
      alpha: 0.5,
      color: s,
      animation: 1,
      rotate: true,
      fade: true,
    });
  }
  prop(e, t, s) {
    const n = new mJ(MONSTERS[e], t, s, 1);
    n.setState("move");
    this.g.entityLayer.addChild(n.view);
    return n;
  }
  npc(e, t, s, n = t, o = s + 100, i = 1) {
    const [r, l] = this.g.walk ? this.g.walk.nearestWalkable(t, s) : [t, s],
      c = new r8(e, r, l, i);
    c.face(n, o);
    c.update(0);
    this.g.entityLayer.addChild(c.view);
    return c;
  }
  drawFace(e) {
    var o;
    this.faceSeq++;
    const storyFaceEl = byId("story-face"),
      ctx = storyFaceEl.getContext("2d");
    ctx.clearRect(0, 0, storyFaceEl.width, storyFaceEl.height);
    ctx.imageSmoothingEnabled = false;
    const n = (o = e.actor) == null ? undefined : o.call(e);
    if (n) {
      const sheets = n.sheets,
        r = 2.2,
        layer = Pd(sheets, "idle", 0, 0, 0).layers.find((layer2) => layer2.role === "head"),
        c = layer && layer.sheet.frames[layer.frame],
        u = c ? layer.x - c.ox + c.w / 2 : 0,
        h = c ? layer.y - c.oy + c.h / 2 : -70;
      iJ(ctx, sheets, "idle", 0, 0, storyFaceEl.width / 2 - u * r, storyFaceEl.height * 0.44 - h * r, r);
      return;
    }
    if (e.sprite)
      try {
        const i = assets.sheet(e.sprite),
          r = (i.actions.idle ? i.action("idle") : i.action("walk")).dirs[0][0],
          { x: l, y: c, width, height } = r.frame,
          m = Math.min(storyFaceEl.width / width, storyFaceEl.height / height, 1.6),
          f = (g) =>
            ctx.drawImage(
              g,
              l,
              c,
              width,
              height,
              (storyFaceEl.width - width * m) / 2,
              (storyFaceEl.height - height * m) / 2,
              width * m,
              height * m,
            );
        if (zu(r.source) && i.url) {
          const g = ++this.faceSeq,
            img = new Image();
          img.onload = () => g === this.faceSeq && f(img);
          img.src = i.url;
        } else f(r.source.resource);
      } catch {}
  }
}
const l8 = 1;
const c8 = 22;
const d8 = 1.6;
const kS = 16;
const u8 = 10;
function xS(a, e, t) {
  const { pts, len } = a;
  let o = { x: pts[0].x, y: pts[0].y, dist: Math.hypot(pts[0].x - e, pts[0].y - t), s: 0 };
  for (let i = 1; i < pts.length; i++) {
    const [r, l] = [pts[i - 1], pts[i]],
      c = len[i] - len[i - 1],
      u = c > 0 ? Math.max(0, Math.min(1, ((e - r.x) * (l.x - r.x) + (t - r.y) * (l.y - r.y)) / (c * c))) : 0,
      h = r.x + (l.x - r.x) * u,
      m = r.y + (l.y - r.y) * u,
      dist = Math.hypot(h - e, m - t);
    if (dist < o.dist) {
      o = { x: h, y: m, dist, s: len[i - 1] + c * u };
    }
  }
  return o;
}
function h8() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.beginPath();
  ctx.moveTo(58, 32);
  ctx.lineTo(14, 10);
  ctx.lineTo(24, 32);
  ctx.lineTo(14, 54);
  ctx.closePath();
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#3a5bb4";
  ctx.lineWidth = 5;
  ctx.lineJoin = "round";
  ctx.fill();
  ctx.stroke();
  return PixiTexture.from(canvas);
}
function p8() {
  document.body.classList.remove("cutscene");
  byId("story").classList.add("hidden");
  byId("quest").classList.add("hidden");
  byId("quest-text").textContent = "";
}
const pr = cellCenter(474, 48);
const bo = cellCenter(476, 40);
const qd = cellCenter(471.5, 46.5);
const _d = cellCenter(477.5, 47);
const Ip = [cellCenter(479.5, 40), cellCenter(483.5, 37), cellCenter(487.5, 30)];
const SS = cameraShot(474, 62, 9, 475, 43, 44);
const e0 = cellCenter(69, 168);
const t0 = cellCenter(71.5, 166);
const m8 = 6;
const Pl = cellCenter(68.5, 24);
const f8 = 12;
const a0 = cellCenter(68.5, 30);
const g8 = cameraShot(68.5, 50, 15, 68.5, 28, 46);
const MS = [
  {
    at: cellCenter(69, 140),
    r: 6,
    fx: 0,
    lines: [
      "¡Ah! ¿Has oído eso? Un crujido... justo encima de nosotros.",
      "Solo será la madera del casco... Este barco me pone los pelos de punta.",
    ],
  },
  {
    at: cellCenter(39, 162),
    r: 5,
    deep: 5,
    lines: [
      "Cajas y redes podridas: aquí guardaban las provisiones.",
      "Haru, si estás escondido para darme un susto, no tiene ninguna gracia.",
    ],
  },
  {
    at: cellCenter(98, 162),
    r: 5,
    deep: 5,
    fx: 1,
    lines: [
      "Mira, huellas en el polvo... Son de botas, recientes. Seguro que son de Haru.",
      "Ha estado aquí, pero se ha ido. Siempre tan rápido.",
    ],
  },
  {
    at: cellCenter(69, 93),
    r: 5,
    deep: 6,
    fx: 0,
    lines: [
      "¡¿Qué ha sido ese golpe?! Ha sonado como una puerta al cerrarse...",
      "No hay nadie. Sigamos, pero no te separes de mí.",
    ],
  },
  {
    at: cellCenter(39, 88),
    r: 5,
    deep: 5,
    lines: [
      "Hamacas... aquí dormía la tripulación.",
      "Siglos bajo el agua y siguen colgadas como si alguien fuera a volver a usarlas.",
    ],
  },
  {
    at: cellCenter(100, 88),
    r: 5,
    deep: 5,
    fx: 7,
    lines: ["Un cofre abierto y vacío. Si ha sido Haru, se va a enterar cuando lo encontremos."],
  },
  {
    at: cellCenter(25, 35),
    r: 5,
    deep: 5,
    fx: 1,
    lines: [
      "Esto era el comedor de los oficiales. Hay platos servidos...",
      "...y la comida está fresca. ¿Quién ha estado comiendo aquí?",
    ],
  },
  {
    at: cellCenter(114, 35),
    r: 5,
    deep: 5,
    lines: [
      "Este pasillo va hacia el este del barco. De ahí sale un aire helado...",
      "Mejor no separarnos. Haru tiene que haber ido hacia la escalera.",
    ],
  },
];
const Ss = cellCenter(164, 136);
const y8 = 8;
const ps = cellCenter(301.5, 98);
const b8 = [cellCenter(249, 58), cellCenter(354, 58), cellCenter(243, 154)];
const nn = cellCenter(302, 37);
const Rn = cellCenter(302, 45);
const v8 = 55;
const w8 = cameraShot(302, 64, 13, 302, 44, 42);
const k8 = 0.3;
const $S = 1.5;
const ES = 1.8 * HALF_CELL;
const CS = 1.4 * HALF_CELL;
const xA = { gender: "f", hair: 17, hairColor: 1, cloth: 2 };
const SA = { gender: "m", hair: 5, hairColor: 1, cloth: 2 };
const x8 = { gender: "f", hair: 7, hairColor: 5, cloth: 0 };
const Bf = 13101;
const S8 = 0.9;
const TS = 340;
const M8 = 0.2;
const $8 = 0.004;
const E8 = 1.4;
const AS = 2;
const LS = (a, e) => {
  const dist = Math.hypot(e.x - a.x, e.y - a.y) || 1,
    s = Math.min(E8 * HALF_CELL, dist / 3) / dist;
  return { x: a.x + (e.x - a.x) * s, y: a.y + (e.y - a.y) * s };
};

export {
  $8,
  $S,
  AS,
  Bf,
  CS,
  Cc,
  ES,
  HALF_CELL,
  Ip,
  LS,
  M8,
  MS,
  Pl,
  Rn,
  S8,
  SA,
  SS,
  Ss,
  TS,
  _d,
  a0,
  b8,
  bo,
  cameraShot,
  cellCenter,
  e0,
  f8,
  g8,
  k8,
  kA,
  m8,
  nn,
  pr,
  ps,
  qd,
  t0,
  v8,
  vA,
  w8,
  wA,
  x8,
  xA,
  y8,
};
