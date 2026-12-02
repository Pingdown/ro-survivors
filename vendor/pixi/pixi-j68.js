import { ObservablePoint } from "./ObservablePoint.js";
import { k2 } from "./pixi-n177.js";

class Wq extends k2 {
  constructor(e, t) {
    const { text: s, resolution: n, style: o, anchor: i, width: r, height: l, roundPixels: c, ...u } = e;
    (super({ ...u }),
      (this.batched = !0),
      (this._resolution = null),
      (this._autoResolution = !0),
      (this._didTextUpdate = !0),
      (this._styleClass = t),
      (this.text = s ?? ""),
      (this.style = o),
      (this.resolution = n ?? null),
      (this.allowChildren = !1),
      (this._anchor = new ObservablePoint({
        _onUpdate: () => {
          this.onViewUpdate();
        },
      })),
      i && (this.anchor = i),
      (this.roundPixels = c ?? !1),
      r !== void 0 && (this.width = r),
      l !== void 0 && (this.height = l));
  }
  get anchor() {
    return this._anchor;
  }
  set anchor(e) {
    typeof e == "number" ? this._anchor.set(e) : this._anchor.copyFrom(e);
  }
  set text(e) {
    ((e = e.toString()), this._text !== e && ((this._text = e), this.onViewUpdate()));
  }
  get text() {
    return this._text;
  }
  set resolution(e) {
    ((this._autoResolution = e === null), (this._resolution = e), this.onViewUpdate());
  }
  get resolution() {
    return this._resolution;
  }
  get style() {
    return this._style;
  }
  set style(e) {
    var t;
    (e || (e = {}),
      (t = this._style) == null || t.off("update", this.onViewUpdate, this),
      e instanceof this._styleClass ? (this._style = e) : (this._style = new this._styleClass(e)),
      this._style.on("update", this.onViewUpdate, this),
      this.onViewUpdate());
  }
  get width() {
    return Math.abs(this.scale.x) * this.bounds.width;
  }
  set width(e) {
    this._setWidth(e, this.bounds.width);
  }
  get height() {
    return Math.abs(this.scale.y) * this.bounds.height;
  }
  set height(e) {
    this._setHeight(e, this.bounds.height);
  }
  getSize(e) {
    return (
      e || (e = {}),
      (e.width = Math.abs(this.scale.x) * this.bounds.width),
      (e.height = Math.abs(this.scale.y) * this.bounds.height),
      e
    );
  }
  setSize(e, t) {
    (typeof e == "object" ? ((t = e.height ?? e.width), (e = e.width)) : (t ?? (t = e)),
      e !== void 0 && this._setWidth(e, this.bounds.width),
      t !== void 0 && this._setHeight(t, this.bounds.height));
  }
  containsPoint(e) {
    const t = this.bounds.width,
      s = this.bounds.height,
      n = -t * this.anchor.x;
    let o = 0;
    return e.x >= n && e.x <= n + t && ((o = -s * this.anchor.y), e.y >= o && e.y <= o + s);
  }
  onViewUpdate() {
    (this.didViewUpdate || (this._didTextUpdate = !0), super.onViewUpdate());
  }
  destroy(e = !1) {
    var t;
    ((t = this._style) == null || t.off("update", this.onViewUpdate, this),
      super.destroy(e),
      (this.owner = null),
      (this._bounds = null),
      (this._anchor = null),
      (typeof e == "boolean" ? e : e != null && e.style) && this._style.destroy(e),
      (this._style = null),
      (this._text = null));
  }
  get styleKey() {
    return `${this._text}:${this._style.styleKey}:${this._resolution}`;
  }
}

export { Wq };
