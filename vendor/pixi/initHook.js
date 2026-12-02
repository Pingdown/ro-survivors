import { _q } from "./pixi-j4.js";
import { ExtensionType, extensions } from "./ObservablePoint.js";
import { ct, ds } from "./EMPTY.js";
import { Container } from "./pixi-n177.js";
import { Cm, Cv } from "./pixi-n196.js";

const h5 = "8.22.0";
class p5 {
  static init() {
    var e;
    (e = globalThis.__PIXI_APP_INIT__) == null || e.call(globalThis, this, h5);
  }
  static destroy() {}
}
p5.extension = ExtensionType.Application;
class InitHookSystem {
  constructor(e) {
    this._renderer = e;
  }
  init() {
    var e;
    (e = globalThis.__PIXI_RENDERER_INIT__) == null || e.call(globalThis, this._renderer, h5);
  }
  destroy() {
    this._renderer = null;
  }
}
InitHookSystem.extension = {
  type: [ExtensionType.WebGLSystem, ExtensionType.WebGPUSystem],
  name: "initHook",
  priority: -10,
};
class m5 {
  static init(e) {
    (Object.defineProperty(this, "resizeTo", {
      configurable: !0,
      set(t) {
        (globalThis.removeEventListener("resize", this.queueResize),
          (this._resizeTo = t),
          t && (globalThis.addEventListener("resize", this.queueResize), this.resize()));
      },
      get() {
        return this._resizeTo;
      },
    }),
      (this.queueResize = () => {
        this._resizeTo &&
          (this._cancelResize(), (this._resizeId = requestAnimationFrame(() => this.resize())));
      }),
      (this._cancelResize = () => {
        this._resizeId && (cancelAnimationFrame(this._resizeId), (this._resizeId = null));
      }),
      (this.resize = () => {
        if (!this._resizeTo) return;
        this._cancelResize();
        let t, s;
        if (this._resizeTo === globalThis.window) ((t = globalThis.innerWidth), (s = globalThis.innerHeight));
        else {
          const { clientWidth: n, clientHeight: o } = this._resizeTo;
          ((t = n), (s = o));
        }
        (this.renderer.resize(t, s), this.render());
      }),
      (this._resizeId = null),
      (this._resizeTo = null),
      (this.resizeTo = e.resizeTo || null));
  }
  static destroy() {
    (globalThis.removeEventListener("resize", this.queueResize),
      this._cancelResize(),
      (this._cancelResize = null),
      (this.queueResize = null),
      (this.resizeTo = null),
      (this.resize = null));
  }
}
m5.extension = ExtensionType.Application;
class f5 {
  static init(e) {
    ((e = Object.assign({ autoStart: !0, sharedTicker: !1 }, e)),
      Object.defineProperty(this, "ticker", {
        configurable: !0,
        set(t) {
          (this._ticker && this._ticker.remove(this.render, this),
            (this._ticker = t),
            t && t.add(this.render, this, Cv.LOW));
        },
        get() {
          return this._ticker;
        },
      }),
      (this.stop = () => {
        this._ticker.stop();
      }),
      (this.start = () => {
        this._ticker.start();
      }),
      (this._ticker = null),
      (this.ticker = e.sharedTicker ? Cm.shared : new Cm()),
      e.autoStart && this.start());
  }
  static destroy() {
    if (this._ticker) {
      const e = this._ticker;
      ((this.ticker = null), e.destroy());
    }
  }
}
f5.extension = ExtensionType.Application;
extensions.add(m5);
extensions.add(f5);
const g5 = class db {
  constructor(...e) {
    ((this.stage = new Container()),
      e[0] !== void 0 &&
        ct(ds, "Application constructor options are deprecated, please use Application.init() instead."));
  }
  async init(e) {
    ((e = { ...e }),
      this.stage || (this.stage = new Container()),
      (this.renderer = await _q(e)),
      db._plugins.forEach((t) => {
        t.init.call(this, e);
      }));
  }
  render() {
    this.renderer.render({ container: this.stage });
  }
  get canvas() {
    return this.renderer.canvas;
  }
  get view() {
    return (
      ct(ds, "Application.view is deprecated, please use Application.canvas instead."),
      this.renderer.canvas
    );
  }
  get screen() {
    return this.renderer.screen;
  }
  get domContainerRoot() {
    var e;
    return (e = this.renderer.renderPipes.dom) == null ? void 0 : e._domElement;
  }
  destroy(e = !1, t = !1) {
    const s = db._plugins.slice(0);
    (s.reverse(),
      s.forEach((n) => {
        n.destroy.call(this);
      }),
      this.stage.destroy(t),
      (this.stage = null),
      this.renderer.destroy(e),
      (this.renderer = null));
  }
};
g5._plugins = [];
let y5 = g5;
extensions.handleByList(ExtensionType.Application, y5._plugins);
extensions.add(p5);

export { InitHookSystem, h5, y5 };
