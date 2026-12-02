import { ExtensionType, extensions } from "./ObservablePoint.js";
import { ct, ds } from "./EMPTY.js";

const Sy = {
  _registeredResources: new Set(),
  register(t) {
    this._registeredResources.add(t);
  },
  unregister(t) {
    this._registeredResources.delete(t);
  },
  release() {
    this._registeredResources.forEach((t) => t.clear());
  },
  get registeredCount() {
    return this._registeredResources.size;
  },
  isRegistered(t) {
    return this._registeredResources.has(t);
  },
  reset() {
    this._registeredResources.clear();
  },
};
class M3 {
  constructor(e, a) {
    ((this._pool = []),
      (this._count = 0),
      (this._index = 0),
      (this._classType = e),
      a && this.prepopulate(a));
  }
  prepopulate(e) {
    for (let a = 0; a < e; a++) this._pool[this._index++] = new this._classType();
    this._count += e;
  }
  get(e) {
    var o;
    let a;
    return (
      this._index > 0 ? (a = this._pool[--this._index]) : ((a = new this._classType()), this._count++),
      (o = a.init) == null || o.call(a, e),
      a
    );
  }
  return(e) {
    var a;
    ((a = e.reset) == null || a.call(e), (this._pool[this._index++] = e));
  }
  get totalSize() {
    return this._count;
  }
  get totalFree() {
    return this._index;
  }
  get totalUsed() {
    return this._count - this._index;
  }
  clear() {
    if (this._pool.length > 0 && this._pool[0].destroy)
      for (let e = 0; e < this._index; e++) this._pool[e].destroy();
    ((this._pool.length = 0), (this._count = 0), (this._index = 0));
  }
}
class C3 {
  constructor() {
    this._poolsByClass = new Map();
  }
  prepopulate(e, a) {
    this.getPool(e).prepopulate(a);
  }
  get(e, a) {
    return this.getPool(e).get(a);
  }
  return(e) {
    this.getPool(e.constructor).return(e);
  }
  getPool(e) {
    return (this._poolsByClass.has(e) || this._poolsByClass.set(e, new M3(e)), this._poolsByClass.get(e));
  }
  stats() {
    const e = {};
    return (
      this._poolsByClass.forEach((a) => {
        const o = e[a._classType.name] ? a._classType.name + a._classType.ID : a._classType.name;
        e[o] = { free: a.totalFree, used: a.totalUsed, size: a.totalSize };
      }),
      e
    );
  }
  clear() {
    (this._poolsByClass.forEach((e) => e.clear()), this._poolsByClass.clear());
  }
}
const Is = new C3();
Sy.register(Is);
const A3 = {
  get isCachedAsTexture() {
    var t;
    return !!((t = this.renderGroup) != null && t.isCachedAsTexture);
  },
  cacheAsTexture(t) {
    typeof t == "boolean" && t === !1
      ? this.disableRenderGroup()
      : (this.enableRenderGroup(), this.renderGroup.enableCacheAsTexture(t === !0 ? {} : t));
  },
  updateCacheTexture() {
    var t;
    (t = this.renderGroup) == null || t.updateCacheTexture();
  },
  get cacheAsBitmap() {
    return this.isCachedAsTexture;
  },
  set cacheAsBitmap(t) {
    (ct("v8.6.0", "cacheAsBitmap is deprecated, use cacheAsTexture instead."), this.cacheAsTexture(t));
  },
};
function E3(t, e, a) {
  const o = t.length;
  let s;
  if (e >= o || a === 0) return;
  a = e + a > o ? o - e : a;
  const n = o - a;
  for (s = e; s < n; ++s) t[s] = t[s + a];
  t.length = n;
}
const P3 = {
  allowChildren: !0,
  removeChildren(t = 0, e) {
    var n;
    const a = e ?? this.children.length,
      o = a - t,
      s = [];
    if (o > 0 && o <= a) {
      for (let i = a - 1; i >= t; i--) {
        const l = this.children[i];
        l && (s.push(l), (l.parent = null));
      }
      E3(this.children, t, a);
      const r = this.renderGroup || this.parentRenderGroup;
      r && r.removeChildren(s);
      for (let i = 0; i < s.length; ++i) {
        const l = s[i];
        ((n = l.parentRenderLayer) == null || n.detach(l),
          this.emit("childRemoved", l, this, i),
          s[i].emit("removed", this));
      }
      return (s.length > 0 && this._didViewChangeTick++, s);
    } else if (o === 0 && this.children.length === 0) return s;
    throw new RangeError("removeChildren: numeric values are outside the acceptable range.");
  },
  removeChildAt(t) {
    const e = this.getChildAt(t);
    return this.removeChild(e);
  },
  getChildAt(t) {
    if (t < 0 || t >= this.children.length) throw new Error(`getChildAt: Index (${t}) does not exist.`);
    return this.children[t];
  },
  setChildIndex(t, e) {
    if (e < 0 || e >= this.children.length)
      throw new Error(`The index ${e} supplied is out of bounds ${this.children.length}`);
    (this.getChildIndex(t), this.addChildAt(t, e));
  },
  getChildIndex(t) {
    const e = this.children.indexOf(t);
    if (e === -1) throw new Error("The supplied Container must be a child of the caller");
    return e;
  },
  addChildAt(t, e) {
    this.allowChildren || ct(ds, "addChildAt: Only Containers will be allowed to add children in v8.0.0");
    const { children: a } = this;
    if (e < 0 || e > a.length)
      throw new Error(`${t}addChildAt: The index ${e} supplied is out of bounds ${a.length}`);
    const o = t.parent === this;
    if (t.parent) {
      const n = t.parent.children.indexOf(t);
      if (o) {
        if (n === e) return t;
        t.parent.children.splice(n, 1);
      } else t.removeFromParent();
    }
    e === a.length ? a.push(t) : a.splice(e, 0, t);
    const s = this.renderGroup || this.parentRenderGroup;
    return (
      this.sortableChildren && (this.sortDirty = !0),
      o
        ? (s && (s.structureDidChange = !0), t)
        : ((t.parent = this),
          (t.didChange = !0),
          (t._updateFlags = 15),
          s && s.addChild(t),
          this.emit("childAdded", t, this, e),
          t.emit("added", this),
          t)
    );
  },
  swapChildren(t, e) {
    if (t === e) return;
    const a = this.getChildIndex(t),
      o = this.getChildIndex(e);
    ((this.children[a] = e), (this.children[o] = t));
    const s = this.renderGroup || this.parentRenderGroup;
    (s && (s.structureDidChange = !0), this._didContainerChangeTick++);
  },
  removeFromParent() {
    var t;
    (t = this.parent) == null || t.removeChild(this);
  },
  reparentChild(...t) {
    return t.length === 1
      ? this.reparentChildAt(t[0], this.children.length)
      : (t.forEach((e) => this.reparentChildAt(e, this.children.length)), t[0]);
  },
  reparentChildAt(t, e) {
    if (t.parent === this) return (this.setChildIndex(t, e), t);
    const a = t.worldTransform.clone();
    (t.removeFromParent(), this.addChildAt(t, e));
    const o = this.worldTransform.clone();
    return (o.invert(), a.prepend(o), t.setFromMatrix(a), t);
  },
  replaceChild(t, e) {
    (t.updateLocalTransform(),
      this.addChildAt(e, this.getChildIndex(t)),
      e.setFromMatrix(t.localTransform),
      e.updateLocalTransform(),
      this.removeChild(t));
  },
};
const k3 = {
  collectRenderables(t, e, a) {
    (this.parentRenderLayer && this.parentRenderLayer !== a) ||
      this.globalDisplayStatus < 7 ||
      !this.includeInBuild ||
      (this.sortableChildren && this.sortChildren(),
      this.isSimple
        ? this.collectRenderablesSimple(t, e, a)
        : this.renderGroup
          ? e.renderPipes.renderGroup.addRenderGroup(this.renderGroup, t)
          : this.collectRenderablesWithEffects(t, e, a));
  },
  collectRenderablesSimple(t, e, a) {
    const o = this.children,
      s = o.length;
    for (let n = 0; n < s; n++) o[n].collectRenderables(t, e, a);
  },
  collectRenderablesWithEffects(t, e, a) {
    const { renderPipes: o } = e;
    for (let s = 0; s < this.effects.length; s++) {
      const n = this.effects[s];
      o[n.pipe].push(n, this, t);
    }
    this.collectRenderablesSimple(t, e, a);
    for (let s = this.effects.length - 1; s >= 0; s--) {
      const n = this.effects[s];
      o[n.pipe].pop(n, this, t);
    }
  },
};
class g_ {
  constructor() {
    ((this.pipe = "filter"), (this.priority = 1));
  }
  destroy() {
    for (let e = 0; e < this.filters.length; e++) this.filters[e].destroy();
    ((this.filters = null), (this.filterArea = null));
  }
}
class T3 {
  constructor() {
    ((this._effectClasses = []), (this._tests = []), (this._initialized = !1));
  }
  init() {
    this._initialized ||
      ((this._initialized = !0),
      this._effectClasses.forEach((e) => {
        this.add({ test: e.test, maskClass: e });
      }));
  }
  add(e) {
    this._tests.push(e);
  }
  getMaskEffect(e) {
    this._initialized || this.init();
    for (let a = 0; a < this._tests.length; a++) {
      const o = this._tests[a];
      if (o.test(e)) return Is.get(o.maskClass, e);
    }
    return e;
  }
  returnMaskEffect(e) {
    Is.return(e);
  }
}
const Mv = new T3();
extensions.handleByList(ExtensionType.MaskEffect, Mv._effectClasses);
const z3 = {
  _maskEffect: null,
  _maskOptions: { inverse: !1, channel: "red" },
  _filterEffect: null,
  effects: [],
  _markStructureAsChanged() {
    const t = this.renderGroup || this.parentRenderGroup;
    t && (t.structureDidChange = !0);
  },
  addEffect(t) {
    this.effects.indexOf(t) === -1 &&
      (this.effects.push(t),
      this.effects.sort((a, o) => a.priority - o.priority),
      this._markStructureAsChanged(),
      this._updateIsSimple());
  },
  removeEffect(t) {
    const e = this.effects.indexOf(t);
    e !== -1 && (this.effects.splice(e, 1), this._markStructureAsChanged(), this._updateIsSimple());
  },
  set mask(t) {
    const e = this._maskEffect;
    (e == null ? void 0 : e.mask) !== t &&
      (e && (this.removeEffect(e), Mv.returnMaskEffect(e), (this._maskEffect = null)),
      t != null && ((this._maskEffect = Mv.getMaskEffect(t)), this.addEffect(this._maskEffect)));
  },
  get mask() {
    var t;
    return (t = this._maskEffect) == null ? void 0 : t.mask;
  },
  setMask(t) {
    ((this._maskOptions = { ...this._maskOptions, ...t }),
      t.mask && (this.mask = t.mask),
      this._markStructureAsChanged());
  },
  set filters(t) {
    var n;
    !Array.isArray(t) && t && (t = [t]);
    const e = this._filterEffect || (this._filterEffect = new g_());
    t = t;
    const a = (t == null ? void 0 : t.length) > 0,
      o = ((n = e.filters) == null ? void 0 : n.length) > 0,
      s = a !== o;
    ((t = Array.isArray(t) ? t.slice(0) : t),
      (e.filters = Object.freeze(t)),
      s && (a ? this.addEffect(e) : (this.removeEffect(e), (e.filters = t ?? null))));
  },
  get filters() {
    var t;
    return (t = this._filterEffect) == null ? void 0 : t.filters;
  },
  set filterArea(t) {
    (this._filterEffect || (this._filterEffect = new g_()), (this._filterEffect.filterArea = t));
  },
  get filterArea() {
    var t;
    return (t = this._filterEffect) == null ? void 0 : t.filterArea;
  },
};
const R3 = {
  label: null,
  get name() {
    return (ct(ds, "Container.name property has been removed, use Container.label instead"), this.label);
  },
  set name(t) {
    (ct(ds, "Container.name property has been removed, use Container.label instead"), (this.label = t));
  },
  getChildByName(t, e = !1) {
    return this.getChildByLabel(t, e);
  },
  getChildByLabel(t, e = !1) {
    const a = this.children;
    for (let o = 0; o < a.length; o++) {
      const s = a[o];
      if (s.label === t || (t instanceof RegExp && t.test(s.label))) return s;
    }
    if (e)
      for (let o = 0; o < a.length; o++) {
        const n = a[o].getChildByLabel(t, !0);
        if (n) return n;
      }
    return null;
  },
  getChildrenByLabel(t, e = !1, a = []) {
    const o = this.children;
    for (let s = 0; s < o.length; s++) {
      const n = o[s];
      (n.label === t || (t instanceof RegExp && t.test(n.label))) && a.push(n);
    }
    if (e) for (let s = 0; s < o.length; s++) o[s].getChildrenByLabel(t, !0, a);
    return a;
  },
};

export { A3, E3, Is as Is_2, P3, R3, Sy, g_, k3 as k3_2, z3 };
