import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { Cd, TG } from "../motor/sprite-animado.js";
import { Ir } from "./circulos-magicos.js";

const GS = [16762586, 16769772, 16757708];
const v0 = 48;
const gn = 4179199;
function nr(t, e, a, o, s, n, r, i, l, d) {
  const c = o - e,
    u = s - a,
    dist = Math.hypot(c, u) || 1,
    h = -u / dist,
    p = c / dist;
  t.moveTo(e, a);
  for (let f = 1; f < r; f++) {
    const v = f / r,
      g = (Math.random() * 2 - 1) * n * Math.sin(v * Math.PI);
    t.lineTo(e + c * v + h * g, a + u * v + p * g);
  }
  t.lineTo(o, s).stroke({ color: i, width: l, alpha: d, cap: "round", join: "round" });
}
function VG(t, e, a, o, s, n = false, r = 5, i = 0) {
  const container = new Container();
  t.fxLayer.addChild(container);
  const gfx = new Graphics();
  gfx.blendMode = "add";
  const gfx2 = new Graphics();
  container.addChild(gfx2, gfx);
  const u = Array.from({ length: r }, (w, C) => ({
      model: new TG(t, n),
      phase: (C / r) * Math.PI * 2,
      delay: C * 35,
      landed: false,
      mid: { x: 0, y: 0 },
      top: { x: 0, y: 0 },
      z: 1,
    })),
    m = [],
    h = 170,
    p = 260,
    f = s + p,
    v = Math.random() * Math.PI * 2,
    g = a * (o + (1 - o) * 0.55);
  let b = i > 0 ? 0 : g,
    x = 0,
    y = false,
    M = 0;
  return {
    view: new Container(),
    update(w) {
      if (((x += w), i > 0)) {
        const S = Math.min(1, x / i);
        b = g * (0.15 + 0.85 * (1 - (1 - S) * (1 - S)));
      }
      const C = Math.min(1, Math.max(0, (x - h - 60) / 300));
      M += (w / 1e3) * Math.PI * 2 * 1.5 * C * C;
      const E = (S, k, q) => t.screenPos(e.x + Math.cos(S) * k, e.y + Math.sin(S) * k, q);
      gfx.clear();
      gfx2.clear();
      const A = x < s ? 1 : Math.max(0, 1 - (x - s) / 120);
      for (const S of u) {
        const k = v + S.phase + M,
          q = Math.min(1, Math.max(0, (x - S.delay) / h)),
          R = e.x + Math.cos(k) * b,
          I = e.y + Math.sin(k) * b,
          H = t.pixelScale(R, I) * 1.8,
          j = E(k, b, 0),
          G = (1 - q * q) * 330 - v0,
          N = (x < S.delay ? 0 : Math.min(1, q * 3)) * A;
        S.model.place(R, I, G, -k + Math.PI / 2, N, w / 1e3);
        S.landed = q >= 1;
        S.z = H;
        const W = t.world3d.project(R, I, G + v0 + (Cd - v0) * 0.45),
          ne = t.world3d.project(R, I, G + Cd);
        if (((S.mid.x = W.x), (S.mid.y = W.y), (S.top.x = ne.x), (S.top.y = ne.y), q < 1)) continue;
        const pe = x - S.delay - h;
        if (pe < 160) {
          const Pe = pe / 160;
          gfx.ellipse(j.x, j.y, (10 + 34 * Pe) * H, (4 + 13 * Pe) * H).stroke({
            color: 15398655,
            width: 2.5 * H,
            alpha: (1 - Pe) * 0.9 * A,
          });
        }
        if (
          (gfx2.ellipse(j.x, j.y + 0.5 * H, 7 * H, 2.4 * H).fill({ color: 3812900, alpha: 0.45 * A }), C > 0)
        ) {
          let Pe = j;
          for (let Ue = 1; Ue <= 10; Ue++) {
            const Z = Ue / 10,
              ge = E(k - 1.1 * C * Z, b, 0),
              ke = n ? (Z < 0.3 ? 15400959 : gn) : Z < 0.3 ? 15398655 : 10474239;
            gfx
              .moveTo(Pe.x, Pe.y)
              .lineTo(ge.x, ge.y)
              .stroke({ color: ke, width: 6 * H * (1 - Z) + 0.5, alpha: (n ? 0.75 : 0.5) * C * (1 - Z) * A });
            Pe = ge;
          }
          if (n) {
            const Ue = E(k - 1.1 * C, b, 0);
            nr(gfx, j.x, j.y - 2 * H, Ue.x, Ue.y, 7 * H, 6, gn, 3 * H, 0.6 * C * A);
            nr(gfx, j.x, j.y - 2 * H, Ue.x, Ue.y, 7 * H, 6, 16777215, 1.2 * H, 0.9 * C * A);
          }
        }
      }
      if (
        (n &&
          u.forEach((S, k) => {
            const q = u[(k + 1) % u.length];
            if (!S.landed || !q.landed || Math.random() < 0.25) return;
            const R = 10 * S.z;
            nr(gfx, S.mid.x, S.mid.y, q.mid.x, q.mid.y, R, 9, gn, 4 * S.z, 0.55 * A);
            nr(gfx, S.mid.x, S.mid.y, q.mid.x, q.mid.y, R, 9, 16777215, 1.4 * S.z, 0.95 * A);
          }),
        !y && x >= s)
      ) {
        y = true;
        for (const S of u) {
          const k = S.z;
          for (let q = 0; q < 9; q++) {
            const R = new Graphics().ellipse(0, 0, 3.4 * k, 1.8 * k).fill({ color: GS[q % GS.length] }),
              I = Math.random();
            R.position.set(S.top.x + (S.mid.x - S.top.x) * I * 2, S.top.y + (S.mid.y - S.top.y) * I * 2);
            container.addChild(R);
            const H = Math.random() * Math.PI * 2,
              j = (40 + Math.random() * 90) * k;
            m.push({
              g: R,
              x: R.x,
              y: R.y,
              vx: Math.cos(H) * j,
              vy: Math.sin(H) * j * 0.6 - 60 * k,
              spin: (Math.random() - 0.5) * 14,
              life: 0,
            });
          }
        }
      }
      for (const S of m) {
        const k = w / 1e3;
        S.life += w;
        S.vy += 90 * k;
        S.x += S.vx * k;
        S.y += S.vy * k;
        S.g.position.set(S.x, S.y);
        S.g.rotation += S.spin * k;
        S.g.alpha = Math.max(0, 1 - S.life / p);
      }
      if (x < f) return false;
      container.destroy({ children: true });
      for (const S of u) S.model.dispose();
      return true;
    },
  };
}
function UG(t, e, a, o = 1) {
  const gfx = new Graphics();
  gfx.blendMode = "add";
  t.fxLayer.addChild(gfx);
  const n = 250;
  let r = 0,
    i = 0;
  return {
    view: new Container(),
    update(l) {
      if (((r += l), r >= i)) {
        i = r + 45;
        const d = t.screenPos(e.x, e.y, 42),
          c = t.screenPos(a.x, a.y, 42),
          u = t.pixelScale(a.x, a.y) * o,
          m = Math.min(26, Math.hypot(c.x - d.x, c.y - d.y) * 0.18) * u + 3,
          h = 1 - r / n;
        gfx.clear();
        nr(gfx, d.x, d.y, c.x, c.y, m, 8, gn, 7 * u, 0.45 * h);
        nr(gfx, d.x, d.y, c.x, c.y, m, 8, 15400959, 2.2 * u, h);
        gfx.circle(c.x, c.y, 9 * u).fill({ color: gn, alpha: 0.35 * h });
      }
      return r < n ? false : (gfx.destroy(), true);
    },
  };
}
let hh = null;
function WG() {
  if (hh) return hh;
  const t = (s) => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      const ctx = canvas.getContext("2d");
      ctx.translate(128, 128);
      ctx.lineCap = "round";
      s(ctx);
      return PixiTexture.from(canvas);
    },
    e = t((ctx) => {
      for (let n = 0; n < 3; n++) {
        const r = (n * Math.PI * 2) / 3;
        for (const [i, l, d] of [
          [10, 0.35, 14],
          [3.5, 1, 6],
        ]) {
          ctx.beginPath();
          ctx.arc(0, 0, 112, r, r + 1.7);
          ctx.strokeStyle = `rgba(255,255,255,${l})`;
          ctx.lineWidth = i;
          ctx.shadowColor = "white";
          ctx.shadowBlur = d;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(Math.cos(r + 1.7) * 112, Math.sin(r + 1.7) * 112, 6, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      for (let n = 0; n < 48; n++) {
        const r = (n / 48) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(r) * 98, Math.sin(r) * 98, n % 4 === 0 ? 2.4 : 1.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.fill();
      }
    }),
    a = t((ctx) => {
      ctx.beginPath();
      ctx.arc(0, 0, 78, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.3)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      for (let n = 0; n < 8; n++) {
        ctx.save();
        ctx.rotate((n / 8) * Math.PI * 2);
        ctx.beginPath();
        ctx.moveTo(0, -84);
        ctx.lineTo(6, -70);
        ctx.lineTo(0, -56);
        ctx.lineTo(-6, -70);
        ctx.closePath();
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.shadowColor = "white";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-16, -70);
        ctx.lineTo(-10, -70);
        ctx.moveTo(10, -70);
        ctx.lineTo(16, -70);
        ctx.strokeStyle = "rgba(255,255,255,0.7)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }
    }),
    o = t((ctx) => {
      const radialGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 128);
      radialGradient.addColorStop(0, "rgba(255,255,255,0.55)");
      radialGradient.addColorStop(0.5, "rgba(255,255,255,0.22)");
      radialGradient.addColorStop(0.85, "rgba(255,255,255,0.08)");
      radialGradient.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = radialGradient;
      ctx.fillRect(-128, -128, 256, 256);
    });
  hh = { outer: e, inner: a, glow: o };
  return hh;
}
function lX(game, e, a) {
  const o = WG(),
    s = game.groundSprite(o.glow),
    n = game.groundSprite(o.outer),
    r = game.groundSprite(o.inner);
  s.tint = gn;
  n.tint = 10479359;
  r.tint = gn;
  const gfx = new Graphics(),
    gfx2 = new Graphics();
  gfx.blendMode = "add";
  gfx2.blendMode = "add";
  game.fxLayer.addChild(gfx, gfx2);
  const d = 52,
    c = 380,
    u = 1100,
    m = 92,
    h = (x, y, M, w, C = 0) => {
      const E = [];
      for (let A = 0; A <= w; A++) {
        const S = y + ((M - y) * A) / w,
          k = game.screenPos(e.x + Math.cos(S) * x, e.y + Math.sin(S) * x, C);
        E.push(k.x, k.y);
      }
      return E;
    },
    p = [0, 0.5].map((x) => ({ phase: x, trail: [] }));
  let f = 0,
    v = 0,
    g = 250,
    b = null;
  return {
    view: new Container(),
    update(x) {
      f += x;
      const y = a(),
        M = game.pixelScale(e.x, e.y);
      let w = Math.min(1, y / 250);
      if (y < 1e3) {
        w *= 0.55 + 0.45 * Math.abs(Math.sin(f / 55));
      }
      const C = 0.75 + 0.25 * Math.sin(f / 140),
        E = f / 900;
      for (const A of [s, n, r]) {
        A.x = e.x;
        A.y = e.y;
      }
      if (
        ((s.size = d * 2.6),
        (s.alpha = 0.55 * C * w),
        (n.size = d * 2.2),
        (n.rotation = E),
        (n.alpha = (0.75 + 0.25 * C) * w),
        (r.size = d * 2.2),
        (r.rotation = -E * 1.4),
        (r.alpha = w),
        gfx.clear(),
        f < c)
      ) {
        const A = f / c,
          S = 1 - A;
        gfx.poly(h(d * (0.4 + 1.6 * A), 0, Math.PI * 2, 36), true).stroke({
          color: 15400959,
          width: 4 * M * S,
          alpha: S,
        });
        const k = game.screenPos(e.x, e.y, 45);
        gfx.circle(k.x, k.y, (20 + 40 * A) * M).fill({ color: gn, alpha: 0.4 * S });
        gfx.circle(k.x, k.y, (10 + 14 * A) * M).fill({ color: 16777215, alpha: 0.6 * S });
      }
      for (const A of p) {
        const S = (((f / u + A.phase) % 1) + 1) % 1,
          k = S * Math.PI * 4 + A.phase * Math.PI,
          q = 20 * (1 - S * 0.45),
          R = game.screenPos(e.x + Math.cos(k) * q, e.y + Math.sin(k) * q * 0.6, 6 + S * m);
        if (S < 0.04) {
          A.trail.length = 0;
        }
        A.trail.push(R);
        if (A.trail.length > 9) {
          A.trail.shift();
        }
        const I = Math.min(1, S / 0.1, (1 - S) / 0.15) * w;
        for (let H = 1; H < A.trail.length; H++) {
          const j = H / A.trail.length;
          gfx
            .moveTo(A.trail[H - 1].x, A.trail[H - 1].y)
            .lineTo(A.trail[H].x, A.trail[H].y)
            .stroke({ color: gn, width: 3.2 * M * j, alpha: 0.7 * j * I, cap: "round" });
        }
        gfx.circle(R.x, R.y, 5 * M).fill({ color: gn, alpha: 0.35 * I });
        gfx.circle(R.x, R.y, 2.2 * M).fill({ color: 16777215, alpha: I });
      }
      if (f >= v) {
        v = f + 80;
        gfx2.clear();
        for (let A = 0; A < 2; A++) {
          const S = Math.random() < 0.5 ? -1 : 1,
            k = 15 + Math.random() * 55,
            q = k + 14 + Math.random() * 18,
            R = game.screenPos(e.x + S * (8 + Math.random() * 6), e.y, k),
            I = game.screenPos(e.x + S * (14 + Math.random() * 10), e.y, q);
          nr(gfx2, R.x, R.y, I.x, I.y, 5 * M, 4, gn, 3 * M, 0.55 * w);
          nr(gfx2, R.x, R.y, I.x, I.y, 5 * M, 4, 16777215, 1 * M, 0.95 * w);
        }
        if (f >= g && y > 300) {
          g = f + 550 + Math.random() * 600;
          const A = Math.random() * Math.PI * 2;
          b = { x: e.x + Math.cos(A) * d, y: e.y + Math.sin(A) * d, t: f };
        }
        if (b && f - b.t < 200) {
          const A = 1 - (f - b.t) / 200,
            S = game.screenPos(e.x, e.y, m + 25),
            k = game.screenPos(b.x, b.y, 0);
          nr(gfx2, S.x, S.y, k.x, k.y, 12 * M, 7, gn, 6 * M, 0.5 * A * w);
          nr(gfx2, S.x, S.y, k.x, k.y, 12 * M, 7, 15400959, 1.8 * M, A * w);
          gfx2.ellipse(k.x, k.y, 12 * M, 6 * M).fill({ color: 15400959, alpha: 0.55 * A * w });
        }
      }
      return y > 0 ? false : (gfx.destroy(), gfx2.destroy(), s.dispose(), n.dispose(), r.dispose(), true);
    },
  };
}
function ZE(t, e, a, o = false) {
  const gfx = new Graphics();
  gfx.blendMode = "add";
  t.fxLayer.addChild(gfx);
  const n = o
      ? [
          { delay: 0, color: 16773296 },
          { delay: 80, color: 16756794 },
          { delay: 160, color: 16734762 },
          { delay: 240, color: 16765530 },
        ]
      : [
          { delay: 0, color: 16774102 },
          { delay: 90, color: 13153520 },
          { delay: 180, color: 10848992 },
        ],
    r = o ? 1.5 : 1,
    i = 420,
    l = n[n.length - 1].delay + i + 60,
    d = Array.from({ length: 12 }, (u, m) => ({
      a: (m / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.25,
      len: 0.7 + Math.random() * 0.6,
    }));
  t.shake(0.18, 3);
  let c = 0;
  return {
    view: new Container(),
    update(u) {
      c += u;
      gfx.clear();
      const m = t.screenPos(e.x, e.y, 0),
        h = t.screenPos(e.x + a, e.y, 0),
        p = t.screenPos(e.x, e.y + a, 0),
        dist = Math.hypot(h.x - m.x, h.y - m.y),
        dist2 = Math.hypot(p.x - m.x, p.y - m.y),
        g = t.pixelScale(e.x, e.y);
      for (const x of n) {
        const y = Math.min(1, Math.max(0, (c - x.delay) / i));
        if (y <= 0 || y >= 1) continue;
        const w = 0.12 + 0.88 * (1 - (1 - y) ** 3);
        gfx.ellipse(m.x, m.y, dist * w, dist2 * w).stroke({
          color: x.color,
          width: (12 - 9 * y) * g * r,
          alpha: 0.85 * (1 - y * y),
        });
      }
      const b = Math.min(1, c / 260);
      if (b < 1) {
        const x = t.screenPos(e.x, e.y, 78);
        for (const y of d) {
          const M = (16 + 34 * b) * g,
            w = M + (16 - 10 * b) * y.len * g;
          gfx
            .moveTo(x.x + Math.cos(y.a) * M, x.y + Math.sin(y.a) * M)
            .lineTo(x.x + Math.cos(y.a) * w, x.y + Math.sin(y.a) * w)
            .stroke({ color: 16777215, width: 3 * g, alpha: 1 - b, cap: "round" });
        }
      }
      return c < l ? false : (gfx.destroy(), true);
    },
  };
}
function kf(t, e) {
  const gfx = new Graphics(),
    o = (r, i) =>
      gfx
        .moveTo(-9, r - 5)
        .lineTo(0, r + 4)
        .lineTo(9, r - 5)
        .stroke({ color: 9334744, width: 4, alpha: i, cap: "round", join: "round" })
        .moveTo(-9, r - 5)
        .lineTo(0, r + 4)
        .lineTo(9, r - 5)
        .stroke({ color: 15129855, width: 1.6, alpha: i, cap: "round", join: "round" }),
    s = 750;
  let n = 0;
  return {
    view: gfx,
    anchor: { x: t, y: e },
    lift: 70,
    upright: true,
    update(r) {
      n += r;
      const i = Math.min(1, n / s),
        l = i < 0.2 ? i / 0.2 : 1 - (i - 0.2) / 0.8;
      gfx.clear();
      o(-14 + 22 * i, l);
      o(-2 + 22 * i, l * 0.7);
      return i >= 1;
    },
  };
}
function dX(t, e, a, o = 0) {
  const gfx = new Graphics();
  gfx.blendMode = "add";
  t.fxLayer.addChild(gfx);
  const n = 360,
    r = [],
    i = (Math.random() - 0.5) * 2;
  let l = -o;
  return {
    view: new Container(),
    update(d) {
      if (((l += d), gfx.clear(), l < 0)) return false;
      const c = Math.min(1, l / n),
        u = c * c,
        m = e.x + (a.x - e.x) * u,
        h = e.y + (a.y - e.y) * u,
        p = t.screenPos(m, h, 35 + 10 * u + Math.sin(c * Math.PI) * 45),
        f = t.screenPos(e.x, e.y, 0),
        v = t.screenPos(a.x, a.y, 0),
        dist = Math.hypot(v.x - f.x, v.y - f.y) || 1,
        b = Math.sin(c * Math.PI) * i * 30,
        x = p.x + (-(v.y - f.y) / dist) * b,
        y = p.y + ((v.x - f.x) / dist) * b;
      r.unshift({ x, y });
      if (r.length > 7) {
        r.pop();
      }
      const M = t.pixelScale(m, h);
      r.forEach((w, C) =>
        gfx.circle(w.x, w.y, (6 - C * 0.7) * M).fill({ color: 16756794, alpha: 0.5 * (1 - C / 7) }),
      );
      gfx.circle(x, y, 7 * M).fill({ color: 16765530, alpha: 0.55 });
      gfx.circle(x, y, 3.2 * M).fill({ color: 16777215, alpha: 0.95 });
      return c < 1 ? false : (gfx.destroy(), true);
    },
  };
}
function cX(t, e, a) {
  const gfx = new Graphics();
  gfx.blendMode = "add";
  t.fxLayer.addChild(gfx);
  const s = [];
  let n = 0;
  return {
    view: new Container(),
    update(r) {
      const i = Math.max(0, Math.min(1, a()));
      for (n += (r / 1e3) * (i > 0 ? 12 + 36 * i : 0); n >= 1; ) {
        n -= 1;
        s.push({
          a: Math.random() * Math.PI * 2,
          r: 0.6 + Math.random() * 0.5,
          life: 0,
          max: 500 + Math.random() * 300,
          color: Math.random() < 0.5 ? 16742954 : 16765530,
          size: 3.5 + Math.random() * 3,
        });
      }
      gfx.clear();
      const l = t.pixelScale(e.x, e.y),
        d = t.screenPos(e.x, e.y, 0);
      if (i > 0) {
        gfx.ellipse(d.x, d.y, 32 * l, 12 * l).fill({ color: 16747066, alpha: 0.18 + 0.22 * i });
        gfx.ellipse(d.x, d.y - 40 * l, 24 * l, 46 * l).fill({ color: 16756794, alpha: 0.06 + 0.1 * i });
      }
      for (let c = s.length - 1; c >= 0; c--) {
        const u = s[c];
        u.life += r;
        const m = u.life / u.max;
        if (m >= 1) {
          s.splice(c, 1);
          continue;
        }
        const h = d.x + Math.cos(u.a) * 22 * u.r * l,
          p = d.y + Math.sin(u.a) * 9 * u.r * l - (8 + 95 * m) * l;
        gfx.circle(h, p, u.size * (1 - m * 0.6) * l).fill({ color: u.color, alpha: 0.8 * (1 - m) });
      }
      return i > 0 || s.length ? false : (gfx.destroy(), true);
    },
  };
}
function Tf(t, e, a = 1) {
  const gfx = new Graphics();
  gfx.blendMode = "add";
  gfx.position.set(t, e);
  const s = 260;
  let n = 0;
  return {
    view: gfx,
    upright: true,
    update(r) {
      n += r;
      const i = Math.min(1, n / s);
      gfx.clear();
      gfx
        .circle(0, 0, (8 + 22 * i) * a)
        .stroke({ color: 16765530, width: (4 * (1 - i) + 1) * a, alpha: 1 - i });
      const l = 14 * a * (1 - i * 0.5);
      gfx
        .rect(-1.5, -l, 3, l * 2)
        .fill({ color: 16777215, alpha: 1 - i })
        .rect(-l, -1.5, l * 2, 3)
        .fill({ color: 16777215, alpha: 1 - i });
      return i >= 1;
    },
  };
}
function uX(t, e, a, o) {
  const gfx = new Graphics();
  gfx.blendMode = "add";
  gfx.position.set(e, a);
  const n = 420,
    r = Array.from({ length: 6 + Math.min(o, 8) }, () => ({
      a: Math.random() * Math.PI * 2,
      len: 0.6 + Math.random() * 0.6,
    })),
    i = 1 + Math.min(o, 8) * 0.12;
  let l = 0;
  return {
    view: gfx,
    update(d) {
      l += d;
      const c = Math.min(1, l / n),
        u = 1 - (1 - c) ** 3;
      gfx.clear();
      gfx
        .circle(0, 0, (20 + 60 * u) * i)
        .stroke({ color: 16765530, width: 10 * (1 - c) + 1, alpha: 0.9 * (1 - c) });
      gfx
        .circle(0, 0, (10 + 40 * u) * i)
        .stroke({ color: 16777215, width: 5 * (1 - c) + 0.5, alpha: 0.8 * (1 - c) });
      for (const m of r) {
        const h = 12 * i,
          p = h + 50 * m.len * u * i;
        gfx
          .moveTo(Math.cos(m.a) * h, Math.sin(m.a) * h)
          .lineTo(Math.cos(m.a) * p, Math.sin(m.a) * p)
          .stroke({ color: 16773296, width: 3, alpha: 1 - c });
      }
      return c >= 1;
    },
  };
}
function lightningStrike(game, e, a, o) {
  const s = [
    { s: game.groundSprite(Ir(0.82)), delay: 0, color: 16756832 },
    { s: game.groundSprite(Ir(0.9)), delay: 80, color: 16773312 },
  ];
  for (const u of s) {
    u.s.tint = u.color;
    u.s.alpha = 0;
    u.s.x = e;
    u.s.y = a;
  }
  const gfx = new Graphics();
  game.fxLayer.addChild(gfx);
  const r = Array.from({ length: 12 }, (u, m) => ({
      a: (m / 12) * Math.PI * 2 + Math.random() * 0.4,
      d: 0.75 + Math.random() * 0.3,
      size: 0.8 + Math.random() * 0.6,
    })),
    i = Array.from({ length: 12 }, () => ({
      a: Math.random() * Math.PI * 2,
      d: 0.4 + Math.random() * 0.6,
      up: 40 + Math.random() * 50,
      size: 2 + Math.random() * 2,
    })),
    l = 300,
    d = 520;
  let c = 0;
  return {
    view: new Container(),
    update(u) {
      c += u;
      for (const f of s) {
        const v = Math.min(1, Math.max(0, (c - f.delay) / l)),
          g = 1 - (1 - v) ** 3;
        f.s.size = 2 * o * (0.15 + 0.85 * g);
        f.s.alpha = v <= 0 ? 0 : 0.95 * (1 - v * v);
      }
      gfx.clear();
      const m = game.pixelScale(e, a),
        h = Math.min(1, c / d),
        p = 1 - (1 - h) ** 2;
      for (const f of r) {
        const v = o * f.d * p,
          g = game.screenPos(e + Math.cos(f.a) * v, a + Math.sin(f.a) * v, 6);
        gfx.circle(g.x, g.y, (8 + 14 * h) * f.size * m).fill({ color: 12096362, alpha: 0.6 * (1 - h) });
      }
      for (const f of i) {
        const v = o * f.d * p,
          g = game.screenPos(e + Math.cos(f.a) * v, a + Math.sin(f.a) * v, f.up * 4 * h * (1 - h));
        gfx.rect(g.x - f.size * m, g.y - f.size * m, f.size * 2 * m, f.size * 2 * m).fill({
          color: 7031346,
          alpha: 1 - h * h,
        });
      }
      if (c < d) return false;
      for (const f of s) f.s.dispose();
      gfx.destroy();
      return true;
    },
  };
}
function OS(t, e, a, o, s, n, r, i, l) {
  const d = [];
  for (let c = 0; c < 10; c++) {
    const u = (c / 10) * Math.PI * 2,
      m = Math.cos(u) * s,
      h = Math.sin(u) * n;
    d.push(e + m * Math.cos(o) - h * Math.sin(o), a + m * Math.sin(o) + h * Math.cos(o));
  }
  t.poly(d).stroke({ color: r, width: i, alpha: l });
}
const KG = [16734762, 16765562, 16742970];
function mX(t, e, a, o, s = KG) {
  const gfx = new Graphics();
  t.fxLayer.addChild(gfx);
  const gfx2 = new Graphics();
  gfx2.blendMode = "add";
  t.fxLayer.addChild(gfx2);
  const i = 110;
  let l = 0;
  return {
    view: new Container(),
    update(d) {
      l += d;
      gfx.clear();
      gfx2.clear();
      const c = t.screenPos(e.x, e.y, 40),
        u = t.screenPos(a.x, a.y, 28),
        m = t.pixelScale(e.x, e.y),
        h = Math.min(1, l / i),
        p = c.x + (u.x - c.x) * h,
        f = c.y + (u.y - c.y) * h,
        dist = Math.hypot(p - c.x, f - c.y),
        angle = Math.atan2(f - c.y, p - c.x),
        b = l < o * 0.7 ? 1 : Math.max(0, 1 - (l - o * 0.7) / (o * 0.3)),
        x = 9 * m,
        y = Math.max(1, Math.floor(dist / x));
      gfx2
        .moveTo(c.x, c.y)
        .lineTo(p, f)
        .stroke({ color: s[0], width: 9 * m, alpha: 0.28 * b, cap: "round" });
      for (let M = 0; M < y; M++) {
        const w = (M + 0.5) / y,
          C = c.x + (p - c.x) * w,
          E = c.y + (f - c.y) * w;
        if (M % 2) {
          OS(gfx, C, E, angle, 5.5 * m, 1.4 * m, s[1], 1.6 * m, b);
        } else {
          OS(gfx, C, E, angle, 5.5 * m, 3.2 * m, s[2], 2 * m, b);
        }
      }
      return l < o ? false : (gfx.destroy(), gfx2.destroy(), true);
    },
  };
}
function hX(t, e, a) {
  const gfx = new Graphics();
  gfx.blendMode = "add";
  t.fxLayer.addChild(gfx);
  const s = Array.from({ length: 22 }, () => ({
      a: Math.random() * Math.PI * 2,
      sp: 140 + Math.random() * 160,
      up: 60 + Math.random() * 80,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 16,
      size: 4 + Math.random() * 5,
    })),
    n = 650;
  let r = 0;
  return {
    view: new Container(),
    update(i) {
      r += i;
      gfx.clear();
      const l = Math.min(1, r / n),
        d = r / 1e3,
        c = t.pixelScale(e, a);
      for (const u of s) {
        const m = u.sp * d,
          h = 40 + u.up * d * 2 - 260 * d * d,
          p = t.screenPos(e + Math.cos(u.a) * m, a + Math.sin(u.a) * m, Math.max(0, h)),
          f = u.rot + u.vr * d,
          v = u.size * c;
        gfx
          .poly([
            p.x + Math.cos(f) * v,
            p.y + Math.sin(f) * v,
            p.x + Math.cos(f + 2.3) * v * 0.7,
            p.y + Math.sin(f + 2.3) * v * 0.7,
            p.x + Math.cos(f + 4) * v * 0.5,
            p.y + Math.sin(f + 4) * v * 0.5,
          ])
          .fill({ color: l < 0.4 ? 16773312 : 16762976, alpha: 1 - l });
      }
      return r < n ? false : (gfx.destroy(), true);
    },
  };
}

export { Tf as Tf_2, UG, VG, ZE, cX, dX, gn as gn_2, hX, kf, lX, lightningStrike, mX, uX };
