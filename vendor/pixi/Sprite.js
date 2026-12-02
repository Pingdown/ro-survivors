import { ExtensionType, ObservablePoint } from "./ObservablePoint.js";
import { Ds_2 as Ds, PixiTexture, ct, h3 } from "./EMPTY.js";
import { Bounds } from "./Bounds.js";
import { qt_2 as qt } from "./pixi-n110.js";
import { C2, S2, Ss_2 as Ss, Tr } from "./renderGroup.js";
import { Container, k2 } from "./pixi-n177.js";

class Sprite extends k2 {
  constructor(e = PixiTexture.EMPTY) {
    e instanceof PixiTexture && (e = { texture: e });
    const { texture: a = PixiTexture.EMPTY, anchor: o, roundPixels: s, width: n, height: r, ...i } = e;
    (super({ label: "Sprite", ...i }),
      (this.renderPipeId = "sprite"),
      (this.batched = !0),
      (this._visualBounds = { minX: 0, maxX: 1, minY: 0, maxY: 0 }),
      (this._anchor = new ObservablePoint({
        _onUpdate: () => {
          this.onViewUpdate();
        },
      })),
      o ? (this.anchor = o) : a.defaultAnchor && (this.anchor = a.defaultAnchor),
      (this.texture = a),
      (this.allowChildren = !1),
      (this.roundPixels = s ?? !1),
      n !== void 0 && (this.width = n),
      r !== void 0 && (this.height = r));
  }
  static from(e, a = !1) {
    return e instanceof PixiTexture ? new Sprite(e) : new Sprite(PixiTexture.from(e, a));
  }
  set texture(e) {
    e || (e = PixiTexture.EMPTY);
    const a = this._texture;
    a !== e &&
      (a && a.dynamic && a.off("update", this.onViewUpdate, this),
      e.dynamic && e.on("update", this.onViewUpdate, this),
      (this._texture = e),
      this._width && this._setWidth(this._width, this._texture.orig.width),
      this._height && this._setHeight(this._height, this._texture.orig.height),
      this.onViewUpdate());
  }
  get texture() {
    return this._texture;
  }
  get visualBounds() {
    return (h3(this._visualBounds, this._anchor, this._texture), this._visualBounds);
  }
  get sourceBounds() {
    return (ct("8.6.1", "Sprite.sourceBounds is deprecated, use visualBounds instead."), this.visualBounds);
  }
  updateBounds() {
    const e = this._anchor,
      a = this._texture,
      o = this._bounds,
      { width: s, height: n } = a.orig;
    ((o.minX = -e._x * s), (o.maxX = o.minX + s), (o.minY = -e._y * n), (o.maxY = o.minY + n));
  }
  destroy(e = !1) {
    if ((super.destroy(e), typeof e == "boolean" ? e : e == null ? void 0 : e.texture)) {
      const o = typeof e == "boolean" ? e : e == null ? void 0 : e.textureSource;
      this._texture.destroy(o);
    }
    ((this._texture = null), (this._visualBounds = null), (this._bounds = null), (this._anchor = null));
  }
  get anchor() {
    return this._anchor;
  }
  set anchor(e) {
    typeof e == "number" ? this._anchor.set(e) : this._anchor.copyFrom(e);
  }
  get width() {
    return Math.abs(this.scale.x) * this._texture.orig.width;
  }
  set width(e) {
    (this._setWidth(e, this._texture.orig.width), (this._width = e));
  }
  get height() {
    return Math.abs(this.scale.y) * this._texture.orig.height;
  }
  set height(e) {
    (this._setHeight(e, this._texture.orig.height), (this._height = e));
  }
  getSize(e) {
    return (
      e || (e = {}),
      (e.width = Math.abs(this.scale.x) * this._texture.orig.width),
      (e.height = Math.abs(this.scale.y) * this._texture.orig.height),
      e
    );
  }
  setSize(e, a) {
    (typeof e == "object" ? ((a = e.height ?? e.width), (e = e.width)) : (a ?? (a = e)),
      e !== void 0 && this._setWidth(e, this._texture.orig.width),
      a !== void 0 && this._setHeight(a, this._texture.orig.height));
  }
}
const Z3 = new Bounds();
function T2(t, e, a) {
  const o = Z3;
  ((t.measurable = !0), S2(t, a, o), e.addBoundsMask(o), (t.measurable = !1));
}
function z2(t, e, a) {
  const o = Tr.get();
  t.measurable = !0;
  const s = Ss.get().identity(),
    n = R2(t, a, s);
  (C2(t, o, n), (t.measurable = !1), e.addBoundsMask(o), Ss.return(s), Tr.return(o));
}
function R2(t, e, a) {
  return t
    ? (t !== e && (R2(t.parent, e, a), t.updateLocalTransform(), a.append(t.localTransform)), a)
    : (qt("Mask bounds, renderable is not inside the root container"), a);
}
class q2 {
  constructor(e) {
    ((this.priority = 0),
      (this.inverse = !1),
      (this.channel = "red"),
      (this.pipe = "alphaMask"),
      e != null && e.mask && this.init(e.mask));
  }
  init(e) {
    ((this.mask = e),
      (this.renderMaskToTexture = !(e instanceof Sprite)),
      (this.mask.renderable = this.renderMaskToTexture),
      (this.mask.includeInBuild = !this.renderMaskToTexture),
      (this.mask.measurable = !1));
  }
  reset() {
    this.mask !== null && ((this.mask.measurable = !0), (this.mask = null));
  }
  addBounds(e, a) {
    this.inverse || T2(this.mask, e, a);
  }
  addLocalBounds(e, a) {
    z2(this.mask, e, a);
  }
  containsPoint(e, a) {
    const o = this.mask;
    return a(o, e);
  }
  destroy() {
    this.reset();
  }
  static test(e) {
    return e instanceof Sprite;
  }
}
q2.extension = ExtensionType.MaskEffect;
class L2 {
  constructor(e) {
    ((this.priority = 0), (this.pipe = "colorMask"), e != null && e.mask && this.init(e.mask));
  }
  init(e) {
    this.mask = e;
  }
  destroy() {}
  static test(e) {
    return typeof e == "number";
  }
}
L2.extension = ExtensionType.MaskEffect;
class D2 {
  constructor(e) {
    ((this.priority = 0), (this.pipe = "stencilMask"), e != null && e.mask && this.init(e.mask));
  }
  init(e) {
    ((this.mask = e), (this.mask.includeInBuild = !1), (this.mask.measurable = !1));
  }
  reset() {
    this.mask !== null && ((this.mask.measurable = !0), (this.mask.includeInBuild = !0), (this.mask = null));
  }
  addBounds(e, a) {
    T2(this.mask, e, a);
  }
  addLocalBounds(e, a) {
    z2(this.mask, e, a);
  }
  containsPoint(e, a) {
    const o = this.mask;
    return a(o, e);
  }
  destroy() {
    this.reset();
  }
  static test(e) {
    return e instanceof Container;
  }
}
D2.extension = ExtensionType.MaskEffect;
const ez = {
  createCanvas: (t, e) => {
    const a = document.createElement("canvas");
    return ((a.width = t), (a.height = e), a);
  },
  createImage: () => new Image(),
  getCanvasRenderingContext2D: () => CanvasRenderingContext2D,
  getWebGLRenderingContext: () => WebGLRenderingContext,
  getNavigator: () => navigator,
  getBaseUrl: () => document.baseURI ?? window.location.href,
  getFontFaceSet: () => document.fonts,
  fetch: (t, e) => fetch(t, e),
  parseXML: (t) => new DOMParser().parseFromString(t, "text/xml"),
};
let x_ = ez;
const Vo = {
  get() {
    return x_;
  },
  set(t) {
    x_ = t;
  },
};
class F2 extends Ds {
  constructor(e) {
    (e.resource || (e.resource = Vo.get().createCanvas()),
      e.width || ((e.width = e.resource.width), e.autoDensity || (e.width /= e.resolution)),
      e.height || ((e.height = e.resource.height), e.autoDensity || (e.height /= e.resolution)),
      super(e),
      (this.uploadMethodId = "image"),
      (this.autoDensity = e.autoDensity),
      this.resizeCanvas(),
      (this.transparent = !!e.transparent));
  }
  resizeCanvas() {
    (this.autoDensity &&
      "style" in this.resource &&
      ((this.resource.style.width = `${this.width}px`), (this.resource.style.height = `${this.height}px`)),
      (this.resource.width !== this.pixelWidth || this.resource.height !== this.pixelHeight) &&
        ((this.resource.width = this.pixelWidth), (this.resource.height = this.pixelHeight)));
  }
  resize(e = this.width, a = this.height, o = this._resolution) {
    const s = super.resize(e, a, o);
    return (s && this.resizeCanvas(), s);
  }
  static test(e) {
    return (
      (globalThis.HTMLCanvasElement && e instanceof HTMLCanvasElement) ||
      (globalThis.OffscreenCanvas && e instanceof OffscreenCanvas)
    );
  }
  get context2D() {
    return this._context2D || (this._context2D = this.resource.getContext("2d"));
  }
}
F2.extension = ExtensionType.TextureSource;

export { D2 as D2_2, F2, L2, Sprite, Vo, q2 };
