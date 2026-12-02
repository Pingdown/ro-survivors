import { ExtensionType, extensions } from "./ObservablePoint.js";
import { Ds_2 as Ds, PixiTexture, xy_2 as xy } from "./EMPTY.js";
import { qt_2 as qt } from "./pixi-n110.js";
import { D2_2 as D2, F2, L2, Vo, q2 } from "./Sprite.js";

class jd extends Ds {
  constructor(e) {
    (super(e), (this.uploadMethodId = "image"), (this.autoGarbageCollect = !0));
  }
  static test(e) {
    return (
      (globalThis.HTMLImageElement && e instanceof HTMLImageElement) ||
      (typeof ImageBitmap < "u" && e instanceof ImageBitmap) ||
      (globalThis.VideoFrame && e instanceof VideoFrame)
    );
  }
}
jd.extension = ExtensionType.TextureSource;
var Cv = ((t) => (
  (t[(t.INTERACTION = 50)] = "INTERACTION"),
  (t[(t.HIGH = 25)] = "HIGH"),
  (t[(t.NORMAL = 0)] = "NORMAL"),
  (t[(t.LOW = -25)] = "LOW"),
  (t[(t.UTILITY = -50)] = "UTILITY"),
  t
))(Cv || {});
class ug {
  constructor(e, a = null, o = 0, s = !1) {
    ((this.next = null),
      (this.previous = null),
      (this._destroyed = !1),
      (this._fn = e),
      (this._context = a),
      (this.priority = o),
      (this._once = s));
  }
  match(e, a = null) {
    return this._fn === e && this._context === a;
  }
  emit(e) {
    this._fn && (this._context ? this._fn.call(this._context, e) : this._fn(e));
    const a = this.next;
    return (this._once && this.destroy(!0), this._destroyed && (this.next = null), a);
  }
  connect(e) {
    ((this.previous = e), e.next && (e.next.previous = this), (this.next = e.next), (e.next = this));
  }
  destroy(e = !1) {
    ((this._destroyed = !0),
      (this._fn = null),
      (this._context = null),
      this.previous && (this.previous.next = this.next),
      this.next && (this.next.previous = this.previous));
    const a = this.next;
    return ((this.next = e ? null : a), (this.previous = null), a);
  }
}
const B2 = class Ks {
  constructor() {
    ((this.autoStart = !1),
      (this.deltaTime = 1),
      (this.lastTime = -1),
      (this.speed = 1),
      (this.started = !1),
      (this._requestId = null),
      (this._maxElapsedMS = 100),
      (this._minElapsedMS = 0),
      (this._protected = !1),
      (this._lastFrame = -1),
      (this._head = new ug(null, null, 1 / 0)),
      (this.deltaMS = 1 / Ks.targetFPMS),
      (this.elapsedMS = 1 / Ks.targetFPMS),
      (this._tick = (e) => {
        ((this._requestId = null),
          this.started &&
            (this.update(e),
            this.started &&
              this._requestId === null &&
              this._head.next &&
              (this._requestId = requestAnimationFrame(this._tick))));
      }));
  }
  _requestIfNeeded() {
    this._requestId === null &&
      this._head.next &&
      ((this.lastTime = performance.now()),
      (this._lastFrame = this.lastTime),
      (this._requestId = requestAnimationFrame(this._tick)));
  }
  _cancelIfNeeded() {
    this._requestId !== null && (cancelAnimationFrame(this._requestId), (this._requestId = null));
  }
  _startIfPossible() {
    this.started ? this._requestIfNeeded() : this.autoStart && this.start();
  }
  add(e, a, o = Cv.NORMAL) {
    return this._addListener(new ug(e, a, o));
  }
  addOnce(e, a, o = Cv.NORMAL) {
    return this._addListener(new ug(e, a, o, !0));
  }
  _addListener(e) {
    let a = this._head.next,
      o = this._head;
    if (!a) e.connect(o);
    else {
      for (; a; ) {
        if (e.priority > a.priority) {
          e.connect(o);
          break;
        }
        ((o = a), (a = a.next));
      }
      e.previous || e.connect(o);
    }
    return (this._startIfPossible(), this);
  }
  remove(e, a) {
    let o = this._head.next;
    for (; o; ) o.match(e, a) ? (o = o.destroy()) : (o = o.next);
    return (this._head.next || this._cancelIfNeeded(), this);
  }
  get count() {
    if (!this._head) return 0;
    let e = 0,
      a = this._head;
    for (; (a = a.next); ) e++;
    return e;
  }
  start() {
    this.started || ((this.started = !0), this._requestIfNeeded());
  }
  stop() {
    this.started && ((this.started = !1), this._cancelIfNeeded());
  }
  destroy() {
    if (!this._protected) {
      this.stop();
      let e = this._head.next;
      for (; e; ) e = e.destroy(!0);
      (this._head.destroy(), (this._head = null));
    }
  }
  update(e = performance.now()) {
    let a;
    if (e > this.lastTime) {
      if (
        ((a = this.elapsedMS = e - this.lastTime),
        a > this._maxElapsedMS && (a = this._maxElapsedMS),
        (a *= this.speed),
        this._minElapsedMS)
      ) {
        const n = (e - this._lastFrame) | 0;
        if (n < this._minElapsedMS) return;
        this._lastFrame = e - (n % this._minElapsedMS);
      }
      ((this.deltaMS = a), (this.deltaTime = this.deltaMS * Ks.targetFPMS));
      const o = this._head;
      let s = o.next;
      for (; s; ) s = s.emit(this);
      o.next || this._cancelIfNeeded();
    } else this.deltaTime = this.deltaMS = this.elapsedMS = 0;
    this.lastTime = e;
  }
  get FPS() {
    return 1e3 / this.elapsedMS;
  }
  get minFPS() {
    return 1e3 / this._maxElapsedMS;
  }
  set minFPS(e) {
    const a = Math.min(Math.max(0, e) / 1e3, Ks.targetFPMS);
    ((this._maxElapsedMS = 1 / a), this._minElapsedMS && e > this.maxFPS && (this.maxFPS = e));
  }
  get maxFPS() {
    return this._minElapsedMS ? Math.round(1e3 / this._minElapsedMS) : 0;
  }
  set maxFPS(e) {
    e === 0
      ? (this._minElapsedMS = 0)
      : (e < this.minFPS && (this.minFPS = e), (this._minElapsedMS = 1 / (e / 1e3)));
  }
  static get shared() {
    if (!Ks._shared) {
      const e = (Ks._shared = new Ks());
      ((e.autoStart = !0), (e._protected = !0));
    }
    return Ks._shared;
  }
  static get system() {
    if (!Ks._system) {
      const e = (Ks._system = new Ks());
      ((e.autoStart = !0), (e._protected = !0));
    }
    return Ks._system;
  }
};
B2.targetFPMS = 0.06;
let Cm = B2;
let mg;
async function j2() {
  return (
    mg ??
      (mg = (async () => {
        var r;
        const e = Vo.get().createCanvas(1, 1).getContext("webgl");
        if (!e) return "premultiply-alpha-on-upload";
        const a = await new Promise((i) => {
          const l = document.createElement("video");
          ((l.onloadeddata = () => i(l)),
            (l.onerror = () => i(null)),
            (l.autoplay = !1),
            (l.crossOrigin = "anonymous"),
            (l.preload = "auto"),
            (l.src =
              "data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAHTEU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHGTbuMU6uEElTDZ1OsggEXTbuMU6uEHFO7a1OsggG97AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmoCrXsYMPQkBNgIRMYXZmV0GETGF2ZkSJiEBEAAAAAAAAFlSua8yuAQAAAAAAAEPXgQFzxYgAAAAAAAAAAZyBACK1nIN1bmSIgQCGhVZfVlA5g4EBI+ODhAJiWgDglLCBArqBApqBAlPAgQFVsIRVuYEBElTDZ9Vzc9JjwItjxYgAAAAAAAAAAWfInEWjh0VOQ09ERVJEh49MYXZjIGxpYnZweC12cDlnyKJFo4hEVVJBVElPTkSHlDAwOjAwOjAwLjA0MDAwMDAwMAAAH0O2dcfngQCgwqGggQAAAIJJg0IAABAAFgA4JBwYSgAAICAAEb///4r+AAB1oZ2mm+6BAaWWgkmDQgAAEAAWADgkHBhKAAAgIABIQBxTu2uRu4+zgQC3iveBAfGCAXHwgQM="),
            l.load());
        });
        if (!a) return "premultiply-alpha-on-upload";
        const o = e.createTexture();
        e.bindTexture(e.TEXTURE_2D, o);
        const s = e.createFramebuffer();
        (e.bindFramebuffer(e.FRAMEBUFFER, s),
          e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, o, 0),
          e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
          e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, e.NONE),
          e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, a));
        const n = new Uint8Array(4);
        return (
          e.readPixels(0, 0, 1, 1, e.RGBA, e.UNSIGNED_BYTE, n),
          e.deleteFramebuffer(s),
          e.deleteTexture(o),
          (r = e.getExtension("WEBGL_lose_context")) == null || r.loseContext(),
          n[0] <= n[3] ? "premultiplied-alpha" : "premultiply-alpha-on-upload"
        );
      })()),
    mg
  );
}
const pf = class I2 extends Ds {
  constructor(e) {
    (super(e),
      (this.isReady = !1),
      (this.uploadMethodId = "video"),
      (e = { ...I2.defaultOptions, ...e }),
      (this._autoUpdate = !0),
      (this._isConnectedToTicker = !1),
      (this._updateFPS = e.updateFPS || 0),
      (this._msToNextUpdate = 0),
      (this.autoPlay = e.autoPlay !== !1),
      (this.alphaMode = e.alphaMode ?? "premultiply-alpha-on-upload"),
      (this._videoFrameRequestCallback = this._videoFrameRequestCallback.bind(this)),
      (this._videoFrameRequestCallbackHandle = null),
      (this._load = null),
      (this._resolve = null),
      (this._reject = null),
      (this._onCanPlay = this._onCanPlay.bind(this)),
      (this._onCanPlayThrough = this._onCanPlayThrough.bind(this)),
      (this._onError = this._onError.bind(this)),
      (this._onPlayStart = this._onPlayStart.bind(this)),
      (this._onPlayStop = this._onPlayStop.bind(this)),
      (this._onSeeked = this._onSeeked.bind(this)),
      (this._onLoadedMetadata = this._onLoadedMetadata.bind(this)),
      e.autoLoad !== !1 && this.load());
  }
  updateFrame() {
    if (!this.destroyed) {
      if (this._updateFPS) {
        const e = Cm.shared.elapsedMS * this.resource.playbackRate;
        this._msToNextUpdate = Math.floor(this._msToNextUpdate - e);
      }
      ((!this._updateFPS || this._msToNextUpdate <= 0) &&
        (this._msToNextUpdate = this._updateFPS ? Math.floor(1e3 / this._updateFPS) : 0),
        this.isValid && this.update());
    }
  }
  _videoFrameRequestCallback() {
    (this.updateFrame(),
      this.destroyed
        ? (this._videoFrameRequestCallbackHandle = null)
        : (this._videoFrameRequestCallbackHandle = this.resource.requestVideoFrameCallback(
            this._videoFrameRequestCallback,
          )));
  }
  get isValid() {
    return !!this.resource.videoWidth && !!this.resource.videoHeight;
  }
  async load() {
    if (this._load) return this._load;
    const e = this.resource,
      a = this.options;
    return (
      (e.readyState === e.HAVE_ENOUGH_DATA || e.readyState === e.HAVE_FUTURE_DATA) &&
        e.width &&
        e.height &&
        (e.complete = !0),
      e.addEventListener("play", this._onPlayStart),
      e.addEventListener("pause", this._onPlayStop),
      e.addEventListener("seeked", this._onSeeked),
      this._isSourceReady()
        ? this._mediaReady()
        : (a.preload || e.addEventListener("canplay", this._onCanPlay),
          e.addEventListener("canplaythrough", this._onCanPlayThrough),
          e.addEventListener("error", this._onError, !0)),
      this.isValid || e.addEventListener("loadedmetadata", this._onLoadedMetadata),
      (this.alphaMode = await j2()),
      (this._load = new Promise((o, s) => {
        this.isValid
          ? o(this)
          : ((this._resolve = o),
            (this._reject = s),
            a.preloadTimeoutMs !== void 0 &&
              (this._preloadTimeout = setTimeout(() => {
                this._onError(new ErrorEvent(`Preload exceeded timeout of ${a.preloadTimeoutMs}ms`));
              })),
            e.load());
      })),
      this._load
    );
  }
  _onError(e) {
    (this.resource.removeEventListener("error", this._onError, !0),
      this.emit("error", e),
      this._reject && (this._reject(e), (this._reject = null), (this._resolve = null)));
  }
  _isSourcePlaying() {
    const e = this.resource;
    return !e.paused && !e.ended;
  }
  _isSourceReady() {
    return this.resource.readyState > 2;
  }
  _onPlayStart() {
    this._configureAutoUpdate();
  }
  _onPlayStop() {
    this._configureAutoUpdate();
  }
  _onSeeked() {
    this._autoUpdate &&
      !this._isSourcePlaying() &&
      ((this._msToNextUpdate = 0), this.updateFrame(), (this._msToNextUpdate = 0));
  }
  _onLoadedMetadata() {
    this.isValid && this._mediaReady();
  }
  _onCanPlay() {
    (this.resource.removeEventListener("canplay", this._onCanPlay), this._mediaReady());
  }
  _onCanPlayThrough() {
    (this.resource.removeEventListener("canplaythrough", this._onCanPlayThrough),
      this._preloadTimeout && (clearTimeout(this._preloadTimeout), (this._preloadTimeout = void 0)),
      this._mediaReady());
  }
  _mediaReady() {
    const e = this.resource;
    (this.isValid && ((this.isReady = !0), this.resize(e.videoWidth, e.videoHeight)),
      (this._msToNextUpdate = 0),
      this.updateFrame(),
      (this._msToNextUpdate = 0),
      this._resolve && this.isValid && (this._resolve(this), (this._resolve = null), (this._reject = null)),
      this._isSourcePlaying() ? this._onPlayStart() : this.autoPlay && this.resource.play());
  }
  destroy() {
    this._configureAutoUpdate();
    const e = this.resource;
    (e &&
      (e.removeEventListener("play", this._onPlayStart),
      e.removeEventListener("pause", this._onPlayStop),
      e.removeEventListener("seeked", this._onSeeked),
      e.removeEventListener("canplay", this._onCanPlay),
      e.removeEventListener("canplaythrough", this._onCanPlayThrough),
      e.removeEventListener("loadedmetadata", this._onLoadedMetadata),
      e.removeEventListener("error", this._onError, !0),
      e.pause(),
      (e.src = ""),
      e.load()),
      super.destroy());
  }
  get autoUpdate() {
    return this._autoUpdate;
  }
  set autoUpdate(e) {
    e !== this._autoUpdate && ((this._autoUpdate = e), this._configureAutoUpdate());
  }
  get updateFPS() {
    return this._updateFPS;
  }
  set updateFPS(e) {
    e !== this._updateFPS && ((this._updateFPS = e), this._configureAutoUpdate());
  }
  _configureAutoUpdate() {
    this._autoUpdate && this._isSourcePlaying()
      ? !this._updateFPS && this.resource.requestVideoFrameCallback
        ? (this._isConnectedToTicker &&
            (Cm.shared.remove(this.updateFrame, this),
            (this._isConnectedToTicker = !1),
            (this._msToNextUpdate = 0)),
          this._videoFrameRequestCallbackHandle === null &&
            (this._videoFrameRequestCallbackHandle = this.resource.requestVideoFrameCallback(
              this._videoFrameRequestCallback,
            )))
        : (this._videoFrameRequestCallbackHandle !== null &&
            (this.resource.cancelVideoFrameCallback(this._videoFrameRequestCallbackHandle),
            (this._videoFrameRequestCallbackHandle = null)),
          this._isConnectedToTicker ||
            (Cm.shared.add(this.updateFrame, this),
            (this._isConnectedToTicker = !0),
            (this._msToNextUpdate = 0)))
      : (this._videoFrameRequestCallbackHandle !== null &&
          (this.resource.cancelVideoFrameCallback(this._videoFrameRequestCallbackHandle),
          (this._videoFrameRequestCallbackHandle = null)),
        this._isConnectedToTicker &&
          (Cm.shared.remove(this.updateFrame, this),
          (this._isConnectedToTicker = !1),
          (this._msToNextUpdate = 0)));
  }
  static test(e) {
    return globalThis.HTMLVideoElement && e instanceof HTMLVideoElement;
  }
};
pf.extension = ExtensionType.TextureSource;
pf.defaultOptions = {
  ...Ds.defaultOptions,
  autoLoad: !0,
  autoPlay: !0,
  updateFPS: 0,
  crossorigin: !0,
  loop: !1,
  muted: !0,
  playsinline: !0,
  preload: !1,
};
pf.MIME_TYPES = { ogv: "video/ogg", mov: "video/quicktime", m4v: "video/mp4" };
let lu = pf;
const In = (t, e, a = !1) => (
  Array.isArray(t) || (t = [t]),
  e ? t.map((o) => (typeof o == "string" || a ? e(o) : o)) : t
);
class az {
  constructor() {
    ((this._parsers = []), (this._cache = new Map()), (this._cacheMap = new Map()));
  }
  reset() {
    (this._cacheMap.clear(), this._cache.clear());
  }
  has(e) {
    return this._cache.has(e);
  }
  get(e) {
    const a = this._cache.get(e);
    return (a || qt(`[Assets] Asset id ${e} was not found in the Cache`), a);
  }
  set(e, a) {
    const o = In(e);
    let s;
    for (let l = 0; l < this.parsers.length; l++) {
      const d = this.parsers[l];
      if (d.test(a)) {
        s = d.getCacheableAssets(o, a);
        break;
      }
    }
    const n = new Map(Object.entries(s || {}));
    s ||
      o.forEach((l) => {
        n.set(l, a);
      });
    const r = [...n.keys()],
      i = { cacheKeys: r, keys: o };
    (o.forEach((l) => {
      this._cacheMap.set(l, i);
    }),
      r.forEach((l) => {
        const d = s ? s[l] : a;
        (this._cache.has(l) && this._cache.get(l) !== d && qt("[Cache] already has key:", l),
          this._cache.set(l, n.get(l)));
      }));
  }
  remove(e) {
    if (!this._cacheMap.has(e)) {
      qt(`[Assets] Asset id ${e} was not found in the Cache`);
      return;
    }
    const a = this._cacheMap.get(e);
    (a.cacheKeys.forEach((s) => {
      this._cache.delete(s);
    }),
      a.keys.forEach((s) => {
        this._cacheMap.delete(s);
      }));
  }
  get parsers() {
    return this._parsers;
  }
}
const No = new az();
const Av = [];
extensions.handleByList(ExtensionType.TextureSource, Av);
function H2(t = {}) {
  const e = t && t.resource,
    a = e ? t.resource : t,
    o = e ? t : { resource: t };
  for (let s = 0; s < Av.length; s++) {
    const n = Av[s];
    if (n.test(a)) return new n(o);
  }
  throw new Error(`Could not find a source type for resource: ${o.resource}`);
}
function tz(t = {}, e = !1) {
  const a = t && t.resource,
    o = a ? t.resource : t,
    s = a ? t : { resource: t };
  if (!e && No.has(o)) return No.get(o);
  const n = new PixiTexture({ source: H2(s) });
  return (
    n.on("destroy", () => {
      No.has(o) && No.remove(o);
    }),
    e || No.set(o, n),
    n
  );
}
function oz(t, e = !1) {
  return typeof t == "string" ? No.get(t) : t instanceof Ds ? new PixiTexture({ source: t }) : tz(t, e);
}
PixiTexture.from = oz;
Ds.from = H2;
extensions.add(q2, L2, D2, lu, jd, F2, xy);
var Si = ((t) => ((t[(t.Low = 0)] = "Low"), (t[(t.Normal = 1)] = "Normal"), (t[(t.High = 2)] = "High"), t))(
  Si || {},
);
function Pn(t) {
  if (typeof t != "string") throw new TypeError(`Path must be a string. Received ${JSON.stringify(t)}`);
}
function bc(t) {
  return t.split("?")[0].split("#")[0];
}
function sz(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function nz(t, e, a) {
  return t.replace(new RegExp(sz(e), "g"), a);
}
function rz(t, e) {
  let a = "",
    o = 0,
    s = -1,
    n = 0,
    r = -1;
  for (let i = 0; i <= t.length; ++i) {
    if (i < t.length) r = t.charCodeAt(i);
    else {
      if (r === 47) break;
      r = 47;
    }
    if (r === 47) {
      if (!(s === i - 1 || n === 1))
        if (s !== i - 1 && n === 2) {
          if (
            a.length < 2 ||
            o !== 2 ||
            a.charCodeAt(a.length - 1) !== 46 ||
            a.charCodeAt(a.length - 2) !== 46
          ) {
            if (a.length > 2) {
              const l = a.lastIndexOf("/");
              if (l !== a.length - 1) {
                (l === -1
                  ? ((a = ""), (o = 0))
                  : ((a = a.slice(0, l)), (o = a.length - 1 - a.lastIndexOf("/"))),
                  (s = i),
                  (n = 0));
                continue;
              }
            } else if (a.length === 2 || a.length === 1) {
              ((a = ""), (o = 0), (s = i), (n = 0));
              continue;
            }
          }
        } else (a.length > 0 ? (a += `/${t.slice(s + 1, i)}`) : (a = t.slice(s + 1, i)), (o = i - s - 1));
      ((s = i), (n = 0));
    } else r === 46 && n !== -1 ? ++n : (n = -1);
  }
  return a;
}
const Zs = {
  toPosix(t) {
    return nz(t, "\\", "/");
  },
  isUrl(t) {
    return /^https?:/.test(this.toPosix(t));
  },
  isDataUrl(t) {
    return /^data:([a-z]+\/[a-z0-9-+.]+(;[a-z0-9-.!#$%*+.{}|~`]+=[a-z0-9-.!#$%*+.{}()_|~`]+)*)?(;base64)?,([a-z0-9!$&',()*+;=\-._~:@\/?%\s<>]*?)$/i.test(
      t,
    );
  },
  isBlobUrl(t) {
    return t.startsWith("blob:");
  },
  hasProtocol(t) {
    return /^[^/:]+:/.test(this.toPosix(t));
  },
  getProtocol(t) {
    (Pn(t), (t = this.toPosix(t)));
    const e = /^file:\/\/\//.exec(t);
    if (e) return e[0];
    const a = /^[^/:]+:\/{0,2}/.exec(t);
    return a ? a[0] : "";
  },
  toAbsolute(t, e, a) {
    if ((Pn(t), this.isDataUrl(t) || this.isBlobUrl(t))) return t;
    const o = bc(this.toPosix(e ?? Vo.get().getBaseUrl())),
      s = bc(this.toPosix(a ?? this.rootname(o)));
    return (
      (t = this.toPosix(t)),
      t.startsWith("/") ? Zs.join(s, t.slice(1)) : this.isAbsolute(t) ? t : this.join(o, t)
    );
  },
  normalize(t) {
    if ((Pn(t), t.length === 0)) return ".";
    if (this.isDataUrl(t) || this.isBlobUrl(t)) return t;
    t = this.toPosix(t);
    let e = "";
    const a = t.startsWith("/");
    this.hasProtocol(t) && ((e = this.rootname(t)), (t = t.slice(e.length)));
    const o = t.endsWith("/");
    return ((t = rz(t)), t.length > 0 && o && (t += "/"), a ? `/${t}` : e + t);
  },
  isAbsolute(t) {
    return (Pn(t), (t = this.toPosix(t)), this.hasProtocol(t) ? !0 : t.startsWith("/"));
  },
  join(...t) {
    if (t.length === 0) return ".";
    let e;
    for (let a = 0; a < t.length; ++a) {
      const o = t[a];
      if ((Pn(o), o.length > 0))
        if (e === void 0) e = o;
        else {
          const s = t[a - 1] ?? "";
          this.joinExtensions.includes(this.extname(s).toLowerCase()) ? (e += `/../${o}`) : (e += `/${o}`);
        }
    }
    return e === void 0 ? "." : this.normalize(e);
  },
  dirname(t) {
    if ((Pn(t), t.length === 0)) return ".";
    t = this.toPosix(t);
    let e = t.charCodeAt(0);
    const a = e === 47;
    let o = -1,
      s = !0;
    const n = this.getProtocol(t),
      r = t;
    t = t.slice(n.length);
    for (let i = t.length - 1; i >= 1; --i)
      if (((e = t.charCodeAt(i)), e === 47)) {
        if (!s) {
          o = i;
          break;
        }
      } else s = !1;
    return o === -1 ? (a ? "/" : this.isUrl(r) ? n + t : n) : a && o === 1 ? "//" : n + t.slice(0, o);
  },
  rootname(t) {
    (Pn(t), (t = this.toPosix(t)));
    let e = "";
    if ((t.startsWith("/") ? (e = "/") : (e = this.getProtocol(t)), this.isUrl(t))) {
      const a = t.indexOf("/", e.length);
      (a !== -1 ? (e = t.slice(0, a)) : (e = t), e.endsWith("/") || (e += "/"));
    }
    return e;
  },
  basename(t, e) {
    (Pn(t), e && Pn(e), (t = bc(this.toPosix(t))));
    let a = 0,
      o = -1,
      s = !0,
      n;
    if (e !== void 0 && e.length > 0 && e.length <= t.length) {
      if (e.length === t.length && e === t) return "";
      let r = e.length - 1,
        i = -1;
      for (n = t.length - 1; n >= 0; --n) {
        const l = t.charCodeAt(n);
        if (l === 47) {
          if (!s) {
            a = n + 1;
            break;
          }
        } else
          (i === -1 && ((s = !1), (i = n + 1)),
            r >= 0 && (l === e.charCodeAt(r) ? --r === -1 && (o = n) : ((r = -1), (o = i))));
      }
      return (a === o ? (o = i) : o === -1 && (o = t.length), t.slice(a, o));
    }
    for (n = t.length - 1; n >= 0; --n)
      if (t.charCodeAt(n) === 47) {
        if (!s) {
          a = n + 1;
          break;
        }
      } else o === -1 && ((s = !1), (o = n + 1));
    return o === -1 ? "" : t.slice(a, o);
  },
  extname(t) {
    (Pn(t), (t = bc(this.toPosix(t))));
    let e = -1,
      a = 0,
      o = -1,
      s = !0,
      n = 0;
    for (let r = t.length - 1; r >= 0; --r) {
      const i = t.charCodeAt(r);
      if (i === 47) {
        if (!s) {
          a = r + 1;
          break;
        }
        continue;
      }
      (o === -1 && ((s = !1), (o = r + 1)),
        i === 46 ? (e === -1 ? (e = r) : n !== 1 && (n = 1)) : e !== -1 && (n = -1));
    }
    return e === -1 || o === -1 || n === 0 || (n === 1 && e === o - 1 && e === a + 1) ? "" : t.slice(e, o);
  },
  parse(t) {
    Pn(t);
    const e = { root: "", dir: "", base: "", ext: "", name: "" };
    if (t.length === 0) return e;
    t = bc(this.toPosix(t));
    let a = t.charCodeAt(0);
    const o = this.isAbsolute(t);
    let s;
    ((e.root = this.rootname(t)), o || this.hasProtocol(t) ? (s = 1) : (s = 0));
    let n = -1,
      r = 0,
      i = -1,
      l = !0,
      d = t.length - 1,
      c = 0;
    for (; d >= s; --d) {
      if (((a = t.charCodeAt(d)), a === 47)) {
        if (!l) {
          r = d + 1;
          break;
        }
        continue;
      }
      (i === -1 && ((l = !1), (i = d + 1)),
        a === 46 ? (n === -1 ? (n = d) : c !== 1 && (c = 1)) : n !== -1 && (c = -1));
    }
    return (
      n === -1 || i === -1 || c === 0 || (c === 1 && n === i - 1 && n === r + 1)
        ? i !== -1 && (r === 0 && o ? (e.base = e.name = t.slice(1, i)) : (e.base = e.name = t.slice(r, i)))
        : (r === 0 && o
            ? ((e.name = t.slice(1, n)), (e.base = t.slice(1, i)))
            : ((e.name = t.slice(r, n)), (e.base = t.slice(r, i))),
          (e.ext = t.slice(n, i))),
      (e.dir = this.dirname(t)),
      e
    );
  },
  sep: "/",
  delimiter: ":",
  joinExtensions: [".html"],
};
function N2(t, e, a, o, s) {
  const n = e[a];
  for (let r = 0; r < n.length; r++) {
    const i = n[r];
    a < e.length - 1 ? N2(t.replace(o[a], i), e, a + 1, o, s) : s.push(t.replace(o[a], i));
  }
}
function iz(t) {
  const e = /\{(.*?)\}/g,
    a = t.match(e),
    o = [];
  if (a) {
    const s = [];
    (a.forEach((n) => {
      const r = n.substring(1, n.length - 1).split(",");
      s.push(r);
    }),
      N2(t, s, 0, a, o));
  } else o.push(t);
  return o;
}
const Bp = (t) => !Array.isArray(t);

export { Bp as Bp_2, Cm, Cv, In, No, Si as Si_2, Zs, iz, j2, jd, lu as lu_2 };
