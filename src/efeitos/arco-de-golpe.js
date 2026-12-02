import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { rr, tu } from "../motor/sprite-animado.js";

let US = 1;
function Qu(t, e, a, o, s, n, r = 16758858) {
  const i = rr.v;
  r = tu(r, i);
  const l = tu(16767370, i),
    d = tu(16777215, i - 1),
    c = tu(16765562, i),
    gfx = new Graphics();
  t.fxLayer.addChild(gfx);
  const m = 140,
    h = 420,
    p = 20,
    f = 16,
    v = (US = -US),
    g = o - n * v,
    b = 2 * n * v,
    x = (A) => Math.max(0, Math.min(1, (A - g) / b)) * m,
    y = (A, S, k = f) => t.screenPos(e + Math.cos(A) * S, a + Math.sin(A) * S, k),
    M = Array.from({ length: 7 }, (A, S) => {
      const k = o + (((S + 0.5) / 7) * 2 - 1) * n * 0.85 + (Math.random() - 0.5) * 0.1;
      return { a: k, d0: 0.2 + Math.random() * 0.2, len: 0.3 + Math.random() * 0.3, delay: x(k) };
    }),
    w = Array.from({ length: 18 }, () => {
      const A = o + (Math.random() * 2 - 1) * n;
      return {
        a: A,
        d: s * (0.8 + Math.random() * 0.2),
        v: 0.15 + Math.random() * 0.35,
        up: 10 + Math.random() * 30,
        delay: x(A),
        gold: Math.random() < 0.55,
      };
    }),
    C = (A, S, k, q, R, I) => {
      if (S - A < 0.01 || I <= 0) return;
      const H = [],
        j = [];
      for (let G = 0; G <= p; G++) {
        const N = G / p,
          W = g + b * (A + (S - A) * N),
          ne = y(W, k);
        H.push(ne.x, ne.y);
        const pe = q * Math.sin(Math.PI * N) ** 0.7,
          Pe = y(W, k - pe);
        j.unshift(Pe.x, Pe.y);
      }
      gfx.poly([...H, ...j]).fill({ color: R, alpha: I });
    };
  let E = 0;
  return {
    view: new Container(),
    update(A) {
      E += A;
      gfx.clear();
      const S = t.pixelScale(e, a),
        k = Math.min(1, E / m),
        q = Math.max(0, Math.min(k, (E - m * 0.45) / (m * 1.6))),
        R = E <= m ? 1 : Math.max(0, 1 - (E - m) / (h - m - 80)),
        I = s * (1 + 0.1 * (1 - R)),
        H = Math.min(1, E / 60) * R;
      if (H > 0) {
        const N = t.screenPos(e, a, 2),
          W = [];
        for (let ne = 0; ne <= p; ne++) {
          const pe = y(o - n + (2 * n * ne) / p, s, 2);
          W.push(pe.x, pe.y);
        }
        gfx.poly([N.x, N.y, ...W]).fill({ color: r, alpha: 0.14 * H });
        gfx.poly(W, false).stroke({ color: r, width: 2.5 * S, alpha: 0.5 * H, cap: "round" });
      }
      for (const N of M) {
        const W = (E - N.delay) / 170;
        if (W <= 0 || W >= 1) continue;
        const ne = y(N.a, s * (N.d0 + 0.7 * W)),
          pe = y(N.a, s * (N.d0 + N.len + 0.55 * W));
        gfx
          .moveTo(ne.x, ne.y)
          .lineTo(pe.x, pe.y)
          .stroke({ color: d, width: 2.2 * S, alpha: 0.85 * (1 - W), cap: "round" });
      }
      const j = Math.min(1, Math.max(0, (E - 30) / m)),
        G = Math.max(0, Math.min(j, (E - 30 - m * 0.45) / (m * 1.6)));
      if (
        (C(G, j, I * 0.74, s * 0.14, r, 0.35 * R),
        C(G, j, I * 0.74, s * 0.05, d, 0.6 * R),
        C(q, k, I, s * 0.36, r, 0.16 * R),
        C(q, k, I, s * 0.25, r, 0.32 * R),
        C(q, k, I, s * 0.15, l, 0.75 * R),
        C(q, k, I, s * 0.07, d, R),
        k - q > 0.01 && R > 0)
      ) {
        const N = [];
        for (let W = 0; W <= p; W++) {
          const ne = y(g + b * (q + ((k - q) * W) / p), I + 1.5);
          N.push(ne.x, ne.y);
        }
        gfx.poly(N, false).stroke({ color: d, width: (1.5 + 2.5 * R) * S, alpha: R, cap: "round" });
      }
      for (const N of w) {
        const W = (E - N.delay) / 260;
        if (W <= 0 || W >= 1) continue;
        const ne = N.d + N.v * (E - N.delay),
          pe = y(N.a, ne, f + N.up * 4 * W * (1 - W));
        gfx.circle(pe.x, pe.y, (1 + 2.4 * (1 - W)) * S).fill({ color: N.gold ? c : d, alpha: 1 - W * W });
      }
      return E < h ? false : (gfx.destroy(), true);
    },
  };
}

export { Qu };
