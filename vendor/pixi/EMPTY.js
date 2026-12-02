import { ExtensionType } from "./ObservablePoint.js";
import { Gr_2 as Gr } from "./pixi-n16.js";
import { Matrix, Rectangle, St } from "./Point.js";

const tg = { default: -1 };
function Qt(t = "default") {
  return (tg[t] === void 0 && (tg[t] = -1), ++tg[t]);
}
const o_ = new Set();
const ds = "8.0.0";
const r3 = "8.3.4";
const El = "8.21.0";
const i3 = "8.22.0";
const vd = { quiet: !1, noColor: !1 };
const ct = (t, e, a = 3) => {
  if (vd.quiet || o_.has(e)) return;
  let o = new Error().stack;
  const s = `${e}
Deprecated since v${t}`,
    n = typeof console.groupCollapsed == "function" && !vd.noColor;
  (typeof o > "u"
    ? console.warn("PixiJS Deprecation Warning: ", s)
    : ((o = o
        .split(
          `
`,
        )
        .splice(a).join(`
`)),
      n
        ? (console.groupCollapsed(
            "%cPixiJS Deprecation Warning: %c%s",
            "color:#614108;background:#fffbe6",
            "font-weight:normal;color:#614108;background:#fffbe6",
            s,
          ),
          console.warn(o),
          console.groupEnd())
        : (console.warn("PixiJS Deprecation Warning: ", s), console.warn(o))),
    o_.add(e));
};
Object.defineProperties(ct, {
  quiet: {
    get: () => vd.quiet,
    set: (t) => {
      vd.quiet = t;
    },
    enumerable: !0,
    configurable: !1,
  },
  noColor: {
    get: () => vd.noColor,
    set: (t) => {
      vd.noColor = t;
    },
    enumerable: !0,
    configurable: !1,
  },
});
const h2 = () => {};
function l3(t) {
  return t.endsWith("int");
}
function s_(t) {
  return (
    (t += t === 0 ? 1 : 0),
    --t,
    (t |= t >>> 1),
    (t |= t >>> 2),
    (t |= t >>> 4),
    (t |= t >>> 8),
    (t |= t >>> 16),
    t + 1
  );
}
function Fp(t) {
  return !(t & (t - 1)) && !!t;
}
function p2(t) {
  const e = {};
  for (const a in t) t[a] !== void 0 && (e[a] = t[a]);
  return e;
}
const n_ = Object.create(null);
function d3(t) {
  const e = n_[t];
  return (e === void 0 && (n_[t] = Qt("resource")), e);
}
const f2 = class g2 extends Gr {
  constructor(e = {}) {
    (super(),
      (this._resourceType = "textureSampler"),
      (this._maxAnisotropy = 1),
      (this.destroyed = !1),
      (e = { ...g2.defaultOptions, ...e }),
      (this.addressMode = e.addressMode),
      (this.addressModeU = e.addressModeU ?? this.addressModeU),
      (this.addressModeV = e.addressModeV ?? this.addressModeV),
      (this.addressModeW = e.addressModeW ?? this.addressModeW),
      (this.scaleMode = e.scaleMode),
      (this.magFilter = e.magFilter ?? this.magFilter),
      (this.minFilter = e.minFilter ?? this.minFilter),
      (this.mipmapFilter = e.mipmapFilter ?? this.mipmapFilter),
      (this.lodMinClamp = e.lodMinClamp),
      (this.lodMaxClamp = e.lodMaxClamp),
      (this.compare = e.compare),
      (this.maxAnisotropy = e.maxAnisotropy ?? 1));
  }
  set addressMode(e) {
    ((this.addressModeU = e), (this.addressModeV = e), (this.addressModeW = e));
  }
  get addressMode() {
    return this.addressModeU;
  }
  set wrapMode(e) {
    (ct(ds, "TextureStyle.wrapMode is now TextureStyle.addressMode"), (this.addressMode = e));
  }
  get wrapMode() {
    return this.addressMode;
  }
  set scaleMode(e) {
    ((this.magFilter = e), (this.minFilter = e), (this.mipmapFilter = e));
  }
  get scaleMode() {
    return this.magFilter;
  }
  set maxAnisotropy(e) {
    ((this._maxAnisotropy = Math.min(e, 16)), this._maxAnisotropy > 1 && (this.scaleMode = "linear"));
  }
  get maxAnisotropy() {
    return this._maxAnisotropy;
  }
  get _resourceId() {
    return this._sharedResourceId || this._generateResourceId();
  }
  update() {
    ((this._sharedResourceId = null), this.emit("change", this));
  }
  _generateResourceId() {
    const e = `${this.addressModeU}-${this.addressModeV}-${this.addressModeW}-${this.magFilter}-${this.minFilter}-${this.mipmapFilter}-${this.lodMinClamp}-${this.lodMaxClamp}-${this.compare}-${this._maxAnisotropy}`;
    return ((this._sharedResourceId = d3(e)), this._resourceId);
  }
  destroy() {
    ((this.destroyed = !0), this.emit("destroy", this), this.emit("change", this), this.removeAllListeners());
  }
};
f2.defaultOptions = { addressMode: "clamp-to-edge", scaleMode: "linear" };
let up = f2;
const v2 = class b2 extends Gr {
  constructor(e = {}) {
    (super(),
      (this.options = e),
      (this._gpuData = Object.create(null)),
      (this._gcLastUsed = -1),
      (this.uid = Qt("textureSource")),
      (this._resourceType = "textureSource"),
      (this._resourceId = Qt("resource")),
      (this.uploadMethodId = "unknown"),
      (this._resolution = 1),
      (this.pixelWidth = 1),
      (this.pixelHeight = 1),
      (this.width = 1),
      (this.height = 1),
      (this.sampleCount = 1),
      (this.mipLevelCount = 1),
      (this.autoGenerateMipmaps = !1),
      (this.format = "rgba8unorm"),
      (this.dimension = "2d"),
      (this.viewDimension = "2d"),
      (this.arrayLayerCount = 1),
      (this.depth = 1),
      (this._ownsStyle = !1),
      (this.antialias = !1),
      (this.transient = !1),
      (this.storage = !1),
      (this._batchTick = -1),
      (this._textureBindLocation = -1));
    const a = e;
    e = { ...b2.defaultOptions, ...e };
    const o = c3(e),
      s = o === "3d" || o === "1d" ? o : "2d";
    (u3(a, o, s),
      (this.label = e.label ?? ""),
      (this.resource = e.resource),
      (this.autoGarbageCollect = e.autoGarbageCollect),
      (this._resolution = e.resolution),
      e.width
        ? (this.pixelWidth = e.width * this._resolution)
        : (this.pixelWidth = this.resource ? (this.resourceWidth ?? 1) : 1),
      e.height
        ? (this.pixelHeight = e.height * this._resolution)
        : (this.pixelHeight = this.resource ? (this.resourceHeight ?? 1) : 1),
      (this.width = this.pixelWidth / this._resolution),
      (this.height = this.pixelHeight / this._resolution),
      (this.format = e.format),
      (this.dimension = s),
      (this.viewDimension = o),
      (this.arrayLayerCount = e.arrayLayerCount),
      (this.depth = s === "3d" ? (e.depth ?? 1) : 1),
      (this.mipLevelCount = e.mipLevelCount),
      (this.autoGenerateMipmaps = e.autoGenerateMipmaps),
      (this.sampleCount = e.sampleCount),
      (this.antialias = s === "3d" ? !1 : e.antialias),
      (this.transient = e.transient ?? !1),
      (this.storage = e.storage ?? !1),
      (this.alphaMode = e.alphaMode),
      (this.style = new up(p2(e))),
      (this._ownsStyle = !0),
      (this.destroyed = !1),
      this._refreshPOT());
  }
  get depthOrArrayLayers() {
    return this.dimension === "3d" ? this.depth : this.arrayLayerCount || 1;
  }
  get source() {
    return this;
  }
  get style() {
    return this._style;
  }
  set style(e) {
    var a, o;
    this.style !== e &&
      ((this._ownsStyle = !1),
      (a = this._style) == null || a.off("change", this._onStyleChange, this),
      (this._style = e),
      (o = this._style) == null || o.on("change", this._onStyleChange, this),
      this._onStyleChange());
  }
  set maxAnisotropy(e) {
    this._style.maxAnisotropy = e;
  }
  get maxAnisotropy() {
    return this._style.maxAnisotropy;
  }
  get addressMode() {
    return this._style.addressMode;
  }
  set addressMode(e) {
    this._style.addressMode = e;
  }
  get repeatMode() {
    return this._style.addressMode;
  }
  set repeatMode(e) {
    this._style.addressMode = e;
  }
  get magFilter() {
    return this._style.magFilter;
  }
  set magFilter(e) {
    this._style.magFilter = e;
  }
  get minFilter() {
    return this._style.minFilter;
  }
  set minFilter(e) {
    this._style.minFilter = e;
  }
  get mipmapFilter() {
    return this._style.mipmapFilter;
  }
  set mipmapFilter(e) {
    this._style.mipmapFilter = e;
  }
  get lodMinClamp() {
    return this._style.lodMinClamp;
  }
  set lodMinClamp(e) {
    this._style.lodMinClamp = e;
  }
  get lodMaxClamp() {
    return this._style.lodMaxClamp;
  }
  set lodMaxClamp(e) {
    this._style.lodMaxClamp = e;
  }
  _onStyleChange() {
    this.emit("styleChange", this);
  }
  update() {
    if (this.resource) {
      const e = this._resolution;
      if (this.resize(this.resourceWidth / e, this.resourceHeight / e)) return;
    }
    this.emit("update", this);
  }
  destroy() {
    ((this.destroyed = !0),
      this.unload(),
      this.emit("destroy", this),
      this._style && (this._ownsStyle && this._style.destroy(), (this._style = null)),
      (this.uploadMethodId = null),
      (this.resource = null),
      this.removeAllListeners());
  }
  unload() {
    var e, a;
    ((this._resourceId = Qt("resource")), this.emit("change", this), this.emit("unload", this));
    for (const o in this._gpuData)
      (a = (e = this._gpuData[o]) == null ? void 0 : e.destroy) == null || a.call(e);
    this._gpuData = Object.create(null);
  }
  get resourceWidth() {
    const { resource: e } = this;
    return e.naturalWidth || e.videoWidth || e.displayWidth || e.width;
  }
  get resourceHeight() {
    const { resource: e } = this;
    return e.naturalHeight || e.videoHeight || e.displayHeight || e.height;
  }
  get resolution() {
    return this._resolution;
  }
  set resolution(e) {
    this._resolution !== e &&
      ((this._resolution = e), (this.width = this.pixelWidth / e), (this.height = this.pixelHeight / e));
  }
  resize(e, a, o) {
    (o || (o = this._resolution), e || (e = this.width), a || (a = this.height));
    const s = Math.round(e * o),
      n = Math.round(a * o);
    return (
      (this.width = s / o),
      (this.height = n / o),
      (this._resolution = o),
      this.pixelWidth === s && this.pixelHeight === n
        ? !1
        : (this._refreshPOT(),
          (this.pixelWidth = s),
          (this.pixelHeight = n),
          this.emit("resize", this),
          (this._resourceId = Qt("resource")),
          this.emit("change", this),
          !0)
    );
  }
  updateMipmaps() {
    this.autoGenerateMipmaps && this.mipLevelCount > 1 && this.emit("updateMipmaps", this);
  }
  set wrapMode(e) {
    this._style.wrapMode = e;
  }
  get wrapMode() {
    return this._style.wrapMode;
  }
  set scaleMode(e) {
    this._style.scaleMode = e;
  }
  get scaleMode() {
    return this._style.scaleMode;
  }
  _refreshPOT() {
    this.isPowerOfTwo = Fp(this.pixelWidth) && Fp(this.pixelHeight);
  }
  static test(e) {
    throw new Error("Unimplemented");
  }
};
v2.defaultOptions = {
  resolution: 1,
  format: "bgra8unorm",
  alphaMode: "premultiply-alpha-on-upload",
  arrayLayerCount: 1,
  mipLevelCount: 1,
  autoGenerateMipmaps: !1,
  sampleCount: 1,
  antialias: !1,
  autoGarbageCollect: !1,
};
let Ds = v2;
function c3(t) {
  return t.viewDimension ? t.viewDimension : t.depth ? "3d" : t.arrayLayerCount > 1 ? "2d-array" : "2d";
}
function u3(t, e, a) {
  if (t.depth !== void 0 && typeof t.depth != "number")
    throw new Error(
      `[TextureSource] depth is a 3D texture's depth in texels, but got ${t.depth}. For a depth buffer, use the depth option of a RenderTarget or the renderer.`,
    );
  if (t.depth && t.arrayLayerCount > 1)
    throw new Error(
      "[TextureSource] depth and arrayLayerCount can't be combined: use depth for a 3D texture or arrayLayerCount for a 2D array.",
    );
  if (t.depth && e !== "3d")
    throw new Error(
      `[TextureSource] depth makes a 3D texture, but viewDimension is '${e}'. Use arrayLayerCount for layered textures.`,
    );
  if (e === "3d" && t.arrayLayerCount > 1)
    throw new Error("[TextureSource] a 3D texture takes depth, not arrayLayerCount.");
  if (t.dimensions && t.dimensions !== a)
    throw new Error(
      `[TextureSource] dimensions '${t.dimensions}' doesn't match viewDimension '${e}'. Leave dimensions out; it is derived from the view.`,
    );
  if (
    (t.dimensions &&
      ct(i3, "TextureSource dimensions is derived from viewDimension and depth; leave it out."),
    a === "3d" && t.antialias)
  )
    throw new Error(
      "[TextureSource] a 3D texture can't be antialiased: WebGPU has no multisampled 3D textures.",
    );
}
class xy extends Ds {
  constructor(e) {
    const a = e.depth ?? e.arrayLayerCount ?? 1,
      o = e.resource || new Float32Array(e.width * e.height * a * 4);
    let s = e.format;
    s ||
      (o instanceof Float32Array
        ? (s = "rgba32float")
        : o instanceof Int32Array || o instanceof Uint32Array
          ? (s = "rgba32uint")
          : o instanceof Int16Array || o instanceof Uint16Array
            ? (s = "rgba16uint")
            : (o instanceof Int8Array, (s = "bgra8unorm")));
    const n = l3(s) || a > 1;
    (super({ ...(n && { alphaMode: "no-premultiply-alpha" }), ...e, resource: o, format: s }),
      (this.uploadMethodId = "buffer"),
      (this._updateStart = 0),
      (this._updateEnd = 1 / 0));
  }
  update(e = 0, a = 1 / 0) {
    if ((e > 0 || a < 1 / 0) && this.depthOrArrayLayers > 1)
      throw new Error(
        "[BufferImageSource] a 3D texture or 2D array uploads whole: call update() with no range.",
      );
    ((this._updateStart = e),
      (this._updateEnd = a),
      super.update(),
      (this._updateStart = 0),
      (this._updateEnd = 1 / 0));
  }
  static test(e) {
    return (
      e instanceof Int8Array ||
      e instanceof Uint8Array ||
      e instanceof Uint8ClampedArray ||
      e instanceof Int16Array ||
      e instanceof Uint16Array ||
      e instanceof Int32Array ||
      e instanceof Uint32Array ||
      e instanceof Float32Array
    );
  }
}
xy.extension = ExtensionType.TextureSource;
const r_ = new Matrix();
class m3 {
  constructor(e, a) {
    ((this.mapCoord = new Matrix()),
      (this.uClampFrame = new Float32Array(4)),
      (this.uClampOffset = new Float32Array(2)),
      (this._updateID = 0),
      (this.clampOffset = 0),
      typeof a > "u" ? (this.clampMargin = e.width < 10 ? 0 : 0.5) : (this.clampMargin = a),
      (this.isSimple = !1),
      (this.texture = e));
  }
  get texture() {
    return this._texture;
  }
  set texture(e) {
    var a;
    (this._texture !== e &&
      ((a = this._texture) == null || a.removeListener("update", this.update, this),
      (this._texture = e),
      this._texture.addListener("update", this.update, this)),
      this.update());
  }
  destroy() {
    var e;
    ((e = this._texture) == null || e.removeListener("update", this.update, this), (this._texture = null));
  }
  multiplyUvs(e, a) {
    a === void 0 && (a = e);
    const o = this.mapCoord;
    for (let s = 0; s < e.length; s += 2) {
      const n = e[s],
        r = e[s + 1];
      ((a[s] = n * o.a + r * o.c + o.tx), (a[s + 1] = n * o.b + r * o.d + o.ty));
    }
    return a;
  }
  update() {
    const e = this._texture;
    this._updateID++;
    const a = e.uvs;
    this.mapCoord.set(a.x1 - a.x0, a.y1 - a.y0, a.x3 - a.x0, a.y3 - a.y0, a.x0, a.y0);
    const o = e.orig,
      s = e.trim;
    s &&
      (r_.set(o.width / s.width, 0, 0, o.height / s.height, -s.x / s.width, -s.y / s.height),
      this.mapCoord.append(r_));
    const n = e.source,
      r = this.uClampFrame,
      i = this.clampMargin / n._resolution,
      l = this.clampOffset / n._resolution;
    return (
      (r[0] = (e.frame.x + i + l) / n.width),
      (r[1] = (e.frame.y + i + l) / n.height),
      (r[2] = (e.frame.x + e.frame.width - i + l) / n.width),
      (r[3] = (e.frame.y + e.frame.height - i + l) / n.height),
      (this.uClampOffset[0] = this.clampOffset / n.pixelWidth),
      (this.uClampOffset[1] = this.clampOffset / n.pixelHeight),
      (this.isSimple = e.frame.width === n.width && e.frame.height === n.height && e.rotate === 0),
      !0
    );
  }
}
let PixiTexture = class extends Gr {
  constructor({
    source: e,
    label: a,
    frame: o,
    orig: s,
    trim: n,
    defaultAnchor: r,
    defaultBorders: i,
    rotate: l,
    dynamic: d,
  } = {}) {
    if (
      (super(),
      (this.uid = Qt("texture")),
      (this.uvs = { x0: 0, y0: 0, x1: 0, y1: 0, x2: 0, y2: 0, x3: 0, y3: 0 }),
      (this.frame = new Rectangle()),
      (this.noFrame = !1),
      (this.dynamic = !1),
      (this.isTexture = !0),
      (this.label = a),
      (this.source = (e == null ? void 0 : e.source) ?? new Ds()),
      (this.noFrame = !o),
      o)
    )
      this.frame.copyFrom(o);
    else {
      const { width: c, height: u } = this._source;
      ((this.frame.width = c), (this.frame.height = u));
    }
    ((this.orig = s || this.frame),
      (this.trim = n),
      (this.rotate = l ?? 0),
      (this.defaultAnchor = r),
      (this.defaultBorders = i),
      (this.destroyed = !1),
      (this.dynamic = d || !1),
      this.updateUvs());
  }
  set source(e) {
    (this._source && this._source.off("resize", this.update, this),
      (this._source = e),
      e.on("resize", this.update, this),
      this.emit("update", this));
  }
  get source() {
    return this._source;
  }
  get textureMatrix() {
    return (this._textureMatrix || (this._textureMatrix = new m3(this)), this._textureMatrix);
  }
  get width() {
    return this.orig.width;
  }
  get height() {
    return this.orig.height;
  }
  updateUvs() {
    const { uvs: e, frame: a } = this,
      { width: o, height: s } = this._source,
      n = a.x / o,
      r = a.y / s,
      i = a.width / o,
      l = a.height / s;
    let d = this.rotate;
    if (d) {
      const c = i / 2,
        u = l / 2,
        m = n + c,
        h = r + u;
      ((d = St.add(d, St.NW)),
        (e.x0 = m + c * St.uX(d)),
        (e.y0 = h + u * St.uY(d)),
        (d = St.add(d, 2)),
        (e.x1 = m + c * St.uX(d)),
        (e.y1 = h + u * St.uY(d)),
        (d = St.add(d, 2)),
        (e.x2 = m + c * St.uX(d)),
        (e.y2 = h + u * St.uY(d)),
        (d = St.add(d, 2)),
        (e.x3 = m + c * St.uX(d)),
        (e.y3 = h + u * St.uY(d)));
    } else
      ((e.x0 = n),
        (e.y0 = r),
        (e.x1 = n + i),
        (e.y1 = r),
        (e.x2 = n + i),
        (e.y2 = r + l),
        (e.x3 = n),
        (e.y3 = r + l));
  }
  destroy(e = !1) {
    (this._source &&
      (this._source.off("resize", this.update, this), e && (this._source.destroy(), (this._source = null))),
      (this._textureMatrix = null),
      (this.destroyed = !0),
      this.emit("destroy", this),
      this.removeAllListeners());
  }
  update() {
    (this.noFrame && ((this.frame.width = this._source.width), (this.frame.height = this._source.height)),
      this.updateUvs(),
      this.emit("update", this));
  }
  get baseTexture() {
    return (ct(ds, "Texture.baseTexture is now Texture.source"), this._source);
  }
};
PixiTexture.EMPTY = new PixiTexture({ label: "EMPTY", source: new Ds({ label: "EMPTY" }) });
PixiTexture.EMPTY.destroy = h2;
PixiTexture.WHITE = new PixiTexture({
  source: new xy({
    resource: new Uint8Array([255, 255, 255, 255]),
    width: 1,
    height: 1,
    alphaMode: "premultiply-alpha-on-upload",
    label: "WHITE",
  }),
  label: "WHITE",
});
PixiTexture.WHITE.destroy = h2;
function h3(t, e, a) {
  const { width: o, height: s } = a.orig,
    n = a.trim;
  if (n) {
    const r = n.width,
      i = n.height;
    ((t.minX = n.x - e._x * o), (t.maxX = t.minX + r), (t.minY = n.y - e._y * s), (t.maxY = t.minY + i));
  } else ((t.minX = -e._x * o), (t.maxX = t.minX + o), (t.minY = -e._y * s), (t.maxY = t.minY + s));
}

export {
  Ds as Ds_2,
  El,
  Fp as Fp_2,
  PixiTexture,
  Qt as Qt_2,
  ct,
  ds,
  h3,
  l3,
  m3,
  p2 as p2_2,
  r3,
  s_,
  up,
  xy as xy_2,
};
