import { Rectangle } from "./Point.js";
import { Bounds } from "./Bounds.js";
import { Circle, Ellipse } from "./Circle.js";
import { RoundedRectangle, du_2 } from "./PolygoncloseStroke.js";
import { GraphicsContextSystem } from "./graphicsContext.js";

let Ry = GraphicsContextSystem;
const Kq = 8;
const zm = 11920929e-14;
const $q = 1;
function bA(t, e, a, o, s, n, r, i, l, d) {
  const u = Math.min(0.99, Math.max(0, d ?? Ry.defaultOptions.bezierSmoothness));
  let m = ($q - u) / 1;
  return ((m *= m), Yq(e, a, o, s, n, r, i, l, t, m), t);
}
function Yq(t, e, a, o, s, n, r, i, l, d) {
  (Hv(t, e, a, o, s, n, r, i, l, d, 0), l.push(r, i));
}
function Hv(t, e, a, o, s, n, r, i, l, d, c) {
  if (c > Kq) return;
  const u = (t + a) / 2,
    m = (e + o) / 2,
    h = (a + s) / 2,
    p = (o + n) / 2,
    f = (s + r) / 2,
    v = (n + i) / 2,
    g = (u + h) / 2,
    b = (m + p) / 2,
    x = (h + f) / 2,
    y = (p + v) / 2,
    M = (g + x) / 2,
    w = (b + y) / 2;
  if (c > 0) {
    let C = r - t,
      E = i - e;
    const A = Math.abs((a - r) * E - (o - i) * C),
      S = Math.abs((s - r) * E - (n - i) * C);
    if (A > zm && S > zm) {
      if ((A + S) * (A + S) <= d * (C * C + E * E)) {
        l.push(M, w);
        return;
      }
    } else if (A > zm) {
      if (A * A <= d * (C * C + E * E)) {
        l.push(M, w);
        return;
      }
    } else if (S > zm) {
      if (S * S <= d * (C * C + E * E)) {
        l.push(M, w);
        return;
      }
    } else if (((C = M - (t + r) / 2), (E = w - (e + i) / 2), C * C + E * E <= d)) {
      l.push(M, w);
      return;
    }
  }
  (Hv(t, e, u, m, g, b, M, w, l, d, c + 1), Hv(M, w, x, y, f, v, r, i, l, d, c + 1));
}
const Xq = 8;
const Jq = 11920929e-14;
const Qq = 1;
function Zq(t, e, a, o, s, n, r, i) {
  const d = Math.min(0.99, Math.max(0, i ?? Ry.defaultOptions.bezierSmoothness));
  let c = (Qq - d) / 1;
  return ((c *= c), eL(e, a, o, s, n, r, t, c), t);
}
function eL(t, e, a, o, s, n, r, i) {
  (Nv(r, t, e, a, o, s, n, i, 0), r.push(s, n));
}
function Nv(t, e, a, o, s, n, r, i, l) {
  if (l > Xq) return;
  const d = (e + o) / 2,
    c = (a + s) / 2,
    u = (o + n) / 2,
    m = (s + r) / 2,
    h = (d + u) / 2,
    p = (c + m) / 2;
  let f = n - e,
    v = r - a;
  const g = Math.abs((o - n) * v - (s - r) * f);
  if (g > Jq) {
    if (g * g <= i * (f * f + v * v)) {
      t.push(h, p);
      return;
    }
  } else if (((f = h - (e + n) / 2), (v = p - (a + r) / 2), f * f + v * v <= i)) {
    t.push(h, p);
    return;
  }
  (Nv(t, e, a, d, c, h, p, i, l + 1), Nv(t, h, p, u, m, n, r, i, l + 1));
}
function yA(t, e, a, o, s, n, r, i) {
  let l = Math.abs(s - n);
  (((!r && s > n) || (r && n > s)) && (l = 2 * Math.PI - l),
    i || (i = Math.max(6, Math.floor(6 * Math.pow(o, 1 / 3) * (l / Math.PI)))),
    (i = Math.max(i, 3)));
  let d = l / i,
    c = s;
  d *= r ? -1 : 1;
  for (let u = 0; u < i + 1; u++) {
    const m = Math.cos(c),
      h = Math.sin(c),
      p = e + m * o,
      f = a + h * o;
    (t.push(p, f), (c += d));
  }
}
function aL(t, e, a, o, s, n) {
  const r = t[t.length - 2],
    l = t[t.length - 1] - a,
    d = r - e,
    c = s - a,
    u = o - e,
    m = Math.abs(l * u - d * c);
  if (m < 1e-8 || n === 0) {
    (t[t.length - 2] !== e || t[t.length - 1] !== a) && t.push(e, a);
    return;
  }
  const h = l * l + d * d,
    p = c * c + u * u,
    f = l * c + d * u,
    v = (n * Math.sqrt(h)) / m,
    g = (n * Math.sqrt(p)) / m,
    b = (v * f) / h,
    x = (g * f) / p,
    y = v * u + g * d,
    M = v * c + g * l,
    w = d * (g + b),
    C = l * (g + b),
    E = u * (v + x),
    A = c * (v + x),
    S = Math.atan2(C - M, w - y),
    k = Math.atan2(A - M, E - y);
  yA(t, y + e, M + a, n, S, k, d * c > u * l);
}
const uu = Math.PI * 2;
const Eg = { centerX: 0, centerY: 0, ang1: 0, ang2: 0 };
const Pg = ({ x: t, y: e }, a, o, s, n, r, i, l) => {
  ((t *= a), (e *= o));
  const d = s * t - n * e,
    c = n * t + s * e;
  return ((l.x = d + r), (l.y = c + i), l);
};
function tL(t, e) {
  const a = e === -1.5707963267948966 ? -0.551915024494 : 1.3333333333333333 * Math.tan(e / 4),
    o = e === 1.5707963267948966 ? 0.551915024494 : a,
    s = Math.cos(t),
    n = Math.sin(t),
    r = Math.cos(t + e),
    i = Math.sin(t + e);
  return [
    { x: s - n * o, y: n + s * o },
    { x: r + i * o, y: i - r * o },
    { x: r, y: i },
  ];
}
const Z_ = (t, e, a, o) => {
  const s = t * o - e * a < 0 ? -1 : 1;
  let n = t * a + e * o;
  return (n > 1 && (n = 1), n < -1 && (n = -1), s * Math.acos(n));
};
const oL = (t, e, a, o, s, n, r, i, l, d, c, u, m) => {
  const h = Math.pow(s, 2),
    p = Math.pow(n, 2),
    f = Math.pow(c, 2),
    v = Math.pow(u, 2);
  let g = h * p - h * v - p * f;
  (g < 0 && (g = 0), (g /= h * v + p * f), (g = Math.sqrt(g) * (r === i ? -1 : 1)));
  const b = ((g * s) / n) * u,
    x = ((g * -n) / s) * c,
    y = d * b - l * x + (t + a) / 2,
    M = l * b + d * x + (e + o) / 2,
    w = (c - b) / s,
    C = (u - x) / n,
    E = (-c - b) / s,
    A = (-u - x) / n,
    S = Z_(1, 0, w, C);
  let k = Z_(w, C, E, A);
  (i === 0 && k > 0 && (k -= uu),
    i === 1 && k < 0 && (k += uu),
    (m.centerX = y),
    (m.centerY = M),
    (m.ang1 = S),
    (m.ang2 = k));
};
function sL(t, e, a, o, s, n, r, i = 0, l = 0, d = 0) {
  if (n === 0 || r === 0) return;
  const c = Math.sin((i * uu) / 360),
    u = Math.cos((i * uu) / 360),
    m = (u * (e - o)) / 2 + (c * (a - s)) / 2,
    h = (-c * (e - o)) / 2 + (u * (a - s)) / 2;
  if (m === 0 && h === 0) return;
  ((n = Math.abs(n)), (r = Math.abs(r)));
  const p = Math.pow(m, 2) / Math.pow(n, 2) + Math.pow(h, 2) / Math.pow(r, 2);
  (p > 1 && ((n *= Math.sqrt(p)), (r *= Math.sqrt(p))), oL(e, a, o, s, n, r, l, d, c, u, m, h, Eg));
  let { ang1: f, ang2: v } = Eg;
  const { centerX: g, centerY: b } = Eg;
  let x = Math.abs(v) / (uu / 4);
  Math.abs(1 - x) < 1e-7 && (x = 1);
  const y = Math.max(Math.ceil(x), 1);
  v /= y;
  let M = t[t.length - 2],
    w = t[t.length - 1];
  const C = { x: 0, y: 0 };
  for (let E = 0; E < y; E++) {
    const A = tL(f, v),
      { x: S, y: k } = Pg(A[0], n, r, u, c, g, b, C),
      { x: q, y: R } = Pg(A[1], n, r, u, c, g, b, C),
      { x: I, y: H } = Pg(A[2], n, r, u, c, g, b, C);
    (bA(t, M, w, S, k, q, R, I, H), (M = I), (w = H), (f += v));
  }
}
function nL(t, e, a) {
  const o = (r, i) => {
      const l = i.x - r.x,
        d = i.y - r.y,
        c = Math.sqrt(l * l + d * d),
        u = l / c,
        m = d / c;
      return { len: c, nx: u, ny: m };
    },
    s = (r, i) => {
      r === 0 ? t.moveTo(i.x, i.y) : t.lineTo(i.x, i.y);
    };
  let n = e[e.length - 1];
  for (let r = 0; r < e.length; r++) {
    const i = e[r % e.length],
      l = i.radius ?? a;
    if (l <= 0) {
      (s(r, i), (n = i));
      continue;
    }
    const d = e[(r + 1) % e.length],
      c = o(i, n),
      u = o(i, d);
    if (c.len < 1e-4 || u.len < 1e-4) {
      (s(r, i), (n = i));
      continue;
    }
    let m = Math.asin(c.nx * u.ny - c.ny * u.nx),
      h = 1,
      p = !1;
    c.nx * u.nx - c.ny * -u.ny < 0
      ? m < 0
        ? (m = Math.PI + m)
        : ((m = Math.PI - m), (h = -1), (p = !0))
      : m > 0 && ((h = -1), (p = !0));
    const f = m / 2;
    let v,
      g = Math.abs((Math.cos(f) * l) / Math.sin(f));
    g > Math.min(c.len / 2, u.len / 2)
      ? ((g = Math.min(c.len / 2, u.len / 2)), (v = Math.abs((g * Math.sin(f)) / Math.cos(f))))
      : (v = l);
    const b = i.x + u.nx * g + -u.ny * v * h,
      x = i.y + u.ny * g + u.nx * v * h,
      y = Math.atan2(c.ny, c.nx) + (Math.PI / 2) * h,
      M = Math.atan2(u.ny, u.nx) - (Math.PI / 2) * h;
    (r === 0 && t.moveTo(b + Math.cos(y) * v, x + Math.sin(y) * v), t.arc(b, x, v, y, M, p), (n = i));
  }
}
function rL(t, e, a, o) {
  const s = (i, l) => Math.sqrt((i.x - l.x) ** 2 + (i.y - l.y) ** 2),
    n = (i, l, d) => ({ x: i.x + (l.x - i.x) * d, y: i.y + (l.y - i.y) * d }),
    r = e.length;
  for (let i = 0; i < r; i++) {
    const l = e[(i + 1) % r],
      d = l.radius ?? a;
    if (d <= 0) {
      i === 0 ? t.moveTo(l.x, l.y) : t.lineTo(l.x, l.y);
      continue;
    }
    const c = e[i],
      u = e[(i + 2) % r],
      m = s(c, l);
    let h;
    if (m < 1e-4) h = l;
    else {
      const v = Math.min(m / 2, d);
      h = n(l, c, v / m);
    }
    const p = s(u, l);
    let f;
    if (p < 1e-4) f = l;
    else {
      const v = Math.min(p / 2, d);
      f = n(l, u, v / p);
    }
    (i === 0 ? t.moveTo(h.x, h.y) : t.lineTo(h.x, h.y), t.quadraticCurveTo(l.x, l.y, f.x, f.y, o));
  }
}
const iL = new Rectangle();
class lL {
  constructor(e) {
    ((this.shapePrimitives = []),
      (this._currentPoly = null),
      (this._bounds = new Bounds()),
      (this._graphicsPath2D = e),
      (this.signed = e.checkForHoles));
  }
  moveTo(e, a) {
    return (this.startPoly(e, a), this);
  }
  lineTo(e, a) {
    this._ensurePoly();
    const o = this._currentPoly.points,
      s = o[o.length - 2],
      n = o[o.length - 1];
    return ((s !== e || n !== a) && o.push(e, a), this);
  }
  arc(e, a, o, s, n, r) {
    this._ensurePoly(!1);
    const i = this._currentPoly.points;
    return (yA(i, e, a, o, s, n, r), this);
  }
  arcTo(e, a, o, s, n) {
    this._ensurePoly();
    const r = this._currentPoly.points;
    return (aL(r, e, a, o, s, n), this);
  }
  arcToSvg(e, a, o, s, n, r, i) {
    const l = this._currentPoly.points;
    return (sL(l, this._currentPoly.lastX, this._currentPoly.lastY, r, i, e, a, o, s, n), this);
  }
  bezierCurveTo(e, a, o, s, n, r, i) {
    this._ensurePoly();
    const l = this._currentPoly;
    return (bA(this._currentPoly.points, l.lastX, l.lastY, e, a, o, s, n, r, i), this);
  }
  quadraticCurveTo(e, a, o, s, n) {
    this._ensurePoly();
    const r = this._currentPoly;
    return (Zq(this._currentPoly.points, r.lastX, r.lastY, e, a, o, s, n), this);
  }
  closePath() {
    return (this.endPoly(!0), this);
  }
  addPath(e, a) {
    (this.endPoly(), a && !a.isIdentity() && ((e = e.clone(!0)), e.transform(a)));
    const o = this.shapePrimitives,
      s = o.length;
    for (let n = 0; n < e.instructions.length; n++) {
      const r = e.instructions[n];
      this[r.action](...r.data);
    }
    if (e.checkForHoles && o.length - s > 1) {
      let n = null;
      for (let r = s; r < o.length; r++) {
        const i = o[r];
        if (i.shape.type === "polygon") {
          const l = i.shape,
            d = n == null ? void 0 : n.shape;
          d && d.containsPolygon(l)
            ? (n.holes || (n.holes = []), n.holes.push(i), o.copyWithin(r, r + 1), o.length--, r--)
            : (n = i);
        }
      }
    }
    return this;
  }
  finish(e = !1) {
    this.endPoly(e);
  }
  rect(e, a, o, s, n) {
    return (this.drawShape(new Rectangle(e, a, o, s), n), this);
  }
  circle(e, a, o, s) {
    return (this.drawShape(new Circle(e, a, o), s), this);
  }
  poly(e, a, o) {
    const s = new du_2(e);
    return ((s.closePath = a), this.drawShape(s, o), this);
  }
  regularPoly(e, a, o, s, n = 0, r) {
    s = Math.max(s | 0, 3);
    const i = (-1 * Math.PI) / 2 + n,
      l = (Math.PI * 2) / s,
      d = [];
    for (let c = 0; c < s; c++) {
      const u = i - c * l;
      d.push(e + o * Math.cos(u), a + o * Math.sin(u));
    }
    return (this.poly(d, !0, r), this);
  }
  roundPoly(e, a, o, s, n, r = 0, i) {
    if (((s = Math.max(s | 0, 3)), n <= 0)) return this.regularPoly(e, a, o, s, r);
    const l = o * Math.sin(Math.PI / s) - 0.001;
    n = Math.min(n, l);
    const d = (-1 * Math.PI) / 2 + r,
      c = (Math.PI * 2) / s,
      u = ((s - 2) * Math.PI) / s / 2;
    for (let m = 0; m < s; m++) {
      const h = m * c + d,
        p = e + o * Math.cos(h),
        f = a + o * Math.sin(h),
        v = h + Math.PI + u,
        g = h - Math.PI - u,
        b = p + n * Math.cos(v),
        x = f + n * Math.sin(v),
        y = p + n * Math.cos(g),
        M = f + n * Math.sin(g);
      (m === 0 ? this.moveTo(b, x) : this.lineTo(b, x), this.quadraticCurveTo(p, f, y, M, i));
    }
    return this.closePath();
  }
  roundShape(e, a, o = !1, s) {
    return e.length < 3 ? this : (o ? rL(this, e, a, s) : nL(this, e, a), this.closePath());
  }
  filletRect(e, a, o, s, n) {
    if (n === 0) return this.rect(e, a, o, s);
    const r = Math.min(o, s) / 2,
      i = Math.min(r, Math.max(-r, n)),
      l = e + o,
      d = a + s,
      c = i < 0 ? -i : 0,
      u = Math.abs(i);
    return this.moveTo(e, a + u)
      .arcTo(e + c, a + c, e + u, a, u)
      .lineTo(l - u, a)
      .arcTo(l - c, a + c, l, a + u, u)
      .lineTo(l, d - u)
      .arcTo(l - c, d - c, e + o - u, d, u)
      .lineTo(e + u, d)
      .arcTo(e + c, d - c, e, d - u, u)
      .closePath();
  }
  chamferRect(e, a, o, s, n, r) {
    if (n <= 0) return this.rect(e, a, o, s);
    const i = Math.min(n, Math.min(o, s) / 2),
      l = e + o,
      d = a + s,
      c = [e + i, a, l - i, a, l, a + i, l, d - i, l - i, d, e + i, d, e, d - i, e, a + i];
    for (let u = c.length - 1; u >= 2; u -= 2)
      c[u] === c[u - 2] && c[u - 1] === c[u - 3] && c.splice(u - 1, 2);
    return this.poly(c, !0, r);
  }
  ellipse(e, a, o, s, n) {
    return (this.drawShape(new Ellipse(e, a, o, s), n), this);
  }
  roundRect(e, a, o, s, n, r) {
    return (this.drawShape(new RoundedRectangle(e, a, o, s, n), r), this);
  }
  drawShape(e, a) {
    return (this.endPoly(), this.shapePrimitives.push({ shape: e, transform: a }), this);
  }
  startPoly(e, a) {
    let o = this._currentPoly;
    return (o && this.endPoly(), (o = new du_2()), o.points.push(e, a), (this._currentPoly = o), this);
  }
  endPoly(e = !1) {
    const a = this._currentPoly;
    return (
      a && a.points.length > 2 && ((a.closePath = e), this.shapePrimitives.push({ shape: a })),
      (this._currentPoly = null),
      this
    );
  }
  _ensurePoly(e = !0) {
    if (!this._currentPoly && ((this._currentPoly = new du_2()), e)) {
      const a = this.shapePrimitives[this.shapePrimitives.length - 1];
      if (a) {
        let o = a.shape.x,
          s = a.shape.y;
        if (a.transform && !a.transform.isIdentity()) {
          const n = a.transform,
            r = o;
          ((o = n.a * o + n.c * s + n.tx), (s = n.b * r + n.d * s + n.ty));
        }
        this._currentPoly.points.push(o, s);
      } else this._currentPoly.points.push(0, 0);
    }
  }
  buildPath() {
    const e = this._graphicsPath2D;
    ((this.shapePrimitives.length = 0), (this._currentPoly = null));
    for (let a = 0; a < e.instructions.length; a++) {
      const o = e.instructions[a];
      this[o.action](...o.data);
    }
    this.finish();
  }
  get bounds() {
    const e = this._bounds;
    e.clear();
    const a = this.shapePrimitives;
    for (let o = 0; o < a.length; o++) {
      const s = a[o],
        n = s.shape.getBounds(iL);
      s.transform ? e.addRect(n, s.transform) : e.addRect(n);
    }
    return e;
  }
}

export { Ry, lL };
