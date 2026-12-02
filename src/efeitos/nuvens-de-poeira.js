import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { bi_2 as bi } from "../motor/sprite-animado.js";

const b0 = [14268282, 12884570, 15258528, 10976325, 8214064, 9398846];
const ph = [];
function o6() {
  if (ph.length) return ph;
  for (let t = 0; t < 3; t++) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 96;
    const ctx = canvas.getContext("2d");
    for (let o = 0; o < 46; o++) {
      const s = Math.random() * Math.PI * 2,
        n = Math.random() ** 1.4 * 30,
        r = 48 + Math.cos(s) * n,
        i = 48 + Math.sin(s) * n * 0.8,
        l = 6 + Math.random() * 12,
        radialGradient = ctx.createRadialGradient(r, i, 0, r, i, l);
      radialGradient.addColorStop(0, "rgba(255,255,255,0.3)");
      radialGradient.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = radialGradient;
      ctx.fillRect(r - l, i - l, l * 2, l * 2);
    }
    for (let o = 0; o < 40; o++) {
      const s = Math.random() * Math.PI * 2,
        n = Math.random() * 40;
      ctx.fillStyle = `rgba(255,255,255,${0.3 + Math.random() * 0.4})`;
      ctx.fillRect(48 + Math.cos(s) * n, 48 + Math.sin(s) * n * 0.8, 1.5, 1.5);
    }
    ph.push(PixiTexture.from(canvas));
  }
  return ph;
}
function s6(t, e, a, o, s, n) {
  const r = o6(),
    container = new Container(),
    gfx = new Graphics();
  t.fxLayer.addChild(container, gfx);
  const d = bi(),
    c = d < 0.5,
    u = Math.max(6, Math.round(16 * d)),
    m = Array.from({ length: Math.max(30, Math.round(200 * d)) }, () => ({
      a: o + (Math.random() + Math.random() - 1) * n,
      d: s * (0.25 + Math.random() * 0.85),
      up: 6 + Math.random() * 22,
      delay: Math.random() * 110,
      ms: 200 + Math.random() * 140,
      size: 0.7 + Math.random() * 1.1,
      color: b0[Math.floor(Math.random() * b0.length)],
    })),
    h = Array.from({ length: u }, (g, b) => {
      const sprite = new Sprite(r[b % r.length]);
      sprite.anchor.set(0.5);
      sprite.tint = b0[Math.floor(Math.random() * 3)];
      sprite.alpha = 0;
      container.addChild(sprite);
      return {
        s: sprite,
        a: o + (Math.random() * 2 - 1) * n * 0.85,
        d: s * (0.25 + (b / u) * 0.75),
        delay: 30 + (b / u) * 170,
        size: 0.8 + Math.random() * 0.6,
        drift: (Math.random() - 0.5) * 0.4,
        rot: Math.random() * Math.PI * 2,
      };
    }),
    p = 950;
  let f = 0;
  const v = (g, b) => {
    const x = 1 - (1 - Math.min(1, b)) ** 2,
      y = Math.max(0, 24 + g.up * 4 * b * (1 - b) - 24 * b);
    return t.screenPos(e + Math.cos(g.a) * g.d * x, a + Math.sin(g.a) * g.d * x, y);
  };
  return {
    view: new Container(),
    update(g) {
      f += g;
      gfx.clear();
      const b = t.pixelScale(e, a);
      for (const x of h) {
        const y = Math.min(1, Math.max(0, (f - x.delay) / (p - x.delay)));
        if (((x.s.visible = y > 0), y <= 0)) continue;
        const M = 1 - (1 - Math.min(1, y * 3)) ** 2,
          w = x.d * M + 10 * y,
          C = x.a + x.drift * y,
          E = t.screenPos(e + Math.cos(C) * w, a + Math.sin(C) * w, 14 + 14 * y);
        x.s.position.set(E.x, E.y);
        x.s.scale.set(x.size * (0.45 + 0.9 * M + 0.3 * y) * b);
        x.s.rotation = x.rot + y * 0.6;
        x.s.alpha = Math.min(1, y * 8) * (1 - y) ** 1.3;
      }
      for (const x of m) {
        const y = (f - x.delay) / x.ms;
        if (y <= 0 || y > 1.4) continue;
        const M = v(x, y),
          w = y < 1 ? 1 : 1 - (y - 1) / 0.4;
        if (y < 1 && !c) {
          const C = v(x, Math.max(0, y - 0.09));
          gfx
            .moveTo(C.x, C.y)
            .lineTo(M.x, M.y)
            .stroke({ color: x.color, width: x.size * b, alpha: 0.4 * w, cap: "round" });
        }
        gfx.rect(M.x - x.size * b * 0.6, M.y - x.size * b * 0.6, x.size * b * 1.2, x.size * b * 1.2).fill({
          color: x.color,
          alpha: 0.95 * w,
        });
      }
      return f < p ? false : (container.destroy({ children: true }), gfx.destroy(), true);
    },
  };
}
function nP(t, e, a, o, s, n, r = 120) {
  const i = e.x,
    l = e.y,
    gfx = new Graphics();
  t.fxLayer.addChildAt(gfx, 0);
  const sprite = new Sprite(n);
  sprite.anchor.set(0.5);
  t.fxLayer.addChild(sprite);
  const gfx2 = new Graphics();
  t.fxLayer.addChild(gfx2);
  const m = (Math.random() < 0.5 ? -1 : 1) * 14,
    h = [];
  let p = 0,
    f = false;
  return {
    view: new Container(),
    update(v) {
      p += v;
      const g = Math.min(1, p / o),
        b = i + (a.x - i) * g,
        x = l + (a.y - l) * g,
        y = 30 + r * Math.sin(Math.PI * g) - 30 * g,
        M = t.pixelScale(b, x),
        w = t.screenPos(b, x, 0);
      gfx
        .clear()
        .ellipse(w.x, w.y, 10 * M, 4 * M)
        .fill({ color: 0, alpha: 0.28 });
      const C = t.screenPos(b, x, y);
      sprite.position.set(C.x, C.y);
      sprite.scale.set(1.7 * M);
      sprite.rotation = (m * p) / 1e3;
      h.unshift({ x: C.x, y: C.y });
      if (h.length > 9) {
        h.pop();
      }
      gfx2.clear();
      h.forEach((E, A) =>
        gfx2
          .circle(E.x, E.y, (6 - A * 0.5) * M)
          .fill({ color: A % 2 ? 10216298 : 12745696, alpha: 0.35 * (1 - A / h.length) }),
      );
      return g < 1 ? false : (f || ((f = true), s()), gfx.destroy(), sprite.destroy(), gfx2.destroy(), true);
    },
  };
}

export { nP, s6 };
