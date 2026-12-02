import { er } from "./pixi-n79.js";

const Bd = class Qc {
  constructor(e = 16777215) {
    ((this._value = null),
      (this._components = new Float32Array(4)),
      this._components.fill(1),
      (this._int = 16777215),
      (this.value = e));
  }
  get red() {
    return this._components[0];
  }
  get green() {
    return this._components[1];
  }
  get blue() {
    return this._components[2];
  }
  get alpha() {
    return this._components[3];
  }
  setValue(e) {
    return ((this.value = e), this);
  }
  set value(e) {
    if (e instanceof Qc)
      ((this._value = this._cloneSource(e._value)),
        (this._int = e._int),
        this._components.set(e._components));
    else {
      if (e === null) throw new Error("Cannot set Color#value to null");
      (this._value === null || !this._isSourceEqual(this._value, e)) &&
        ((this._value = this._cloneSource(e)), this._normalize(this._value));
    }
  }
  get value() {
    return this._value;
  }
  _cloneSource(e) {
    return typeof e == "string" || typeof e == "number" || e instanceof Number || e === null
      ? e
      : Array.isArray(e) || ArrayBuffer.isView(e)
        ? e.slice(0)
        : typeof e == "object" && e !== null
          ? { ...e }
          : e;
  }
  _isSourceEqual(e, a) {
    const o = typeof e;
    if (o !== typeof a) return !1;
    if (o === "number" || o === "string" || e instanceof Number) return e === a;
    if ((Array.isArray(e) && Array.isArray(a)) || (ArrayBuffer.isView(e) && ArrayBuffer.isView(a)))
      return e.length !== a.length ? !1 : e.every((n, r) => n === a[r]);
    if (e !== null && a !== null) {
      const n = Object.keys(e),
        r = Object.keys(a);
      return n.length !== r.length ? !1 : n.every((i) => e[i] === a[i]);
    }
    return e === a;
  }
  toRgba() {
    const [e, a, o, s] = this._components;
    return { r: e, g: a, b: o, a: s };
  }
  toRgb() {
    const [e, a, o] = this._components;
    return { r: e, g: a, b: o };
  }
  toRgbaString() {
    const [e, a, o] = this.toUint8RgbArray();
    return `rgba(${e},${a},${o},${this.alpha})`;
  }
  toUint8RgbArray(e) {
    const [a, o, s] = this._components;
    return (
      this._arrayRgb || (this._arrayRgb = []),
      e || (e = this._arrayRgb),
      (e[0] = Math.round(a * 255)),
      (e[1] = Math.round(o * 255)),
      (e[2] = Math.round(s * 255)),
      e
    );
  }
  toArray(e) {
    (this._arrayRgba || (this._arrayRgba = []), e || (e = this._arrayRgba));
    const [a, o, s, n] = this._components;
    return ((e[0] = a), (e[1] = o), (e[2] = s), (e[3] = n), e);
  }
  toRgbArray(e) {
    (this._arrayRgb || (this._arrayRgb = []), e || (e = this._arrayRgb));
    const [a, o, s] = this._components;
    return ((e[0] = a), (e[1] = o), (e[2] = s), e);
  }
  toNumber() {
    return this._int;
  }
  toBgrNumber() {
    const [e, a, o] = this.toUint8RgbArray();
    return (o << 16) + (a << 8) + e;
  }
  toLittleEndianNumber() {
    const e = this._int;
    return (e >> 16) + (e & 65280) + ((e & 255) << 16);
  }
  multiply(e) {
    const [a, o, s, n] = Qc._temp.setValue(e)._components;
    return (
      (this._components[0] *= a),
      (this._components[1] *= o),
      (this._components[2] *= s),
      (this._components[3] *= n),
      this._refreshInt(),
      (this._value = null),
      this
    );
  }
  premultiply(e, a = !0) {
    return (
      a && ((this._components[0] *= e), (this._components[1] *= e), (this._components[2] *= e)),
      (this._components[3] = e),
      this._refreshInt(),
      (this._value = null),
      this
    );
  }
  toPremultiplied(e, a = !0) {
    if (e === 1) return (255 << 24) + this._int;
    if (e === 0) return a ? 0 : this._int;
    let o = (this._int >> 16) & 255,
      s = (this._int >> 8) & 255,
      n = this._int & 255;
    return (
      a && ((o = (o * e + 0.5) | 0), (s = (s * e + 0.5) | 0), (n = (n * e + 0.5) | 0)),
      ((e * 255) << 24) + (o << 16) + (s << 8) + n
    );
  }
  toHex() {
    const e = this._int.toString(16);
    return `#${"000000".substring(0, 6 - e.length) + e}`;
  }
  toHexa() {
    const a = Math.round(this._components[3] * 255).toString(16);
    return this.toHex() + "00".substring(0, 2 - a.length) + a;
  }
  setAlpha(e) {
    return ((this._components[3] = this._clamp(e)), (this._value = null), this);
  }
  _normalize(e) {
    let a, o, s, n;
    if ((typeof e == "number" || e instanceof Number) && e >= 0 && e <= 16777215) {
      const r = e;
      ((a = ((r >> 16) & 255) / 255), (o = ((r >> 8) & 255) / 255), (s = (r & 255) / 255), (n = 1));
    } else if ((Array.isArray(e) || e instanceof Float32Array) && e.length >= 3 && e.length <= 4)
      ((e = this._clamp(e)), ([a, o, s, n = 1] = e));
    else if ((e instanceof Uint8Array || e instanceof Uint8ClampedArray) && e.length >= 3 && e.length <= 4)
      ((e = this._clamp(e, 0, 255)),
        ([a, o, s, n = 255] = e),
        (a /= 255),
        (o /= 255),
        (s /= 255),
        (n /= 255));
    else if (typeof e == "string" || typeof e == "object") {
      if (typeof e == "string") {
        const i = Qc.HEX_PATTERN.exec(e);
        i && (e = `#${i[2]}`);
      }
      const r = er(e);
      r.isValid() && (({ r: a, g: o, b: s, a: n } = r.rgba), (a /= 255), (o /= 255), (s /= 255));
    }
    if (a !== void 0)
      ((this._components[0] = a),
        (this._components[1] = o),
        (this._components[2] = s),
        (this._components[3] = n),
        this._refreshInt());
    else throw new Error(`Unable to convert color ${e}`);
  }
  _refreshInt() {
    this._clamp(this._components);
    const [e, a, o] = this._components;
    this._int = ((e * 255) << 16) + ((a * 255) << 8) + ((o * 255) | 0);
  }
  _clamp(e, a = 0, o = 1) {
    return typeof e == "number"
      ? Math.min(Math.max(e, a), o)
      : (e.forEach((s, n) => {
          e[n] = Math.min(Math.max(s, a), o);
        }),
        e);
  }
  static isColorLike(e) {
    return (
      typeof e == "number" ||
      typeof e == "string" ||
      e instanceof Number ||
      e instanceof Qc ||
      Array.isArray(e) ||
      e instanceof Uint8Array ||
      e instanceof Uint8ClampedArray ||
      e instanceof Float32Array ||
      (e.r !== void 0 && e.g !== void 0 && e.b !== void 0) ||
      (e.r !== void 0 && e.g !== void 0 && e.b !== void 0 && e.a !== void 0) ||
      (e.h !== void 0 && e.s !== void 0 && e.l !== void 0) ||
      (e.h !== void 0 && e.s !== void 0 && e.l !== void 0 && e.a !== void 0) ||
      (e.h !== void 0 && e.s !== void 0 && e.v !== void 0) ||
      (e.h !== void 0 && e.s !== void 0 && e.v !== void 0 && e.a !== void 0)
    );
  }
};
Bd.shared = new Bd();
Bd._temp = new Bd();
Bd.HEX_PATTERN = /^(#|0x)?(([a-f0-9]{3}){1,2}([a-f0-9]{2})?)$/i;
let Fr = Bd;
const w3 = { cullArea: null, cullable: !1, cullableChildren: !0 };
let rg = 0;
const f_ = 500;
function qt(...t) {
  rg !== f_ &&
    (rg++,
    rg === f_
      ? console.warn(
          "PixiJS Warning: too many warnings, no more warnings will be reported to the console by PixiJS.",
        )
      : console.warn("PixiJS Warning: ", ...t));
}

export { Fr, qt as qt_2, w3 as w3_2 };
