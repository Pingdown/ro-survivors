import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { assets } from "../motor/recursos.js";

const Qp = !!globalThis.__roHeadless;
const m6 = 320;
const h6 = 320;
class i1 {
  constructor(e, a, o, s = 1, n = 0) {
    __publicField(this, "view", new Container());
    __publicField(this, "upright", true);
    __publicField(this, "lift");
    __publicField(this, "data");
    __publicField(this, "sprites");
    __publicField(this, "t", 0);
    __publicField(this, "end");
    __publicField(this, "loopMs", 0);
    __publicField(this, "hold", null);
    __publicField(this, "inner", new Container());
    __publicField(this, "onlyLayers", null);
    __publicField(this, "built", false);
    __publicField(this, "total", 0);
    this.data = e;
    this.loopMs = n;
    this.view.position.set(a, o);
    this.inner.scale.set(s);
    this.view.addChild(this.inner);
    this.sprites = e.layers.map(() => null);
    this.build();
    this.end = Math.max(
      ...e.layers.map((layer) => {
        var i;
        return ((i = layer.keys[layer.keys.length - 1]) == null ? undefined : i.f) ?? 0;
      }),
    );
    this.update(0);
  }
  build() {
    if (!(this.built || !this.data.ready || Qp)) {
      this.built = true;
      this.sprites = this.data.layers.map((layer, a) => {
        if (!layer.tex.length || !layer.keys.length || (this.onlyLayers && !this.onlyLayers.includes(a)))
          return null;
        const sprite = new Sprite(layer.tex[0]);
        sprite.anchor.set(0.5);
        sprite.visible = false;
        this.inner.addChild(sprite);
        return sprite;
      });
    }
  }
  only(e) {
    this.onlyLayers = e;
    this.sprites = this.sprites.map((sprite, o) =>
      !sprite || e.includes(o) ? sprite : (sprite.destroy(), null),
    );
    return this;
  }
  holdAt(e, a) {
    this.hold = { at: e, left: a };
  }
  update(e) {
    this.t += e;
    this.total += e;
    let a = (this.t / 1e3) * this.data.fps;
    if (
      (this.hold &&
        a >= this.hold.at &&
        this.hold.left > 0 &&
        ((this.hold.left -= e), (a = this.hold.at), (this.t = (a / this.data.fps) * 1e3)),
      this.loopMs > 0 && a > this.end && ((this.t = 0), (a = 0)),
      this.build(),
      !Qp &&
        this.built &&
        this.data.layers.forEach((layer, s) => {
          const n = this.sprites[s];
          if (n) {
            this.pose(n, layer.keys, a, layer.tex);
          }
        }),
      this.loopMs > 0)
    ) {
      const o = this.loopMs - this.total;
      this.view.alpha = Math.max(0, Math.min(1, o / 500));
      return o <= 0;
    }
    return a > this.end;
  }
  pose(e, a, o, s) {
    let n = null,
      r = null;
    for (const g of a) {
      if (g.f > o) break;
      if (g.t === 0) {
        n = g;
        r = null;
      } else {
        if (n && g.f === n.f) {
          r = g;
        }
      }
    }
    if (!n || (!r && o - n.f >= 1)) {
      e.visible = false;
      return;
    }
    const i = r ? o - n.f : 0,
      l = (g) => n.xy[g] + (r ? r.xy[g] * i : 0),
      d = l(0),
      c = l(1),
      u = l(4),
      m = l(7),
      h = n.pos[0] + (r ? r.pos[0] * i : 0),
      p = n.pos[1] + (r ? r.pos[1] * i : 0),
      f = (n.c[3] + (r ? r.c[3] * i : 0)) / 255,
      v = (g) => Math.max(0, Math.min(255, Math.round(n.c[g] + (r ? r.c[g] * i : 0))));
    if (
      ((e.visible = f > 0.01),
      e.position.set(h - m6 + (d + c) / 2, p - h6 + (u + m) / 2),
      e.scale.set((c - d) / e.texture.width, (m - u) / e.texture.height),
      (e.rotation = ((n.a + (r ? r.a * i : 0)) * Math.PI) / 180),
      (e.alpha = Math.min(1, f)),
      (e.tint = (v(0) << 16) | (v(1) << 8) | v(2)),
      (e.blendMode = n.add ? "add" : "normal"),
      s.length > 1)
    ) {
      let g = n.af ?? 0;
      const b = (r == null ? undefined : r.ani) ?? 0,
        x = (r == null ? undefined : r.d) ?? 0;
      if (r && b === 1) {
        g = (n.af ?? 0) + (r.af ?? 0) * i;
      } else {
        if (b === 2) {
          g = Math.min((n.af ?? 0) + x * i, s.length - 1);
        } else {
          if (b === 3) {
            g = ((n.af ?? 0) + x * i) % s.length;
          } else {
            if (b === 4) {
              g = ((((n.af ?? 0) - x * i) % s.length) + s.length) % s.length;
            }
          }
        }
      }
      const y = s[Math.max(0, Math.min(s.length - 1, Math.floor(g)))];
      if (e.texture !== y) {
        const M = e.scale.x * e.texture.width,
          w = e.scale.y * e.texture.height;
        e.texture = y;
        e.scale.set(M / y.width, w / y.height);
      }
    }
  }
}
function p6(t, e, a, o, s) {
  const n = assets.str(t);
  if (!n) return null;
  const r = new i1(n, e, a);
  r.holdAt(o, s);
  return r;
}
function f6(t, e, a, o = 1, s = 0) {
  const n = assets.str(t);
  return n ? new i1(n, e, a, o, s) : null;
}

export { Qp, f6 as f6_2, i1, p6 as p6_2 };
