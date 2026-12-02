import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { assets } from "../motor/recursos.js";
import { SheetSprite, bi_2 as bi } from "../motor/sprite-animado.js";
import { Ir, Xu_2 as Xu } from "./circulos-magicos.js";

const Qn = {
  rate: 110,
  rateGold: 160,
  maxLive: 240,
  gravity: 2400,
  bounce: 0.42,
  maxBounces: 3,
  rest: 260,
  scale: 1.15,
  scaleGold: 1.35,
};
function a6(game, e, a, o, s, n = false) {
  const r = game.groundSprite(Xu());
  r.tint = n ? 16760896 : 16765802;
  r.x = e;
  r.y = a;
  r.size = o * 2.3;
  r.alpha = 0;
  const i = game.groundSprite(Ir(0.93));
  i.tint = n ? 16769162 : 16773296;
  i.x = e;
  i.y = a;
  i.size = o * 2;
  i.alpha = 0;
  const gfx = new Graphics(),
    container = new Container(),
    gfx2 = new Graphics();
  gfx2.blendMode = "add";
  game.fxLayer.addChild(gfx, container, gfx2);
  const u = [],
    m = [],
    h = bi(),
    p = (n ? Qn.rateGold : Qn.rate) * h,
    f = Math.max(12, Math.round(Qn.maxLive * h)),
    v = h < 0.5,
    g = s + 900;
  let b = 0,
    x = 0;
  const y = () => {
    const M = Math.random() * Math.PI * 2,
      w = Math.sqrt(Math.random()) * o,
      sheetSprite = new SheetSprite(assets.sheet("fx_coin"), "a0");
    sheetSprite.loop = true;
    sheetSprite.time = Math.random() * 600;
    if (n) {
      sheetSprite.tint = 16773808;
    }
    container.addChild(sheetSprite);
    u.push({
      s: sheetSprite,
      x: e + Math.cos(M) * w,
      y: a + Math.sin(M) * w,
      h: 260 + Math.random() * 120,
      v: 520 + Math.random() * 260,
      vx: 0,
      vy: 0,
      bounces: 0,
      landed: -1,
      spin: 1.4 + Math.random() * 1.2,
    });
  };
  return {
    view: new Container(),
    update(M) {
      b += M;
      const w = M / 1e3,
        C = Math.min(1, b / 200),
        E = Math.min(1, Math.max(0, (g - b) / 500)),
        A = 0.5 + 0.5 * Math.sin(b / 130);
      if (
        ((r.alpha = (n ? 0.55 : 0.4) * C * E * (0.75 + 0.25 * A)),
        (i.alpha = 0.7 * C * E * (0.6 + 0.4 * A)),
        b < s)
      )
        for (x += p * w; x >= 1; ) {
          x--;
          if (u.length < f) {
            y();
          }
        }
      if (!v) {
        gfx.clear();
      }
      gfx2.clear();
      for (const S of u) {
        if (
          S.landed < 0 &&
          ((S.v += Qn.gravity * w), (S.h -= S.v * w), (S.x += S.vx * w), (S.y += S.vy * w), S.h <= 0)
        ) {
          if (((S.h = 0), S.bounces === 0)) {
            const R = Math.random() * Math.PI * 2,
              I = 40 + Math.random() * 70;
            S.vx = Math.cos(R) * I;
            S.vy = Math.sin(R) * I * 0.6;
            m.push({
              x: S.x,
              y: S.y,
              t: b,
              dx: (Math.random() - 0.5) * 16,
              up: 14 + Math.random() * 14,
              big: true,
            });
          }
          S.bounces++;
          S.v = -S.v * Qn.bounce;
          S.vx *= 0.6;
          S.vy *= 0.6;
          if (S.bounces >= Qn.maxBounces || Math.abs(S.v) < 90) {
            S.v = 0;
            S.landed = b;
          }
        }
        S.s.update(S.landed < 0 ? M * S.spin * (S.bounces ? 0.6 : 1) : 0);
        const k = game.screenPos(S.x, S.y, S.h + 4),
          q = game.pixelScale(S.x, S.y);
        if (
          (S.s.position.set(k.x, k.y),
          S.s.scale.set((n ? Qn.scaleGold : Qn.scale) * q),
          (S.s.alpha = S.landed < 0 ? 1 : Math.max(0, 1 - (b - S.landed) / Qn.rest)),
          !v && S.landed < 0 && S.bounces === 0)
        ) {
          const R = game.screenPos(S.x, S.y, S.h + 4 + Math.min(46, S.v * 0.05));
          gfx
            .moveTo(R.x, R.y)
            .lineTo(k.x, k.y)
            .stroke({ color: n ? 16765802 : 16773296, width: 1.6 * q, alpha: n ? 0.6 : 0.45, cap: "round" });
        }
      }
      for (const S of m) {
        const k = (b - S.t) / 320;
        if (k >= 1) continue;
        const q = game.screenPos(S.x + S.dx * k, S.y, 6 + S.up * k),
          R = game.pixelScale(S.x, S.y),
          I = (3 + 4 * (1 - k)) * R,
          H = 0.85 * (1 - k);
        if (
          (gfx2
            .moveTo(q.x - I, q.y)
            .lineTo(q.x + I, q.y)
            .stroke({ color: 16774856, width: 1.6 * R, alpha: H }),
          gfx2
            .moveTo(q.x, q.y - I)
            .lineTo(q.x, q.y + I)
            .stroke({ color: 16774856, width: 1.6 * R, alpha: H }),
          S.big && !v)
        ) {
          const j = game.screenPos(S.x, S.y, 0);
          for (let G = 0; G < 4; G++) {
            const N = (G / 4) * Math.PI * 2 + S.t,
              W = (4 + 10 * k) * R;
            gfx2.circle(j.x + Math.cos(N) * W, j.y + Math.sin(N) * W * 0.5, 1.2 * R).fill({
              color: 16769162,
              alpha: H,
            });
          }
        }
      }
      for (let S = u.length - 1; S >= 0; S--) {
        if (u[S].landed >= 0 && b - u[S].landed > Qn.rest) {
          u[S].s.destroy();
          u.splice(S, 1);
        }
      }
      for (let S = m.length - 1; S >= 0; S--) {
        if (b - m[S].t > 320) {
          m.splice(S, 1);
        }
      }
      return b < g || u.length
        ? false
        : (r.dispose(),
          i.dispose(),
          container.destroy({ children: true }),
          gfx.destroy(),
          gfx2.destroy(),
          true);
    },
  };
}
function t6(game, e, a, o, s = false) {
  const n = game.groundSprite(Ir(0.8));
  n.tint = s ? 16756784 : 16765802;
  n.x = e;
  n.y = a;
  n.alpha = 0;
  const r = game.groundSprite(Xu());
  r.tint = 16773824;
  r.x = e;
  r.y = a;
  r.alpha = 0;
  const i = 360;
  let l = 0;
  return {
    view: new Container(),
    update(d) {
      l += d;
      const c = Math.min(1, l / i),
        u = 1 - (1 - c) ** 3;
      n.size = o * 2 * (0.25 + 0.8 * u);
      n.alpha = 0.95 * (1 - c * c);
      r.size = o * 2.4;
      r.alpha = (s ? 0.7 : 0.5) * (1 - c);
      return c < 1 ? false : (n.dispose(), r.dispose(), true);
    },
  };
}

export { a6, t6 };
