import { __vitePreload } from "../vite/ajudantes.js";

var ExtensionType = ((t) => (
  (t.Application = "application"),
  (t.WebGLPipes = "webgl-pipes"),
  (t.WebGLPipesAdaptor = "webgl-pipes-adaptor"),
  (t.WebGLSystem = "webgl-system"),
  (t.WebGLLoader = "webgl-loader"),
  (t.WebGPUPipes = "webgpu-pipes"),
  (t.WebGPUPipesAdaptor = "webgpu-pipes-adaptor"),
  (t.WebGPUSystem = "webgpu-system"),
  (t.WebGPULoader = "webgpu-loader"),
  (t.CanvasSystem = "canvas-system"),
  (t.CanvasPipesAdaptor = "canvas-pipes-adaptor"),
  (t.CanvasPipes = "canvas-pipes"),
  (t.CanvasLoader = "canvas-loader"),
  (t.Asset = "asset"),
  (t.LoadParser = "load-parser"),
  (t.ResolveParser = "resolve-parser"),
  (t.CacheParser = "cache-parser"),
  (t.DetectionParser = "detection-parser"),
  (t.MaskEffect = "mask-effect"),
  (t.BlendMode = "blend-mode"),
  (t.TextureSource = "texture-source"),
  (t.TextureUploaderWebGL = "texture-uploader-webgl"),
  (t.TextureUploaderWebGPU = "texture-uploader-webgpu"),
  (t.Environment = "environment"),
  (t.ShapeBuilder = "shape-builder"),
  (t.Batcher = "batcher"),
  t
))(ExtensionType || {});
const _v = (t) => {
  if (typeof t == "function" || (typeof t == "object" && t.extension)) {
    if (!t.extension) throw new Error("Extension class must have an extension object");
    t = { ...(typeof t.extension != "object" ? { type: t.extension } : t.extension), ref: t };
  }
  if (typeof t == "object") t = { ...t };
  else throw new Error("Invalid extension type");
  return (typeof t.type == "string" && (t.type = [t.type]), t);
};
const ym = (t, e) => _v(t).priority ?? e;
const extensions = {
  _addHandlers: {},
  _removeHandlers: {},
  _queue: {},
  remove(...t) {
    return (
      t.map(_v).forEach((e) => {
        e.type.forEach((a) => {
          var o, s;
          return (s = (o = this._removeHandlers)[a]) == null ? void 0 : s.call(o, e);
        });
      }),
      this
    );
  },
  add(...t) {
    return (
      t.map(_v).forEach((e) => {
        e.type.forEach((a) => {
          var n, r;
          const o = this._addHandlers,
            s = this._queue;
          o[a] ? (r = o[a]) == null || r.call(o, e) : ((s[a] = s[a] || []), (n = s[a]) == null || n.push(e));
        });
      }),
      this
    );
  },
  handle(t, e, a) {
    var r;
    const o = this._addHandlers,
      s = this._removeHandlers;
    if (o[t] || s[t]) throw new Error(`Extension type ${t} already has a handler`);
    ((o[t] = e), (s[t] = a));
    const n = this._queue;
    return (n[t] && ((r = n[t]) == null || r.forEach((i) => e(i)), delete n[t]), this);
  },
  handleByMap(t, e) {
    return this.handle(
      t,
      (a) => {
        a.name && (e[a.name] = a.ref);
      },
      (a) => {
        a.name && delete e[a.name];
      },
    );
  },
  handleByNamedList(t, e, a = -1) {
    return this.handle(
      t,
      (o) => {
        e.findIndex((n) => n.name === o.name) >= 0 ||
          (e.push({ name: o.name, value: o.ref }), e.sort((n, r) => ym(r.value, a) - ym(n.value, a)));
      },
      (o) => {
        const s = e.findIndex((n) => n.name === o.name);
        s !== -1 && e.splice(s, 1);
      },
    );
  },
  handleByList(t, e, a = -1) {
    return this.handle(
      t,
      (o) => {
        e.includes(o.ref) || (e.push(o.ref), e.sort((s, n) => ym(n, a) - ym(s, a)));
      },
      (o) => {
        const s = e.indexOf(o.ref);
        s !== -1 && e.splice(s, 1);
      },
    );
  },
  mixin(t, ...e) {
    for (const a of e) Object.defineProperties(t.prototype, Object.getOwnPropertyDescriptors(a));
  },
};
const Y5 = {
  extension: { type: ExtensionType.Environment, name: "browser", priority: -1 },
  test: () => !0,
  load: async () => {
    await __vitePreload(() => import("./browserAll.js"), [], import.meta.url);
  },
};
const X5 = {
  extension: { type: ExtensionType.Environment, name: "webworker", priority: 0 },
  test: () => typeof self < "u" && self.WorkerGlobalScope !== void 0,
  load: async () => {
    await __vitePreload(() => import("./webworkerAll.js"), [], import.meta.url);
  },
};
class ObservablePoint {
  constructor(e, a, o) {
    ((this._x = a || 0), (this._y = o || 0), (this._observer = e));
  }
  clone(e) {
    return new ObservablePoint(e ?? this._observer, this._x, this._y);
  }
  set(e = 0, a = e) {
    return (
      (this._x !== e || this._y !== a) && ((this._x = e), (this._y = a), this._observer._onUpdate(this)),
      this
    );
  }
  copyFrom(e) {
    return (
      (this._x !== e.x || this._y !== e.y) &&
        ((this._x = e.x), (this._y = e.y), this._observer._onUpdate(this)),
      this
    );
  }
  copyTo(e) {
    return (e.set(this._x, this._y), e);
  }
  equals(e) {
    return e.x === this._x && e.y === this._y;
  }
  toString() {
    return `[pixi.js/math:ObservablePoint x=${this._x} y=${this._y} scope=${this._observer}]`;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x !== e && ((this._x = e), this._observer._onUpdate(this));
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y !== e && ((this._y = e), this._observer._onUpdate(this));
  }
}

export { ExtensionType, ObservablePoint, X5 as X5_2, Y5, extensions };
