import { ExtensionType, extensions } from "./ObservablePoint.js";
import { PixiTexture } from "./EMPTY.js";
import { qt_2 as qt } from "./pixi-n110.js";
import { Vo } from "./Sprite.js";
import { Bp_2 as Bp, In, No, Si_2 as Si, j2, jd, lu_2 as lu } from "./pixi-n196.js";
import { Kd } from "./pixi-n231.js";
import { aR, cR, dR, eR_2 as eR, iR, lR_2 as lR, nR, oR, sR, tR, vf } from "./pixi-n347.js";
import { uR } from "./pixi-n365.js";
import { $d_2 as $d, CR, Yd, pR, vR_2 as vR } from "./Circle.js";
import { md } from "./pixi-n567.js";

function Ly(t, e = 1) {
  var o;
  const a = (o = Kd.RETINA_PREFIX) == null ? void 0 : o.exec(t);
  return a ? parseFloat(a[1]) : e;
}
function Dy(t, e, a) {
  ((t.label = a), (t._sourceOrigin = a));
  const o = new PixiTexture({ source: t, label: a }),
    s = () => {
      (delete e.promiseCache[a], No.has(a) && No.remove(a));
    };
  return (
    o.source.once("destroy", () => {
      e.promiseCache[a] &&
        (qt(
          "[Assets] A TextureSource managed by Assets was destroyed instead of unloaded! Use Assets.unload() instead of destroying the TextureSource.",
        ),
        s());
    }),
    o.once("destroy", () => {
      t.destroyed ||
        (qt(
          "[Assets] A Texture managed by Assets was destroyed instead of unloaded! Use Assets.unload() instead of destroying the Texture.",
        ),
        s());
    }),
    o
  );
}
const CL = ".svg";
const AL = "image/svg+xml";
const EL = {
  extension: { type: ExtensionType.LoadParser, priority: Si.Low, name: "loadSVG" },
  name: "loadSVG",
  id: "svg",
  config: { crossOrigin: "anonymous", parseAsGraphicsContext: !1 },
  test(t) {
    return $d(t, AL) || Yd(t, CL);
  },
  async load(t, e, a) {
    var o;
    return (((o = e.data) == null ? void 0 : o.parseAsGraphicsContext) ?? this.config.parseAsGraphicsContext)
      ? kL(t)
      : PL(t, e, a, this.config.crossOrigin);
  },
  unload(t) {
    t.destroy(!0);
  },
};
async function PL(t, e, a, o) {
  var v, g, b;
  const s = await Vo.get().fetch(t),
    n = Vo.get().createImage();
  ((n.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(await s.text())}`),
    (n.crossOrigin = o),
    await n.decode());
  const r = ((v = e.data) == null ? void 0 : v.width) ?? n.width,
    i = ((g = e.data) == null ? void 0 : g.height) ?? n.height,
    l = ((b = e.data) == null ? void 0 : b.resolution) || Ly(t),
    d = Math.ceil(r * l),
    c = Math.ceil(i * l),
    u = Vo.get().createCanvas(d, c),
    m = u.getContext("2d");
  ((m.imageSmoothingEnabled = !0), (m.imageSmoothingQuality = "high"), m.drawImage(n, 0, 0, r * l, i * l));
  const { parseAsGraphicsContext: h, ...p } = e.data ?? {},
    f = new jd({ resource: u, alphaMode: "premultiply-alpha-on-upload", resolution: l, ...p });
  return Dy(f, a, t);
}
async function kL(t) {
  const a = await (await Vo.get().fetch(t)).text(),
    o = new md();
  return (o.svg(a), o);
}
const TL = `(function () {
    'use strict';

    const WHITE_PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";
    async function checkImageBitmap() {
      try {
        if (typeof createImageBitmap !== "function") return false;
        const response = await fetch(WHITE_PNG);
        const imageBlob = await response.blob();
        const imageBitmap = await createImageBitmap(imageBlob);
        return imageBitmap.width === 1 && imageBitmap.height === 1;
      } catch (_e) {
        return false;
      }
    }
    void checkImageBitmap().then((result) => {
      self.postMessage(result);
    });

})();
`;
let xd = null;
let Gv = class {
  constructor() {
    (xd || (xd = URL.createObjectURL(new Blob([TL], { type: "application/javascript" }))),
      (this.worker = new Worker(xd)));
  }
};
Gv.revokeObjectURL = function () {
  xd && (URL.revokeObjectURL(xd), (xd = null));
};
const zL = `(function () {
    'use strict';

    async function loadImageBitmap(url, alphaMode) {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(\`[WorkerManager.loadImageBitmap] Failed to fetch \${url}: \${response.status} \${response.statusText}\`);
      }
      const imageBlob = await response.blob();
      return alphaMode === "premultiplied-alpha" ? createImageBitmap(imageBlob, { premultiplyAlpha: "none" }) : createImageBitmap(imageBlob);
    }
    self.onmessage = async (event) => {
      try {
        const imageBitmap = await loadImageBitmap(event.data.data[0], event.data.data[1]);
        self.postMessage({
          data: imageBitmap,
          uuid: event.data.uuid,
          id: event.data.id
        }, [imageBitmap]);
      } catch (e) {
        self.postMessage({
          error: e,
          uuid: event.data.uuid,
          id: event.data.id
        });
      }
    };

})();
`;
let Sd = null;
class MA {
  constructor() {
    (Sd || (Sd = URL.createObjectURL(new Blob([zL], { type: "application/javascript" }))),
      (this.worker = new Worker(Sd)));
  }
}
MA.revokeObjectURL = function () {
  Sd && (URL.revokeObjectURL(Sd), (Sd = null));
};
let ux = 0;
let kg;
class RL {
  constructor() {
    ((this._initialized = !1),
      (this._createdWorkers = 0),
      (this._workerPool = []),
      (this._queue = []),
      (this._resolveHash = {}));
  }
  isImageBitmapSupported() {
    return this._isImageBitmapSupported !== void 0
      ? this._isImageBitmapSupported
      : ((this._isImageBitmapSupported = new Promise((e) => {
          const { worker: a } = new Gv();
          a.addEventListener("message", (o) => {
            (a.terminate(), Gv.revokeObjectURL(), e(o.data));
          });
        })),
        this._isImageBitmapSupported);
  }
  loadImageBitmap(e, a) {
    var o;
    return this._run("loadImageBitmap", [
      e,
      (o = a == null ? void 0 : a.data) == null ? void 0 : o.alphaMode,
    ]);
  }
  async _initWorkers() {
    this._initialized || (this._initialized = !0);
  }
  _getWorker() {
    kg === void 0 && (kg = navigator.hardwareConcurrency || 4);
    let e = this._workerPool.pop();
    return (
      !e &&
        this._createdWorkers < kg &&
        (this._createdWorkers++,
        (e = new MA().worker),
        e.addEventListener("message", (a) => {
          (this._complete(a.data), this._returnWorker(a.target), this._next());
        })),
      e
    );
  }
  _returnWorker(e) {
    this._workerPool.push(e);
  }
  _complete(e) {
    this._resolveHash[e.uuid] &&
      (e.error !== void 0
        ? this._resolveHash[e.uuid].reject(e.error)
        : this._resolveHash[e.uuid].resolve(e.data),
      delete this._resolveHash[e.uuid]);
  }
  async _run(e, a) {
    await this._initWorkers();
    const o = new Promise((s, n) => {
      this._queue.push({ id: e, arguments: a, resolve: s, reject: n });
    });
    return (this._next(), o);
  }
  _next() {
    if (!this._queue.length) return;
    const e = this._getWorker();
    if (!e) return;
    const a = this._queue.pop(),
      o = a.id;
    ((this._resolveHash[ux] = { resolve: a.resolve, reject: a.reject }),
      e.postMessage({ data: a.arguments, uuid: ux++, id: o }));
  }
  reset() {
    (this._workerPool.forEach((e) => e.terminate()),
      (this._workerPool.length = 0),
      Object.values(this._resolveHash).forEach(({ reject: e }) => {
        e == null || e(new Error("WorkerManager has been reset before completion"));
      }),
      (this._resolveHash = {}),
      (this._queue.length = 0),
      (this._initialized = !1),
      (this._createdWorkers = 0));
  }
}
const mx = new RL();
const qL = [".jpeg", ".jpg", ".png", ".webp", ".avif"];
const LL = ["image/jpeg", "image/png", "image/webp", "image/avif"];
async function DL(t, e) {
  var s;
  const a = await Vo.get().fetch(t);
  if (!a.ok) throw new Error(`[loadImageBitmap] Failed to fetch ${t}: ${a.status} ${a.statusText}`);
  const o = await a.blob();
  return ((s = e == null ? void 0 : e.data) == null ? void 0 : s.alphaMode) === "premultiplied-alpha"
    ? createImageBitmap(o, { premultiplyAlpha: "none" })
    : createImageBitmap(o);
}
const CA = {
  name: "loadTextures",
  id: "texture",
  extension: { type: ExtensionType.LoadParser, priority: Si.High, name: "loadTextures" },
  config: { preferWorkers: !0, preferCreateImageBitmap: !0, crossOrigin: "anonymous" },
  test(t) {
    return $d(t, LL) || Yd(t, qL);
  },
  async load(t, e, a) {
    var n;
    let o = null;
    globalThis.createImageBitmap && this.config.preferCreateImageBitmap
      ? this.config.preferWorkers && (await mx.isImageBitmapSupported())
        ? (o = await mx.loadImageBitmap(t, e))
        : (o = await DL(t, e))
      : (o = await new Promise((r, i) => {
          ((o = Vo.get().createImage()),
            (o.crossOrigin = this.config.crossOrigin),
            (o.src = t),
            o.complete
              ? r(o)
              : ((o.onload = () => {
                  r(o);
                }),
                (o.onerror = i)));
        }));
    const s = new jd({
      resource: o,
      alphaMode: "premultiply-alpha-on-upload",
      resolution: ((n = e.data) == null ? void 0 : n.resolution) || Ly(t),
      ...e.data,
    });
    return Dy(s, a, t);
  },
  unload(t) {
    t.destroy(!0);
  },
};
const FL = [".mp4", ".m4v", ".webm", ".ogg", ".ogv", ".h264", ".avi", ".mov"];
let Tg;
let zg;
function BL(t, e, a) {
  a === void 0 && !e.startsWith("data:")
    ? (t.crossOrigin = IL(e))
    : a !== !1 && (t.crossOrigin = typeof a == "string" ? a : "anonymous");
}
function jL(t) {
  return new Promise((e, a) => {
    (t.addEventListener("canplaythrough", o), t.addEventListener("error", s), t.load());
    function o() {
      (n(), e());
    }
    function s(r) {
      (n(), a(r));
    }
    function n() {
      (t.removeEventListener("canplaythrough", o), t.removeEventListener("error", s));
    }
  });
}
function IL(t, e = globalThis.location) {
  if (t.startsWith("data:")) return "";
  e || (e = globalThis.location);
  const a = new URL(t, document.baseURI);
  return a.hostname !== e.hostname || a.port !== e.port || a.protocol !== e.protocol ? "anonymous" : "";
}
function HL() {
  const t = [],
    e = [];
  for (const a of FL) {
    const o = lu.MIME_TYPES[a.substring(1)] || `video/${a.substring(1)}`;
    vf(o) && (t.push(a), e.includes(o) || e.push(o));
  }
  return { validVideoExtensions: t, validVideoMime: e };
}
const NL = {
  name: "loadVideo",
  id: "video",
  extension: { type: ExtensionType.LoadParser, name: "loadVideo" },
  test(t) {
    if (!Tg || !zg) {
      const { validVideoExtensions: o, validVideoMime: s } = HL();
      ((Tg = o), (zg = s));
    }
    const e = $d(t, zg),
      a = Yd(t, Tg);
    return e || a;
  },
  async load(t, e, a) {
    var l, d;
    const o = {
        ...lu.defaultOptions,
        resolution: ((l = e.data) == null ? void 0 : l.resolution) || Ly(t),
        alphaMode: ((d = e.data) == null ? void 0 : d.alphaMode) || (await j2()),
        ...e.data,
      },
      s = document.createElement("video"),
      n = {
        preload: o.autoLoad !== !1 ? "auto" : void 0,
        "webkit-playsinline": o.playsinline !== !1 ? "" : void 0,
        playsinline: o.playsinline !== !1 ? "" : void 0,
        muted: o.muted === !0 ? "" : void 0,
        loop: o.loop === !0 ? "" : void 0,
        autoplay: o.autoPlay !== !1 ? "" : void 0,
      };
    (Object.keys(n).forEach((c) => {
      const u = n[c];
      u !== void 0 && s.setAttribute(c, u);
    }),
      o.muted === !0 && (s.muted = !0),
      BL(s, t, o.crossorigin));
    const r = document.createElement("source");
    let i;
    if (o.mime) i = o.mime;
    else if (t.startsWith("data:")) i = t.slice(5, t.indexOf(";"));
    else if (!t.startsWith("blob:")) {
      const c = t
        .split("?")[0]
        .slice(t.lastIndexOf(".") + 1)
        .toLowerCase();
      i = lu.MIME_TYPES[c] || `video/${c}`;
    }
    return (
      (r.src = t),
      i && (r.type = i),
      new Promise((c, u) => {
        (o.preload && !o.autoPlay && s.load(),
          s.addEventListener("canplay", m),
          s.addEventListener("error", h),
          r.addEventListener("error", h),
          s.appendChild(r));
        async function m() {
          const f = new lu({ ...o, resource: s });
          (p(), e.data.preload && (await jL(s)), c(Dy(f, a, t)));
        }
        function h(f) {
          (p(), u(f));
        }
        function p() {
          (s.removeEventListener("canplay", m),
            s.removeEventListener("error", h),
            r.removeEventListener("error", h));
        }
      })
    );
  },
  unload(t) {
    t.destroy(!0);
  },
};
const AA = {
  extension: { type: ExtensionType.ResolveParser, name: "resolveTexture" },
  test: CA.test,
  parse: (t) => {
    var e;
    return {
      resolution: parseFloat(((e = Kd.RETINA_PREFIX.exec(t)) == null ? void 0 : e[1]) ?? "1"),
      format: t.split(".").pop(),
      src: t,
    };
  },
};
const GL = {
  extension: { type: ExtensionType.ResolveParser, priority: -2, name: "resolveJson" },
  test: (t) => Kd.RETINA_PREFIX.test(t) && t.endsWith(".json"),
  parse: AA.parse,
};
class OL {
  constructor() {
    ((this._detections = []),
      (this._initialized = !1),
      (this.resolver = new Kd()),
      (this.loader = new uR()),
      (this.cache = No),
      (this._backgroundLoader = new tR(this.loader)),
      (this._backgroundLoader.active = !0),
      this.reset());
  }
  async init(e = {}) {
    var n, r;
    if (this._initialized) {
      qt("[Assets]AssetManager already initialized, did you load before calling this Assets.init()?");
      return;
    }
    if (
      ((this._initialized = !0),
      e.defaultSearchParams && this.resolver.setDefaultSearchParams(e.defaultSearchParams),
      e.basePath && (this.resolver.basePath = e.basePath),
      e.bundleIdentifier && this.resolver.setBundleIdentifier(e.bundleIdentifier),
      e.manifest)
    ) {
      let i = e.manifest;
      (typeof i == "string" && (i = await this.load(i)), this.resolver.addManifest(i));
    }
    const a = ((n = e.texturePreference) == null ? void 0 : n.resolution) ?? 1,
      o = typeof a == "number" ? [a] : a,
      s = await this._detectFormats({
        preferredFormats: (r = e.texturePreference) == null ? void 0 : r.format,
        skipDetections: e.skipDetections,
        detections: this._detections,
      });
    (this.resolver.prefer({ params: { format: s, resolution: o } }),
      e.preferences && this.setPreferences(e.preferences),
      e.loadOptions && (this.loader.loadOptions = { ...this.loader.loadOptions, ...e.loadOptions }));
  }
  add(e) {
    this.resolver.add(e);
  }
  async load(e, a) {
    this._initialized || (await this.init());
    const o = Bp(e),
      s = In(e).map((i) => {
        if (typeof i != "string") {
          const l = this.resolver.getAlias(i);
          return (l.some((d) => !this.resolver.hasKey(d)) && this.add(i), Array.isArray(l) ? l[0] : l);
        }
        return (this.resolver.hasKey(i) || this.add({ alias: i, src: i }), i);
      }),
      n = this.resolver.resolve(s),
      r = await this._mapLoadToResolve(n, a);
    return o ? r[s[0]] : r;
  }
  addBundle(e, a) {
    this.resolver.addBundle(e, a);
  }
  async loadBundle(e, a) {
    this._initialized || (await this.init());
    let o = !1;
    typeof e == "string" && ((o = !0), (e = [e]));
    const s = this.resolver.resolveBundle(e),
      n = {},
      r = Object.keys(s);
    let i = 0;
    const l = [],
      d = () => {
        a == null || a(l.reduce((u, m) => u + m, 0) / i);
      },
      c = r.map((u, m) => {
        const h = s[u],
          p = Object.values(h),
          v = [...new Set(p.flat())].reduce((g, b) => g + (b.progressSize || 1), 0);
        return (
          l.push(0),
          (i += v),
          this._mapLoadToResolve(h, (g) => {
            ((l[m] = g * v), d());
          }).then((g) => {
            n[u] = g;
          })
        );
      });
    return (await Promise.all(c), o ? n[e[0]] : n);
  }
  async backgroundLoad(e) {
    (this._initialized || (await this.init()), typeof e == "string" && (e = [e]));
    const a = this.resolver.resolve(e);
    this._backgroundLoader.add(Object.values(a));
  }
  async backgroundLoadBundle(e) {
    (this._initialized || (await this.init()), typeof e == "string" && (e = [e]));
    const a = this.resolver.resolveBundle(e);
    Object.values(a).forEach((o) => {
      this._backgroundLoader.add(Object.values(o));
    });
  }
  reset() {
    (this.resolver.reset(), this.loader.reset(), this.cache.reset(), (this._initialized = !1));
  }
  get(e) {
    if (typeof e == "string") return No.get(e);
    const a = {};
    for (let o = 0; o < e.length; o++) a[o] = No.get(e[o]);
    return a;
  }
  async _mapLoadToResolve(e, a) {
    const o = [...new Set(Object.values(e))];
    this._backgroundLoader.active = !1;
    const s = await this.loader.load(o, a);
    this._backgroundLoader.active = !0;
    const n = {};
    return (
      o.forEach((r) => {
        const i = s[r.src],
          l = [r.src];
        (r.alias && l.push(...r.alias),
          l.forEach((d) => {
            n[d] = i;
          }),
          No.set(l, i));
      }),
      n
    );
  }
  async unload(e) {
    this._initialized || (await this.init());
    const a = In(e).map((s) => (typeof s != "string" ? s.src : s)),
      o = this.resolver.resolve(a);
    await this._unloadFromResolved(o);
  }
  async unloadBundle(e) {
    (this._initialized || (await this.init()), (e = In(e)));
    const a = this.resolver.resolveBundle(e),
      o = Object.keys(a).map((s) => this._unloadFromResolved(a[s]));
    await Promise.all(o);
  }
  async _unloadFromResolved(e) {
    const a = Object.values(e);
    (a.forEach((o) => {
      No.remove(o.src);
    }),
      await this.loader.unload(a));
  }
  async _detectFormats(e) {
    let a = [];
    e.preferredFormats && (a = Array.isArray(e.preferredFormats) ? e.preferredFormats : [e.preferredFormats]);
    for (const o of e.detections)
      e.skipDetections || (await o.test())
        ? (a = await o.add(a))
        : e.skipDetections || (a = await o.remove(a));
    return ((a = a.filter((o, s) => a.indexOf(o) === s)), a);
  }
  get detections() {
    return this._detections;
  }
  setPreferences(e) {
    this.loader.parsers.forEach((a) => {
      a.config &&
        Object.keys(a.config)
          .filter((o) => o in e)
          .forEach((o) => {
            a.config[o] = e[o];
          });
    });
  }
}
const Qs = new OL();
extensions
  .handleByList(ExtensionType.LoadParser, Qs.loader.parsers)
  .handleByList(ExtensionType.ResolveParser, Qs.resolver.parsers)
  .handleByList(ExtensionType.CacheParser, Qs.cache.parsers)
  .handleByList(ExtensionType.DetectionParser, Qs.detections);
extensions.add(oR, nR, sR, cR, iR, lR, dR, pR, vR, CR, EL, CA, NL, aR, eR, AA, GL);
const hx = {
  loader: ExtensionType.LoadParser,
  resolver: ExtensionType.ResolveParser,
  cache: ExtensionType.CacheParser,
  detection: ExtensionType.DetectionParser,
};
extensions.handle(
  ExtensionType.Asset,
  (t) => {
    const e = t.ref;
    Object.entries(hx)
      .filter(([a]) => !!e[a])
      .forEach(([a, o]) => extensions.add(Object.assign(e[a], { extension: e[a].extension ?? o })));
  },
  (t) => {
    const e = t.ref;
    Object.keys(hx)
      .filter((a) => !!e[a])
      .forEach((a) => extensions.remove(e[a]));
  },
);

export { Qs as Qs_2 };
