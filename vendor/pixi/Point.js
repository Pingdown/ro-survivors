const e3 = Math.PI * 2;
const a3 = 180 / Math.PI;
const t3 = Math.PI / 180;
class Point {
  constructor(e = 0, a = 0) {
    ((this.x = 0), (this.y = 0), (this.x = e), (this.y = a));
  }
  clone() {
    return new Point(this.x, this.y);
  }
  copyFrom(e) {
    return (this.set(e.x, e.y), this);
  }
  copyTo(e) {
    return (e.set(this.x, this.y), e);
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  set(e = 0, a = e) {
    return ((this.x = e), (this.y = a), this);
  }
  toString() {
    return `[pixi.js/math:Point x=${this.x} y=${this.y}]`;
  }
  static get shared() {
    return ((ag.x = 0), (ag.y = 0), ag);
  }
}
const ag = new Point();
class Matrix {
  constructor(e = 1, a = 0, o = 0, s = 1, n = 0, r = 0) {
    ((this.array = null),
      (this.a = e),
      (this.b = a),
      (this.c = o),
      (this.d = s),
      (this.tx = n),
      (this.ty = r));
  }
  fromArray(e) {
    ((this.a = e[0]), (this.b = e[1]), (this.c = e[3]), (this.d = e[4]), (this.tx = e[2]), (this.ty = e[5]));
  }
  set(e, a, o, s, n, r) {
    return ((this.a = e), (this.b = a), (this.c = o), (this.d = s), (this.tx = n), (this.ty = r), this);
  }
  toArray(e, a) {
    this.array || (this.array = new Float32Array(9));
    const o = a || this.array;
    return (
      e
        ? ((o[0] = this.a),
          (o[1] = this.b),
          (o[2] = 0),
          (o[3] = this.c),
          (o[4] = this.d),
          (o[5] = 0),
          (o[6] = this.tx),
          (o[7] = this.ty),
          (o[8] = 1))
        : ((o[0] = this.a),
          (o[1] = this.c),
          (o[2] = this.tx),
          (o[3] = this.b),
          (o[4] = this.d),
          (o[5] = this.ty),
          (o[6] = 0),
          (o[7] = 0),
          (o[8] = 1)),
      o
    );
  }
  apply(e, a) {
    a = a || new Point();
    const o = e.x,
      s = e.y;
    return ((a.x = this.a * o + this.c * s + this.tx), (a.y = this.b * o + this.d * s + this.ty), a);
  }
  applyInverse(e, a) {
    a = a || new Point();
    const o = this.a,
      s = this.b,
      n = this.c,
      r = this.d,
      i = this.tx,
      l = this.ty,
      d = 1 / (o * r + n * -s),
      c = e.x,
      u = e.y;
    return (
      (a.x = r * d * c + -n * d * u + (l * n - i * r) * d),
      (a.y = o * d * u + -s * d * c + (-l * o + i * s) * d),
      a
    );
  }
  translate(e, a) {
    return ((this.tx += e), (this.ty += a), this);
  }
  scale(e, a) {
    return ((this.a *= e), (this.d *= a), (this.c *= e), (this.b *= a), (this.tx *= e), (this.ty *= a), this);
  }
  rotate(e) {
    const a = Math.cos(e),
      o = Math.sin(e),
      s = this.a,
      n = this.c,
      r = this.tx;
    return (
      (this.a = s * a - this.b * o),
      (this.b = s * o + this.b * a),
      (this.c = n * a - this.d * o),
      (this.d = n * o + this.d * a),
      (this.tx = r * a - this.ty * o),
      (this.ty = r * o + this.ty * a),
      this
    );
  }
  append(e) {
    const a = this.a,
      o = this.b,
      s = this.c,
      n = this.d;
    return (
      (this.a = e.a * a + e.b * s),
      (this.b = e.a * o + e.b * n),
      (this.c = e.c * a + e.d * s),
      (this.d = e.c * o + e.d * n),
      (this.tx = e.tx * a + e.ty * s + this.tx),
      (this.ty = e.tx * o + e.ty * n + this.ty),
      this
    );
  }
  appendFrom(e, a) {
    const o = e.a,
      s = e.b,
      n = e.c,
      r = e.d,
      i = e.tx,
      l = e.ty,
      d = a.a,
      c = a.b,
      u = a.c,
      m = a.d;
    return (
      (this.a = o * d + s * u),
      (this.b = o * c + s * m),
      (this.c = n * d + r * u),
      (this.d = n * c + r * m),
      (this.tx = i * d + l * u + a.tx),
      (this.ty = i * c + l * m + a.ty),
      this
    );
  }
  setTransform(e, a, o, s, n, r, i, l, d) {
    return (
      (this.a = Math.cos(i + d) * n),
      (this.b = Math.sin(i + d) * n),
      (this.c = -Math.sin(i - l) * r),
      (this.d = Math.cos(i - l) * r),
      (this.tx = e - (o * this.a + s * this.c)),
      (this.ty = a - (o * this.b + s * this.d)),
      this
    );
  }
  prepend(e) {
    const a = this.tx;
    if (e.a !== 1 || e.b !== 0 || e.c !== 0 || e.d !== 1) {
      const o = this.a,
        s = this.c;
      ((this.a = o * e.a + this.b * e.c),
        (this.b = o * e.b + this.b * e.d),
        (this.c = s * e.a + this.d * e.c),
        (this.d = s * e.b + this.d * e.d));
    }
    return ((this.tx = a * e.a + this.ty * e.c + e.tx), (this.ty = a * e.b + this.ty * e.d + e.ty), this);
  }
  decompose(e) {
    const a = this.a,
      o = this.b,
      s = this.c,
      n = this.d,
      r = e.pivot,
      i = -Math.atan2(-s, n),
      l = Math.atan2(o, a),
      d = Math.abs(i + l);
    let c = Math.sqrt(a * a + o * o);
    return (
      d < 1e-5 || Math.abs(e3 - d) < 1e-5
        ? ((e.rotation = l), (e.skew.x = e.skew.y = 0))
        : Math.abs(Math.PI - d) < 1e-5
          ? ((e.rotation = l - Math.PI), (e.skew.x = e.skew.y = 0), (c = -c))
          : ((e.rotation = 0), (e.skew.x = i), (e.skew.y = l)),
      (e.scale.x = c),
      (e.scale.y = Math.sqrt(s * s + n * n)),
      (e.position.x = this.tx + (r.x * a + r.y * s)),
      (e.position.y = this.ty + (r.x * o + r.y * n)),
      e
    );
  }
  invert() {
    const e = this.a,
      a = this.b,
      o = this.c,
      s = this.d,
      n = this.tx,
      r = e * s - a * o;
    return (
      (this.a = s / r),
      (this.b = -a / r),
      (this.c = -o / r),
      (this.d = e / r),
      (this.tx = (o * this.ty - s * n) / r),
      (this.ty = -(e * this.ty - a * n) / r),
      this
    );
  }
  isIdentity() {
    return this.a === 1 && this.b === 0 && this.c === 0 && this.d === 1 && this.tx === 0 && this.ty === 0;
  }
  identity() {
    return ((this.a = 1), (this.b = 0), (this.c = 0), (this.d = 1), (this.tx = 0), (this.ty = 0), this);
  }
  clone() {
    const e = new Matrix();
    return (
      (e.a = this.a),
      (e.b = this.b),
      (e.c = this.c),
      (e.d = this.d),
      (e.tx = this.tx),
      (e.ty = this.ty),
      e
    );
  }
  copyTo(e) {
    return (
      (e.a = this.a),
      (e.b = this.b),
      (e.c = this.c),
      (e.d = this.d),
      (e.tx = this.tx),
      (e.ty = this.ty),
      e
    );
  }
  copyFrom(e) {
    return (
      (this.a = e.a),
      (this.b = e.b),
      (this.c = e.c),
      (this.d = e.d),
      (this.tx = e.tx),
      (this.ty = e.ty),
      this
    );
  }
  equals(e) {
    return (
      e.a === this.a &&
      e.b === this.b &&
      e.c === this.c &&
      e.d === this.d &&
      e.tx === this.tx &&
      e.ty === this.ty
    );
  }
  toString() {
    return `[pixi.js:Matrix a=${this.a} b=${this.b} c=${this.c} d=${this.d} tx=${this.tx} ty=${this.ty}]`;
  }
  static get IDENTITY() {
    return s3.identity();
  }
  static get shared() {
    return o3.identity();
  }
}
const o3 = new Matrix();
const s3 = new Matrix();
const Ui = [1, 1, 0, -1, -1, -1, 0, 1, 1, 1, 0, -1, -1, -1, 0, 1];
const Wi = [0, 1, 1, 1, 0, -1, -1, -1, 0, 1, 1, 1, 0, -1, -1, -1];
const Ki = [0, -1, -1, -1, 0, 1, 1, 1, 0, 1, 1, 1, 0, -1, -1, -1];
const $i = [1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, 1, 1, 1, 0, -1];
const xv = [];
const m2 = [];
const _m = Math.sign;
function n3() {
  for (let t = 0; t < 16; t++) {
    const e = [];
    xv.push(e);
    for (let a = 0; a < 16; a++) {
      const o = _m(Ui[t] * Ui[a] + Ki[t] * Wi[a]),
        s = _m(Wi[t] * Ui[a] + $i[t] * Wi[a]),
        n = _m(Ui[t] * Ki[a] + Ki[t] * $i[a]),
        r = _m(Wi[t] * Ki[a] + $i[t] * $i[a]);
      for (let i = 0; i < 16; i++)
        if (Ui[i] === o && Wi[i] === s && Ki[i] === n && $i[i] === r) {
          e.push(i);
          break;
        }
    }
  }
  for (let t = 0; t < 16; t++) {
    const e = new Matrix();
    (e.set(Ui[t], Wi[t], Ki[t], $i[t], 0, 0), m2.push(e));
  }
}
n3();
const St = {
  E: 0,
  SE: 1,
  S: 2,
  SW: 3,
  W: 4,
  NW: 5,
  N: 6,
  NE: 7,
  MIRROR_VERTICAL: 8,
  MAIN_DIAGONAL: 10,
  MIRROR_HORIZONTAL: 12,
  REVERSE_DIAGONAL: 14,
  uX: (t) => Ui[t],
  uY: (t) => Wi[t],
  vX: (t) => Ki[t],
  vY: (t) => $i[t],
  inv: (t) => (t & 8 ? t & 15 : -t & 7),
  add: (t, e) => xv[t][e],
  sub: (t, e) => xv[t][St.inv(e)],
  rotate180: (t) => t ^ 4,
  isVertical: (t) => (t & 3) === 2,
  byDirection: (t, e) =>
    Math.abs(t) * 2 <= Math.abs(e)
      ? e >= 0
        ? St.S
        : St.N
      : Math.abs(e) * 2 <= Math.abs(t)
        ? t > 0
          ? St.E
          : St.W
        : e > 0
          ? t > 0
            ? St.SE
            : St.SW
          : t > 0
            ? St.NE
            : St.NW,
  matrixAppendRotationInv: (t, e, a = 0, o = 0, s = 0, n = 0) => {
    const r = m2[St.inv(e)],
      i = r.a,
      l = r.b,
      d = r.c,
      c = r.d,
      u = a - Math.min(0, i * s, d * n, i * s + d * n),
      m = o - Math.min(0, l * s, c * n, l * s + c * n),
      h = t.a,
      p = t.b,
      f = t.c,
      v = t.d;
    ((t.a = i * h + l * f),
      (t.b = i * p + l * v),
      (t.c = d * h + c * f),
      (t.d = d * p + c * v),
      (t.tx = u * h + m * f + t.tx),
      (t.ty = u * p + m * v + t.ty));
  },
  transformRectCoords: (t, e, a, o) => {
    const { x: s, y: n, width: r, height: i } = t,
      { x: l, y: d, width: c, height: u } = e;
    return a === St.E
      ? (o.set(s + l, n + d, r, i), o)
      : a === St.S
        ? o.set(c - n - i + l, s + d, i, r)
        : a === St.W
          ? o.set(c - s - r + l, u - n - i + d, r, i)
          : a === St.N
            ? o.set(n + l, u - s - r + d, i, r)
            : o.set(s + l, n + d, r, i);
  },
};
const xm = [new Point(), new Point(), new Point(), new Point()];
class Rectangle {
  constructor(e = 0, a = 0, o = 0, s = 0) {
    ((this.type = "rectangle"),
      (this.x = Number(e)),
      (this.y = Number(a)),
      (this.width = Number(o)),
      (this.height = Number(s)));
  }
  get left() {
    return this.x;
  }
  get right() {
    return this.x + this.width;
  }
  get top() {
    return this.y;
  }
  get bottom() {
    return this.y + this.height;
  }
  isEmpty() {
    return this.left === this.right || this.top === this.bottom;
  }
  static get EMPTY() {
    return new Rectangle(0, 0, 0, 0);
  }
  clone() {
    return new Rectangle(this.x, this.y, this.width, this.height);
  }
  copyFromBounds(e) {
    return (
      (this.x = e.minX),
      (this.y = e.minY),
      (this.width = e.maxX - e.minX),
      (this.height = e.maxY - e.minY),
      this
    );
  }
  copyFrom(e) {
    return ((this.x = e.x), (this.y = e.y), (this.width = e.width), (this.height = e.height), this);
  }
  copyTo(e) {
    return (e.copyFrom(this), e);
  }
  contains(e, a) {
    return this.width <= 0 || this.height <= 0
      ? !1
      : e >= this.x && e < this.x + this.width && a >= this.y && a < this.y + this.height;
  }
  strokeContains(e, a, o, s = 0.5) {
    const { width: n, height: r } = this;
    if (n <= 0 || r <= 0) return !1;
    const i = this.x,
      l = this.y,
      d = o * (1 - s),
      c = o - d,
      u = i - d,
      m = i + n + d,
      h = l - d,
      p = l + r + d,
      f = i + c,
      v = i + n - c,
      g = l + c,
      b = l + r - c;
    return e >= u && e <= m && a >= h && a <= p && !(e > f && e < v && a > g && a < b);
  }
  intersects(e, a) {
    if (!a) {
      const E = this.x < e.x ? e.x : this.x;
      if ((this.right > e.right ? e.right : this.right) <= E) return !1;
      const S = this.y < e.y ? e.y : this.y;
      return (this.bottom > e.bottom ? e.bottom : this.bottom) > S;
    }
    const o = this.left,
      s = this.right,
      n = this.top,
      r = this.bottom;
    if (s <= o || r <= n) return !1;
    const i = xm[0].set(e.left, e.top),
      l = xm[1].set(e.left, e.bottom),
      d = xm[2].set(e.right, e.top),
      c = xm[3].set(e.right, e.bottom);
    if (d.x <= i.x || l.y <= i.y) return !1;
    const u = Math.sign(a.a * a.d - a.b * a.c);
    if (
      u === 0 ||
      (a.apply(i, i),
      a.apply(l, l),
      a.apply(d, d),
      a.apply(c, c),
      Math.max(i.x, l.x, d.x, c.x) <= o ||
        Math.min(i.x, l.x, d.x, c.x) >= s ||
        Math.max(i.y, l.y, d.y, c.y) <= n ||
        Math.min(i.y, l.y, d.y, c.y) >= r)
    )
      return !1;
    const m = u * (l.y - i.y),
      h = u * (i.x - l.x),
      p = m * o + h * n,
      f = m * s + h * n,
      v = m * o + h * r,
      g = m * s + h * r;
    if (Math.max(p, f, v, g) <= m * i.x + h * i.y || Math.min(p, f, v, g) >= m * c.x + h * c.y) return !1;
    const b = u * (i.y - d.y),
      x = u * (d.x - i.x),
      y = b * o + x * n,
      M = b * s + x * n,
      w = b * o + x * r,
      C = b * s + x * r;
    return !(Math.max(y, M, w, C) <= b * i.x + x * i.y || Math.min(y, M, w, C) >= b * c.x + x * c.y);
  }
  pad(e = 0, a = e) {
    return ((this.x -= e), (this.y -= a), (this.width += e * 2), (this.height += a * 2), this);
  }
  fit(e) {
    const a = Math.max(this.x, e.x),
      o = Math.min(this.x + this.width, e.x + e.width),
      s = Math.max(this.y, e.y),
      n = Math.min(this.y + this.height, e.y + e.height);
    return (
      (this.x = a),
      (this.width = Math.max(o - a, 0)),
      (this.y = s),
      (this.height = Math.max(n - s, 0)),
      this
    );
  }
  ceil(e = 1, a = 0.001) {
    const o = Math.ceil((this.x + this.width - a) * e) / e,
      s = Math.ceil((this.y + this.height - a) * e) / e;
    return (
      (this.x = Math.floor((this.x + a) * e) / e),
      (this.y = Math.floor((this.y + a) * e) / e),
      (this.width = o - this.x),
      (this.height = s - this.y),
      this
    );
  }
  scale(e, a = e) {
    return ((this.x *= e), (this.y *= a), (this.width *= e), (this.height *= a), this);
  }
  enlarge(e) {
    const a = Math.min(this.x, e.x),
      o = Math.max(this.x + this.width, e.x + e.width),
      s = Math.min(this.y, e.y),
      n = Math.max(this.y + this.height, e.y + e.height);
    return ((this.x = a), (this.width = o - a), (this.y = s), (this.height = n - s), this);
  }
  getBounds(e) {
    return (e || (e = new Rectangle()), e.copyFrom(this), e);
  }
  containsRect(e) {
    if (this.width <= 0 || this.height <= 0) return !1;
    const a = e.x,
      o = e.y,
      s = e.x + e.width,
      n = e.y + e.height;
    return (
      a >= this.x &&
      a < this.x + this.width &&
      o >= this.y &&
      o < this.y + this.height &&
      s >= this.x &&
      s <= this.x + this.width &&
      n >= this.y &&
      n <= this.y + this.height
    );
  }
  set(e, a, o, s) {
    return ((this.x = e), (this.y = a), (this.width = o), (this.height = s), this);
  }
  toString() {
    return `[pixi.js/math:Rectangle x=${this.x} y=${this.y} width=${this.width} height=${this.height}]`;
  }
}

export { Matrix, Point, Rectangle, St, a3 as a3_2, t3 as t3_2 };
