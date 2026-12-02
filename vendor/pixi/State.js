import { Gr_2 as Gr } from "./pixi-n16.js";
import { Qt_2 as Qt } from "./EMPTY.js";
import { qt_2 as qt } from "./pixi-n110.js";
import { W2_2 as W2, ff_2 as ff } from "./pixi-n242.js";
import { gf_2 } from "./pixi-n272.js";

const K2 = [
  "f32",
  "i32",
  "u32",
  "vec2<f32>",
  "vec3<f32>",
  "vec4<f32>",
  "mat2x2<f32>",
  "mat3x3<f32>",
  "mat4x4<f32>",
  "mat3x2<f32>",
  "mat4x2<f32>",
  "mat2x3<f32>",
  "mat4x3<f32>",
  "mat2x4<f32>",
  "mat3x4<f32>",
  "vec2<i32>",
  "vec3<i32>",
  "vec4<i32>",
  "vec2<u32>",
  "vec3<u32>",
  "vec4<u32>",
];
const Tz = K2.reduce((t, e) => ((t[e] = !0), t), {});
function zz(t, e) {
  switch (t) {
    case "f32":
      return 0;
    case "vec2<f32>":
      return new Float32Array(2 * e);
    case "vec3<f32>":
      return new Float32Array(3 * e);
    case "vec4<f32>":
      return new Float32Array(4 * e);
    case "mat2x2<f32>":
      return new Float32Array([1, 0, 0, 1]);
    case "mat3x3<f32>":
      return new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
    case "mat4x4<f32>":
      return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  }
  return null;
}
const $2 = class Y2 extends Gr {
  constructor(e, a) {
    (super(),
      (this.uid = Qt("uniform")),
      (this._resourceType = "uniformGroup"),
      (this._resourceId = Qt("resource")),
      (this.isUniformGroup = !0),
      (this._dirtyId = 0),
      (this.destroyed = !1),
      (a = { ...Y2.defaultOptions, ...a }),
      (this.uniformStructures = e));
    const o = {};
    for (const s in e) {
      const n = e[s];
      if (((n.name = s), (n.size = n.size ?? 1), !Tz[n.type])) {
        const r = n.type.match(/^array<(\w+(?:<\w+>)?),\s*(\d+)>$/);
        if (r) {
          const [, i, l] = r;
          throw new Error(`Uniform type ${n.type} is not supported. Use type: '${i}', size: ${l} instead.`);
        }
        throw new Error(
          `Uniform type ${n.type} is not supported. Supported uniform types are: ${K2.join(", ")}`,
        );
      }
      (n.value ?? (n.value = zz(n.type, n.size)), (o[s] = n.value));
    }
    ((this.uniforms = o),
      (this._dirtyId = 1),
      (this.ubo = a.ubo),
      (this.isStatic = a.isStatic),
      (this._signature = ff(
        Object.keys(o)
          .map((s) => `${s}-${e[s].type}`)
          .join("-"),
        "uniform-group",
      )));
  }
  get buffer() {
    return this._buffer;
  }
  set buffer(e) {
    var a;
    this._buffer !== e &&
      ((a = this._buffer) == null || a.off("change", this.onBufferChange, this),
      (this._buffer = e),
      e == null || e.on("change", this.onBufferChange, this));
  }
  get _gcLastUsed() {
    var e;
    return ((e = this._buffer) == null ? void 0 : e._gcLastUsed) ?? -1;
  }
  set _gcLastUsed(e) {
    this._buffer && (this._buffer._gcLastUsed = e);
  }
  onBufferChange() {
    ((this._resourceId = Qt("resource")), this.emit("change", this));
  }
  update() {
    this._dirtyId++;
  }
};
$2.defaultOptions = { ubo: !1, isStatic: !1 };
let X2 = $2;
class hp {
  constructor(e) {
    ((this.resources = Object.create(null)), (this._resourceKeysValue = null), (this._dirty = !0));
    let a = 0;
    for (const o in e) {
      const s = e[o];
      this.setResource(s, a++);
    }
  }
  get _resourceKeys() {
    return (
      this._resourceKeysValue ?? (this._resourceKeysValue = Object.keys(this.resources).map(Number)),
      this._resourceKeysValue
    );
  }
  get _key() {
    if (this._dirty) {
      this._dirty = !1;
      const e = [];
      let a = 0;
      for (const o in this.resources) e[a++] = this.resources[o] ? this.resources[o]._resourceId : -1;
      this._keyValue = e.join("|");
    }
    return this._keyValue;
  }
  setResource(e, a) {
    var s, n;
    const o = this.resources[a];
    e !== o &&
      (o && ((s = o.off) == null || s.call(o, "change", this.onResourceChange, this)),
      (n = e.on) == null || n.call(e, "change", this.onResourceChange, this),
      o === void 0 && (this._resourceKeysValue = null),
      (this.resources[a] = e),
      (this._dirty = !0));
  }
  getResource(e) {
    return this.resources[e];
  }
  _touch(e) {
    const a = this.resources,
      o = this._resourceKeys;
    for (let s = 0; s < o.length; s++) {
      const n = a[o[s]];
      n && (n._gcLastUsed = e);
    }
  }
  destroy() {
    var a;
    const e = this.resources;
    for (const o in e) {
      const s = e[o];
      (a = s == null ? void 0 : s.off) == null || a.call(s, "change", this.onResourceChange, this);
    }
    ((this.resources = null), (this._resourceKeysValue = null));
  }
  onResourceChange(e) {
    if (((this._dirty = !0), e.destroyed)) {
      const a = this.resources;
      for (const o in a) a[o] === e && (a[o] = null);
      qt(
        `[BindGroup] a '${e._resourceType}' was destroyed while still bound to a shader. Remove it from the shader before destroying it.`,
      );
    }
  }
}
var kv = ((t) => (
  (t[(t.WEBGL = 1)] = "WEBGL"),
  (t[(t.WEBGPU = 2)] = "WEBGPU"),
  (t[(t.CANVAS = 4)] = "CANVAS"),
  (t[(t.BOTH = 3)] = "BOTH"),
  t
))(kv || {});
class jp_2 {
  constructor(e) {
    this.data = { ...e };
    const a = Object.keys(e)
      .sort()
      .map((o) => `${o}:${e[o]}`)
      .join("|");
    this.id = ff(a, "shader-overrides");
  }
  static from(e) {
    return e instanceof jp_2 ? e : new jp_2(e);
  }
}
class Cy_2 extends Gr {
  constructor(e) {
    (super(),
      (this.uid = Qt("shader")),
      (this._uniformBindMap = Object.create(null)),
      (this._ownedBindGroups = []),
      (this._destroyed = !1));
    let {
      gpuProgram: a,
      glProgram: o,
      groups: s,
      resources: n,
      compatibleRenderers: r,
      groupMap: i,
      overrides: l,
    } = e;
    ((this._overrides = l ? jp_2.from(l) : null),
      (this.gpuProgram = a),
      (this.glProgram = o),
      r === void 0 && ((r = 0), a && (r |= kv.WEBGPU), o && (r |= kv.WEBGL)),
      (this.compatibleRenderers = r));
    const d = {};
    if (i)
      for (const c in i)
        for (const u in i[c]) {
          const m = i[c][u];
          d[m] = { group: c, binding: u, name: m };
        }
    if ((!n && !s && (n = {}), n && s)) throw new Error("[Shader] Cannot have both resources and groups");
    if (!a && s && !i)
      throw new Error("[Shader] No group map or WebGPU shader provided - consider using resources instead.");
    if (a && s && !i) {
      const c = a.structsAndGroups.groups;
      ((i = {}),
        c.forEach((u) => {
          ((i[u.group] = i[u.group] || {}), (i[u.group][u.binding] = u.name), (d[u.name] = u));
        }));
    } else if (n) {
      ((s = {}),
        i || (i = {}),
        a &&
          a.structsAndGroups.groups.forEach((m) => {
            ((i[m.group] = i[m.group] || {}), (i[m.group][m.binding] = m.name), (d[m.name] = m));
          }));
      let c = 0;
      for (const u in n)
        d[u] ||
          (a &&
            !o &&
            qt(`[Shader] the resource '${u}' matches no binding in the WGSL source — is the name correct?`),
          s[99] || ((s[99] = new hp()), this._ownedBindGroups.push(s[99])),
          (d[u] = { group: 99, binding: c, name: u }),
          (i[99] = i[99] || {}),
          (i[99][c] = u),
          c++);
      for (const u in n) {
        const m = u;
        let h = n[u];
        !h.source && !h._resourceType && (h = new X2(h));
        const p = d[m];
        p &&
          (s[p.group] || ((s[p.group] = new hp()), this._ownedBindGroups.push(s[p.group])),
          s[p.group].setResource(h, p.binding));
      }
    }
    ((this.groups = s), (this._uniformBindMap = i), (this.resources = this._buildResourceAccessor(s, d)));
  }
  addResource(e, a, o) {
    var s, n;
    ((s = this._uniformBindMap)[a] || (s[a] = {}),
      (n = this._uniformBindMap[a])[o] || (n[o] = e),
      this.groups[a] || ((this.groups[a] = new hp()), this._ownedBindGroups.push(this.groups[a])));
  }
  _buildResourceAccessor(e, a) {
    const o = {};
    for (const s in a) {
      const n = a[s];
      Object.defineProperty(o, n.name, {
        get() {
          return e[n.group].getResource(n.binding);
        },
        set(r) {
          e[n.group].setResource(r, n.binding);
        },
      });
    }
    return o;
  }
  destroy(e = !1) {
    var a, o;
    this._destroyed ||
      ((this._destroyed = !0),
      this.emit("destroy", this),
      e && ((a = this.gpuProgram) == null || a.destroy(), (o = this.glProgram) == null || o.destroy()),
      (this.gpuProgram = null),
      (this.glProgram = null),
      this.removeAllListeners(),
      (this._uniformBindMap = null),
      this._ownedBindGroups.forEach((s) => {
        s.destroy();
      }),
      (this._ownedBindGroups = null),
      (this.resources = null),
      (this.groups = null),
      (this._overrides = null));
  }
  static from(e) {
    const { gpu: a, gl: o, ...s } = e;
    let n, r;
    return (a && (n = gf_2.from(a)), o && (r = W2.from(o)), new Cy_2({ gpuProgram: n, glProgram: r, ...s }));
  }
}
const Rz = {
  normal: 0,
  add: 1,
  multiply: 2,
  screen: 3,
  overlay: 4,
  erase: 5,
  "normal-npm": 6,
  "add-npm": 7,
  "screen-npm": 8,
  min: 9,
  max: 10,
};
const qz = { BLEND: 0, OFFSET: 1, CULLING: 2, DEPTH_TEST: 3, WINDING: 4, DEPTH_MASK: 5 };
const {
  BLEND: BLEND,
  OFFSET: OFFSET,
  CULLING: CULLING,
  DEPTH_TEST: DEPTH_TEST,
  WINDING: WINDING,
  DEPTH_MASK: DEPTH_MASK,
} = qz;
const State = class J2 {
  constructor() {
    ((this.data = 0),
      (this.blendMode = "normal"),
      (this.polygonOffset = 0),
      (this.blend = !0),
      (this.depthMask = !0));
  }
  get blend() {
    return !!(this.data & (1 << BLEND));
  }
  set blend(e) {
    !!(this.data & (1 << BLEND)) !== e && (this.data ^= 1 << BLEND);
  }
  get offsets() {
    return !!(this.data & (1 << OFFSET));
  }
  set offsets(e) {
    !!(this.data & (1 << OFFSET)) !== e && (this.data ^= 1 << OFFSET);
  }
  set cullMode(e) {
    if (e === "none") {
      this.culling = !1;
      return;
    }
    ((this.culling = !0), (this.clockwiseFrontFace = e === "front"));
  }
  get cullMode() {
    return this.culling ? (this.clockwiseFrontFace ? "front" : "back") : "none";
  }
  get culling() {
    return !!(this.data & (1 << CULLING));
  }
  set culling(e) {
    !!(this.data & (1 << CULLING)) !== e && (this.data ^= 1 << CULLING);
  }
  get depthTest() {
    return !!(this.data & (1 << DEPTH_TEST));
  }
  set depthTest(e) {
    !!(this.data & (1 << DEPTH_TEST)) !== e && (this.data ^= 1 << DEPTH_TEST);
  }
  get depthMask() {
    return !!(this.data & (1 << DEPTH_MASK));
  }
  set depthMask(e) {
    !!(this.data & (1 << DEPTH_MASK)) !== e && (this.data ^= 1 << DEPTH_MASK);
  }
  get clockwiseFrontFace() {
    return !!(this.data & (1 << WINDING));
  }
  set clockwiseFrontFace(e) {
    !!(this.data & (1 << WINDING)) !== e && (this.data ^= 1 << WINDING);
  }
  get blendMode() {
    return this._blendMode;
  }
  set blendMode(e) {
    ((this.blend = e !== "none"), (this._blendMode = e), (this._blendModeId = Rz[e] || 0));
  }
  get polygonOffset() {
    return this._polygonOffset;
  }
  set polygonOffset(e) {
    ((this.offsets = !!e), (this._polygonOffset = e));
  }
  toString() {
    return `[pixi.js/core:State blendMode=${this.blendMode} clockwiseFrontFace=${this.clockwiseFrontFace} culling=${this.culling} depthMask=${this.depthMask} polygonOffset=${this.polygonOffset}]`;
  }
  static for2d() {
    const e = new J2();
    return ((e.depthTest = !1), (e.depthMask = !1), (e.blend = !0), e);
  }
};
State.default2d = State.for2d();
let Q2 = State;

export { Cy_2, Q2, X2, hp as hp_2, jp_2, kv as kv_2, qz };
