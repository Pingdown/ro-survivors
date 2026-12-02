import { Transform } from "./Transform.js";
import { ObservablePoint } from "./ObservablePoint.js";
import { PixiTexture, ct, ds } from "./EMPTY.js";
import { k2 } from "./pixi-n177.js";
import { No } from "./pixi-n196.js";

const TilingSprite = class ym extends k2 {
  constructor(...e) {
    let t = e[0] || {};
    (t instanceof PixiTexture && (t = { texture: t }),
      e.length > 1 &&
        (ct(ds, "use new TilingSprite({ texture, width:100, height:100 }) instead"),
        (t.width = e[1]),
        (t.height = e[2])),
      (t = { ...ym.defaultOptions, ...t }));
    const {
      texture: s,
      anchor: n,
      tilePosition: o,
      tileScale: i,
      tileRotation: r,
      width: l,
      height: c,
      applyAnchorToTexture: u,
      roundPixels: h,
      ...m
    } = t ?? {};
    (super({ label: "TilingSprite", ...m }),
      (this.renderPipeId = "tilingSprite"),
      (this.batched = !0),
      (this.allowChildren = !1),
      (this._anchor = new ObservablePoint({
        _onUpdate: () => {
          this.onViewUpdate();
        },
      })),
      (this.applyAnchorToTexture = u),
      (this.texture = s),
      (this._width = l ?? s.width),
      (this._height = c ?? s.height),
      (this._tileTransform = new Transform({ observer: { _onUpdate: () => this.onViewUpdate() } })),
      n && (this.anchor = n),
      (this.tilePosition = o),
      (this.tileScale = i),
      (this.tileRotation = r),
      (this.roundPixels = h ?? !1));
  }
  static from(e, t = {}) {
    return typeof e == "string" ? new ym({ texture: No.get(e), ...t }) : new ym({ texture: e, ...t });
  }
  get uvRespectAnchor() {
    return (
      ct(ds, "uvRespectAnchor is deprecated, please use applyAnchorToTexture instead"),
      this.applyAnchorToTexture
    );
  }
  set uvRespectAnchor(e) {
    (ct(ds, "uvRespectAnchor is deprecated, please use applyAnchorToTexture instead"),
      (this.applyAnchorToTexture = e));
  }
  get clampMargin() {
    return this._texture.textureMatrix.clampMargin;
  }
  set clampMargin(e) {
    this._texture.textureMatrix.clampMargin = e;
  }
  get anchor() {
    return this._anchor;
  }
  set anchor(e) {
    typeof e == "number" ? this._anchor.set(e) : this._anchor.copyFrom(e);
  }
  get tilePosition() {
    return this._tileTransform.position;
  }
  set tilePosition(e) {
    this._tileTransform.position.copyFrom(e);
  }
  get tileScale() {
    return this._tileTransform.scale;
  }
  set tileScale(e) {
    typeof e == "number" ? this._tileTransform.scale.set(e) : this._tileTransform.scale.copyFrom(e);
  }
  set tileRotation(e) {
    this._tileTransform.rotation = e;
  }
  get tileRotation() {
    return this._tileTransform.rotation;
  }
  get tileTransform() {
    return this._tileTransform;
  }
  set texture(e) {
    e || (e = PixiTexture.EMPTY);
    const t = this._texture;
    t !== e &&
      (t && t.dynamic && t.off("update", this.onViewUpdate, this),
      e.dynamic && e.on("update", this.onViewUpdate, this),
      (this._texture = e),
      this.onViewUpdate());
  }
  get texture() {
    return this._texture;
  }
  set width(e) {
    ((this._width = e), this.onViewUpdate());
  }
  get width() {
    return this._width;
  }
  set height(e) {
    ((this._height = e), this.onViewUpdate());
  }
  get height() {
    return this._height;
  }
  setSize(e, t) {
    (typeof e == "object" && ((t = e.height ?? e.width), (e = e.width)),
      (this._width = e),
      (this._height = t ?? e),
      this.onViewUpdate());
  }
  getSize(e) {
    return (e || (e = {}), (e.width = this._width), (e.height = this._height), e);
  }
  updateBounds() {
    const e = this._bounds,
      t = this._anchor,
      s = this._width,
      n = this._height;
    ((e.minX = -t._x * s), (e.maxX = e.minX + s), (e.minY = -t._y * n), (e.maxY = e.minY + n));
  }
  containsPoint(e) {
    const t = this._width,
      s = this._height,
      n = -t * this._anchor._x;
    let o = 0;
    return e.x >= n && e.x <= n + t && ((o = -s * this._anchor._y), e.y >= o && e.y <= o + s);
  }
  destroy(e = !1) {
    if (
      (super.destroy(e),
      (this._anchor = null),
      (this._tileTransform = null),
      (this._bounds = null),
      typeof e == "boolean" ? e : e == null ? void 0 : e.texture)
    ) {
      const s = typeof e == "boolean" ? e : e == null ? void 0 : e.textureSource;
      this._texture.destroy(s);
    }
    this._texture = null;
  }
};
TilingSprite.defaultOptions = {
  texture: PixiTexture.EMPTY,
  anchor: { x: 0, y: 0 },
  tilePosition: { x: 0, y: 0 },
  tileScale: { x: 1, y: 1 },
  tileRotation: 0,
  applyAnchorToTexture: !1,
};
let Vq = TilingSprite;

export { Vq };
