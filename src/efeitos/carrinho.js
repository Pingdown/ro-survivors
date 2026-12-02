import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { yl } from "../motor/sprite-animado.js";

function eP(t, e, a, o, s, n = false, r = 90) {
  var C;
  const i = e.x,
    l = e.y,
    cart = t.player.sprite.sheets.cart;
  let c = null;
  const u = [],
    gfx = new Graphics();
  gfx.blendMode = "add";
  const gfx2 = new Graphics();
  if ((t.fxLayer.addChildAt(gfx2, 0), t.fxLayer.addChild(gfx), cart)) {
    const E = cart.action("walk").dirs[yl(a.x - i, a.y - l) % 8],
      A = ((C = E == null ? undefined : E[0]) == null ? undefined : C[0]) ?? -1;
    if (A >= 0) {
      for (const S of [0.18, 0.34]) {
        const sprite = new Sprite(cart.textures[A]);
        sprite.alpha = S;
        sprite.tint = n ? 16765802 : 15266559;
        t.fxLayer.addChild(sprite);
        u.push(sprite);
      }
      c = new Sprite(cart.textures[A]);
      t.fxLayer.addChild(c);
    }
  }
  const p = t.screenPos(i, l, 30),
    f = t.screenPos(a.x, a.y, 30),
    angle = Math.atan2(f.y - p.y, f.x - p.x),
    g = Array.from({ length: 7 }, () => ({
      a: angle + Math.PI + (Math.random() - 0.5) * 1.8,
      d: 0.6 + Math.random() * 0.6,
    })),
    b = 260,
    x = (Math.random() < 0.5 ? -1 : 1) * 0.5,
    y = [];
  let M = 0,
    w = false;
  return {
    view: new Container(),
    update(E) {
      M += E;
      const A = Math.min(1, M / o),
        S = i + (a.x - i) * A,
        k = l + (a.y - l) * A,
        q = r * Math.sin(Math.PI * A) * (1 - 0.25 * A),
        R = t.pixelScale(S, k),
        I = t.screenPos(S, k, 0);
      gfx2
        .clear()
        .ellipse(I.x, I.y, 18 * R * (1 - q / 220), 7 * R * (1 - q / 220))
        .fill({ color: 0, alpha: 0.3 });
      const H = t.screenPos(S, k, q),
        j = Math.sin(A * Math.PI) * x;
      if ((y.unshift({ x: H.x, y: H.y, rot: j }), y.length > 10 && y.pop(), gfx.clear(), M < b)) {
        const G = M / b,
          N = t.pixelScale(i, l),
          W = t.screenPos(i, l, 30);
        for (let pe = 0; pe < 3; pe++) {
          const Pe = (22 + pe * 14 + 60 * G) * N;
          gfx.arc(W.x, W.y, Pe, angle - 0.55 + pe * 0.08, angle + 0.55 - pe * 0.08).stroke({
            color: n ? 16769946 : 15923455,
            width: (5 - pe) * N * (1 - G),
            alpha: 0.85 * (1 - G),
          });
        }
        const ne = t.screenPos(i, l, 0);
        for (const pe of g) {
          const Pe = (10 + 40 * G) * pe.d * N;
          gfx.circle(ne.x + Math.cos(pe.a) * Pe, ne.y + Math.sin(pe.a) * Pe * 0.5, (6 + 8 * G) * N).fill({
            color: 14271648,
            alpha: 0.35 * (1 - G),
          });
        }
      }
      if (y.length > 1) {
        for (let Ue = 1; Ue < y.length; Ue++) {
          const Z = Ue / y.length;
          gfx
            .moveTo(y[Ue - 1].x, y[Ue - 1].y - 8 * R)
            .lineTo(y[Ue].x, y[Ue].y - 8 * R)
            .stroke({
              color: n ? 16765802 : 16777215,
              width: 9 * R * (1 - Z),
              alpha: (n ? 0.8 : 0.5) * (1 - Z),
              cap: "round",
            });
        }
        const G = y[Math.min(4, y.length - 1)],
          N = H.x - G.x,
          W = H.y - G.y,
          dist = Math.hypot(N, W) || 1,
          pe = -W / dist,
          Pe = N / dist;
        for (const Ue of [-14, -5, 6, 15]) {
          const Z = H.x + pe * Ue * R - (N / dist) * 10 * R,
            ge = H.y - 8 * R + Pe * Ue * R - (W / dist) * 10 * R,
            ke = (26 + Math.abs(Ue)) * R;
          gfx
            .moveTo(Z, ge)
            .lineTo(Z - (N / dist) * ke, ge - (W / dist) * ke)
            .stroke({ color: n ? 16769946 : 15398143, width: 2 * R, alpha: 0.7, cap: "round" });
        }
      }
      if (
        (c &&
          (c.position.set(H.x, H.y),
          c.scale.set(R),
          (c.rotation = j),
          u.forEach((G, N) => {
            const W = y[Math.min(y.length - 1, (2 - N) * 3)];
            G.position.set(W.x, W.y);
            G.scale.set(R);
            G.rotation = W.rot;
          })),
        A < 1)
      )
        return false;
      if (!w) {
        w = true;
        s();
      }
      if (c != null) {
        c.destroy();
      }
      for (const G of u) G.destroy();
      gfx.destroy();
      gfx2.destroy();
      return true;
    },
  };
}

export { eP };
