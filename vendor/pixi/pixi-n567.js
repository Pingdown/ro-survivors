import { Gr_2 as Gr } from "./pixi-n16.js";
import { Matrix, Point } from "./Point.js";
import { PixiTexture, Qt_2 as Qt, ct, ds } from "./EMPTY.js";
import { Bounds } from "./Bounds.js";
import { Fr } from "./pixi-n110.js";
import { Wu } from "./pixi-n482.js";
import { fL, zr_2 } from "./pixi-n548.js";

function gL(t) {
  return t.texture !== void 0;
}
const sx = {
  repeat: { addressModeU: "repeat", addressModeV: "repeat" },
  "repeat-x": { addressModeU: "repeat", addressModeV: "clamp-to-edge" },
  "repeat-y": { addressModeU: "clamp-to-edge", addressModeV: "repeat" },
  "no-repeat": { addressModeU: "clamp-to-edge", addressModeV: "clamp-to-edge" },
};
class vL {
  constructor(e, a) {
    ((this.uid = Qt("fillPattern")), (this._tick = 0), (this.transform = new Matrix()));
    const o = gL(e) ? e : { texture: e, repetition: a };
    ((this.texture = o.texture), (this.textureSpace = o.textureSpace ?? "global"));
    const s = o.repetition;
    s &&
      ((this.texture.source.style.addressModeU = sx[s].addressModeU),
      (this.texture.source.style.addressModeV = sx[s].addressModeV));
  }
  setTransform(e) {
    if (e) {
      if (this.transform.equals(e)) return;
      this.transform.copyFrom(e);
    } else {
      if (this.transform.isIdentity()) return;
      this.transform.identity();
    }
    this._tick++;
  }
  get texture() {
    return this._texture;
  }
  set texture(e) {
    this._texture !== e && ((this._texture = e), this._tick++);
  }
  get styleKey() {
    return `fill-pattern-${this.uid}-${this._tick}`;
  }
  destroy() {
    (this.texture.destroy(!0), (this.texture = null));
  }
}
function bL(t) {
  return Fr.isColorLike(t);
}
function nx(t) {
  return t instanceof vL;
}
function rx(t) {
  return t instanceof Wu;
}
function yL(t) {
  return t instanceof PixiTexture;
}
function _L(t, e, a) {
  const o = Fr.shared.setValue(e ?? 0);
  return (
    (t.color = o.toNumber()),
    (t.alpha = o.alpha === 1 ? a.alpha : o.alpha),
    (t.texture = PixiTexture.WHITE),
    { ...a, ...t }
  );
}
function xL(t, e, a) {
  return ((t.texture = e), { ...a, ...t });
}
function ix(t, e, a) {
  return (
    (t.fill = e),
    (t.color = 16777215),
    (t.texture = e.texture),
    (t.matrix = e.transform),
    (t.textureSpace = e.textureSpace),
    { ...a, ...t }
  );
}
function lx(t, e, a) {
  return (
    e.buildGradient(),
    (t.fill = e),
    (t.color = 16777215),
    (t.texture = e.texture),
    (t.matrix = e.transform),
    (t.textureSpace = e.textureSpace),
    { ...a, ...t }
  );
}
function SL(t, e) {
  const a = { ...e, ...t },
    o = Fr.shared.setValue(a.color);
  return ((a.alpha *= o.alpha), (a.color = o.toNumber()), a);
}
function eu(t, e) {
  if (t == null) return null;
  const a = {},
    o = t;
  return bL(t)
    ? _L(a, t, e)
    : yL(t)
      ? xL(a, t, e)
      : nx(t)
        ? ix(a, t, e)
        : rx(t)
          ? lx(a, t, e)
          : o.fill && nx(o.fill)
            ? ix(o, o.fill, e)
            : o.fill && rx(o.fill)
              ? lx(o, o.fill, e)
              : SL(o, e);
}
function dx(t, e) {
  const { width: a, alignment: o, miterLimit: s, cap: n, join: r, pixelLine: i, ...l } = e,
    d = eu(t, l);
  return d ? { width: a, alignment: o, miterLimit: s, cap: n, join: r, pixelLine: i, ...d } : null;
}
function wL(t, e) {
  let a = 1;
  const o = t.shapePath.shapePrimitives;
  for (let s = 0; s < o.length; s++) {
    const n = o[s].shape;
    if (n.type !== "polygon") continue;
    const r = n.points,
      i = r.length;
    if (i < 6) continue;
    const l = n.closePath;
    for (let d = 0; d < i; d += 2) {
      if (!l && (d === 0 || d === i - 2)) continue;
      const c = (d - 2 + i) % i,
        u = (d + 2) % i,
        m = r[c],
        h = r[c + 1],
        p = r[d],
        f = r[d + 1],
        v = r[u],
        g = r[u + 1],
        b = m - p,
        x = h - f,
        y = v - p,
        M = g - f,
        w = b * b + x * x,
        C = y * y + M * M;
      if (w < 1e-12 || C < 1e-12) continue;
      let S = (b * y + x * M) / Math.sqrt(w * C);
      S < -1 ? (S = -1) : S > 1 && (S = 1);
      const k = Math.sqrt((1 - S) * 0.5);
      if (k < 1e-6) continue;
      const q = Math.min(1 / k, e);
      q > a && (a = q);
    }
  }
  return a;
}
const ML = new Point();
const cx = new Matrix();
const qy = class ar extends Gr {
  constructor() {
    (super(...arguments),
      (this._gpuData = Object.create(null)),
      (this.autoGarbageCollect = !0),
      (this._gcLastUsed = -1),
      (this.uid = Qt("graphicsContext")),
      (this.dirty = !0),
      (this.batchMode = "auto"),
      (this.instructions = []),
      (this.destroyed = !1),
      (this._activePath = new zr_2()),
      (this._transform = new Matrix()),
      (this._fillStyle = { ...ar.defaultFillStyle }),
      (this._strokeStyle = { ...ar.defaultStrokeStyle }),
      (this._stateStack = []),
      (this._tick = 0),
      (this._bounds = new Bounds()),
      (this._boundsDirty = !0));
  }
  clone() {
    const e = new ar();
    return (
      (e.batchMode = this.batchMode),
      (e.instructions = this.instructions.slice()),
      (e._activePath = this._activePath.clone()),
      (e._transform = this._transform.clone()),
      (e._fillStyle = { ...this._fillStyle }),
      (e._strokeStyle = { ...this._strokeStyle }),
      (e._stateStack = this._stateStack.slice()),
      (e._bounds = this._bounds.clone()),
      (e._boundsDirty = !0),
      e
    );
  }
  get fillStyle() {
    return this._fillStyle;
  }
  set fillStyle(e) {
    this._fillStyle = eu(e, ar.defaultFillStyle);
  }
  get strokeStyle() {
    return this._strokeStyle;
  }
  set strokeStyle(e) {
    this._strokeStyle = dx(e, ar.defaultStrokeStyle);
  }
  setFillStyle(e) {
    return ((this._fillStyle = eu(e, ar.defaultFillStyle)), this);
  }
  setStrokeStyle(e) {
    return ((this._strokeStyle = eu(e, ar.defaultStrokeStyle)), this);
  }
  texture(e, a, o, s, n, r) {
    return (
      this.instructions.push({
        action: "texture",
        data: {
          image: e,
          dx: o || 0,
          dy: s || 0,
          dw: n || e.frame.width,
          dh: r || e.frame.height,
          transform: this._transform.clone(),
          alpha: this._fillStyle.alpha,
          style: a || a === 0 ? Fr.shared.setValue(a).toNumber() : 16777215,
        },
      }),
      this.onUpdate(),
      this
    );
  }
  beginPath() {
    return ((this._activePath = new zr_2()), this);
  }
  fill(e, a) {
    let o;
    const s = this.instructions[this.instructions.length - 1];
    return (
      this._tick === 0 && (s == null ? void 0 : s.action) === "stroke"
        ? (o = s.data.path)
        : (o = this._activePath.clone()),
      o
        ? (e != null &&
            (a !== void 0 &&
              typeof e == "number" &&
              (ct(
                ds,
                "GraphicsContext.fill(color, alpha) is deprecated, use GraphicsContext.fill({ color, alpha }) instead",
              ),
              (e = { color: e, alpha: a })),
            (this._fillStyle = eu(e, ar.defaultFillStyle))),
          this.instructions.push({ action: "fill", data: { style: this.fillStyle, path: o } }),
          this.onUpdate(),
          this._initNextPathLocation(),
          (this._tick = 0),
          this)
        : this
    );
  }
  _initNextPathLocation() {
    const { x: e, y: a } = this._activePath.getLastPoint(Point.shared);
    (this._activePath.clear(), this._activePath.moveTo(e, a));
  }
  stroke(e) {
    let a;
    const o = this.instructions[this.instructions.length - 1];
    return (
      this._tick === 0 && (o == null ? void 0 : o.action) === "fill"
        ? (a = o.data.path)
        : (a = this._activePath.clone()),
      a
        ? (e != null && (this._strokeStyle = dx(e, ar.defaultStrokeStyle)),
          this.instructions.push({ action: "stroke", data: { style: this.strokeStyle, path: a } }),
          this.onUpdate(),
          this._initNextPathLocation(),
          (this._tick = 0),
          this)
        : this
    );
  }
  cut() {
    for (let e = 0; e < 2; e++) {
      const a = this.instructions[this.instructions.length - 1 - e],
        o = this._activePath.clone();
      if (a && (a.action === "stroke" || a.action === "fill"))
        if (a.data.hole) a.data.hole.addPath(o);
        else {
          a.data.hole = o;
          break;
        }
    }
    return (this._initNextPathLocation(), this);
  }
  arc(e, a, o, s, n, r) {
    this._tick++;
    const i = this._transform;
    return (this._activePath.arc(i.a * e + i.c * a + i.tx, i.b * e + i.d * a + i.ty, o, s, n, r), this);
  }
  arcTo(e, a, o, s, n) {
    this._tick++;
    const r = this._transform;
    return (
      this._activePath.arcTo(
        r.a * e + r.c * a + r.tx,
        r.b * e + r.d * a + r.ty,
        r.a * o + r.c * s + r.tx,
        r.b * o + r.d * s + r.ty,
        n,
      ),
      this
    );
  }
  arcToSvg(e, a, o, s, n, r, i) {
    this._tick++;
    const l = this._transform;
    return (
      this._activePath.arcToSvg(e, a, o, s, n, l.a * r + l.c * i + l.tx, l.b * r + l.d * i + l.ty),
      this
    );
  }
  bezierCurveTo(e, a, o, s, n, r, i) {
    this._tick++;
    const l = this._transform;
    return (
      this._activePath.bezierCurveTo(
        l.a * e + l.c * a + l.tx,
        l.b * e + l.d * a + l.ty,
        l.a * o + l.c * s + l.tx,
        l.b * o + l.d * s + l.ty,
        l.a * n + l.c * r + l.tx,
        l.b * n + l.d * r + l.ty,
        i,
      ),
      this
    );
  }
  closePath() {
    var e;
    return (this._tick++, (e = this._activePath) == null || e.closePath(), this);
  }
  ellipse(e, a, o, s) {
    return (this._tick++, this._activePath.ellipse(e, a, o, s, this._transform.clone()), this);
  }
  circle(e, a, o) {
    return (this._tick++, this._activePath.circle(e, a, o, this._transform.clone()), this);
  }
  path(e) {
    return (this._tick++, this._activePath.addPath(e, this._transform.clone()), this);
  }
  lineTo(e, a) {
    this._tick++;
    const o = this._transform;
    return (this._activePath.lineTo(o.a * e + o.c * a + o.tx, o.b * e + o.d * a + o.ty), this);
  }
  moveTo(e, a) {
    this._tick++;
    const o = this._transform,
      s = this._activePath.instructions,
      n = o.a * e + o.c * a + o.tx,
      r = o.b * e + o.d * a + o.ty;
    return s.length === 1 && s[0].action === "moveTo"
      ? ((s[0].data[0] = n), (s[0].data[1] = r), this)
      : (this._activePath.moveTo(n, r), this);
  }
  quadraticCurveTo(e, a, o, s, n) {
    this._tick++;
    const r = this._transform;
    return (
      this._activePath.quadraticCurveTo(
        r.a * e + r.c * a + r.tx,
        r.b * e + r.d * a + r.ty,
        r.a * o + r.c * s + r.tx,
        r.b * o + r.d * s + r.ty,
        n,
      ),
      this
    );
  }
  rect(e, a, o, s) {
    return (this._tick++, this._activePath.rect(e, a, o, s, this._transform.clone()), this);
  }
  roundRect(e, a, o, s, n) {
    return (this._tick++, this._activePath.roundRect(e, a, o, s, n, this._transform.clone()), this);
  }
  poly(e, a) {
    return (this._tick++, this._activePath.poly(e, a, this._transform.clone()), this);
  }
  regularPoly(e, a, o, s, n = 0, r) {
    return (this._tick++, this._activePath.regularPoly(e, a, o, s, n, r), this);
  }
  roundPoly(e, a, o, s, n, r) {
    return (this._tick++, this._activePath.roundPoly(e, a, o, s, n, r), this);
  }
  roundShape(e, a, o, s) {
    return (this._tick++, this._activePath.roundShape(e, a, o, s), this);
  }
  filletRect(e, a, o, s, n) {
    return (this._tick++, this._activePath.filletRect(e, a, o, s, n), this);
  }
  chamferRect(e, a, o, s, n, r) {
    return (this._tick++, this._activePath.chamferRect(e, a, o, s, n, r), this);
  }
  star(e, a, o, s, n = 0, r = 0) {
    return (this._tick++, this._activePath.star(e, a, o, s, n, r, this._transform.clone()), this);
  }
  svg(e) {
    return (this._tick++, fL(e, this), this);
  }
  restore() {
    const e = this._stateStack.pop();
    return (
      e &&
        ((this._transform = e.transform),
        (this._fillStyle = e.fillStyle),
        (this._strokeStyle = e.strokeStyle)),
      this
    );
  }
  save() {
    return (
      this._stateStack.push({
        transform: this._transform.clone(),
        fillStyle: { ...this._fillStyle },
        strokeStyle: { ...this._strokeStyle },
      }),
      this
    );
  }
  getTransform() {
    return this._transform;
  }
  resetTransform() {
    return (this._transform.identity(), this);
  }
  rotate(e) {
    return (this._transform.rotate(e), this);
  }
  scale(e, a = e) {
    return (this._transform.scale(e, a), this);
  }
  setTransform(e, a, o, s, n, r) {
    return e instanceof Matrix
      ? (this._transform.set(e.a, e.b, e.c, e.d, e.tx, e.ty), this)
      : (this._transform.set(e, a, o, s, n, r), this);
  }
  transform(e, a, o, s, n, r) {
    return e instanceof Matrix
      ? (this._transform.append(e), this)
      : (cx.set(e, a, o, s, n, r), this._transform.append(cx), this);
  }
  translate(e, a = e) {
    return (this._transform.translate(e, a), this);
  }
  clear() {
    return (
      this._activePath.clear(),
      (this.instructions.length = 0),
      this.resetTransform(),
      this.onUpdate(),
      this
    );
  }
  onUpdate() {
    ((this._boundsDirty = !0), (this.dirty = !0), this.emit("update", this, 16));
  }
  get bounds() {
    if (!this._boundsDirty) return this._bounds;
    this._boundsDirty = !1;
    const e = this._bounds;
    e.clear();
    for (let a = 0; a < this.instructions.length; a++) {
      const o = this.instructions[a],
        s = o.action;
      if (s === "fill") {
        const n = o.data;
        e.addBounds(n.path.bounds);
      } else if (s === "texture") {
        const n = o.data;
        e.addFrame(n.dx, n.dy, n.dx + n.dw, n.dy + n.dh, n.transform);
      }
      if (s === "stroke") {
        const n = o.data,
          r = n.style.alignment;
        let i = n.style.width * (1 - r);
        n.style.join === "miter" && (i *= wL(n.path, n.style.miterLimit));
        const l = n.path.bounds;
        e.addFrame(l.minX - i, l.minY - i, l.maxX + i, l.maxY + i);
      }
    }
    return (e.isValid || e.set(0, 0, 0, 0), e);
  }
  containsPoint(e) {
    var s;
    if (!this.bounds.containsPoint(e.x, e.y)) return !1;
    const a = this.instructions;
    let o = !1;
    for (let n = 0; n < a.length; n++) {
      const r = a[n],
        i = r.data,
        l = i.path;
      if (!r.action || !l) continue;
      const d = i.style,
        c = l.shapePath.shapePrimitives;
      for (let u = 0; u < c.length; u++) {
        const m = c[u].shape;
        if (!d || !m) continue;
        const h = c[u].transform,
          p = h ? h.applyInverse(e, ML) : e;
        if (r.action === "fill") o = m.contains(p.x, p.y);
        else {
          const v = d;
          o = m.strokeContains(p.x, p.y, v.width, v.alignment);
        }
        const f = i.hole;
        if (f) {
          const v = (s = f.shapePath) == null ? void 0 : s.shapePrimitives;
          if (v) for (let g = 0; g < v.length; g++) v[g].shape.contains(p.x, p.y) && (o = !1);
        }
        if (o) return !0;
      }
    }
    return o;
  }
  unload() {
    var e;
    this.emit("unload", this);
    for (const a in this._gpuData) (e = this._gpuData[a]) == null || e.destroy();
    this._gpuData = Object.create(null);
  }
  destroy(e = !1) {
    if (this.destroyed) return;
    if (
      ((this.destroyed = !0),
      (this._stateStack.length = 0),
      (this._transform = null),
      this.unload(),
      this.emit("destroy", this),
      this.removeAllListeners(),
      typeof e == "boolean" ? e : e == null ? void 0 : e.texture)
    ) {
      const o = typeof e == "boolean" ? e : e == null ? void 0 : e.textureSource;
      (this._fillStyle.texture &&
        (this._fillStyle.fill && "uid" in this._fillStyle.fill
          ? this._fillStyle.fill.destroy()
          : this._fillStyle.texture.destroy(o)),
        this._strokeStyle.texture &&
          (this._strokeStyle.fill && "uid" in this._strokeStyle.fill
            ? this._strokeStyle.fill.destroy()
            : this._strokeStyle.texture.destroy(o)));
    }
    ((this._fillStyle = null),
      (this._strokeStyle = null),
      (this.instructions = null),
      (this._activePath = null),
      (this._bounds = null),
      (this._stateStack = null),
      (this.customShader = null),
      (this._transform = null));
  }
};
qy.defaultFillStyle = {
  color: 16777215,
  alpha: 1,
  texture: PixiTexture.WHITE,
  matrix: null,
  fill: null,
  textureSpace: "local",
};
qy.defaultStrokeStyle = {
  width: 1,
  color: 16777215,
  alpha: 1,
  alignment: 0.5,
  miterLimit: 10,
  cap: "butt",
  join: "miter",
  texture: PixiTexture.WHITE,
  matrix: null,
  fill: null,
  textureSpace: "local",
  pixelLine: !1,
};
let md = qy;

export { dx, eu, md, vL };
