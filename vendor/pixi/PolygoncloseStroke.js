import { Rectangle } from "./Point.js";
import { PixiTexture, ct } from "./EMPTY.js";
import { hp_2 as hp } from "./State.js";

function rA(t) {
  const e = t.length;
  if (e < 6) return 1;
  let a = 0;
  for (let o = 0, s = t[e - 2], n = t[e - 1]; o < e; o += 2) {
    const r = t[o],
      i = t[o + 1];
    ((a += (r - s) * (i + n)), (s = r), (n = i));
  }
  return a < 0 ? -1 : 1;
}
function zR(t, e, a, o, s, n) {
  const r = t - a,
    i = e - o,
    l = s - a,
    d = n - o,
    c = r * l + i * d,
    u = l * l + d * d;
  let m = -1;
  u !== 0 && (m = c / u);
  let h, p;
  m < 0 ? ((h = a), (p = o)) : m > 1 ? ((h = s), (p = n)) : ((h = a + m * l), (p = o + m * d));
  const f = t - h,
    v = e - p;
  return f * f + v * v;
}
let RR;
let qR;
class du_2 {
  constructor(...e) {
    this.type = "polygon";
    let a = Array.isArray(e[0]) ? e[0] : e;
    if (typeof a[0] != "number") {
      const o = [];
      for (let s = 0, n = a.length; s < n; s++) o.push(a[s].x, a[s].y);
      a = o;
    }
    ((this.points = a), (this.closePath = !0));
  }
  isClockwise() {
    let e = 0;
    const a = this.points,
      o = a.length;
    for (let s = 0; s < o; s += 2) {
      const n = a[s],
        r = a[s + 1],
        i = a[(s + 2) % o],
        l = a[(s + 3) % o];
      e += (i - n) * (l + r);
    }
    return e < 0;
  }
  containsPolygon(e) {
    const a = this.getBounds(RR),
      o = e.getBounds(qR);
    if (!a.containsRect(o)) return !1;
    const s = e.points;
    for (let n = 0; n < s.length; n += 2) {
      const r = s[n],
        i = s[n + 1];
      if (!this.contains(r, i)) return !1;
    }
    return !0;
  }
  clone() {
    const e = this.points.slice(),
      a = new du_2(e);
    return ((a.closePath = this.closePath), a);
  }
  contains(e, a) {
    let o = !1;
    const s = this.points.length / 2;
    for (let n = 0, r = s - 1; n < s; r = n++) {
      const i = this.points[n * 2],
        l = this.points[n * 2 + 1],
        d = this.points[r * 2],
        c = this.points[r * 2 + 1];
      l > a != c > a && e < (d - i) * ((a - l) / (c - l)) + i && (o = !o);
    }
    return o;
  }
  strokeContains(e, a, o, s = 0.5) {
    const { points: n } = this,
      r = s === 0.5 ? s : (s - 0.5) * rA(n) + 0.5,
      i = o * r,
      l = o - i,
      d = i * i,
      c = l * l,
      u = n.length - (this.closePath ? 0 : 2);
    for (let m = 0; m < u; m += 2) {
      const h = n[m],
        p = n[m + 1],
        f = n[(m + 2) % n.length],
        v = n[(m + 3) % n.length],
        g = zR(e, a, h, p, f, v),
        b = Math.sign((f - h) * (a - p) - (v - p) * (e - h));
      if (g <= (b < 0 ? d : c)) return !0;
    }
    return !1;
  }
  getBounds(e) {
    e || (e = new Rectangle());
    const a = this.points;
    let o = 1 / 0,
      s = -1 / 0,
      n = 1 / 0,
      r = -1 / 0;
    for (let i = 0, l = a.length; i < l; i += 2) {
      const d = a[i],
        c = a[i + 1];
      ((o = d < o ? d : o), (s = d > s ? d : s), (n = c < n ? c : n), (r = c > r ? c : r));
    }
    return ((e.x = o), (e.width = s - o), (e.y = n), (e.height = r - n), e);
  }
  copyFrom(e) {
    return ((this.points = e.points.slice()), (this.closePath = e.closePath), this);
  }
  copyTo(e) {
    return (e.copyFrom(this), e);
  }
  toString() {
    return `[pixi.js/math:PolygoncloseStroke=${this.closePath}points=${this.points.reduce((e, a) => `${e}, ${a}`, "")}]`;
  }
  get lastX() {
    return this.points[this.points.length - 2];
  }
  get lastY() {
    return this.points[this.points.length - 1];
  }
  get x() {
    return (
      ct("8.11.0", "Polygon.lastX is deprecated, please use Polygon.lastX instead."),
      this.points[this.points.length - 2]
    );
  }
  get y() {
    return (
      ct("8.11.0", "Polygon.y is deprecated, please use Polygon.lastY instead."),
      this.points[this.points.length - 1]
    );
  }
  get startX() {
    return this.points[0];
  }
  get startY() {
    return this.points[1];
  }
}
const Tm = (t, e, a, o, s, n, r) => {
  const i = t - a,
    l = e - o,
    d = Math.sqrt(i * i + l * l);
  return d >= s - n && d <= s + r;
};
class RoundedRectangle {
  constructor(e = 0, a = 0, o = 0, s = 0, n = 20) {
    ((this.type = "roundedRectangle"),
      (this.x = e),
      (this.y = a),
      (this.width = o),
      (this.height = s),
      (this.radius = n));
  }
  getBounds(e) {
    return (
      e || (e = new Rectangle()),
      (e.x = this.x),
      (e.y = this.y),
      (e.width = this.width),
      (e.height = this.height),
      e
    );
  }
  clone() {
    return new RoundedRectangle(this.x, this.y, this.width, this.height, this.radius);
  }
  copyFrom(e) {
    return (
      (this.x = e.x),
      (this.y = e.y),
      (this.width = e.width),
      (this.height = e.height),
      (this.radius = e.radius),
      this
    );
  }
  copyTo(e) {
    return (e.copyFrom(this), e);
  }
  contains(e, a) {
    if (this.width <= 0 || this.height <= 0) return !1;
    if (e >= this.x && e <= this.x + this.width && a >= this.y && a <= this.y + this.height) {
      const o = Math.max(0, Math.min(this.radius, Math.min(this.width, this.height) / 2));
      if (
        (a >= this.y + o && a <= this.y + this.height - o) ||
        (e >= this.x + o && e <= this.x + this.width - o)
      )
        return !0;
      let s = e - (this.x + o),
        n = a - (this.y + o);
      const r = o * o;
      if (
        s * s + n * n <= r ||
        ((s = e - (this.x + this.width - o)), s * s + n * n <= r) ||
        ((n = a - (this.y + this.height - o)), s * s + n * n <= r) ||
        ((s = e - (this.x + o)), s * s + n * n <= r)
      )
        return !0;
    }
    return !1;
  }
  strokeContains(e, a, o, s = 0.5) {
    const { x: n, y: r, width: i, height: l, radius: d } = this,
      c = o * (1 - s),
      u = o - c,
      m = n + d,
      h = r + d,
      p = i - d * 2,
      f = l - d * 2,
      v = n + i,
      g = r + l;
    return (((e >= n - c && e <= n + u) || (e >= v - u && e <= v + c)) && a >= h && a <= h + f) ||
      (((a >= r - c && a <= r + u) || (a >= g - u && a <= g + c)) && e >= m && e <= m + p)
      ? !0
      : (e < m && a < h && Tm(e, a, m, h, d, u, c)) ||
          (e > v - d && a < h && Tm(e, a, v - d, h, d, u, c)) ||
          (e > v - d && a > g - d && Tm(e, a, v - d, g - d, d, u, c)) ||
          (e < m && a > g - d && Tm(e, a, m, g - d, d, u, c));
  }
  toString() {
    return `[pixi.js/math:RoundedRectangle x=${this.x} y=${this.y}width=${this.width} height=${this.height} radius=${this.radius}]`;
  }
}
const iA = {};
function LR(t, e, a) {
  let o = 2166136261;
  for (let s = 0; s < e; s++) ((o ^= t[s].uid), (o = Math.imul(o, 16777619)), (o >>>= 0));
  return iA[o] || DR(t, e, o, a);
}
function DR(t, e, a, o) {
  const s = {};
  let n = 0;
  for (let i = 0; i < o; i++) {
    const l = i < e ? t[i] : PixiTexture.EMPTY.source;
    ((s[n++] = l.source), (s[n++] = l.style));
  }
  const r = new hp(s);
  return ((iA[a] = r), r);
}

export { LR, RoundedRectangle, du_2, rA as rA_2 };
