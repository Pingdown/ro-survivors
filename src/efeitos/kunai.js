import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { assets } from "../motor/recursos.js";
import { SheetSprite } from "../motor/sprite-animado.js";

const fh = [];
function n6() {
  if (fh.length) return fh;
  for (let t = 0; t < 4; t++) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "rgb(225,225,225)";
    const o = (n, r, i) => {
      ctx.beginPath();
      ctx.arc(n, r, i, 0, Math.PI * 2);
      ctx.fill();
    };
    o(64, 64, 22);
    for (let n = 0; n < 7; n++) {
      const r = Math.random() * Math.PI * 2;
      o(64 + Math.cos(r) * 14, 64 + Math.sin(r) * 14, 8 + Math.random() * 8);
    }
    const s = 10 + Math.floor(Math.random() * 6);
    for (let n = 0; n < s; n++) {
      const r = (n / s) * Math.PI * 2 + (Math.random() - 0.5) * 0.4,
        i = 30 + Math.random() * 30,
        l = 3 + Math.random() * 4,
        d = Math.cos(r),
        c = Math.sin(r);
      ctx.beginPath();
      ctx.moveTo(64 - c * l, 64 + d * l);
      ctx.lineTo(64 + d * i, 64 + c * i);
      ctx.lineTo(64 + c * l, 64 - d * l);
      ctx.closePath();
      ctx.fill();
      o(64 + d * i, 64 + c * i, 1.5 + Math.random() * 2);
      for (let u = 0; u < 2; u++) {
        const m = i + 4 + Math.random() * 10;
        o(
          64 + d * m + (Math.random() - 0.5) * 4,
          64 + c * m + (Math.random() - 0.5) * 4,
          0.8 + Math.random() * 1.6,
        );
      }
    }
    fh.push(PixiTexture.from(canvas));
  }
  return fh;
}
let gh = null;
function r6() {
  if (gh) return gh;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(128, 128, 125, 0, Math.PI * 2);
  ctx.stroke();
  gh = PixiTexture.from(canvas);
  return gh;
}
const Dc = { grow: 140, life: 520 };
const Zn = { light: 14071039, body: 10117078, dark: 5909900, drops: 34, puddleMs: 1500 };
function i6(game, e, a, o) {
  const s = n6(),
    n = game.groundSprite(s[Math.floor(Math.random() * s.length)], false);
  n.tint = Zn.body;
  n.x = e;
  n.y = a;
  n.rotation = Math.random() * Math.PI * 2;
  n.alpha = 0;
  const r = game.groundSprite(r6(), false);
  r.tint = Zn.body;
  r.x = e;
  r.y = a;
  r.alpha = 0;
  const gfx = new Graphics();
  game.fxLayer.addChild(gfx);
  const l = Array.from({ length: Zn.drops }, () => ({
      a: Math.random() * Math.PI * 2,
      d: o * (0.3 + Math.random() * 0.75),
      up: 6 + Math.random() * 22,
      ms: 170 + Math.random() * 170,
      size: 1.2 + Math.random() * 2.3,
      spot: null,
      landed: -1,
    })),
    d = Array.from({ length: 11 }, (p, f) => ({
      a: (f / 11) * Math.PI * 2 + Math.random() * 0.4,
      len: o * (0.3 + Math.random() * 0.3),
      w: 3 + Math.random() * 3,
    })),
    c = 200,
    u = 450 + Zn.puddleMs;
  let m = 0;
  const h = (p, f, v, g, b, x, y) => {
    const M = p - v,
      w = f - g,
      dist = Math.hypot(M, w) || 1,
      E = (-w / dist) * b,
      A = (M / dist) * b;
    gfx
      .moveTo(v, g)
      .lineTo(p + E, f + A)
      .lineTo(p - E, f - A)
      .closePath()
      .fill({ color: x, alpha: y });
    gfx.circle(p, f, b).fill({ color: x, alpha: y });
  };
  return {
    view: new Container(),
    update(p) {
      var x;
      m += p;
      gfx.clear();
      const f = game.pixelScale(e, a),
        v = Math.min(1, Math.max(0, (u - m) / Zn.puddleMs)),
        g = Math.min(1, m / 90);
      if (((n.size = o * (0.4 + 0.75 * (1 - (1 - g) ** 3))), (n.alpha = 0.85 * v), m < Dc.life)) {
        const y = Math.min(1, m / Dc.grow);
        r.size = 2 * o * (0.2 + 0.8 * (1 - (1 - y) ** 3));
        r.alpha = 0.9 * Math.min(1, (Dc.life - m) / (Dc.life - Dc.grow));
      } else r.alpha = 0;
      const b = m / c;
      if (b < 1) {
        const y = Math.sin(Math.PI * Math.min(1, b * 1.3)),
          M = game.screenPos(e, a, 4);
        for (const w of d) {
          const C = w.len * (0.3 + 0.7 * y),
            E = 10 * y,
            A = game.screenPos(e + Math.cos(w.a) * C, a + Math.sin(w.a) * C, E);
          h(M.x, M.y, A.x, A.y, w.w * f * (1 - b * 0.5), Zn.body, 0.95);
          h(M.x, M.y, A.x, A.y, w.w * 0.4 * f, Zn.light, 0.7 * (1 - b));
        }
      }
      for (const y of l) {
        const M = m / y.ms;
        if (M < 1) {
          const w = (A) => {
              const S = 1 - (1 - A) ** 2;
              return game.screenPos(
                e + Math.cos(y.a) * y.d * S,
                a + Math.sin(y.a) * y.d * S,
                y.up * 4 * A * (1 - A),
              );
            },
            C = w(M),
            E = w(Math.max(0, M - 0.22));
          h(C.x, C.y, E.x, E.y, y.size * f, Zn.body, 0.95);
          continue;
        }
        if (!y.spot) {
          y.spot = game.groundSprite(s[Math.floor(Math.random() * s.length)], false);
          y.spot.tint = Math.random() < 0.3 ? Zn.dark : Zn.body;
          y.spot.x = e + Math.cos(y.a) * y.d;
          y.spot.y = a + Math.sin(y.a) * y.d;
          y.spot.rotation = Math.random() * Math.PI * 2;
          y.landed = m;
        }
        y.spot.size = y.size * (4 + 4 * Math.min(1, (m - y.landed) / 80));
        y.spot.alpha = 0.8 * v;
      }
      if (m < u) return false;
      n.dispose();
      r.dispose();
      for (const y of l) {
        if ((x = y.spot) != null) {
          x.dispose();
        }
      }
      gfx.destroy();
      return true;
    },
  };
}
function rP(t, e, a) {
  const gfx = new Graphics();
  t.fxLayer.addChild(gfx);
  const s = () =>
      Array.from({ length: 9 }, () => ({
        a: Math.random() * Math.PI * 2,
        d: 6 + Math.random() * 22,
        size: 0.7 + Math.random() * 0.6,
      })),
    n = [
      { at: e, puffs: s() },
      { at: a, puffs: s() },
    ],
    r = 520;
  let i = 0;
  return {
    view: new Container(),
    update(l) {
      i += l;
      const d = Math.min(1, i / r),
        c = 1 - (1 - d) ** 2;
      gfx.clear();
      const u = t.screenPos(e.x, e.y, 30),
        m = t.screenPos(a.x, a.y, 30),
        h = t.pixelScale(a.x, a.y);
      gfx
        .moveTo(u.x, u.y)
        .lineTo(m.x, m.y)
        .stroke({ color: 3810128, width: 14 * h * (1 - d), alpha: 0.45 * (1 - d), cap: "round" });
      gfx
        .moveTo(u.x, u.y)
        .lineTo(m.x, m.y)
        .stroke({ color: 11832575, width: 3 * h * (1 - d), alpha: 0.8 * (1 - d), cap: "round" });
      for (const p of n)
        for (const puff of p.puffs) {
          const v = t.screenPos(
              p.at.x + Math.cos(puff.a) * puff.d * (1 + c),
              p.at.y + Math.sin(puff.a) * puff.d * (1 + c),
              20 + 30 * c,
            ),
            g = (12 + 14 * c) * puff.size * h;
          gfx.circle(v.x, v.y, g).fill({ color: 2759226, alpha: 0.5 * (1 - d) });
          gfx.circle(v.x - g * 0.3, v.y - g * 0.3, g * 0.45).fill({ color: 9071288, alpha: 0.35 * (1 - d) });
        }
      return d < 1 ? false : (gfx.destroy(), true);
    },
  };
}
const l6 = Math.atan2(7, -12);
function d6(t, e, a, o, s = 12) {
  const gfx = new Graphics();
  gfx.blendMode = "add";
  const container = new Container();
  t.fxLayer.addChild(gfx, container);
  const i = assets.sheet("fx_kunai"),
    l = Math.random() * Math.PI * 2,
    d = Array.from({ length: s }, (h, p) => {
      const sheetSprite = new SheetSprite(i, "a0");
      container.addChild(sheetSprite);
      return { a: l + (p / s) * Math.PI * 2, s: sheetSprite, delay: (p % 3) * 18 };
    }),
    c = 170,
    u = 270;
  let m = 0;
  return {
    view: new Container(),
    update(h) {
      m += h;
      gfx.clear();
      const p = t.pixelScale(e, a),
        f = m < c ? 1 : Math.max(0, 1 - (m - c) / (u - c));
      for (const v of d) {
        const g = (C) => {
            const E = 1 - (1 - Math.max(0, C)) ** 2,
              A = 26 + (o - 26) * E;
            return t.screenPos(e + Math.cos(v.a) * A, a + Math.sin(v.a) * A, 30);
          },
          b = Math.min(1, Math.max(0, (m - v.delay) / c)),
          x = g(0),
          y = g(1),
          M = Math.atan2(y.y - x.y, y.x - x.x) - l6,
          w = g(b);
        if (
          (v.s.position.set(w.x, w.y),
          (v.s.rotation = M),
          v.s.scale.set(1.5 * p),
          (v.s.visible = b > 0),
          (v.s.alpha = f),
          b > 0 && b < 1)
        ) {
          const C = g(Math.max(0, b - 0.35 * (1 - b * 0.6)));
          gfx
            .moveTo(C.x, C.y)
            .lineTo(w.x, w.y)
            .stroke({ color: 14674175, width: 2.4 * p, alpha: 0.55 * f, cap: "round" });
          gfx
            .moveTo(C.x, C.y)
            .lineTo(w.x, w.y)
            .stroke({ color: 16777215, width: 1 * p, alpha: 0.9 * f, cap: "round" });
        }
      }
      return m < u ? false : (container.destroy({ children: true }), gfx.destroy(), true);
    },
  };
}

export { d6 as d6_2, i6, rP };
