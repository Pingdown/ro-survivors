import { Matrix, Rectangle } from "./Point.js";

const i_ = new Matrix();
class Bounds {
  constructor(e = 1 / 0, a = 1 / 0, o = -1 / 0, s = -1 / 0) {
    ((this.minX = 1 / 0),
      (this.minY = 1 / 0),
      (this.maxX = -1 / 0),
      (this.maxY = -1 / 0),
      (this.matrix = i_),
      (this.minX = e),
      (this.minY = a),
      (this.maxX = o),
      (this.maxY = s));
  }
  isEmpty() {
    return this.minX > this.maxX || this.minY > this.maxY;
  }
  get rectangle() {
    this._rectangle || (this._rectangle = new Rectangle());
    const e = this._rectangle;
    return (
      this.minX > this.maxX || this.minY > this.maxY
        ? ((e.x = 0), (e.y = 0), (e.width = 0), (e.height = 0))
        : e.copyFromBounds(this),
      e
    );
  }
  clear() {
    return (
      (this.minX = 1 / 0),
      (this.minY = 1 / 0),
      (this.maxX = -1 / 0),
      (this.maxY = -1 / 0),
      (this.matrix = i_),
      this
    );
  }
  set(e, a, o, s) {
    ((this.minX = e), (this.minY = a), (this.maxX = o), (this.maxY = s));
  }
  addFrame(e, a, o, s, n) {
    n || (n = this.matrix);
    const r = n.a,
      i = n.b,
      l = n.c,
      d = n.d,
      c = n.tx,
      u = n.ty;
    let m = this.minX,
      h = this.minY,
      p = this.maxX,
      f = this.maxY,
      v = r * e + l * a + c,
      g = i * e + d * a + u;
    (v < m && (m = v),
      g < h && (h = g),
      v > p && (p = v),
      g > f && (f = g),
      (v = r * o + l * a + c),
      (g = i * o + d * a + u),
      v < m && (m = v),
      g < h && (h = g),
      v > p && (p = v),
      g > f && (f = g),
      (v = r * e + l * s + c),
      (g = i * e + d * s + u),
      v < m && (m = v),
      g < h && (h = g),
      v > p && (p = v),
      g > f && (f = g),
      (v = r * o + l * s + c),
      (g = i * o + d * s + u),
      v < m && (m = v),
      g < h && (h = g),
      v > p && (p = v),
      g > f && (f = g),
      (this.minX = m),
      (this.minY = h),
      (this.maxX = p),
      (this.maxY = f));
  }
  addRect(e, a) {
    this.addFrame(e.x, e.y, e.x + e.width, e.y + e.height, a);
  }
  addBounds(e, a) {
    this.addFrame(e.minX, e.minY, e.maxX, e.maxY, a);
  }
  addBoundsMask(e) {
    ((this.minX = this.minX > e.minX ? this.minX : e.minX),
      (this.minY = this.minY > e.minY ? this.minY : e.minY),
      (this.maxX = this.maxX < e.maxX ? this.maxX : e.maxX),
      (this.maxY = this.maxY < e.maxY ? this.maxY : e.maxY));
  }
  applyMatrix(e) {
    const a = this.minX,
      o = this.minY,
      s = this.maxX,
      n = this.maxY,
      { a: r, b: i, c: l, d, tx: c, ty: u } = e;
    let m = r * a + l * o + c,
      h = i * a + d * o + u;
    ((this.minX = m),
      (this.minY = h),
      (this.maxX = m),
      (this.maxY = h),
      (m = r * s + l * o + c),
      (h = i * s + d * o + u),
      (this.minX = m < this.minX ? m : this.minX),
      (this.minY = h < this.minY ? h : this.minY),
      (this.maxX = m > this.maxX ? m : this.maxX),
      (this.maxY = h > this.maxY ? h : this.maxY),
      (m = r * a + l * n + c),
      (h = i * a + d * n + u),
      (this.minX = m < this.minX ? m : this.minX),
      (this.minY = h < this.minY ? h : this.minY),
      (this.maxX = m > this.maxX ? m : this.maxX),
      (this.maxY = h > this.maxY ? h : this.maxY),
      (m = r * s + l * n + c),
      (h = i * s + d * n + u),
      (this.minX = m < this.minX ? m : this.minX),
      (this.minY = h < this.minY ? h : this.minY),
      (this.maxX = m > this.maxX ? m : this.maxX),
      (this.maxY = h > this.maxY ? h : this.maxY));
  }
  fit(e) {
    return (
      this.minX < e.left && (this.minX = e.left),
      this.maxX > e.right && (this.maxX = e.right),
      this.minY < e.top && (this.minY = e.top),
      this.maxY > e.bottom && (this.maxY = e.bottom),
      this
    );
  }
  fitBounds(e, a, o, s) {
    return (
      this.minX < e && (this.minX = e),
      this.maxX > a && (this.maxX = a),
      this.minY < o && (this.minY = o),
      this.maxY > s && (this.maxY = s),
      this
    );
  }
  pad(e, a = e) {
    return ((this.minX -= e), (this.maxX += e), (this.minY -= a), (this.maxY += a), this);
  }
  ceil() {
    return (
      (this.minX = Math.floor(this.minX)),
      (this.minY = Math.floor(this.minY)),
      (this.maxX = Math.ceil(this.maxX)),
      (this.maxY = Math.ceil(this.maxY)),
      this
    );
  }
  clone() {
    return new Bounds(this.minX, this.minY, this.maxX, this.maxY);
  }
  scale(e, a = e) {
    return ((this.minX *= e), (this.minY *= a), (this.maxX *= e), (this.maxY *= a), this);
  }
  get x() {
    return this.minX;
  }
  set x(e) {
    const a = this.maxX - this.minX;
    ((this.minX = e), (this.maxX = e + a));
  }
  get y() {
    return this.minY;
  }
  set y(e) {
    const a = this.maxY - this.minY;
    ((this.minY = e), (this.maxY = e + a));
  }
  get width() {
    return this.maxX - this.minX;
  }
  set width(e) {
    this.maxX = this.minX + e;
  }
  get height() {
    return this.maxY - this.minY;
  }
  set height(e) {
    this.maxY = this.minY + e;
  }
  get left() {
    return this.minX;
  }
  get right() {
    return this.maxX;
  }
  get top() {
    return this.minY;
  }
  get bottom() {
    return this.maxY;
  }
  get isPositive() {
    return this.maxX - this.minX > 0 && this.maxY - this.minY > 0;
  }
  get isValid() {
    return this.minX + this.minY !== 1 / 0;
  }
  addVertexData(e, a, o, s) {
    let n = this.minX,
      r = this.minY,
      i = this.maxX,
      l = this.maxY;
    s || (s = this.matrix);
    const d = s.a,
      c = s.b,
      u = s.c,
      m = s.d,
      h = s.tx,
      p = s.ty;
    for (let f = a; f < o; f += 2) {
      const v = e[f],
        g = e[f + 1],
        b = d * v + u * g + h,
        x = c * v + m * g + p;
      ((n = b < n ? b : n), (r = x < r ? x : r), (i = b > i ? b : i), (l = x > l ? x : l));
    }
    ((this.minX = n), (this.minY = r), (this.maxX = i), (this.maxY = l));
  }
  containsPoint(e, a) {
    return this.minX <= e && this.minY <= a && this.maxX >= e && this.maxY >= a;
  }
  toString() {
    return `[pixi.js:Bounds minX=${this.minX} minY=${this.minY} maxX=${this.maxX} maxY=${this.maxY} width=${this.width} height=${this.height}]`;
  }
  copyFrom(e) {
    return ((this.minX = e.minX), (this.minY = e.minY), (this.maxX = e.maxX), (this.maxY = e.maxY), this);
  }
}

export { Bounds };
