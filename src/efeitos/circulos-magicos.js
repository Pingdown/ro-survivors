import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { TILE, assets } from "../motor/recursos.js";

const g0 = TILE / 2;
function Pr(t) {
  var e;
  return t.kind === "enemy" ? ((e = t.all) != null && e.length ? t.all : [t.e]) : [];
}
const BG = {
  neutral: "tex_magic_violet",
  ghost: "tex_magic_violet",
  holy: "tex_magic_violet",
  earth: "tex_magic_violet",
  fire: "tex_magic_red",
  water: "tex_magic_blue",
  wind: "tex_magic_green",
};
const jG = {
  neutral: [0.9, 0.8, 1],
  ghost: [0.85, 0.7, 1],
  holy: [1, 1, 0.85],
  earth: [1, 0.9, 0.6],
  fire: [1, 0.55, 0.45],
  water: [0.55, 0.75, 1],
  wind: [0.6, 1, 0.6],
};
const Ud = 180;
function IG(game, e, a, o) {
  const s = assets.fxTextures.get(BG[o]);
  if (s) {
    game.cylinder(game.player.x, game.player.y, {
      texture: s,
      bottom: 1.4 * g0,
      top: 1.3 * g0,
      height: 3.2 * g0,
      duration: a,
      alpha: 0.85,
      color: jG[o],
      rotate: true,
      follow: () => game.player,
    });
  }
  game.addFx(QE(game, e));
  game.addFx(HG(game, e));
  game.addFx(OG(game, e));
}
function QE(game, e) {
  const a = assets.fxTextures.get("tex_lockon"),
    map = new Map();
  return {
    view: new Container(),
    update(s) {
      const set = new Set(e.done ? [] : Pr(e.aim).filter((r) => !r.dead));
      if (a)
        for (const r of set) {
          if (!map.has(r)) {
            map.set(r, { s: game.groundSprite(a, true, false), age: 0, out: 0 });
          }
        }
      for (const [r, i] of map) {
        const scale = r.def.scale ?? 1;
        if (((i.s.x = r.x), (i.s.y = r.y), (i.s.rotation += s * 0.004), set.has(r))) {
          i.age += s;
          const d = Math.min(1, i.age / 250);
          i.s.size = 78 * scale * (2.2 - 1.2 * d);
          i.s.alpha = d;
        } else {
          i.out += s;
          i.s.alpha = Math.max(0, 1 - i.out / Ud);
          if (i.out >= Ud || r.dead) {
            i.s.dispose();
            map.delete(r);
          }
        }
      }
      return e.done && map.size === 0;
    },
  };
}
function HG(game, e) {
  const a = assets.fxTextures.get("tex_magic_target");
  let o = null,
    s = 0,
    n = 0;
  return {
    view: new Container(),
    update(r) {
      const aim = e.aim,
        l = e.done || aim.kind === "enemy" || aim.r <= 0 ? null : aim;
      if ((l && !o && a && (o = game.groundSprite(a, true, false)), !o)) return !l;
      if (((o.rotation += r * 0.0012), l)) {
        s += r;
        const player = l.kind === "self" ? game.player : l;
        o.x = player.x;
        o.y = player.y;
        const c = Math.min(1, s / 200);
        o.size = l.r * 2 * (0.6 + 0.4 * c);
        o.alpha = c * (0.75 + 0.25 * e.progress);
        return false;
      }
      n += r;
      o.alpha = Math.max(0, 1 - n / Ud);
      return n < Ud ? false : (o.dispose(), true);
    },
  };
}
let uh = null;
function Xu() {
  if (uh) return uh;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  radialGradient.addColorStop(0, "rgba(255,255,255,0)");
  radialGradient.addColorStop(0.62, "rgba(255,255,255,0.05)");
  radialGradient.addColorStop(0.9, "rgba(255,255,255,0.75)");
  radialGradient.addColorStop(0.96, "rgba(255,255,255,1)");
  radialGradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 256, 256);
  uh = PixiTexture.from(canvas);
  return uh;
}
const HS = new Map();
function Ir(t) {
  const e = Math.round(t * 100),
    a = HS.get(e);
  if (a) return a;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d"),
    n = e / 100,
    radialGradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  radialGradient.addColorStop(0, "rgba(255,255,255,0)");
  radialGradient.addColorStop(Math.max(0, n - 0.04), "rgba(255,255,255,0)");
  radialGradient.addColorStop(n, "rgba(255,255,255,0.85)");
  radialGradient.addColorStop(Math.min(0.9, n + 0.06), "rgba(255,255,255,0.22)");
  radialGradient.addColorStop(0.9, "rgba(255,255,255,0.3)");
  radialGradient.addColorStop(0.96, "rgba(255,255,255,1)");
  radialGradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 256, 256);
  const i = PixiTexture.from(canvas);
  HS.set(e, i);
  return i;
}
function r1(game, e, a, o, s = 16777215, n = 420, r = 0.85) {
  const i = game.groundSprite(Ir(o));
  i.tint = s;
  let l = 0;
  game.addFx({
    view: new Container(),
    update(d) {
      l += d;
      const c = Math.min(1, l / n);
      i.x = e.x;
      i.y = e.y;
      i.size = 2 * a * (0.92 + 0.08 * c);
      i.alpha = r * (c < 0.6 ? 1 : (1 - c) / 0.4);
      return c < 1 ? false : (i.dispose(), true);
    },
  });
}
function groundRing(game, e, a, o = 16777215, s = 380) {
  const n = game.groundSprite(Xu());
  n.tint = o;
  let r = 0;
  game.addFx({
    view: new Container(),
    update(i) {
      r += i;
      const l = Math.min(1, r / s),
        d = 1 - (1 - l) * (1 - l);
      n.x = e.x;
      n.y = e.y;
      n.size = 2 * a * (0.15 + 0.85 * d);
      n.alpha = 0.9 * (l < 0.7 ? 1 : (1 - l) / 0.3);
      return l < 1 ? false : (n.dispose(), true);
    },
  });
}
let mh = null;
function NG() {
  if (mh) return mh;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  radialGradient.addColorStop(0, "rgba(255,255,255,0.12)");
  radialGradient.addColorStop(0.8, "rgba(255,255,255,0.22)");
  radialGradient.addColorStop(0.93, "rgba(255,255,255,0.9)");
  radialGradient.addColorStop(0.97, "rgba(255,255,255,1)");
  radialGradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 256, 256);
  mh = PixiTexture.from(canvas);
  return mh;
}
const NS = 80;
function GG(game, e, a, o = 16777215, s = 750) {
  const n = game.groundSprite(NG());
  n.tint = o;
  n.size = 2 * a;
  let r = 0;
  game.addFx({
    view: new Container(),
    update(i) {
      r += i;
      n.x = e.x;
      n.y = e.y;
      const l = s / 3;
      n.alpha = 0.8 * (r < NS ? r / NS : r > s - l ? Math.max(0, (s - r) / l) : 1);
      return r < s ? false : (n.dispose(), true);
    },
  });
}
function Ju(game, e, a = 350) {
  if (!e.length) return;
  const o = { aim: { kind: "enemy", e: e[0], all: e }, done: false };
  game.addFx(QE(game, o));
  game.schedule(a / 1e3, () => (o.done = true));
}
function OG(t, e) {
  const gfx = new Graphics(),
    o = 46,
    s = { x: 0, y: 0 };
  let n = 0;
  return {
    view: gfx,
    anchor: s,
    upright: true,
    lift: 100,
    update(r) {
      const idx = t.casts.indexOf(e);
      if (idx >= 0) {
        this.lift = 100 + idx * 8;
      }
      s.x = t.player.x;
      s.y = t.player.y;
      return e.done
        ? ((n += r), (gfx.alpha = Math.max(0, 1 - n / Ud)), n >= Ud)
        : (gfx.clear(),
          gfx.rect(-o / 2 - 1, -1, o + 2, 6).fill({ color: 1053468, alpha: 0.85 }),
          gfx.rect(-o / 2, 0, o * e.progress, 4).fill(5230698),
          gfx.rect(-o / 2, 0, o * e.progress, 1.5).fill({ color: 16777215, alpha: 0.4 }),
          false);
    },
  };
}

export { GG as GG_2, IG, Ir, Ju as Ju_2, Pr, Xu as Xu_2, groundRing, r1 };
