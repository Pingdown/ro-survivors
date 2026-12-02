import { ExtensionType, extensions } from "./ObservablePoint.js";
import { Matrix, Point, Rectangle } from "./Point.js";
import { PixiTexture, Qt_2 as Qt, ct, p2_2 as p2 } from "./EMPTY.js";
import { Fr } from "./pixi-n110.js";
import { Is_2 as Is } from "./pixi-n119.js";
import { Vo } from "./Sprite.js";
import { jd } from "./pixi-n196.js";
import { Qz } from "./pixi-n296.js";
import { rA_2 as rA } from "./PolygoncloseStroke.js";
import { Cq, Mq, fA, ky } from "./default.js";

const ku = {
  extension: { type: ExtensionType.ShapeBuilder, name: "circle" },
  build(t, e) {
    let a, o, s, n, r, i;
    if (t.type === "circle") {
      const y = t;
      if (((r = i = y.radius), r <= 0)) return !1;
      ((a = y.x), (o = y.y), (s = n = 0));
    } else if (t.type === "ellipse") {
      const y = t;
      if (((r = y.halfWidth), (i = y.halfHeight), r <= 0 || i <= 0)) return !1;
      ((a = y.x), (o = y.y), (s = n = 0));
    } else {
      const y = t,
        M = y.width / 2,
        w = y.height / 2;
      ((a = y.x + M),
        (o = y.y + w),
        (r = i = Math.max(0, Math.min(y.radius, Math.min(M, w)))),
        (s = M - r),
        (n = w - i));
    }
    if (s < 0 || n < 0) return !1;
    const l = Math.ceil(2.3 * Math.sqrt(r + i)),
      d = l * 8 + (s ? 4 : 0) + (n ? 4 : 0);
    if (d === 0) return !1;
    if (l === 0)
      return ((e[0] = e[6] = a + s), (e[1] = e[3] = o + n), (e[2] = e[4] = a - s), (e[5] = e[7] = o - n), !0);
    let c = 0,
      u = l * 4 + (s ? 2 : 0) + 2,
      m = u,
      h = d,
      p = s + r,
      f = n,
      v = a + p,
      g = a - p,
      b = o + f;
    if (((e[c++] = v), (e[c++] = b), (e[--u] = b), (e[--u] = g), n)) {
      const y = o - f;
      ((e[m++] = g), (e[m++] = y), (e[--h] = y), (e[--h] = v));
    }
    for (let y = 1; y < l; y++) {
      const M = (Math.PI / 2) * (y / l),
        w = s + Math.cos(M) * r,
        C = n + Math.sin(M) * i,
        E = a + w,
        A = a - w,
        S = o + C,
        k = o - C;
      ((e[c++] = E),
        (e[c++] = S),
        (e[--u] = S),
        (e[--u] = A),
        (e[m++] = A),
        (e[m++] = k),
        (e[--h] = k),
        (e[--h] = E));
    }
    ((p = s), (f = n + i), (v = a + p), (g = a - p), (b = o + f));
    const x = o - f;
    return (
      (e[c++] = v),
      (e[c++] = b),
      (e[--h] = x),
      (e[--h] = v),
      s && ((e[c++] = g), (e[c++] = b), (e[--h] = x), (e[--h] = g)),
      !0
    );
  },
  triangulate(t, e, a, o, s, n) {
    if (t.length === 0) return;
    let r = 0,
      i = 0;
    for (let c = 0; c < t.length; c += 2) ((r += t[c]), (i += t[c + 1]));
    ((r /= t.length / 2), (i /= t.length / 2));
    let l = o;
    ((e[l * a] = r), (e[l * a + 1] = i));
    const d = l++;
    for (let c = 0; c < t.length; c += 2)
      ((e[l * a] = t[c]),
        (e[l * a + 1] = t[c + 1]),
        c > 0 && ((s[n++] = l), (s[n++] = d), (s[n++] = l - 1)),
        l++);
    ((s[n++] = d + 1), (s[n++] = d), (s[n++] = l - 1));
  },
};
const Eq = { ...ku, extension: { ...ku.extension, name: "ellipse" } };
const Pq = { ...ku, extension: { ...ku.extension, name: "roundedRectangle" } };
const gA = 1e-4;
const K_ = 1e-4;
function $_(t, e, a, o, s, n, r, i) {
  const l = t - a * s,
    d = e - o * s,
    c = t + a * n,
    u = e + o * n;
  let m, h;
  r ? ((m = o), (h = -a)) : ((m = -o), (h = a));
  const p = l + m,
    f = d + h,
    v = c + m,
    g = u + h;
  return (i.push(p, f), i.push(v, g), 2);
}
function Ri(t, e, a, o, s, n, r, i) {
  const l = a - t,
    d = o - e;
  let c = Math.atan2(l, d),
    u = Math.atan2(s - t, n - e);
  i && c < u ? (c += Math.PI * 2) : !i && c > u && (u += Math.PI * 2);
  let m = c;
  const h = u - c,
    p = Math.abs(h),
    f = Math.sqrt(l * l + d * d),
    v = (((15 * p * Math.sqrt(f)) / Math.PI) >> 0) + 1,
    g = h / v;
  if (((m += g), i)) {
    (r.push(t, e), r.push(a, o));
    for (let b = 1, x = m; b < v; b++, x += g)
      (r.push(t, e), r.push(t + Math.sin(x) * f, e + Math.cos(x) * f));
    (r.push(t, e), r.push(s, n));
  } else {
    (r.push(a, o), r.push(t, e));
    for (let b = 1, x = m; b < v; b++, x += g)
      (r.push(t + Math.sin(x) * f, e + Math.cos(x) * f), r.push(t, e));
    (r.push(s, n), r.push(t, e));
  }
  return v * 2;
}
function kq(t, e, a, o, s, n) {
  const r = gA;
  if (t.length === 0) return;
  const i = e;
  let l = i.alignment;
  if (e.alignment !== 0.5) {
    let W = rA(t);
    l = (l - 0.5) * W + 0.5;
  }
  const d = new Point(t[0], t[1]),
    c = new Point(t[t.length - 2], t[t.length - 1]),
    u = o,
    m = Math.abs(d.x - c.x) < r && Math.abs(d.y - c.y) < r;
  if (u) {
    ((t = t.slice()), m && (t.pop(), t.pop(), c.set(t[t.length - 2], t[t.length - 1])));
    const W = (d.x + c.x) * 0.5,
      ne = (c.y + d.y) * 0.5;
    (t.unshift(W, ne), t.push(W, ne));
  }
  const h = s,
    p = t.length / 2;
  let f = t.length;
  const v = h.length / 2,
    g = i.width / 2,
    b = g * g,
    x = i.miterLimit * i.miterLimit;
  let y = t[0],
    M = t[1],
    w = t[2],
    C = t[3],
    E = 0,
    A = 0,
    S = -(M - C),
    k = y - w,
    q = 0,
    R = 0,
    I = Math.sqrt(S * S + k * k);
  ((S /= I), (k /= I), (S *= g), (k *= g));
  const H = l,
    j = (1 - H) * 2,
    G = H * 2;
  (u ||
    (i.cap === "round"
      ? (f +=
          Ri(
            y - S * (j - G) * 0.5,
            M - k * (j - G) * 0.5,
            y - S * j,
            M - k * j,
            y + S * G,
            M + k * G,
            h,
            !0,
          ) + 2)
      : i.cap === "square" && (f += $_(y, M, S, k, j, G, !0, h))),
    h.push(y - S * j, M - k * j),
    h.push(y + S * G, M + k * G));
  for (let W = 1; W < p - 1; ++W) {
    ((y = t[(W - 1) * 2]),
      (M = t[(W - 1) * 2 + 1]),
      (w = t[W * 2]),
      (C = t[W * 2 + 1]),
      (E = t[(W + 1) * 2]),
      (A = t[(W + 1) * 2 + 1]),
      (S = -(M - C)),
      (k = y - w),
      (I = Math.sqrt(S * S + k * k)),
      (S /= I),
      (k /= I),
      (S *= g),
      (k *= g),
      (q = -(C - A)),
      (R = w - E),
      (I = Math.sqrt(q * q + R * R)),
      (q /= I),
      (R /= I),
      (q *= g),
      (R *= g));
    const ne = w - y,
      pe = M - C,
      Pe = w - E,
      Ue = A - C,
      Z = ne * Pe + pe * Ue,
      ge = pe * Pe - Ue * ne,
      ke = ge < 0;
    if (Math.abs(ge) < 0.001 * Math.abs(Z)) {
      (h.push(w - S * j, C - k * j),
        h.push(w + S * G, C + k * G),
        Z >= 0 &&
          (i.join === "round"
            ? (f += Ri(w, C, w - S * j, C - k * j, w - q * j, C - R * j, h, !1) + 4)
            : (f += 2),
          h.push(w - q * G, C - R * G),
          h.push(w + q * j, C + R * j)));
      continue;
    }
    const we = (-S + y) * (-k + C) - (-S + w) * (-k + M),
      da = (-q + E) * (-R + C) - (-q + w) * (-R + A),
      xa = (ne * da - Pe * we) / ge,
      pa = (Ue * we - pe * da) / ge,
      $a = (xa - w) * (xa - w) + (pa - C) * (pa - C),
      me = w + (xa - w) * j,
      ye = C + (pa - C) * j,
      B = w - (xa - w) * G,
      Ke = C - (pa - C) * G,
      _e = Math.min(ne * ne + pe * pe, Pe * Pe + Ue * Ue),
      Ve = ke ? j : G,
      Ce = _e + Ve * Ve * b;
    $a <= Ce
      ? i.join === "bevel" || $a / b > x
        ? (ke
            ? (h.push(me, ye), h.push(w + S * G, C + k * G), h.push(me, ye), h.push(w + q * G, C + R * G))
            : (h.push(w - S * j, C - k * j), h.push(B, Ke), h.push(w - q * j, C - R * j), h.push(B, Ke)),
          (f += 2))
        : i.join === "round"
          ? ke
            ? (h.push(me, ye),
              h.push(w + S * G, C + k * G),
              (f += Ri(w, C, w + S * G, C + k * G, w + q * G, C + R * G, h, !0) + 4),
              h.push(me, ye),
              h.push(w + q * G, C + R * G))
            : (h.push(w - S * j, C - k * j),
              h.push(B, Ke),
              (f += Ri(w, C, w - S * j, C - k * j, w - q * j, C - R * j, h, !1) + 4),
              h.push(w - q * j, C - R * j),
              h.push(B, Ke))
          : (h.push(me, ye), h.push(B, Ke))
      : (h.push(w - S * j, C - k * j),
        h.push(w + S * G, C + k * G),
        i.join === "round"
          ? ke
            ? (f += Ri(w, C, w + S * G, C + k * G, w + q * G, C + R * G, h, !0) + 2)
            : (f += Ri(w, C, w - S * j, C - k * j, w - q * j, C - R * j, h, !1) + 2)
          : i.join === "miter" &&
            $a / b <= x &&
            (ke ? (h.push(B, Ke), h.push(B, Ke)) : (h.push(me, ye), h.push(me, ye)), (f += 2)),
        h.push(w - q * j, C - R * j),
        h.push(w + q * G, C + R * G),
        (f += 2));
  }
  ((y = t[(p - 2) * 2]),
    (M = t[(p - 2) * 2 + 1]),
    (w = t[(p - 1) * 2]),
    (C = t[(p - 1) * 2 + 1]),
    (S = -(M - C)),
    (k = y - w),
    (I = Math.sqrt(S * S + k * k)),
    (S /= I),
    (k /= I),
    (S *= g),
    (k *= g),
    h.push(w - S * j, C - k * j),
    h.push(w + S * G, C + k * G),
    u ||
      (i.cap === "round"
        ? (f +=
            Ri(
              w - S * (j - G) * 0.5,
              C - k * (j - G) * 0.5,
              w - S * j,
              C - k * j,
              w + S * G,
              C + k * G,
              h,
              !1,
            ) + 2)
        : i.cap === "square" && (f += $_(w, C, S, k, j, G, !1, h))));
  const N = K_ * K_;
  for (let W = v; W < f + v - 2; ++W)
    ((y = h[W * 2]),
      (M = h[W * 2 + 1]),
      (w = h[(W + 1) * 2]),
      (C = h[(W + 1) * 2 + 1]),
      (E = h[(W + 2) * 2]),
      (A = h[(W + 2) * 2 + 1]),
      !(Math.abs(y * (C - A) + w * (A - M) + E * (M - C)) < N) && n.push(W, W + 1, W + 2));
}
function Tq(t, e, a, o) {
  const s = gA;
  if (t.length === 0) return;
  const n = t[0],
    r = t[1],
    i = t[t.length - 2],
    l = t[t.length - 1],
    d = e || (Math.abs(n - i) < s && Math.abs(r - l) < s),
    c = a,
    u = t.length / 2,
    m = c.length / 2;
  for (let h = 0; h < u; h++) (c.push(t[h * 2]), c.push(t[h * 2 + 1]));
  for (let h = 0; h < u - 1; h++) o.push(m + h, m + h + 1);
  d && o.push(m + u - 1, m);
}
function vA(t, e, a, o, s, n, r) {
  const i = Qz(t, e, 2);
  if (!i) return;
  for (let d = 0; d < i.length; d += 3)
    ((n[r++] = i[d] + s), (n[r++] = i[d + 1] + s), (n[r++] = i[d + 2] + s));
  let l = s * o;
  for (let d = 0; d < t.length; d += 2) ((a[l] = t[d]), (a[l + 1] = t[d + 1]), (l += o));
}
const zq = [];
const Rq = {
  extension: { type: ExtensionType.ShapeBuilder, name: "polygon" },
  build(t, e) {
    for (let a = 0; a < t.points.length; a++) e[a] = t.points[a];
    return !0;
  },
  triangulate(t, e, a, o, s, n) {
    vA(t, zq, e, a, o, s, n);
  },
};
const qq = {
  extension: { type: ExtensionType.ShapeBuilder, name: "rectangle" },
  build(t, e) {
    const a = t,
      o = a.x,
      s = a.y,
      n = a.width,
      r = a.height;
    return n > 0 && r > 0
      ? ((e[0] = o),
        (e[1] = s),
        (e[2] = o + n),
        (e[3] = s),
        (e[4] = o + n),
        (e[5] = s + r),
        (e[6] = o),
        (e[7] = s + r),
        !0)
      : !1;
  },
  triangulate(t, e, a, o, s, n) {
    let r = 0;
    ((o *= a),
      (e[o + r] = t[0]),
      (e[o + r + 1] = t[1]),
      (r += a),
      (e[o + r] = t[2]),
      (e[o + r + 1] = t[3]),
      (r += a),
      (e[o + r] = t[6]),
      (e[o + r + 1] = t[7]),
      (r += a),
      (e[o + r] = t[4]),
      (e[o + r + 1] = t[5]),
      (r += a));
    const i = o / a;
    ((s[n++] = i), (s[n++] = i + 1), (s[n++] = i + 2), (s[n++] = i + 1), (s[n++] = i + 3), (s[n++] = i + 2));
  },
};
const Lq = {
  extension: { type: ExtensionType.ShapeBuilder, name: "triangle" },
  build(t, e) {
    return ((e[0] = t.x), (e[1] = t.y), (e[2] = t.x2), (e[3] = t.y2), (e[4] = t.x3), (e[5] = t.y3), !0);
  },
  triangulate(t, e, a, o, s, n) {
    let r = 0;
    ((o *= a),
      (e[o + r] = t[0]),
      (e[o + r + 1] = t[1]),
      (r += a),
      (e[o + r] = t[2]),
      (e[o + r + 1] = t[3]),
      (r += a),
      (e[o + r] = t[4]),
      (e[o + r + 1] = t[5]));
    const i = o / a;
    ((s[n++] = i), (s[n++] = i + 1), (s[n++] = i + 2));
  },
};
const Y_ = [
  { offset: 0, color: "white" },
  { offset: 1, color: "black" },
];
const Ty = class jv {
  constructor(...e) {
    ((this.uid = Qt("fillGradient")), (this._tick = 0), (this.type = "linear"), (this.colorStops = []));
    let a = Dq(e);
    ((a = { ...(a.type === "radial" ? jv.defaultRadialOptions : jv.defaultLinearOptions), ...p2(a) }),
      (this._textureSize = a.textureSize),
      (this._wrapMode = a.wrapMode),
      a.type === "radial"
        ? ((this.center = a.center),
          (this.outerCenter = a.outerCenter ?? this.center),
          (this.innerRadius = a.innerRadius),
          (this.outerRadius = a.outerRadius),
          (this.scale = a.scale),
          (this.rotation = a.rotation))
        : ((this.start = a.start), (this.end = a.end)),
      (this.textureSpace = a.textureSpace),
      (this.type = a.type),
      a.colorStops.forEach((s) => {
        this.addColorStop(s.offset, s.color);
      }));
  }
  addColorStop(e, a) {
    return (this.colorStops.push({ offset: e, color: Fr.shared.setValue(a).toHexa() }), this);
  }
  buildLinearGradient() {
    if (this.texture) return;
    let { x: e, y: a } = this.start,
      { x: o, y: s } = this.end,
      n = o - e,
      r = s - a;
    const i = n < 0 || r < 0;
    if (this._wrapMode === "clamp-to-edge") {
      if (n < 0) {
        const v = e;
        ((e = o), (o = v), (n *= -1));
      }
      if (r < 0) {
        const v = a;
        ((a = s), (s = v), (r *= -1));
      }
    }
    const l = this.colorStops.length ? this.colorStops : Y_,
      d = this._textureSize,
      { canvas: c, context: u } = J_(d, 1),
      m = i
        ? u.createLinearGradient(this._textureSize, 0, 0, 0)
        : u.createLinearGradient(0, 0, this._textureSize, 0);
    (X_(m, l),
      (u.fillStyle = m),
      u.fillRect(0, 0, d, 1),
      (this.texture = new PixiTexture({ source: new jd({ resource: c, addressMode: this._wrapMode }) })));
    const h = Math.sqrt(n * n + r * r),
      p = Math.atan2(r, n),
      f = new Matrix();
    (f.scale(h / d, 1),
      f.rotate(p),
      f.translate(e, a),
      this.textureSpace === "local" && f.scale(d, d),
      (this.transform = f));
  }
  buildGradient() {
    (this.texture || this._tick++,
      this.type === "linear" ? this.buildLinearGradient() : this.buildRadialGradient());
  }
  buildRadialGradient() {
    if (this.texture) return;
    const e = this.colorStops.length ? this.colorStops : Y_,
      a = this._textureSize,
      { canvas: o, context: s } = J_(a, a),
      { x: n, y: r } = this.center,
      { x: i, y: l } = this.outerCenter,
      d = this.innerRadius,
      c = this.outerRadius,
      u = i - c,
      m = l - c,
      h = a / (c * 2),
      p = (n - u) * h,
      f = (r - m) * h,
      v = s.createRadialGradient(p, f, d * h, (i - u) * h, (l - m) * h, c * h);
    (X_(v, e),
      (s.fillStyle = e[e.length - 1].color),
      s.fillRect(0, 0, a, a),
      (s.fillStyle = v),
      s.translate(p, f),
      s.rotate(this.rotation),
      s.scale(1, this.scale),
      s.translate(-p, -f),
      s.fillRect(0, 0, a, a),
      (this.texture = new PixiTexture({ source: new jd({ resource: o, addressMode: this._wrapMode }) })));
    const g = new Matrix();
    (this.textureSpace === "local" ? g.scale(2 * c, 2 * c) : g.scale(1 / h, 1 / h),
      g.translate(u, m),
      (this.transform = g));
  }
  destroy() {
    var e;
    ((e = this.texture) == null || e.destroy(!0),
      (this.texture = null),
      (this.transform = null),
      (this.colorStops = []),
      (this.start = null),
      (this.end = null),
      (this.center = null),
      (this.outerCenter = null));
  }
  get styleKey() {
    return `fill-gradient-${this.uid}-${this._tick}`;
  }
};
Ty.defaultLinearOptions = {
  start: { x: 0, y: 0 },
  end: { x: 0, y: 1 },
  colorStops: [],
  textureSpace: "local",
  type: "linear",
  textureSize: 256,
  wrapMode: "clamp-to-edge",
};
Ty.defaultRadialOptions = {
  center: { x: 0.5, y: 0.5 },
  innerRadius: 0,
  outerRadius: 0.5,
  colorStops: [],
  scale: 1,
  rotation: 0,
  textureSpace: "local",
  type: "radial",
  textureSize: 256,
  wrapMode: "clamp-to-edge",
};
let Wu = Ty;
function X_(t, e) {
  for (let a = 0; a < e.length; a++) {
    const o = e[a];
    t.addColorStop(o.offset, o.color);
  }
}
function J_(t, e) {
  const a = Vo.get().createCanvas(t, e),
    o = a.getContext("2d");
  return { canvas: a, context: o };
}
function Dq(t) {
  let e = t[0] ?? {};
  return (
    (typeof e == "number" || t[1]) &&
      (ct("8.5.2", "use options object instead"),
      (e = {
        type: "linear",
        start: { x: t[0], y: t[1] },
        end: { x: t[2], y: t[3] },
        textureSpace: t[4],
        textureSize: t[5] ?? Wu.defaultLinearOptions.textureSize,
      })),
    e
  );
}
const Fq = new Matrix();
const Bq = new Rectangle();
const jq = new Matrix();
function Iq(t, e, a, o) {
  const s = e.matrix ? t.copyFrom(e.matrix).invert() : t.identity();
  if (e.textureSpace === "local") {
    const r = a.getBounds(Bq);
    e.width && r.pad(e.width);
    const { x: i, y: l } = r,
      d = 1 / r.width,
      c = 1 / r.height,
      u = -i * d,
      m = -l * c,
      h = s.a,
      p = s.b,
      f = s.c,
      v = s.d;
    ((s.a *= d),
      (s.b *= d),
      (s.c *= c),
      (s.d *= c),
      (s.tx = u * h + m * f + s.tx),
      (s.ty = u * p + m * v + s.ty));
  } else if (e.texture.rotate) {
    const { uvs: r, orig: i } = e.texture;
    (s.scale(1 / i.width, 1 / i.height),
      s.prepend(jq.set(r.x1 - r.x0, r.y1 - r.y0, r.x3 - r.x0, r.y3 - r.y0, r.x0, r.y0)));
  } else
    (s.translate(e.texture.frame.x, e.texture.frame.y),
      s.scale(1 / e.texture.source.width, 1 / e.texture.source.height));
  const n = e.texture.source.style;
  return (
    !(e.fill instanceof Wu) && n.addressMode === "clamp-to-edge" && ((n.addressMode = "repeat"), n.update()),
    o && s.append(Fq.copyFrom(o).invert()),
    s
  );
}
const yf = {};
extensions.handleByMap(ExtensionType.ShapeBuilder, yf);
extensions.add(qq, Rq, Lq, ku, Eq, Pq);
const Hq = new Rectangle();
const Nq = new Matrix();
function Gq(t, e) {
  const { geometryData: a, batches: o } = e;
  ((o.length = 0), (a.indices.length = 0), (a.vertices.length = 0), (a.uvs.length = 0));
  for (let s = 0; s < t.instructions.length; s++) {
    const n = t.instructions[s];
    if (n.action === "texture") Oq(n.data, o, a);
    else if (n.action === "fill" || n.action === "stroke") {
      const r = n.action === "stroke",
        i = n.data.path.shapePath,
        l = n.data.style,
        d = n.data.hole;
      (r && d && Q_(d.shapePath, l, !0, o, a),
        d && (i.shapePrimitives[i.shapePrimitives.length - 1].holes = d.shapePath.shapePrimitives),
        Q_(i, l, r, o, a));
    }
  }
}
function Oq(t, e, a) {
  const o = [],
    s = yf.rectangle,
    n = Hq;
  ((n.x = t.dx), (n.y = t.dy), (n.width = t.dw), (n.height = t.dh));
  const r = t.transform;
  if (!s.build(n, o)) return;
  const { vertices: i, uvs: l, indices: d } = a,
    c = d.length,
    u = i.length / 2;
  (r && fA(o, r), s.triangulate(o, i, 2, u, d, c));
  const m = t.image,
    h = m.uvs;
  l.push(h.x0, h.y0, h.x1, h.y1, h.x3, h.y3, h.x2, h.y2);
  const p = Is.get(ky);
  ((p.indexOffset = c),
    (p.indexSize = d.length - c),
    (p.attributeOffset = u),
    (p.attributeSize = i.length / 2 - u),
    (p.baseColor = t.style),
    (p.alpha = t.alpha),
    (p.texture = m),
    (p.geometryData = a),
    e.push(p));
}
function Q_(t, e, a, o, s) {
  const { vertices: n, uvs: r, indices: i } = s;
  t.shapePrimitives.forEach(({ shape: l, transform: d, holes: c }) => {
    const u = [],
      m = yf[l.type];
    if (!m.build(l, u)) return;
    const h = i.length,
      p = n.length / 2;
    let f = "triangle-list";
    if ((d && fA(u, d), a)) {
      const x = l.closePath ?? !0,
        y = e;
      y.pixelLine ? (Tq(u, x, n, i), (f = "line-list")) : kq(u, y, !1, x, n, i);
    } else if (c) {
      const x = [],
        y = u.slice();
      (Vq(c).forEach((w) => {
        (x.push(y.length / 2), y.push(...w));
      }),
        vA(y, x, n, 2, p, i, h));
    } else m.triangulate(u, n, 2, p, i, h);
    const v = r.length / 2,
      g = e.texture;
    if (g !== PixiTexture.WHITE) {
      const x = Iq(Nq, e, l, d);
      Mq(n, 2, p, r, v, 2, n.length / 2 - p, x);
    } else Cq(r, v, 2, n.length / 2 - p);
    const b = Is.get(ky);
    ((b.indexOffset = h),
      (b.indexSize = i.length - h),
      (b.attributeOffset = p),
      (b.attributeSize = n.length / 2 - p),
      (b.baseColor = e.color),
      (b.alpha = e.alpha),
      (b.texture = g),
      (b.geometryData = s),
      (b.topology = f),
      o.push(b));
  });
}
function Vq(t) {
  const e = [];
  for (let a = 0; a < t.length; a++) {
    const o = t[a].shape,
      s = [];
    yf[o.type].build(o, s) && e.push(s);
  }
  return e;
}

export { Gq, Iq, Wu, kq, yf };
