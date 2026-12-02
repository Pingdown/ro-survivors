import { __vitePreload } from "../vite/ajudantes.js";
import { ExtensionType, extensions } from "./ObservablePoint.js";
import { Gr_2 as Gr } from "./pixi-n16.js";
import { Qt_2 as Qt, ct, ds } from "./EMPTY.js";
import { Fr } from "./pixi-n110.js";
import { Sy } from "./pixi-n119.js";
import { Container } from "./pixi-n177.js";
import { Vo } from "./Sprite.js";

const cb = [];
extensions.handleByNamedList(ExtensionType.Environment, cb);
async function Tq(a) {
  if (!a)
    for (let e = 0; e < cb.length; e++) {
      const t = cb[e];
      if (t.value.test()) {
        await t.value.load();
        return;
      }
    }
}
let yd;
function Aq() {
  if (typeof yd == "boolean") return yd;
  try {
    yd =
      new Function("param1", "param2", "param3", "return param1[param2] === param3;")(
        { a: "b" },
        "a",
        "b",
      ) === !0;
  } catch {
    yd = !1;
  }
  return yd;
}
var l5 = ((a) => (
  (a[(a.NONE = 0)] = "NONE"),
  (a[(a.COLOR = 16384)] = "COLOR"),
  (a[(a.STENCIL = 1024)] = "STENCIL"),
  (a[(a.DEPTH = 256)] = "DEPTH"),
  (a[(a.COLOR_DEPTH = 16640)] = "COLOR_DEPTH"),
  (a[(a.COLOR_STENCIL = 17408)] = "COLOR_STENCIL"),
  (a[(a.DEPTH_STENCIL = 1280)] = "DEPTH_STENCIL"),
  (a[(a.ALL = 17664)] = "ALL"),
  a
))(l5 || {});
class Lq {
  constructor(e) {
    ((this.items = []), (this._name = e));
  }
  emit(e, t, s, n, o, i, r, l) {
    const { name: c, items: u } = this;
    for (let h = 0, m = u.length; h < m; h++) u[h][c](e, t, s, n, o, i, r, l);
    return this;
  }
  add(e) {
    return (e[this._name] && (this.remove(e), this.items.push(e)), this);
  }
  remove(e) {
    const t = this.items.indexOf(e);
    return (t !== -1 && this.items.splice(t, 1), this);
  }
  contains(e) {
    return this.items.indexOf(e) !== -1;
  }
  removeAll() {
    return ((this.items.length = 0), this);
  }
  destroy() {
    (this.removeAll(), (this.items = null), (this._name = null));
  }
  get empty() {
    return this.items.length === 0;
  }
  get name() {
    return this._name;
  }
}
const jq = [
  "init",
  "destroy",
  "contextChange",
  "resolutionChange",
  "resetState",
  "renderEnd",
  "renderStart",
  "render",
  "update",
  "postrender",
  "prerender",
];
const c5 = class d5 extends Gr {
  constructor(e) {
    (super(),
      (this.tick = 0),
      (this.uid = Qt("renderer")),
      (this.runners = Object.create(null)),
      (this.renderPipes = Object.create(null)),
      (this._initOptions = {}),
      (this._systemsHash = Object.create(null)),
      (this.type = e.type),
      (this.name = e.name),
      (this.config = e));
    const t = [...jq, ...(this.config.runners ?? [])];
    (this._addRunners(...t), this._unsafeEvalCheck());
  }
  async init(e = {}) {
    const t = e.skipExtensionImports === !0 ? !0 : e.manageImports === !1;
    (await Tq(t),
      !t && this.config.loaders && (await Promise.all(this.config.loaders.map((s) => s.value.load()))),
      this._addSystems(this.config.systems),
      this._addPipes(this.config.renderPipes, this.config.renderPipeAdaptors));
    for (const s in this._systemsHash) e = { ...this._systemsHash[s].constructor.defaultOptions, ...e };
    ((e = { ...d5.defaultOptions, ...e }), (this._roundPixels = e.roundPixels ? 1 : 0));
    for (let s = 0; s < this.runners.init.items.length; s++) await this.runners.init.items[s].init(e);
    this._initOptions = e;
  }
  render(e, t) {
    this.tick++;
    let s = e;
    if (
      (s instanceof Container &&
        ((s = { container: s }),
        t &&
          (ct(ds, "passing a second argument is deprecated, please use render options instead"),
          (s.target = t.renderTexture))),
      s.target || (s.target = this.view.renderTarget),
      s.target === this.view.renderTarget &&
        ((this._lastObjectRendered = s.container),
        s.clearColor ?? (s.clearColor = this.background.colorRgba),
        s.clear ?? (s.clear = this.background.clearBeforeRender)),
      s.clearColor)
    ) {
      const n = Array.isArray(s.clearColor) && s.clearColor.length === 4;
      s.clearColor = n ? s.clearColor : Fr.shared.setValue(s.clearColor).toArray();
    }
    (s.transform || (s.container.updateLocalTransform(), (s.transform = s.container.localTransform)),
      s.container.visible &&
        (s.container.enableRenderGroup(),
        this.runners.prerender.emit(s),
        this.runners.renderStart.emit(s),
        this.runners.render.emit(s),
        this.runners.renderEnd.emit(s),
        this.runners.postrender.emit(s)));
  }
  resize(e, t, s) {
    const n = this.view.resolution;
    (this.view.resize(e, t, s),
      this.emit("resize", this.view.screen.width, this.view.screen.height, this.view.resolution),
      s !== void 0 && s !== n && this.runners.resolutionChange.emit(s));
  }
  clear(e = {}) {
    const t = this;
    (e.target || (e.target = t.renderTarget.renderTarget),
      e.clearColor || (e.clearColor = this.background.colorRgba),
      e.clear ?? (e.clear = l5.ALL));
    const { clear: s, clearColor: n, target: o, mipLevel: i, layer: r } = e;
    (Fr.shared.setValue(n ?? this.background.colorRgba),
      t.renderTarget.clear(o, s, Fr.shared.toArray(), i ?? 0, r ?? 0));
  }
  get resolution() {
    return this.view.resolution;
  }
  set resolution(e) {
    ((this.view.resolution = e), this.runners.resolutionChange.emit(e));
  }
  get width() {
    return this.view.texture.frame.width;
  }
  get height() {
    return this.view.texture.frame.height;
  }
  get canvas() {
    return this.view.canvas;
  }
  get lastObjectRendered() {
    return this._lastObjectRendered;
  }
  get renderingToScreen() {
    return this.renderTarget.renderingToScreen;
  }
  get screen() {
    return this.view.screen;
  }
  _addRunners(...e) {
    e.forEach((t) => {
      this.runners[t] = new Lq(t);
    });
  }
  _addSystems(e) {
    let t;
    for (t in e) {
      const s = e[t];
      this._addSystem(s.value, s.name);
    }
  }
  _addSystem(e, t) {
    const s = new e(this);
    if (this[t]) throw new Error(`Whoops! The name "${t}" is already in use`);
    ((this[t] = s), (this._systemsHash[t] = s));
    for (const n in this.runners) this.runners[n].add(s);
    return this;
  }
  _addPipes(e, t) {
    const s = t.reduce((n, o) => ((n[o.name] = o.value), n), {});
    e.forEach((n) => {
      const o = n.value,
        i = n.name,
        r = s[i];
      ((this.renderPipes[i] = new o(this, r ? new r() : null)),
        this.runners.destroy.add(this.renderPipes[i]));
    });
  }
  destroy(e = !1) {
    (this.runners.destroy.items.reverse(),
      this.runners.destroy.emit(e),
      (e === !0 || (typeof e == "object" && e.releaseGlobalResources)) && Sy.release(),
      Object.values(this.runners).forEach((t) => {
        t.destroy();
      }),
      (this._systemsHash = null),
      (this.renderPipes = null),
      this.removeAllListeners());
  }
  generateTexture(e) {
    return this.textureGenerator.generateTexture(e);
  }
  get roundPixels() {
    return !!this._roundPixels;
  }
  _unsafeEvalCheck() {
    if (!Aq())
      throw new Error(
        "Current environment does not allow unsafe-eval, please use pixi.js/unsafe-eval module to enable support.",
      );
  }
  resetState() {
    this.runners.resetState.emit();
  }
};
c5.defaultOptions = { resolution: 1, failIfMajorPerformanceCaveat: !1, roundPixels: !1 };
let u5 = c5;
let ap;
function Pq(a) {
  return (
    ap !== void 0 ||
      (ap = (() => {
        var t;
        const e = {
          stencil: !0,
          failIfMajorPerformanceCaveat: a ?? u5.defaultOptions.failIfMajorPerformanceCaveat,
        };
        try {
          if (!Vo.get().getWebGLRenderingContext()) return !1;
          let n = Vo.get().createCanvas().getContext("webgl", e);
          const o = !!((t = n == null ? void 0 : n.getContextAttributes()) != null && t.stencil);
          if (n) {
            const i = n.getExtension("WEBGL_lose_context");
            i && i.loseContext();
          }
          return ((n = null), o);
        } catch {
          return !1;
        }
      })()),
    ap
  );
}
let sp;
async function qq(a = {}) {
  return (
    sp !== void 0 ||
      (sp = await (async () => {
        const e = Vo.get().getNavigator().gpu;
        if (!e) return !1;
        try {
          return (await (await e.requestAdapter(a)).requestDevice(), !0);
        } catch {
          return !1;
        }
      })()),
    sp
  );
}
const Vk = ["webgl", "webgpu", "canvas"];
async function _q(a) {
  let e = [];
  a.preference
    ? Array.isArray(a.preference)
      ? (e = a.preference.slice())
      : (e.push(a.preference),
        Vk.forEach((o) => {
          o !== a.preference && e.push(o);
        }))
    : (e = Vk.slice());
  let t,
    s = {};
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    if (i === "webgpu" && (await qq())) {
      const { WebGPURenderer: r } = await __vitePreload(
        async () => {
          const { WebGPURenderer: l } = await import("./WebGPURenderer.js");
          return { WebGPURenderer: l };
        },
        [],
        import.meta.url,
      );
      ((t = r), (s = { ...a, ...a.webgpu }));
      break;
    } else if (
      i === "webgl" &&
      Pq(a.failIfMajorPerformanceCaveat ?? u5.defaultOptions.failIfMajorPerformanceCaveat)
    ) {
      const { WebGLRenderer: r } = await __vitePreload(
        async () => {
          const { WebGLRenderer: l } = await import("./WebGLRenderer.js");
          return { WebGLRenderer: l };
        },
        [],
        import.meta.url,
      );
      ((t = r), (s = { ...a, ...a.webgl }));
      break;
    } else if (i === "canvas") {
      const { CanvasRenderer: r } = await __vitePreload(
        async () => {
          const { CanvasRenderer: l } = await import("./CanvasRenderer.js");
          return { CanvasRenderer: l };
        },
        [],
        import.meta.url,
      );
      ((t = r), (s = { ...a, ...a.canvasOptions }));
      break;
    }
  }
  if ((delete s.webgpu, delete s.webgl, delete s.canvasOptions, !t))
    throw new Error("No available renderer for the current environment");
  const n = new t();
  return (await n.init(s), n);
}

export { Aq, Lq, _q, l5, u5 };
