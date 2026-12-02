/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const jy = "171";
const gD = 0;
const _x = 1;
const vD = 2;
const FA = 1;
const bD = 2;
const yr = 3;
const fi = 0;
const Fs = 1;
const ua = 2;
const mi = 0;
const Gn = 1;
const qa = 2;
const xx = 3;
const Sx = 4;
const Iy = 5;
const el = 100;
const yD = 101;
const _D = 102;
const xD = 103;
const SD = 104;
const wD = 200;
const Hy = 201;
const MD = 202;
const CD = 203;
const Kv = 204;
const Vp = 205;
const AD = 206;
const ED = 207;
const PD = 208;
const kD = 209;
const TD = 210;
const zD = 211;
const RD = 212;
const qD = 213;
const LD = 214;
const $v = 0;
const Yv = 1;
const Xv = 2;
const Id = 3;
const Jv = 4;
const Qv = 5;
const Zv = 6;
const eb = 7;
const BA = 0;
const DD = 1;
const FD = 2;
const hi = 0;
const BD = 1;
const jD = 2;
const ID = 3;
const HD = 4;
const ND = 5;
const GD = 6;
const OD = 7;
const jA = 300;
const Hd = 301;
const Nd = 302;
const ab = 303;
const tb = 304;
const Sf = 306;
const pl = 1e3;
const ol = 1001;
const ob = 1002;
const hs = 1003;
const VD = 1004;
const Rm = 1005;
const Ls = 1006;
const Lg = 1007;
const sl = 1008;
const Br = 1009;
const IA = 1010;
const HA = 1011;
const Ru = 1012;
const Ny = 1013;
const fl = 1014;
const sr = 1015;
const $u = 1016;
const Gy = 1017;
const Oy = 1018;
const Gd = 1020;
const NA = 35902;
const GA = 1021;
const OA = 1022;
const Nn = 1023;
const VA = 1024;
const UA = 1025;
const wd = 1026;
const Od = 1027;
const Vy = 1028;
const Uy = 1029;
const WA = 1030;
const Wy = 1031;
const Ky = 1033;
const yp = 33776;
const _p = 33777;
const xp = 33778;
const Sp = 33779;
const sb = 35840;
const nb = 35841;
const rb = 35842;
const ib = 35843;
const lb = 36196;
const db = 37492;
const cb = 37496;
const ub = 37808;
const mb = 37809;
const hb = 37810;
const pb = 37811;
const fb = 37812;
const gb = 37813;
const vb = 37814;
const bb = 37815;
const yb = 37816;
const _b = 37817;
const xb = 37818;
const Sb = 37819;
const wb = 37820;
const Mb = 37821;
const wp = 36492;
const Cb = 36494;
const Ab = 36495;
const KA = 36283;
const Eb = 36284;
const Pb = 36285;
const kb = 36286;
const UD = 3200;
const WD = 3201;
const KD = 0;
const $D = 1;
const Mr = "";
const fn = "srgb";
const gl = "srgb-linear";
const Up = "linear";
const At = "srgb";
const zl = 7680;
const wx = 519;
const YD = 512;
const XD = 513;
const JD = 514;
const $A = 515;
const QD = 516;
const ZD = 517;
const eF = 518;
const aF = 519;
const Mx = 35044;
const Cx = "300 es";
const Ar = 2e3;
const Wp = 2001;
class Xd {
  addEventListener(e, a) {
    this._listeners === void 0 && (this._listeners = {});
    const o = this._listeners;
    (o[e] === void 0 && (o[e] = []), o[e].indexOf(a) === -1 && o[e].push(a));
  }
  hasEventListener(e, a) {
    if (this._listeners === void 0) return !1;
    const o = this._listeners;
    return o[e] !== void 0 && o[e].indexOf(a) !== -1;
  }
  removeEventListener(e, a) {
    if (this._listeners === void 0) return;
    const s = this._listeners[e];
    if (s !== void 0) {
      const n = s.indexOf(a);
      n !== -1 && s.splice(n, 1);
    }
  }
  dispatchEvent(e) {
    if (this._listeners === void 0) return;
    const o = this._listeners[e.type];
    if (o !== void 0) {
      e.target = this;
      const s = o.slice(0);
      for (let n = 0, r = s.length; n < r; n++) s[n].call(this, e);
      e.target = null;
    }
  }
}
const ts = [
  "00",
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "0a",
  "0b",
  "0c",
  "0d",
  "0e",
  "0f",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "1a",
  "1b",
  "1c",
  "1d",
  "1e",
  "1f",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "2a",
  "2b",
  "2c",
  "2d",
  "2e",
  "2f",
  "30",
  "31",
  "32",
  "33",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "3a",
  "3b",
  "3c",
  "3d",
  "3e",
  "3f",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "4a",
  "4b",
  "4c",
  "4d",
  "4e",
  "4f",
  "50",
  "51",
  "52",
  "53",
  "54",
  "55",
  "56",
  "57",
  "58",
  "59",
  "5a",
  "5b",
  "5c",
  "5d",
  "5e",
  "5f",
  "60",
  "61",
  "62",
  "63",
  "64",
  "65",
  "66",
  "67",
  "68",
  "69",
  "6a",
  "6b",
  "6c",
  "6d",
  "6e",
  "6f",
  "70",
  "71",
  "72",
  "73",
  "74",
  "75",
  "76",
  "77",
  "78",
  "79",
  "7a",
  "7b",
  "7c",
  "7d",
  "7e",
  "7f",
  "80",
  "81",
  "82",
  "83",
  "84",
  "85",
  "86",
  "87",
  "88",
  "89",
  "8a",
  "8b",
  "8c",
  "8d",
  "8e",
  "8f",
  "90",
  "91",
  "92",
  "93",
  "94",
  "95",
  "96",
  "97",
  "98",
  "99",
  "9a",
  "9b",
  "9c",
  "9d",
  "9e",
  "9f",
  "a0",
  "a1",
  "a2",
  "a3",
  "a4",
  "a5",
  "a6",
  "a7",
  "a8",
  "a9",
  "aa",
  "ab",
  "ac",
  "ad",
  "ae",
  "af",
  "b0",
  "b1",
  "b2",
  "b3",
  "b4",
  "b5",
  "b6",
  "b7",
  "b8",
  "b9",
  "ba",
  "bb",
  "bc",
  "bd",
  "be",
  "bf",
  "c0",
  "c1",
  "c2",
  "c3",
  "c4",
  "c5",
  "c6",
  "c7",
  "c8",
  "c9",
  "ca",
  "cb",
  "cc",
  "cd",
  "ce",
  "cf",
  "d0",
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "d6",
  "d7",
  "d8",
  "d9",
  "da",
  "db",
  "dc",
  "dd",
  "de",
  "df",
  "e0",
  "e1",
  "e2",
  "e3",
  "e4",
  "e5",
  "e6",
  "e7",
  "e8",
  "e9",
  "ea",
  "eb",
  "ec",
  "ed",
  "ee",
  "ef",
  "f0",
  "f1",
  "f2",
  "f3",
  "f4",
  "f5",
  "f6",
  "f7",
  "f8",
  "f9",
  "fa",
  "fb",
  "fc",
  "fd",
  "fe",
  "ff",
];
const Dg = Math.PI / 180;
const Tb = 180 / Math.PI;
function Jd() {
  const t = (Math.random() * 4294967295) | 0,
    e = (Math.random() * 4294967295) | 0,
    a = (Math.random() * 4294967295) | 0,
    o = (Math.random() * 4294967295) | 0;
  return (
    ts[t & 255] +
    ts[(t >> 8) & 255] +
    ts[(t >> 16) & 255] +
    ts[(t >> 24) & 255] +
    "-" +
    ts[e & 255] +
    ts[(e >> 8) & 255] +
    "-" +
    ts[((e >> 16) & 15) | 64] +
    ts[(e >> 24) & 255] +
    "-" +
    ts[(a & 63) | 128] +
    ts[(a >> 8) & 255] +
    "-" +
    ts[(a >> 16) & 255] +
    ts[(a >> 24) & 255] +
    ts[o & 255] +
    ts[(o >> 8) & 255] +
    ts[(o >> 16) & 255] +
    ts[(o >> 24) & 255]
  ).toLowerCase();
}
function Ua(t, e, a) {
  return Math.max(e, Math.min(a, t));
}
function tF(t, e) {
  return ((t % e) + e) % e;
}
function Fg(t, e, a) {
  return (1 - a) * t + a * e;
}
function Cc(t, e) {
  switch (e.constructor) {
    case Float32Array:
      return t;
    case Uint32Array:
      return t / 4294967295;
    case Uint16Array:
      return t / 65535;
    case Uint8Array:
      return t / 255;
    case Int32Array:
      return Math.max(t / 2147483647, -1);
    case Int16Array:
      return Math.max(t / 32767, -1);
    case Int8Array:
      return Math.max(t / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function ks(t, e) {
  switch (e.constructor) {
    case Float32Array:
      return t;
    case Uint32Array:
      return Math.round(t * 4294967295);
    case Uint16Array:
      return Math.round(t * 65535);
    case Uint8Array:
      return Math.round(t * 255);
    case Int32Array:
      return Math.round(t * 2147483647);
    case Int16Array:
      return Math.round(t * 32767);
    case Int8Array:
      return Math.round(t * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
class Vector2 {
  constructor(e = 0, a = 0) {
    ((Vector2.prototype.isVector2 = !0), (this.x = e), (this.y = a));
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, a) {
    return ((this.x = e), (this.y = a), this);
  }
  setScalar(e) {
    return ((this.x = e), (this.y = e), this);
  }
  setX(e) {
    return ((this.x = e), this);
  }
  setY(e) {
    return ((this.y = e), this);
  }
  setComponent(e, a) {
    switch (e) {
      case 0:
        this.x = a;
        break;
      case 1:
        this.y = a;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return ((this.x = e.x), (this.y = e.y), this);
  }
  add(e) {
    return ((this.x += e.x), (this.y += e.y), this);
  }
  addScalar(e) {
    return ((this.x += e), (this.y += e), this);
  }
  addVectors(e, a) {
    return ((this.x = e.x + a.x), (this.y = e.y + a.y), this);
  }
  addScaledVector(e, a) {
    return ((this.x += e.x * a), (this.y += e.y * a), this);
  }
  sub(e) {
    return ((this.x -= e.x), (this.y -= e.y), this);
  }
  subScalar(e) {
    return ((this.x -= e), (this.y -= e), this);
  }
  subVectors(e, a) {
    return ((this.x = e.x - a.x), (this.y = e.y - a.y), this);
  }
  multiply(e) {
    return ((this.x *= e.x), (this.y *= e.y), this);
  }
  multiplyScalar(e) {
    return ((this.x *= e), (this.y *= e), this);
  }
  divide(e) {
    return ((this.x /= e.x), (this.y /= e.y), this);
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    const a = this.x,
      o = this.y,
      s = e.elements;
    return ((this.x = s[0] * a + s[3] * o + s[6]), (this.y = s[1] * a + s[4] * o + s[7]), this);
  }
  min(e) {
    return ((this.x = Math.min(this.x, e.x)), (this.y = Math.min(this.y, e.y)), this);
  }
  max(e) {
    return ((this.x = Math.max(this.x, e.x)), (this.y = Math.max(this.y, e.y)), this);
  }
  clamp(e, a) {
    return ((this.x = Ua(this.x, e.x, a.x)), (this.y = Ua(this.y, e.y, a.y)), this);
  }
  clampScalar(e, a) {
    return ((this.x = Ua(this.x, e, a)), (this.y = Ua(this.y, e, a)), this);
  }
  clampLength(e, a) {
    const o = this.length();
    return this.divideScalar(o || 1).multiplyScalar(Ua(o, e, a));
  }
  floor() {
    return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
  }
  ceil() {
    return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
  }
  round() {
    return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
  }
  roundToZero() {
    return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), this);
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    const a = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (a === 0) return Math.PI / 2;
    const o = this.dot(e) / a;
    return Math.acos(Ua(o, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const a = this.x - e.x,
      o = this.y - e.y;
    return a * a + o * o;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, a) {
    return ((this.x += (e.x - this.x) * a), (this.y += (e.y - this.y) * a), this);
  }
  lerpVectors(e, a, o) {
    return ((this.x = e.x + (a.x - e.x) * o), (this.y = e.y + (a.y - e.y) * o), this);
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, a = 0) {
    return ((this.x = e[a]), (this.y = e[a + 1]), this);
  }
  toArray(e = [], a = 0) {
    return ((e[a] = this.x), (e[a + 1] = this.y), e);
  }
  fromBufferAttribute(e, a) {
    return ((this.x = e.getX(a)), (this.y = e.getY(a)), this);
  }
  rotateAround(e, a) {
    const o = Math.cos(a),
      s = Math.sin(a),
      n = this.x - e.x,
      r = this.y - e.y;
    return ((this.x = n * o - r * s + e.x), (this.y = n * s + r * o + e.y), this);
  }
  random() {
    return ((this.x = Math.random()), (this.y = Math.random()), this);
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y);
  }
}
class Matrix3 {
  constructor(e, a, o, s, n, r, i, l, d) {
    ((Matrix3.prototype.isMatrix3 = !0),
      (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
      e !== void 0 && this.set(e, a, o, s, n, r, i, l, d));
  }
  set(e, a, o, s, n, r, i, l, d) {
    const c = this.elements;
    return (
      (c[0] = e),
      (c[1] = s),
      (c[2] = i),
      (c[3] = a),
      (c[4] = n),
      (c[5] = l),
      (c[6] = o),
      (c[7] = r),
      (c[8] = d),
      this
    );
  }
  identity() {
    return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
  }
  copy(e) {
    const a = this.elements,
      o = e.elements;
    return (
      (a[0] = o[0]),
      (a[1] = o[1]),
      (a[2] = o[2]),
      (a[3] = o[3]),
      (a[4] = o[4]),
      (a[5] = o[5]),
      (a[6] = o[6]),
      (a[7] = o[7]),
      (a[8] = o[8]),
      this
    );
  }
  extractBasis(e, a, o) {
    return (
      e.setFromMatrix3Column(this, 0),
      a.setFromMatrix3Column(this, 1),
      o.setFromMatrix3Column(this, 2),
      this
    );
  }
  setFromMatrix4(e) {
    const a = e.elements;
    return (this.set(a[0], a[4], a[8], a[1], a[5], a[9], a[2], a[6], a[10]), this);
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, a) {
    const o = e.elements,
      s = a.elements,
      n = this.elements,
      r = o[0],
      i = o[3],
      l = o[6],
      d = o[1],
      c = o[4],
      u = o[7],
      m = o[2],
      h = o[5],
      p = o[8],
      f = s[0],
      v = s[3],
      g = s[6],
      b = s[1],
      x = s[4],
      y = s[7],
      M = s[2],
      w = s[5],
      C = s[8];
    return (
      (n[0] = r * f + i * b + l * M),
      (n[3] = r * v + i * x + l * w),
      (n[6] = r * g + i * y + l * C),
      (n[1] = d * f + c * b + u * M),
      (n[4] = d * v + c * x + u * w),
      (n[7] = d * g + c * y + u * C),
      (n[2] = m * f + h * b + p * M),
      (n[5] = m * v + h * x + p * w),
      (n[8] = m * g + h * y + p * C),
      this
    );
  }
  multiplyScalar(e) {
    const a = this.elements;
    return (
      (a[0] *= e),
      (a[3] *= e),
      (a[6] *= e),
      (a[1] *= e),
      (a[4] *= e),
      (a[7] *= e),
      (a[2] *= e),
      (a[5] *= e),
      (a[8] *= e),
      this
    );
  }
  determinant() {
    const e = this.elements,
      a = e[0],
      o = e[1],
      s = e[2],
      n = e[3],
      r = e[4],
      i = e[5],
      l = e[6],
      d = e[7],
      c = e[8];
    return a * r * c - a * i * d - o * n * c + o * i * l + s * n * d - s * r * l;
  }
  invert() {
    const e = this.elements,
      a = e[0],
      o = e[1],
      s = e[2],
      n = e[3],
      r = e[4],
      i = e[5],
      l = e[6],
      d = e[7],
      c = e[8],
      u = c * r - i * d,
      m = i * l - c * n,
      h = d * n - r * l,
      p = a * u + o * m + s * h;
    if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const f = 1 / p;
    return (
      (e[0] = u * f),
      (e[1] = (s * d - c * o) * f),
      (e[2] = (i * o - s * r) * f),
      (e[3] = m * f),
      (e[4] = (c * a - s * l) * f),
      (e[5] = (s * n - i * a) * f),
      (e[6] = h * f),
      (e[7] = (o * l - d * a) * f),
      (e[8] = (r * a - o * n) * f),
      this
    );
  }
  transpose() {
    let e;
    const a = this.elements;
    return (
      (e = a[1]),
      (a[1] = a[3]),
      (a[3] = e),
      (e = a[2]),
      (a[2] = a[6]),
      (a[6] = e),
      (e = a[5]),
      (a[5] = a[7]),
      (a[7] = e),
      this
    );
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    const a = this.elements;
    return (
      (e[0] = a[0]),
      (e[1] = a[3]),
      (e[2] = a[6]),
      (e[3] = a[1]),
      (e[4] = a[4]),
      (e[5] = a[7]),
      (e[6] = a[2]),
      (e[7] = a[5]),
      (e[8] = a[8]),
      this
    );
  }
  setUvTransform(e, a, o, s, n, r, i) {
    const l = Math.cos(n),
      d = Math.sin(n);
    return (
      this.set(
        o * l,
        o * d,
        -o * (l * r + d * i) + r + e,
        -s * d,
        s * l,
        -s * (-d * r + l * i) + i + a,
        0,
        0,
        1,
      ),
      this
    );
  }
  scale(e, a) {
    return (this.premultiply(Bg.makeScale(e, a)), this);
  }
  rotate(e) {
    return (this.premultiply(Bg.makeRotation(-e)), this);
  }
  translate(e, a) {
    return (this.premultiply(Bg.makeTranslation(e, a)), this);
  }
  makeTranslation(e, a) {
    return (
      e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, a, 0, 0, 1),
      this
    );
  }
  makeRotation(e) {
    const a = Math.cos(e),
      o = Math.sin(e);
    return (this.set(a, -o, 0, o, a, 0, 0, 0, 1), this);
  }
  makeScale(e, a) {
    return (this.set(e, 0, 0, 0, a, 0, 0, 0, 1), this);
  }
  equals(e) {
    const a = this.elements,
      o = e.elements;
    for (let s = 0; s < 9; s++) if (a[s] !== o[s]) return !1;
    return !0;
  }
  fromArray(e, a = 0) {
    for (let o = 0; o < 9; o++) this.elements[o] = e[o + a];
    return this;
  }
  toArray(e = [], a = 0) {
    const o = this.elements;
    return (
      (e[a] = o[0]),
      (e[a + 1] = o[1]),
      (e[a + 2] = o[2]),
      (e[a + 3] = o[3]),
      (e[a + 4] = o[4]),
      (e[a + 5] = o[5]),
      (e[a + 6] = o[6]),
      (e[a + 7] = o[7]),
      (e[a + 8] = o[8]),
      e
    );
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const Bg = new Matrix3();
function YA(t) {
  for (let e = t.length - 1; e >= 0; --e) if (t[e] >= 65535) return !0;
  return !1;
}
function Kp(t) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", t);
}
function oF() {
  const t = Kp("canvas");
  return ((t.style.display = "block"), t);
}
const Ax = {};
function hd(t) {
  t in Ax || ((Ax[t] = !0), console.warn(t));
}
function sF(t, e, a) {
  return new Promise(function (o, s) {
    function n() {
      switch (t.clientWaitSync(e, t.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case t.WAIT_FAILED:
          s();
          break;
        case t.TIMEOUT_EXPIRED:
          setTimeout(n, a);
          break;
        default:
          o();
      }
    }
    setTimeout(n, a);
  });
}
function nF(t) {
  const e = t.elements;
  ((e[2] = 0.5 * e[2] + 0.5 * e[3]),
    (e[6] = 0.5 * e[6] + 0.5 * e[7]),
    (e[10] = 0.5 * e[10] + 0.5 * e[11]),
    (e[14] = 0.5 * e[14] + 0.5 * e[15]));
}
function rF(t) {
  const e = t.elements;
  e[11] === -1 ? ((e[10] = -e[10] - 1), (e[14] = -e[14])) : ((e[10] = -e[10]), (e[14] = -e[14] + 1));
}
const Ex = new Matrix3().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322,
);
const Px = new Matrix3().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715,
);
function iF() {
  const t = {
      enabled: !0,
      workingColorSpace: gl,
      spaces: {},
      convert: function (s, n, r) {
        return (
          this.enabled === !1 ||
            n === r ||
            !n ||
            !r ||
            (this.spaces[n].transfer === At && ((s.r = qr(s.r)), (s.g = qr(s.g)), (s.b = qr(s.b))),
            this.spaces[n].primaries !== this.spaces[r].primaries &&
              (s.applyMatrix3(this.spaces[n].toXYZ), s.applyMatrix3(this.spaces[r].fromXYZ)),
            this.spaces[r].transfer === At && ((s.r = Md(s.r)), (s.g = Md(s.g)), (s.b = Md(s.b)))),
          s
        );
      },
      fromWorkingColorSpace: function (s, n) {
        return this.convert(s, this.workingColorSpace, n);
      },
      toWorkingColorSpace: function (s, n) {
        return this.convert(s, n, this.workingColorSpace);
      },
      getPrimaries: function (s) {
        return this.spaces[s].primaries;
      },
      getTransfer: function (s) {
        return s === Mr ? Up : this.spaces[s].transfer;
      },
      getLuminanceCoefficients: function (s, n = this.workingColorSpace) {
        return s.fromArray(this.spaces[n].luminanceCoefficients);
      },
      define: function (s) {
        Object.assign(this.spaces, s);
      },
      _getMatrix: function (s, n, r) {
        return s.copy(this.spaces[n].toXYZ).multiply(this.spaces[r].fromXYZ);
      },
      _getDrawingBufferColorSpace: function (s) {
        return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (s = this.workingColorSpace) {
        return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
      },
    },
    e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    a = [0.2126, 0.7152, 0.0722],
    o = [0.3127, 0.329];
  return (
    t.define({
      [gl]: {
        primaries: e,
        whitePoint: o,
        transfer: Up,
        toXYZ: Ex,
        fromXYZ: Px,
        luminanceCoefficients: a,
        workingColorSpaceConfig: { unpackColorSpace: fn },
        outputColorSpaceConfig: { drawingBufferColorSpace: fn },
      },
      [fn]: {
        primaries: e,
        whitePoint: o,
        transfer: At,
        toXYZ: Ex,
        fromXYZ: Px,
        luminanceCoefficients: a,
        outputColorSpaceConfig: { drawingBufferColorSpace: fn },
      },
    }),
    t
  );
}
const dt = iF();
function qr(t) {
  return t < 0.04045 ? t * 0.0773993808 : Math.pow(t * 0.9478672986 + 0.0521327014, 2.4);
}
function Md(t) {
  return t < 0.0031308 ? t * 12.92 : 1.055 * Math.pow(t, 0.41666) - 0.055;
}
let Rl;
class lF {
  static getDataURL(e) {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let a;
    if (e instanceof HTMLCanvasElement) a = e;
    else {
      (Rl === void 0 && (Rl = Kp("canvas")), (Rl.width = e.width), (Rl.height = e.height));
      const o = Rl.getContext("2d");
      (e instanceof ImageData ? o.putImageData(e, 0, 0) : o.drawImage(e, 0, 0, e.width, e.height), (a = Rl));
    }
    return a.width > 2048 || a.height > 2048
      ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", e),
        a.toDataURL("image/jpeg", 0.6))
      : a.toDataURL("image/png");
  }
  static sRGBToLinear(e) {
    if (
      (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < "u" && e instanceof ImageBitmap)
    ) {
      const a = Kp("canvas");
      ((a.width = e.width), (a.height = e.height));
      const o = a.getContext("2d");
      o.drawImage(e, 0, 0, e.width, e.height);
      const s = o.getImageData(0, 0, e.width, e.height),
        n = s.data;
      for (let r = 0; r < n.length; r++) n[r] = qr(n[r] / 255) * 255;
      return (o.putImageData(s, 0, 0), a);
    } else if (e.data) {
      const a = e.data.slice(0);
      for (let o = 0; o < a.length; o++)
        a instanceof Uint8Array || a instanceof Uint8ClampedArray
          ? (a[o] = Math.floor(qr(a[o] / 255) * 255))
          : (a[o] = qr(a[o]));
      return { data: a, width: e.width, height: e.height };
    } else
      return (
        console.warn(
          "THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.",
        ),
        e
      );
  }
}
let dF = 0;
class Source {
  constructor(e = null) {
    ((this.isSource = !0),
      Object.defineProperty(this, "id", { value: dF++ }),
      (this.uuid = Jd()),
      (this.data = e),
      (this.dataReady = !0),
      (this.version = 0));
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  toJSON(e) {
    const a = e === void 0 || typeof e == "string";
    if (!a && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    const o = { uuid: this.uuid, url: "" },
      s = this.data;
    if (s !== null) {
      let n;
      if (Array.isArray(s)) {
        n = [];
        for (let r = 0, i = s.length; r < i; r++)
          s[r].isDataTexture ? n.push(jg(s[r].image)) : n.push(jg(s[r]));
      } else n = jg(s);
      o.url = n;
    }
    return (a || (e.images[this.uuid] = o), o);
  }
}
function jg(t) {
  return (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < "u" && t instanceof ImageBitmap)
    ? lF.getDataURL(t)
    : t.data
      ? { data: Array.from(t.data), width: t.width, height: t.height, type: t.data.constructor.name }
      : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let cF = 0;
class Texture extends Xd {
  constructor(
    e = Texture.DEFAULT_IMAGE,
    a = Texture.DEFAULT_MAPPING,
    o = ol,
    s = ol,
    n = Ls,
    r = sl,
    i = Nn,
    l = Br,
    d = Texture.DEFAULT_ANISOTROPY,
    c = Mr,
  ) {
    (super(),
      (this.isTexture = !0),
      Object.defineProperty(this, "id", { value: cF++ }),
      (this.uuid = Jd()),
      (this.name = ""),
      (this.source = new Source(e)),
      (this.mipmaps = []),
      (this.mapping = a),
      (this.channel = 0),
      (this.wrapS = o),
      (this.wrapT = s),
      (this.magFilter = n),
      (this.minFilter = r),
      (this.anisotropy = d),
      (this.format = i),
      (this.internalFormat = null),
      (this.type = l),
      (this.offset = new Vector2(0, 0)),
      (this.repeat = new Vector2(1, 1)),
      (this.center = new Vector2(0, 0)),
      (this.rotation = 0),
      (this.matrixAutoUpdate = !0),
      (this.matrix = new Matrix3()),
      (this.generateMipmaps = !0),
      (this.premultiplyAlpha = !1),
      (this.flipY = !0),
      (this.unpackAlignment = 4),
      (this.colorSpace = c),
      (this.userData = {}),
      (this.version = 0),
      (this.onUpdate = null),
      (this.isRenderTargetTexture = !1),
      (this.pmremVersion = 0));
  }
  get image() {
    return this.source.data;
  }
  set image(e = null) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(
      this.offset.x,
      this.offset.y,
      this.repeat.x,
      this.repeat.y,
      this.rotation,
      this.center.x,
      this.center.y,
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return (
      (this.name = e.name),
      (this.source = e.source),
      (this.mipmaps = e.mipmaps.slice(0)),
      (this.mapping = e.mapping),
      (this.channel = e.channel),
      (this.wrapS = e.wrapS),
      (this.wrapT = e.wrapT),
      (this.magFilter = e.magFilter),
      (this.minFilter = e.minFilter),
      (this.anisotropy = e.anisotropy),
      (this.format = e.format),
      (this.internalFormat = e.internalFormat),
      (this.type = e.type),
      this.offset.copy(e.offset),
      this.repeat.copy(e.repeat),
      this.center.copy(e.center),
      (this.rotation = e.rotation),
      (this.matrixAutoUpdate = e.matrixAutoUpdate),
      this.matrix.copy(e.matrix),
      (this.generateMipmaps = e.generateMipmaps),
      (this.premultiplyAlpha = e.premultiplyAlpha),
      (this.flipY = e.flipY),
      (this.unpackAlignment = e.unpackAlignment),
      (this.colorSpace = e.colorSpace),
      (this.userData = JSON.parse(JSON.stringify(e.userData))),
      (this.needsUpdate = !0),
      this
    );
  }
  toJSON(e) {
    const a = e === void 0 || typeof e == "string";
    if (!a && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    const o = {
      metadata: { version: 4.6, type: "Texture", generator: "Texture.toJSON" },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment,
    };
    return (
      Object.keys(this.userData).length > 0 && (o.userData = this.userData),
      a || (e.textures[this.uuid] = o),
      o
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== jA) return e;
    if ((e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1))
      switch (this.wrapS) {
        case pl:
          e.x = e.x - Math.floor(e.x);
          break;
        case ol:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case ob:
          Math.abs(Math.floor(e.x) % 2) === 1 ? (e.x = Math.ceil(e.x) - e.x) : (e.x = e.x - Math.floor(e.x));
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case pl:
          e.y = e.y - Math.floor(e.y);
          break;
        case ol:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case ob:
          Math.abs(Math.floor(e.y) % 2) === 1 ? (e.y = Math.ceil(e.y) - e.y) : (e.y = e.y - Math.floor(e.y));
          break;
      }
    return (this.flipY && (e.y = 1 - e.y), e);
  }
  set needsUpdate(e) {
    e === !0 && (this.version++, (this.source.needsUpdate = !0));
  }
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
}
Texture.DEFAULT_IMAGE = null;
Texture.DEFAULT_MAPPING = jA;
Texture.DEFAULT_ANISOTROPY = 1;
class Vector4 {
  constructor(e = 0, a = 0, o = 0, s = 1) {
    ((Vector4.prototype.isVector4 = !0), (this.x = e), (this.y = a), (this.z = o), (this.w = s));
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, a, o, s) {
    return ((this.x = e), (this.y = a), (this.z = o), (this.w = s), this);
  }
  setScalar(e) {
    return ((this.x = e), (this.y = e), (this.z = e), (this.w = e), this);
  }
  setX(e) {
    return ((this.x = e), this);
  }
  setY(e) {
    return ((this.y = e), this);
  }
  setZ(e) {
    return ((this.z = e), this);
  }
  setW(e) {
    return ((this.w = e), this);
  }
  setComponent(e, a) {
    switch (e) {
      case 0:
        this.x = a;
        break;
      case 1:
        this.y = a;
        break;
      case 2:
        this.z = a;
        break;
      case 3:
        this.w = a;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return ((this.x = e.x), (this.y = e.y), (this.z = e.z), (this.w = e.w !== void 0 ? e.w : 1), this);
  }
  add(e) {
    return ((this.x += e.x), (this.y += e.y), (this.z += e.z), (this.w += e.w), this);
  }
  addScalar(e) {
    return ((this.x += e), (this.y += e), (this.z += e), (this.w += e), this);
  }
  addVectors(e, a) {
    return ((this.x = e.x + a.x), (this.y = e.y + a.y), (this.z = e.z + a.z), (this.w = e.w + a.w), this);
  }
  addScaledVector(e, a) {
    return ((this.x += e.x * a), (this.y += e.y * a), (this.z += e.z * a), (this.w += e.w * a), this);
  }
  sub(e) {
    return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), (this.w -= e.w), this);
  }
  subScalar(e) {
    return ((this.x -= e), (this.y -= e), (this.z -= e), (this.w -= e), this);
  }
  subVectors(e, a) {
    return ((this.x = e.x - a.x), (this.y = e.y - a.y), (this.z = e.z - a.z), (this.w = e.w - a.w), this);
  }
  multiply(e) {
    return ((this.x *= e.x), (this.y *= e.y), (this.z *= e.z), (this.w *= e.w), this);
  }
  multiplyScalar(e) {
    return ((this.x *= e), (this.y *= e), (this.z *= e), (this.w *= e), this);
  }
  applyMatrix4(e) {
    const a = this.x,
      o = this.y,
      s = this.z,
      n = this.w,
      r = e.elements;
    return (
      (this.x = r[0] * a + r[4] * o + r[8] * s + r[12] * n),
      (this.y = r[1] * a + r[5] * o + r[9] * s + r[13] * n),
      (this.z = r[2] * a + r[6] * o + r[10] * s + r[14] * n),
      (this.w = r[3] * a + r[7] * o + r[11] * s + r[15] * n),
      this
    );
  }
  divide(e) {
    return ((this.x /= e.x), (this.y /= e.y), (this.z /= e.z), (this.w /= e.w), this);
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const a = Math.sqrt(1 - e.w * e.w);
    return (
      a < 1e-4
        ? ((this.x = 1), (this.y = 0), (this.z = 0))
        : ((this.x = e.x / a), (this.y = e.y / a), (this.z = e.z / a)),
      this
    );
  }
  setAxisAngleFromRotationMatrix(e) {
    let a, o, s, n;
    const l = e.elements,
      d = l[0],
      c = l[4],
      u = l[8],
      m = l[1],
      h = l[5],
      p = l[9],
      f = l[2],
      v = l[6],
      g = l[10];
    if (Math.abs(c - m) < 0.01 && Math.abs(u - f) < 0.01 && Math.abs(p - v) < 0.01) {
      if (
        Math.abs(c + m) < 0.1 &&
        Math.abs(u + f) < 0.1 &&
        Math.abs(p + v) < 0.1 &&
        Math.abs(d + h + g - 3) < 0.1
      )
        return (this.set(1, 0, 0, 0), this);
      a = Math.PI;
      const x = (d + 1) / 2,
        y = (h + 1) / 2,
        M = (g + 1) / 2,
        w = (c + m) / 4,
        C = (u + f) / 4,
        E = (p + v) / 4;
      return (
        x > y && x > M
          ? x < 0.01
            ? ((o = 0), (s = 0.707106781), (n = 0.707106781))
            : ((o = Math.sqrt(x)), (s = w / o), (n = C / o))
          : y > M
            ? y < 0.01
              ? ((o = 0.707106781), (s = 0), (n = 0.707106781))
              : ((s = Math.sqrt(y)), (o = w / s), (n = E / s))
            : M < 0.01
              ? ((o = 0.707106781), (s = 0.707106781), (n = 0))
              : ((n = Math.sqrt(M)), (o = C / n), (s = E / n)),
        this.set(o, s, n, a),
        this
      );
    }
    let b = Math.sqrt((v - p) * (v - p) + (u - f) * (u - f) + (m - c) * (m - c));
    return (
      Math.abs(b) < 0.001 && (b = 1),
      (this.x = (v - p) / b),
      (this.y = (u - f) / b),
      (this.z = (m - c) / b),
      (this.w = Math.acos((d + h + g - 1) / 2)),
      this
    );
  }
  setFromMatrixPosition(e) {
    const a = e.elements;
    return ((this.x = a[12]), (this.y = a[13]), (this.z = a[14]), (this.w = a[15]), this);
  }
  min(e) {
    return (
      (this.x = Math.min(this.x, e.x)),
      (this.y = Math.min(this.y, e.y)),
      (this.z = Math.min(this.z, e.z)),
      (this.w = Math.min(this.w, e.w)),
      this
    );
  }
  max(e) {
    return (
      (this.x = Math.max(this.x, e.x)),
      (this.y = Math.max(this.y, e.y)),
      (this.z = Math.max(this.z, e.z)),
      (this.w = Math.max(this.w, e.w)),
      this
    );
  }
  clamp(e, a) {
    return (
      (this.x = Ua(this.x, e.x, a.x)),
      (this.y = Ua(this.y, e.y, a.y)),
      (this.z = Ua(this.z, e.z, a.z)),
      (this.w = Ua(this.w, e.w, a.w)),
      this
    );
  }
  clampScalar(e, a) {
    return (
      (this.x = Ua(this.x, e, a)),
      (this.y = Ua(this.y, e, a)),
      (this.z = Ua(this.z, e, a)),
      (this.w = Ua(this.w, e, a)),
      this
    );
  }
  clampLength(e, a) {
    const o = this.length();
    return this.divideScalar(o || 1).multiplyScalar(Ua(o, e, a));
  }
  floor() {
    return (
      (this.x = Math.floor(this.x)),
      (this.y = Math.floor(this.y)),
      (this.z = Math.floor(this.z)),
      (this.w = Math.floor(this.w)),
      this
    );
  }
  ceil() {
    return (
      (this.x = Math.ceil(this.x)),
      (this.y = Math.ceil(this.y)),
      (this.z = Math.ceil(this.z)),
      (this.w = Math.ceil(this.w)),
      this
    );
  }
  round() {
    return (
      (this.x = Math.round(this.x)),
      (this.y = Math.round(this.y)),
      (this.z = Math.round(this.z)),
      (this.w = Math.round(this.w)),
      this
    );
  }
  roundToZero() {
    return (
      (this.x = Math.trunc(this.x)),
      (this.y = Math.trunc(this.y)),
      (this.z = Math.trunc(this.z)),
      (this.w = Math.trunc(this.w)),
      this
    );
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), (this.w = -this.w), this);
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, a) {
    return (
      (this.x += (e.x - this.x) * a),
      (this.y += (e.y - this.y) * a),
      (this.z += (e.z - this.z) * a),
      (this.w += (e.w - this.w) * a),
      this
    );
  }
  lerpVectors(e, a, o) {
    return (
      (this.x = e.x + (a.x - e.x) * o),
      (this.y = e.y + (a.y - e.y) * o),
      (this.z = e.z + (a.z - e.z) * o),
      (this.w = e.w + (a.w - e.w) * o),
      this
    );
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, a = 0) {
    return ((this.x = e[a]), (this.y = e[a + 1]), (this.z = e[a + 2]), (this.w = e[a + 3]), this);
  }
  toArray(e = [], a = 0) {
    return ((e[a] = this.x), (e[a + 1] = this.y), (e[a + 2] = this.z), (e[a + 3] = this.w), e);
  }
  fromBufferAttribute(e, a) {
    return ((this.x = e.getX(a)), (this.y = e.getY(a)), (this.z = e.getZ(a)), (this.w = e.getW(a)), this);
  }
  random() {
    return (
      (this.x = Math.random()),
      (this.y = Math.random()),
      (this.z = Math.random()),
      (this.w = Math.random()),
      this
    );
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y, yield this.z, yield this.w);
  }
}
class RenderTarget extends Xd {
  constructor(e = 1, a = 1, o = {}) {
    (super(),
      (this.isRenderTarget = !0),
      (this.width = e),
      (this.height = a),
      (this.depth = 1),
      (this.scissor = new Vector4(0, 0, e, a)),
      (this.scissorTest = !1),
      (this.viewport = new Vector4(0, 0, e, a)));
    const s = { width: e, height: a, depth: 1 };
    o = Object.assign(
      {
        generateMipmaps: !1,
        internalFormat: null,
        minFilter: Ls,
        depthBuffer: !0,
        stencilBuffer: !1,
        resolveDepthBuffer: !0,
        resolveStencilBuffer: !0,
        depthTexture: null,
        samples: 0,
        count: 1,
      },
      o,
    );
    const n = new Texture(
      s,
      o.mapping,
      o.wrapS,
      o.wrapT,
      o.magFilter,
      o.minFilter,
      o.format,
      o.type,
      o.anisotropy,
      o.colorSpace,
    );
    ((n.flipY = !1),
      (n.generateMipmaps = o.generateMipmaps),
      (n.internalFormat = o.internalFormat),
      (this.textures = []));
    const r = o.count;
    for (let i = 0; i < r; i++)
      ((this.textures[i] = n.clone()), (this.textures[i].isRenderTargetTexture = !0));
    ((this.depthBuffer = o.depthBuffer),
      (this.stencilBuffer = o.stencilBuffer),
      (this.resolveDepthBuffer = o.resolveDepthBuffer),
      (this.resolveStencilBuffer = o.resolveStencilBuffer),
      (this.depthTexture = o.depthTexture),
      (this.samples = o.samples));
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  setSize(e, a, o = 1) {
    if (this.width !== e || this.height !== a || this.depth !== o) {
      ((this.width = e), (this.height = a), (this.depth = o));
      for (let s = 0, n = this.textures.length; s < n; s++)
        ((this.textures[s].image.width = e),
          (this.textures[s].image.height = a),
          (this.textures[s].image.depth = o));
      this.dispose();
    }
    (this.viewport.set(0, 0, e, a), this.scissor.set(0, 0, e, a));
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    ((this.width = e.width),
      (this.height = e.height),
      (this.depth = e.depth),
      this.scissor.copy(e.scissor),
      (this.scissorTest = e.scissorTest),
      this.viewport.copy(e.viewport),
      (this.textures.length = 0));
    for (let o = 0, s = e.textures.length; o < s; o++)
      ((this.textures[o] = e.textures[o].clone()), (this.textures[o].isRenderTargetTexture = !0));
    const a = Object.assign({}, e.texture.image);
    return (
      (this.texture.source = new Source(a)),
      (this.depthBuffer = e.depthBuffer),
      (this.stencilBuffer = e.stencilBuffer),
      (this.resolveDepthBuffer = e.resolveDepthBuffer),
      (this.resolveStencilBuffer = e.resolveStencilBuffer),
      e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()),
      (this.samples = e.samples),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class WebGLRenderTarget extends RenderTarget {
  constructor(e = 1, a = 1, o = {}) {
    (super(e, a, o), (this.isWebGLRenderTarget = !0));
  }
}
class DataArrayTexture extends Texture {
  constructor(e = null, a = 1, o = 1, s = 1) {
    (super(null),
      (this.isDataArrayTexture = !0),
      (this.image = { data: e, width: a, height: o, depth: s }),
      (this.magFilter = hs),
      (this.minFilter = hs),
      (this.wrapR = ol),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1),
      (this.layerUpdates = new Set()));
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Data3DTexture extends Texture {
  constructor(e = null, a = 1, o = 1, s = 1) {
    (super(null),
      (this.isData3DTexture = !0),
      (this.image = { data: e, width: a, height: o, depth: s }),
      (this.magFilter = hs),
      (this.minFilter = hs),
      (this.wrapR = ol),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
}
class Quaternion {
  constructor(e = 0, a = 0, o = 0, s = 1) {
    ((this.isQuaternion = !0), (this._x = e), (this._y = a), (this._z = o), (this._w = s));
  }
  static slerpFlat(e, a, o, s, n, r, i) {
    let l = o[s + 0],
      d = o[s + 1],
      c = o[s + 2],
      u = o[s + 3];
    const m = n[r + 0],
      h = n[r + 1],
      p = n[r + 2],
      f = n[r + 3];
    if (i === 0) {
      ((e[a + 0] = l), (e[a + 1] = d), (e[a + 2] = c), (e[a + 3] = u));
      return;
    }
    if (i === 1) {
      ((e[a + 0] = m), (e[a + 1] = h), (e[a + 2] = p), (e[a + 3] = f));
      return;
    }
    if (u !== f || l !== m || d !== h || c !== p) {
      let v = 1 - i;
      const g = l * m + d * h + c * p + u * f,
        b = g >= 0 ? 1 : -1,
        x = 1 - g * g;
      if (x > Number.EPSILON) {
        const M = Math.sqrt(x),
          w = Math.atan2(M, g * b);
        ((v = Math.sin(v * w) / M), (i = Math.sin(i * w) / M));
      }
      const y = i * b;
      if (((l = l * v + m * y), (d = d * v + h * y), (c = c * v + p * y), (u = u * v + f * y), v === 1 - i)) {
        const M = 1 / Math.sqrt(l * l + d * d + c * c + u * u);
        ((l *= M), (d *= M), (c *= M), (u *= M));
      }
    }
    ((e[a] = l), (e[a + 1] = d), (e[a + 2] = c), (e[a + 3] = u));
  }
  static multiplyQuaternionsFlat(e, a, o, s, n, r) {
    const i = o[s],
      l = o[s + 1],
      d = o[s + 2],
      c = o[s + 3],
      u = n[r],
      m = n[r + 1],
      h = n[r + 2],
      p = n[r + 3];
    return (
      (e[a] = i * p + c * u + l * h - d * m),
      (e[a + 1] = l * p + c * m + d * u - i * h),
      (e[a + 2] = d * p + c * h + i * m - l * u),
      (e[a + 3] = c * p - i * u - l * m - d * h),
      e
    );
  }
  get x() {
    return this._x;
  }
  set x(e) {
    ((this._x = e), this._onChangeCallback());
  }
  get y() {
    return this._y;
  }
  set y(e) {
    ((this._y = e), this._onChangeCallback());
  }
  get z() {
    return this._z;
  }
  set z(e) {
    ((this._z = e), this._onChangeCallback());
  }
  get w() {
    return this._w;
  }
  set w(e) {
    ((this._w = e), this._onChangeCallback());
  }
  set(e, a, o, s) {
    return ((this._x = e), (this._y = a), (this._z = o), (this._w = s), this._onChangeCallback(), this);
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return (
      (this._x = e.x),
      (this._y = e.y),
      (this._z = e.z),
      (this._w = e.w),
      this._onChangeCallback(),
      this
    );
  }
  setFromEuler(e, a = !0) {
    const o = e._x,
      s = e._y,
      n = e._z,
      r = e._order,
      i = Math.cos,
      l = Math.sin,
      d = i(o / 2),
      c = i(s / 2),
      u = i(n / 2),
      m = l(o / 2),
      h = l(s / 2),
      p = l(n / 2);
    switch (r) {
      case "XYZ":
        ((this._x = m * c * u + d * h * p),
          (this._y = d * h * u - m * c * p),
          (this._z = d * c * p + m * h * u),
          (this._w = d * c * u - m * h * p));
        break;
      case "YXZ":
        ((this._x = m * c * u + d * h * p),
          (this._y = d * h * u - m * c * p),
          (this._z = d * c * p - m * h * u),
          (this._w = d * c * u + m * h * p));
        break;
      case "ZXY":
        ((this._x = m * c * u - d * h * p),
          (this._y = d * h * u + m * c * p),
          (this._z = d * c * p + m * h * u),
          (this._w = d * c * u - m * h * p));
        break;
      case "ZYX":
        ((this._x = m * c * u - d * h * p),
          (this._y = d * h * u + m * c * p),
          (this._z = d * c * p - m * h * u),
          (this._w = d * c * u + m * h * p));
        break;
      case "YZX":
        ((this._x = m * c * u + d * h * p),
          (this._y = d * h * u + m * c * p),
          (this._z = d * c * p - m * h * u),
          (this._w = d * c * u - m * h * p));
        break;
      case "XZY":
        ((this._x = m * c * u - d * h * p),
          (this._y = d * h * u - m * c * p),
          (this._z = d * c * p + m * h * u),
          (this._w = d * c * u + m * h * p));
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + r);
    }
    return (a === !0 && this._onChangeCallback(), this);
  }
  setFromAxisAngle(e, a) {
    const o = a / 2,
      s = Math.sin(o);
    return (
      (this._x = e.x * s),
      (this._y = e.y * s),
      (this._z = e.z * s),
      (this._w = Math.cos(o)),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(e) {
    const a = e.elements,
      o = a[0],
      s = a[4],
      n = a[8],
      r = a[1],
      i = a[5],
      l = a[9],
      d = a[2],
      c = a[6],
      u = a[10],
      m = o + i + u;
    if (m > 0) {
      const h = 0.5 / Math.sqrt(m + 1);
      ((this._w = 0.25 / h), (this._x = (c - l) * h), (this._y = (n - d) * h), (this._z = (r - s) * h));
    } else if (o > i && o > u) {
      const h = 2 * Math.sqrt(1 + o - i - u);
      ((this._w = (c - l) / h), (this._x = 0.25 * h), (this._y = (s + r) / h), (this._z = (n + d) / h));
    } else if (i > u) {
      const h = 2 * Math.sqrt(1 + i - o - u);
      ((this._w = (n - d) / h), (this._x = (s + r) / h), (this._y = 0.25 * h), (this._z = (l + c) / h));
    } else {
      const h = 2 * Math.sqrt(1 + u - o - i);
      ((this._w = (r - s) / h), (this._x = (n + d) / h), (this._y = (l + c) / h), (this._z = 0.25 * h));
    }
    return (this._onChangeCallback(), this);
  }
  setFromUnitVectors(e, a) {
    let o = e.dot(a) + 1;
    return (
      o < Number.EPSILON
        ? ((o = 0),
          Math.abs(e.x) > Math.abs(e.z)
            ? ((this._x = -e.y), (this._y = e.x), (this._z = 0), (this._w = o))
            : ((this._x = 0), (this._y = -e.z), (this._z = e.y), (this._w = o)))
        : ((this._x = e.y * a.z - e.z * a.y),
          (this._y = e.z * a.x - e.x * a.z),
          (this._z = e.x * a.y - e.y * a.x),
          (this._w = o)),
      this.normalize()
    );
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Ua(this.dot(e), -1, 1)));
  }
  rotateTowards(e, a) {
    const o = this.angleTo(e);
    if (o === 0) return this;
    const s = Math.min(1, a / o);
    return (this.slerp(e, s), this);
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return ((this._x *= -1), (this._y *= -1), (this._z *= -1), this._onChangeCallback(), this);
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return (
      e === 0
        ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
        : ((e = 1 / e),
          (this._x = this._x * e),
          (this._y = this._y * e),
          (this._z = this._z * e),
          (this._w = this._w * e)),
      this._onChangeCallback(),
      this
    );
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, a) {
    const o = e._x,
      s = e._y,
      n = e._z,
      r = e._w,
      i = a._x,
      l = a._y,
      d = a._z,
      c = a._w;
    return (
      (this._x = o * c + r * i + s * d - n * l),
      (this._y = s * c + r * l + n * i - o * d),
      (this._z = n * c + r * d + o * l - s * i),
      (this._w = r * c - o * i - s * l - n * d),
      this._onChangeCallback(),
      this
    );
  }
  slerp(e, a) {
    if (a === 0) return this;
    if (a === 1) return this.copy(e);
    const o = this._x,
      s = this._y,
      n = this._z,
      r = this._w;
    let i = r * e._w + o * e._x + s * e._y + n * e._z;
    if (
      (i < 0
        ? ((this._w = -e._w), (this._x = -e._x), (this._y = -e._y), (this._z = -e._z), (i = -i))
        : this.copy(e),
      i >= 1)
    )
      return ((this._w = r), (this._x = o), (this._y = s), (this._z = n), this);
    const l = 1 - i * i;
    if (l <= Number.EPSILON) {
      const h = 1 - a;
      return (
        (this._w = h * r + a * this._w),
        (this._x = h * o + a * this._x),
        (this._y = h * s + a * this._y),
        (this._z = h * n + a * this._z),
        this.normalize(),
        this
      );
    }
    const d = Math.sqrt(l),
      c = Math.atan2(d, i),
      u = Math.sin((1 - a) * c) / d,
      m = Math.sin(a * c) / d;
    return (
      (this._w = r * u + this._w * m),
      (this._x = o * u + this._x * m),
      (this._y = s * u + this._y * m),
      (this._z = n * u + this._z * m),
      this._onChangeCallback(),
      this
    );
  }
  slerpQuaternions(e, a, o) {
    return this.copy(e).slerp(a, o);
  }
  random() {
    const e = 2 * Math.PI * Math.random(),
      a = 2 * Math.PI * Math.random(),
      o = Math.random(),
      s = Math.sqrt(1 - o),
      n = Math.sqrt(o);
    return this.set(s * Math.sin(e), s * Math.cos(e), n * Math.sin(a), n * Math.cos(a));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, a = 0) {
    return (
      (this._x = e[a]),
      (this._y = e[a + 1]),
      (this._z = e[a + 2]),
      (this._w = e[a + 3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(e = [], a = 0) {
    return ((e[a] = this._x), (e[a + 1] = this._y), (e[a + 2] = this._z), (e[a + 3] = this._w), e);
  }
  fromBufferAttribute(e, a) {
    return (
      (this._x = e.getX(a)),
      (this._y = e.getY(a)),
      (this._z = e.getZ(a)),
      (this._w = e.getW(a)),
      this._onChangeCallback(),
      this
    );
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return ((this._onChangeCallback = e), this);
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    (yield this._x, yield this._y, yield this._z, yield this._w);
  }
}
class Vector3 {
  constructor(e = 0, a = 0, o = 0) {
    ((Vector3.prototype.isVector3 = !0), (this.x = e), (this.y = a), (this.z = o));
  }
  set(e, a, o) {
    return (o === void 0 && (o = this.z), (this.x = e), (this.y = a), (this.z = o), this);
  }
  setScalar(e) {
    return ((this.x = e), (this.y = e), (this.z = e), this);
  }
  setX(e) {
    return ((this.x = e), this);
  }
  setY(e) {
    return ((this.y = e), this);
  }
  setZ(e) {
    return ((this.z = e), this);
  }
  setComponent(e, a) {
    switch (e) {
      case 0:
        this.x = a;
        break;
      case 1:
        this.y = a;
        break;
      case 2:
        this.z = a;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return ((this.x = e.x), (this.y = e.y), (this.z = e.z), this);
  }
  add(e) {
    return ((this.x += e.x), (this.y += e.y), (this.z += e.z), this);
  }
  addScalar(e) {
    return ((this.x += e), (this.y += e), (this.z += e), this);
  }
  addVectors(e, a) {
    return ((this.x = e.x + a.x), (this.y = e.y + a.y), (this.z = e.z + a.z), this);
  }
  addScaledVector(e, a) {
    return ((this.x += e.x * a), (this.y += e.y * a), (this.z += e.z * a), this);
  }
  sub(e) {
    return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), this);
  }
  subScalar(e) {
    return ((this.x -= e), (this.y -= e), (this.z -= e), this);
  }
  subVectors(e, a) {
    return ((this.x = e.x - a.x), (this.y = e.y - a.y), (this.z = e.z - a.z), this);
  }
  multiply(e) {
    return ((this.x *= e.x), (this.y *= e.y), (this.z *= e.z), this);
  }
  multiplyScalar(e) {
    return ((this.x *= e), (this.y *= e), (this.z *= e), this);
  }
  multiplyVectors(e, a) {
    return ((this.x = e.x * a.x), (this.y = e.y * a.y), (this.z = e.z * a.z), this);
  }
  applyEuler(e) {
    return this.applyQuaternion(kx.setFromEuler(e));
  }
  applyAxisAngle(e, a) {
    return this.applyQuaternion(kx.setFromAxisAngle(e, a));
  }
  applyMatrix3(e) {
    const a = this.x,
      o = this.y,
      s = this.z,
      n = e.elements;
    return (
      (this.x = n[0] * a + n[3] * o + n[6] * s),
      (this.y = n[1] * a + n[4] * o + n[7] * s),
      (this.z = n[2] * a + n[5] * o + n[8] * s),
      this
    );
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const a = this.x,
      o = this.y,
      s = this.z,
      n = e.elements,
      r = 1 / (n[3] * a + n[7] * o + n[11] * s + n[15]);
    return (
      (this.x = (n[0] * a + n[4] * o + n[8] * s + n[12]) * r),
      (this.y = (n[1] * a + n[5] * o + n[9] * s + n[13]) * r),
      (this.z = (n[2] * a + n[6] * o + n[10] * s + n[14]) * r),
      this
    );
  }
  applyQuaternion(e) {
    const a = this.x,
      o = this.y,
      s = this.z,
      n = e.x,
      r = e.y,
      i = e.z,
      l = e.w,
      d = 2 * (r * s - i * o),
      c = 2 * (i * a - n * s),
      u = 2 * (n * o - r * a);
    return (
      (this.x = a + l * d + r * u - i * c),
      (this.y = o + l * c + i * d - n * u),
      (this.z = s + l * u + n * c - r * d),
      this
    );
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const a = this.x,
      o = this.y,
      s = this.z,
      n = e.elements;
    return (
      (this.x = n[0] * a + n[4] * o + n[8] * s),
      (this.y = n[1] * a + n[5] * o + n[9] * s),
      (this.z = n[2] * a + n[6] * o + n[10] * s),
      this.normalize()
    );
  }
  divide(e) {
    return ((this.x /= e.x), (this.y /= e.y), (this.z /= e.z), this);
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return (
      (this.x = Math.min(this.x, e.x)),
      (this.y = Math.min(this.y, e.y)),
      (this.z = Math.min(this.z, e.z)),
      this
    );
  }
  max(e) {
    return (
      (this.x = Math.max(this.x, e.x)),
      (this.y = Math.max(this.y, e.y)),
      (this.z = Math.max(this.z, e.z)),
      this
    );
  }
  clamp(e, a) {
    return (
      (this.x = Ua(this.x, e.x, a.x)),
      (this.y = Ua(this.y, e.y, a.y)),
      (this.z = Ua(this.z, e.z, a.z)),
      this
    );
  }
  clampScalar(e, a) {
    return ((this.x = Ua(this.x, e, a)), (this.y = Ua(this.y, e, a)), (this.z = Ua(this.z, e, a)), this);
  }
  clampLength(e, a) {
    const o = this.length();
    return this.divideScalar(o || 1).multiplyScalar(Ua(o, e, a));
  }
  floor() {
    return (
      (this.x = Math.floor(this.x)),
      (this.y = Math.floor(this.y)),
      (this.z = Math.floor(this.z)),
      this
    );
  }
  ceil() {
    return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), (this.z = Math.ceil(this.z)), this);
  }
  round() {
    return (
      (this.x = Math.round(this.x)),
      (this.y = Math.round(this.y)),
      (this.z = Math.round(this.z)),
      this
    );
  }
  roundToZero() {
    return (
      (this.x = Math.trunc(this.x)),
      (this.y = Math.trunc(this.y)),
      (this.z = Math.trunc(this.z)),
      this
    );
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, a) {
    return (
      (this.x += (e.x - this.x) * a),
      (this.y += (e.y - this.y) * a),
      (this.z += (e.z - this.z) * a),
      this
    );
  }
  lerpVectors(e, a, o) {
    return (
      (this.x = e.x + (a.x - e.x) * o),
      (this.y = e.y + (a.y - e.y) * o),
      (this.z = e.z + (a.z - e.z) * o),
      this
    );
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, a) {
    const o = e.x,
      s = e.y,
      n = e.z,
      r = a.x,
      i = a.y,
      l = a.z;
    return ((this.x = s * l - n * i), (this.y = n * r - o * l), (this.z = o * i - s * r), this);
  }
  projectOnVector(e) {
    const a = e.lengthSq();
    if (a === 0) return this.set(0, 0, 0);
    const o = e.dot(this) / a;
    return this.copy(e).multiplyScalar(o);
  }
  projectOnPlane(e) {
    return (Ig.copy(this).projectOnVector(e), this.sub(Ig));
  }
  reflect(e) {
    return this.sub(Ig.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const a = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (a === 0) return Math.PI / 2;
    const o = this.dot(e) / a;
    return Math.acos(Ua(o, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const a = this.x - e.x,
      o = this.y - e.y,
      s = this.z - e.z;
    return a * a + o * o + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, a, o) {
    const s = Math.sin(a) * e;
    return ((this.x = s * Math.sin(o)), (this.y = Math.cos(a) * e), (this.z = s * Math.cos(o)), this);
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, a, o) {
    return ((this.x = e * Math.sin(a)), (this.y = o), (this.z = e * Math.cos(a)), this);
  }
  setFromMatrixPosition(e) {
    const a = e.elements;
    return ((this.x = a[12]), (this.y = a[13]), (this.z = a[14]), this);
  }
  setFromMatrixScale(e) {
    const a = this.setFromMatrixColumn(e, 0).length(),
      o = this.setFromMatrixColumn(e, 1).length(),
      s = this.setFromMatrixColumn(e, 2).length();
    return ((this.x = a), (this.y = o), (this.z = s), this);
  }
  setFromMatrixColumn(e, a) {
    return this.fromArray(e.elements, a * 4);
  }
  setFromMatrix3Column(e, a) {
    return this.fromArray(e.elements, a * 3);
  }
  setFromEuler(e) {
    return ((this.x = e._x), (this.y = e._y), (this.z = e._z), this);
  }
  setFromColor(e) {
    return ((this.x = e.r), (this.y = e.g), (this.z = e.b), this);
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, a = 0) {
    return ((this.x = e[a]), (this.y = e[a + 1]), (this.z = e[a + 2]), this);
  }
  toArray(e = [], a = 0) {
    return ((e[a] = this.x), (e[a + 1] = this.y), (e[a + 2] = this.z), e);
  }
  fromBufferAttribute(e, a) {
    return ((this.x = e.getX(a)), (this.y = e.getY(a)), (this.z = e.getZ(a)), this);
  }
  random() {
    return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), this);
  }
  randomDirection() {
    const e = Math.random() * Math.PI * 2,
      a = Math.random() * 2 - 1,
      o = Math.sqrt(1 - a * a);
    return ((this.x = o * Math.cos(e)), (this.y = a), (this.z = o * Math.sin(e)), this);
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y, yield this.z);
  }
}
const Ig = new Vector3();
const kx = new Quaternion();
class Box3 {
  constructor(e = new Vector3(1 / 0, 1 / 0, 1 / 0), a = new Vector3(-1 / 0, -1 / 0, -1 / 0)) {
    ((this.isBox3 = !0), (this.min = e), (this.max = a));
  }
  set(e, a) {
    return (this.min.copy(e), this.max.copy(a), this);
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let a = 0, o = e.length; a < o; a += 3) this.expandByPoint(kn.fromArray(e, a));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let a = 0, o = e.count; a < o; a++) this.expandByPoint(kn.fromBufferAttribute(e, a));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let a = 0, o = e.length; a < o; a++) this.expandByPoint(e[a]);
    return this;
  }
  setFromCenterAndSize(e, a) {
    const o = kn.copy(a).multiplyScalar(0.5);
    return (this.min.copy(e).sub(o), this.max.copy(e).add(o), this);
  }
  setFromObject(e, a = !1) {
    return (this.makeEmpty(), this.expandByObject(e, a));
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return (this.min.copy(e.min), this.max.copy(e.max), this);
  }
  makeEmpty() {
    return (
      (this.min.x = this.min.y = this.min.z = 1 / 0),
      (this.max.x = this.max.y = this.max.z = -1 / 0),
      this
    );
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return (this.min.min(e), this.max.max(e), this);
  }
  expandByVector(e) {
    return (this.min.sub(e), this.max.add(e), this);
  }
  expandByScalar(e) {
    return (this.min.addScalar(-e), this.max.addScalar(e), this);
  }
  expandByObject(e, a = !1) {
    e.updateWorldMatrix(!1, !1);
    const o = e.geometry;
    if (o !== void 0) {
      const n = o.getAttribute("position");
      if (a === !0 && n !== void 0 && e.isInstancedMesh !== !0)
        for (let r = 0, i = n.count; r < i; r++)
          (e.isMesh === !0 ? e.getVertexPosition(r, kn) : kn.fromBufferAttribute(n, r),
            kn.applyMatrix4(e.matrixWorld),
            this.expandByPoint(kn));
      else
        (e.boundingBox !== void 0
          ? (e.boundingBox === null && e.computeBoundingBox(), qm.copy(e.boundingBox))
          : (o.boundingBox === null && o.computeBoundingBox(), qm.copy(o.boundingBox)),
          qm.applyMatrix4(e.matrixWorld),
          this.union(qm));
    }
    const s = e.children;
    for (let n = 0, r = s.length; n < r; n++) this.expandByObject(s[n], a);
    return this;
  }
  containsPoint(e) {
    return (
      e.x >= this.min.x &&
      e.x <= this.max.x &&
      e.y >= this.min.y &&
      e.y <= this.max.y &&
      e.z >= this.min.z &&
      e.z <= this.max.z
    );
  }
  containsBox(e) {
    return (
      this.min.x <= e.min.x &&
      e.max.x <= this.max.x &&
      this.min.y <= e.min.y &&
      e.max.y <= this.max.y &&
      this.min.z <= e.min.z &&
      e.max.z <= this.max.z
    );
  }
  getParameter(e, a) {
    return a.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
      (e.z - this.min.z) / (this.max.z - this.min.z),
    );
  }
  intersectsBox(e) {
    return (
      e.max.x >= this.min.x &&
      e.min.x <= this.max.x &&
      e.max.y >= this.min.y &&
      e.min.y <= this.max.y &&
      e.max.z >= this.min.z &&
      e.min.z <= this.max.z
    );
  }
  intersectsSphere(e) {
    return (this.clampPoint(e.center, kn), kn.distanceToSquared(e.center) <= e.radius * e.radius);
  }
  intersectsPlane(e) {
    let a, o;
    return (
      e.normal.x > 0
        ? ((a = e.normal.x * this.min.x), (o = e.normal.x * this.max.x))
        : ((a = e.normal.x * this.max.x), (o = e.normal.x * this.min.x)),
      e.normal.y > 0
        ? ((a += e.normal.y * this.min.y), (o += e.normal.y * this.max.y))
        : ((a += e.normal.y * this.max.y), (o += e.normal.y * this.min.y)),
      e.normal.z > 0
        ? ((a += e.normal.z * this.min.z), (o += e.normal.z * this.max.z))
        : ((a += e.normal.z * this.max.z), (o += e.normal.z * this.min.z)),
      a <= -e.constant && o >= -e.constant
    );
  }
  intersectsTriangle(e) {
    if (this.isEmpty()) return !1;
    (this.getCenter(Ac),
      Lm.subVectors(this.max, Ac),
      ql.subVectors(e.a, Ac),
      Ll.subVectors(e.b, Ac),
      Dl.subVectors(e.c, Ac),
      Kr.subVectors(Ll, ql),
      $r.subVectors(Dl, Ll),
      qi.subVectors(ql, Dl));
    let a = [
      0,
      -Kr.z,
      Kr.y,
      0,
      -$r.z,
      $r.y,
      0,
      -qi.z,
      qi.y,
      Kr.z,
      0,
      -Kr.x,
      $r.z,
      0,
      -$r.x,
      qi.z,
      0,
      -qi.x,
      -Kr.y,
      Kr.x,
      0,
      -$r.y,
      $r.x,
      0,
      -qi.y,
      qi.x,
      0,
    ];
    return !Hg(a, ql, Ll, Dl, Lm) || ((a = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !Hg(a, ql, Ll, Dl, Lm))
      ? !1
      : (Dm.crossVectors(Kr, $r), (a = [Dm.x, Dm.y, Dm.z]), Hg(a, ql, Ll, Dl, Lm));
  }
  clampPoint(e, a) {
    return a.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, kn).distanceTo(e);
  }
  getBoundingSphere(e) {
    return (
      this.isEmpty()
        ? e.makeEmpty()
        : (this.getCenter(e.center), (e.radius = this.getSize(kn).length() * 0.5)),
      e
    );
  }
  intersect(e) {
    return (this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this);
  }
  union(e) {
    return (this.min.min(e.min), this.max.max(e.max), this);
  }
  applyMatrix4(e) {
    return this.isEmpty()
      ? this
      : (hr[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e),
        hr[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
        hr[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e),
        hr[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e),
        hr[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e),
        hr[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e),
        hr[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
        hr[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e),
        this.setFromPoints(hr),
        this);
  }
  translate(e) {
    return (this.min.add(e), this.max.add(e), this);
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
}
const hr = [
  new Vector3(),
  new Vector3(),
  new Vector3(),
  new Vector3(),
  new Vector3(),
  new Vector3(),
  new Vector3(),
  new Vector3(),
];
const kn = new Vector3();
const qm = new Box3();
const ql = new Vector3();
const Ll = new Vector3();
const Dl = new Vector3();
const Kr = new Vector3();
const $r = new Vector3();
const qi = new Vector3();
const Ac = new Vector3();
const Lm = new Vector3();
const Dm = new Vector3();
const Li = new Vector3();
function Hg(t, e, a, o, s) {
  for (let n = 0, r = t.length - 3; n <= r; n += 3) {
    Li.fromArray(t, n);
    const i = s.x * Math.abs(Li.x) + s.y * Math.abs(Li.y) + s.z * Math.abs(Li.z),
      l = e.dot(Li),
      d = a.dot(Li),
      c = o.dot(Li);
    if (Math.max(-Math.max(l, d, c), Math.min(l, d, c)) > i) return !1;
  }
  return !0;
}
const hF = new Box3();
const Ec = new Vector3();
const Ng = new Vector3();
class Sphere {
  constructor(e = new Vector3(), a = -1) {
    ((this.isSphere = !0), (this.center = e), (this.radius = a));
  }
  set(e, a) {
    return (this.center.copy(e), (this.radius = a), this);
  }
  setFromPoints(e, a) {
    const o = this.center;
    a !== void 0 ? o.copy(a) : hF.setFromPoints(e).getCenter(o);
    let s = 0;
    for (let n = 0, r = e.length; n < r; n++) s = Math.max(s, o.distanceToSquared(e[n]));
    return ((this.radius = Math.sqrt(s)), this);
  }
  copy(e) {
    return (this.center.copy(e.center), (this.radius = e.radius), this);
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return (this.center.set(0, 0, 0), (this.radius = -1), this);
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    const a = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= a * a;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, a) {
    const o = this.center.distanceToSquared(e);
    return (
      a.copy(e),
      o > this.radius * this.radius &&
        (a.sub(this.center).normalize(), a.multiplyScalar(this.radius).add(this.center)),
      a
    );
  }
  getBoundingBox(e) {
    return this.isEmpty()
      ? (e.makeEmpty(), e)
      : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return (this.center.applyMatrix4(e), (this.radius = this.radius * e.getMaxScaleOnAxis()), this);
  }
  translate(e) {
    return (this.center.add(e), this);
  }
  expandByPoint(e) {
    if (this.isEmpty()) return (this.center.copy(e), (this.radius = 0), this);
    Ec.subVectors(e, this.center);
    const a = Ec.lengthSq();
    if (a > this.radius * this.radius) {
      const o = Math.sqrt(a),
        s = (o - this.radius) * 0.5;
      (this.center.addScaledVector(Ec, s / o), (this.radius += s));
    }
    return this;
  }
  union(e) {
    return e.isEmpty()
      ? this
      : this.isEmpty()
        ? (this.copy(e), this)
        : (this.center.equals(e.center) === !0
            ? (this.radius = Math.max(this.radius, e.radius))
            : (Ng.subVectors(e.center, this.center).setLength(e.radius),
              this.expandByPoint(Ec.copy(e.center).add(Ng)),
              this.expandByPoint(Ec.copy(e.center).sub(Ng))),
          this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const pr = new Vector3();
const Gg = new Vector3();
const Fm = new Vector3();
const Yr = new Vector3();
const Og = new Vector3();
const Bm = new Vector3();
const Vg = new Vector3();
class QA {
  constructor(e = new Vector3(), a = new Vector3(0, 0, -1)) {
    ((this.origin = e), (this.direction = a));
  }
  set(e, a) {
    return (this.origin.copy(e), this.direction.copy(a), this);
  }
  copy(e) {
    return (this.origin.copy(e.origin), this.direction.copy(e.direction), this);
  }
  at(e, a) {
    return a.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return (this.direction.copy(e).sub(this.origin).normalize(), this);
  }
  recast(e) {
    return (this.origin.copy(this.at(e, pr)), this);
  }
  closestPointToPoint(e, a) {
    a.subVectors(e, this.origin);
    const o = a.dot(this.direction);
    return o < 0 ? a.copy(this.origin) : a.copy(this.origin).addScaledVector(this.direction, o);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const a = pr.subVectors(e, this.origin).dot(this.direction);
    return a < 0
      ? this.origin.distanceToSquared(e)
      : (pr.copy(this.origin).addScaledVector(this.direction, a), pr.distanceToSquared(e));
  }
  distanceSqToSegment(e, a, o, s) {
    (Gg.copy(e).add(a).multiplyScalar(0.5), Fm.copy(a).sub(e).normalize(), Yr.copy(this.origin).sub(Gg));
    const n = e.distanceTo(a) * 0.5,
      r = -this.direction.dot(Fm),
      i = Yr.dot(this.direction),
      l = -Yr.dot(Fm),
      d = Yr.lengthSq(),
      c = Math.abs(1 - r * r);
    let u, m, h, p;
    if (c > 0)
      if (((u = r * l - i), (m = r * i - l), (p = n * c), u >= 0))
        if (m >= -p)
          if (m <= p) {
            const f = 1 / c;
            ((u *= f), (m *= f), (h = u * (u + r * m + 2 * i) + m * (r * u + m + 2 * l) + d));
          } else ((m = n), (u = Math.max(0, -(r * m + i))), (h = -u * u + m * (m + 2 * l) + d));
        else ((m = -n), (u = Math.max(0, -(r * m + i))), (h = -u * u + m * (m + 2 * l) + d));
      else
        m <= -p
          ? ((u = Math.max(0, -(-r * n + i))),
            (m = u > 0 ? -n : Math.min(Math.max(-n, -l), n)),
            (h = -u * u + m * (m + 2 * l) + d))
          : m <= p
            ? ((u = 0), (m = Math.min(Math.max(-n, -l), n)), (h = m * (m + 2 * l) + d))
            : ((u = Math.max(0, -(r * n + i))),
              (m = u > 0 ? n : Math.min(Math.max(-n, -l), n)),
              (h = -u * u + m * (m + 2 * l) + d));
    else ((m = r > 0 ? -n : n), (u = Math.max(0, -(r * m + i))), (h = -u * u + m * (m + 2 * l) + d));
    return (
      o && o.copy(this.origin).addScaledVector(this.direction, u),
      s && s.copy(Gg).addScaledVector(Fm, m),
      h
    );
  }
  intersectSphere(e, a) {
    pr.subVectors(e.center, this.origin);
    const o = pr.dot(this.direction),
      s = pr.dot(pr) - o * o,
      n = e.radius * e.radius;
    if (s > n) return null;
    const r = Math.sqrt(n - s),
      i = o - r,
      l = o + r;
    return l < 0 ? null : i < 0 ? this.at(l, a) : this.at(i, a);
  }
  intersectsSphere(e) {
    return this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const a = e.normal.dot(this.direction);
    if (a === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const o = -(this.origin.dot(e.normal) + e.constant) / a;
    return o >= 0 ? o : null;
  }
  intersectPlane(e, a) {
    const o = this.distanceToPlane(e);
    return o === null ? null : this.at(o, a);
  }
  intersectsPlane(e) {
    const a = e.distanceToPoint(this.origin);
    return a === 0 || e.normal.dot(this.direction) * a < 0;
  }
  intersectBox(e, a) {
    let o, s, n, r, i, l;
    const d = 1 / this.direction.x,
      c = 1 / this.direction.y,
      u = 1 / this.direction.z,
      m = this.origin;
    return (
      d >= 0
        ? ((o = (e.min.x - m.x) * d), (s = (e.max.x - m.x) * d))
        : ((o = (e.max.x - m.x) * d), (s = (e.min.x - m.x) * d)),
      c >= 0
        ? ((n = (e.min.y - m.y) * c), (r = (e.max.y - m.y) * c))
        : ((n = (e.max.y - m.y) * c), (r = (e.min.y - m.y) * c)),
      o > r ||
      n > s ||
      ((n > o || isNaN(o)) && (o = n),
      (r < s || isNaN(s)) && (s = r),
      u >= 0
        ? ((i = (e.min.z - m.z) * u), (l = (e.max.z - m.z) * u))
        : ((i = (e.max.z - m.z) * u), (l = (e.min.z - m.z) * u)),
      o > l || i > s) ||
      ((i > o || o !== o) && (o = i), (l < s || s !== s) && (s = l), s < 0)
        ? null
        : this.at(o >= 0 ? o : s, a)
    );
  }
  intersectsBox(e) {
    return this.intersectBox(e, pr) !== null;
  }
  intersectTriangle(e, a, o, s, n) {
    (Og.subVectors(a, e), Bm.subVectors(o, e), Vg.crossVectors(Og, Bm));
    let r = this.direction.dot(Vg),
      i;
    if (r > 0) {
      if (s) return null;
      i = 1;
    } else if (r < 0) ((i = -1), (r = -r));
    else return null;
    Yr.subVectors(this.origin, e);
    const l = i * this.direction.dot(Bm.crossVectors(Yr, Bm));
    if (l < 0) return null;
    const d = i * this.direction.dot(Og.cross(Yr));
    if (d < 0 || l + d > r) return null;
    const c = -i * Yr.dot(Vg);
    return c < 0 ? null : this.at(c / r, n);
  }
  applyMatrix4(e) {
    return (this.origin.applyMatrix4(e), this.direction.transformDirection(e), this);
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Matrix4 {
  constructor(e, a, o, s, n, r, i, l, d, c, u, m, h, p, f, v) {
    ((Matrix4.prototype.isMatrix4 = !0),
      (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
      e !== void 0 && this.set(e, a, o, s, n, r, i, l, d, c, u, m, h, p, f, v));
  }
  set(e, a, o, s, n, r, i, l, d, c, u, m, h, p, f, v) {
    const g = this.elements;
    return (
      (g[0] = e),
      (g[4] = a),
      (g[8] = o),
      (g[12] = s),
      (g[1] = n),
      (g[5] = r),
      (g[9] = i),
      (g[13] = l),
      (g[2] = d),
      (g[6] = c),
      (g[10] = u),
      (g[14] = m),
      (g[3] = h),
      (g[7] = p),
      (g[11] = f),
      (g[15] = v),
      this
    );
  }
  identity() {
    return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
  }
  clone() {
    return new Matrix4().fromArray(this.elements);
  }
  copy(e) {
    const a = this.elements,
      o = e.elements;
    return (
      (a[0] = o[0]),
      (a[1] = o[1]),
      (a[2] = o[2]),
      (a[3] = o[3]),
      (a[4] = o[4]),
      (a[5] = o[5]),
      (a[6] = o[6]),
      (a[7] = o[7]),
      (a[8] = o[8]),
      (a[9] = o[9]),
      (a[10] = o[10]),
      (a[11] = o[11]),
      (a[12] = o[12]),
      (a[13] = o[13]),
      (a[14] = o[14]),
      (a[15] = o[15]),
      this
    );
  }
  copyPosition(e) {
    const a = this.elements,
      o = e.elements;
    return ((a[12] = o[12]), (a[13] = o[13]), (a[14] = o[14]), this);
  }
  setFromMatrix3(e) {
    const a = e.elements;
    return (this.set(a[0], a[3], a[6], 0, a[1], a[4], a[7], 0, a[2], a[5], a[8], 0, 0, 0, 0, 1), this);
  }
  extractBasis(e, a, o) {
    return (
      e.setFromMatrixColumn(this, 0),
      a.setFromMatrixColumn(this, 1),
      o.setFromMatrixColumn(this, 2),
      this
    );
  }
  makeBasis(e, a, o) {
    return (this.set(e.x, a.x, o.x, 0, e.y, a.y, o.y, 0, e.z, a.z, o.z, 0, 0, 0, 0, 1), this);
  }
  extractRotation(e) {
    const a = this.elements,
      o = e.elements,
      s = 1 / Fl.setFromMatrixColumn(e, 0).length(),
      n = 1 / Fl.setFromMatrixColumn(e, 1).length(),
      r = 1 / Fl.setFromMatrixColumn(e, 2).length();
    return (
      (a[0] = o[0] * s),
      (a[1] = o[1] * s),
      (a[2] = o[2] * s),
      (a[3] = 0),
      (a[4] = o[4] * n),
      (a[5] = o[5] * n),
      (a[6] = o[6] * n),
      (a[7] = 0),
      (a[8] = o[8] * r),
      (a[9] = o[9] * r),
      (a[10] = o[10] * r),
      (a[11] = 0),
      (a[12] = 0),
      (a[13] = 0),
      (a[14] = 0),
      (a[15] = 1),
      this
    );
  }
  makeRotationFromEuler(e) {
    const a = this.elements,
      o = e.x,
      s = e.y,
      n = e.z,
      r = Math.cos(o),
      i = Math.sin(o),
      l = Math.cos(s),
      d = Math.sin(s),
      c = Math.cos(n),
      u = Math.sin(n);
    if (e.order === "XYZ") {
      const m = r * c,
        h = r * u,
        p = i * c,
        f = i * u;
      ((a[0] = l * c),
        (a[4] = -l * u),
        (a[8] = d),
        (a[1] = h + p * d),
        (a[5] = m - f * d),
        (a[9] = -i * l),
        (a[2] = f - m * d),
        (a[6] = p + h * d),
        (a[10] = r * l));
    } else if (e.order === "YXZ") {
      const m = l * c,
        h = l * u,
        p = d * c,
        f = d * u;
      ((a[0] = m + f * i),
        (a[4] = p * i - h),
        (a[8] = r * d),
        (a[1] = r * u),
        (a[5] = r * c),
        (a[9] = -i),
        (a[2] = h * i - p),
        (a[6] = f + m * i),
        (a[10] = r * l));
    } else if (e.order === "ZXY") {
      const m = l * c,
        h = l * u,
        p = d * c,
        f = d * u;
      ((a[0] = m - f * i),
        (a[4] = -r * u),
        (a[8] = p + h * i),
        (a[1] = h + p * i),
        (a[5] = r * c),
        (a[9] = f - m * i),
        (a[2] = -r * d),
        (a[6] = i),
        (a[10] = r * l));
    } else if (e.order === "ZYX") {
      const m = r * c,
        h = r * u,
        p = i * c,
        f = i * u;
      ((a[0] = l * c),
        (a[4] = p * d - h),
        (a[8] = m * d + f),
        (a[1] = l * u),
        (a[5] = f * d + m),
        (a[9] = h * d - p),
        (a[2] = -d),
        (a[6] = i * l),
        (a[10] = r * l));
    } else if (e.order === "YZX") {
      const m = r * l,
        h = r * d,
        p = i * l,
        f = i * d;
      ((a[0] = l * c),
        (a[4] = f - m * u),
        (a[8] = p * u + h),
        (a[1] = u),
        (a[5] = r * c),
        (a[9] = -i * c),
        (a[2] = -d * c),
        (a[6] = h * u + p),
        (a[10] = m - f * u));
    } else if (e.order === "XZY") {
      const m = r * l,
        h = r * d,
        p = i * l,
        f = i * d;
      ((a[0] = l * c),
        (a[4] = -u),
        (a[8] = d * c),
        (a[1] = m * u + f),
        (a[5] = r * c),
        (a[9] = h * u - p),
        (a[2] = p * u - h),
        (a[6] = i * c),
        (a[10] = f * u + m));
    }
    return ((a[3] = 0), (a[7] = 0), (a[11] = 0), (a[12] = 0), (a[13] = 0), (a[14] = 0), (a[15] = 1), this);
  }
  makeRotationFromQuaternion(e) {
    return this.compose(pF, e, fF);
  }
  lookAt(e, a, o) {
    const s = this.elements;
    return (
      Vs.subVectors(e, a),
      Vs.lengthSq() === 0 && (Vs.z = 1),
      Vs.normalize(),
      Xr.crossVectors(o, Vs),
      Xr.lengthSq() === 0 &&
        (Math.abs(o.z) === 1 ? (Vs.x += 1e-4) : (Vs.z += 1e-4), Vs.normalize(), Xr.crossVectors(o, Vs)),
      Xr.normalize(),
      jm.crossVectors(Vs, Xr),
      (s[0] = Xr.x),
      (s[4] = jm.x),
      (s[8] = Vs.x),
      (s[1] = Xr.y),
      (s[5] = jm.y),
      (s[9] = Vs.y),
      (s[2] = Xr.z),
      (s[6] = jm.z),
      (s[10] = Vs.z),
      this
    );
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, a) {
    const o = e.elements,
      s = a.elements,
      n = this.elements,
      r = o[0],
      i = o[4],
      l = o[8],
      d = o[12],
      c = o[1],
      u = o[5],
      m = o[9],
      h = o[13],
      p = o[2],
      f = o[6],
      v = o[10],
      g = o[14],
      b = o[3],
      x = o[7],
      y = o[11],
      M = o[15],
      w = s[0],
      C = s[4],
      E = s[8],
      A = s[12],
      S = s[1],
      k = s[5],
      q = s[9],
      R = s[13],
      I = s[2],
      H = s[6],
      j = s[10],
      G = s[14],
      N = s[3],
      W = s[7],
      ne = s[11],
      pe = s[15];
    return (
      (n[0] = r * w + i * S + l * I + d * N),
      (n[4] = r * C + i * k + l * H + d * W),
      (n[8] = r * E + i * q + l * j + d * ne),
      (n[12] = r * A + i * R + l * G + d * pe),
      (n[1] = c * w + u * S + m * I + h * N),
      (n[5] = c * C + u * k + m * H + h * W),
      (n[9] = c * E + u * q + m * j + h * ne),
      (n[13] = c * A + u * R + m * G + h * pe),
      (n[2] = p * w + f * S + v * I + g * N),
      (n[6] = p * C + f * k + v * H + g * W),
      (n[10] = p * E + f * q + v * j + g * ne),
      (n[14] = p * A + f * R + v * G + g * pe),
      (n[3] = b * w + x * S + y * I + M * N),
      (n[7] = b * C + x * k + y * H + M * W),
      (n[11] = b * E + x * q + y * j + M * ne),
      (n[15] = b * A + x * R + y * G + M * pe),
      this
    );
  }
  multiplyScalar(e) {
    const a = this.elements;
    return (
      (a[0] *= e),
      (a[4] *= e),
      (a[8] *= e),
      (a[12] *= e),
      (a[1] *= e),
      (a[5] *= e),
      (a[9] *= e),
      (a[13] *= e),
      (a[2] *= e),
      (a[6] *= e),
      (a[10] *= e),
      (a[14] *= e),
      (a[3] *= e),
      (a[7] *= e),
      (a[11] *= e),
      (a[15] *= e),
      this
    );
  }
  determinant() {
    const e = this.elements,
      a = e[0],
      o = e[4],
      s = e[8],
      n = e[12],
      r = e[1],
      i = e[5],
      l = e[9],
      d = e[13],
      c = e[2],
      u = e[6],
      m = e[10],
      h = e[14],
      p = e[3],
      f = e[7],
      v = e[11],
      g = e[15];
    return (
      p * (+n * l * u - s * d * u - n * i * m + o * d * m + s * i * h - o * l * h) +
      f * (+a * l * h - a * d * m + n * r * m - s * r * h + s * d * c - n * l * c) +
      v * (+a * d * u - a * i * h - n * r * u + o * r * h + n * i * c - o * d * c) +
      g * (-s * i * c - a * l * u + a * i * m + s * r * u - o * r * m + o * l * c)
    );
  }
  transpose() {
    const e = this.elements;
    let a;
    return (
      (a = e[1]),
      (e[1] = e[4]),
      (e[4] = a),
      (a = e[2]),
      (e[2] = e[8]),
      (e[8] = a),
      (a = e[6]),
      (e[6] = e[9]),
      (e[9] = a),
      (a = e[3]),
      (e[3] = e[12]),
      (e[12] = a),
      (a = e[7]),
      (e[7] = e[13]),
      (e[13] = a),
      (a = e[11]),
      (e[11] = e[14]),
      (e[14] = a),
      this
    );
  }
  setPosition(e, a, o) {
    const s = this.elements;
    return (
      e.isVector3 ? ((s[12] = e.x), (s[13] = e.y), (s[14] = e.z)) : ((s[12] = e), (s[13] = a), (s[14] = o)),
      this
    );
  }
  invert() {
    const e = this.elements,
      a = e[0],
      o = e[1],
      s = e[2],
      n = e[3],
      r = e[4],
      i = e[5],
      l = e[6],
      d = e[7],
      c = e[8],
      u = e[9],
      m = e[10],
      h = e[11],
      p = e[12],
      f = e[13],
      v = e[14],
      g = e[15],
      b = u * v * d - f * m * d + f * l * h - i * v * h - u * l * g + i * m * g,
      x = p * m * d - c * v * d - p * l * h + r * v * h + c * l * g - r * m * g,
      y = c * f * d - p * u * d + p * i * h - r * f * h - c * i * g + r * u * g,
      M = p * u * l - c * f * l - p * i * m + r * f * m + c * i * v - r * u * v,
      w = a * b + o * x + s * y + n * M;
    if (w === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const C = 1 / w;
    return (
      (e[0] = b * C),
      (e[1] = (f * m * n - u * v * n - f * s * h + o * v * h + u * s * g - o * m * g) * C),
      (e[2] = (i * v * n - f * l * n + f * s * d - o * v * d - i * s * g + o * l * g) * C),
      (e[3] = (u * l * n - i * m * n - u * s * d + o * m * d + i * s * h - o * l * h) * C),
      (e[4] = x * C),
      (e[5] = (c * v * n - p * m * n + p * s * h - a * v * h - c * s * g + a * m * g) * C),
      (e[6] = (p * l * n - r * v * n - p * s * d + a * v * d + r * s * g - a * l * g) * C),
      (e[7] = (r * m * n - c * l * n + c * s * d - a * m * d - r * s * h + a * l * h) * C),
      (e[8] = y * C),
      (e[9] = (p * u * n - c * f * n - p * o * h + a * f * h + c * o * g - a * u * g) * C),
      (e[10] = (r * f * n - p * i * n + p * o * d - a * f * d - r * o * g + a * i * g) * C),
      (e[11] = (c * i * n - r * u * n - c * o * d + a * u * d + r * o * h - a * i * h) * C),
      (e[12] = M * C),
      (e[13] = (c * f * s - p * u * s + p * o * m - a * f * m - c * o * v + a * u * v) * C),
      (e[14] = (p * i * s - r * f * s - p * o * l + a * f * l + r * o * v - a * i * v) * C),
      (e[15] = (r * u * s - c * i * s + c * o * l - a * u * l - r * o * m + a * i * m) * C),
      this
    );
  }
  scale(e) {
    const a = this.elements,
      o = e.x,
      s = e.y,
      n = e.z;
    return (
      (a[0] *= o),
      (a[4] *= s),
      (a[8] *= n),
      (a[1] *= o),
      (a[5] *= s),
      (a[9] *= n),
      (a[2] *= o),
      (a[6] *= s),
      (a[10] *= n),
      (a[3] *= o),
      (a[7] *= s),
      (a[11] *= n),
      this
    );
  }
  getMaxScaleOnAxis() {
    const e = this.elements,
      a = e[0] * e[0] + e[1] * e[1] + e[2] * e[2],
      o = e[4] * e[4] + e[5] * e[5] + e[6] * e[6],
      s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(a, o, s));
  }
  makeTranslation(e, a, o) {
    return (
      e.isVector3
        ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1)
        : this.set(1, 0, 0, e, 0, 1, 0, a, 0, 0, 1, o, 0, 0, 0, 1),
      this
    );
  }
  makeRotationX(e) {
    const a = Math.cos(e),
      o = Math.sin(e);
    return (this.set(1, 0, 0, 0, 0, a, -o, 0, 0, o, a, 0, 0, 0, 0, 1), this);
  }
  makeRotationY(e) {
    const a = Math.cos(e),
      o = Math.sin(e);
    return (this.set(a, 0, o, 0, 0, 1, 0, 0, -o, 0, a, 0, 0, 0, 0, 1), this);
  }
  makeRotationZ(e) {
    const a = Math.cos(e),
      o = Math.sin(e);
    return (this.set(a, -o, 0, 0, o, a, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
  }
  makeRotationAxis(e, a) {
    const o = Math.cos(a),
      s = Math.sin(a),
      n = 1 - o,
      r = e.x,
      i = e.y,
      l = e.z,
      d = n * r,
      c = n * i;
    return (
      this.set(
        d * r + o,
        d * i - s * l,
        d * l + s * i,
        0,
        d * i + s * l,
        c * i + o,
        c * l - s * r,
        0,
        d * l - s * i,
        c * l + s * r,
        n * l * l + o,
        0,
        0,
        0,
        0,
        1,
      ),
      this
    );
  }
  makeScale(e, a, o) {
    return (this.set(e, 0, 0, 0, 0, a, 0, 0, 0, 0, o, 0, 0, 0, 0, 1), this);
  }
  makeShear(e, a, o, s, n, r) {
    return (this.set(1, o, n, 0, e, 1, r, 0, a, s, 1, 0, 0, 0, 0, 1), this);
  }
  compose(e, a, o) {
    const s = this.elements,
      n = a._x,
      r = a._y,
      i = a._z,
      l = a._w,
      d = n + n,
      c = r + r,
      u = i + i,
      m = n * d,
      h = n * c,
      p = n * u,
      f = r * c,
      v = r * u,
      g = i * u,
      b = l * d,
      x = l * c,
      y = l * u,
      M = o.x,
      w = o.y,
      C = o.z;
    return (
      (s[0] = (1 - (f + g)) * M),
      (s[1] = (h + y) * M),
      (s[2] = (p - x) * M),
      (s[3] = 0),
      (s[4] = (h - y) * w),
      (s[5] = (1 - (m + g)) * w),
      (s[6] = (v + b) * w),
      (s[7] = 0),
      (s[8] = (p + x) * C),
      (s[9] = (v - b) * C),
      (s[10] = (1 - (m + f)) * C),
      (s[11] = 0),
      (s[12] = e.x),
      (s[13] = e.y),
      (s[14] = e.z),
      (s[15] = 1),
      this
    );
  }
  decompose(e, a, o) {
    const s = this.elements;
    let n = Fl.set(s[0], s[1], s[2]).length();
    const r = Fl.set(s[4], s[5], s[6]).length(),
      i = Fl.set(s[8], s[9], s[10]).length();
    (this.determinant() < 0 && (n = -n), (e.x = s[12]), (e.y = s[13]), (e.z = s[14]), Tn.copy(this));
    const d = 1 / n,
      c = 1 / r,
      u = 1 / i;
    return (
      (Tn.elements[0] *= d),
      (Tn.elements[1] *= d),
      (Tn.elements[2] *= d),
      (Tn.elements[4] *= c),
      (Tn.elements[5] *= c),
      (Tn.elements[6] *= c),
      (Tn.elements[8] *= u),
      (Tn.elements[9] *= u),
      (Tn.elements[10] *= u),
      a.setFromRotationMatrix(Tn),
      (o.x = n),
      (o.y = r),
      (o.z = i),
      this
    );
  }
  makePerspective(e, a, o, s, n, r, i = Ar) {
    const l = this.elements,
      d = (2 * n) / (a - e),
      c = (2 * n) / (o - s),
      u = (a + e) / (a - e),
      m = (o + s) / (o - s);
    let h, p;
    if (i === Ar) ((h = -(r + n) / (r - n)), (p = (-2 * r * n) / (r - n)));
    else if (i === Wp) ((h = -r / (r - n)), (p = (-r * n) / (r - n)));
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + i);
    return (
      (l[0] = d),
      (l[4] = 0),
      (l[8] = u),
      (l[12] = 0),
      (l[1] = 0),
      (l[5] = c),
      (l[9] = m),
      (l[13] = 0),
      (l[2] = 0),
      (l[6] = 0),
      (l[10] = h),
      (l[14] = p),
      (l[3] = 0),
      (l[7] = 0),
      (l[11] = -1),
      (l[15] = 0),
      this
    );
  }
  makeOrthographic(e, a, o, s, n, r, i = Ar) {
    const l = this.elements,
      d = 1 / (a - e),
      c = 1 / (o - s),
      u = 1 / (r - n),
      m = (a + e) * d,
      h = (o + s) * c;
    let p, f;
    if (i === Ar) ((p = (r + n) * u), (f = -2 * u));
    else if (i === Wp) ((p = n * u), (f = -1 * u));
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + i);
    return (
      (l[0] = 2 * d),
      (l[4] = 0),
      (l[8] = 0),
      (l[12] = -m),
      (l[1] = 0),
      (l[5] = 2 * c),
      (l[9] = 0),
      (l[13] = -h),
      (l[2] = 0),
      (l[6] = 0),
      (l[10] = f),
      (l[14] = -p),
      (l[3] = 0),
      (l[7] = 0),
      (l[11] = 0),
      (l[15] = 1),
      this
    );
  }
  equals(e) {
    const a = this.elements,
      o = e.elements;
    for (let s = 0; s < 16; s++) if (a[s] !== o[s]) return !1;
    return !0;
  }
  fromArray(e, a = 0) {
    for (let o = 0; o < 16; o++) this.elements[o] = e[o + a];
    return this;
  }
  toArray(e = [], a = 0) {
    const o = this.elements;
    return (
      (e[a] = o[0]),
      (e[a + 1] = o[1]),
      (e[a + 2] = o[2]),
      (e[a + 3] = o[3]),
      (e[a + 4] = o[4]),
      (e[a + 5] = o[5]),
      (e[a + 6] = o[6]),
      (e[a + 7] = o[7]),
      (e[a + 8] = o[8]),
      (e[a + 9] = o[9]),
      (e[a + 10] = o[10]),
      (e[a + 11] = o[11]),
      (e[a + 12] = o[12]),
      (e[a + 13] = o[13]),
      (e[a + 14] = o[14]),
      (e[a + 15] = o[15]),
      e
    );
  }
}
const Fl = new Vector3();
const Tn = new Matrix4();
const pF = new Vector3(0, 0, 0);
const fF = new Vector3(1, 1, 1);
const Xr = new Vector3();
const jm = new Vector3();
const Vs = new Vector3();
const Tx = new Matrix4();
const zx = new Quaternion();
class Euler {
  constructor(e = 0, a = 0, o = 0, s = Euler.DEFAULT_ORDER) {
    ((this.isEuler = !0), (this._x = e), (this._y = a), (this._z = o), (this._order = s));
  }
  get x() {
    return this._x;
  }
  set x(e) {
    ((this._x = e), this._onChangeCallback());
  }
  get y() {
    return this._y;
  }
  set y(e) {
    ((this._y = e), this._onChangeCallback());
  }
  get z() {
    return this._z;
  }
  set z(e) {
    ((this._z = e), this._onChangeCallback());
  }
  get order() {
    return this._order;
  }
  set order(e) {
    ((this._order = e), this._onChangeCallback());
  }
  set(e, a, o, s = this._order) {
    return ((this._x = e), (this._y = a), (this._z = o), (this._order = s), this._onChangeCallback(), this);
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return (
      (this._x = e._x),
      (this._y = e._y),
      (this._z = e._z),
      (this._order = e._order),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(e, a = this._order, o = !0) {
    const s = e.elements,
      n = s[0],
      r = s[4],
      i = s[8],
      l = s[1],
      d = s[5],
      c = s[9],
      u = s[2],
      m = s[6],
      h = s[10];
    switch (a) {
      case "XYZ":
        ((this._y = Math.asin(Ua(i, -1, 1))),
          Math.abs(i) < 0.9999999
            ? ((this._x = Math.atan2(-c, h)), (this._z = Math.atan2(-r, n)))
            : ((this._x = Math.atan2(m, d)), (this._z = 0)));
        break;
      case "YXZ":
        ((this._x = Math.asin(-Ua(c, -1, 1))),
          Math.abs(c) < 0.9999999
            ? ((this._y = Math.atan2(i, h)), (this._z = Math.atan2(l, d)))
            : ((this._y = Math.atan2(-u, n)), (this._z = 0)));
        break;
      case "ZXY":
        ((this._x = Math.asin(Ua(m, -1, 1))),
          Math.abs(m) < 0.9999999
            ? ((this._y = Math.atan2(-u, h)), (this._z = Math.atan2(-r, d)))
            : ((this._y = 0), (this._z = Math.atan2(l, n))));
        break;
      case "ZYX":
        ((this._y = Math.asin(-Ua(u, -1, 1))),
          Math.abs(u) < 0.9999999
            ? ((this._x = Math.atan2(m, h)), (this._z = Math.atan2(l, n)))
            : ((this._x = 0), (this._z = Math.atan2(-r, d))));
        break;
      case "YZX":
        ((this._z = Math.asin(Ua(l, -1, 1))),
          Math.abs(l) < 0.9999999
            ? ((this._x = Math.atan2(-c, d)), (this._y = Math.atan2(-u, n)))
            : ((this._x = 0), (this._y = Math.atan2(i, h))));
        break;
      case "XZY":
        ((this._z = Math.asin(-Ua(r, -1, 1))),
          Math.abs(r) < 0.9999999
            ? ((this._x = Math.atan2(m, d)), (this._y = Math.atan2(i, n)))
            : ((this._x = Math.atan2(-c, h)), (this._y = 0)));
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + a);
    }
    return ((this._order = a), o === !0 && this._onChangeCallback(), this);
  }
  setFromQuaternion(e, a, o) {
    return (Tx.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Tx, a, o));
  }
  setFromVector3(e, a = this._order) {
    return this.set(e.x, e.y, e.z, a);
  }
  reorder(e) {
    return (zx.setFromEuler(this), this.setFromQuaternion(zx, e));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return (
      (this._x = e[0]),
      (this._y = e[1]),
      (this._z = e[2]),
      e[3] !== void 0 && (this._order = e[3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(e = [], a = 0) {
    return ((e[a] = this._x), (e[a + 1] = this._y), (e[a + 2] = this._z), (e[a + 3] = this._order), e);
  }
  _onChange(e) {
    return ((this._onChangeCallback = e), this);
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    (yield this._x, yield this._y, yield this._z, yield this._order);
  }
}
Euler.DEFAULT_ORDER = "XYZ";
class ZA {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = ((1 << e) | 0) >>> 0;
  }
  enable(e) {
    this.mask |= (1 << e) | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= (1 << e) | 0;
  }
  disable(e) {
    this.mask &= ~((1 << e) | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & ((1 << e) | 0)) !== 0;
  }
}
let gF = 0;
const Rx = new Vector3();
const Bl = new Quaternion();
const fr = new Matrix4();
const Im = new Vector3();
const Pc = new Vector3();
const vF = new Vector3();
const bF = new Quaternion();
const qx = new Vector3(1, 0, 0);
const Lx = new Vector3(0, 1, 0);
const Dx = new Vector3(0, 0, 1);
const Fx = { type: "added" };
const yF = { type: "removed" };
const jl = { type: "childadded", child: null };
const Ug = { type: "childremoved", child: null };
class Object3D extends Xd {
  constructor() {
    (super(),
      (this.isObject3D = !0),
      Object.defineProperty(this, "id", { value: gF++ }),
      (this.uuid = Jd()),
      (this.name = ""),
      (this.type = "Object3D"),
      (this.parent = null),
      (this.children = []),
      (this.up = Object3D.DEFAULT_UP.clone()));
    const e = new Vector3(),
      a = new Euler(),
      o = new Quaternion(),
      s = new Vector3(1, 1, 1);
    function n() {
      o.setFromEuler(a, !1);
    }
    function r() {
      a.setFromQuaternion(o, void 0, !1);
    }
    (a._onChange(n),
      o._onChange(r),
      Object.defineProperties(this, {
        position: { configurable: !0, enumerable: !0, value: e },
        rotation: { configurable: !0, enumerable: !0, value: a },
        quaternion: { configurable: !0, enumerable: !0, value: o },
        scale: { configurable: !0, enumerable: !0, value: s },
        modelViewMatrix: { value: new Matrix4() },
        normalMatrix: { value: new Matrix3() },
      }),
      (this.matrix = new Matrix4()),
      (this.matrixWorld = new Matrix4()),
      (this.matrixAutoUpdate = Object3D.DEFAULT_MATRIX_AUTO_UPDATE),
      (this.matrixWorldAutoUpdate = Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
      (this.matrixWorldNeedsUpdate = !1),
      (this.layers = new ZA()),
      (this.visible = !0),
      (this.castShadow = !1),
      (this.receiveShadow = !1),
      (this.frustumCulled = !0),
      (this.renderOrder = 0),
      (this.animations = []),
      (this.userData = {}));
  }
  onBeforeShadow() {}
  onAfterShadow() {}
  onBeforeRender() {}
  onAfterRender() {}
  applyMatrix4(e) {
    (this.matrixAutoUpdate && this.updateMatrix(),
      this.matrix.premultiply(e),
      this.matrix.decompose(this.position, this.quaternion, this.scale));
  }
  applyQuaternion(e) {
    return (this.quaternion.premultiply(e), this);
  }
  setRotationFromAxisAngle(e, a) {
    this.quaternion.setFromAxisAngle(e, a);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, a) {
    return (Bl.setFromAxisAngle(e, a), this.quaternion.multiply(Bl), this);
  }
  rotateOnWorldAxis(e, a) {
    return (Bl.setFromAxisAngle(e, a), this.quaternion.premultiply(Bl), this);
  }
  rotateX(e) {
    return this.rotateOnAxis(qx, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Lx, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Dx, e);
  }
  translateOnAxis(e, a) {
    return (Rx.copy(e).applyQuaternion(this.quaternion), this.position.add(Rx.multiplyScalar(a)), this);
  }
  translateX(e) {
    return this.translateOnAxis(qx, e);
  }
  translateY(e) {
    return this.translateOnAxis(Lx, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Dx, e);
  }
  localToWorld(e) {
    return (this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld));
  }
  worldToLocal(e) {
    return (this.updateWorldMatrix(!0, !1), e.applyMatrix4(fr.copy(this.matrixWorld).invert()));
  }
  lookAt(e, a, o) {
    e.isVector3 ? Im.copy(e) : Im.set(e, a, o);
    const s = this.parent;
    (this.updateWorldMatrix(!0, !1),
      Pc.setFromMatrixPosition(this.matrixWorld),
      this.isCamera || this.isLight ? fr.lookAt(Pc, Im, this.up) : fr.lookAt(Im, Pc, this.up),
      this.quaternion.setFromRotationMatrix(fr),
      s &&
        (fr.extractRotation(s.matrixWorld),
        Bl.setFromRotationMatrix(fr),
        this.quaternion.premultiply(Bl.invert())));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let a = 0; a < arguments.length; a++) this.add(arguments[a]);
      return this;
    }
    return e === this
      ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this)
      : (e && e.isObject3D
          ? (e.removeFromParent(),
            (e.parent = this),
            this.children.push(e),
            e.dispatchEvent(Fx),
            (jl.child = e),
            this.dispatchEvent(jl),
            (jl.child = null))
          : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e),
        this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let o = 0; o < arguments.length; o++) this.remove(arguments[o]);
      return this;
    }
    const a = this.children.indexOf(e);
    return (
      a !== -1 &&
        ((e.parent = null),
        this.children.splice(a, 1),
        e.dispatchEvent(yF),
        (Ug.child = e),
        this.dispatchEvent(Ug),
        (Ug.child = null)),
      this
    );
  }
  removeFromParent() {
    const e = this.parent;
    return (e !== null && e.remove(this), this);
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return (
      this.updateWorldMatrix(!0, !1),
      fr.copy(this.matrixWorld).invert(),
      e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), fr.multiply(e.parent.matrixWorld)),
      e.applyMatrix4(fr),
      e.removeFromParent(),
      (e.parent = this),
      this.children.push(e),
      e.updateWorldMatrix(!1, !0),
      e.dispatchEvent(Fx),
      (jl.child = e),
      this.dispatchEvent(jl),
      (jl.child = null),
      this
    );
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, a) {
    if (this[e] === a) return this;
    for (let o = 0, s = this.children.length; o < s; o++) {
      const r = this.children[o].getObjectByProperty(e, a);
      if (r !== void 0) return r;
    }
  }
  getObjectsByProperty(e, a, o = []) {
    this[e] === a && o.push(this);
    const s = this.children;
    for (let n = 0, r = s.length; n < r; n++) s[n].getObjectsByProperty(e, a, o);
    return o;
  }
  getWorldPosition(e) {
    return (this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld));
  }
  getWorldQuaternion(e) {
    return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Pc, e, vF), e);
  }
  getWorldScale(e) {
    return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Pc, bF, e), e);
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const a = this.matrixWorld.elements;
    return e.set(a[8], a[9], a[10]).normalize();
  }
  raycast() {}
  traverse(e) {
    e(this);
    const a = this.children;
    for (let o = 0, s = a.length; o < s; o++) a[o].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const a = this.children;
    for (let o = 0, s = a.length; o < s; o++) a[o].traverseVisible(e);
  }
  traverseAncestors(e) {
    const a = this.parent;
    a !== null && (e(a), a.traverseAncestors(e));
  }
  updateMatrix() {
    (this.matrix.compose(this.position, this.quaternion, this.scale), (this.matrixWorldNeedsUpdate = !0));
  }
  updateMatrixWorld(e) {
    (this.matrixAutoUpdate && this.updateMatrix(),
      (this.matrixWorldNeedsUpdate || e) &&
        (this.matrixWorldAutoUpdate === !0 &&
          (this.parent === null
            ? this.matrixWorld.copy(this.matrix)
            : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
        (this.matrixWorldNeedsUpdate = !1),
        (e = !0)));
    const a = this.children;
    for (let o = 0, s = a.length; o < s; o++) a[o].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, a) {
    const o = this.parent;
    if (
      (e === !0 && o !== null && o.updateWorldMatrix(!0, !1),
      this.matrixAutoUpdate && this.updateMatrix(),
      this.matrixWorldAutoUpdate === !0 &&
        (this.parent === null
          ? this.matrixWorld.copy(this.matrix)
          : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
      a === !0)
    ) {
      const s = this.children;
      for (let n = 0, r = s.length; n < r; n++) s[n].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(e) {
    const a = e === void 0 || typeof e == "string",
      o = {};
    a &&
      ((e = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {},
        nodes: {},
      }),
      (o.metadata = { version: 4.6, type: "Object", generator: "Object3D.toJSON" }));
    const s = {};
    ((s.uuid = this.uuid),
      (s.type = this.type),
      this.name !== "" && (s.name = this.name),
      this.castShadow === !0 && (s.castShadow = !0),
      this.receiveShadow === !0 && (s.receiveShadow = !0),
      this.visible === !1 && (s.visible = !1),
      this.frustumCulled === !1 && (s.frustumCulled = !1),
      this.renderOrder !== 0 && (s.renderOrder = this.renderOrder),
      Object.keys(this.userData).length > 0 && (s.userData = this.userData),
      (s.layers = this.layers.mask),
      (s.matrix = this.matrix.toArray()),
      (s.up = this.up.toArray()),
      this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1),
      this.isInstancedMesh &&
        ((s.type = "InstancedMesh"),
        (s.count = this.count),
        (s.instanceMatrix = this.instanceMatrix.toJSON()),
        this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())),
      this.isBatchedMesh &&
        ((s.type = "BatchedMesh"),
        (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
        (s.sortObjects = this.sortObjects),
        (s.drawRanges = this._drawRanges),
        (s.reservedRanges = this._reservedRanges),
        (s.visibility = this._visibility),
        (s.active = this._active),
        (s.bounds = this._bounds.map((i) => ({
          boxInitialized: i.boxInitialized,
          boxMin: i.box.min.toArray(),
          boxMax: i.box.max.toArray(),
          sphereInitialized: i.sphereInitialized,
          sphereRadius: i.sphere.radius,
          sphereCenter: i.sphere.center.toArray(),
        }))),
        (s.maxInstanceCount = this._maxInstanceCount),
        (s.maxVertexCount = this._maxVertexCount),
        (s.maxIndexCount = this._maxIndexCount),
        (s.geometryInitialized = this._geometryInitialized),
        (s.geometryCount = this._geometryCount),
        (s.matricesTexture = this._matricesTexture.toJSON(e)),
        this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)),
        this.boundingSphere !== null &&
          (s.boundingSphere = { center: s.boundingSphere.center.toArray(), radius: s.boundingSphere.radius }),
        this.boundingBox !== null &&
          (s.boundingBox = { min: s.boundingBox.min.toArray(), max: s.boundingBox.max.toArray() })));
    function n(i, l) {
      return (i[l.uuid] === void 0 && (i[l.uuid] = l.toJSON(e)), l.uuid);
    }
    if (this.isScene)
      (this.background &&
        (this.background.isColor
          ? (s.background = this.background.toJSON())
          : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)),
        this.environment &&
          this.environment.isTexture &&
          this.environment.isRenderTargetTexture !== !0 &&
          (s.environment = this.environment.toJSON(e).uuid));
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = n(e.geometries, this.geometry);
      const i = this.geometry.parameters;
      if (i !== void 0 && i.shapes !== void 0) {
        const l = i.shapes;
        if (Array.isArray(l))
          for (let d = 0, c = l.length; d < c; d++) {
            const u = l[d];
            n(e.shapes, u);
          }
        else n(e.shapes, l);
      }
    }
    if (
      (this.isSkinnedMesh &&
        ((s.bindMode = this.bindMode),
        (s.bindMatrix = this.bindMatrix.toArray()),
        this.skeleton !== void 0 && (n(e.skeletons, this.skeleton), (s.skeleton = this.skeleton.uuid))),
      this.material !== void 0)
    )
      if (Array.isArray(this.material)) {
        const i = [];
        for (let l = 0, d = this.material.length; l < d; l++) i.push(n(e.materials, this.material[l]));
        s.material = i;
      } else s.material = n(e.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let i = 0; i < this.children.length; i++) s.children.push(this.children[i].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let i = 0; i < this.animations.length; i++) {
        const l = this.animations[i];
        s.animations.push(n(e.animations, l));
      }
    }
    if (a) {
      const i = r(e.geometries),
        l = r(e.materials),
        d = r(e.textures),
        c = r(e.images),
        u = r(e.shapes),
        m = r(e.skeletons),
        h = r(e.animations),
        p = r(e.nodes);
      (i.length > 0 && (o.geometries = i),
        l.length > 0 && (o.materials = l),
        d.length > 0 && (o.textures = d),
        c.length > 0 && (o.images = c),
        u.length > 0 && (o.shapes = u),
        m.length > 0 && (o.skeletons = m),
        h.length > 0 && (o.animations = h),
        p.length > 0 && (o.nodes = p));
    }
    return ((o.object = s), o);
    function r(i) {
      const l = [];
      for (const d in i) {
        const c = i[d];
        (delete c.metadata, l.push(c));
      }
      return l;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, a = !0) {
    if (
      ((this.name = e.name),
      this.up.copy(e.up),
      this.position.copy(e.position),
      (this.rotation.order = e.rotation.order),
      this.quaternion.copy(e.quaternion),
      this.scale.copy(e.scale),
      this.matrix.copy(e.matrix),
      this.matrixWorld.copy(e.matrixWorld),
      (this.matrixAutoUpdate = e.matrixAutoUpdate),
      (this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate),
      (this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate),
      (this.layers.mask = e.layers.mask),
      (this.visible = e.visible),
      (this.castShadow = e.castShadow),
      (this.receiveShadow = e.receiveShadow),
      (this.frustumCulled = e.frustumCulled),
      (this.renderOrder = e.renderOrder),
      (this.animations = e.animations.slice()),
      (this.userData = JSON.parse(JSON.stringify(e.userData))),
      a === !0)
    )
      for (let o = 0; o < e.children.length; o++) {
        const s = e.children[o];
        this.add(s.clone());
      }
    return this;
  }
}
Object3D.DEFAULT_UP = new Vector3(0, 1, 0);
Object3D.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const zn = new Vector3();
const gr = new Vector3();
const Wg = new Vector3();
const vr = new Vector3();
const Il = new Vector3();
const Hl = new Vector3();
const Bx = new Vector3();
const Kg = new Vector3();
const $g = new Vector3();
const Yg = new Vector3();
const Xg = new Vector4();
const Jg = new Vector4();
const Qg = new Vector4();
class Hn_2 {
  constructor(e = new Vector3(), a = new Vector3(), o = new Vector3()) {
    ((this.a = e), (this.b = a), (this.c = o));
  }
  static getNormal(e, a, o, s) {
    (s.subVectors(o, a), zn.subVectors(e, a), s.cross(zn));
    const n = s.lengthSq();
    return n > 0 ? s.multiplyScalar(1 / Math.sqrt(n)) : s.set(0, 0, 0);
  }
  static getBarycoord(e, a, o, s, n) {
    (zn.subVectors(s, a), gr.subVectors(o, a), Wg.subVectors(e, a));
    const r = zn.dot(zn),
      i = zn.dot(gr),
      l = zn.dot(Wg),
      d = gr.dot(gr),
      c = gr.dot(Wg),
      u = r * d - i * i;
    if (u === 0) return (n.set(0, 0, 0), null);
    const m = 1 / u,
      h = (d * l - i * c) * m,
      p = (r * c - i * l) * m;
    return n.set(1 - h - p, p, h);
  }
  static containsPoint(e, a, o, s) {
    return this.getBarycoord(e, a, o, s, vr) === null ? !1 : vr.x >= 0 && vr.y >= 0 && vr.x + vr.y <= 1;
  }
  static getInterpolation(e, a, o, s, n, r, i, l) {
    return this.getBarycoord(e, a, o, s, vr) === null
      ? ((l.x = 0), (l.y = 0), "z" in l && (l.z = 0), "w" in l && (l.w = 0), null)
      : (l.setScalar(0),
        l.addScaledVector(n, vr.x),
        l.addScaledVector(r, vr.y),
        l.addScaledVector(i, vr.z),
        l);
  }
  static getInterpolatedAttribute(e, a, o, s, n, r) {
    return (
      Xg.setScalar(0),
      Jg.setScalar(0),
      Qg.setScalar(0),
      Xg.fromBufferAttribute(e, a),
      Jg.fromBufferAttribute(e, o),
      Qg.fromBufferAttribute(e, s),
      r.setScalar(0),
      r.addScaledVector(Xg, n.x),
      r.addScaledVector(Jg, n.y),
      r.addScaledVector(Qg, n.z),
      r
    );
  }
  static isFrontFacing(e, a, o, s) {
    return (zn.subVectors(o, a), gr.subVectors(e, a), zn.cross(gr).dot(s) < 0);
  }
  set(e, a, o) {
    return (this.a.copy(e), this.b.copy(a), this.c.copy(o), this);
  }
  setFromPointsAndIndices(e, a, o, s) {
    return (this.a.copy(e[a]), this.b.copy(e[o]), this.c.copy(e[s]), this);
  }
  setFromAttributeAndIndices(e, a, o, s) {
    return (
      this.a.fromBufferAttribute(e, a),
      this.b.fromBufferAttribute(e, o),
      this.c.fromBufferAttribute(e, s),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return (this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this);
  }
  getArea() {
    return (zn.subVectors(this.c, this.b), gr.subVectors(this.a, this.b), zn.cross(gr).length() * 0.5);
  }
  getMidpoint(e) {
    return e
      .addVectors(this.a, this.b)
      .add(this.c)
      .multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return Hn_2.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, a) {
    return Hn_2.getBarycoord(e, this.a, this.b, this.c, a);
  }
  getInterpolation(e, a, o, s, n) {
    return Hn_2.getInterpolation(e, this.a, this.b, this.c, a, o, s, n);
  }
  containsPoint(e) {
    return Hn_2.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return Hn_2.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, a) {
    const o = this.a,
      s = this.b,
      n = this.c;
    let r, i;
    (Il.subVectors(s, o), Hl.subVectors(n, o), Kg.subVectors(e, o));
    const l = Il.dot(Kg),
      d = Hl.dot(Kg);
    if (l <= 0 && d <= 0) return a.copy(o);
    $g.subVectors(e, s);
    const c = Il.dot($g),
      u = Hl.dot($g);
    if (c >= 0 && u <= c) return a.copy(s);
    const m = l * u - c * d;
    if (m <= 0 && l >= 0 && c <= 0) return ((r = l / (l - c)), a.copy(o).addScaledVector(Il, r));
    Yg.subVectors(e, n);
    const h = Il.dot(Yg),
      p = Hl.dot(Yg);
    if (p >= 0 && h <= p) return a.copy(n);
    const f = h * d - l * p;
    if (f <= 0 && d >= 0 && p <= 0) return ((i = d / (d - p)), a.copy(o).addScaledVector(Hl, i));
    const v = c * p - h * u;
    if (v <= 0 && u - c >= 0 && h - p >= 0)
      return (Bx.subVectors(n, s), (i = (u - c) / (u - c + (h - p))), a.copy(s).addScaledVector(Bx, i));
    const g = 1 / (v + f + m);
    return ((r = f * g), (i = m * g), a.copy(o).addScaledVector(Il, r).addScaledVector(Hl, i));
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
const eE = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074,
};
const Jr = { h: 0, s: 0, l: 0 };
const Hm = { h: 0, s: 0, l: 0 };
function Zg(t, e, a) {
  return (
    a < 0 && (a += 1),
    a > 1 && (a -= 1),
    a < 1 / 6 ? t + (e - t) * 6 * a : a < 1 / 2 ? e : a < 2 / 3 ? t + (e - t) * 6 * (2 / 3 - a) : t
  );
}
class Color {
  constructor(e, a, o) {
    return ((this.isColor = !0), (this.r = 1), (this.g = 1), (this.b = 1), this.set(e, a, o));
  }
  set(e, a, o) {
    if (a === void 0 && o === void 0) {
      const s = e;
      s && s.isColor
        ? this.copy(s)
        : typeof s == "number"
          ? this.setHex(s)
          : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(e, a, o);
    return this;
  }
  setScalar(e) {
    return ((this.r = e), (this.g = e), (this.b = e), this);
  }
  setHex(e, a = fn) {
    return (
      (e = Math.floor(e)),
      (this.r = ((e >> 16) & 255) / 255),
      (this.g = ((e >> 8) & 255) / 255),
      (this.b = (e & 255) / 255),
      dt.toWorkingColorSpace(this, a),
      this
    );
  }
  setRGB(e, a, o, s = dt.workingColorSpace) {
    return ((this.r = e), (this.g = a), (this.b = o), dt.toWorkingColorSpace(this, s), this);
  }
  setHSL(e, a, o, s = dt.workingColorSpace) {
    if (((e = tF(e, 1)), (a = Ua(a, 0, 1)), (o = Ua(o, 0, 1)), a === 0)) this.r = this.g = this.b = o;
    else {
      const n = o <= 0.5 ? o * (1 + a) : o + a - o * a,
        r = 2 * o - n;
      ((this.r = Zg(r, n, e + 1 / 3)), (this.g = Zg(r, n, e)), (this.b = Zg(r, n, e - 1 / 3)));
    }
    return (dt.toWorkingColorSpace(this, s), this);
  }
  setStyle(e, a = fn) {
    function o(n) {
      n !== void 0 &&
        parseFloat(n) < 1 &&
        console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let s;
    if ((s = /^(\w+)\(([^\)]*)\)/.exec(e))) {
      let n;
      const r = s[1],
        i = s[2];
      switch (r) {
        case "rgb":
        case "rgba":
          if ((n = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i)))
            return (
              o(n[4]),
              this.setRGB(
                Math.min(255, parseInt(n[1], 10)) / 255,
                Math.min(255, parseInt(n[2], 10)) / 255,
                Math.min(255, parseInt(n[3], 10)) / 255,
                a,
              )
            );
          if ((n = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i)))
            return (
              o(n[4]),
              this.setRGB(
                Math.min(100, parseInt(n[1], 10)) / 100,
                Math.min(100, parseInt(n[2], 10)) / 100,
                Math.min(100, parseInt(n[3], 10)) / 100,
                a,
              )
            );
          break;
        case "hsl":
        case "hsla":
          if (
            (n = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i))
          )
            return (
              o(n[4]),
              this.setHSL(parseFloat(n[1]) / 360, parseFloat(n[2]) / 100, parseFloat(n[3]) / 100, a)
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(e))) {
      const n = s[1],
        r = n.length;
      if (r === 3)
        return this.setRGB(
          parseInt(n.charAt(0), 16) / 15,
          parseInt(n.charAt(1), 16) / 15,
          parseInt(n.charAt(2), 16) / 15,
          a,
        );
      if (r === 6) return this.setHex(parseInt(n, 16), a);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, a);
    return this;
  }
  setColorName(e, a = fn) {
    const o = eE[e.toLowerCase()];
    return (o !== void 0 ? this.setHex(o, a) : console.warn("THREE.Color: Unknown color " + e), this);
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return ((this.r = e.r), (this.g = e.g), (this.b = e.b), this);
  }
  copySRGBToLinear(e) {
    return ((this.r = qr(e.r)), (this.g = qr(e.g)), (this.b = qr(e.b)), this);
  }
  copyLinearToSRGB(e) {
    return ((this.r = Md(e.r)), (this.g = Md(e.g)), (this.b = Md(e.b)), this);
  }
  convertSRGBToLinear() {
    return (this.copySRGBToLinear(this), this);
  }
  convertLinearToSRGB() {
    return (this.copyLinearToSRGB(this), this);
  }
  getHex(e = fn) {
    return (
      dt.fromWorkingColorSpace(os.copy(this), e),
      Math.round(Ua(os.r * 255, 0, 255)) * 65536 +
        Math.round(Ua(os.g * 255, 0, 255)) * 256 +
        Math.round(Ua(os.b * 255, 0, 255))
    );
  }
  getHexString(e = fn) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, a = dt.workingColorSpace) {
    dt.fromWorkingColorSpace(os.copy(this), a);
    const o = os.r,
      s = os.g,
      n = os.b,
      r = Math.max(o, s, n),
      i = Math.min(o, s, n);
    let l, d;
    const c = (i + r) / 2;
    if (i === r) ((l = 0), (d = 0));
    else {
      const u = r - i;
      switch (((d = c <= 0.5 ? u / (r + i) : u / (2 - r - i)), r)) {
        case o:
          l = (s - n) / u + (s < n ? 6 : 0);
          break;
        case s:
          l = (n - o) / u + 2;
          break;
        case n:
          l = (o - s) / u + 4;
          break;
      }
      l /= 6;
    }
    return ((e.h = l), (e.s = d), (e.l = c), e);
  }
  getRGB(e, a = dt.workingColorSpace) {
    return (dt.fromWorkingColorSpace(os.copy(this), a), (e.r = os.r), (e.g = os.g), (e.b = os.b), e);
  }
  getStyle(e = fn) {
    dt.fromWorkingColorSpace(os.copy(this), e);
    const a = os.r,
      o = os.g,
      s = os.b;
    return e !== fn
      ? `color(${e} ${a.toFixed(3)} ${o.toFixed(3)} ${s.toFixed(3)})`
      : `rgb(${Math.round(a * 255)},${Math.round(o * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(e, a, o) {
    return (this.getHSL(Jr), this.setHSL(Jr.h + e, Jr.s + a, Jr.l + o));
  }
  add(e) {
    return ((this.r += e.r), (this.g += e.g), (this.b += e.b), this);
  }
  addColors(e, a) {
    return ((this.r = e.r + a.r), (this.g = e.g + a.g), (this.b = e.b + a.b), this);
  }
  addScalar(e) {
    return ((this.r += e), (this.g += e), (this.b += e), this);
  }
  sub(e) {
    return (
      (this.r = Math.max(0, this.r - e.r)),
      (this.g = Math.max(0, this.g - e.g)),
      (this.b = Math.max(0, this.b - e.b)),
      this
    );
  }
  multiply(e) {
    return ((this.r *= e.r), (this.g *= e.g), (this.b *= e.b), this);
  }
  multiplyScalar(e) {
    return ((this.r *= e), (this.g *= e), (this.b *= e), this);
  }
  lerp(e, a) {
    return (
      (this.r += (e.r - this.r) * a),
      (this.g += (e.g - this.g) * a),
      (this.b += (e.b - this.b) * a),
      this
    );
  }
  lerpColors(e, a, o) {
    return (
      (this.r = e.r + (a.r - e.r) * o),
      (this.g = e.g + (a.g - e.g) * o),
      (this.b = e.b + (a.b - e.b) * o),
      this
    );
  }
  lerpHSL(e, a) {
    (this.getHSL(Jr), e.getHSL(Hm));
    const o = Fg(Jr.h, Hm.h, a),
      s = Fg(Jr.s, Hm.s, a),
      n = Fg(Jr.l, Hm.l, a);
    return (this.setHSL(o, s, n), this);
  }
  setFromVector3(e) {
    return ((this.r = e.x), (this.g = e.y), (this.b = e.z), this);
  }
  applyMatrix3(e) {
    const a = this.r,
      o = this.g,
      s = this.b,
      n = e.elements;
    return (
      (this.r = n[0] * a + n[3] * o + n[6] * s),
      (this.g = n[1] * a + n[4] * o + n[7] * s),
      (this.b = n[2] * a + n[5] * o + n[8] * s),
      this
    );
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, a = 0) {
    return ((this.r = e[a]), (this.g = e[a + 1]), (this.b = e[a + 2]), this);
  }
  toArray(e = [], a = 0) {
    return ((e[a] = this.r), (e[a + 1] = this.g), (e[a + 2] = this.b), e);
  }
  fromBufferAttribute(e, a) {
    return ((this.r = e.getX(a)), (this.g = e.getY(a)), (this.b = e.getZ(a)), this);
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    (yield this.r, yield this.g, yield this.b);
  }
}
const os = new Color();
Color.NAMES = eE;
let _F = 0;
class Material extends Xd {
  constructor() {
    (super(),
      (this.isMaterial = !0),
      Object.defineProperty(this, "id", { value: _F++ }),
      (this.uuid = Jd()),
      (this.name = ""),
      (this.type = "Material"),
      (this.blending = Gn),
      (this.side = fi),
      (this.vertexColors = !1),
      (this.opacity = 1),
      (this.transparent = !1),
      (this.alphaHash = !1),
      (this.blendSrc = Kv),
      (this.blendDst = Vp),
      (this.blendEquation = el),
      (this.blendSrcAlpha = null),
      (this.blendDstAlpha = null),
      (this.blendEquationAlpha = null),
      (this.blendColor = new Color(0, 0, 0)),
      (this.blendAlpha = 0),
      (this.depthFunc = Id),
      (this.depthTest = !0),
      (this.depthWrite = !0),
      (this.stencilWriteMask = 255),
      (this.stencilFunc = wx),
      (this.stencilRef = 0),
      (this.stencilFuncMask = 255),
      (this.stencilFail = zl),
      (this.stencilZFail = zl),
      (this.stencilZPass = zl),
      (this.stencilWrite = !1),
      (this.clippingPlanes = null),
      (this.clipIntersection = !1),
      (this.clipShadows = !1),
      (this.shadowSide = null),
      (this.colorWrite = !0),
      (this.precision = null),
      (this.polygonOffset = !1),
      (this.polygonOffsetFactor = 0),
      (this.polygonOffsetUnits = 0),
      (this.dithering = !1),
      (this.alphaToCoverage = !1),
      (this.premultipliedAlpha = !1),
      (this.forceSinglePass = !1),
      (this.visible = !0),
      (this.toneMapped = !0),
      (this.userData = {}),
      (this.version = 0),
      (this._alphaTest = 0));
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    (this._alphaTest > 0 != e > 0 && this.version++, (this._alphaTest = e));
  }
  onBeforeRender() {}
  onBeforeCompile() {}
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0)
      for (const a in e) {
        const o = e[a];
        if (o === void 0) {
          console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);
          continue;
        }
        const s = this[a];
        if (s === void 0) {
          console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(o) : s && s.isVector3 && o && o.isVector3 ? s.copy(o) : (this[a] = o);
      }
  }
  toJSON(e) {
    const a = e === void 0 || typeof e == "string";
    a && (e = { textures: {}, images: {} });
    const o = { metadata: { version: 4.6, type: "Material", generator: "Material.toJSON" } };
    ((o.uuid = this.uuid),
      (o.type = this.type),
      this.name !== "" && (o.name = this.name),
      this.color && this.color.isColor && (o.color = this.color.getHex()),
      this.roughness !== void 0 && (o.roughness = this.roughness),
      this.metalness !== void 0 && (o.metalness = this.metalness),
      this.sheen !== void 0 && (o.sheen = this.sheen),
      this.sheenColor && this.sheenColor.isColor && (o.sheenColor = this.sheenColor.getHex()),
      this.sheenRoughness !== void 0 && (o.sheenRoughness = this.sheenRoughness),
      this.emissive && this.emissive.isColor && (o.emissive = this.emissive.getHex()),
      this.emissiveIntensity !== void 0 &&
        this.emissiveIntensity !== 1 &&
        (o.emissiveIntensity = this.emissiveIntensity),
      this.specular && this.specular.isColor && (o.specular = this.specular.getHex()),
      this.specularIntensity !== void 0 && (o.specularIntensity = this.specularIntensity),
      this.specularColor && this.specularColor.isColor && (o.specularColor = this.specularColor.getHex()),
      this.shininess !== void 0 && (o.shininess = this.shininess),
      this.clearcoat !== void 0 && (o.clearcoat = this.clearcoat),
      this.clearcoatRoughness !== void 0 && (o.clearcoatRoughness = this.clearcoatRoughness),
      this.clearcoatMap && this.clearcoatMap.isTexture && (o.clearcoatMap = this.clearcoatMap.toJSON(e).uuid),
      this.clearcoatRoughnessMap &&
        this.clearcoatRoughnessMap.isTexture &&
        (o.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid),
      this.clearcoatNormalMap &&
        this.clearcoatNormalMap.isTexture &&
        ((o.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid),
        (o.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
      this.dispersion !== void 0 && (o.dispersion = this.dispersion),
      this.iridescence !== void 0 && (o.iridescence = this.iridescence),
      this.iridescenceIOR !== void 0 && (o.iridescenceIOR = this.iridescenceIOR),
      this.iridescenceThicknessRange !== void 0 &&
        (o.iridescenceThicknessRange = this.iridescenceThicknessRange),
      this.iridescenceMap &&
        this.iridescenceMap.isTexture &&
        (o.iridescenceMap = this.iridescenceMap.toJSON(e).uuid),
      this.iridescenceThicknessMap &&
        this.iridescenceThicknessMap.isTexture &&
        (o.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid),
      this.anisotropy !== void 0 && (o.anisotropy = this.anisotropy),
      this.anisotropyRotation !== void 0 && (o.anisotropyRotation = this.anisotropyRotation),
      this.anisotropyMap &&
        this.anisotropyMap.isTexture &&
        (o.anisotropyMap = this.anisotropyMap.toJSON(e).uuid),
      this.map && this.map.isTexture && (o.map = this.map.toJSON(e).uuid),
      this.matcap && this.matcap.isTexture && (o.matcap = this.matcap.toJSON(e).uuid),
      this.alphaMap && this.alphaMap.isTexture && (o.alphaMap = this.alphaMap.toJSON(e).uuid),
      this.lightMap &&
        this.lightMap.isTexture &&
        ((o.lightMap = this.lightMap.toJSON(e).uuid), (o.lightMapIntensity = this.lightMapIntensity)),
      this.aoMap &&
        this.aoMap.isTexture &&
        ((o.aoMap = this.aoMap.toJSON(e).uuid), (o.aoMapIntensity = this.aoMapIntensity)),
      this.bumpMap &&
        this.bumpMap.isTexture &&
        ((o.bumpMap = this.bumpMap.toJSON(e).uuid), (o.bumpScale = this.bumpScale)),
      this.normalMap &&
        this.normalMap.isTexture &&
        ((o.normalMap = this.normalMap.toJSON(e).uuid),
        (o.normalMapType = this.normalMapType),
        (o.normalScale = this.normalScale.toArray())),
      this.displacementMap &&
        this.displacementMap.isTexture &&
        ((o.displacementMap = this.displacementMap.toJSON(e).uuid),
        (o.displacementScale = this.displacementScale),
        (o.displacementBias = this.displacementBias)),
      this.roughnessMap && this.roughnessMap.isTexture && (o.roughnessMap = this.roughnessMap.toJSON(e).uuid),
      this.metalnessMap && this.metalnessMap.isTexture && (o.metalnessMap = this.metalnessMap.toJSON(e).uuid),
      this.emissiveMap && this.emissiveMap.isTexture && (o.emissiveMap = this.emissiveMap.toJSON(e).uuid),
      this.specularMap && this.specularMap.isTexture && (o.specularMap = this.specularMap.toJSON(e).uuid),
      this.specularIntensityMap &&
        this.specularIntensityMap.isTexture &&
        (o.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid),
      this.specularColorMap &&
        this.specularColorMap.isTexture &&
        (o.specularColorMap = this.specularColorMap.toJSON(e).uuid),
      this.envMap &&
        this.envMap.isTexture &&
        ((o.envMap = this.envMap.toJSON(e).uuid), this.combine !== void 0 && (o.combine = this.combine)),
      this.envMapRotation !== void 0 && (o.envMapRotation = this.envMapRotation.toArray()),
      this.envMapIntensity !== void 0 && (o.envMapIntensity = this.envMapIntensity),
      this.reflectivity !== void 0 && (o.reflectivity = this.reflectivity),
      this.refractionRatio !== void 0 && (o.refractionRatio = this.refractionRatio),
      this.gradientMap && this.gradientMap.isTexture && (o.gradientMap = this.gradientMap.toJSON(e).uuid),
      this.transmission !== void 0 && (o.transmission = this.transmission),
      this.transmissionMap &&
        this.transmissionMap.isTexture &&
        (o.transmissionMap = this.transmissionMap.toJSON(e).uuid),
      this.thickness !== void 0 && (o.thickness = this.thickness),
      this.thicknessMap && this.thicknessMap.isTexture && (o.thicknessMap = this.thicknessMap.toJSON(e).uuid),
      this.attenuationDistance !== void 0 &&
        this.attenuationDistance !== 1 / 0 &&
        (o.attenuationDistance = this.attenuationDistance),
      this.attenuationColor !== void 0 && (o.attenuationColor = this.attenuationColor.getHex()),
      this.size !== void 0 && (o.size = this.size),
      this.shadowSide !== null && (o.shadowSide = this.shadowSide),
      this.sizeAttenuation !== void 0 && (o.sizeAttenuation = this.sizeAttenuation),
      this.blending !== Gn && (o.blending = this.blending),
      this.side !== fi && (o.side = this.side),
      this.vertexColors === !0 && (o.vertexColors = !0),
      this.opacity < 1 && (o.opacity = this.opacity),
      this.transparent === !0 && (o.transparent = !0),
      this.blendSrc !== Kv && (o.blendSrc = this.blendSrc),
      this.blendDst !== Vp && (o.blendDst = this.blendDst),
      this.blendEquation !== el && (o.blendEquation = this.blendEquation),
      this.blendSrcAlpha !== null && (o.blendSrcAlpha = this.blendSrcAlpha),
      this.blendDstAlpha !== null && (o.blendDstAlpha = this.blendDstAlpha),
      this.blendEquationAlpha !== null && (o.blendEquationAlpha = this.blendEquationAlpha),
      this.blendColor && this.blendColor.isColor && (o.blendColor = this.blendColor.getHex()),
      this.blendAlpha !== 0 && (o.blendAlpha = this.blendAlpha),
      this.depthFunc !== Id && (o.depthFunc = this.depthFunc),
      this.depthTest === !1 && (o.depthTest = this.depthTest),
      this.depthWrite === !1 && (o.depthWrite = this.depthWrite),
      this.colorWrite === !1 && (o.colorWrite = this.colorWrite),
      this.stencilWriteMask !== 255 && (o.stencilWriteMask = this.stencilWriteMask),
      this.stencilFunc !== wx && (o.stencilFunc = this.stencilFunc),
      this.stencilRef !== 0 && (o.stencilRef = this.stencilRef),
      this.stencilFuncMask !== 255 && (o.stencilFuncMask = this.stencilFuncMask),
      this.stencilFail !== zl && (o.stencilFail = this.stencilFail),
      this.stencilZFail !== zl && (o.stencilZFail = this.stencilZFail),
      this.stencilZPass !== zl && (o.stencilZPass = this.stencilZPass),
      this.stencilWrite === !0 && (o.stencilWrite = this.stencilWrite),
      this.rotation !== void 0 && this.rotation !== 0 && (o.rotation = this.rotation),
      this.polygonOffset === !0 && (o.polygonOffset = !0),
      this.polygonOffsetFactor !== 0 && (o.polygonOffsetFactor = this.polygonOffsetFactor),
      this.polygonOffsetUnits !== 0 && (o.polygonOffsetUnits = this.polygonOffsetUnits),
      this.linewidth !== void 0 && this.linewidth !== 1 && (o.linewidth = this.linewidth),
      this.dashSize !== void 0 && (o.dashSize = this.dashSize),
      this.gapSize !== void 0 && (o.gapSize = this.gapSize),
      this.scale !== void 0 && (o.scale = this.scale),
      this.dithering === !0 && (o.dithering = !0),
      this.alphaTest > 0 && (o.alphaTest = this.alphaTest),
      this.alphaHash === !0 && (o.alphaHash = !0),
      this.alphaToCoverage === !0 && (o.alphaToCoverage = !0),
      this.premultipliedAlpha === !0 && (o.premultipliedAlpha = !0),
      this.forceSinglePass === !0 && (o.forceSinglePass = !0),
      this.wireframe === !0 && (o.wireframe = !0),
      this.wireframeLinewidth > 1 && (o.wireframeLinewidth = this.wireframeLinewidth),
      this.wireframeLinecap !== "round" && (o.wireframeLinecap = this.wireframeLinecap),
      this.wireframeLinejoin !== "round" && (o.wireframeLinejoin = this.wireframeLinejoin),
      this.flatShading === !0 && (o.flatShading = !0),
      this.visible === !1 && (o.visible = !1),
      this.toneMapped === !1 && (o.toneMapped = !1),
      this.fog === !1 && (o.fog = !1),
      Object.keys(this.userData).length > 0 && (o.userData = this.userData));
    function s(n) {
      const r = [];
      for (const i in n) {
        const l = n[i];
        (delete l.metadata, r.push(l));
      }
      return r;
    }
    if (a) {
      const n = s(e.textures),
        r = s(e.images);
      (n.length > 0 && (o.textures = n), r.length > 0 && (o.images = r));
    }
    return o;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    ((this.name = e.name),
      (this.blending = e.blending),
      (this.side = e.side),
      (this.vertexColors = e.vertexColors),
      (this.opacity = e.opacity),
      (this.transparent = e.transparent),
      (this.blendSrc = e.blendSrc),
      (this.blendDst = e.blendDst),
      (this.blendEquation = e.blendEquation),
      (this.blendSrcAlpha = e.blendSrcAlpha),
      (this.blendDstAlpha = e.blendDstAlpha),
      (this.blendEquationAlpha = e.blendEquationAlpha),
      this.blendColor.copy(e.blendColor),
      (this.blendAlpha = e.blendAlpha),
      (this.depthFunc = e.depthFunc),
      (this.depthTest = e.depthTest),
      (this.depthWrite = e.depthWrite),
      (this.stencilWriteMask = e.stencilWriteMask),
      (this.stencilFunc = e.stencilFunc),
      (this.stencilRef = e.stencilRef),
      (this.stencilFuncMask = e.stencilFuncMask),
      (this.stencilFail = e.stencilFail),
      (this.stencilZFail = e.stencilZFail),
      (this.stencilZPass = e.stencilZPass),
      (this.stencilWrite = e.stencilWrite));
    const a = e.clippingPlanes;
    let o = null;
    if (a !== null) {
      const s = a.length;
      o = new Array(s);
      for (let n = 0; n !== s; ++n) o[n] = a[n].clone();
    }
    return (
      (this.clippingPlanes = o),
      (this.clipIntersection = e.clipIntersection),
      (this.clipShadows = e.clipShadows),
      (this.shadowSide = e.shadowSide),
      (this.colorWrite = e.colorWrite),
      (this.precision = e.precision),
      (this.polygonOffset = e.polygonOffset),
      (this.polygonOffsetFactor = e.polygonOffsetFactor),
      (this.polygonOffsetUnits = e.polygonOffsetUnits),
      (this.dithering = e.dithering),
      (this.alphaTest = e.alphaTest),
      (this.alphaHash = e.alphaHash),
      (this.alphaToCoverage = e.alphaToCoverage),
      (this.premultipliedAlpha = e.premultipliedAlpha),
      (this.forceSinglePass = e.forceSinglePass),
      (this.visible = e.visible),
      (this.toneMapped = e.toneMapped),
      (this.userData = JSON.parse(JSON.stringify(e.userData))),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class MeshBasicMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isMeshBasicMaterial = !0),
      (this.type = "MeshBasicMaterial"),
      (this.color = new Color(16777215)),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.specularMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new Euler()),
      (this.combine = BA),
      (this.reflectivity = 1),
      (this.refractionRatio = 0.98),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.fog = !0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      this.color.copy(e.color),
      (this.map = e.map),
      (this.lightMap = e.lightMap),
      (this.lightMapIntensity = e.lightMapIntensity),
      (this.aoMap = e.aoMap),
      (this.aoMapIntensity = e.aoMapIntensity),
      (this.specularMap = e.specularMap),
      (this.alphaMap = e.alphaMap),
      (this.envMap = e.envMap),
      this.envMapRotation.copy(e.envMapRotation),
      (this.combine = e.combine),
      (this.reflectivity = e.reflectivity),
      (this.refractionRatio = e.refractionRatio),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      (this.wireframeLinecap = e.wireframeLinecap),
      (this.wireframeLinejoin = e.wireframeLinejoin),
      (this.fog = e.fog),
      this
    );
  }
}
const ho = new Vector3();
const Nm = new Vector2();
class BufferAttribute {
  constructor(e, a, o = !1) {
    if (Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    ((this.isBufferAttribute = !0),
      (this.name = ""),
      (this.array = e),
      (this.itemSize = a),
      (this.count = e !== void 0 ? e.length / a : 0),
      (this.normalized = o),
      (this.usage = Mx),
      (this.updateRanges = []),
      (this.gpuType = sr),
      (this.version = 0));
  }
  onUploadCallback() {}
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  setUsage(e) {
    return ((this.usage = e), this);
  }
  addUpdateRange(e, a) {
    this.updateRanges.push({ start: e, count: a });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return (
      (this.name = e.name),
      (this.array = new e.array.constructor(e.array)),
      (this.itemSize = e.itemSize),
      (this.count = e.count),
      (this.normalized = e.normalized),
      (this.usage = e.usage),
      (this.gpuType = e.gpuType),
      this
    );
  }
  copyAt(e, a, o) {
    ((e *= this.itemSize), (o *= a.itemSize));
    for (let s = 0, n = this.itemSize; s < n; s++) this.array[e + s] = a.array[o + s];
    return this;
  }
  copyArray(e) {
    return (this.array.set(e), this);
  }
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let a = 0, o = this.count; a < o; a++)
        (Nm.fromBufferAttribute(this, a), Nm.applyMatrix3(e), this.setXY(a, Nm.x, Nm.y));
    else if (this.itemSize === 3)
      for (let a = 0, o = this.count; a < o; a++)
        (ho.fromBufferAttribute(this, a), ho.applyMatrix3(e), this.setXYZ(a, ho.x, ho.y, ho.z));
    return this;
  }
  applyMatrix4(e) {
    for (let a = 0, o = this.count; a < o; a++)
      (ho.fromBufferAttribute(this, a), ho.applyMatrix4(e), this.setXYZ(a, ho.x, ho.y, ho.z));
    return this;
  }
  applyNormalMatrix(e) {
    for (let a = 0, o = this.count; a < o; a++)
      (ho.fromBufferAttribute(this, a), ho.applyNormalMatrix(e), this.setXYZ(a, ho.x, ho.y, ho.z));
    return this;
  }
  transformDirection(e) {
    for (let a = 0, o = this.count; a < o; a++)
      (ho.fromBufferAttribute(this, a), ho.transformDirection(e), this.setXYZ(a, ho.x, ho.y, ho.z));
    return this;
  }
  set(e, a = 0) {
    return (this.array.set(e, a), this);
  }
  getComponent(e, a) {
    let o = this.array[e * this.itemSize + a];
    return (this.normalized && (o = Cc(o, this.array)), o);
  }
  setComponent(e, a, o) {
    return (this.normalized && (o = ks(o, this.array)), (this.array[e * this.itemSize + a] = o), this);
  }
  getX(e) {
    let a = this.array[e * this.itemSize];
    return (this.normalized && (a = Cc(a, this.array)), a);
  }
  setX(e, a) {
    return (this.normalized && (a = ks(a, this.array)), (this.array[e * this.itemSize] = a), this);
  }
  getY(e) {
    let a = this.array[e * this.itemSize + 1];
    return (this.normalized && (a = Cc(a, this.array)), a);
  }
  setY(e, a) {
    return (this.normalized && (a = ks(a, this.array)), (this.array[e * this.itemSize + 1] = a), this);
  }
  getZ(e) {
    let a = this.array[e * this.itemSize + 2];
    return (this.normalized && (a = Cc(a, this.array)), a);
  }
  setZ(e, a) {
    return (this.normalized && (a = ks(a, this.array)), (this.array[e * this.itemSize + 2] = a), this);
  }
  getW(e) {
    let a = this.array[e * this.itemSize + 3];
    return (this.normalized && (a = Cc(a, this.array)), a);
  }
  setW(e, a) {
    return (this.normalized && (a = ks(a, this.array)), (this.array[e * this.itemSize + 3] = a), this);
  }
  setXY(e, a, o) {
    return (
      (e *= this.itemSize),
      this.normalized && ((a = ks(a, this.array)), (o = ks(o, this.array))),
      (this.array[e + 0] = a),
      (this.array[e + 1] = o),
      this
    );
  }
  setXYZ(e, a, o, s) {
    return (
      (e *= this.itemSize),
      this.normalized && ((a = ks(a, this.array)), (o = ks(o, this.array)), (s = ks(s, this.array))),
      (this.array[e + 0] = a),
      (this.array[e + 1] = o),
      (this.array[e + 2] = s),
      this
    );
  }
  setXYZW(e, a, o, s, n) {
    return (
      (e *= this.itemSize),
      this.normalized &&
        ((a = ks(a, this.array)), (o = ks(o, this.array)), (s = ks(s, this.array)), (n = ks(n, this.array))),
      (this.array[e + 0] = a),
      (this.array[e + 1] = o),
      (this.array[e + 2] = s),
      (this.array[e + 3] = n),
      this
    );
  }
  onUpload(e) {
    return ((this.onUploadCallback = e), this);
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized,
    };
    return (this.name !== "" && (e.name = this.name), this.usage !== Mx && (e.usage = this.usage), e);
  }
}
class aE extends BufferAttribute {
  constructor(e, a, o) {
    super(new Uint16Array(e), a, o);
  }
}
class tE extends BufferAttribute {
  constructor(e, a, o) {
    super(new Uint32Array(e), a, o);
  }
}
class Te extends BufferAttribute {
  constructor(e, a, o) {
    super(new Float32Array(e), a, o);
  }
}
let xF = 0;
const cn = new Matrix4();
const e0 = new Object3D();
const Nl = new Vector3();
const Us = new Box3();
const kc = new Box3();
const Bo = new Vector3();
class BufferGeometry extends Xd {
  constructor() {
    (super(),
      (this.isBufferGeometry = !0),
      Object.defineProperty(this, "id", { value: xF++ }),
      (this.uuid = Jd()),
      (this.name = ""),
      (this.type = "BufferGeometry"),
      (this.index = null),
      (this.indirect = null),
      (this.attributes = {}),
      (this.morphAttributes = {}),
      (this.morphTargetsRelative = !1),
      (this.groups = []),
      (this.boundingBox = null),
      (this.boundingSphere = null),
      (this.drawRange = { start: 0, count: 1 / 0 }),
      (this.userData = {}));
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return (Array.isArray(e) ? (this.index = new (YA(e) ? tE : aE)(e, 1)) : (this.index = e), this);
  }
  setIndirect(e) {
    return ((this.indirect = e), this);
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, a) {
    return ((this.attributes[e] = a), this);
  }
  deleteAttribute(e) {
    return (delete this.attributes[e], this);
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, a, o = 0) {
    this.groups.push({ start: e, count: a, materialIndex: o });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, a) {
    ((this.drawRange.start = e), (this.drawRange.count = a));
  }
  applyMatrix4(e) {
    const a = this.attributes.position;
    a !== void 0 && (a.applyMatrix4(e), (a.needsUpdate = !0));
    const o = this.attributes.normal;
    if (o !== void 0) {
      const n = new Matrix3().getNormalMatrix(e);
      (o.applyNormalMatrix(n), (o.needsUpdate = !0));
    }
    const s = this.attributes.tangent;
    return (
      s !== void 0 && (s.transformDirection(e), (s.needsUpdate = !0)),
      this.boundingBox !== null && this.computeBoundingBox(),
      this.boundingSphere !== null && this.computeBoundingSphere(),
      this
    );
  }
  applyQuaternion(e) {
    return (cn.makeRotationFromQuaternion(e), this.applyMatrix4(cn), this);
  }
  rotateX(e) {
    return (cn.makeRotationX(e), this.applyMatrix4(cn), this);
  }
  rotateY(e) {
    return (cn.makeRotationY(e), this.applyMatrix4(cn), this);
  }
  rotateZ(e) {
    return (cn.makeRotationZ(e), this.applyMatrix4(cn), this);
  }
  translate(e, a, o) {
    return (cn.makeTranslation(e, a, o), this.applyMatrix4(cn), this);
  }
  scale(e, a, o) {
    return (cn.makeScale(e, a, o), this.applyMatrix4(cn), this);
  }
  lookAt(e) {
    return (e0.lookAt(e), e0.updateMatrix(), this.applyMatrix4(e0.matrix), this);
  }
  center() {
    return (
      this.computeBoundingBox(),
      this.boundingBox.getCenter(Nl).negate(),
      this.translate(Nl.x, Nl.y, Nl.z),
      this
    );
  }
  setFromPoints(e) {
    const a = this.getAttribute("position");
    if (a === void 0) {
      const o = [];
      for (let s = 0, n = e.length; s < n; s++) {
        const r = e[s];
        o.push(r.x, r.y, r.z || 0);
      }
      this.setAttribute("position", new Te(o, 3));
    } else {
      const o = Math.min(e.length, a.count);
      for (let s = 0; s < o; s++) {
        const n = e[s];
        a.setXYZ(s, n.x, n.y, n.z || 0);
      }
      (e.length > a.count &&
        console.warn(
          "THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.",
        ),
        (a.needsUpdate = !0));
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Box3());
    const e = this.attributes.position,
      a = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      (console.error(
        "THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
        this,
      ),
        this.boundingBox.set(new Vector3(-1 / 0, -1 / 0, -1 / 0), new Vector3(1 / 0, 1 / 0, 1 / 0)));
      return;
    }
    if (e !== void 0) {
      if ((this.boundingBox.setFromBufferAttribute(e), a))
        for (let o = 0, s = a.length; o < s; o++) {
          const n = a[o];
          (Us.setFromBufferAttribute(n),
            this.morphTargetsRelative
              ? (Bo.addVectors(this.boundingBox.min, Us.min),
                this.boundingBox.expandByPoint(Bo),
                Bo.addVectors(this.boundingBox.max, Us.max),
                this.boundingBox.expandByPoint(Bo))
              : (this.boundingBox.expandByPoint(Us.min), this.boundingBox.expandByPoint(Us.max)));
        }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) &&
      console.error(
        'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
        this,
      );
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Sphere());
    const e = this.attributes.position,
      a = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      (console.error(
        "THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
        this,
      ),
        this.boundingSphere.set(new Vector3(), 1 / 0));
      return;
    }
    if (e) {
      const o = this.boundingSphere.center;
      if ((Us.setFromBufferAttribute(e), a))
        for (let n = 0, r = a.length; n < r; n++) {
          const i = a[n];
          (kc.setFromBufferAttribute(i),
            this.morphTargetsRelative
              ? (Bo.addVectors(Us.min, kc.min),
                Us.expandByPoint(Bo),
                Bo.addVectors(Us.max, kc.max),
                Us.expandByPoint(Bo))
              : (Us.expandByPoint(kc.min), Us.expandByPoint(kc.max)));
        }
      Us.getCenter(o);
      let s = 0;
      for (let n = 0, r = e.count; n < r; n++)
        (Bo.fromBufferAttribute(e, n), (s = Math.max(s, o.distanceToSquared(Bo))));
      if (a)
        for (let n = 0, r = a.length; n < r; n++) {
          const i = a[n],
            l = this.morphTargetsRelative;
          for (let d = 0, c = i.count; d < c; d++)
            (Bo.fromBufferAttribute(i, d),
              l && (Nl.fromBufferAttribute(e, d), Bo.add(Nl)),
              (s = Math.max(s, o.distanceToSquared(Bo))));
        }
      ((this.boundingSphere.radius = Math.sqrt(s)),
        isNaN(this.boundingSphere.radius) &&
          console.error(
            'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
            this,
          ));
    }
  }
  computeTangents() {
    const e = this.index,
      a = this.attributes;
    if (e === null || a.position === void 0 || a.normal === void 0 || a.uv === void 0) {
      console.error(
        "THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
      );
      return;
    }
    const o = a.position,
      s = a.normal,
      n = a.uv;
    this.hasAttribute("tangent") === !1 &&
      this.setAttribute("tangent", new BufferAttribute(new Float32Array(4 * o.count), 4));
    const r = this.getAttribute("tangent"),
      i = [],
      l = [];
    for (let E = 0; E < o.count; E++) ((i[E] = new Vector3()), (l[E] = new Vector3()));
    const d = new Vector3(),
      c = new Vector3(),
      u = new Vector3(),
      m = new Vector2(),
      h = new Vector2(),
      p = new Vector2(),
      f = new Vector3(),
      v = new Vector3();
    function g(E, A, S) {
      (d.fromBufferAttribute(o, E),
        c.fromBufferAttribute(o, A),
        u.fromBufferAttribute(o, S),
        m.fromBufferAttribute(n, E),
        h.fromBufferAttribute(n, A),
        p.fromBufferAttribute(n, S),
        c.sub(d),
        u.sub(d),
        h.sub(m),
        p.sub(m));
      const k = 1 / (h.x * p.y - p.x * h.y);
      isFinite(k) &&
        (f.copy(c).multiplyScalar(p.y).addScaledVector(u, -h.y).multiplyScalar(k),
        v.copy(u).multiplyScalar(h.x).addScaledVector(c, -p.x).multiplyScalar(k),
        i[E].add(f),
        i[A].add(f),
        i[S].add(f),
        l[E].add(v),
        l[A].add(v),
        l[S].add(v));
    }
    let b = this.groups;
    b.length === 0 && (b = [{ start: 0, count: e.count }]);
    for (let E = 0, A = b.length; E < A; ++E) {
      const S = b[E],
        k = S.start,
        q = S.count;
      for (let R = k, I = k + q; R < I; R += 3) g(e.getX(R + 0), e.getX(R + 1), e.getX(R + 2));
    }
    const x = new Vector3(),
      y = new Vector3(),
      M = new Vector3(),
      w = new Vector3();
    function C(E) {
      (M.fromBufferAttribute(s, E), w.copy(M));
      const A = i[E];
      (x.copy(A), x.sub(M.multiplyScalar(M.dot(A))).normalize(), y.crossVectors(w, A));
      const k = y.dot(l[E]) < 0 ? -1 : 1;
      r.setXYZW(E, x.x, x.y, x.z, k);
    }
    for (let E = 0, A = b.length; E < A; ++E) {
      const S = b[E],
        k = S.start,
        q = S.count;
      for (let R = k, I = k + q; R < I; R += 3) (C(e.getX(R + 0)), C(e.getX(R + 1)), C(e.getX(R + 2)));
    }
  }
  computeVertexNormals() {
    const e = this.index,
      a = this.getAttribute("position");
    if (a !== void 0) {
      let o = this.getAttribute("normal");
      if (o === void 0)
        ((o = new BufferAttribute(new Float32Array(a.count * 3), 3)), this.setAttribute("normal", o));
      else for (let m = 0, h = o.count; m < h; m++) o.setXYZ(m, 0, 0, 0);
      const s = new Vector3(),
        n = new Vector3(),
        r = new Vector3(),
        i = new Vector3(),
        l = new Vector3(),
        d = new Vector3(),
        c = new Vector3(),
        u = new Vector3();
      if (e)
        for (let m = 0, h = e.count; m < h; m += 3) {
          const p = e.getX(m + 0),
            f = e.getX(m + 1),
            v = e.getX(m + 2);
          (s.fromBufferAttribute(a, p),
            n.fromBufferAttribute(a, f),
            r.fromBufferAttribute(a, v),
            c.subVectors(r, n),
            u.subVectors(s, n),
            c.cross(u),
            i.fromBufferAttribute(o, p),
            l.fromBufferAttribute(o, f),
            d.fromBufferAttribute(o, v),
            i.add(c),
            l.add(c),
            d.add(c),
            o.setXYZ(p, i.x, i.y, i.z),
            o.setXYZ(f, l.x, l.y, l.z),
            o.setXYZ(v, d.x, d.y, d.z));
        }
      else
        for (let m = 0, h = a.count; m < h; m += 3)
          (s.fromBufferAttribute(a, m + 0),
            n.fromBufferAttribute(a, m + 1),
            r.fromBufferAttribute(a, m + 2),
            c.subVectors(r, n),
            u.subVectors(s, n),
            c.cross(u),
            o.setXYZ(m + 0, c.x, c.y, c.z),
            o.setXYZ(m + 1, c.x, c.y, c.z),
            o.setXYZ(m + 2, c.x, c.y, c.z));
      (this.normalizeNormals(), (o.needsUpdate = !0));
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let a = 0, o = e.count; a < o; a++)
      (Bo.fromBufferAttribute(e, a), Bo.normalize(), e.setXYZ(a, Bo.x, Bo.y, Bo.z));
  }
  toNonIndexed() {
    function e(i, l) {
      const d = i.array,
        c = i.itemSize,
        u = i.normalized,
        m = new d.constructor(l.length * c);
      let h = 0,
        p = 0;
      for (let f = 0, v = l.length; f < v; f++) {
        i.isInterleavedBufferAttribute ? (h = l[f] * i.data.stride + i.offset) : (h = l[f] * c);
        for (let g = 0; g < c; g++) m[p++] = d[h++];
      }
      return new BufferAttribute(m, c, u);
    }
    if (this.index === null)
      return (
        console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),
        this
      );
    const a = new BufferGeometry(),
      o = this.index.array,
      s = this.attributes;
    for (const i in s) {
      const l = s[i],
        d = e(l, o);
      a.setAttribute(i, d);
    }
    const n = this.morphAttributes;
    for (const i in n) {
      const l = [],
        d = n[i];
      for (let c = 0, u = d.length; c < u; c++) {
        const m = d[c],
          h = e(m, o);
        l.push(h);
      }
      a.morphAttributes[i] = l;
    }
    a.morphTargetsRelative = this.morphTargetsRelative;
    const r = this.groups;
    for (let i = 0, l = r.length; i < l; i++) {
      const d = r[i];
      a.addGroup(d.start, d.count, d.materialIndex);
    }
    return a;
  }
  toJSON() {
    const e = { metadata: { version: 4.6, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (
      ((e.uuid = this.uuid),
      (e.type = this.type),
      this.name !== "" && (e.name = this.name),
      Object.keys(this.userData).length > 0 && (e.userData = this.userData),
      this.parameters !== void 0)
    ) {
      const l = this.parameters;
      for (const d in l) l[d] !== void 0 && (e[d] = l[d]);
      return e;
    }
    e.data = { attributes: {} };
    const a = this.index;
    a !== null &&
      (e.data.index = { type: a.array.constructor.name, array: Array.prototype.slice.call(a.array) });
    const o = this.attributes;
    for (const l in o) {
      const d = o[l];
      e.data.attributes[l] = d.toJSON(e.data);
    }
    const s = {};
    let n = !1;
    for (const l in this.morphAttributes) {
      const d = this.morphAttributes[l],
        c = [];
      for (let u = 0, m = d.length; u < m; u++) {
        const h = d[u];
        c.push(h.toJSON(e.data));
      }
      c.length > 0 && ((s[l] = c), (n = !0));
    }
    n && ((e.data.morphAttributes = s), (e.data.morphTargetsRelative = this.morphTargetsRelative));
    const r = this.groups;
    r.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(r)));
    const i = this.boundingSphere;
    return (i !== null && (e.data.boundingSphere = { center: i.center.toArray(), radius: i.radius }), e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    ((this.index = null),
      (this.attributes = {}),
      (this.morphAttributes = {}),
      (this.groups = []),
      (this.boundingBox = null),
      (this.boundingSphere = null));
    const a = {};
    this.name = e.name;
    const o = e.index;
    o !== null && this.setIndex(o.clone(a));
    const s = e.attributes;
    for (const d in s) {
      const c = s[d];
      this.setAttribute(d, c.clone(a));
    }
    const n = e.morphAttributes;
    for (const d in n) {
      const c = [],
        u = n[d];
      for (let m = 0, h = u.length; m < h; m++) c.push(u[m].clone(a));
      this.morphAttributes[d] = c;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const r = e.groups;
    for (let d = 0, c = r.length; d < c; d++) {
      const u = r[d];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const i = e.boundingBox;
    i !== null && (this.boundingBox = i.clone());
    const l = e.boundingSphere;
    return (
      l !== null && (this.boundingSphere = l.clone()),
      (this.drawRange.start = e.drawRange.start),
      (this.drawRange.count = e.drawRange.count),
      (this.userData = e.userData),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const jx = new Matrix4();
const Di = new QA();
const Gm = new Sphere();
const Ix = new Vector3();
const Om = new Vector3();
const Vm = new Vector3();
const Um = new Vector3();
const a0 = new Vector3();
const Wm = new Vector3();
const Hx = new Vector3();
const Km = new Vector3();
class Mesh extends Object3D {
  constructor(e = new BufferGeometry(), a = new MeshBasicMaterial()) {
    (super(),
      (this.isMesh = !0),
      (this.type = "Mesh"),
      (this.geometry = e),
      (this.material = a),
      this.updateMorphTargets());
  }
  copy(e, a) {
    return (
      super.copy(e, a),
      e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()),
      e.morphTargetDictionary !== void 0 &&
        (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)),
      (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
      (this.geometry = e.geometry),
      this
    );
  }
  updateMorphTargets() {
    const a = this.geometry.morphAttributes,
      o = Object.keys(a);
    if (o.length > 0) {
      const s = a[o[0]];
      if (s !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let n = 0, r = s.length; n < r; n++) {
          const i = s[n].name || String(n);
          (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[i] = n));
        }
      }
    }
  }
  getVertexPosition(e, a) {
    const o = this.geometry,
      s = o.attributes.position,
      n = o.morphAttributes.position,
      r = o.morphTargetsRelative;
    a.fromBufferAttribute(s, e);
    const i = this.morphTargetInfluences;
    if (n && i) {
      Wm.set(0, 0, 0);
      for (let l = 0, d = n.length; l < d; l++) {
        const c = i[l],
          u = n[l];
        c !== 0 &&
          (a0.fromBufferAttribute(u, e), r ? Wm.addScaledVector(a0, c) : Wm.addScaledVector(a0.sub(a), c));
      }
      a.add(Wm);
    }
    return a;
  }
  raycast(e, a) {
    const o = this.geometry,
      s = this.material,
      n = this.matrixWorld;
    s !== void 0 &&
      (o.boundingSphere === null && o.computeBoundingSphere(),
      Gm.copy(o.boundingSphere),
      Gm.applyMatrix4(n),
      Di.copy(e.ray).recast(e.near),
      !(
        Gm.containsPoint(Di.origin) === !1 &&
        (Di.intersectSphere(Gm, Ix) === null || Di.origin.distanceToSquared(Ix) > (e.far - e.near) ** 2)
      ) &&
        (jx.copy(n).invert(),
        Di.copy(e.ray).applyMatrix4(jx),
        !(o.boundingBox !== null && Di.intersectsBox(o.boundingBox) === !1) &&
          this._computeIntersections(e, a, Di)));
  }
  _computeIntersections(e, a, o) {
    let s;
    const n = this.geometry,
      r = this.material,
      i = n.index,
      l = n.attributes.position,
      d = n.attributes.uv,
      c = n.attributes.uv1,
      u = n.attributes.normal,
      m = n.groups,
      h = n.drawRange;
    if (i !== null)
      if (Array.isArray(r))
        for (let p = 0, f = m.length; p < f; p++) {
          const v = m[p],
            g = r[v.materialIndex],
            b = Math.max(v.start, h.start),
            x = Math.min(i.count, Math.min(v.start + v.count, h.start + h.count));
          for (let y = b, M = x; y < M; y += 3) {
            const w = i.getX(y),
              C = i.getX(y + 1),
              E = i.getX(y + 2);
            ((s = $m(this, g, e, o, d, c, u, w, C, E)),
              s && ((s.faceIndex = Math.floor(y / 3)), (s.face.materialIndex = v.materialIndex), a.push(s)));
          }
        }
      else {
        const p = Math.max(0, h.start),
          f = Math.min(i.count, h.start + h.count);
        for (let v = p, g = f; v < g; v += 3) {
          const b = i.getX(v),
            x = i.getX(v + 1),
            y = i.getX(v + 2);
          ((s = $m(this, r, e, o, d, c, u, b, x, y)), s && ((s.faceIndex = Math.floor(v / 3)), a.push(s)));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(r))
        for (let p = 0, f = m.length; p < f; p++) {
          const v = m[p],
            g = r[v.materialIndex],
            b = Math.max(v.start, h.start),
            x = Math.min(l.count, Math.min(v.start + v.count, h.start + h.count));
          for (let y = b, M = x; y < M; y += 3) {
            const w = y,
              C = y + 1,
              E = y + 2;
            ((s = $m(this, g, e, o, d, c, u, w, C, E)),
              s && ((s.faceIndex = Math.floor(y / 3)), (s.face.materialIndex = v.materialIndex), a.push(s)));
          }
        }
      else {
        const p = Math.max(0, h.start),
          f = Math.min(l.count, h.start + h.count);
        for (let v = p, g = f; v < g; v += 3) {
          const b = v,
            x = v + 1,
            y = v + 2;
          ((s = $m(this, r, e, o, d, c, u, b, x, y)), s && ((s.faceIndex = Math.floor(v / 3)), a.push(s)));
        }
      }
  }
}
function SF(t, e, a, o, s, n, r, i) {
  let l;
  if (
    (e.side === Fs
      ? (l = o.intersectTriangle(r, n, s, !0, i))
      : (l = o.intersectTriangle(s, n, r, e.side === fi, i)),
    l === null)
  )
    return null;
  (Km.copy(i), Km.applyMatrix4(t.matrixWorld));
  const d = a.ray.origin.distanceTo(Km);
  return d < a.near || d > a.far ? null : { distance: d, point: Km.clone(), object: t };
}
function $m(t, e, a, o, s, n, r, i, l, d) {
  (t.getVertexPosition(i, Om), t.getVertexPosition(l, Vm), t.getVertexPosition(d, Um));
  const c = SF(t, e, a, o, Om, Vm, Um, Hx);
  if (c) {
    const u = new Vector3();
    (Hn_2.getBarycoord(Hx, Om, Vm, Um, u),
      s && (c.uv = Hn_2.getInterpolatedAttribute(s, i, l, d, u, new Vector2())),
      n && (c.uv1 = Hn_2.getInterpolatedAttribute(n, i, l, d, u, new Vector2())),
      r &&
        ((c.normal = Hn_2.getInterpolatedAttribute(r, i, l, d, u, new Vector3())),
        c.normal.dot(o.direction) > 0 && c.normal.multiplyScalar(-1)));
    const m = { a: i, b: l, c: d, normal: new Vector3(), materialIndex: 0 };
    (Hn_2.getNormal(Om, Vm, Um, m.normal), (c.face = m), (c.barycoord = u));
  }
  return c;
}
class BoxGeometry extends BufferGeometry {
  constructor(e = 1, a = 1, o = 1, s = 1, n = 1, r = 1) {
    (super(),
      (this.type = "BoxGeometry"),
      (this.parameters = {
        width: e,
        height: a,
        depth: o,
        widthSegments: s,
        heightSegments: n,
        depthSegments: r,
      }));
    const i = this;
    ((s = Math.floor(s)), (n = Math.floor(n)), (r = Math.floor(r)));
    const l = [],
      d = [],
      c = [],
      u = [];
    let m = 0,
      h = 0;
    (p("z", "y", "x", -1, -1, o, a, e, r, n, 0),
      p("z", "y", "x", 1, -1, o, a, -e, r, n, 1),
      p("x", "z", "y", 1, 1, e, o, a, s, r, 2),
      p("x", "z", "y", 1, -1, e, o, -a, s, r, 3),
      p("x", "y", "z", 1, -1, e, a, o, s, n, 4),
      p("x", "y", "z", -1, -1, e, a, -o, s, n, 5),
      this.setIndex(l),
      this.setAttribute("position", new Te(d, 3)),
      this.setAttribute("normal", new Te(c, 3)),
      this.setAttribute("uv", new Te(u, 2)));
    function p(f, v, g, b, x, y, M, w, C, E, A) {
      const S = y / C,
        k = M / E,
        q = y / 2,
        R = M / 2,
        I = w / 2,
        H = C + 1,
        j = E + 1;
      let G = 0,
        N = 0;
      const W = new Vector3();
      for (let ne = 0; ne < j; ne++) {
        const pe = ne * k - R;
        for (let Pe = 0; Pe < H; Pe++) {
          const Ue = Pe * S - q;
          ((W[f] = Ue * b),
            (W[v] = pe * x),
            (W[g] = I),
            d.push(W.x, W.y, W.z),
            (W[f] = 0),
            (W[v] = 0),
            (W[g] = w > 0 ? 1 : -1),
            c.push(W.x, W.y, W.z),
            u.push(Pe / C),
            u.push(1 - ne / E),
            (G += 1));
        }
      }
      for (let ne = 0; ne < E; ne++)
        for (let pe = 0; pe < C; pe++) {
          const Pe = m + pe + H * ne,
            Ue = m + pe + H * (ne + 1),
            Z = m + (pe + 1) + H * (ne + 1),
            ge = m + (pe + 1) + H * ne;
          (l.push(Pe, Ue, ge), l.push(Ue, Z, ge), (N += 6));
        }
      (i.addGroup(h, N, A), (h += N), (m += G));
    }
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new BoxGeometry(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
function Vd(t) {
  const e = {};
  for (const a in t) {
    e[a] = {};
    for (const o in t[a]) {
      const s = t[a][o];
      s &&
      (s.isColor ||
        s.isMatrix3 ||
        s.isMatrix4 ||
        s.isVector2 ||
        s.isVector3 ||
        s.isVector4 ||
        s.isTexture ||
        s.isQuaternion)
        ? s.isRenderTargetTexture
          ? (console.warn(
              "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
            ),
            (e[a][o] = null))
          : (e[a][o] = s.clone())
        : Array.isArray(s)
          ? (e[a][o] = s.slice())
          : (e[a][o] = s);
    }
  }
  return e;
}
function _s(t) {
  const e = {};
  for (let a = 0; a < t.length; a++) {
    const o = Vd(t[a]);
    for (const s in o) e[s] = o[s];
  }
  return e;
}
function wF(t) {
  const e = [];
  for (let a = 0; a < t.length; a++) e.push(t[a].clone());
  return e;
}
function oE(t) {
  const e = t.getRenderTarget();
  return e === null
    ? t.outputColorSpace
    : e.isXRRenderTarget === !0
      ? e.texture.colorSpace
      : dt.workingColorSpace;
}
const MF = { clone: Vd, merge: _s };
var CF = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`;
var AF = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class ShaderMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isShaderMaterial = !0),
      (this.type = "ShaderMaterial"),
      (this.defines = {}),
      (this.uniforms = {}),
      (this.uniformsGroups = []),
      (this.vertexShader = CF),
      (this.fragmentShader = AF),
      (this.linewidth = 1),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.fog = !1),
      (this.lights = !1),
      (this.clipping = !1),
      (this.forceSinglePass = !0),
      (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
      (this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }),
      (this.index0AttributeName = void 0),
      (this.uniformsNeedUpdate = !1),
      (this.glslVersion = null),
      e !== void 0 && this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.fragmentShader = e.fragmentShader),
      (this.vertexShader = e.vertexShader),
      (this.uniforms = Vd(e.uniforms)),
      (this.uniformsGroups = wF(e.uniformsGroups)),
      (this.defines = Object.assign({}, e.defines)),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      (this.fog = e.fog),
      (this.lights = e.lights),
      (this.clipping = e.clipping),
      (this.extensions = Object.assign({}, e.extensions)),
      (this.glslVersion = e.glslVersion),
      this
    );
  }
  toJSON(e) {
    const a = super.toJSON(e);
    ((a.glslVersion = this.glslVersion), (a.uniforms = {}));
    for (const s in this.uniforms) {
      const r = this.uniforms[s].value;
      r && r.isTexture
        ? (a.uniforms[s] = { type: "t", value: r.toJSON(e).uuid })
        : r && r.isColor
          ? (a.uniforms[s] = { type: "c", value: r.getHex() })
          : r && r.isVector2
            ? (a.uniforms[s] = { type: "v2", value: r.toArray() })
            : r && r.isVector3
              ? (a.uniforms[s] = { type: "v3", value: r.toArray() })
              : r && r.isVector4
                ? (a.uniforms[s] = { type: "v4", value: r.toArray() })
                : r && r.isMatrix3
                  ? (a.uniforms[s] = { type: "m3", value: r.toArray() })
                  : r && r.isMatrix4
                    ? (a.uniforms[s] = { type: "m4", value: r.toArray() })
                    : (a.uniforms[s] = { value: r });
    }
    (Object.keys(this.defines).length > 0 && (a.defines = this.defines),
      (a.vertexShader = this.vertexShader),
      (a.fragmentShader = this.fragmentShader),
      (a.lights = this.lights),
      (a.clipping = this.clipping));
    const o = {};
    for (const s in this.extensions) this.extensions[s] === !0 && (o[s] = !0);
    return (Object.keys(o).length > 0 && (a.extensions = o), a);
  }
}
class Camera extends Object3D {
  constructor() {
    (super(),
      (this.isCamera = !0),
      (this.type = "Camera"),
      (this.matrixWorldInverse = new Matrix4()),
      (this.projectionMatrix = new Matrix4()),
      (this.projectionMatrixInverse = new Matrix4()),
      (this.coordinateSystem = Ar));
  }
  copy(e, a) {
    return (
      super.copy(e, a),
      this.matrixWorldInverse.copy(e.matrixWorldInverse),
      this.projectionMatrix.copy(e.projectionMatrix),
      this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
      (this.coordinateSystem = e.coordinateSystem),
      this
    );
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    (super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert());
  }
  updateWorldMatrix(e, a) {
    (super.updateWorldMatrix(e, a), this.matrixWorldInverse.copy(this.matrixWorld).invert());
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Qr = new Vector3();
const Nx = new Vector2();
const Gx = new Vector2();
class PerspectiveCamera extends Camera {
  constructor(e = 50, a = 1, o = 0.1, s = 2e3) {
    (super(),
      (this.isPerspectiveCamera = !0),
      (this.type = "PerspectiveCamera"),
      (this.fov = e),
      (this.zoom = 1),
      (this.near = o),
      (this.far = s),
      (this.focus = 10),
      (this.aspect = a),
      (this.view = null),
      (this.filmGauge = 35),
      (this.filmOffset = 0),
      this.updateProjectionMatrix());
  }
  copy(e, a) {
    return (
      super.copy(e, a),
      (this.fov = e.fov),
      (this.zoom = e.zoom),
      (this.near = e.near),
      (this.far = e.far),
      (this.focus = e.focus),
      (this.aspect = e.aspect),
      (this.view = e.view === null ? null : Object.assign({}, e.view)),
      (this.filmGauge = e.filmGauge),
      (this.filmOffset = e.filmOffset),
      this
    );
  }
  setFocalLength(e) {
    const a = (0.5 * this.getFilmHeight()) / e;
    ((this.fov = Tb * 2 * Math.atan(a)), this.updateProjectionMatrix());
  }
  getFocalLength() {
    const e = Math.tan(Dg * 0.5 * this.fov);
    return (0.5 * this.getFilmHeight()) / e;
  }
  getEffectiveFOV() {
    return Tb * 2 * Math.atan(Math.tan(Dg * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, a, o) {
    (Qr.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
      a.set(Qr.x, Qr.y).multiplyScalar(-e / Qr.z),
      Qr.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
      o.set(Qr.x, Qr.y).multiplyScalar(-e / Qr.z));
  }
  getViewSize(e, a) {
    return (this.getViewBounds(e, Nx, Gx), a.subVectors(Gx, Nx));
  }
  setViewOffset(e, a, o, s, n, r) {
    ((this.aspect = e / a),
      this.view === null &&
        (this.view = {
          enabled: !0,
          fullWidth: 1,
          fullHeight: 1,
          offsetX: 0,
          offsetY: 0,
          width: 1,
          height: 1,
        }),
      (this.view.enabled = !0),
      (this.view.fullWidth = e),
      (this.view.fullHeight = a),
      (this.view.offsetX = o),
      (this.view.offsetY = s),
      (this.view.width = n),
      (this.view.height = r),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    const e = this.near;
    let a = (e * Math.tan(Dg * 0.5 * this.fov)) / this.zoom,
      o = 2 * a,
      s = this.aspect * o,
      n = -0.5 * s;
    const r = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = r.fullWidth,
        d = r.fullHeight;
      ((n += (r.offsetX * s) / l), (a -= (r.offsetY * o) / d), (s *= r.width / l), (o *= r.height / d));
    }
    const i = this.filmOffset;
    (i !== 0 && (n += (e * i) / this.getFilmWidth()),
      this.projectionMatrix.makePerspective(n, n + s, a, a - o, e, this.far, this.coordinateSystem),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(e) {
    const a = super.toJSON(e);
    return (
      (a.object.fov = this.fov),
      (a.object.zoom = this.zoom),
      (a.object.near = this.near),
      (a.object.far = this.far),
      (a.object.focus = this.focus),
      (a.object.aspect = this.aspect),
      this.view !== null && (a.object.view = Object.assign({}, this.view)),
      (a.object.filmGauge = this.filmGauge),
      (a.object.filmOffset = this.filmOffset),
      a
    );
  }
}
const Gl = -90;
const Ol = 1;
class CubeCamera extends Object3D {
  constructor(e, a, o) {
    (super(),
      (this.type = "CubeCamera"),
      (this.renderTarget = o),
      (this.coordinateSystem = null),
      (this.activeMipmapLevel = 0));
    const s = new PerspectiveCamera(Gl, Ol, e, a);
    ((s.layers = this.layers), this.add(s));
    const n = new PerspectiveCamera(Gl, Ol, e, a);
    ((n.layers = this.layers), this.add(n));
    const r = new PerspectiveCamera(Gl, Ol, e, a);
    ((r.layers = this.layers), this.add(r));
    const i = new PerspectiveCamera(Gl, Ol, e, a);
    ((i.layers = this.layers), this.add(i));
    const l = new PerspectiveCamera(Gl, Ol, e, a);
    ((l.layers = this.layers), this.add(l));
    const d = new PerspectiveCamera(Gl, Ol, e, a);
    ((d.layers = this.layers), this.add(d));
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem,
      a = this.children.concat(),
      [o, s, n, r, i, l] = a;
    for (const d of a) this.remove(d);
    if (e === Ar)
      (o.up.set(0, 1, 0),
        o.lookAt(1, 0, 0),
        s.up.set(0, 1, 0),
        s.lookAt(-1, 0, 0),
        n.up.set(0, 0, -1),
        n.lookAt(0, 1, 0),
        r.up.set(0, 0, 1),
        r.lookAt(0, -1, 0),
        i.up.set(0, 1, 0),
        i.lookAt(0, 0, 1),
        l.up.set(0, 1, 0),
        l.lookAt(0, 0, -1));
    else if (e === Wp)
      (o.up.set(0, -1, 0),
        o.lookAt(-1, 0, 0),
        s.up.set(0, -1, 0),
        s.lookAt(1, 0, 0),
        n.up.set(0, 0, 1),
        n.lookAt(0, 1, 0),
        r.up.set(0, 0, -1),
        r.lookAt(0, -1, 0),
        i.up.set(0, -1, 0),
        i.lookAt(0, 0, 1),
        l.up.set(0, -1, 0),
        l.lookAt(0, 0, -1));
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const d of a) (this.add(d), d.updateMatrixWorld());
  }
  update(e, a) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: o, activeMipmapLevel: s } = this;
    this.coordinateSystem !== e.coordinateSystem &&
      ((this.coordinateSystem = e.coordinateSystem), this.updateCoordinateSystem());
    const [n, r, i, l, d, c] = this.children,
      u = e.getRenderTarget(),
      m = e.getActiveCubeFace(),
      h = e.getActiveMipmapLevel(),
      p = e.xr.enabled;
    e.xr.enabled = !1;
    const f = o.texture.generateMipmaps;
    ((o.texture.generateMipmaps = !1),
      e.setRenderTarget(o, 0, s),
      e.render(a, n),
      e.setRenderTarget(o, 1, s),
      e.render(a, r),
      e.setRenderTarget(o, 2, s),
      e.render(a, i),
      e.setRenderTarget(o, 3, s),
      e.render(a, l),
      e.setRenderTarget(o, 4, s),
      e.render(a, d),
      (o.texture.generateMipmaps = f),
      e.setRenderTarget(o, 5, s),
      e.render(a, c),
      e.setRenderTarget(u, m, h),
      (e.xr.enabled = p),
      (o.texture.needsPMREMUpdate = !0));
  }
}
class CubeTexture extends Texture {
  constructor(e, a, o, s, n, r, i, l, d, c) {
    ((e = e !== void 0 ? e : []),
      (a = a !== void 0 ? a : Hd),
      super(e, a, o, s, n, r, i, l, d, c),
      (this.isCubeTexture = !0),
      (this.flipY = !1));
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class WebGLCubeRenderTarget extends WebGLRenderTarget {
  constructor(e = 1, a = {}) {
    (super(e, e, a), (this.isWebGLCubeRenderTarget = !0));
    const o = { width: e, height: e, depth: 1 },
      s = [o, o, o, o, o, o];
    ((this.texture = new CubeTexture(
      s,
      a.mapping,
      a.wrapS,
      a.wrapT,
      a.magFilter,
      a.minFilter,
      a.format,
      a.type,
      a.anisotropy,
      a.colorSpace,
    )),
      (this.texture.isRenderTargetTexture = !0),
      (this.texture.generateMipmaps = a.generateMipmaps !== void 0 ? a.generateMipmaps : !1),
      (this.texture.minFilter = a.minFilter !== void 0 ? a.minFilter : Ls));
  }
  fromEquirectangularTexture(e, a) {
    ((this.texture.type = a.type),
      (this.texture.colorSpace = a.colorSpace),
      (this.texture.generateMipmaps = a.generateMipmaps),
      (this.texture.minFilter = a.minFilter),
      (this.texture.magFilter = a.magFilter));
    const o = {
        uniforms: { tEquirect: { value: null } },
        vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
        fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
      },
      s = new BoxGeometry(5, 5, 5),
      n = new ShaderMaterial({
        name: "CubemapFromEquirect",
        uniforms: Vd(o.uniforms),
        vertexShader: o.vertexShader,
        fragmentShader: o.fragmentShader,
        side: Fs,
        blending: mi,
      });
    n.uniforms.tEquirect.value = a;
    const r = new Mesh(s, n),
      i = a.minFilter;
    return (
      a.minFilter === sl && (a.minFilter = Ls),
      new CubeCamera(1, 10, this).update(e, r),
      (a.minFilter = i),
      r.geometry.dispose(),
      r.material.dispose(),
      this
    );
  }
  clear(e, a, o, s) {
    const n = e.getRenderTarget();
    for (let r = 0; r < 6; r++) (e.setRenderTarget(this, r), e.clear(a, o, s));
    e.setRenderTarget(n);
  }
}
class Scene extends Object3D {
  constructor() {
    (super(),
      (this.isScene = !0),
      (this.type = "Scene"),
      (this.background = null),
      (this.environment = null),
      (this.fog = null),
      (this.backgroundBlurriness = 0),
      (this.backgroundIntensity = 1),
      (this.backgroundRotation = new Euler()),
      (this.environmentIntensity = 1),
      (this.environmentRotation = new Euler()),
      (this.overrideMaterial = null),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
  }
  copy(e, a) {
    return (
      super.copy(e, a),
      e.background !== null && (this.background = e.background.clone()),
      e.environment !== null && (this.environment = e.environment.clone()),
      e.fog !== null && (this.fog = e.fog.clone()),
      (this.backgroundBlurriness = e.backgroundBlurriness),
      (this.backgroundIntensity = e.backgroundIntensity),
      this.backgroundRotation.copy(e.backgroundRotation),
      (this.environmentIntensity = e.environmentIntensity),
      this.environmentRotation.copy(e.environmentRotation),
      e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()),
      (this.matrixAutoUpdate = e.matrixAutoUpdate),
      this
    );
  }
  toJSON(e) {
    const a = super.toJSON(e);
    return (
      this.fog !== null && (a.object.fog = this.fog.toJSON()),
      this.backgroundBlurriness > 0 && (a.object.backgroundBlurriness = this.backgroundBlurriness),
      this.backgroundIntensity !== 1 && (a.object.backgroundIntensity = this.backgroundIntensity),
      (a.object.backgroundRotation = this.backgroundRotation.toArray()),
      this.environmentIntensity !== 1 && (a.object.environmentIntensity = this.environmentIntensity),
      (a.object.environmentRotation = this.environmentRotation.toArray()),
      a
    );
  }
}
class DataTexture extends Texture {
  constructor(e = null, a = 1, o = 1, s, n, r, i, l, d = hs, c = hs, u, m) {
    (super(null, r, i, l, d, c, s, n, u, m),
      (this.isDataTexture = !0),
      (this.image = { data: e, width: a, height: o }),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
}
class InstancedBufferAttribute extends BufferAttribute {
  constructor(e, a, o, s = 1) {
    (super(e, a, o), (this.isInstancedBufferAttribute = !0), (this.meshPerAttribute = s));
  }
  copy(e) {
    return (super.copy(e), (this.meshPerAttribute = e.meshPerAttribute), this);
  }
  toJSON() {
    const e = super.toJSON();
    return ((e.meshPerAttribute = this.meshPerAttribute), (e.isInstancedBufferAttribute = !0), e);
  }
}
const Vl = new Matrix4();
const Ox = new Matrix4();
const Ym = [];
const Vx = new Box3();
const TF = new Matrix4();
const Tc = new Mesh();
const zc = new Sphere();
class InstancedMesh extends Mesh {
  constructor(e, a, o) {
    (super(e, a),
      (this.isInstancedMesh = !0),
      (this.instanceMatrix = new InstancedBufferAttribute(new Float32Array(o * 16), 16)),
      (this.instanceColor = null),
      (this.morphTexture = null),
      (this.count = o),
      (this.boundingBox = null),
      (this.boundingSphere = null));
    for (let s = 0; s < o; s++) this.setMatrixAt(s, TF);
  }
  computeBoundingBox() {
    const e = this.geometry,
      a = this.count;
    (this.boundingBox === null && (this.boundingBox = new Box3()),
      e.boundingBox === null && e.computeBoundingBox(),
      this.boundingBox.makeEmpty());
    for (let o = 0; o < a; o++)
      (this.getMatrixAt(o, Vl), Vx.copy(e.boundingBox).applyMatrix4(Vl), this.boundingBox.union(Vx));
  }
  computeBoundingSphere() {
    const e = this.geometry,
      a = this.count;
    (this.boundingSphere === null && (this.boundingSphere = new Sphere()),
      e.boundingSphere === null && e.computeBoundingSphere(),
      this.boundingSphere.makeEmpty());
    for (let o = 0; o < a; o++)
      (this.getMatrixAt(o, Vl), zc.copy(e.boundingSphere).applyMatrix4(Vl), this.boundingSphere.union(zc));
  }
  copy(e, a) {
    return (
      super.copy(e, a),
      this.instanceMatrix.copy(e.instanceMatrix),
      e.morphTexture !== null && (this.morphTexture = e.morphTexture.clone()),
      e.instanceColor !== null && (this.instanceColor = e.instanceColor.clone()),
      (this.count = e.count),
      e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()),
      e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()),
      this
    );
  }
  getColorAt(e, a) {
    a.fromArray(this.instanceColor.array, e * 3);
  }
  getMatrixAt(e, a) {
    a.fromArray(this.instanceMatrix.array, e * 16);
  }
  getMorphAt(e, a) {
    const o = a.morphTargetInfluences,
      s = this.morphTexture.source.data.data,
      n = o.length + 1,
      r = e * n + 1;
    for (let i = 0; i < o.length; i++) o[i] = s[r + i];
  }
  raycast(e, a) {
    const o = this.matrixWorld,
      s = this.count;
    if (
      ((Tc.geometry = this.geometry),
      (Tc.material = this.material),
      Tc.material !== void 0 &&
        (this.boundingSphere === null && this.computeBoundingSphere(),
        zc.copy(this.boundingSphere),
        zc.applyMatrix4(o),
        e.ray.intersectsSphere(zc) !== !1))
    )
      for (let n = 0; n < s; n++) {
        (this.getMatrixAt(n, Vl), Ox.multiplyMatrices(o, Vl), (Tc.matrixWorld = Ox), Tc.raycast(e, Ym));
        for (let r = 0, i = Ym.length; r < i; r++) {
          const l = Ym[r];
          ((l.instanceId = n), (l.object = this), a.push(l));
        }
        Ym.length = 0;
      }
  }
  setColorAt(e, a) {
    (this.instanceColor === null &&
      (this.instanceColor = new InstancedBufferAttribute(
        new Float32Array(this.instanceMatrix.count * 3).fill(1),
        3,
      )),
      a.toArray(this.instanceColor.array, e * 3));
  }
  setMatrixAt(e, a) {
    a.toArray(this.instanceMatrix.array, e * 16);
  }
  setMorphAt(e, a) {
    const o = a.morphTargetInfluences,
      s = o.length + 1;
    this.morphTexture === null &&
      (this.morphTexture = new DataTexture(new Float32Array(s * this.count), s, this.count, Vy, sr));
    const n = this.morphTexture.source.data.data;
    let r = 0;
    for (let d = 0; d < o.length; d++) r += o[d];
    const i = this.geometry.morphTargetsRelative ? 1 : 1 - r,
      l = s * e;
    ((n[l] = i), n.set(o, l + 1));
  }
  updateMorphTargets() {}
  dispose() {
    return (
      this.dispatchEvent({ type: "dispose" }),
      this.morphTexture !== null && (this.morphTexture.dispose(), (this.morphTexture = null)),
      this
    );
  }
}
const t0 = new Vector3();
const zF = new Vector3();
const RF = new Matrix3();
class Plane {
  constructor(e = new Vector3(1, 0, 0), a = 0) {
    ((this.isPlane = !0), (this.normal = e), (this.constant = a));
  }
  set(e, a) {
    return (this.normal.copy(e), (this.constant = a), this);
  }
  setComponents(e, a, o, s) {
    return (this.normal.set(e, a, o), (this.constant = s), this);
  }
  setFromNormalAndCoplanarPoint(e, a) {
    return (this.normal.copy(e), (this.constant = -a.dot(this.normal)), this);
  }
  setFromCoplanarPoints(e, a, o) {
    const s = t0.subVectors(o, a).cross(zF.subVectors(e, a)).normalize();
    return (this.setFromNormalAndCoplanarPoint(s, e), this);
  }
  copy(e) {
    return (this.normal.copy(e.normal), (this.constant = e.constant), this);
  }
  normalize() {
    const e = 1 / this.normal.length();
    return (this.normal.multiplyScalar(e), (this.constant *= e), this);
  }
  negate() {
    return ((this.constant *= -1), this.normal.negate(), this);
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, a) {
    return a.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, a) {
    const o = e.delta(t0),
      s = this.normal.dot(o);
    if (s === 0) return this.distanceToPoint(e.start) === 0 ? a.copy(e.start) : null;
    const n = -(e.start.dot(this.normal) + this.constant) / s;
    return n < 0 || n > 1 ? null : a.copy(e.start).addScaledVector(o, n);
  }
  intersectsLine(e) {
    const a = this.distanceToPoint(e.start),
      o = this.distanceToPoint(e.end);
    return (a < 0 && o > 0) || (o < 0 && a > 0);
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, a) {
    const o = a || RF.getNormalMatrix(e),
      s = this.coplanarPoint(t0).applyMatrix4(e),
      n = this.normal.applyMatrix3(o).normalize();
    return ((this.constant = -s.dot(n)), this);
  }
  translate(e) {
    return ((this.constant -= e.dot(this.normal)), this);
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Fi = new Sphere();
const Xm = new Vector3();
class iE {
  constructor(
    e = new Plane(),
    a = new Plane(),
    o = new Plane(),
    s = new Plane(),
    n = new Plane(),
    r = new Plane(),
  ) {
    this.planes = [e, a, o, s, n, r];
  }
  set(e, a, o, s, n, r) {
    const i = this.planes;
    return (i[0].copy(e), i[1].copy(a), i[2].copy(o), i[3].copy(s), i[4].copy(n), i[5].copy(r), this);
  }
  copy(e) {
    const a = this.planes;
    for (let o = 0; o < 6; o++) a[o].copy(e.planes[o]);
    return this;
  }
  setFromProjectionMatrix(e, a = Ar) {
    const o = this.planes,
      s = e.elements,
      n = s[0],
      r = s[1],
      i = s[2],
      l = s[3],
      d = s[4],
      c = s[5],
      u = s[6],
      m = s[7],
      h = s[8],
      p = s[9],
      f = s[10],
      v = s[11],
      g = s[12],
      b = s[13],
      x = s[14],
      y = s[15];
    if (
      (o[0].setComponents(l - n, m - d, v - h, y - g).normalize(),
      o[1].setComponents(l + n, m + d, v + h, y + g).normalize(),
      o[2].setComponents(l + r, m + c, v + p, y + b).normalize(),
      o[3].setComponents(l - r, m - c, v - p, y - b).normalize(),
      o[4].setComponents(l - i, m - u, v - f, y - x).normalize(),
      a === Ar)
    )
      o[5].setComponents(l + i, m + u, v + f, y + x).normalize();
    else if (a === Wp) o[5].setComponents(i, u, f, x).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + a);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      (e.boundingSphere === null && e.computeBoundingSphere(),
        Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld));
    else {
      const a = e.geometry;
      (a.boundingSphere === null && a.computeBoundingSphere(),
        Fi.copy(a.boundingSphere).applyMatrix4(e.matrixWorld));
    }
    return this.intersectsSphere(Fi);
  }
  intersectsSprite(e) {
    return (
      Fi.center.set(0, 0, 0),
      (Fi.radius = 0.7071067811865476),
      Fi.applyMatrix4(e.matrixWorld),
      this.intersectsSphere(Fi)
    );
  }
  intersectsSphere(e) {
    const a = this.planes,
      o = e.center,
      s = -e.radius;
    for (let n = 0; n < 6; n++) if (a[n].distanceToPoint(o) < s) return !1;
    return !0;
  }
  intersectsBox(e) {
    const a = this.planes;
    for (let o = 0; o < 6; o++) {
      const s = a[o];
      if (
        ((Xm.x = s.normal.x > 0 ? e.max.x : e.min.x),
        (Xm.y = s.normal.y > 0 ? e.max.y : e.min.y),
        (Xm.z = s.normal.z > 0 ? e.max.z : e.min.z),
        s.distanceToPoint(Xm) < 0)
      )
        return !1;
    }
    return !0;
  }
  containsPoint(e) {
    const a = this.planes;
    for (let o = 0; o < 6; o++) if (a[o].distanceToPoint(e) < 0) return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class PointsMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isPointsMaterial = !0),
      (this.type = "PointsMaterial"),
      (this.color = new Color(16777215)),
      (this.map = null),
      (this.alphaMap = null),
      (this.size = 1),
      (this.sizeAttenuation = !0),
      (this.fog = !0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      this.color.copy(e.color),
      (this.map = e.map),
      (this.alphaMap = e.alphaMap),
      (this.size = e.size),
      (this.sizeAttenuation = e.sizeAttenuation),
      (this.fog = e.fog),
      this
    );
  }
}
const Ux = new Matrix4();
const zb = new QA();
const Jm = new Sphere();
const Qm = new Vector3();
class Points extends Object3D {
  constructor(e = new BufferGeometry(), a = new PointsMaterial()) {
    (super(),
      (this.isPoints = !0),
      (this.type = "Points"),
      (this.geometry = e),
      (this.material = a),
      this.updateMorphTargets());
  }
  copy(e, a) {
    return (
      super.copy(e, a),
      (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
      (this.geometry = e.geometry),
      this
    );
  }
  raycast(e, a) {
    const o = this.geometry,
      s = this.matrixWorld,
      n = e.params.Points.threshold,
      r = o.drawRange;
    if (
      (o.boundingSphere === null && o.computeBoundingSphere(),
      Jm.copy(o.boundingSphere),
      Jm.applyMatrix4(s),
      (Jm.radius += n),
      e.ray.intersectsSphere(Jm) === !1)
    )
      return;
    (Ux.copy(s).invert(), zb.copy(e.ray).applyMatrix4(Ux));
    const i = n / ((this.scale.x + this.scale.y + this.scale.z) / 3),
      l = i * i,
      d = o.index,
      u = o.attributes.position;
    if (d !== null) {
      const m = Math.max(0, r.start),
        h = Math.min(d.count, r.start + r.count);
      for (let p = m, f = h; p < f; p++) {
        const v = d.getX(p);
        (Qm.fromBufferAttribute(u, v), Wx(Qm, v, l, s, e, a, this));
      }
    } else {
      const m = Math.max(0, r.start),
        h = Math.min(u.count, r.start + r.count);
      for (let p = m, f = h; p < f; p++) (Qm.fromBufferAttribute(u, p), Wx(Qm, p, l, s, e, a, this));
    }
  }
  updateMorphTargets() {
    const a = this.geometry.morphAttributes,
      o = Object.keys(a);
    if (o.length > 0) {
      const s = a[o[0]];
      if (s !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let n = 0, r = s.length; n < r; n++) {
          const i = s[n].name || String(n);
          (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[i] = n));
        }
      }
    }
  }
}
function Wx(t, e, a, o, s, n, r) {
  const i = zb.distanceSqToPoint(t);
  if (i < a) {
    const l = new Vector3();
    (zb.closestPointToPoint(t, l), l.applyMatrix4(o));
    const d = s.ray.origin.distanceTo(l);
    if (d < s.near || d > s.far) return;
    n.push({
      distance: d,
      distanceToRay: Math.sqrt(i),
      point: l,
      index: e,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: r,
    });
  }
}
class Group extends Object3D {
  constructor() {
    (super(), (this.isGroup = !0), (this.type = "Group"));
  }
}
class CanvasTexture extends Texture {
  constructor(e, a, o, s, n, r, i, l, d) {
    (super(e, a, o, s, n, r, i, l, d), (this.isCanvasTexture = !0), (this.needsUpdate = !0));
  }
}
class DepthTexture extends Texture {
  constructor(e, a, o, s, n, r, i, l, d, c = wd) {
    if (c !== wd && c !== Od)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    (o === void 0 && c === wd && (o = fl),
      o === void 0 && c === Od && (o = Gd),
      super(null, s, n, r, i, l, c, o, d),
      (this.isDepthTexture = !0),
      (this.image = { width: e, height: a }),
      (this.magFilter = i !== void 0 ? i : hs),
      (this.minFilter = l !== void 0 ? l : hs),
      (this.flipY = !1),
      (this.generateMipmaps = !1),
      (this.compareFunction = null));
  }
  copy(e) {
    return (super.copy(e), (this.compareFunction = e.compareFunction), this);
  }
  toJSON(e) {
    const a = super.toJSON(e);
    return (this.compareFunction !== null && (a.compareFunction = this.compareFunction), a);
  }
}
class Curve {
  constructor() {
    ((this.type = "Curve"), (this.arcLengthDivisions = 200));
  }
  getPoint() {
    return (console.warn("THREE.Curve: .getPoint() not implemented."), null);
  }
  getPointAt(e, a) {
    const o = this.getUtoTmapping(e);
    return this.getPoint(o, a);
  }
  getPoints(e = 5) {
    const a = [];
    for (let o = 0; o <= e; o++) a.push(this.getPoint(o / e));
    return a;
  }
  getSpacedPoints(e = 5) {
    const a = [];
    for (let o = 0; o <= e; o++) a.push(this.getPointAt(o / e));
    return a;
  }
  getLength() {
    const e = this.getLengths();
    return e[e.length - 1];
  }
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const a = [];
    let o,
      s = this.getPoint(0),
      n = 0;
    a.push(0);
    for (let r = 1; r <= e; r++) ((o = this.getPoint(r / e)), (n += o.distanceTo(s)), a.push(n), (s = o));
    return ((this.cacheArcLengths = a), a);
  }
  updateArcLengths() {
    ((this.needsUpdate = !0), this.getLengths());
  }
  getUtoTmapping(e, a) {
    const o = this.getLengths();
    let s = 0;
    const n = o.length;
    let r;
    a ? (r = a) : (r = e * o[n - 1]);
    let i = 0,
      l = n - 1,
      d;
    for (; i <= l; )
      if (((s = Math.floor(i + (l - i) / 2)), (d = o[s] - r), d < 0)) i = s + 1;
      else if (d > 0) l = s - 1;
      else {
        l = s;
        break;
      }
    if (((s = l), o[s] === r)) return s / (n - 1);
    const c = o[s],
      m = o[s + 1] - c,
      h = (r - c) / m;
    return (s + h) / (n - 1);
  }
  getTangent(e, a) {
    let s = e - 1e-4,
      n = e + 1e-4;
    (s < 0 && (s = 0), n > 1 && (n = 1));
    const r = this.getPoint(s),
      i = this.getPoint(n),
      l = a || (r.isVector2 ? new Vector2() : new Vector3());
    return (l.copy(i).sub(r).normalize(), l);
  }
  getTangentAt(e, a) {
    const o = this.getUtoTmapping(e);
    return this.getTangent(o, a);
  }
  computeFrenetFrames(e, a) {
    const o = new Vector3(),
      s = [],
      n = [],
      r = [],
      i = new Vector3(),
      l = new Matrix4();
    for (let h = 0; h <= e; h++) {
      const p = h / e;
      s[h] = this.getTangentAt(p, new Vector3());
    }
    ((n[0] = new Vector3()), (r[0] = new Vector3()));
    let d = Number.MAX_VALUE;
    const c = Math.abs(s[0].x),
      u = Math.abs(s[0].y),
      m = Math.abs(s[0].z);
    (c <= d && ((d = c), o.set(1, 0, 0)),
      u <= d && ((d = u), o.set(0, 1, 0)),
      m <= d && o.set(0, 0, 1),
      i.crossVectors(s[0], o).normalize(),
      n[0].crossVectors(s[0], i),
      r[0].crossVectors(s[0], n[0]));
    for (let h = 1; h <= e; h++) {
      if (
        ((n[h] = n[h - 1].clone()),
        (r[h] = r[h - 1].clone()),
        i.crossVectors(s[h - 1], s[h]),
        i.length() > Number.EPSILON)
      ) {
        i.normalize();
        const p = Math.acos(Ua(s[h - 1].dot(s[h]), -1, 1));
        n[h].applyMatrix4(l.makeRotationAxis(i, p));
      }
      r[h].crossVectors(s[h], n[h]);
    }
    if (a === !0) {
      let h = Math.acos(Ua(n[0].dot(n[e]), -1, 1));
      ((h /= e), s[0].dot(i.crossVectors(n[0], n[e])) > 0 && (h = -h));
      for (let p = 1; p <= e; p++)
        (n[p].applyMatrix4(l.makeRotationAxis(s[p], h * p)), r[p].crossVectors(s[p], n[p]));
    }
    return { tangents: s, normals: n, binormals: r };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return ((this.arcLengthDivisions = e.arcLengthDivisions), this);
  }
  toJSON() {
    const e = { metadata: { version: 4.6, type: "Curve", generator: "Curve.toJSON" } };
    return ((e.arcLengthDivisions = this.arcLengthDivisions), (e.type = this.type), e);
  }
  fromJSON(e) {
    return ((this.arcLengthDivisions = e.arcLengthDivisions), this);
  }
}
class EllipseCurve extends Curve {
  constructor(e = 0, a = 0, o = 1, s = 1, n = 0, r = Math.PI * 2, i = !1, l = 0) {
    (super(),
      (this.isEllipseCurve = !0),
      (this.type = "EllipseCurve"),
      (this.aX = e),
      (this.aY = a),
      (this.xRadius = o),
      (this.yRadius = s),
      (this.aStartAngle = n),
      (this.aEndAngle = r),
      (this.aClockwise = i),
      (this.aRotation = l));
  }
  getPoint(e, a = new Vector2()) {
    const o = a,
      s = Math.PI * 2;
    let n = this.aEndAngle - this.aStartAngle;
    const r = Math.abs(n) < Number.EPSILON;
    for (; n < 0; ) n += s;
    for (; n > s; ) n -= s;
    (n < Number.EPSILON && (r ? (n = 0) : (n = s)),
      this.aClockwise === !0 && !r && (n === s ? (n = -s) : (n = n - s)));
    const i = this.aStartAngle + e * n;
    let l = this.aX + this.xRadius * Math.cos(i),
      d = this.aY + this.yRadius * Math.sin(i);
    if (this.aRotation !== 0) {
      const c = Math.cos(this.aRotation),
        u = Math.sin(this.aRotation),
        m = l - this.aX,
        h = d - this.aY;
      ((l = m * c - h * u + this.aX), (d = m * u + h * c + this.aY));
    }
    return o.set(l, d);
  }
  copy(e) {
    return (
      super.copy(e),
      (this.aX = e.aX),
      (this.aY = e.aY),
      (this.xRadius = e.xRadius),
      (this.yRadius = e.yRadius),
      (this.aStartAngle = e.aStartAngle),
      (this.aEndAngle = e.aEndAngle),
      (this.aClockwise = e.aClockwise),
      (this.aRotation = e.aRotation),
      this
    );
  }
  toJSON() {
    const e = super.toJSON();
    return (
      (e.aX = this.aX),
      (e.aY = this.aY),
      (e.xRadius = this.xRadius),
      (e.yRadius = this.yRadius),
      (e.aStartAngle = this.aStartAngle),
      (e.aEndAngle = this.aEndAngle),
      (e.aClockwise = this.aClockwise),
      (e.aRotation = this.aRotation),
      e
    );
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      (this.aX = e.aX),
      (this.aY = e.aY),
      (this.xRadius = e.xRadius),
      (this.yRadius = e.yRadius),
      (this.aStartAngle = e.aStartAngle),
      (this.aEndAngle = e.aEndAngle),
      (this.aClockwise = e.aClockwise),
      (this.aRotation = e.aRotation),
      this
    );
  }
}
class ArcCurve extends EllipseCurve {
  constructor(e, a, o, s, n, r) {
    (super(e, a, o, o, s, n, r), (this.isArcCurve = !0), (this.type = "ArcCurve"));
  }
}
function Xy() {
  let t = 0,
    e = 0,
    a = 0,
    o = 0;
  function s(n, r, i, l) {
    ((t = n), (e = i), (a = -3 * n + 3 * r - 2 * i - l), (o = 2 * n - 2 * r + i + l));
  }
  return {
    initCatmullRom: function (n, r, i, l, d) {
      s(r, i, d * (i - n), d * (l - r));
    },
    initNonuniformCatmullRom: function (n, r, i, l, d, c, u) {
      let m = (r - n) / d - (i - n) / (d + c) + (i - r) / c,
        h = (i - r) / c - (l - r) / (c + u) + (l - i) / u;
      ((m *= c), (h *= c), s(r, i, m, h));
    },
    calc: function (n) {
      const r = n * n,
        i = r * n;
      return t + e * n + a * r + o * i;
    },
  };
}
const Zm = new Vector3();
const o0 = new Xy();
const s0 = new Xy();
const n0 = new Xy();
class CatmullRomCurve3 extends Curve {
  constructor(e = [], a = !1, o = "centripetal", s = 0.5) {
    (super(),
      (this.isCatmullRomCurve3 = !0),
      (this.type = "CatmullRomCurve3"),
      (this.points = e),
      (this.closed = a),
      (this.curveType = o),
      (this.tension = s));
  }
  getPoint(e, a = new Vector3()) {
    const o = a,
      s = this.points,
      n = s.length,
      r = (n - (this.closed ? 0 : 1)) * e;
    let i = Math.floor(r),
      l = r - i;
    this.closed
      ? (i += i > 0 ? 0 : (Math.floor(Math.abs(i) / n) + 1) * n)
      : l === 0 && i === n - 1 && ((i = n - 2), (l = 1));
    let d, c;
    this.closed || i > 0 ? (d = s[(i - 1) % n]) : (Zm.subVectors(s[0], s[1]).add(s[0]), (d = Zm));
    const u = s[i % n],
      m = s[(i + 1) % n];
    if (
      (this.closed || i + 2 < n
        ? (c = s[(i + 2) % n])
        : (Zm.subVectors(s[n - 1], s[n - 2]).add(s[n - 1]), (c = Zm)),
      this.curveType === "centripetal" || this.curveType === "chordal")
    ) {
      const h = this.curveType === "chordal" ? 0.5 : 0.25;
      let p = Math.pow(d.distanceToSquared(u), h),
        f = Math.pow(u.distanceToSquared(m), h),
        v = Math.pow(m.distanceToSquared(c), h);
      (f < 1e-4 && (f = 1),
        p < 1e-4 && (p = f),
        v < 1e-4 && (v = f),
        o0.initNonuniformCatmullRom(d.x, u.x, m.x, c.x, p, f, v),
        s0.initNonuniformCatmullRom(d.y, u.y, m.y, c.y, p, f, v),
        n0.initNonuniformCatmullRom(d.z, u.z, m.z, c.z, p, f, v));
    } else
      this.curveType === "catmullrom" &&
        (o0.initCatmullRom(d.x, u.x, m.x, c.x, this.tension),
        s0.initCatmullRom(d.y, u.y, m.y, c.y, this.tension),
        n0.initCatmullRom(d.z, u.z, m.z, c.z, this.tension));
    return (o.set(o0.calc(l), s0.calc(l), n0.calc(l)), o);
  }
  copy(e) {
    (super.copy(e), (this.points = []));
    for (let a = 0, o = e.points.length; a < o; a++) {
      const s = e.points[a];
      this.points.push(s.clone());
    }
    return ((this.closed = e.closed), (this.curveType = e.curveType), (this.tension = e.tension), this);
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let a = 0, o = this.points.length; a < o; a++) {
      const s = this.points[a];
      e.points.push(s.toArray());
    }
    return ((e.closed = this.closed), (e.curveType = this.curveType), (e.tension = this.tension), e);
  }
  fromJSON(e) {
    (super.fromJSON(e), (this.points = []));
    for (let a = 0, o = e.points.length; a < o; a++) {
      const s = e.points[a];
      this.points.push(new Vector3().fromArray(s));
    }
    return ((this.closed = e.closed), (this.curveType = e.curveType), (this.tension = e.tension), this);
  }
}
function Kx(t, e, a, o, s) {
  const n = (o - e) * 0.5,
    r = (s - a) * 0.5,
    i = t * t,
    l = t * i;
  return (2 * a - 2 * o + n + r) * l + (-3 * a + 3 * o - 2 * n - r) * i + n * t + a;
}
function DF(t, e) {
  const a = 1 - t;
  return a * a * e;
}
function FF(t, e) {
  return 2 * (1 - t) * t * e;
}
function BF(t, e) {
  return t * t * e;
}
function mu(t, e, a, o) {
  return DF(t, e) + FF(t, a) + BF(t, o);
}
function jF(t, e) {
  const a = 1 - t;
  return a * a * a * e;
}
function IF(t, e) {
  const a = 1 - t;
  return 3 * a * a * t * e;
}
function HF(t, e) {
  return 3 * (1 - t) * t * t * e;
}
function NF(t, e) {
  return t * t * t * e;
}
function hu(t, e, a, o, s) {
  return jF(t, e) + IF(t, a) + HF(t, o) + NF(t, s);
}
class CubicBezierCurve extends Curve {
  constructor(e = new Vector2(), a = new Vector2(), o = new Vector2(), s = new Vector2()) {
    (super(),
      (this.isCubicBezierCurve = !0),
      (this.type = "CubicBezierCurve"),
      (this.v0 = e),
      (this.v1 = a),
      (this.v2 = o),
      (this.v3 = s));
  }
  getPoint(e, a = new Vector2()) {
    const o = a,
      s = this.v0,
      n = this.v1,
      r = this.v2,
      i = this.v3;
    return (o.set(hu(e, s.x, n.x, r.x, i.x), hu(e, s.y, n.y, r.y, i.y)), o);
  }
  copy(e) {
    return (
      super.copy(e),
      this.v0.copy(e.v0),
      this.v1.copy(e.v1),
      this.v2.copy(e.v2),
      this.v3.copy(e.v3),
      this
    );
  }
  toJSON() {
    const e = super.toJSON();
    return (
      (e.v0 = this.v0.toArray()),
      (e.v1 = this.v1.toArray()),
      (e.v2 = this.v2.toArray()),
      (e.v3 = this.v3.toArray()),
      e
    );
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.v0.fromArray(e.v0),
      this.v1.fromArray(e.v1),
      this.v2.fromArray(e.v2),
      this.v3.fromArray(e.v3),
      this
    );
  }
}
class CubicBezierCurve3 extends Curve {
  constructor(e = new Vector3(), a = new Vector3(), o = new Vector3(), s = new Vector3()) {
    (super(),
      (this.isCubicBezierCurve3 = !0),
      (this.type = "CubicBezierCurve3"),
      (this.v0 = e),
      (this.v1 = a),
      (this.v2 = o),
      (this.v3 = s));
  }
  getPoint(e, a = new Vector3()) {
    const o = a,
      s = this.v0,
      n = this.v1,
      r = this.v2,
      i = this.v3;
    return (o.set(hu(e, s.x, n.x, r.x, i.x), hu(e, s.y, n.y, r.y, i.y), hu(e, s.z, n.z, r.z, i.z)), o);
  }
  copy(e) {
    return (
      super.copy(e),
      this.v0.copy(e.v0),
      this.v1.copy(e.v1),
      this.v2.copy(e.v2),
      this.v3.copy(e.v3),
      this
    );
  }
  toJSON() {
    const e = super.toJSON();
    return (
      (e.v0 = this.v0.toArray()),
      (e.v1 = this.v1.toArray()),
      (e.v2 = this.v2.toArray()),
      (e.v3 = this.v3.toArray()),
      e
    );
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.v0.fromArray(e.v0),
      this.v1.fromArray(e.v1),
      this.v2.fromArray(e.v2),
      this.v3.fromArray(e.v3),
      this
    );
  }
}
class LineCurve extends Curve {
  constructor(e = new Vector2(), a = new Vector2()) {
    (super(), (this.isLineCurve = !0), (this.type = "LineCurve"), (this.v1 = e), (this.v2 = a));
  }
  getPoint(e, a = new Vector2()) {
    const o = a;
    return (e === 1 ? o.copy(this.v2) : (o.copy(this.v2).sub(this.v1), o.multiplyScalar(e).add(this.v1)), o);
  }
  getPointAt(e, a) {
    return this.getPoint(e, a);
  }
  getTangent(e, a = new Vector2()) {
    return a.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, a) {
    return this.getTangent(e, a);
  }
  copy(e) {
    return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
  }
  toJSON() {
    const e = super.toJSON();
    return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
  }
  fromJSON(e) {
    return (super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this);
  }
}
class LineCurve3 extends Curve {
  constructor(e = new Vector3(), a = new Vector3()) {
    (super(), (this.isLineCurve3 = !0), (this.type = "LineCurve3"), (this.v1 = e), (this.v2 = a));
  }
  getPoint(e, a = new Vector3()) {
    const o = a;
    return (e === 1 ? o.copy(this.v2) : (o.copy(this.v2).sub(this.v1), o.multiplyScalar(e).add(this.v1)), o);
  }
  getPointAt(e, a) {
    return this.getPoint(e, a);
  }
  getTangent(e, a = new Vector3()) {
    return a.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, a) {
    return this.getTangent(e, a);
  }
  copy(e) {
    return (super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
  }
  toJSON() {
    const e = super.toJSON();
    return ((e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
  }
  fromJSON(e) {
    return (super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this);
  }
}
class QuadraticBezierCurve extends Curve {
  constructor(e = new Vector2(), a = new Vector2(), o = new Vector2()) {
    (super(),
      (this.isQuadraticBezierCurve = !0),
      (this.type = "QuadraticBezierCurve"),
      (this.v0 = e),
      (this.v1 = a),
      (this.v2 = o));
  }
  getPoint(e, a = new Vector2()) {
    const o = a,
      s = this.v0,
      n = this.v1,
      r = this.v2;
    return (o.set(mu(e, s.x, n.x, r.x), mu(e, s.y, n.y, r.y)), o);
  }
  copy(e) {
    return (super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
  }
  toJSON() {
    const e = super.toJSON();
    return ((e.v0 = this.v0.toArray()), (e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.v0.fromArray(e.v0),
      this.v1.fromArray(e.v1),
      this.v2.fromArray(e.v2),
      this
    );
  }
}
class QuadraticBezierCurve3 extends Curve {
  constructor(e = new Vector3(), a = new Vector3(), o = new Vector3()) {
    (super(),
      (this.isQuadraticBezierCurve3 = !0),
      (this.type = "QuadraticBezierCurve3"),
      (this.v0 = e),
      (this.v1 = a),
      (this.v2 = o));
  }
  getPoint(e, a = new Vector3()) {
    const o = a,
      s = this.v0,
      n = this.v1,
      r = this.v2;
    return (o.set(mu(e, s.x, n.x, r.x), mu(e, s.y, n.y, r.y), mu(e, s.z, n.z, r.z)), o);
  }
  copy(e) {
    return (super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this);
  }
  toJSON() {
    const e = super.toJSON();
    return ((e.v0 = this.v0.toArray()), (e.v1 = this.v1.toArray()), (e.v2 = this.v2.toArray()), e);
  }
  fromJSON(e) {
    return (
      super.fromJSON(e),
      this.v0.fromArray(e.v0),
      this.v1.fromArray(e.v1),
      this.v2.fromArray(e.v2),
      this
    );
  }
}
class SplineCurve extends Curve {
  constructor(e = []) {
    (super(), (this.isSplineCurve = !0), (this.type = "SplineCurve"), (this.points = e));
  }
  getPoint(e, a = new Vector2()) {
    const o = a,
      s = this.points,
      n = (s.length - 1) * e,
      r = Math.floor(n),
      i = n - r,
      l = s[r === 0 ? r : r - 1],
      d = s[r],
      c = s[r > s.length - 2 ? s.length - 1 : r + 1],
      u = s[r > s.length - 3 ? s.length - 1 : r + 2];
    return (o.set(Kx(i, l.x, d.x, c.x, u.x), Kx(i, l.y, d.y, c.y, u.y)), o);
  }
  copy(e) {
    (super.copy(e), (this.points = []));
    for (let a = 0, o = e.points.length; a < o; a++) {
      const s = e.points[a];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let a = 0, o = this.points.length; a < o; a++) {
      const s = this.points[a];
      e.points.push(s.toArray());
    }
    return e;
  }
  fromJSON(e) {
    (super.fromJSON(e), (this.points = []));
    for (let a = 0, o = e.points.length; a < o; a++) {
      const s = e.points[a];
      this.points.push(new Vector2().fromArray(s));
    }
    return this;
  }
}
var Rb = Object.freeze({
  __proto__: null,
  ArcCurve: ArcCurve,
  CatmullRomCurve3: CatmullRomCurve3,
  CubicBezierCurve: CubicBezierCurve,
  CubicBezierCurve3: CubicBezierCurve3,
  EllipseCurve: EllipseCurve,
  LineCurve: LineCurve,
  LineCurve3: LineCurve3,
  QuadraticBezierCurve: QuadraticBezierCurve,
  QuadraticBezierCurve3: QuadraticBezierCurve3,
  SplineCurve: SplineCurve,
});
class CurvePath extends Curve {
  constructor() {
    (super(), (this.type = "CurvePath"), (this.curves = []), (this.autoClose = !1));
  }
  add(e) {
    this.curves.push(e);
  }
  closePath() {
    const e = this.curves[0].getPoint(0),
      a = this.curves[this.curves.length - 1].getPoint(1);
    if (!e.equals(a)) {
      const o = e.isVector2 === !0 ? "LineCurve" : "LineCurve3";
      this.curves.push(new Rb[o](a, e));
    }
    return this;
  }
  getPoint(e, a) {
    const o = e * this.getLength(),
      s = this.getCurveLengths();
    let n = 0;
    for (; n < s.length; ) {
      if (s[n] >= o) {
        const r = s[n] - o,
          i = this.curves[n],
          l = i.getLength(),
          d = l === 0 ? 0 : 1 - r / l;
        return i.getPointAt(d, a);
      }
      n++;
    }
    return null;
  }
  getLength() {
    const e = this.getCurveLengths();
    return e[e.length - 1];
  }
  updateArcLengths() {
    ((this.needsUpdate = !0), (this.cacheLengths = null), this.getCurveLengths());
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
    const e = [];
    let a = 0;
    for (let o = 0, s = this.curves.length; o < s; o++) ((a += this.curves[o].getLength()), e.push(a));
    return ((this.cacheLengths = e), e);
  }
  getSpacedPoints(e = 40) {
    const a = [];
    for (let o = 0; o <= e; o++) a.push(this.getPoint(o / e));
    return (this.autoClose && a.push(a[0]), a);
  }
  getPoints(e = 12) {
    const a = [];
    let o;
    for (let s = 0, n = this.curves; s < n.length; s++) {
      const r = n[s],
        i = r.isEllipseCurve
          ? e * 2
          : r.isLineCurve || r.isLineCurve3
            ? 1
            : r.isSplineCurve
              ? e * r.points.length
              : e,
        l = r.getPoints(i);
      for (let d = 0; d < l.length; d++) {
        const c = l[d];
        (o && o.equals(c)) || (a.push(c), (o = c));
      }
    }
    return (this.autoClose && a.length > 1 && !a[a.length - 1].equals(a[0]) && a.push(a[0]), a);
  }
  copy(e) {
    (super.copy(e), (this.curves = []));
    for (let a = 0, o = e.curves.length; a < o; a++) {
      const s = e.curves[a];
      this.curves.push(s.clone());
    }
    return ((this.autoClose = e.autoClose), this);
  }
  toJSON() {
    const e = super.toJSON();
    ((e.autoClose = this.autoClose), (e.curves = []));
    for (let a = 0, o = this.curves.length; a < o; a++) {
      const s = this.curves[a];
      e.curves.push(s.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    (super.fromJSON(e), (this.autoClose = e.autoClose), (this.curves = []));
    for (let a = 0, o = e.curves.length; a < o; a++) {
      const s = e.curves[a];
      this.curves.push(new Rb[s.type]().fromJSON(s));
    }
    return this;
  }
}
class Path extends CurvePath {
  constructor(e) {
    (super(), (this.type = "Path"), (this.currentPoint = new Vector2()), e && this.setFromPoints(e));
  }
  setFromPoints(e) {
    this.moveTo(e[0].x, e[0].y);
    for (let a = 1, o = e.length; a < o; a++) this.lineTo(e[a].x, e[a].y);
    return this;
  }
  moveTo(e, a) {
    return (this.currentPoint.set(e, a), this);
  }
  lineTo(e, a) {
    const o = new LineCurve(this.currentPoint.clone(), new Vector2(e, a));
    return (this.curves.push(o), this.currentPoint.set(e, a), this);
  }
  quadraticCurveTo(e, a, o, s) {
    const n = new QuadraticBezierCurve(this.currentPoint.clone(), new Vector2(e, a), new Vector2(o, s));
    return (this.curves.push(n), this.currentPoint.set(o, s), this);
  }
  bezierCurveTo(e, a, o, s, n, r) {
    const i = new CubicBezierCurve(
      this.currentPoint.clone(),
      new Vector2(e, a),
      new Vector2(o, s),
      new Vector2(n, r),
    );
    return (this.curves.push(i), this.currentPoint.set(n, r), this);
  }
  splineThru(e) {
    const a = [this.currentPoint.clone()].concat(e),
      o = new SplineCurve(a);
    return (this.curves.push(o), this.currentPoint.copy(e[e.length - 1]), this);
  }
  arc(e, a, o, s, n, r) {
    const i = this.currentPoint.x,
      l = this.currentPoint.y;
    return (this.absarc(e + i, a + l, o, s, n, r), this);
  }
  absarc(e, a, o, s, n, r) {
    return (this.absellipse(e, a, o, o, s, n, r), this);
  }
  ellipse(e, a, o, s, n, r, i, l) {
    const d = this.currentPoint.x,
      c = this.currentPoint.y;
    return (this.absellipse(e + d, a + c, o, s, n, r, i, l), this);
  }
  absellipse(e, a, o, s, n, r, i, l) {
    const d = new EllipseCurve(e, a, o, s, n, r, i, l);
    if (this.curves.length > 0) {
      const u = d.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
    }
    this.curves.push(d);
    const c = d.getPoint(1);
    return (this.currentPoint.copy(c), this);
  }
  copy(e) {
    return (super.copy(e), this.currentPoint.copy(e.currentPoint), this);
  }
  toJSON() {
    const e = super.toJSON();
    return ((e.currentPoint = this.currentPoint.toArray()), e);
  }
  fromJSON(e) {
    return (super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this);
  }
}
class LatheGeometry extends BufferGeometry {
  constructor(
    e = [new Vector2(0, -0.5), new Vector2(0.5, 0), new Vector2(0, 0.5)],
    a = 12,
    o = 0,
    s = Math.PI * 2,
  ) {
    (super(),
      (this.type = "LatheGeometry"),
      (this.parameters = { points: e, segments: a, phiStart: o, phiLength: s }),
      (a = Math.floor(a)),
      (s = Ua(s, 0, Math.PI * 2)));
    const n = [],
      r = [],
      i = [],
      l = [],
      d = [],
      c = 1 / a,
      u = new Vector3(),
      m = new Vector2(),
      h = new Vector3(),
      p = new Vector3(),
      f = new Vector3();
    let v = 0,
      g = 0;
    for (let b = 0; b <= e.length - 1; b++)
      switch (b) {
        case 0:
          ((v = e[b + 1].x - e[b].x),
            (g = e[b + 1].y - e[b].y),
            (h.x = g * 1),
            (h.y = -v),
            (h.z = g * 0),
            f.copy(h),
            h.normalize(),
            l.push(h.x, h.y, h.z));
          break;
        case e.length - 1:
          l.push(f.x, f.y, f.z);
          break;
        default:
          ((v = e[b + 1].x - e[b].x),
            (g = e[b + 1].y - e[b].y),
            (h.x = g * 1),
            (h.y = -v),
            (h.z = g * 0),
            p.copy(h),
            (h.x += f.x),
            (h.y += f.y),
            (h.z += f.z),
            h.normalize(),
            l.push(h.x, h.y, h.z),
            f.copy(p));
      }
    for (let b = 0; b <= a; b++) {
      const x = o + b * c * s,
        y = Math.sin(x),
        M = Math.cos(x);
      for (let w = 0; w <= e.length - 1; w++) {
        ((u.x = e[w].x * y),
          (u.y = e[w].y),
          (u.z = e[w].x * M),
          r.push(u.x, u.y, u.z),
          (m.x = b / a),
          (m.y = w / (e.length - 1)),
          i.push(m.x, m.y));
        const C = l[3 * w + 0] * y,
          E = l[3 * w + 1],
          A = l[3 * w + 0] * M;
        d.push(C, E, A);
      }
    }
    for (let b = 0; b < a; b++)
      for (let x = 0; x < e.length - 1; x++) {
        const y = x + b * e.length,
          M = y,
          w = y + e.length,
          C = y + e.length + 1,
          E = y + 1;
        (n.push(M, w, E), n.push(C, E, w));
      }
    (this.setIndex(n),
      this.setAttribute("position", new Te(r, 3)),
      this.setAttribute("uv", new Te(i, 2)),
      this.setAttribute("normal", new Te(d, 3)));
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new LatheGeometry(e.points, e.segments, e.phiStart, e.phiLength);
  }
}
class CircleGeometry extends BufferGeometry {
  constructor(e = 1, a = 32, o = 0, s = Math.PI * 2) {
    (super(),
      (this.type = "CircleGeometry"),
      (this.parameters = { radius: e, segments: a, thetaStart: o, thetaLength: s }),
      (a = Math.max(3, a)));
    const n = [],
      r = [],
      i = [],
      l = [],
      d = new Vector3(),
      c = new Vector2();
    (r.push(0, 0, 0), i.push(0, 0, 1), l.push(0.5, 0.5));
    for (let u = 0, m = 3; u <= a; u++, m += 3) {
      const h = o + (u / a) * s;
      ((d.x = e * Math.cos(h)),
        (d.y = e * Math.sin(h)),
        r.push(d.x, d.y, d.z),
        i.push(0, 0, 1),
        (c.x = (r[m] / e + 1) / 2),
        (c.y = (r[m + 1] / e + 1) / 2),
        l.push(c.x, c.y));
    }
    for (let u = 1; u <= a; u++) n.push(u, u + 1, 0);
    (this.setIndex(n),
      this.setAttribute("position", new Te(r, 3)),
      this.setAttribute("normal", new Te(i, 3)),
      this.setAttribute("uv", new Te(l, 2)));
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new CircleGeometry(e.radius, e.segments, e.thetaStart, e.thetaLength);
  }
}
class CylinderGeometry extends BufferGeometry {
  constructor(e = 1, a = 1, o = 1, s = 32, n = 1, r = !1, i = 0, l = Math.PI * 2) {
    (super(),
      (this.type = "CylinderGeometry"),
      (this.parameters = {
        radiusTop: e,
        radiusBottom: a,
        height: o,
        radialSegments: s,
        heightSegments: n,
        openEnded: r,
        thetaStart: i,
        thetaLength: l,
      }));
    const d = this;
    ((s = Math.floor(s)), (n = Math.floor(n)));
    const c = [],
      u = [],
      m = [],
      h = [];
    let p = 0;
    const f = [],
      v = o / 2;
    let g = 0;
    (b(),
      r === !1 && (e > 0 && x(!0), a > 0 && x(!1)),
      this.setIndex(c),
      this.setAttribute("position", new Te(u, 3)),
      this.setAttribute("normal", new Te(m, 3)),
      this.setAttribute("uv", new Te(h, 2)));
    function b() {
      const y = new Vector3(),
        M = new Vector3();
      let w = 0;
      const C = (a - e) / o;
      for (let E = 0; E <= n; E++) {
        const A = [],
          S = E / n,
          k = S * (a - e) + e;
        for (let q = 0; q <= s; q++) {
          const R = q / s,
            I = R * l + i,
            H = Math.sin(I),
            j = Math.cos(I);
          ((M.x = k * H),
            (M.y = -S * o + v),
            (M.z = k * j),
            u.push(M.x, M.y, M.z),
            y.set(H, C, j).normalize(),
            m.push(y.x, y.y, y.z),
            h.push(R, 1 - S),
            A.push(p++));
        }
        f.push(A);
      }
      for (let E = 0; E < s; E++)
        for (let A = 0; A < n; A++) {
          const S = f[A][E],
            k = f[A + 1][E],
            q = f[A + 1][E + 1],
            R = f[A][E + 1];
          ((e > 0 || A !== 0) && (c.push(S, k, R), (w += 3)),
            (a > 0 || A !== n - 1) && (c.push(k, q, R), (w += 3)));
        }
      (d.addGroup(g, w, 0), (g += w));
    }
    function x(y) {
      const M = p,
        w = new Vector2(),
        C = new Vector3();
      let E = 0;
      const A = y === !0 ? e : a,
        S = y === !0 ? 1 : -1;
      for (let q = 1; q <= s; q++) (u.push(0, v * S, 0), m.push(0, S, 0), h.push(0.5, 0.5), p++);
      const k = p;
      for (let q = 0; q <= s; q++) {
        const I = (q / s) * l + i,
          H = Math.cos(I),
          j = Math.sin(I);
        ((C.x = A * j),
          (C.y = v * S),
          (C.z = A * H),
          u.push(C.x, C.y, C.z),
          m.push(0, S, 0),
          (w.x = H * 0.5 + 0.5),
          (w.y = j * 0.5 * S + 0.5),
          h.push(w.x, w.y),
          p++);
      }
      for (let q = 0; q < s; q++) {
        const R = M + q,
          I = k + q;
        (y === !0 ? c.push(I, I + 1, R) : c.push(I + 1, I, R), (E += 3));
      }
      (d.addGroup(g, E, y === !0 ? 1 : 2), (g += E));
    }
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new CylinderGeometry(
      e.radiusTop,
      e.radiusBottom,
      e.height,
      e.radialSegments,
      e.heightSegments,
      e.openEnded,
      e.thetaStart,
      e.thetaLength,
    );
  }
}
class ConeGeometry extends CylinderGeometry {
  constructor(e = 1, a = 1, o = 32, s = 1, n = !1, r = 0, i = Math.PI * 2) {
    (super(0, e, a, o, s, n, r, i),
      (this.type = "ConeGeometry"),
      (this.parameters = {
        radius: e,
        height: a,
        radialSegments: o,
        heightSegments: s,
        openEnded: n,
        thetaStart: r,
        thetaLength: i,
      }));
  }
  static fromJSON(e) {
    return new ConeGeometry(
      e.radius,
      e.height,
      e.radialSegments,
      e.heightSegments,
      e.openEnded,
      e.thetaStart,
      e.thetaLength,
    );
  }
}
class PolyhedronGeometry extends BufferGeometry {
  constructor(e = [], a = [], o = 1, s = 0) {
    (super(),
      (this.type = "PolyhedronGeometry"),
      (this.parameters = { vertices: e, indices: a, radius: o, detail: s }));
    const n = [],
      r = [];
    (i(s),
      d(o),
      c(),
      this.setAttribute("position", new Te(n, 3)),
      this.setAttribute("normal", new Te(n.slice(), 3)),
      this.setAttribute("uv", new Te(r, 2)),
      s === 0 ? this.computeVertexNormals() : this.normalizeNormals());
    function i(b) {
      const x = new Vector3(),
        y = new Vector3(),
        M = new Vector3();
      for (let w = 0; w < a.length; w += 3) (h(a[w + 0], x), h(a[w + 1], y), h(a[w + 2], M), l(x, y, M, b));
    }
    function l(b, x, y, M) {
      const w = M + 1,
        C = [];
      for (let E = 0; E <= w; E++) {
        C[E] = [];
        const A = b.clone().lerp(y, E / w),
          S = x.clone().lerp(y, E / w),
          k = w - E;
        for (let q = 0; q <= k; q++)
          q === 0 && E === w ? (C[E][q] = A) : (C[E][q] = A.clone().lerp(S, q / k));
      }
      for (let E = 0; E < w; E++)
        for (let A = 0; A < 2 * (w - E) - 1; A++) {
          const S = Math.floor(A / 2);
          A % 2 === 0
            ? (m(C[E][S + 1]), m(C[E + 1][S]), m(C[E][S]))
            : (m(C[E][S + 1]), m(C[E + 1][S + 1]), m(C[E + 1][S]));
        }
    }
    function d(b) {
      const x = new Vector3();
      for (let y = 0; y < n.length; y += 3)
        ((x.x = n[y + 0]),
          (x.y = n[y + 1]),
          (x.z = n[y + 2]),
          x.normalize().multiplyScalar(b),
          (n[y + 0] = x.x),
          (n[y + 1] = x.y),
          (n[y + 2] = x.z));
    }
    function c() {
      const b = new Vector3();
      for (let x = 0; x < n.length; x += 3) {
        ((b.x = n[x + 0]), (b.y = n[x + 1]), (b.z = n[x + 2]));
        const y = v(b) / 2 / Math.PI + 0.5,
          M = g(b) / Math.PI + 0.5;
        r.push(y, 1 - M);
      }
      (p(), u());
    }
    function u() {
      for (let b = 0; b < r.length; b += 6) {
        const x = r[b + 0],
          y = r[b + 2],
          M = r[b + 4],
          w = Math.max(x, y, M),
          C = Math.min(x, y, M);
        w > 0.9 &&
          C < 0.1 &&
          (x < 0.2 && (r[b + 0] += 1), y < 0.2 && (r[b + 2] += 1), M < 0.2 && (r[b + 4] += 1));
      }
    }
    function m(b) {
      n.push(b.x, b.y, b.z);
    }
    function h(b, x) {
      const y = b * 3;
      ((x.x = e[y + 0]), (x.y = e[y + 1]), (x.z = e[y + 2]));
    }
    function p() {
      const b = new Vector3(),
        x = new Vector3(),
        y = new Vector3(),
        M = new Vector3(),
        w = new Vector2(),
        C = new Vector2(),
        E = new Vector2();
      for (let A = 0, S = 0; A < n.length; A += 9, S += 6) {
        (b.set(n[A + 0], n[A + 1], n[A + 2]),
          x.set(n[A + 3], n[A + 4], n[A + 5]),
          y.set(n[A + 6], n[A + 7], n[A + 8]),
          w.set(r[S + 0], r[S + 1]),
          C.set(r[S + 2], r[S + 3]),
          E.set(r[S + 4], r[S + 5]),
          M.copy(b).add(x).add(y).divideScalar(3));
        const k = v(M);
        (f(w, S + 0, b, k), f(C, S + 2, x, k), f(E, S + 4, y, k));
      }
    }
    function f(b, x, y, M) {
      (M < 0 && b.x === 1 && (r[x] = b.x - 1), y.x === 0 && y.z === 0 && (r[x] = M / 2 / Math.PI + 0.5));
    }
    function v(b) {
      return Math.atan2(b.z, -b.x);
    }
    function g(b) {
      return Math.atan2(-b.y, Math.sqrt(b.x * b.x + b.z * b.z));
    }
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new PolyhedronGeometry(e.vertices, e.indices, e.radius, e.details);
  }
}
class Shape extends Path {
  constructor(e) {
    (super(e), (this.uuid = Jd()), (this.type = "Shape"), (this.holes = []));
  }
  getPointsHoles(e) {
    const a = [];
    for (let o = 0, s = this.holes.length; o < s; o++) a[o] = this.holes[o].getPoints(e);
    return a;
  }
  extractPoints(e) {
    return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
  }
  copy(e) {
    (super.copy(e), (this.holes = []));
    for (let a = 0, o = e.holes.length; a < o; a++) {
      const s = e.holes[a];
      this.holes.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    ((e.uuid = this.uuid), (e.holes = []));
    for (let a = 0, o = this.holes.length; a < o; a++) {
      const s = this.holes[a];
      e.holes.push(s.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    (super.fromJSON(e), (this.uuid = e.uuid), (this.holes = []));
    for (let a = 0, o = e.holes.length; a < o; a++) {
      const s = e.holes[a];
      this.holes.push(new Path().fromJSON(s));
    }
    return this;
  }
}
const WF = {
  triangulate: function (t, e, a = 2) {
    const o = e && e.length,
      s = o ? e[0] * a : t.length;
    let n = pE(t, 0, s, a, !0);
    const r = [];
    if (!n || n.next === n.prev) return r;
    let i, l, d, c, u, m, h;
    if ((o && (n = JF(t, e, n, a)), t.length > 80 * a)) {
      ((i = d = t[0]), (l = c = t[1]));
      for (let p = a; p < s; p += a)
        ((u = t[p]), (m = t[p + 1]), u < i && (i = u), m < l && (l = m), u > d && (d = u), m > c && (c = m));
      ((h = Math.max(d - i, c - l)), (h = h !== 0 ? 32767 / h : 0));
    }
    return (Lu(n, r, a, i, l, h, 0), r);
  },
};
function pE(t, e, a, o, s) {
  let n, r;
  if (s === lB(t, e, a, o) > 0) for (n = e; n < a; n += o) r = Yx(n, t[n], t[n + 1], r);
  else for (n = a - o; n >= e; n -= o) r = Yx(n, t[n], t[n + 1], r);
  return (r && Mf(r, r.next) && (Fu(r), (r = r.next)), r);
}
function bl(t, e) {
  if (!t) return t;
  e || (e = t);
  let a = t,
    o;
  do
    if (((o = !1), !a.steiner && (Mf(a, a.next) || Wt(a.prev, a, a.next) === 0))) {
      if ((Fu(a), (a = e = a.prev), a === a.next)) break;
      o = !0;
    } else a = a.next;
  while (o || a !== e);
  return e;
}
function Lu(t, e, a, o, s, n, r) {
  if (!t) return;
  !r && n && tB(t, o, s, n);
  let i = t,
    l,
    d;
  for (; t.prev !== t.next; ) {
    if (((l = t.prev), (d = t.next), n ? $F(t, o, s, n) : KF(t))) {
      (e.push((l.i / a) | 0),
        e.push((t.i / a) | 0),
        e.push((d.i / a) | 0),
        Fu(t),
        (t = d.next),
        (i = d.next));
      continue;
    }
    if (((t = d), t === i)) {
      r
        ? r === 1
          ? ((t = YF(bl(t), e, a)), Lu(t, e, a, o, s, n, 2))
          : r === 2 && XF(t, e, a, o, s, n)
        : Lu(bl(t), e, a, o, s, n, 1);
      break;
    }
  }
}
function KF(t) {
  const e = t.prev,
    a = t,
    o = t.next;
  if (Wt(e, a, o) >= 0) return !1;
  const s = e.x,
    n = a.x,
    r = o.x,
    i = e.y,
    l = a.y,
    d = o.y,
    c = s < n ? (s < r ? s : r) : n < r ? n : r,
    u = i < l ? (i < d ? i : d) : l < d ? l : d,
    m = s > n ? (s > r ? s : r) : n > r ? n : r,
    h = i > l ? (i > d ? i : d) : l > d ? l : d;
  let p = o.next;
  for (; p !== e; ) {
    if (
      p.x >= c &&
      p.x <= m &&
      p.y >= u &&
      p.y <= h &&
      bd(s, i, n, l, r, d, p.x, p.y) &&
      Wt(p.prev, p, p.next) >= 0
    )
      return !1;
    p = p.next;
  }
  return !0;
}
function $F(t, e, a, o) {
  const s = t.prev,
    n = t,
    r = t.next;
  if (Wt(s, n, r) >= 0) return !1;
  const i = s.x,
    l = n.x,
    d = r.x,
    c = s.y,
    u = n.y,
    m = r.y,
    h = i < l ? (i < d ? i : d) : l < d ? l : d,
    p = c < u ? (c < m ? c : m) : u < m ? u : m,
    f = i > l ? (i > d ? i : d) : l > d ? l : d,
    v = c > u ? (c > m ? c : m) : u > m ? u : m,
    g = qb(h, p, e, a, o),
    b = qb(f, v, e, a, o);
  let x = t.prevZ,
    y = t.nextZ;
  for (; x && x.z >= g && y && y.z <= b; ) {
    if (
      (x.x >= h &&
        x.x <= f &&
        x.y >= p &&
        x.y <= v &&
        x !== s &&
        x !== r &&
        bd(i, c, l, u, d, m, x.x, x.y) &&
        Wt(x.prev, x, x.next) >= 0) ||
      ((x = x.prevZ),
      y.x >= h &&
        y.x <= f &&
        y.y >= p &&
        y.y <= v &&
        y !== s &&
        y !== r &&
        bd(i, c, l, u, d, m, y.x, y.y) &&
        Wt(y.prev, y, y.next) >= 0)
    )
      return !1;
    y = y.nextZ;
  }
  for (; x && x.z >= g; ) {
    if (
      x.x >= h &&
      x.x <= f &&
      x.y >= p &&
      x.y <= v &&
      x !== s &&
      x !== r &&
      bd(i, c, l, u, d, m, x.x, x.y) &&
      Wt(x.prev, x, x.next) >= 0
    )
      return !1;
    x = x.prevZ;
  }
  for (; y && y.z <= b; ) {
    if (
      y.x >= h &&
      y.x <= f &&
      y.y >= p &&
      y.y <= v &&
      y !== s &&
      y !== r &&
      bd(i, c, l, u, d, m, y.x, y.y) &&
      Wt(y.prev, y, y.next) >= 0
    )
      return !1;
    y = y.nextZ;
  }
  return !0;
}
function YF(t, e, a) {
  let o = t;
  do {
    const s = o.prev,
      n = o.next.next;
    (!Mf(s, n) &&
      fE(s, o, o.next, n) &&
      Du(s, n) &&
      Du(n, s) &&
      (e.push((s.i / a) | 0), e.push((o.i / a) | 0), e.push((n.i / a) | 0), Fu(o), Fu(o.next), (o = t = n)),
      (o = o.next));
  } while (o !== t);
  return bl(o);
}
function XF(t, e, a, o, s, n) {
  let r = t;
  do {
    let i = r.next.next;
    for (; i !== r.prev; ) {
      if (r.i !== i.i && nB(r, i)) {
        let l = gE(r, i);
        ((r = bl(r, r.next)), (l = bl(l, l.next)), Lu(r, e, a, o, s, n, 0), Lu(l, e, a, o, s, n, 0));
        return;
      }
      i = i.next;
    }
    r = r.next;
  } while (r !== t);
}
function JF(t, e, a, o) {
  const s = [];
  let n, r, i, l, d;
  for (n = 0, r = e.length; n < r; n++)
    ((i = e[n] * o),
      (l = n < r - 1 ? e[n + 1] * o : t.length),
      (d = pE(t, i, l, o, !1)),
      d === d.next && (d.steiner = !0),
      s.push(sB(d)));
  for (s.sort(QF), n = 0; n < s.length; n++) a = ZF(s[n], a);
  return a;
}
function QF(t, e) {
  return t.x - e.x;
}
function ZF(t, e) {
  const a = eB(t, e);
  if (!a) return e;
  const o = gE(a, t);
  return (bl(o, o.next), bl(a, a.next));
}
function eB(t, e) {
  let a = e,
    o = -1 / 0,
    s;
  const n = t.x,
    r = t.y;
  do {
    if (r <= a.y && r >= a.next.y && a.next.y !== a.y) {
      const m = a.x + ((r - a.y) * (a.next.x - a.x)) / (a.next.y - a.y);
      if (m <= n && m > o && ((o = m), (s = a.x < a.next.x ? a : a.next), m === n)) return s;
    }
    a = a.next;
  } while (a !== e);
  if (!s) return null;
  const i = s,
    l = s.x,
    d = s.y;
  let c = 1 / 0,
    u;
  a = s;
  do
    (n >= a.x &&
      a.x >= l &&
      n !== a.x &&
      bd(r < d ? n : o, r, l, d, r < d ? o : n, r, a.x, a.y) &&
      ((u = Math.abs(r - a.y) / (n - a.x)),
      Du(a, t) && (u < c || (u === c && (a.x > s.x || (a.x === s.x && aB(s, a))))) && ((s = a), (c = u))),
      (a = a.next));
  while (a !== i);
  return s;
}
function aB(t, e) {
  return Wt(t.prev, t, e.prev) < 0 && Wt(e.next, t, t.next) < 0;
}
function tB(t, e, a, o) {
  let s = t;
  do (s.z === 0 && (s.z = qb(s.x, s.y, e, a, o)), (s.prevZ = s.prev), (s.nextZ = s.next), (s = s.next));
  while (s !== t);
  ((s.prevZ.nextZ = null), (s.prevZ = null), oB(s));
}
function oB(t) {
  let e,
    a,
    o,
    s,
    n,
    r,
    i,
    l,
    d = 1;
  do {
    for (a = t, t = null, n = null, r = 0; a; ) {
      for (r++, o = a, i = 0, e = 0; e < d && (i++, (o = o.nextZ), !!o); e++);
      for (l = d; i > 0 || (l > 0 && o); )
        (i !== 0 && (l === 0 || !o || a.z <= o.z)
          ? ((s = a), (a = a.nextZ), i--)
          : ((s = o), (o = o.nextZ), l--),
          n ? (n.nextZ = s) : (t = s),
          (s.prevZ = n),
          (n = s));
      a = o;
    }
    ((n.nextZ = null), (d *= 2));
  } while (r > 1);
  return t;
}
function qb(t, e, a, o, s) {
  return (
    (t = ((t - a) * s) | 0),
    (e = ((e - o) * s) | 0),
    (t = (t | (t << 8)) & 16711935),
    (t = (t | (t << 4)) & 252645135),
    (t = (t | (t << 2)) & 858993459),
    (t = (t | (t << 1)) & 1431655765),
    (e = (e | (e << 8)) & 16711935),
    (e = (e | (e << 4)) & 252645135),
    (e = (e | (e << 2)) & 858993459),
    (e = (e | (e << 1)) & 1431655765),
    t | (e << 1)
  );
}
function sB(t) {
  let e = t,
    a = t;
  do ((e.x < a.x || (e.x === a.x && e.y < a.y)) && (a = e), (e = e.next));
  while (e !== t);
  return a;
}
function bd(t, e, a, o, s, n, r, i) {
  return (
    (s - r) * (e - i) >= (t - r) * (n - i) &&
    (t - r) * (o - i) >= (a - r) * (e - i) &&
    (a - r) * (n - i) >= (s - r) * (o - i)
  );
}
function nB(t, e) {
  return (
    t.next.i !== e.i &&
    t.prev.i !== e.i &&
    !rB(t, e) &&
    ((Du(t, e) && Du(e, t) && iB(t, e) && (Wt(t.prev, t, e.prev) || Wt(t, e.prev, e))) ||
      (Mf(t, e) && Wt(t.prev, t, t.next) > 0 && Wt(e.prev, e, e.next) > 0))
  );
}
function Wt(t, e, a) {
  return (e.y - t.y) * (a.x - e.x) - (e.x - t.x) * (a.y - e.y);
}
function Mf(t, e) {
  return t.x === e.x && t.y === e.y;
}
function fE(t, e, a, o) {
  const s = ah(Wt(t, e, a)),
    n = ah(Wt(t, e, o)),
    r = ah(Wt(a, o, t)),
    i = ah(Wt(a, o, e));
  return !!(
    (s !== n && r !== i) ||
    (s === 0 && eh(t, a, e)) ||
    (n === 0 && eh(t, o, e)) ||
    (r === 0 && eh(a, t, o)) ||
    (i === 0 && eh(a, e, o))
  );
}
function eh(t, e, a) {
  return (
    e.x <= Math.max(t.x, a.x) &&
    e.x >= Math.min(t.x, a.x) &&
    e.y <= Math.max(t.y, a.y) &&
    e.y >= Math.min(t.y, a.y)
  );
}
function ah(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function rB(t, e) {
  let a = t;
  do {
    if (a.i !== t.i && a.next.i !== t.i && a.i !== e.i && a.next.i !== e.i && fE(a, a.next, t, e)) return !0;
    a = a.next;
  } while (a !== t);
  return !1;
}
function Du(t, e) {
  return Wt(t.prev, t, t.next) < 0
    ? Wt(t, e, t.next) >= 0 && Wt(t, t.prev, e) >= 0
    : Wt(t, e, t.prev) < 0 || Wt(t, t.next, e) < 0;
}
function iB(t, e) {
  let a = t,
    o = !1;
  const s = (t.x + e.x) / 2,
    n = (t.y + e.y) / 2;
  do
    (a.y > n != a.next.y > n &&
      a.next.y !== a.y &&
      s < ((a.next.x - a.x) * (n - a.y)) / (a.next.y - a.y) + a.x &&
      (o = !o),
      (a = a.next));
  while (a !== t);
  return o;
}
function gE(t, e) {
  const a = new Lb(t.i, t.x, t.y),
    o = new Lb(e.i, e.x, e.y),
    s = t.next,
    n = e.prev;
  return (
    (t.next = e),
    (e.prev = t),
    (a.next = s),
    (s.prev = a),
    (o.next = a),
    (a.prev = o),
    (n.next = o),
    (o.prev = n),
    o
  );
}
function Yx(t, e, a, o) {
  const s = new Lb(t, e, a);
  return (
    o ? ((s.next = o.next), (s.prev = o), (o.next.prev = s), (o.next = s)) : ((s.prev = s), (s.next = s)),
    s
  );
}
function Fu(t) {
  ((t.next.prev = t.prev),
    (t.prev.next = t.next),
    t.prevZ && (t.prevZ.nextZ = t.nextZ),
    t.nextZ && (t.nextZ.prevZ = t.prevZ));
}
function Lb(t, e, a) {
  ((this.i = t),
    (this.x = e),
    (this.y = a),
    (this.prev = null),
    (this.next = null),
    (this.z = 0),
    (this.prevZ = null),
    (this.nextZ = null),
    (this.steiner = !1));
}
function lB(t, e, a, o) {
  let s = 0;
  for (let n = e, r = a - o; n < a; n += o) ((s += (t[r] - t[n]) * (t[n + 1] + t[r + 1])), (r = n));
  return s;
}
class pu_2 {
  static area(e) {
    const a = e.length;
    let o = 0;
    for (let s = a - 1, n = 0; n < a; s = n++) o += e[s].x * e[n].y - e[n].x * e[s].y;
    return o * 0.5;
  }
  static isClockWise(e) {
    return pu_2.area(e) < 0;
  }
  static triangulateShape(e, a) {
    const o = [],
      s = [],
      n = [];
    (Xx(e), Jx(o, e));
    let r = e.length;
    a.forEach(Xx);
    for (let l = 0; l < a.length; l++) (s.push(r), (r += a[l].length), Jx(o, a[l]));
    const i = WF.triangulate(o, s);
    for (let l = 0; l < i.length; l += 3) n.push(i.slice(l, l + 3));
    return n;
  }
}
function Xx(t) {
  const e = t.length;
  e > 2 && t[e - 1].equals(t[0]) && t.pop();
}
function Jx(t, e) {
  for (let a = 0; a < e.length; a++) (t.push(e[a].x), t.push(e[a].y));
}
class ExtrudeGeometry extends BufferGeometry {
  constructor(
    e = new Shape([
      new Vector2(0.5, 0.5),
      new Vector2(-0.5, 0.5),
      new Vector2(-0.5, -0.5),
      new Vector2(0.5, -0.5),
    ]),
    a = {},
  ) {
    (super(),
      (this.type = "ExtrudeGeometry"),
      (this.parameters = { shapes: e, options: a }),
      (e = Array.isArray(e) ? e : [e]));
    const o = this,
      s = [],
      n = [];
    for (let i = 0, l = e.length; i < l; i++) {
      const d = e[i];
      r(d);
    }
    (this.setAttribute("position", new Te(s, 3)),
      this.setAttribute("uv", new Te(n, 2)),
      this.computeVertexNormals());
    function r(i) {
      const l = [],
        d = a.curveSegments !== void 0 ? a.curveSegments : 12,
        c = a.steps !== void 0 ? a.steps : 1,
        u = a.depth !== void 0 ? a.depth : 1;
      let m = a.bevelEnabled !== void 0 ? a.bevelEnabled : !0,
        h = a.bevelThickness !== void 0 ? a.bevelThickness : 0.2,
        p = a.bevelSize !== void 0 ? a.bevelSize : h - 0.1,
        f = a.bevelOffset !== void 0 ? a.bevelOffset : 0,
        v = a.bevelSegments !== void 0 ? a.bevelSegments : 3;
      const g = a.extrudePath,
        b = a.UVGenerator !== void 0 ? a.UVGenerator : dB;
      let x,
        y = !1,
        M,
        w,
        C,
        E;
      (g &&
        ((x = g.getSpacedPoints(c)),
        (y = !0),
        (m = !1),
        (M = g.computeFrenetFrames(c, !1)),
        (w = new Vector3()),
        (C = new Vector3()),
        (E = new Vector3())),
        m || ((v = 0), (h = 0), (p = 0), (f = 0)));
      const A = i.extractPoints(d);
      let S = A.shape;
      const k = A.holes;
      if (!pu_2.isClockWise(S)) {
        S = S.reverse();
        for (let me = 0, ye = k.length; me < ye; me++) {
          const B = k[me];
          pu_2.isClockWise(B) && (k[me] = B.reverse());
        }
      }
      const R = pu_2.triangulateShape(S, k),
        I = S;
      for (let me = 0, ye = k.length; me < ye; me++) {
        const B = k[me];
        S = S.concat(B);
      }
      function H(me, ye, B) {
        return (
          ye || console.error("THREE.ExtrudeGeometry: vec does not exist"),
          me.clone().addScaledVector(ye, B)
        );
      }
      const j = S.length,
        G = R.length;
      function N(me, ye, B) {
        let Ke, _e, Ve;
        const Ce = me.x - ye.x,
          Sa = me.y - ye.y,
          Ne = B.x - me.x,
          L = B.y - me.y,
          T = Ce * Ce + Sa * Sa,
          $ = Ce * L - Sa * Ne;
        if (Math.abs($) > Number.EPSILON) {
          const ce = Math.sqrt(T),
            be = Math.sqrt(Ne * Ne + L * L),
            ue = ye.x - Sa / ce,
            ta = ye.y + Ce / ce,
            qe = B.x - L / be,
            We = B.y + Ne / be,
            Ja = ((qe - ue) * L - (We - ta) * Ne) / (Ce * L - Sa * Ne);
          ((Ke = ue + Ce * Ja - me.x), (_e = ta + Sa * Ja - me.y));
          const Se = Ke * Ke + _e * _e;
          if (Se <= 2) return new Vector2(Ke, _e);
          Ve = Math.sqrt(Se / 2);
        } else {
          let ce = !1;
          (Ce > Number.EPSILON
            ? Ne > Number.EPSILON && (ce = !0)
            : Ce < -Number.EPSILON
              ? Ne < -Number.EPSILON && (ce = !0)
              : Math.sign(Sa) === Math.sign(L) && (ce = !0),
            ce
              ? ((Ke = -Sa), (_e = Ce), (Ve = Math.sqrt(T)))
              : ((Ke = Ce), (_e = Sa), (Ve = Math.sqrt(T / 2))));
        }
        return new Vector2(Ke / Ve, _e / Ve);
      }
      const W = [];
      for (let me = 0, ye = I.length, B = ye - 1, Ke = me + 1; me < ye; me++, B++, Ke++)
        (B === ye && (B = 0), Ke === ye && (Ke = 0), (W[me] = N(I[me], I[B], I[Ke])));
      const ne = [];
      let pe,
        Pe = W.concat();
      for (let me = 0, ye = k.length; me < ye; me++) {
        const B = k[me];
        pe = [];
        for (let Ke = 0, _e = B.length, Ve = _e - 1, Ce = Ke + 1; Ke < _e; Ke++, Ve++, Ce++)
          (Ve === _e && (Ve = 0), Ce === _e && (Ce = 0), (pe[Ke] = N(B[Ke], B[Ve], B[Ce])));
        (ne.push(pe), (Pe = Pe.concat(pe)));
      }
      for (let me = 0; me < v; me++) {
        const ye = me / v,
          B = h * Math.cos((ye * Math.PI) / 2),
          Ke = p * Math.sin((ye * Math.PI) / 2) + f;
        for (let _e = 0, Ve = I.length; _e < Ve; _e++) {
          const Ce = H(I[_e], W[_e], Ke);
          we(Ce.x, Ce.y, -B);
        }
        for (let _e = 0, Ve = k.length; _e < Ve; _e++) {
          const Ce = k[_e];
          pe = ne[_e];
          for (let Sa = 0, Ne = Ce.length; Sa < Ne; Sa++) {
            const L = H(Ce[Sa], pe[Sa], Ke);
            we(L.x, L.y, -B);
          }
        }
      }
      const Ue = p + f;
      for (let me = 0; me < j; me++) {
        const ye = m ? H(S[me], Pe[me], Ue) : S[me];
        y
          ? (C.copy(M.normals[0]).multiplyScalar(ye.x),
            w.copy(M.binormals[0]).multiplyScalar(ye.y),
            E.copy(x[0]).add(C).add(w),
            we(E.x, E.y, E.z))
          : we(ye.x, ye.y, 0);
      }
      for (let me = 1; me <= c; me++)
        for (let ye = 0; ye < j; ye++) {
          const B = m ? H(S[ye], Pe[ye], Ue) : S[ye];
          y
            ? (C.copy(M.normals[me]).multiplyScalar(B.x),
              w.copy(M.binormals[me]).multiplyScalar(B.y),
              E.copy(x[me]).add(C).add(w),
              we(E.x, E.y, E.z))
            : we(B.x, B.y, (u / c) * me);
        }
      for (let me = v - 1; me >= 0; me--) {
        const ye = me / v,
          B = h * Math.cos((ye * Math.PI) / 2),
          Ke = p * Math.sin((ye * Math.PI) / 2) + f;
        for (let _e = 0, Ve = I.length; _e < Ve; _e++) {
          const Ce = H(I[_e], W[_e], Ke);
          we(Ce.x, Ce.y, u + B);
        }
        for (let _e = 0, Ve = k.length; _e < Ve; _e++) {
          const Ce = k[_e];
          pe = ne[_e];
          for (let Sa = 0, Ne = Ce.length; Sa < Ne; Sa++) {
            const L = H(Ce[Sa], pe[Sa], Ke);
            y ? we(L.x, L.y + x[c - 1].y, x[c - 1].x + B) : we(L.x, L.y, u + B);
          }
        }
      }
      (Z(), ge());
      function Z() {
        const me = s.length / 3;
        if (m) {
          let ye = 0,
            B = j * ye;
          for (let Ke = 0; Ke < G; Ke++) {
            const _e = R[Ke];
            da(_e[2] + B, _e[1] + B, _e[0] + B);
          }
          ((ye = c + v * 2), (B = j * ye));
          for (let Ke = 0; Ke < G; Ke++) {
            const _e = R[Ke];
            da(_e[0] + B, _e[1] + B, _e[2] + B);
          }
        } else {
          for (let ye = 0; ye < G; ye++) {
            const B = R[ye];
            da(B[2], B[1], B[0]);
          }
          for (let ye = 0; ye < G; ye++) {
            const B = R[ye];
            da(B[0] + j * c, B[1] + j * c, B[2] + j * c);
          }
        }
        o.addGroup(me, s.length / 3 - me, 0);
      }
      function ge() {
        const me = s.length / 3;
        let ye = 0;
        (ke(I, ye), (ye += I.length));
        for (let B = 0, Ke = k.length; B < Ke; B++) {
          const _e = k[B];
          (ke(_e, ye), (ye += _e.length));
        }
        o.addGroup(me, s.length / 3 - me, 1);
      }
      function ke(me, ye) {
        let B = me.length;
        for (; --B >= 0; ) {
          const Ke = B;
          let _e = B - 1;
          _e < 0 && (_e = me.length - 1);
          for (let Ve = 0, Ce = c + v * 2; Ve < Ce; Ve++) {
            const Sa = j * Ve,
              Ne = j * (Ve + 1),
              L = ye + Ke + Sa,
              T = ye + _e + Sa,
              $ = ye + _e + Ne,
              ce = ye + Ke + Ne;
            xa(L, T, $, ce);
          }
        }
      }
      function we(me, ye, B) {
        (l.push(me), l.push(ye), l.push(B));
      }
      function da(me, ye, B) {
        (pa(me), pa(ye), pa(B));
        const Ke = s.length / 3,
          _e = b.generateTopUV(o, s, Ke - 3, Ke - 2, Ke - 1);
        ($a(_e[0]), $a(_e[1]), $a(_e[2]));
      }
      function xa(me, ye, B, Ke) {
        (pa(me), pa(ye), pa(Ke), pa(ye), pa(B), pa(Ke));
        const _e = s.length / 3,
          Ve = b.generateSideWallUV(o, s, _e - 6, _e - 3, _e - 2, _e - 1);
        ($a(Ve[0]), $a(Ve[1]), $a(Ve[3]), $a(Ve[1]), $a(Ve[2]), $a(Ve[3]));
      }
      function pa(me) {
        (s.push(l[me * 3 + 0]), s.push(l[me * 3 + 1]), s.push(l[me * 3 + 2]));
      }
      function $a(me) {
        (n.push(me.x), n.push(me.y));
      }
    }
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  toJSON() {
    const e = super.toJSON(),
      a = this.parameters.shapes,
      o = this.parameters.options;
    return cB(a, o, e);
  }
  static fromJSON(e, a) {
    const o = [];
    for (let n = 0, r = e.shapes.length; n < r; n++) {
      const i = a[e.shapes[n]];
      o.push(i);
    }
    const s = e.options.extrudePath;
    return (
      s !== void 0 && (e.options.extrudePath = new Rb[s.type]().fromJSON(s)),
      new ExtrudeGeometry(o, e.options)
    );
  }
}
const dB = {
  generateTopUV: function (t, e, a, o, s) {
    const n = e[a * 3],
      r = e[a * 3 + 1],
      i = e[o * 3],
      l = e[o * 3 + 1],
      d = e[s * 3],
      c = e[s * 3 + 1];
    return [new Vector2(n, r), new Vector2(i, l), new Vector2(d, c)];
  },
  generateSideWallUV: function (t, e, a, o, s, n) {
    const r = e[a * 3],
      i = e[a * 3 + 1],
      l = e[a * 3 + 2],
      d = e[o * 3],
      c = e[o * 3 + 1],
      u = e[o * 3 + 2],
      m = e[s * 3],
      h = e[s * 3 + 1],
      p = e[s * 3 + 2],
      f = e[n * 3],
      v = e[n * 3 + 1],
      g = e[n * 3 + 2];
    return Math.abs(i - c) < Math.abs(r - d)
      ? [new Vector2(r, 1 - l), new Vector2(d, 1 - u), new Vector2(m, 1 - p), new Vector2(f, 1 - g)]
      : [new Vector2(i, 1 - l), new Vector2(c, 1 - u), new Vector2(h, 1 - p), new Vector2(v, 1 - g)];
  },
};
function cB(t, e, a) {
  if (((a.shapes = []), Array.isArray(t)))
    for (let o = 0, s = t.length; o < s; o++) {
      const n = t[o];
      a.shapes.push(n.uuid);
    }
  else a.shapes.push(t.uuid);
  return (
    (a.options = Object.assign({}, e)),
    e.extrudePath !== void 0 && (a.options.extrudePath = e.extrudePath.toJSON()),
    a
  );
}
class OctahedronGeometry extends PolyhedronGeometry {
  constructor(e = 1, a = 0) {
    const o = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1],
      s = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2];
    (super(o, s, e, a), (this.type = "OctahedronGeometry"), (this.parameters = { radius: e, detail: a }));
  }
  static fromJSON(e) {
    return new OctahedronGeometry(e.radius, e.detail);
  }
}
class PlaneGeometry extends BufferGeometry {
  constructor(e = 1, a = 1, o = 1, s = 1) {
    (super(),
      (this.type = "PlaneGeometry"),
      (this.parameters = { width: e, height: a, widthSegments: o, heightSegments: s }));
    const n = e / 2,
      r = a / 2,
      i = Math.floor(o),
      l = Math.floor(s),
      d = i + 1,
      c = l + 1,
      u = e / i,
      m = a / l,
      h = [],
      p = [],
      f = [],
      v = [];
    for (let g = 0; g < c; g++) {
      const b = g * m - r;
      for (let x = 0; x < d; x++) {
        const y = x * u - n;
        (p.push(y, -b, 0), f.push(0, 0, 1), v.push(x / i), v.push(1 - g / l));
      }
    }
    for (let g = 0; g < l; g++)
      for (let b = 0; b < i; b++) {
        const x = b + d * g,
          y = b + d * (g + 1),
          M = b + 1 + d * (g + 1),
          w = b + 1 + d * g;
        (h.push(x, y, w), h.push(y, M, w));
      }
    (this.setIndex(h),
      this.setAttribute("position", new Te(p, 3)),
      this.setAttribute("normal", new Te(f, 3)),
      this.setAttribute("uv", new Te(v, 2)));
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new PlaneGeometry(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
class SphereGeometry extends BufferGeometry {
  constructor(e = 1, a = 32, o = 16, s = 0, n = Math.PI * 2, r = 0, i = Math.PI) {
    (super(),
      (this.type = "SphereGeometry"),
      (this.parameters = {
        radius: e,
        widthSegments: a,
        heightSegments: o,
        phiStart: s,
        phiLength: n,
        thetaStart: r,
        thetaLength: i,
      }),
      (a = Math.max(3, Math.floor(a))),
      (o = Math.max(2, Math.floor(o))));
    const l = Math.min(r + i, Math.PI);
    let d = 0;
    const c = [],
      u = new Vector3(),
      m = new Vector3(),
      h = [],
      p = [],
      f = [],
      v = [];
    for (let g = 0; g <= o; g++) {
      const b = [],
        x = g / o;
      let y = 0;
      g === 0 && r === 0 ? (y = 0.5 / a) : g === o && l === Math.PI && (y = -0.5 / a);
      for (let M = 0; M <= a; M++) {
        const w = M / a;
        ((u.x = -e * Math.cos(s + w * n) * Math.sin(r + x * i)),
          (u.y = e * Math.cos(r + x * i)),
          (u.z = e * Math.sin(s + w * n) * Math.sin(r + x * i)),
          p.push(u.x, u.y, u.z),
          m.copy(u).normalize(),
          f.push(m.x, m.y, m.z),
          v.push(w + y, 1 - x),
          b.push(d++));
      }
      c.push(b);
    }
    for (let g = 0; g < o; g++)
      for (let b = 0; b < a; b++) {
        const x = c[g][b + 1],
          y = c[g][b],
          M = c[g + 1][b],
          w = c[g + 1][b + 1];
        ((g !== 0 || r > 0) && h.push(x, y, w), (g !== o - 1 || l < Math.PI) && h.push(y, M, w));
      }
    (this.setIndex(h),
      this.setAttribute("position", new Te(p, 3)),
      this.setAttribute("normal", new Te(f, 3)),
      this.setAttribute("uv", new Te(v, 2)));
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new SphereGeometry(
      e.radius,
      e.widthSegments,
      e.heightSegments,
      e.phiStart,
      e.phiLength,
      e.thetaStart,
      e.thetaLength,
    );
  }
}
class TorusGeometry extends BufferGeometry {
  constructor(e = 1, a = 0.4, o = 12, s = 48, n = Math.PI * 2) {
    (super(),
      (this.type = "TorusGeometry"),
      (this.parameters = { radius: e, tube: a, radialSegments: o, tubularSegments: s, arc: n }),
      (o = Math.floor(o)),
      (s = Math.floor(s)));
    const r = [],
      i = [],
      l = [],
      d = [],
      c = new Vector3(),
      u = new Vector3(),
      m = new Vector3();
    for (let h = 0; h <= o; h++)
      for (let p = 0; p <= s; p++) {
        const f = (p / s) * n,
          v = (h / o) * Math.PI * 2;
        ((u.x = (e + a * Math.cos(v)) * Math.cos(f)),
          (u.y = (e + a * Math.cos(v)) * Math.sin(f)),
          (u.z = a * Math.sin(v)),
          i.push(u.x, u.y, u.z),
          (c.x = e * Math.cos(f)),
          (c.y = e * Math.sin(f)),
          m.subVectors(u, c).normalize(),
          l.push(m.x, m.y, m.z),
          d.push(p / s),
          d.push(h / o));
      }
    for (let h = 1; h <= o; h++)
      for (let p = 1; p <= s; p++) {
        const f = (s + 1) * h + p - 1,
          v = (s + 1) * (h - 1) + p - 1,
          g = (s + 1) * (h - 1) + p,
          b = (s + 1) * h + p;
        (r.push(f, v, b), r.push(v, g, b));
      }
    (this.setIndex(r),
      this.setAttribute("position", new Te(i, 3)),
      this.setAttribute("normal", new Te(l, 3)),
      this.setAttribute("uv", new Te(d, 2)));
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new TorusGeometry(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc);
  }
}
class MeshDepthMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isMeshDepthMaterial = !0),
      (this.type = "MeshDepthMaterial"),
      (this.depthPacking = UD),
      (this.map = null),
      (this.alphaMap = null),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.depthPacking = e.depthPacking),
      (this.map = e.map),
      (this.alphaMap = e.alphaMap),
      (this.displacementMap = e.displacementMap),
      (this.displacementScale = e.displacementScale),
      (this.displacementBias = e.displacementBias),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      this
    );
  }
}
class MeshDistanceMaterial extends Material {
  constructor(e) {
    (super(),
      (this.isMeshDistanceMaterial = !0),
      (this.type = "MeshDistanceMaterial"),
      (this.map = null),
      (this.alphaMap = null),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.map = e.map),
      (this.alphaMap = e.alphaMap),
      (this.displacementMap = e.displacementMap),
      (this.displacementScale = e.displacementScale),
      (this.displacementBias = e.displacementBias),
      this
    );
  }
}
class OrthographicCamera extends Camera {
  constructor(e = -1, a = 1, o = 1, s = -1, n = 0.1, r = 2e3) {
    (super(),
      (this.isOrthographicCamera = !0),
      (this.type = "OrthographicCamera"),
      (this.zoom = 1),
      (this.view = null),
      (this.left = e),
      (this.right = a),
      (this.top = o),
      (this.bottom = s),
      (this.near = n),
      (this.far = r),
      this.updateProjectionMatrix());
  }
  copy(e, a) {
    return (
      super.copy(e, a),
      (this.left = e.left),
      (this.right = e.right),
      (this.top = e.top),
      (this.bottom = e.bottom),
      (this.near = e.near),
      (this.far = e.far),
      (this.zoom = e.zoom),
      (this.view = e.view === null ? null : Object.assign({}, e.view)),
      this
    );
  }
  setViewOffset(e, a, o, s, n, r) {
    (this.view === null &&
      (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
      (this.view.enabled = !0),
      (this.view.fullWidth = e),
      (this.view.fullHeight = a),
      (this.view.offsetX = o),
      (this.view.offsetY = s),
      (this.view.width = n),
      (this.view.height = r),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom),
      a = (this.top - this.bottom) / (2 * this.zoom),
      o = (this.right + this.left) / 2,
      s = (this.top + this.bottom) / 2;
    let n = o - e,
      r = o + e,
      i = s + a,
      l = s - a;
    if (this.view !== null && this.view.enabled) {
      const d = (this.right - this.left) / this.view.fullWidth / this.zoom,
        c = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      ((n += d * this.view.offsetX),
        (r = n + d * this.view.width),
        (i -= c * this.view.offsetY),
        (l = i - c * this.view.height));
    }
    (this.projectionMatrix.makeOrthographic(n, r, i, l, this.near, this.far, this.coordinateSystem),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(e) {
    const a = super.toJSON(e);
    return (
      (a.object.zoom = this.zoom),
      (a.object.left = this.left),
      (a.object.right = this.right),
      (a.object.top = this.top),
      (a.object.bottom = this.bottom),
      (a.object.near = this.near),
      (a.object.far = this.far),
      this.view !== null && (a.object.view = Object.assign({}, this.view)),
      a
    );
  }
}
class InstancedBufferGeometry extends BufferGeometry {
  constructor() {
    (super(),
      (this.isInstancedBufferGeometry = !0),
      (this.type = "InstancedBufferGeometry"),
      (this.instanceCount = 1 / 0));
  }
  copy(e) {
    return (super.copy(e), (this.instanceCount = e.instanceCount), this);
  }
  toJSON() {
    const e = super.toJSON();
    return ((e.instanceCount = this.instanceCount), (e.isInstancedBufferGeometry = !0), e);
  }
}
class ArrayCamera extends PerspectiveCamera {
  constructor(e = []) {
    (super(), (this.isArrayCamera = !0), (this.cameras = e));
  }
}
function Qx(t, e, a, o) {
  const s = pB(o);
  switch (a) {
    case GA:
      return t * e;
    case VA:
      return t * e;
    case UA:
      return t * e * 2;
    case Vy:
      return ((t * e) / s.components) * s.byteLength;
    case Uy:
      return ((t * e) / s.components) * s.byteLength;
    case WA:
      return ((t * e * 2) / s.components) * s.byteLength;
    case Wy:
      return ((t * e * 2) / s.components) * s.byteLength;
    case OA:
      return ((t * e * 3) / s.components) * s.byteLength;
    case Nn:
      return ((t * e * 4) / s.components) * s.byteLength;
    case Ky:
      return ((t * e * 4) / s.components) * s.byteLength;
    case yp:
    case _p:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case xp:
    case Sp:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case nb:
    case ib:
      return (Math.max(t, 16) * Math.max(e, 8)) / 4;
    case sb:
    case rb:
      return (Math.max(t, 8) * Math.max(e, 8)) / 2;
    case lb:
    case db:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case cb:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case ub:
      return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case mb:
      return Math.floor((t + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case hb:
      return Math.floor((t + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case pb:
      return Math.floor((t + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case fb:
      return Math.floor((t + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case gb:
      return Math.floor((t + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case vb:
      return Math.floor((t + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case bb:
      return Math.floor((t + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case yb:
      return Math.floor((t + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case _b:
      return Math.floor((t + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case xb:
      return Math.floor((t + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Sb:
      return Math.floor((t + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case wb:
      return Math.floor((t + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Mb:
      return Math.floor((t + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case wp:
    case Cb:
    case Ab:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 16;
    case KA:
    case Eb:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 8;
    case Pb:
    case kb:
      return Math.ceil(t / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${a} format.`);
}
function pB(t) {
  switch (t) {
    case Br:
    case IA:
      return { byteLength: 1, components: 1 };
    case Ru:
    case HA:
    case $u:
      return { byteLength: 2, components: 1 };
    case Gy:
    case Oy:
      return { byteLength: 2, components: 4 };
    case fl:
    case Ny:
    case sr:
      return { byteLength: 4, components: 1 };
    case NA:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${t}.`);
}
typeof __THREE_DEVTOOLS__ < "u" &&
  __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: jy } }));
typeof window < "u" &&
  (window.__THREE__
    ? console.warn("WARNING: Multiple instances of Three.js being imported.")
    : (window.__THREE__ = jy));

export {
  $A,
  $D,
  $u as $u_2,
  $v,
  AD,
  Ab,
  Ar,
  ArrayCamera,
  At,
  BA,
  BD as BD_2,
  BoxGeometry,
  Br as Br_2,
  BufferAttribute,
  BufferGeometry,
  CD as CD_2,
  CanvasTexture,
  Cb,
  CircleGeometry,
  Color,
  ConeGeometry,
  CubeTexture,
  Cx,
  CylinderGeometry,
  DD as DD_2,
  Data3DTexture,
  DataArrayTexture,
  DepthTexture,
  ED,
  Eb,
  Euler,
  ExtrudeGeometry,
  FA as FA_2,
  FD,
  Fs as Fs_2,
  GA,
  GD,
  Gd as Gd_2,
  Gn,
  Group,
  Gy,
  HA,
  HD,
  Hd,
  Hy,
  IA,
  ID as ID_2,
  Id,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedMesh,
  Iy,
  JD,
  Jv,
  KA as KA_2,
  KD,
  Kp,
  Kv,
  Ky,
  LD,
  LatheGeometry,
  Lg,
  Ls as Ls_2,
  MD,
  MF as MF_2,
  Material,
  Matrix3,
  Matrix4,
  Mb as Mb_2,
  Mesh,
  MeshBasicMaterial,
  MeshDepthMaterial,
  MeshDistanceMaterial,
  Mr,
  NA,
  ND,
  Nd,
  Nn,
  Ny,
  OA,
  OD,
  OctahedronGeometry,
  Od,
  OrthographicCamera,
  Oy,
  PD as PD_2,
  Pb,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Points,
  PointsMaterial,
  QD,
  Quaternion,
  Qv,
  Qx as Qx_2,
  RD as RD_2,
  Rm,
  Ru as Ru_2,
  SD,
  Sb as Sb_2,
  Scene,
  Sf,
  ShaderMaterial,
  Shape,
  Sp,
  SphereGeometry,
  Sx,
  TD,
  Tb,
  Te,
  Texture,
  TorusGeometry,
  UA,
  Up,
  Uy as Uy_2,
  VA as VA_2,
  VD,
  Vd,
  Vector2,
  Vector3,
  Vector4,
  Vp,
  Vy,
  WA as WA_2,
  WD,
  WebGLCubeRenderTarget,
  WebGLRenderTarget,
  Wy,
  XD,
  Xd,
  Xv,
  YA as YA_2,
  YD,
  Yv,
  ZA as ZA_2,
  ZD,
  Zv,
  _D,
  _b as _b_2,
  _p,
  _s as _s_2,
  _x,
  aE as aE_2,
  aF,
  ab,
  bD,
  bb as bb_2,
  cb,
  db,
  dt,
  eF as eF_2,
  eb,
  el,
  fb as fb_2,
  fi,
  fl,
  fn,
  gD,
  gb as gb_2,
  gl as gl_2,
  hb as hb_2,
  hd,
  hi,
  hs,
  iE,
  ib,
  jD as jD_2,
  jy,
  kD as kD_2,
  kb as kb_2,
  lb,
  mb as mb_2,
  mi,
  nF,
  nb,
  oE,
  oF as oF_2,
  ob,
  ol as ol_2,
  pb as pb_2,
  pl,
  qD as qD_2,
  qa,
  rF as rF_2,
  rb,
  sF,
  sb,
  sl,
  sr,
  tE,
  tb,
  ua,
  ub,
  vD,
  vb as vb_2,
  wD,
  wb as wb_2,
  wd as wd_2,
  wp as wp_2,
  xD as xD_2,
  xb as xb_2,
  xp as xp_2,
  xx as xx_2,
  yD,
  yb as yb_2,
  yp,
  yr,
  zD,
};
