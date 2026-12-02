import { Qt_2 as Qt, ct } from "./EMPTY.js";
import { Sy } from "./pixi-n119.js";
import { V2_2 as V2 } from "./pixi-n242.js";

class L_ {
  constructor(e) {
    (typeof e == "number"
      ? (this.rawBinaryData = new ArrayBuffer(e))
      : e instanceof Uint8Array
        ? (this.rawBinaryData = e.buffer)
        : (this.rawBinaryData = e),
      (this.uint32View = new Uint32Array(this.rawBinaryData)),
      (this.float32View = new Float32Array(this.rawBinaryData)),
      (this.size = this.rawBinaryData.byteLength));
  }
  get int8View() {
    return (this._int8View || (this._int8View = new Int8Array(this.rawBinaryData)), this._int8View);
  }
  get uint8View() {
    return (this._uint8View || (this._uint8View = new Uint8Array(this.rawBinaryData)), this._uint8View);
  }
  get int16View() {
    return (this._int16View || (this._int16View = new Int16Array(this.rawBinaryData)), this._int16View);
  }
  get int32View() {
    return (this._int32View || (this._int32View = new Int32Array(this.rawBinaryData)), this._int32View);
  }
  get float64View() {
    return (
      this._float64Array || (this._float64Array = new Float64Array(this.rawBinaryData)),
      this._float64Array
    );
  }
  get bigUint64View() {
    return (
      this._bigUint64Array || (this._bigUint64Array = new BigUint64Array(this.rawBinaryData)),
      this._bigUint64Array
    );
  }
  view(e) {
    return this[`${e}View`];
  }
  destroy() {
    ((this.rawBinaryData = null),
      (this.uint32View = null),
      (this.float32View = null),
      (this.uint16View = null),
      (this._int8View = null),
      (this._uint8View = null),
      (this._int16View = null),
      (this._int32View = null),
      (this._float64Array = null),
      (this._bigUint64Array = null));
  }
  static sizeOf(e) {
    switch (e) {
      case "int8":
      case "uint8":
        return 1;
      case "int16":
      case "uint16":
        return 2;
      case "int32":
      case "uint32":
      case "float32":
        return 4;
      default:
        throw new Error(`${e} isn't a valid view type`);
    }
  }
}
function D_(t, e, a, o) {
  if ((a ?? (a = 0), o ?? (o = Math.min(t.byteLength - a, e.byteLength)), !(a & 7) && !(o & 7))) {
    const s = o / 8;
    new Float64Array(e, 0, s).set(new Float64Array(t, a, s));
  } else if (!(a & 3) && !(o & 3)) {
    const s = o / 4;
    new Float32Array(e, 0, s).set(new Float32Array(t, a, s));
  } else new Uint8Array(e).set(new Uint8Array(t, a, o));
}
const FR = { normal: "normal-npm", add: "add-npm", screen: "screen-npm" };
var BR = ((t) => (
  (t[(t.DISABLED = 0)] = "DISABLED"),
  (t[(t.RENDERING_MASK_ADD = 1)] = "RENDERING_MASK_ADD"),
  (t[(t.MASK_ACTIVE = 2)] = "MASK_ACTIVE"),
  (t[(t.INVERSE_MASK_ACTIVE = 3)] = "INVERSE_MASK_ACTIVE"),
  (t[(t.RENDERING_MASK_REMOVE = 4)] = "RENDERING_MASK_REMOVE"),
  (t[(t.NONE = 5)] = "NONE"),
  t
))(BR || {});
function F_(t, e) {
  return (e.alphaMode === "no-premultiply-alpha" && FR[t]) || t;
}
const jR = [
  "precision mediump float;",
  "void main(void){",
  "float test = 0.1;",
  "%forloop%",
  "gl_FragColor = vec4(0.0);",
  "}",
].join(`
`);
function IR(t) {
  let e = "";
  for (let a = 0; a < t; ++a)
    (a > 0 &&
      (e += `
else `),
      a < t - 1 && (e += `if(test == ${a}.0){}`));
  return e;
}
function HR(t, e) {
  if (t === 0) throw new Error("Invalid value of `0` passed to `checkMaxIfStatementsInShader`");
  const a = e.createShader(e.FRAGMENT_SHADER);
  try {
    for (;;) {
      const o = jR.replace(/%forloop%/gi, IR(t));
      if ((e.shaderSource(a, o), e.compileShader(a), !e.getShaderParameter(a, e.COMPILE_STATUS)))
        t = (t / 2) | 0;
      else break;
    }
  } finally {
    e.deleteShader(a);
  }
  return t;
}
let kl = null;
function NR() {
  var e;
  if (kl) return kl;
  const t = V2();
  return (
    (kl = t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)),
    (kl = HR(kl, t)),
    (e = t.getExtension("WEBGL_lose_context")) == null || e.loseContext(),
    kl
  );
}
class GR {
  constructor() {
    ((this.ids = Object.create(null)), (this.textures = []), (this.count = 0));
  }
  clear() {
    for (let e = 0; e < this.count; e++) {
      const a = this.textures[e];
      ((this.textures[e] = null), (this.ids[a.uid] = null));
    }
    this.count = 0;
  }
}
class OR {
  constructor() {
    ((this.renderPipeId = "batch"),
      (this.action = "startBatch"),
      (this.start = 0),
      (this.size = 0),
      (this.textures = new GR()),
      (this.blendMode = "normal"),
      (this.topology = "triangle-strip"),
      (this.canBundle = !0));
  }
  destroy() {
    ((this.textures = null),
      (this.gpuBindGroup = null),
      (this.bindGroup = null),
      (this.batcher = null),
      (this.elements = null));
  }
}
const cu = [];
let Np = 0;
Sy.register({
  clear: () => {
    if (cu.length > 0) for (const t of cu) t && t.destroy();
    ((cu.length = 0), (Np = 0));
  },
});
function B_() {
  return Np > 0 ? cu[--Np] : new OR();
}
function j_(t) {
  ((t.elements = null), (cu[Np++] = t));
}
let wc = 0;
const lA = class dA {
  constructor(e) {
    ((this.uid = Qt("batcher")),
      (this.dirty = !0),
      (this.batchIndex = 0),
      (this.batches = []),
      (this._elements = []),
      (e = { ...dA.defaultOptions, ...e }),
      e.maxTextures ||
        (ct("v8.8.0", "maxTextures is a required option for Batcher now, please pass it in the options"),
        (e.maxTextures = NR())));
    const { maxTextures: a, attributesInitialSize: o, indicesInitialSize: s } = e;
    ((this.attributeBuffer = new L_(o * 4)), (this.indexBuffer = new Uint16Array(s)), (this.maxTextures = a));
  }
  begin() {
    ((this.elementSize = 0), (this.elementStart = 0), (this.indexSize = 0), (this.attributeSize = 0));
    for (let e = 0; e < this.batchIndex; e++) j_(this.batches[e]);
    ((this.batchIndex = 0), (this._batchIndexStart = 0), (this._batchIndexSize = 0), (this.dirty = !0));
  }
  add(e) {
    ((this._elements[this.elementSize++] = e),
      (e._indexStart = this.indexSize),
      (e._attributeStart = this.attributeSize),
      (e._batcher = this),
      (this.indexSize += e.indexSize),
      (this.attributeSize += e.attributeSize * this.vertexSize));
  }
  checkAndUpdateTexture(e, a) {
    const o = e._batch.textures.ids[a._source.uid];
    return !o && o !== 0 ? !1 : ((e._textureId = o), (e.texture = a), !0);
  }
  updateElement(e) {
    this.dirty = !0;
    const a = this.attributeBuffer;
    e.packAsQuad
      ? this.packQuadAttributes(e, a.float32View, a.uint32View, e._attributeStart, e._textureId)
      : this.packAttributes(e, a.float32View, a.uint32View, e._attributeStart, e._textureId);
  }
  break(e) {
    const a = this._elements;
    if (!a[this.elementStart]) return;
    let o = B_(),
      s = o.textures;
    s.clear();
    const n = a[this.elementStart];
    let r = F_(n.blendMode, n.texture._source),
      i = n.topology;
    (this.attributeSize * 4 > this.attributeBuffer.size &&
      this._resizeAttributeBuffer(this.attributeSize * 4),
      this.indexSize > this.indexBuffer.length && this._resizeIndexBuffer(this.indexSize));
    const l = this.attributeBuffer.float32View,
      d = this.attributeBuffer.uint32View,
      c = this.indexBuffer;
    let u = this._batchIndexSize,
      m = this._batchIndexStart,
      h = "startBatch",
      p = [];
    const f = this.maxTextures;
    for (let v = this.elementStart; v < this.elementSize; ++v) {
      const g = a[v];
      a[v] = null;
      const x = g.texture._source,
        y = F_(g.blendMode, x),
        M = r !== y || i !== g.topology;
      if (x._batchTick === wc && !M) {
        ((g._textureId = x._textureBindLocation),
          (u += g.indexSize),
          g.packAsQuad
            ? (this.packQuadAttributes(g, l, d, g._attributeStart, g._textureId),
              this.packQuadIndex(c, g._indexStart, g._attributeStart / this.vertexSize))
            : (this.packAttributes(g, l, d, g._attributeStart, g._textureId),
              this.packIndex(g, c, g._indexStart, g._attributeStart / this.vertexSize)),
          (g._batch = o),
          p.push(g));
        continue;
      }
      ((x._batchTick = wc),
        (s.count >= f || M) &&
          (this._finishBatch(o, m, u - m, s, r, i, e, h, p),
          (h = "renderBatch"),
          (m = u),
          (r = y),
          (i = g.topology),
          (o = B_()),
          (s = o.textures),
          s.clear(),
          (p = []),
          ++wc),
        (g._textureId = x._textureBindLocation = s.count),
        (s.ids[x.uid] = s.count),
        (s.textures[s.count++] = x),
        (g._batch = o),
        p.push(g),
        (u += g.indexSize),
        g.packAsQuad
          ? (this.packQuadAttributes(g, l, d, g._attributeStart, g._textureId),
            this.packQuadIndex(c, g._indexStart, g._attributeStart / this.vertexSize))
          : (this.packAttributes(g, l, d, g._attributeStart, g._textureId),
            this.packIndex(g, c, g._indexStart, g._attributeStart / this.vertexSize)));
    }
    (s.count > 0 && (this._finishBatch(o, m, u - m, s, r, i, e, h, p), (m = u), ++wc),
      (this.elementStart = this.elementSize),
      (this._batchIndexStart = m),
      (this._batchIndexSize = u));
  }
  _finishBatch(e, a, o, s, n, r, i, l, d) {
    ((e.gpuBindGroup = null),
      (e.bindGroup = null),
      (e.action = l),
      (e.batcher = this),
      (e.textures = s),
      (e.blendMode = n),
      (e.topology = r),
      (e.start = a),
      (e.size = o),
      (e.elements = d),
      ++wc,
      (this.batches[this.batchIndex++] = e),
      i.add(e));
  }
  finish(e) {
    this.break(e);
  }
  ensureAttributeBuffer(e) {
    e * 4 <= this.attributeBuffer.size || this._resizeAttributeBuffer(e * 4);
  }
  ensureIndexBuffer(e) {
    e <= this.indexBuffer.length || this._resizeIndexBuffer(e);
  }
  _resizeAttributeBuffer(e) {
    const a = Math.max(e, this.attributeBuffer.size * 2),
      o = new L_(a);
    (D_(this.attributeBuffer.rawBinaryData, o.rawBinaryData), (this.attributeBuffer = o));
  }
  _resizeIndexBuffer(e) {
    const a = this.indexBuffer;
    let o = Math.max(e, a.length * 1.5);
    o += o % 2;
    const s = o > 65535 ? new Uint32Array(o) : new Uint16Array(o);
    if (s.BYTES_PER_ELEMENT !== a.BYTES_PER_ELEMENT) for (let n = 0; n < a.length; n++) s[n] = a[n];
    else D_(a.buffer, s.buffer);
    this.indexBuffer = s;
  }
  packQuadIndex(e, a, o) {
    ((e[a] = o + 0),
      (e[a + 1] = o + 1),
      (e[a + 2] = o + 2),
      (e[a + 3] = o + 0),
      (e[a + 4] = o + 2),
      (e[a + 5] = o + 3));
  }
  packIndex(e, a, o, s) {
    const n = e.indices,
      r = e.indexSize,
      i = e.indexOffset,
      l = e.attributeOffset;
    for (let d = 0; d < r; d++) a[o++] = s + n[d + i] - l;
  }
  destroy(e = {}) {
    var a;
    if (this.batches !== null) {
      for (let o = 0; o < this.batchIndex; o++) j_(this.batches[o]);
      ((this.batches = null),
        this.geometry.destroy(!0),
        (this.geometry = null),
        e.shader && ((a = this.shader) == null || a.destroy(), (this.shader = null)));
      for (let o = 0; o < this._elements.length; o++) this._elements[o] && (this._elements[o]._batch = null);
      ((this._elements = null),
        (this.indexBuffer = null),
        this.attributeBuffer.destroy(),
        (this.attributeBuffer = null));
    }
  }
};
lA.defaultOptions = { maxTextures: null, attributesInitialSize: 4, indicesInitialSize: 6 };
let VR = lA;

export { BR, D_, F_ as F__2, HR, VR as VR_2 };
