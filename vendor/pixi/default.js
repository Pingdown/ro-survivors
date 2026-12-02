import { ExtensionType } from "./ObservablePoint.js";
import { Matrix } from "./Point.js";
import { M2_2 as M2 } from "./renderGroup.js";
import { Cy_2, X2 } from "./State.js";
import { VR_2 as VR } from "./batch.js";
import { XR } from "./pixi-n423.js";
import { mq, uq } from "./pixi-n450.js";

const hq = {
  name: "color-bit",
  vertex: {
    header: `
            @in aColor: vec4<f32>;
        `,
    main: `
            vColor *= vec4<f32>(aColor.rgb * aColor.a, aColor.a);
        `,
  },
};
const pq = {
  name: "color-bit",
  vertex: {
    header: `
            in vec4 aColor;
        `,
    main: `
            vColor *= vec4(aColor.rgb * aColor.a, aColor.a);
        `,
  },
};
const Cg = {};
function fq(t) {
  const e = [];
  if (t === 1)
    (e.push("@group(1) @binding(0) var textureSource1: texture_2d<f32>;"),
      e.push("@group(1) @binding(1) var textureSampler1: sampler;"));
  else {
    let a = 0;
    for (let o = 0; o < t; o++)
      (e.push(`@group(1) @binding(${a++}) var textureSource${o + 1}: texture_2d<f32>;`),
        e.push(`@group(1) @binding(${a++}) var textureSampler${o + 1}: sampler;`));
  }
  return e.join(`
`);
}
function gq(t) {
  const e = [];
  if (t === 1) e.push("outColor = textureSampleGrad(textureSource1, textureSampler1, vUV, uvDx, uvDy);");
  else {
    e.push("switch vTextureId {");
    for (let a = 0; a < t; a++)
      (a === t - 1 ? e.push("  default:{") : e.push(`  case ${a}:{`),
        e.push(
          `      outColor = textureSampleGrad(textureSource${a + 1}, textureSampler${a + 1}, vUV, uvDx, uvDy);`,
        ),
        e.push("      break;}"));
    e.push("}");
  }
  return e.join(`
`);
}
function vq(t) {
  return (
    Cg[t] ||
      (Cg[t] = {
        name: "texture-batch-bit",
        vertex: {
          header: `
                @in aTextureIdAndRound: vec2<u32>;
                @out @interpolate(flat) vTextureId : u32;
            `,
          main: `
                vTextureId = aTextureIdAndRound.y;
            `,
          end: `
                if(aTextureIdAndRound.x == 1)
                {
                    vPosition = vec4<f32>(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
                }
            `,
        },
        fragment: {
          header: `
                @in @interpolate(flat) vTextureId: u32;

                ${fq(t)}
            `,
          main: `
                var uvDx = dpdx(vUV);
                var uvDy = dpdy(vUV);

                ${gq(t)}
            `,
        },
      }),
    Cg[t]
  );
}
const Ag = {};
function bq(t) {
  const e = [];
  for (let a = 0; a < t; a++)
    (a > 0 && e.push("else"),
      a < t - 1 && e.push(`if(vTextureId < ${a}.5)`),
      e.push("{"),
      e.push(`	outColor = texture(uTextures[${a}], vUV);`),
      e.push("}"));
  return e.join(`
`);
}
function yq(t) {
  return (
    Ag[t] ||
      (Ag[t] = {
        name: "texture-batch-bit",
        vertex: {
          header: `
                in vec2 aTextureIdAndRound;
                out float vTextureId;

            `,
          main: `
                vTextureId = aTextureIdAndRound.y;
            `,
          end: `
                if(aTextureIdAndRound.x == 1.)
                {
                    gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
                }
            `,
        },
        fragment: {
          header: `
                in float vTextureId;

                uniform sampler2D uTextures[${t}];

            `,
          main: `

                ${bq(t)}
            `,
        },
      }),
    Ag[t]
  );
}
const _q = {
  name: "round-pixels-bit",
  vertex: {
    header: `
            fn roundPixels(position: vec2<f32>, targetSize: vec2<f32>) -> vec2<f32>
            {
                return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
            }
        `,
  },
};
const xq = {
  name: "round-pixels-bit",
  vertex: {
    header: `
            vec2 roundPixels(vec2 position, vec2 targetSize)
            {
                return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
            }
        `,
  },
};
const U_ = {};
function Sq(t) {
  let e = U_[t];
  if (e) return e;
  const a = new Int32Array(t);
  for (let o = 0; o < t; o++) a[o] = o;
  return ((e = U_[t] = new X2({ uTextures: { value: a, type: "i32", size: t } }, { isStatic: !0 })), e);
}
class W_ extends Cy_2 {
  constructor(e) {
    const a = mq({ name: "batch", bits: [pq, yq(e), xq] }),
      o = uq({ name: "batch", bits: [hq, vq(e), _q] });
    (super({ glProgram: a, gpuProgram: o, resources: { batchSamplers: Sq(e) } }), (this.maxTextures = e));
  }
}
let Mc = null;
const Default = class pA extends VR {
  constructor(e) {
    (super(e),
      (this.geometry = new XR()),
      (this.name = pA.extension.name),
      (this.vertexSize = 6),
      Mc ?? (Mc = new W_(e.maxTextures)),
      (this.shader = Mc));
  }
  packAttributes(e, a, o, s, n) {
    const r = (n << 16) | (e.roundPixels & 65535),
      i = e.transform,
      l = i.a,
      d = i.b,
      c = i.c,
      u = i.d,
      m = i.tx,
      h = i.ty,
      { positions: p, uvs: f } = e,
      v = e.color,
      g = e.attributeOffset,
      b = g + e.attributeSize;
    for (let x = g; x < b; x++) {
      const y = x * 2,
        M = p[y],
        w = p[y + 1];
      ((a[s++] = l * M + c * w + m),
        (a[s++] = u * w + d * M + h),
        (a[s++] = f[y]),
        (a[s++] = f[y + 1]),
        (o[s++] = v),
        (o[s++] = r));
    }
  }
  packQuadAttributes(e, a, o, s, n) {
    const r = e.texture,
      i = e.transform,
      l = i.a,
      d = i.b,
      c = i.c,
      u = i.d,
      m = i.tx,
      h = i.ty,
      p = e.bounds,
      f = p.maxX,
      v = p.minX,
      g = p.maxY,
      b = p.minY,
      x = r.uvs,
      y = e.color,
      M = (n << 16) | (e.roundPixels & 65535);
    ((a[s + 0] = l * v + c * b + m),
      (a[s + 1] = u * b + d * v + h),
      (a[s + 2] = x.x0),
      (a[s + 3] = x.y0),
      (o[s + 4] = y),
      (o[s + 5] = M),
      (a[s + 6] = l * f + c * b + m),
      (a[s + 7] = u * b + d * f + h),
      (a[s + 8] = x.x1),
      (a[s + 9] = x.y1),
      (o[s + 10] = y),
      (o[s + 11] = M),
      (a[s + 12] = l * f + c * g + m),
      (a[s + 13] = u * g + d * f + h),
      (a[s + 14] = x.x2),
      (a[s + 15] = x.y2),
      (o[s + 16] = y),
      (o[s + 17] = M),
      (a[s + 18] = l * v + c * g + m),
      (a[s + 19] = u * g + d * v + h),
      (a[s + 20] = x.x3),
      (a[s + 21] = x.y3),
      (o[s + 22] = y),
      (o[s + 23] = M));
  }
  _updateMaxTextures(e) {
    this.shader.maxTextures !== e && ((Mc = new W_(e)), (this.shader = Mc));
  }
  destroy() {
    ((this.shader = null), super.destroy());
  }
};
Default.extension = { type: [ExtensionType.Batcher], name: "default" };
let wq = Default;
class bf {
  constructor(e) {
    this.items = Object.create(null);
    const { renderer: a, type: o, onUnload: s, priority: n, name: r } = e;
    ((this._renderer = a),
      a.gc.addResourceHash(this, "items", o, n ?? 0),
      (this._onUnload = s),
      (this.name = r));
  }
  add(e) {
    return this.items[e.uid]
      ? !1
      : ((this.items[e.uid] = e),
        e.once("unload", this.remove, this),
        (e._gcLastUsed = this._renderer.gc.now),
        !0);
  }
  remove(e, ...a) {
    var s;
    if (!this.items[e.uid]) return;
    const o = e._gpuData[this._renderer.uid];
    o &&
      ((s = this._onUnload) == null || s.call(this, e, ...a),
      e.off("unload", this.remove, this),
      o.destroy(),
      (e._gpuData[this._renderer.uid] = null),
      (this.items[e.uid] = null));
  }
  removeAll(...e) {
    Object.values(this.items).forEach((a) => a && this.remove(a, ...e));
  }
  destroy(...e) {
    (this.removeAll(...e),
      (this.items = Object.create(null)),
      (this._renderer = null),
      (this._onUnload = null));
  }
}
function Mq(t, e, a, o, s, n, r, i = null) {
  let l = 0;
  ((a *= e), (s *= n));
  const d = i.a,
    c = i.b,
    u = i.c,
    m = i.d,
    h = i.tx,
    p = i.ty;
  for (; l < r; ) {
    const f = t[a],
      v = t[a + 1];
    ((o[s] = d * f + u * v + h), (o[s + 1] = c * f + m * v + p), (s += n), (a += e), l++);
  }
}
function Cq(t, e, a, o) {
  let s = 0;
  for (e *= a; s < o; ) ((t[e] = 0), (t[e + 1] = 0), (e += a), s++);
}
function fA(t, e, a, o, s) {
  const n = e.a,
    r = e.b,
    i = e.c,
    l = e.d,
    d = e.tx,
    c = e.ty;
  (a || (a = 0), o || (o = 2), s || (s = t.length / o - a));
  let u = a * o;
  for (let m = 0; m < s; m++) {
    const h = t[u],
      p = t[u + 1];
    ((t[u] = n * h + i * p + d), (t[u + 1] = r * h + l * p + c), (u += o));
  }
}
const Aq = new Matrix();
class ky {
  constructor() {
    ((this.packAsQuad = !1),
      (this.batcherName = "default"),
      (this.topology = "triangle-list"),
      (this.applyTransform = !0),
      (this.roundPixels = 0),
      (this._batcher = null),
      (this._batch = null));
  }
  get uvs() {
    return this.geometryData.uvs;
  }
  get positions() {
    return this.geometryData.vertices;
  }
  get indices() {
    return this.geometryData.indices;
  }
  get blendMode() {
    return this.renderable && this.applyTransform ? this.renderable.groupBlendMode : "normal";
  }
  get color() {
    const e = this.baseColor,
      a = (e >> 16) | (e & 65280) | ((e & 255) << 16),
      o = this.renderable;
    return o
      ? M2(a, o.groupColor) + ((this.alpha * o.groupAlpha * 255) << 24)
      : a + ((this.alpha * 255) << 24);
  }
  get transform() {
    var e;
    return ((e = this.renderable) == null ? void 0 : e.groupTransform) || Aq;
  }
  copyTo(e) {
    ((e.indexOffset = this.indexOffset),
      (e.indexSize = this.indexSize),
      (e.attributeOffset = this.attributeOffset),
      (e.attributeSize = this.attributeSize),
      (e.baseColor = this.baseColor),
      (e.alpha = this.alpha),
      (e.texture = this.texture),
      (e.geometryData = this.geometryData),
      (e.topology = this.topology));
  }
  reset() {
    ((this.applyTransform = !0), (this.renderable = null), (this.topology = "triangle-list"));
  }
  destroy() {
    ((this.renderable = null),
      (this.texture = null),
      (this.geometryData = null),
      (this._batcher = null),
      (this._batch = null));
  }
}

export { Cq, Mq, Sq, _q as _q_2, bf, fA, hq, ky, pq, vq, wq, xq, yq };
