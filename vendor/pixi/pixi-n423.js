import { Gr_2 as Gr } from "./pixi-n16.js";
import { Qt_2 as Qt, ct } from "./EMPTY.js";
import { Bounds } from "./Bounds.js";

var qs = ((t) => (
  (t[(t.MAP_READ = 1)] = "MAP_READ"),
  (t[(t.MAP_WRITE = 2)] = "MAP_WRITE"),
  (t[(t.COPY_SRC = 4)] = "COPY_SRC"),
  (t[(t.COPY_DST = 8)] = "COPY_DST"),
  (t[(t.INDEX = 16)] = "INDEX"),
  (t[(t.VERTEX = 32)] = "VERTEX"),
  (t[(t.UNIFORM = 64)] = "UNIFORM"),
  (t[(t.STORAGE = 128)] = "STORAGE"),
  (t[(t.INDIRECT = 256)] = "INDIRECT"),
  (t[(t.QUERY_RESOLVE = 512)] = "QUERY_RESOLVE"),
  (t[(t.STATIC = 1024)] = "STATIC"),
  t
))(qs || {});
class Pu extends Gr {
  constructor(e) {
    let { data: a, size: o } = e;
    const { usage: s, label: n, shrinkToFit: r } = e;
    (super(),
      (this._gpuData = Object.create(null)),
      (this._gcLastUsed = -1),
      (this.autoGarbageCollect = !0),
      (this.uid = Qt("buffer")),
      (this._resourceType = "buffer"),
      (this._resourceId = Qt("resource")),
      (this._updateID = 1),
      (this._updateOffset = 0),
      (this._dataInt32 = null),
      (this.shrinkToFit = !0),
      (this.destroyed = !1),
      a instanceof Array && (a = new Float32Array(a)),
      (this._data = a),
      o ?? (o = a == null ? void 0 : a.byteLength));
    const i = !!a;
    ((this.descriptor = { size: o, usage: s, mappedAtCreation: i, label: n }), (this.shrinkToFit = r ?? !0));
  }
  get data() {
    return this._data;
  }
  set data(e) {
    this.setDataWithSize(e, e.length, !0);
  }
  get dataInt32() {
    return (this._dataInt32 || (this._dataInt32 = new Int32Array(this.data.buffer)), this._dataInt32);
  }
  get static() {
    return !!(this.descriptor.usage & qs.STATIC);
  }
  set static(e) {
    e ? (this.descriptor.usage |= qs.STATIC) : (this.descriptor.usage &= ~qs.STATIC);
  }
  setDataWithSize(e, a, o) {
    if (
      (this._updateID++,
      (this._updateSize = a * e.BYTES_PER_ELEMENT),
      (this._updateOffset = 0),
      this._data === e)
    ) {
      o && this.emit("update", this);
      return;
    }
    const s = this._data;
    if (((this._data = e), (this._dataInt32 = null), !s || s.length !== e.length)) {
      !this.shrinkToFit && s && e.byteLength < s.byteLength
        ? o && this.emit("update", this)
        : ((this.descriptor.size = e.byteLength),
          (this._resourceId = Qt("resource")),
          this.emit("change", this));
      return;
    }
    o && this.emit("update", this);
  }
  update(e, a) {
    ((this._updateSize = e ?? this._updateSize),
      (this._updateOffset = a || 0),
      this._updateID++,
      this.emit("update", this));
  }
  unload() {
    var e;
    this.emit("unload", this);
    for (const a in this._gpuData) (e = this._gpuData[a]) == null || e.destroy();
    ((this._gpuData = Object.create(null)),
      this.destroyed || ((this._resourceId = Qt("resource")), this.emit("change", this)));
  }
  destroy() {
    ((this.destroyed = !0),
      this.unload(),
      this.emit("destroy", this),
      this.emit("change", this),
      (this._data = null),
      (this.descriptor = null),
      this.removeAllListeners());
  }
}
function cA(t, e) {
  if (!(t instanceof Pu)) {
    let a = e ? qs.INDEX : qs.VERTEX;
    (t instanceof Array &&
      (e
        ? ((t = new Uint32Array(t)), (a = qs.INDEX | qs.COPY_DST))
        : ((t = new Float32Array(t)), (a = qs.VERTEX | qs.COPY_DST))),
      (t = new Pu({ data: t, label: e ? "index-mesh-buffer" : "vertex-mesh-buffer", usage: a })));
  }
  return t;
}
function UR(t, e, a) {
  const o = t.getAttribute(e);
  if (!o) return ((a.minX = 0), (a.minY = 0), (a.maxX = 0), (a.maxY = 0), a);
  const s = o.buffer.data;
  let n = 1 / 0,
    r = 1 / 0,
    i = -1 / 0,
    l = -1 / 0;
  const d = s.BYTES_PER_ELEMENT,
    c = (o.offset || 0) / d,
    u = (o.stride || 8) / d;
  for (let m = c; m < s.length; m += u) {
    const h = s[m],
      p = s[m + 1];
    (h > i && (i = h), p > l && (l = p), h < n && (n = h), p < r && (r = p));
  }
  return ((a.minX = n), (a.minY = r), (a.maxX = i), (a.maxY = l), a);
}
function WR(t) {
  return (
    (t instanceof Pu || Array.isArray(t) || t.BYTES_PER_ELEMENT) && (t = { buffer: t }),
    (t.buffer = cA(t.buffer, !1)),
    t
  );
}
class KR extends Gr {
  constructor(e = {}) {
    (super(),
      (this._gpuData = Object.create(null)),
      (this.autoGarbageCollect = !0),
      (this._gcLastUsed = -1),
      (this.uid = Qt("geometry")),
      (this._layoutKey = 0),
      (this.instanceCount = 1),
      (this.indexCount = 0),
      (this._bounds = new Bounds()),
      (this._boundsDirty = !0),
      (this._vertexCount = 0),
      (this._vertexCountDirty = !0));
    const { attributes: a, indexBuffer: o, topology: s } = e;
    if (((this.buffers = []), (this.attributes = {}), a)) for (const n in a) this.addAttribute(n, a[n]);
    ((this.instanceCount = e.instanceCount ?? 1),
      (this.indexCount = e.indexCount ?? 0),
      o && this.addIndex(o),
      (this.topology = s || "triangle-list"));
  }
  onBufferUpdate() {
    ((this._boundsDirty = !0), (this._vertexCountDirty = !0), this.emit("update", this));
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  getIndex() {
    return this.indexBuffer;
  }
  getBuffer(e) {
    return this.getAttribute(e).buffer;
  }
  get vertexCount() {
    if (!this._vertexCountDirty) return this._vertexCount;
    this._vertexCountDirty = !1;
    const e = this.attributes;
    for (const a in e) {
      const o = e[a];
      if (o.instance) continue;
      const s = o.buffer;
      return ((this._vertexCount = s.data.length / (o.stride / 4 || o.size)), this._vertexCount);
    }
    return ((this._vertexCount = 0), 0);
  }
  getSize() {
    return (
      ct("8.20.0", "Geometry.getSize is deprecated, please use Geometry.vertexCount instead."),
      this.vertexCount
    );
  }
  addAttribute(e, a) {
    const o = WR(a);
    (this.buffers.indexOf(o.buffer) === -1 &&
      (this.buffers.push(o.buffer),
      o.buffer.on("update", this.onBufferUpdate, this),
      o.buffer.on("change", this.onBufferUpdate, this)),
      (this.attributes[e] = o),
      (this._vertexCountDirty = !0));
  }
  addIndex(e) {
    ((this.indexBuffer = cA(e, !0)), this.buffers.push(this.indexBuffer));
  }
  get bounds() {
    return this._boundsDirty ? ((this._boundsDirty = !1), UR(this, "aPosition", this._bounds)) : this._bounds;
  }
  unload() {
    var e;
    this.emit("unload", this);
    for (const a in this._gpuData) (e = this._gpuData[a]) == null || e.destroy();
    this._gpuData = Object.create(null);
  }
  destroy(e = !1) {
    this.emit("destroy", this);
    for (const a of this.buffers)
      (a.off("update", this.onBufferUpdate, this),
        a.off("change", this.onBufferUpdate, this),
        e && a.destroy());
    (this.unload(),
      this.removeAllListeners(),
      (this.attributes = null),
      (this.buffers = null),
      (this.indexBuffer = null),
      (this._bounds = null));
  }
}
const $R = new Float32Array(1);
const YR = new Uint32Array(1);
class XR extends KR {
  constructor() {
    const a = new Pu({
        data: $R,
        label: "attribute-batch-buffer",
        usage: qs.VERTEX | qs.COPY_DST,
        shrinkToFit: !1,
      }),
      o = new Pu({ data: YR, label: "index-batch-buffer", usage: qs.INDEX | qs.COPY_DST, shrinkToFit: !1 }),
      s = 24;
    super({
      attributes: {
        aPosition: { buffer: a, format: "float32x2", stride: s, offset: 0 },
        aUV: { buffer: a, format: "float32x2", stride: s, offset: 8 },
        aColor: { buffer: a, format: "unorm8x4", stride: s, offset: 16 },
        aTextureIdAndRound: { buffer: a, format: "uint16x2", stride: s, offset: 20 },
      },
      indexBuffer: o,
    });
  }
}

export { KR as KR_2, Pu, XR, qs as qs_2 };
