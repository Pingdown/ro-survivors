import { X5_2 as X5, Y5, extensions } from "./ObservablePoint.js";
import { ct, ds } from "./EMPTY.js";
import { k2 } from "./pixi-n177.js";
import { md } from "./pixi-n567.js";

class Graphics extends k2 {
  constructor(e) {
    e instanceof md && (e = { context: e });
    const { context: a, roundPixels: o, ...s } = e || {};
    (super({ label: "Graphics", ...s }),
      (this.renderPipeId = "graphics"),
      a
        ? (this.context = a)
        : ((this.context = this._ownedContext = new md()),
          (this.context.autoGarbageCollect = this.autoGarbageCollect)),
      (this.didViewUpdate = !0),
      (this.allowChildren = !1),
      (this.roundPixels = o ?? !1));
  }
  set context(e) {
    e !== this._context &&
      (this._context &&
        (this._context.off("update", this.onViewUpdate, this),
        this._context.off("unload", this.unload, this)),
      (this._context = e),
      this._context.on("update", this.onViewUpdate, this),
      this._context.on("unload", this.unload, this),
      this.onViewUpdate());
  }
  get context() {
    return this._context;
  }
  get bounds() {
    return this._context.bounds;
  }
  updateBounds() {}
  containsPoint(e) {
    return this._context.containsPoint(e);
  }
  destroy(e) {
    var a, o;
    (this._ownedContext && !e
      ? this._ownedContext.destroy(e)
      : (e === !0 || (e == null ? void 0 : e.context) === !0) && this._context.destroy(e),
      (a = this._context) == null || a.off("update", this.onViewUpdate, this),
      (o = this._context) == null || o.off("unload", this.unload, this),
      (this._ownedContext = null),
      (this._context = null),
      super.destroy(e));
  }
  _onTouch(e) {
    ((this._gcLastUsed = e), (this._context._gcLastUsed = e));
  }
  _callContextMethod(e, a) {
    return (this.context[e](...a), this);
  }
  setFillStyle(...e) {
    return this._callContextMethod("setFillStyle", e);
  }
  setStrokeStyle(...e) {
    return this._callContextMethod("setStrokeStyle", e);
  }
  fill(...e) {
    return this._callContextMethod("fill", e);
  }
  stroke(...e) {
    return this._callContextMethod("stroke", e);
  }
  texture(...e) {
    return this._callContextMethod("texture", e);
  }
  beginPath() {
    return this._callContextMethod("beginPath", []);
  }
  cut() {
    return this._callContextMethod("cut", []);
  }
  arc(...e) {
    return this._callContextMethod("arc", e);
  }
  arcTo(...e) {
    return this._callContextMethod("arcTo", e);
  }
  arcToSvg(...e) {
    return this._callContextMethod("arcToSvg", e);
  }
  bezierCurveTo(...e) {
    return this._callContextMethod("bezierCurveTo", e);
  }
  closePath() {
    return this._callContextMethod("closePath", []);
  }
  ellipse(...e) {
    return this._callContextMethod("ellipse", e);
  }
  circle(...e) {
    return this._callContextMethod("circle", e);
  }
  path(...e) {
    return this._callContextMethod("path", e);
  }
  lineTo(...e) {
    return this._callContextMethod("lineTo", e);
  }
  moveTo(...e) {
    return this._callContextMethod("moveTo", e);
  }
  quadraticCurveTo(...e) {
    return this._callContextMethod("quadraticCurveTo", e);
  }
  rect(...e) {
    return this._callContextMethod("rect", e);
  }
  roundRect(...e) {
    return this._callContextMethod("roundRect", e);
  }
  poly(...e) {
    return this._callContextMethod("poly", e);
  }
  regularPoly(...e) {
    return this._callContextMethod("regularPoly", e);
  }
  roundPoly(...e) {
    return this._callContextMethod("roundPoly", e);
  }
  roundShape(...e) {
    return this._callContextMethod("roundShape", e);
  }
  filletRect(...e) {
    return this._callContextMethod("filletRect", e);
  }
  chamferRect(...e) {
    return this._callContextMethod("chamferRect", e);
  }
  star(...e) {
    return this._callContextMethod("star", e);
  }
  svg(...e) {
    return this._callContextMethod("svg", e);
  }
  restore(...e) {
    return this._callContextMethod("restore", e);
  }
  save() {
    return this._callContextMethod("save", []);
  }
  getTransform() {
    return this.context.getTransform();
  }
  resetTransform() {
    return this._callContextMethod("resetTransform", []);
  }
  rotateTransform(...e) {
    return this._callContextMethod("rotate", e);
  }
  scaleTransform(...e) {
    return this._callContextMethod("scale", e);
  }
  setTransform(...e) {
    return this._callContextMethod("setTransform", e);
  }
  transform(...e) {
    return this._callContextMethod("transform", e);
  }
  translateTransform(...e) {
    return this._callContextMethod("translate", e);
  }
  clear() {
    return this._callContextMethod("clear", []);
  }
  get fillStyle() {
    return this._context.fillStyle;
  }
  set fillStyle(e) {
    this._context.fillStyle = e;
  }
  get strokeStyle() {
    return this._context.strokeStyle;
  }
  set strokeStyle(e) {
    this._context.strokeStyle = e;
  }
  clone(e = !1) {
    return e
      ? new Graphics(this._context.clone())
      : ((this._ownedContext = null), new Graphics(this._context));
  }
  lineStyle(e, a, o) {
    ct(ds, "Graphics#lineStyle is no longer needed. Use Graphics#setStrokeStyle to set the stroke style.");
    const s = {};
    return (e && (s.width = e), a && (s.color = a), o && (s.alpha = o), (this.context.strokeStyle = s), this);
  }
  beginFill(e, a) {
    ct(
      ds,
      "Graphics#beginFill is no longer needed. Use Graphics#fill to fill the shape with the desired style.",
    );
    const o = {};
    return (e !== void 0 && (o.color = e), a !== void 0 && (o.alpha = a), (this.context.fillStyle = o), this);
  }
  endFill() {
    (ct(
      ds,
      "Graphics#endFill is no longer needed. Use Graphics#fill to fill the shape with the desired style.",
    ),
      this.context.fill());
    const e = this.context.strokeStyle;
    return (
      (e.width !== md.defaultStrokeStyle.width ||
        e.color !== md.defaultStrokeStyle.color ||
        e.alpha !== md.defaultStrokeStyle.alpha) &&
        this.context.stroke(),
      this
    );
  }
  drawCircle(...e) {
    return (
      ct(ds, "Graphics#drawCircle has been renamed to Graphics#circle"),
      this._callContextMethod("circle", e)
    );
  }
  drawEllipse(...e) {
    return (
      ct(ds, "Graphics#drawEllipse has been renamed to Graphics#ellipse"),
      this._callContextMethod("ellipse", e)
    );
  }
  drawPolygon(...e) {
    return (
      ct(ds, "Graphics#drawPolygon has been renamed to Graphics#poly"),
      this._callContextMethod("poly", e)
    );
  }
  drawRect(...e) {
    return (
      ct(ds, "Graphics#drawRect has been renamed to Graphics#rect"),
      this._callContextMethod("rect", e)
    );
  }
  drawRoundedRect(...e) {
    return (
      ct(ds, "Graphics#drawRoundedRect has been renamed to Graphics#roundRect"),
      this._callContextMethod("roundRect", e)
    );
  }
  drawStar(...e) {
    return (
      ct(ds, "Graphics#drawStar has been renamed to Graphics#star"),
      this._callContextMethod("star", e)
    );
  }
}
extensions.add(Y5, X5);

export { Graphics };
