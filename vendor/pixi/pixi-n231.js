import { ExtensionType, extensions } from "./ObservablePoint.js";
import { Rectangle } from "./Point.js";
import { Ds_2 as Ds, PixiTexture } from "./EMPTY.js";
import { qt_2 as qt } from "./pixi-n110.js";
import { Bp_2 as Bp, In, Si_2 as Si, Zs, iz } from "./pixi-n196.js";

class Kd {
  constructor() {
    ((this._defaultBundleIdentifierOptions = {
      connector: "-",
      createBundleAssetId: (e, a) => `${e}${this._bundleIdConnector}${a}`,
      extractAssetIdFromBundle: (e, a) => a.replace(`${e}${this._bundleIdConnector}`, ""),
    }),
      (this._bundleIdConnector = this._defaultBundleIdentifierOptions.connector),
      (this._createBundleAssetId = this._defaultBundleIdentifierOptions.createBundleAssetId),
      (this._extractAssetIdFromBundle = this._defaultBundleIdentifierOptions.extractAssetIdFromBundle),
      (this._assetMap = {}),
      (this._preferredOrder = []),
      (this._parsers = []),
      (this._resolverHash = {}),
      (this._bundles = {}));
  }
  setBundleIdentifier(e) {
    if (
      ((this._bundleIdConnector = e.connector ?? this._bundleIdConnector),
      (this._createBundleAssetId = e.createBundleAssetId ?? this._createBundleAssetId),
      (this._extractAssetIdFromBundle = e.extractAssetIdFromBundle ?? this._extractAssetIdFromBundle),
      this._extractAssetIdFromBundle("foo", this._createBundleAssetId("foo", "bar")) !== "bar")
    )
      throw new Error("[Resolver] GenerateBundleAssetId are not working correctly");
  }
  prefer(...e) {
    (e.forEach((a) => {
      (this._preferredOrder.push(a), a.priority || (a.priority = Object.keys(a.params)));
    }),
      (this._resolverHash = {}));
  }
  set basePath(e) {
    this._basePath = e;
  }
  get basePath() {
    return this._basePath;
  }
  set rootPath(e) {
    this._rootPath = e;
  }
  get rootPath() {
    return this._rootPath;
  }
  get parsers() {
    return this._parsers;
  }
  reset() {
    (this.setBundleIdentifier(this._defaultBundleIdentifierOptions),
      (this._assetMap = {}),
      (this._preferredOrder = []),
      (this._resolverHash = {}),
      (this._rootPath = null),
      (this._basePath = null),
      (this._manifest = null),
      (this._bundles = {}),
      (this._defaultSearchParams = null));
  }
  setDefaultSearchParams(e) {
    if (typeof e == "string") this._defaultSearchParams = e;
    else {
      const a = e;
      this._defaultSearchParams = Object.keys(a)
        .map((o) => `${encodeURIComponent(o)}=${encodeURIComponent(a[o])}`)
        .join("&");
    }
  }
  getAlias(e) {
    const { alias: a, src: o } = e;
    return In(
      a || o,
      (n) =>
        typeof n == "string"
          ? n
          : Array.isArray(n)
            ? n.map((r) => (r == null ? void 0 : r.src) ?? r)
            : n != null && n.src
              ? n.src
              : n,
      !0,
    );
  }
  removeAlias(e, a) {
    this._assetMap[e] &&
      ((a && a !== this._resolverHash[e]) || (delete this._resolverHash[e], delete this._assetMap[e]));
  }
  addManifest(e) {
    (this._manifest && qt("[Resolver] Manifest already exists, this will be overwritten"),
      (this._manifest = e),
      e.bundles.forEach((a) => {
        this.addBundle(a.name, a.assets);
      }));
  }
  addBundle(e, a) {
    const o = [];
    let s = a;
    (Array.isArray(a) ||
      (s = Object.entries(a).map(([n, r]) =>
        typeof r == "string" || Array.isArray(r) ? { alias: n, src: r } : { alias: n, ...r },
      )),
      s.forEach((n) => {
        const r = n.src,
          i = n.alias;
        let l;
        if (typeof i == "string") {
          const d = this._createBundleAssetId(e, i);
          (o.push(d), (l = [i, d]));
        } else {
          const d = i.map((c) => this._createBundleAssetId(e, c));
          (o.push(...d), (l = [...i, ...d]));
        }
        this.add({ ...n, alias: l, src: r });
      }),
      (this._bundles[e] = o));
  }
  add(e) {
    const a = [];
    Array.isArray(e) ? a.push(...e) : a.push(e);
    let o;
    ((o = (n) => {
      this.hasKey(n) && qt(`[Resolver] already has key: ${n} overwriting`);
    }),
      In(a).forEach((n) => {
        const { src: r } = n;
        let { data: i, format: l, loadParser: d, parser: c } = n;
        const u = In(r).map((f) => (typeof f == "string" ? iz(f) : Array.isArray(f) ? f : [f])),
          m = this.getAlias(n);
        Array.isArray(m) ? m.forEach(o) : o(m);
        const h = [],
          p = (f) => {
            const v = this._parsers.find((g) => g.test(f));
            return { src: f, ...(v == null ? void 0 : v.parse(f)) };
          };
        (u.forEach((f) => {
          f.forEach((v) => {
            let g = {};
            if (
              (typeof v != "object"
                ? (g = p(v))
                : ((i = v.data ?? i),
                  (l = v.format ?? l),
                  (v.loadParser || v.parser) && ((d = v.loadParser ?? d), (c = v.parser ?? c)),
                  (g = { ...p(v.src), ...v })),
              !m)
            )
              throw new Error(`[Resolver] alias is undefined for this asset: ${g.src}`);
            ((g = this._buildResolvedAsset(g, {
              aliases: m,
              data: i,
              format: l,
              loadParser: d,
              parser: c,
              progressSize: n.progressSize,
            })),
              h.push(g));
          });
        }),
          m.forEach((f) => {
            this._assetMap[f] = h;
          }));
      }));
  }
  resolveBundle(e) {
    const a = Bp(e);
    e = In(e);
    const o = {};
    return (
      e.forEach((s) => {
        const n = this._bundles[s];
        if (n) {
          const r = this.resolve(n),
            i = {};
          for (const l in r) {
            const d = r[l];
            i[this._extractAssetIdFromBundle(s, l)] = d;
          }
          o[s] = i;
        }
      }),
      a ? o[e[0]] : o
    );
  }
  resolveUrl(e) {
    const a = this.resolve(e);
    if (typeof e != "string") {
      const o = {};
      for (const s in a) o[s] = a[s].src;
      return o;
    }
    return a.src;
  }
  resolve(e) {
    const a = Bp(e);
    e = In(e);
    const o = {};
    return (
      e.forEach((s) => {
        if (!this._resolverHash[s])
          if (this._assetMap[s]) {
            let n = this._assetMap[s];
            const r = this._getPreferredOrder(n);
            (r == null ||
              r.priority.forEach((i) => {
                r.params[i].forEach((l) => {
                  const d = n.filter((c) => (c[i] ? c[i] === l : !1));
                  d.length && (n = d);
                });
              }),
              (this._resolverHash[s] = n[0]));
          } else this._resolverHash[s] = this._buildResolvedAsset({ alias: [s], src: s }, {});
        o[s] = this._resolverHash[s];
      }),
      a ? o[e[0]] : o
    );
  }
  hasKey(e) {
    return !!this._assetMap[e];
  }
  hasBundle(e) {
    return !!this._bundles[e];
  }
  _getPreferredOrder(e) {
    for (let a = 0; a < e.length; a++) {
      const o = e[a],
        s = this._preferredOrder.find((n) => n.params.format.includes(o.format));
      if (s) return s;
    }
    return this._preferredOrder[0];
  }
  _appendDefaultSearchParams(e) {
    if (!this._defaultSearchParams) return e;
    const a = /\?/.test(e) ? "&" : "?";
    return `${e}${a}${this._defaultSearchParams}`;
  }
  _buildResolvedAsset(e, a) {
    const { aliases: o, data: s, loadParser: n, parser: r, format: i, progressSize: l } = a;
    return (
      (this._basePath || this._rootPath) && (e.src = Zs.toAbsolute(e.src, this._basePath, this._rootPath)),
      (e.alias = o ?? e.alias ?? [e.src]),
      (e.src = this._appendDefaultSearchParams(e.src)),
      (e.data = { ...(s || {}), ...e.data }),
      (e.loadParser = n ?? e.loadParser),
      (e.parser = r ?? e.parser),
      (e.format = i ?? e.format ?? lz(e.src)),
      l !== void 0 && (e.progressSize = l),
      e
    );
  }
}
Kd.RETINA_PREFIX = /@([0-9\.]+)x/;
function lz(t) {
  return t.split(".").pop().split("?").shift().split("#").shift();
}
const Ev = (t, e) => {
  const a = e.split("?")[1];
  return (a && (t += `?${a}`), t);
};
const G2 = class Zc {
  constructor(e, a) {
    this.linkedSheets = [];
    let o = e;
    (e == null ? void 0 : e.source) instanceof Ds && (o = { texture: e, data: a });
    const { texture: s, data: n, cachePrefix: r = "" } = o;
    ((this.cachePrefix = r),
      (this._texture = s instanceof PixiTexture ? s : null),
      (this.textureSource = s.source),
      (this.textures = {}),
      (this.animations = {}),
      (this.data = n));
    const i = parseFloat(n.meta.scale);
    (i
      ? ((this.resolution = i), (s.source.resolution = this.resolution))
      : (this.resolution = s.source._resolution),
      (this._frames = this.data.frames),
      (this._frameKeys = Object.keys(this._frames)),
      (this._batchIndex = 0),
      (this._callback = null));
  }
  parse() {
    return new Promise((e) => {
      ((this._callback = e),
        (this._batchIndex = 0),
        this._frameKeys.length <= Zc.BATCH_SIZE
          ? (this._processFrames(0), this._processAnimations(), this._parseComplete())
          : this._nextBatch());
    });
  }
  parseSync() {
    return (this._processFrames(0, !0), this._processAnimations(), this.textures);
  }
  _processFrames(e, a = !1) {
    let o = e;
    const s = a ? 1 / 0 : Zc.BATCH_SIZE;
    for (; o - e < s && o < this._frameKeys.length; ) {
      const n = this._frameKeys[o],
        r = this._frames[n],
        i = r.frame;
      if (i) {
        let l = null,
          d = null;
        const c = r.trimmed !== !1 && r.sourceSize ? r.sourceSize : r.frame,
          u = new Rectangle(0, 0, Math.floor(c.w) / this.resolution, Math.floor(c.h) / this.resolution);
        (r.rotated
          ? (l = new Rectangle(
              Math.floor(i.x) / this.resolution,
              Math.floor(i.y) / this.resolution,
              Math.floor(i.h) / this.resolution,
              Math.floor(i.w) / this.resolution,
            ))
          : (l = new Rectangle(
              Math.floor(i.x) / this.resolution,
              Math.floor(i.y) / this.resolution,
              Math.floor(i.w) / this.resolution,
              Math.floor(i.h) / this.resolution,
            )),
          r.trimmed !== !1 &&
            r.spriteSourceSize &&
            (d = new Rectangle(
              Math.floor(r.spriteSourceSize.x) / this.resolution,
              Math.floor(r.spriteSourceSize.y) / this.resolution,
              Math.floor(i.w) / this.resolution,
              Math.floor(i.h) / this.resolution,
            )),
          (this.textures[n] = new PixiTexture({
            source: this.textureSource,
            frame: l,
            orig: u,
            trim: d,
            rotate: r.rotated ? 2 : 0,
            defaultAnchor: r.anchor,
            defaultBorders: r.borders,
            label: n.toString(),
          })));
      }
      o++;
    }
  }
  _processAnimations() {
    const e = this.data.animations || {};
    for (const a in e) {
      this.animations[a] = [];
      for (let o = 0; o < e[a].length; o++) {
        const s = e[a][o];
        this.animations[a].push(this.textures[s]);
      }
    }
  }
  _parseComplete() {
    const e = this._callback;
    ((this._callback = null), (this._batchIndex = 0), e.call(this, this.textures));
  }
  _nextBatch() {
    (this._processFrames(this._batchIndex * Zc.BATCH_SIZE),
      this._batchIndex++,
      setTimeout(() => {
        this._batchIndex * Zc.BATCH_SIZE < this._frameKeys.length
          ? this._nextBatch()
          : (this._processAnimations(), this._parseComplete());
      }, 0));
  }
  destroy(e = !1) {
    var a;
    for (const o in this.textures) this.textures[o].destroy();
    ((this._frames = null),
      (this._frameKeys = null),
      (this.data = null),
      (this.textures = null),
      e && ((a = this._texture) == null || a.destroy(), this.textureSource.destroy()),
      (this._texture = null),
      (this.textureSource = null),
      (this.linkedSheets = []));
  }
};
G2.BATCH_SIZE = 1e3;
let S_ = G2;
const dz = [
  "jpg",
  "png",
  "jpeg",
  "avif",
  "webp",
  "basis",
  "etc2",
  "bc7",
  "bc6h",
  "bc5",
  "bc4",
  "bc3",
  "bc2",
  "bc1",
  "eac",
  "astc",
];
function O2(t, e, a) {
  const o = {};
  if (
    (t.forEach((s) => {
      o[s] = e;
    }),
    Object.keys(e.textures).forEach((s) => {
      o[`${e.cachePrefix}${s}`] = e.textures[s];
    }),
    !a)
  ) {
    const s = Zs.dirname(t[0]);
    e.linkedSheets.forEach((n, r) => {
      const i = O2([`${s}/${e.data.meta.related_multi_packs[r]}`], n, !0);
      Object.assign(o, i);
    });
  }
  return o;
}
const cz = {
  extension: ExtensionType.Asset,
  cache: { test: (t) => t instanceof S_, getCacheableAssets: (t, e) => O2(t, e, !1) },
  resolver: {
    extension: { type: ExtensionType.ResolveParser, name: "resolveSpritesheet" },
    test: (t) => {
      const a = t.split("?")[0].split("."),
        o = a.pop(),
        s = a.pop();
      return o === "json" && dz.includes(s);
    },
    parse: (t) => {
      var a;
      const e = t.split(".");
      return {
        resolution: parseFloat(((a = Kd.RETINA_PREFIX.exec(t)) == null ? void 0 : a[1]) ?? "1"),
        format: e[e.length - 2],
        src: t,
      };
    },
  },
  loader: {
    name: "spritesheetLoader",
    id: "spritesheet",
    extension: { type: ExtensionType.LoadParser, priority: Si.Normal, name: "spritesheetLoader" },
    async testParse(t, e) {
      return Zs.extname(e.src).toLowerCase() === ".json" && !!t.frames;
    },
    async parse(t, e, a) {
      var u, m;
      const {
        texture: o,
        imageFilename: s,
        textureOptions: n,
        cachePrefix: r,
      } = (e == null ? void 0 : e.data) ?? {};
      let i = Zs.dirname(e.src);
      i && i.lastIndexOf("/") !== i.length - 1 && (i += "/");
      let l;
      if (o instanceof PixiTexture) l = o;
      else {
        const h = Ev(i + (s ?? t.meta.image), e.src);
        l = (await a.load([{ src: h, data: n }]))[h];
      }
      const d = new S_({ texture: l.source, data: t, cachePrefix: r });
      await d.parse();
      const c = (u = t == null ? void 0 : t.meta) == null ? void 0 : u.related_multi_packs;
      if (Array.isArray(c)) {
        const h = [];
        for (const f of c) {
          if (typeof f != "string") continue;
          let v = i + f;
          ((m = e.data) != null && m.ignoreMultiPack) ||
            ((v = Ev(v, e.src)),
            h.push(a.load({ src: v, data: { textureOptions: n, ignoreMultiPack: !0 } })));
        }
        const p = await Promise.all(h);
        ((d.linkedSheets = p),
          p.forEach((f) => {
            f.linkedSheets = [d].concat(d.linkedSheets.filter((v) => v !== f));
          }));
      }
      return d;
    },
    async unload(t, e, a) {
      (await a.unload(t.textureSource._sourceOrigin), t.destroy(!1));
    },
  },
};
extensions.add(cz);

export { Ev as Ev_2, Kd };
