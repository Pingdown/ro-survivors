import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { Er } from "../motor/cena.js";

const vh = [];
function c6() {
  if (vh.length) return vh;
  const t = 64,
    e = 56,
    a = t / 2,
    o = 36;
  for (let s = 0; s < 4; s++) {
    const canvas = document.createElement("canvas");
    canvas.width = t;
    canvas.height = e;
    const ctx = canvas.getContext("2d"),
      i = (s / 4) * ((Math.PI * 2) / 3) + 0.3,
      l = [0, 1, 2].map((h) => {
        const p = i + (h / 3) * Math.PI * 2;
        return { tx: a + Math.cos(p) * 19, ty: o + Math.sin(p) * 8.5 + 3, a: p };
      }),
      d = { tx: a + Math.cos(i + Math.PI) * 4, ty: o - 21 },
      c = (h) => {
        const p = h.tx - a,
          f = h.ty - o,
          dist = Math.hypot(p, f) || 1,
          g = (-f / dist) * 5.2,
          b = (p / dist) * 5.2,
          x = g * -0.6 + b * -0.8 > 0;
        ctx.beginPath();
        ctx.moveTo(a + g, o + b);
        ctx.lineTo(h.tx, h.ty);
        ctx.lineTo(a, o);
        ctx.closePath();
        ctx.fillStyle = x ? "#e6eaef" : "#7d838d";
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(a - g, o - b);
        ctx.lineTo(h.tx, h.ty);
        ctx.lineTo(a, o);
        ctx.closePath();
        ctx.fillStyle = x ? "#7d838d" : "#b4bac3";
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(a + g, o + b);
        ctx.lineTo(h.tx, h.ty);
        ctx.lineTo(a - g, o - b);
        ctx.strokeStyle = "#2b2e34";
        ctx.lineWidth = 1.6;
        ctx.lineJoin = "round";
        ctx.stroke();
      },
      u = l.filter((h) => h.ty < o).sort((h, p) => h.ty - p.ty),
      m = l.filter((h) => h.ty >= o).sort((h, p) => h.ty - p.ty);
    for (const h of u) c(h);
    c(d);
    for (const h of m) c(h);
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.beginPath();
    ctx.arc(a - 1.5, o - 2, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(d.tx + 0.5, d.ty + 5, 1.2, 0, Math.PI * 2);
    ctx.fill();
    vh.push(PixiTexture.from(canvas));
  }
  return vh;
}
function u6(t, e, a, o, s = 1) {
  const n = Math.max(1, s),
    r = c6(),
    gfx = new Graphics();
  gfx.blendMode = "add";
  const gfx2 = new Graphics();
  t.fxLayer.addChild(gfx2, gfx);
  const d = 300,
    c = Array.from({ length: Math.round((2 + Math.floor(Math.random() * 2)) * Math.min(2, n)) }, () => {
      const container = new Container(),
        p = Er(new Graphics().ellipse(0, 0, 9, 3.5).fill({ color: 0, alpha: 0.35 }), "shadow", 0, 0.35),
        sprite = new Sprite(r[0]);
      sprite.anchor.set(0.5, 36 / 56);
      container.addChild(p, sprite);
      const v = {
        view: container,
        shadow: p,
        s: sprite,
        x: e + (Math.random() - 0.5) * 40 * n,
        y: a + (Math.random() - 0.5) * 26 * n,
        pose: Math.floor(Math.random() * r.length),
        size: 0.5 + Math.random() * 0.1,
        delay: Math.random() * 160,
        landed: -1,
      };
      container.position.set(v.x, v.y);
      container.zIndex = v.y;
      container.visible = false;
      t.entityLayer.addChild(container);
      return v;
    });
  let u = { b: -1, t: 0 },
    m = 0;
  return {
    view: new Container(),
    update(h) {
      m += h;
      gfx.clear();
      gfx2.clear();
      const p = Math.max(0, Math.min(1, (o - m) / 400));
      if (
        (c.forEach((f, v) => {
          const g = Math.min(1, Math.max(0, (m - f.delay) / d));
          if (((f.view.visible = g > 0), (f.view.alpha = p), g < 1)) {
            const y = 46 * (1 - g) ** 2 + (g > 0.7 ? 8 * Math.sin(((g - 0.7) / 0.3) * Math.PI) : 0);
            f.s.y = -y;
            f.s.texture = r[(f.pose + Math.floor(m / 45)) % r.length];
            f.s.scale.set(f.size);
            f.shadow.scale.set(0.6 + 0.4 * g);
            return;
          }
          if (f.landed < 0) {
            f.landed = m;
            f.s.y = 0;
            f.s.texture = r[f.pose];
            f.shadow.scale.set(1);
          }
          const b = t.pixelScale(f.x, f.y),
            x = (m - f.landed) / 340;
          if (x < 1)
            for (let y = 0; y < 3; y++) {
              const M = (y / 3) * Math.PI * 2 + v,
                w = t.screenPos(f.x + Math.cos(M) * 9 * x, f.y + Math.sin(M) * 5 * x, 3 + 6 * x);
              gfx2.circle(w.x, w.y, (3 + 5 * x) * b).fill({ color: 13351316, alpha: 0.4 * (1 - x) });
            }
          if (u.b === v) {
            const y = (m - u.t) / 280;
            if (y < 1) {
              const M = t.screenPos(f.x, f.y, 12 * f.size * 2),
                w = (2 + 6 * Math.sin(Math.PI * y)) * b,
                C = 0.95 * Math.sin(Math.PI * y) * p;
              gfx
                .moveTo(M.x - w, M.y)
                .lineTo(M.x + w, M.y)
                .stroke({ color: 16777215, width: 1.3 * b, alpha: C });
              gfx
                .moveTo(M.x, M.y - w)
                .lineTo(M.x, M.y + w)
                .stroke({ color: 16777215, width: 1.3 * b, alpha: C });
              gfx.circle(M.x, M.y, 1.6 * b).fill({ color: 16777215, alpha: C });
            }
          }
        }),
        m > d + 200 &&
          m - u.t > 700 &&
          Math.random() < 0.03 &&
          (u = { b: Math.floor(Math.random() * c.length), t: m }),
        m < o)
      )
        return false;
      for (const f of c) f.view.destroy({ children: true });
      gfx.destroy();
      gfx2.destroy();
      return true;
    },
  };
}
function Zu(t, e, a, o, s, n, r = 0.4) {
  const gfx = new Graphics();
  t.fxLayer.addChildAt(gfx, 0);
  const l = Math.max(8, Math.round(o / 9)),
    d = Array.from({ length: l }, () => ({
      a: Math.random() * Math.PI * 2,
      d: Math.sqrt(Math.random()) * o * 0.8,
      spin: (Math.random() - 0.5) * 6e-4,
      size: 0.7 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      color: n[Math.floor(Math.random() * n.length)],
    })),
    c = 260;
  let u = 0;
  return {
    view: new Container(),
    update(m) {
      u += m;
      gfx.clear();
      const h = t.pixelScale(e, a),
        p = Math.min(1, u / c),
        f = Math.min(1, (s - u) / 400);
      for (const v of d) {
        const g = v.a + v.spin * u,
          b = t.screenPos(
            e + Math.cos(g) * v.d * (0.4 + 0.6 * p),
            a + Math.sin(g) * v.d * (0.4 + 0.6 * p),
            12 + 6 * Math.sin(u / 500 + v.phase),
          ),
          x = (16 + 6 * Math.sin(u / 420 + v.phase)) * v.size * h * (0.5 + 0.5 * p);
        gfx.circle(b.x, b.y, x).fill({ color: v.color, alpha: r * f });
      }
      return u < s ? false : (gfx.destroy(), true);
    },
  };
}

export { Zu, u6 as u6_2 };
