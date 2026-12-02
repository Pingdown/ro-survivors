import { Vo } from "./Sprite.js";

const hg = Object.create(null);
const w_ = Object.create(null);
function ff(t, e) {
  let a = w_[t];
  return (a === void 0 && (hg[e] === void 0 && (hg[e] = 1), (w_[t] = a = hg[e]++)), a);
}
let Pl;
function V2() {
  return (
    (!Pl || (Pl != null && Pl.isContextLost())) && (Pl = Vo.get().createCanvas().getContext("webgl", {})),
    Pl
  );
}
let Am;
function uz() {
  if (!Am) {
    Am = "mediump";
    const t = V2();
    t &&
      t.getShaderPrecisionFormat &&
      (Am = t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT).precision ? "highp" : "mediump");
  }
  return Am;
}
function mz(t, e, a) {
  return e
    ? t
    : a
      ? ((t = t.replace("out vec4 finalColor;", "")),
        `

        #ifdef GL_ES // This checks if it is WebGL1
        #define in varying
        #define finalColor gl_FragColor
        #define texture texture2D
        #endif
        ${t}
        `)
      : `

        #ifdef GL_ES // This checks if it is WebGL1
        #define in attribute
        #define out varying
        #endif
        ${t}
        `;
}
const hz = /\buniform\s+([iu]?sampler\w+)/g;
const pz = /\bprecision\s+\w+\s+([iu]?sampler\w+)\s*;/g;
const fz = { sampler2D: "lowp", samplerCube: "lowp" };
function gz(t, e, a) {
  const o = a ? e.maxSupportedFragmentPrecision : e.maxSupportedVertexPrecision;
  if (t.substring(0, 9) !== "precision") {
    let n = a ? e.requestedFragmentPrecision : e.requestedVertexPrecision;
    (n === "highp" && o !== "highp" && (n = "mediump"),
      (t = `precision ${n} float;
${t}`));
  } else
    o !== "highp" &&
      t.substring(0, 15) === "precision highp" &&
      (t = t.replace("precision highp", "precision mediump"));
  const s = e.maxSupportedFragmentPrecision === "highp" ? "highp" : "mediump";
  return vz(t, s);
}
function vz(t, e) {
  const a = new Set();
  let o = "";
  for (const [, s] of t.matchAll(pz)) a.add(s);
  for (const [, s] of t.matchAll(hz))
    a.has(s) ||
      (a.add(s),
      (o += `precision ${fz[s] ?? e} ${s};
`));
  return o + t;
}
function bz(t, e) {
  return e
    ? `#version 300 es
${t}`
    : t;
}
const yz = {};
const _z = {};
function xz(t, { name: e = "pixi-program" }, a = !0) {
  ((e = e.replace(/\s+/g, "-")), (e += a ? "-fragment" : "-vertex"));
  const o = a ? yz : _z;
  return (
    o[e] ? (o[e]++, (e += `-${o[e]}`)) : (o[e] = 1),
    t.indexOf("#define SHADER_NAME") !== -1
      ? t
      : `${`#define SHADER_NAME ${e}`}
${t}`
  );
}
function Sz(t, e) {
  return e ? t.replace("#version 300 es", "") : t;
}
const pg = {
  stripVersion: Sz,
  ensurePrecision: gz,
  addProgramDefines: mz,
  setProgramName: xz,
  insertVersion: bz,
};
const yc = Object.create(null);
const U2 = class Pv {
  constructor(e) {
    e = { ...Pv.defaultOptions, ...e };
    const a = e.fragment.indexOf("#version 300 es") !== -1,
      o = {
        stripVersion: a,
        ensurePrecision: {
          requestedFragmentPrecision: e.preferredFragmentPrecision,
          requestedVertexPrecision: e.preferredVertexPrecision,
          maxSupportedVertexPrecision: "highp",
          maxSupportedFragmentPrecision: uz(),
        },
        setProgramName: { name: e.name },
        addProgramDefines: a,
        insertVersion: a,
      };
    let s = e.fragment,
      n = e.vertex;
    (Object.keys(pg).forEach((r) => {
      const i = o[r];
      ((s = pg[r](s, i, !0)), (n = pg[r](n, i, !1)));
    }),
      (this.fragment = s),
      (this.vertex = n),
      (this.transformFeedbackVaryings = e.transformFeedbackVaryings),
      (this._key = ff(`${this.vertex}:${this.fragment}`, "gl-program")));
  }
  destroy() {
    ((this.fragment = null),
      (this.vertex = null),
      (this._attributeData = null),
      (this._uniformData = null),
      (this._uniformBlockData = null),
      (this.transformFeedbackVaryings = null),
      (yc[this._cacheKey] = null));
  }
  static from(e) {
    const a = `${e.vertex}:${e.fragment}`;
    return (yc[a] || ((yc[a] = new Pv(e)), (yc[a]._cacheKey = a)), yc[a]);
  }
};
U2.defaultOptions = { preferredVertexPrecision: "highp", preferredFragmentPrecision: "mediump" };
let W2 = U2;

export { V2 as V2_2, W2 as W2_2, ff as ff_2 };
