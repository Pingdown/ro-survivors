import { ObservablePoint, extensions } from "./ObservablePoint.js";
import { Gr_2 as Gr } from "./pixi-n16.js";
import { Matrix, a3_2 as a3, t3_2 as t3 } from "./Point.js";
import { Qt_2 as Qt, ct, ds } from "./EMPTY.js";
import { Bounds } from "./Bounds.js";
import { Fr, qt_2 as qt, w3_2 as w3 } from "./pixi-n110.js";
import { A3, Is_2 as Is, P3, R3, k3_2 as k3, z3 } from "./pixi-n119.js";
import { B3, D3, I3, J3, L3, Mm, N3, Q3, X3, __, cg, dg, j3, lg, mp, wm } from "./renderGroup.js";

class Container extends Gr {
  constructor(e = {}) {
    var a, o;
    (super(),
      (this.uid = Qt("renderable")),
      (this._updateFlags = 15),
      (this.renderGroup = null),
      (this.parentRenderGroup = null),
      (this.parentRenderGroupIndex = 0),
      (this.didChange = !1),
      (this.didViewUpdate = !1),
      (this.relativeRenderGroupDepth = 0),
      (this.children = []),
      (this.parent = null),
      (this.includeInBuild = !0),
      (this.measurable = !0),
      (this.isSimple = !0),
      (this.parentRenderLayer = null),
      (this.updateTick = -1),
      (this.localTransform = new Matrix()),
      (this.relativeGroupTransform = new Matrix()),
      (this.groupTransform = this.relativeGroupTransform),
      (this.destroyed = !1),
      (this._position = new ObservablePoint(this, 0, 0)),
      (this._scale = dg),
      (this._pivot = wm),
      (this._origin = Mm),
      (this._skew = lg),
      (this._cx = 1),
      (this._sx = 0),
      (this._cy = 0),
      (this._sy = 1),
      (this._rotation = 0),
      (this.localColor = 16777215),
      (this.localAlpha = 1),
      (this.groupAlpha = 1),
      (this.groupColor = 16777215),
      (this.groupColorAlpha = 4294967295),
      (this.localBlendMode = "inherit"),
      (this.groupBlendMode = "normal"),
      (this.localDisplayStatus = 7),
      (this.globalDisplayStatus = 7),
      (this._didContainerChangeTick = 0),
      (this._didViewChangeTick = 0),
      (this._didLocalTransformChangeId = -1),
      (this.effects = []),
      J3(this, e, { children: !0, parent: !0, effects: !0 }),
      (a = e.children) == null || a.forEach((s) => this.addChild(s)),
      (o = e.parent) == null || o.addChild(this));
  }
  static mixin(e) {
    (ct("8.8.0", "Container.mixin is deprecated, please use extensions.mixin instead."),
      extensions.mixin(Container, e));
  }
  set _didChangeId(e) {
    ((this._didViewChangeTick = (e >> 12) & 4095), (this._didContainerChangeTick = e & 4095));
  }
  get _didChangeId() {
    return (this._didContainerChangeTick & 4095) | ((this._didViewChangeTick & 4095) << 12);
  }
  addChild(...e) {
    if (
      (this.allowChildren || ct(ds, "addChild: Only Containers will be allowed to add children in v8.0.0"),
      e.length > 1)
    ) {
      for (let s = 0; s < e.length; s++) this.addChild(e[s]);
      return e[0];
    }
    const a = e[0],
      o = this.renderGroup || this.parentRenderGroup;
    return a.parent === this
      ? (this.children.splice(this.children.indexOf(a), 1),
        this.children.push(a),
        o && (o.structureDidChange = !0),
        a)
      : (a.parent && a.parent.removeChild(a),
        this.children.push(a),
        this.sortableChildren && (this.sortDirty = !0),
        (a.parent = this),
        (a.didChange = !0),
        (a._updateFlags = 15),
        o && o.addChild(a),
        this.emit("childAdded", a, this, this.children.length - 1),
        a.emit("added", this),
        this._didViewChangeTick++,
        a._zIndex !== 0 && a.depthOfChildModified(),
        a);
  }
  removeChild(...e) {
    if (e.length > 1) {
      for (let s = 0; s < e.length; s++) this.removeChild(e[s]);
      return e[0];
    }
    const a = e[0],
      o = this.children.indexOf(a);
    return (
      o > -1 &&
        (this._didViewChangeTick++,
        this.children.splice(o, 1),
        this.renderGroup
          ? this.renderGroup.removeChild(a)
          : this.parentRenderGroup && this.parentRenderGroup.removeChild(a),
        a.parentRenderLayer && a.parentRenderLayer.detach(a),
        (a.parent = null),
        this.emit("childRemoved", a, this, o),
        a.emit("removed", this)),
      a
    );
  }
  _onUpdate(e) {
    (e && e === this._skew && this._updateSkew(),
      this._didContainerChangeTick++,
      !this.didChange &&
        ((this.didChange = !0), this.parentRenderGroup && this.parentRenderGroup.onChildUpdate(this)));
  }
  set isRenderGroup(e) {
    !!this.renderGroup !== e && (e ? this.enableRenderGroup() : this.disableRenderGroup());
  }
  get isRenderGroup() {
    return !!this.renderGroup;
  }
  enableRenderGroup() {
    if (this.renderGroup) return;
    const e = this.parentRenderGroup;
    (e == null || e.removeChild(this),
      (this.renderGroup = Is.get(X3, this)),
      (this.groupTransform = Matrix.IDENTITY),
      e == null || e.addChild(this),
      this._updateIsSimple());
  }
  disableRenderGroup() {
    if (!this.renderGroup) return;
    const e = this.parentRenderGroup;
    (e == null || e.removeChild(this),
      Is.return(this.renderGroup),
      (this.renderGroup = null),
      (this.groupTransform = this.relativeGroupTransform),
      e == null || e.addChild(this),
      this._updateIsSimple());
  }
  _updateIsSimple() {
    this.isSimple = !this.renderGroup && this.effects.length === 0;
  }
  get worldTransform() {
    return (
      this._worldTransform || (this._worldTransform = new Matrix()),
      this.renderGroup
        ? this._worldTransform.copyFrom(this.renderGroup.worldTransform)
        : this.parentRenderGroup &&
          this._worldTransform.appendFrom(this.relativeGroupTransform, this.parentRenderGroup.worldTransform),
      this._worldTransform
    );
  }
  get x() {
    return this._position.x;
  }
  set x(e) {
    this._position.x = e;
  }
  get y() {
    return this._position.y;
  }
  set y(e) {
    this._position.y = e;
  }
  get position() {
    return this._position;
  }
  set position(e) {
    this._position.copyFrom(e);
  }
  get rotation() {
    return this._rotation;
  }
  set rotation(e) {
    this._rotation !== e && ((this._rotation = e), this._onUpdate(this._skew));
  }
  get angle() {
    return this.rotation * a3;
  }
  set angle(e) {
    this.rotation = e * t3;
  }
  get pivot() {
    return (this._pivot === wm && (this._pivot = new ObservablePoint(this, 0, 0)), this._pivot);
  }
  set pivot(e) {
    (this._pivot === wm &&
      ((this._pivot = new ObservablePoint(this, 0, 0)),
      this._origin !== Mm &&
        qt(
          "Setting both a pivot and origin on a Container is not recommended. This can lead to unexpected behavior if not handled carefully.",
        )),
      typeof e == "number" ? this._pivot.set(e) : this._pivot.copyFrom(e));
  }
  get skew() {
    return (this._skew === lg && (this._skew = new ObservablePoint(this, 0, 0)), this._skew);
  }
  set skew(e) {
    (this._skew === lg && (this._skew = new ObservablePoint(this, 0, 0)), this._skew.copyFrom(e));
  }
  get scale() {
    return (this._scale === dg && (this._scale = new ObservablePoint(this, 1, 1)), this._scale);
  }
  set scale(e) {
    (this._scale === dg && (this._scale = new ObservablePoint(this, 0, 0)),
      typeof e == "string" && (e = parseFloat(e)),
      typeof e == "number" ? this._scale.set(e) : this._scale.copyFrom(e));
  }
  get origin() {
    return (this._origin === Mm && (this._origin = new ObservablePoint(this, 0, 0)), this._origin);
  }
  set origin(e) {
    (this._origin === Mm &&
      ((this._origin = new ObservablePoint(this, 0, 0)),
      this._pivot !== wm &&
        qt(
          "Setting both a pivot and origin on a Container is not recommended. This can lead to unexpected behavior if not handled carefully.",
        )),
      typeof e == "number" ? this._origin.set(e) : this._origin.copyFrom(e));
  }
  get width() {
    return Math.abs(this.scale.x * this.getLocalBounds().width);
  }
  set width(e) {
    const a = this.getLocalBounds().width;
    this._setWidth(e, a);
  }
  get height() {
    return Math.abs(this.scale.y * this.getLocalBounds().height);
  }
  set height(e) {
    const a = this.getLocalBounds().height;
    this._setHeight(e, a);
  }
  getSize(e) {
    e || (e = {});
    const a = this.getLocalBounds();
    return ((e.width = Math.abs(this.scale.x * a.width)), (e.height = Math.abs(this.scale.y * a.height)), e);
  }
  setSize(e, a) {
    const o = this.getLocalBounds();
    (typeof e == "object" ? ((a = e.height ?? e.width), (e = e.width)) : (a ?? (a = e)),
      e !== void 0 && this._setWidth(e, o.width),
      a !== void 0 && this._setHeight(a, o.height));
  }
  _updateSkew() {
    const e = this._rotation,
      a = this._skew;
    ((this._cx = Math.cos(e + a._y)),
      (this._sx = Math.sin(e + a._y)),
      (this._cy = -Math.sin(e - a._x)),
      (this._sy = Math.cos(e - a._x)));
  }
  updateTransform(e) {
    return (
      this.position.set(
        typeof e.x == "number" ? e.x : this.position.x,
        typeof e.y == "number" ? e.y : this.position.y,
      ),
      this.scale.set(
        typeof e.scaleX == "number" ? e.scaleX : this.scale.x,
        typeof e.scaleY == "number" ? e.scaleY : this.scale.y,
      ),
      (this.rotation = typeof e.rotation == "number" ? e.rotation : this.rotation),
      this.skew.set(
        typeof e.skewX == "number" ? e.skewX : this.skew.x,
        typeof e.skewY == "number" ? e.skewY : this.skew.y,
      ),
      this.pivot.set(
        typeof e.pivotX == "number" ? e.pivotX : this.pivot.x,
        typeof e.pivotY == "number" ? e.pivotY : this.pivot.y,
      ),
      this.origin.set(
        typeof e.originX == "number" ? e.originX : this.origin.x,
        typeof e.originY == "number" ? e.originY : this.origin.y,
      ),
      this
    );
  }
  setFromMatrix(e) {
    e.decompose(this);
  }
  updateLocalTransform() {
    const e = this._didContainerChangeTick;
    if (this._didLocalTransformChangeId === e) return;
    this._didLocalTransformChangeId = e;
    const a = this.localTransform,
      o = this._scale,
      s = this._pivot,
      n = this._origin,
      r = this._position,
      i = o._x,
      l = o._y,
      d = s._x,
      c = s._y,
      u = -n._x,
      m = -n._y;
    ((a.a = this._cx * i),
      (a.b = this._sx * i),
      (a.c = this._cy * l),
      (a.d = this._sy * l),
      (a.tx = r._x - (d * a.a + c * a.c) + (u * a.a + m * a.c) - u),
      (a.ty = r._y - (d * a.b + c * a.d) + (u * a.b + m * a.d) - m));
  }
  set alpha(e) {
    e !== this.localAlpha && ((this.localAlpha = e), (this._updateFlags |= __), this._onUpdate());
  }
  get alpha() {
    return this.localAlpha;
  }
  set tint(e) {
    const o = Fr.shared.setValue(e ?? 16777215).toBgrNumber();
    o !== this.localColor && ((this.localColor = o), (this._updateFlags |= __), this._onUpdate());
  }
  get tint() {
    return mp(this.localColor);
  }
  set blendMode(e) {
    this.localBlendMode !== e &&
      (this.parentRenderGroup && (this.parentRenderGroup.structureDidChange = !0),
      (this._updateFlags |= Q3),
      (this.localBlendMode = e),
      this._onUpdate());
  }
  get blendMode() {
    return this.localBlendMode;
  }
  get visible() {
    return !!(this.localDisplayStatus & 2);
  }
  set visible(e) {
    const a = e ? 2 : 0;
    (this.localDisplayStatus & 2) !== a &&
      (this.parentRenderGroup && (this.parentRenderGroup.structureDidChange = !0),
      (this._updateFlags |= cg),
      (this.localDisplayStatus ^= 2),
      this._onUpdate(),
      this.emit("visibleChanged", e));
  }
  get culled() {
    return !(this.localDisplayStatus & 4);
  }
  set culled(e) {
    const a = e ? 0 : 4;
    (this.localDisplayStatus & 4) !== a &&
      (this.parentRenderGroup && (this.parentRenderGroup.structureDidChange = !0),
      (this._updateFlags |= cg),
      (this.localDisplayStatus ^= 4),
      this._onUpdate());
  }
  get renderable() {
    return !!(this.localDisplayStatus & 1);
  }
  set renderable(e) {
    const a = e ? 1 : 0;
    (this.localDisplayStatus & 1) !== a &&
      ((this._updateFlags |= cg),
      (this.localDisplayStatus ^= 1),
      this.parentRenderGroup && (this.parentRenderGroup.structureDidChange = !0),
      this._onUpdate());
  }
  get isRenderable() {
    return this.localDisplayStatus === 7 && this.groupAlpha > 0;
  }
  destroy(e = !1) {
    var s;
    if (this.destroyed) return;
    this.destroyed = !0;
    let a;
    if (
      (this.children.length && (a = this.removeChildren(0, this.children.length)),
      this.removeFromParent(),
      (this.parent = null),
      (this._maskEffect = null),
      (this._filterEffect = null),
      (this.effects = null),
      (this._position = null),
      (this._scale = null),
      (this._pivot = null),
      (this._origin = null),
      (this._skew = null),
      this.emit("destroyed", this),
      this.removeAllListeners(),
      (typeof e == "boolean" ? e : e == null ? void 0 : e.children) && a)
    )
      for (let n = 0; n < a.length; ++n) a[n].destroy(e);
    ((s = this.renderGroup) == null || s.destroy(), (this.renderGroup = null));
  }
}
extensions.mixin(Container, P3, L3, N3, j3, B3, z3, R3, I3, w3, A3, D3, k3);
class k2 extends Container {
  constructor(e) {
    (super(e),
      (this.canBundle = !0),
      (this.allowChildren = !1),
      (this._roundPixels = 0),
      (this._lastUsed = -1),
      (this._gpuData = Object.create(null)),
      (this.autoGarbageCollect = !0),
      (this._gcLastUsed = -1),
      (this._bounds = new Bounds(0, 1, 0, 0)),
      (this._boundsDirty = !0),
      (this.autoGarbageCollect = e.autoGarbageCollect ?? !0));
  }
  get bounds() {
    return this._boundsDirty ? (this.updateBounds(), (this._boundsDirty = !1), this._bounds) : this._bounds;
  }
  get roundPixels() {
    return !!this._roundPixels;
  }
  set roundPixels(e) {
    this._roundPixels = e ? 1 : 0;
  }
  containsPoint(e) {
    const a = this.bounds,
      { x: o, y: s } = e;
    return o >= a.minX && o <= a.maxX && s >= a.minY && s <= a.maxY;
  }
  onViewUpdate() {
    if ((this._didViewChangeTick++, (this._boundsDirty = !0), this.didViewUpdate)) return;
    this.didViewUpdate = !0;
    const e = this.renderGroup || this.parentRenderGroup;
    e && e.onChildViewUpdate(this);
  }
  unload() {
    var e;
    this.emit("unload", this);
    for (const a in this._gpuData) (e = this._gpuData[a]) == null || e.destroy();
    ((this._gpuData = Object.create(null)), this.onViewUpdate());
  }
  destroy(e) {
    (this.unload(), super.destroy(e), (this._bounds = null));
  }
  collectRenderablesSimple(e, a, o) {
    const { renderPipes: s } = a;
    s.blendMode.pushBlendMode(this, this.groupBlendMode, e);
    const r = s[this.renderPipeId];
    (r != null && r.addRenderable && r.addRenderable(this, e), (this.didViewUpdate = !1));
    const i = this.children,
      l = i.length;
    for (let d = 0; d < l; d++) i[d].collectRenderables(e, a, o);
    s.blendMode.popBlendMode(e);
  }
}

export { Container, k2 };
