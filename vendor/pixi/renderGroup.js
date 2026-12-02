import { ObservablePoint } from "./ObservablePoint.js";
import { Matrix, Point } from "./Point.js";
import { Ds_2 as Ds, El, Fp_2 as Fp, PixiTexture, Qt_2 as Qt, ct, s_, up } from "./EMPTY.js";
import { Bounds } from "./Bounds.js";
import { qt_2 as qt } from "./pixi-n110.js";
import { Is_2 as Is, Sy } from "./pixi-n119.js";

const Ss = Is.getPool(Matrix);
const Tr = Is.getPool(Bounds);
const q3 = new Matrix();
const L3 = {
  getFastGlobalBounds(t, e) {
    (e || (e = new Bounds()),
      e.clear(),
      this._getGlobalBoundsRecursive(!!t, e, this.parentRenderLayer),
      e.isValid || e.set(0, 0, 0, 0));
    const a = this.renderGroup || this.parentRenderGroup;
    return (e.applyMatrix(a.worldTransform), e);
  },
  _getGlobalBoundsRecursive(t, e, a) {
    let o = e;
    if (
      (t && this.parentRenderLayer && this.parentRenderLayer !== a) ||
      this.localDisplayStatus !== 7 ||
      !this.measurable
    )
      return;
    const s = !!this.effects.length;
    if (((this.renderGroup || s) && (o = Tr.get().clear()), this.boundsArea))
      e.addRect(this.boundsArea, this.worldTransform);
    else {
      if (this.renderPipeId) {
        const r = this.bounds;
        o.addFrame(r.minX, r.minY, r.maxX, r.maxY, this.groupTransform);
      }
      const n = this.children;
      for (let r = 0; r < n.length; r++) n[r]._getGlobalBoundsRecursive(t, o, a);
    }
    if (s) {
      let n = !1;
      const r = this.renderGroup || this.parentRenderGroup;
      for (let i = 0; i < this.effects.length; i++)
        this.effects[i].addBounds &&
          (n || ((n = !0), o.applyMatrix(r.worldTransform)), this.effects[i].addBounds(o, !0));
      (n && o.applyMatrix(r.worldTransform.copyTo(q3).invert()), e.addBounds(o), Tr.return(o));
    } else this.renderGroup && (e.addBounds(o, this.relativeGroupTransform), Tr.return(o));
  },
};
function S2(t, e, a) {
  a.clear();
  let o, s;
  return (
    t.parent
      ? e
        ? (o = t.parent.worldTransform)
        : ((s = Ss.get().identity()), (o = wy(t, s)))
      : (o = Matrix.IDENTITY),
    w2(t, a, o, e),
    s && Ss.return(s),
    a.isValid || a.set(0, 0, 0, 0),
    a
  );
}
function w2(t, e, a, o) {
  var i, l;
  if (!t.visible || !t.measurable) return;
  let s;
  o ? (s = t.worldTransform) : (t.updateLocalTransform(), (s = Ss.get()), s.appendFrom(t.localTransform, a));
  const n = e,
    r = !!t.effects.length;
  if ((r && (e = Tr.get().clear()), t.boundsArea)) e.addRect(t.boundsArea, s);
  else {
    const d = t.bounds;
    d && !d.isEmpty() && ((e.matrix = s), e.addBounds(d));
    for (let c = 0; c < t.children.length; c++) w2(t.children[c], e, s, o);
  }
  if (r) {
    for (let d = 0; d < t.effects.length; d++) (l = (i = t.effects[d]).addBounds) == null || l.call(i, e);
    (n.addBounds(e, Matrix.IDENTITY), Tr.return(e));
  }
  o || Ss.return(s);
}
function wy(t, e) {
  const a = t.parent;
  return (a && (wy(a, e), a.updateLocalTransform(), e.append(a.localTransform)), e);
}
function M2(t, e) {
  if (t === 16777215 || !e) return e;
  if (e === 16777215 || !t) return t;
  const a = (t >> 16) & 255,
    o = (t >> 8) & 255,
    s = t & 255,
    n = (e >> 16) & 255,
    r = (e >> 8) & 255,
    i = e & 255,
    l = ((a * n) / 255) | 0,
    d = ((o * r) / 255) | 0,
    c = ((s * i) / 255) | 0;
  return (l << 16) + (d << 8) + c;
}
const v_ = 16777215;
function b_(t, e) {
  return t === v_ ? e : e === v_ ? t : M2(t, e);
}
function mp(t) {
  return ((t & 255) << 16) + (t & 65280) + ((t >> 16) & 255);
}
const D3 = {
  getGlobalAlpha(t) {
    if (t)
      return this.renderGroup
        ? this.renderGroup.worldAlpha
        : this.parentRenderGroup
          ? this.parentRenderGroup.worldAlpha * this.alpha
          : this.alpha;
    let e = this.alpha,
      a = this.parent;
    for (; a; ) ((e *= a.alpha), (a = a.parent));
    return e;
  },
  getGlobalTransform(t = new Matrix(), e) {
    if (e) return t.copyFrom(this.worldTransform);
    this.updateLocalTransform();
    const a = wy(this, Ss.get().identity());
    return (t.appendFrom(this.localTransform, a), Ss.return(a), t);
  },
  getGlobalTint(t) {
    if (t)
      return this.renderGroup
        ? mp(this.renderGroup.worldColor)
        : this.parentRenderGroup
          ? mp(b_(this.localColor, this.parentRenderGroup.worldColor))
          : this.tint;
    let e = this.localColor,
      a = this.parent;
    for (; a; ) ((e = b_(e, a.localColor)), (a = a.parent));
    return mp(e);
  },
};
function C2(t, e, a) {
  return (e.clear(), a || (a = Matrix.IDENTITY), A2(t, e, a, t, !0), e.isValid || e.set(0, 0, 0, 0), e);
}
function A2(t, e, a, o, s) {
  var l, d;
  let n;
  if (s) ((n = Ss.get()), (n = a.copyTo(n)));
  else {
    if (!t.visible || !t.measurable) return;
    t.updateLocalTransform();
    const c = t.localTransform;
    ((n = Ss.get()), n.appendFrom(c, a));
  }
  const r = e,
    i = !!t.effects.length;
  if ((i && (e = Tr.get().clear()), t.boundsArea)) e.addRect(t.boundsArea, n);
  else {
    t.renderPipeId && ((e.matrix = n), e.addBounds(t.bounds));
    const c = t.children;
    for (let u = 0; u < c.length; u++) A2(c[u], e, n, o, !1);
  }
  if (i) {
    for (let c = 0; c < t.effects.length; c++)
      (d = (l = t.effects[c]).addLocalBounds) == null || d.call(l, e, o);
    (r.addBounds(e, Matrix.IDENTITY), Tr.return(e));
  }
  Ss.return(n);
}
function E2(t, e) {
  const a = t.children;
  for (let o = 0; o < a.length; o++) {
    const s = a[o],
      n = s.uid,
      r = ((s._didViewChangeTick & 65535) << 16) | (s._didContainerChangeTick & 65535),
      i = e.index;
    ((e.data[i] !== n || e.data[i + 1] !== r) &&
      ((e.data[e.index] = n), (e.data[e.index + 1] = r), (e.didChange = !0)),
      (e.index = i + 2),
      s.children.length && E2(s, e));
  }
  return e.didChange;
}
const F3 = new Matrix();
const B3 = {
  _localBoundsCacheId: -1,
  _localBoundsCacheData: null,
  _setWidth(t, e) {
    const a = Math.sign(this.scale.x) || 1;
    e !== 0 ? (this.scale.x = (t / e) * a) : (this.scale.x = a);
  },
  _setHeight(t, e) {
    const a = Math.sign(this.scale.y) || 1;
    e !== 0 ? (this.scale.y = (t / e) * a) : (this.scale.y = a);
  },
  getLocalBounds() {
    this._localBoundsCacheData ||
      (this._localBoundsCacheData = { data: [], index: 1, didChange: !1, localBounds: new Bounds() });
    const t = this._localBoundsCacheData;
    return (
      (t.index = 1),
      (t.didChange = !1),
      t.data[0] !== this._didViewChangeTick && ((t.didChange = !0), (t.data[0] = this._didViewChangeTick)),
      E2(this, t),
      t.didChange && C2(this, t.localBounds, F3),
      t.localBounds
    );
  },
  getBounds(t, e) {
    return S2(this, t, e || new Bounds());
  },
};
const j3 = {
  _onRender: null,
  set onRender(t) {
    const e = this.renderGroup || this.parentRenderGroup;
    if (!t) {
      (this._onRender && (e == null || e.removeOnRender(this)), (this._onRender = null));
      return;
    }
    (this._onRender || e == null || e.addOnRender(this), (this._onRender = t));
  },
  get onRender() {
    return this._onRender;
  },
};
const I3 = {
  _zIndex: 0,
  sortDirty: !1,
  sortableChildren: !1,
  get zIndex() {
    return this._zIndex;
  },
  set zIndex(t) {
    this._zIndex !== t && ((this._zIndex = t), this.depthOfChildModified());
  },
  depthOfChildModified() {
    (this.parent && ((this.parent.sortableChildren = !0), (this.parent.sortDirty = !0)),
      this.parentRenderGroup && (this.parentRenderGroup.structureDidChange = !0));
  },
  sortChildren() {
    this.sortDirty && ((this.sortDirty = !1), this.children.sort(H3));
  },
};
function H3(t, e) {
  return t._zIndex - e._zIndex;
}
const N3 = {
  getGlobalPosition(t = new Point(), e = !1) {
    return (
      this.parent
        ? this.parent.toGlobal(this._position, t, e)
        : ((t.x = this._position.x), (t.y = this._position.y)),
      t
    );
  },
  toGlobal(t, e, a = !1) {
    const o = this.getGlobalTransform(Ss.get(), a);
    return ((e = o.apply(t, e)), Ss.return(o), e);
  },
  toLocal(t, e, a, o) {
    e && (t = e.toGlobal(t, a, o));
    const s = this.getGlobalTransform(Ss.get(), o);
    return ((a = s.applyInverse(t, a)), Ss.return(s), a);
  },
};
class My {
  constructor() {
    ((this.uid = Qt("instructionSet")),
      (this.instructions = []),
      (this.instructionSize = 0),
      (this.renderables = []),
      (this.gcTick = 0));
  }
  reset() {
    this.instructionSize = 0;
  }
  destroy() {
    var e, a;
    if (this.renderPipes)
      for (const o in this.renderPipes)
        (a = (e = this.renderPipes[o]).destroyInstructionSet) == null || a.call(e, this);
    ((this.instructions.length = 0),
      (this.renderables.length = 0),
      (this.renderPipes = null),
      (this.gcTick = 0));
  }
  add(e) {
    this.instructions[this.instructionSize++] = e;
  }
  log() {
    ((this.instructions.length = this.instructionSize), console.table(this.instructions, ["type", "action"]));
  }
}
class G3 {
  constructor() {
    ((this._screenSizes = new Map()), (this._widths = []), (this._heights = []));
  }
  get size() {
    return this._screenSizes.size;
  }
  set(e, a, o) {
    const s = this._screenSizes.get(e);
    return s && s.pixelWidth === a && s.pixelHeight === o
      ? !1
      : (this._screenSizes.set(e, { pixelWidth: a, pixelHeight: o }), this._update(), !0);
  }
  remove(e) {
    return this._screenSizes.delete(e) ? (this._update(), !0) : !1;
  }
  getFittingWidth(e) {
    return this._getFittingAxis(e, this._widths);
  }
  getFittingHeight(e) {
    return this._getFittingAxis(e, this._heights);
  }
  hasWidth(e) {
    return this._widths.includes(e);
  }
  hasHeight(e) {
    return this._heights.includes(e);
  }
  _getFittingAxis(e, a) {
    for (let o = 0; o < a.length; o++) {
      const s = a[o];
      if (s >= e) return s;
    }
  }
  _update() {
    ((this._widths = [...this._screenSizes.values()]
      .map((e) => e.pixelWidth)
      .filter((e, a, o) => o.indexOf(e) === a)
      .sort((e, a) => e - a)),
      (this._heights = [...this._screenSizes.values()]
        .map((e) => e.pixelHeight)
        .filter((e, a, o) => o.indexOf(e) === a)
        .sort((e, a) => e - a)));
  }
}
let O3 = 0;
const ig = 32767;
const V3 = 4294967296;
const U3 = 8589934592;
const y_ = Object.create(null);
let W3 = 0;
function K3(t) {
  const e = y_[t];
  return e !== void 0 ? e : (y_[t] = W3++);
}
function $3(t, e, a, o, s, n) {
  return (
    (t << 17) + (e << 2) + ((o ? 1 : 0) << 1) + (a ? 1 : 0) + (n === "nearest" ? 1 : 0) * V3 + K3(s) * U3
  );
}
class Y3 {
  constructor(e) {
    ((this._buckets = new Map()),
      (this._poolKey = Object.create(null)),
      (this._poolStyle = Object.create(null)),
      (this._screens = new G3()),
      (this._enableFullScreen = !1),
      (this.textureOptions = e || {}));
  }
  get textureStyle() {
    return (
      ct(
        El,
        "TexturePool.textureStyle is no longer used, pooled textures carry their own style. Pass scaleMode in the request instead.",
      ),
      this._textureStyle || (this._textureStyle = new up(this.textureOptions)),
      this._textureStyle
    );
  }
  set textureStyle(e) {
    (ct(
      El,
      "TexturePool.textureStyle is no longer used, pooled textures carry their own style. Pass scaleMode in the request instead.",
    ),
      (this._textureStyle = e));
  }
  get enableFullScreen() {
    return (
      ct(
        El,
        "TexturePool.enableFullScreen is no longer used, the pool sizes textures to the screens registered with setScreenSize.",
      ),
      this._enableFullScreen
    );
  }
  set enableFullScreen(e) {
    (ct(
      El,
      "TexturePool.enableFullScreen is no longer used, the pool sizes textures to the screens registered with setScreenSize.",
    ),
      (this._enableFullScreen = e));
  }
  createTexture(...e) {
    let a = e[0];
    typeof a == "number" &&
      (ct(
        El,
        "TexturePool.createTexture params are now an options object. See params: { width, height, antialias, autoGenerateMipmaps }",
      ),
      (a = { width: a, height: e[1], antialias: e[2] ?? !1, autoGenerateMipmaps: e[3] ?? !1 }));
    const o = a.format ?? this.textureOptions.format ?? Ds.defaultOptions.format,
      s = a.scaleMode ?? this.textureOptions.scaleMode ?? up.defaultOptions.scaleMode,
      n = new Ds({
        ...this.textureOptions,
        width: a.width,
        height: a.height,
        resolution: 1,
        antialias: a.antialias ?? !1,
        autoGarbageCollect: !1,
        autoGenerateMipmaps: a.autoGenerateMipmaps ?? !1,
        format: o,
        scaleMode: s,
      });
    return new PixiTexture({ source: n, label: `texturePool_${O3++}` });
  }
  getOptimalTexture(...e) {
    let a = e[0];
    typeof a == "number" &&
      (ct(
        El,
        "TexturePool.getOptimalTexture params are now an options object. See params: { width, height, resolution, antialias, autoGenerateMipmaps }",
      ),
      (a = {
        width: a,
        height: e[1],
        resolution: e[2] ?? 1,
        antialias: e[3] ?? !1,
        autoGenerateMipmaps: e[4] ?? !1,
      }));
    const o = a.width,
      s = a.height,
      n = a.resolution ?? 1,
      r = a.antialias ?? !1,
      i = a.autoGenerateMipmaps ?? !1,
      l = a.format ?? this.textureOptions.format ?? Ds.defaultOptions.format,
      d = a.scaleMode ?? this.textureOptions.scaleMode ?? up.defaultOptions.scaleMode,
      { width: c, height: u } = this.getOptimalSize(o, s, n);
    (c > ig || u > ig) &&
      qt(
        `TexturePool: ${c}x${u} is larger than the ${ig}px pool key limit, textures of this size may be pooled together`,
      );
    const m = $3(c, u, r, i, l, d);
    let h = this._buckets.get(m);
    h || ((h = []), this._buckets.set(m, h));
    let p = h.pop();
    return (
      p ||
        ((p = this.createTexture({
          width: c,
          height: u,
          antialias: r,
          autoGenerateMipmaps: i,
          format: l,
          scaleMode: d,
        })),
        (this._poolStyle[p.uid] = p.source.style)),
      (p.source._resolution = n),
      (p.source.width = c / n),
      (p.source.height = u / n),
      (p.source.pixelWidth = c),
      (p.source.pixelHeight = u),
      (p.frame.x = 0),
      (p.frame.y = 0),
      (p.frame.width = o),
      (p.frame.height = s),
      p.updateUvs(),
      (this._poolKey[p.uid] = m),
      p
    );
  }
  getOptimalSize(e, a, o = 1) {
    const s = Math.ceil(e * o - 1e-6),
      n = Math.ceil(a * o - 1e-6),
      r = s_(s),
      i = this._screens.getFittingWidth(s),
      l = s_(n),
      d = this._screens.getFittingHeight(n);
    return { width: i !== void 0 ? Math.min(i, r) : r, height: d !== void 0 ? Math.min(d, l) : l };
  }
  getSameSizeTexture(e, a = !1) {
    const o = e.source;
    return this.getOptimalTexture({
      width: e.width,
      height: e.height,
      resolution: o._resolution,
      antialias: a,
    });
  }
  returnTexture(e, a = !1) {
    const o = e.uid,
      s = this._poolKey[o];
    if (s === void 0) {
      qt("TexturePool: returnTexture was passed a texture that did not come from this pool, ignoring it");
      return;
    }
    const n = this._poolStyle[o];
    a && e.source.style !== n && (e.source.style = n);
    const r = this._buckets.get(s);
    if (!r) {
      (delete this._poolKey[o], delete this._poolStyle[o], e.destroy(!0));
      return;
    }
    r.push(e);
  }
  setScreenSize(e, a, o) {
    this._screens.set(e, a, o) && this._pruneScreenTextures();
  }
  removeScreen(e) {
    this._screens.remove(e) && this._pruneScreenTextures();
  }
  _pruneScreenTextures() {
    for (const [e, a] of this._buckets) {
      const o = e >>> 0,
        s = o >>> 17,
        n = (o >>> 2) & 32767;
      ((Fp(s) || this._screens.hasWidth(s)) && (Fp(n) || this._screens.hasHeight(n))) ||
        (this._dropTextures(a, !0), this._buckets.delete(e));
    }
  }
  _dropTextures(e, a) {
    for (let o = 0; o < e.length; o++) {
      const s = e[o];
      (delete this._poolKey[s.uid], delete this._poolStyle[s.uid], a && s.destroy(!0));
    }
  }
  clear(e) {
    for (const a of this._buckets.values()) this._dropTextures(a, e !== !1);
    this._buckets.clear();
  }
}
const P2 = new Y3();
Sy.register(P2);
class X3 {
  constructor() {
    ((this.renderPipeId = "renderGroup"),
      (this.root = null),
      (this.canBundle = !1),
      (this.renderGroupParent = null),
      (this.renderGroupChildren = []),
      (this.worldTransform = new Matrix()),
      (this.worldColorAlpha = 4294967295),
      (this.worldColor = 16777215),
      (this.worldAlpha = 1),
      (this.childrenToUpdate = Object.create(null)),
      (this.updateTick = 0),
      (this.gcTick = 0),
      (this.childrenRenderablesToUpdate = { list: [], index: 0 }),
      (this.structureDidChange = !0),
      (this.instructionSet = new My()),
      (this._onRenderContainers = []),
      (this.textureNeedsUpdate = !0),
      (this.isCachedAsTexture = !1),
      (this._matrixDirty = 7));
  }
  init(e) {
    ((this.root = e), e._onRender && this.addOnRender(e), (e.didChange = !0));
    const a = e.children;
    for (let o = 0; o < a.length; o++) {
      const s = a[o];
      ((s._updateFlags = 15), this.addChild(s));
    }
  }
  enableCacheAsTexture(e = {}) {
    ((this.textureOptions = e), (this.isCachedAsTexture = !0), (this.textureNeedsUpdate = !0));
  }
  disableCacheAsTexture() {
    ((this.isCachedAsTexture = !1), this.texture && (P2.returnTexture(this.texture), (this.texture = null)));
  }
  updateCacheTexture() {
    this.textureNeedsUpdate = !0;
    const e = this._parentCacheAsTextureRenderGroup;
    e && !e.textureNeedsUpdate && e.updateCacheTexture();
  }
  reset() {
    this.renderGroupChildren.length = 0;
    for (const e in this.childrenToUpdate) {
      const a = this.childrenToUpdate[e];
      (a.list.fill(null), (a.index = 0));
    }
    ((this.childrenRenderablesToUpdate.index = 0),
      this.childrenRenderablesToUpdate.list.fill(null),
      (this.root = null),
      (this.updateTick = 0),
      (this.structureDidChange = !0),
      (this._onRenderContainers.length = 0),
      (this.renderGroupParent = null),
      this.disableCacheAsTexture());
  }
  get localTransform() {
    return this.root.localTransform;
  }
  addRenderGroupChild(e) {
    (e.renderGroupParent && e.renderGroupParent._removeRenderGroupChild(e),
      (e.renderGroupParent = this),
      this.renderGroupChildren.push(e));
  }
  _removeRenderGroupChild(e) {
    const a = this.renderGroupChildren.indexOf(e);
    (a > -1 && this.renderGroupChildren.splice(a, 1), (e.renderGroupParent = null));
  }
  addChild(e) {
    if (
      ((this.structureDidChange = !0),
      (e.parentRenderGroup = this),
      (e.updateTick = -1),
      e.parent === this.root
        ? (e.relativeRenderGroupDepth = 1)
        : (e.relativeRenderGroupDepth = e.parent.relativeRenderGroupDepth + 1),
      (e.didChange = !0),
      this.onChildUpdate(e),
      e.renderGroup)
    ) {
      this.addRenderGroupChild(e.renderGroup);
      return;
    }
    e._onRender && this.addOnRender(e);
    const a = e.children;
    for (let o = 0; o < a.length; o++) this.addChild(a[o]);
  }
  removeChild(e) {
    if (
      ((this.structureDidChange = !0),
      e._onRender && (e.renderGroup || this.removeOnRender(e)),
      (e.parentRenderGroup = null),
      e.renderGroup)
    ) {
      this._removeRenderGroupChild(e.renderGroup);
      return;
    }
    const a = e.children;
    for (let o = 0; o < a.length; o++) this.removeChild(a[o]);
  }
  removeChildren(e) {
    for (let a = 0; a < e.length; a++) this.removeChild(e[a]);
  }
  onChildUpdate(e) {
    let a = this.childrenToUpdate[e.relativeRenderGroupDepth];
    (a || (a = this.childrenToUpdate[e.relativeRenderGroupDepth] = { index: 0, list: [] }),
      (a.list[a.index++] = e));
  }
  updateRenderable(e) {
    e.globalDisplayStatus < 7 ||
      (this.instructionSet.renderPipes[e.renderPipeId].updateRenderable(e), (e.didViewUpdate = !1));
  }
  onChildViewUpdate(e) {
    this.childrenRenderablesToUpdate.list[this.childrenRenderablesToUpdate.index++] = e;
  }
  get isRenderable() {
    return this.root.localDisplayStatus === 7 && this.worldAlpha > 0;
  }
  addOnRender(e) {
    this._onRenderContainers.indexOf(e) === -1 && this._onRenderContainers.push(e);
  }
  removeOnRender(e) {
    const a = this._onRenderContainers.indexOf(e);
    a !== -1 && this._onRenderContainers.splice(a, 1);
  }
  runOnRender(e) {
    for (let a = 0; a < this._onRenderContainers.length; a++) this._onRenderContainers[a]._onRender(e);
  }
  destroy() {
    var e;
    (this.disableCacheAsTexture(),
      (this.renderGroupParent = null),
      (this.root = null),
      (this.childrenRenderablesToUpdate = null),
      (this.childrenToUpdate = null),
      (this.renderGroupChildren = null),
      (this._onRenderContainers = null),
      (e = this.instructionSet) == null || e.destroy(),
      (this.instructionSet = null));
  }
  getChildren(e = []) {
    const a = this.root.children;
    for (let o = 0; o < a.length; o++) this._getChildren(a[o], e);
    return e;
  }
  _getChildren(e, a = []) {
    if ((a.push(e), e.renderGroup)) return a;
    const o = e.children;
    for (let s = 0; s < o.length; s++) this._getChildren(o[s], a);
    return a;
  }
  invalidateMatrices() {
    this._matrixDirty = 7;
  }
  get inverseWorldTransform() {
    return (this._matrixDirty & 1) === 0
      ? this._inverseWorldTransform
      : ((this._matrixDirty &= -2),
        this._inverseWorldTransform || (this._inverseWorldTransform = new Matrix()),
        this._inverseWorldTransform.copyFrom(this.worldTransform).invert());
  }
  get textureOffsetInverseTransform() {
    return (this._matrixDirty & 2) === 0
      ? this._textureOffsetInverseTransform
      : ((this._matrixDirty &= -3),
        this._textureOffsetInverseTransform || (this._textureOffsetInverseTransform = new Matrix()),
        this._textureOffsetInverseTransform
          .copyFrom(this.inverseWorldTransform)
          .translate(-this._textureBounds.x, -this._textureBounds.y));
  }
  get inverseParentTextureTransform() {
    if ((this._matrixDirty & 4) === 0) return this._inverseParentTextureTransform;
    this._matrixDirty &= -5;
    const e = this._parentCacheAsTextureRenderGroup;
    return e
      ? (this._inverseParentTextureTransform || (this._inverseParentTextureTransform = new Matrix()),
        this._inverseParentTextureTransform
          .copyFrom(this.worldTransform)
          .prepend(e.inverseWorldTransform)
          .translate(-e._textureBounds.x, -e._textureBounds.y))
      : this.worldTransform;
  }
  get cacheToLocalTransform() {
    return this.isCachedAsTexture
      ? this.textureOffsetInverseTransform
      : this._parentCacheAsTextureRenderGroup
        ? this._parentCacheAsTextureRenderGroup.textureOffsetInverseTransform
        : null;
  }
}
function J3(t, e, a = {}) {
  for (const o in e) !a[o] && e[o] !== void 0 && (t[o] = e[o]);
}
const lg = new ObservablePoint(null);
const wm = new ObservablePoint(null);
const dg = new ObservablePoint(null, 1, 1);
const Mm = new ObservablePoint(null);
const __ = 1;
const Q3 = 2;
const cg = 4;

export {
  B3,
  C2,
  D3,
  G3,
  I3,
  J3,
  L3,
  M2 as M2_2,
  Mm,
  My,
  N3,
  P2,
  Q3,
  S2,
  Ss as Ss_2,
  Tr,
  X3,
  __,
  b_ as b__2,
  cg,
  dg,
  j3,
  lg,
  mp,
  wm,
};
