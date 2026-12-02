import { Point } from "./Point.js";
import { Qt_2 as Qt } from "./EMPTY.js";
import { Fr, qt_2 as qt } from "./pixi-n110.js";
import { TR_2 as TR } from "./Circle.js";
import { Wu } from "./pixi-n482.js";
import { lL } from "./pixi-n522.js";

class zr_2 {
  constructor(e, a = !1) {
    ((this.instructions = []),
      (this.uid = Qt("graphicsPath")),
      (this._dirty = !0),
      (this.checkForHoles = a),
      typeof e == "string" ? TR(e, this) : (this.instructions = (e == null ? void 0 : e.slice()) ?? []));
  }
  get shapePath() {
    return (
      this._shapePath || (this._shapePath = new lL(this)),
      this._dirty && ((this._dirty = !1), this._shapePath.buildPath()),
      this._shapePath
    );
  }
  addPath(e, a) {
    return (
      (e = e.clone()),
      this.instructions.push({ action: "addPath", data: [e, a] }),
      (this._dirty = !0),
      this
    );
  }
  arc(...e) {
    return (this.instructions.push({ action: "arc", data: e }), (this._dirty = !0), this);
  }
  arcTo(...e) {
    return (this.instructions.push({ action: "arcTo", data: e }), (this._dirty = !0), this);
  }
  arcToSvg(...e) {
    return (this.instructions.push({ action: "arcToSvg", data: e }), (this._dirty = !0), this);
  }
  bezierCurveTo(...e) {
    return (this.instructions.push({ action: "bezierCurveTo", data: e }), (this._dirty = !0), this);
  }
  bezierCurveToShort(e, a, o, s, n) {
    const r = this.instructions[this.instructions.length - 1],
      i = this.getLastPoint(Point.shared);
    let l = 0,
      d = 0;
    if (!r || r.action !== "bezierCurveTo") ((l = i.x), (d = i.y));
    else {
      ((l = r.data[2]), (d = r.data[3]));
      const c = i.x,
        u = i.y;
      ((l = c + (c - l)), (d = u + (u - d)));
    }
    return (
      this.instructions.push({ action: "bezierCurveTo", data: [l, d, e, a, o, s, n] }),
      (this._dirty = !0),
      this
    );
  }
  closePath() {
    return (this.instructions.push({ action: "closePath", data: [] }), (this._dirty = !0), this);
  }
  ellipse(...e) {
    return (this.instructions.push({ action: "ellipse", data: e }), (this._dirty = !0), this);
  }
  lineTo(...e) {
    return (this.instructions.push({ action: "lineTo", data: e }), (this._dirty = !0), this);
  }
  moveTo(...e) {
    return (this.instructions.push({ action: "moveTo", data: e }), this);
  }
  quadraticCurveTo(...e) {
    return (this.instructions.push({ action: "quadraticCurveTo", data: e }), (this._dirty = !0), this);
  }
  quadraticCurveToShort(e, a, o) {
    const s = this.instructions[this.instructions.length - 1],
      n = this.getLastPoint(Point.shared);
    let r = 0,
      i = 0;
    if (!s || s.action !== "quadraticCurveTo") ((r = n.x), (i = n.y));
    else {
      ((r = s.data[0]), (i = s.data[1]));
      const l = n.x,
        d = n.y;
      ((r = l + (l - r)), (i = d + (d - i)));
    }
    return (
      this.instructions.push({ action: "quadraticCurveTo", data: [r, i, e, a, o] }),
      (this._dirty = !0),
      this
    );
  }
  rect(e, a, o, s, n) {
    return (this.instructions.push({ action: "rect", data: [e, a, o, s, n] }), (this._dirty = !0), this);
  }
  circle(e, a, o, s) {
    return (this.instructions.push({ action: "circle", data: [e, a, o, s] }), (this._dirty = !0), this);
  }
  roundRect(...e) {
    return (this.instructions.push({ action: "roundRect", data: e }), (this._dirty = !0), this);
  }
  poly(...e) {
    return (this.instructions.push({ action: "poly", data: e }), (this._dirty = !0), this);
  }
  regularPoly(...e) {
    return (this.instructions.push({ action: "regularPoly", data: e }), (this._dirty = !0), this);
  }
  roundPoly(...e) {
    return (this.instructions.push({ action: "roundPoly", data: e }), (this._dirty = !0), this);
  }
  roundShape(...e) {
    return (this.instructions.push({ action: "roundShape", data: e }), (this._dirty = !0), this);
  }
  filletRect(...e) {
    return (this.instructions.push({ action: "filletRect", data: e }), (this._dirty = !0), this);
  }
  chamferRect(...e) {
    return (this.instructions.push({ action: "chamferRect", data: e }), (this._dirty = !0), this);
  }
  star(e, a, o, s, n, r, i) {
    n || (n = s / 2);
    const l = (-1 * Math.PI) / 2 + r,
      d = o * 2,
      c = (Math.PI * 2) / d,
      u = [];
    for (let m = 0; m < d; m++) {
      const h = m % 2 ? n : s,
        p = m * c + l;
      u.push(e + h * Math.cos(p), a + h * Math.sin(p));
    }
    return (this.poly(u, !0, i), this);
  }
  clone(e = !1) {
    const a = new zr_2();
    if (((a.checkForHoles = this.checkForHoles), !e)) a.instructions = this.instructions.slice();
    else
      for (let o = 0; o < this.instructions.length; o++) {
        const s = this.instructions[o];
        a.instructions.push({ action: s.action, data: s.data.slice() });
      }
    return a;
  }
  clear() {
    return ((this.instructions.length = 0), (this._dirty = !0), this);
  }
  transform(e) {
    if (e.isIdentity()) return this;
    const a = e.a,
      o = e.b,
      s = e.c,
      n = e.d,
      r = e.tx,
      i = e.ty;
    let l = 0,
      d = 0,
      c = 0,
      u = 0,
      m = 0,
      h = 0,
      p = 0,
      f = 0;
    for (let v = 0; v < this.instructions.length; v++) {
      const g = this.instructions[v],
        b = g.data;
      switch (g.action) {
        case "moveTo":
        case "lineTo":
          ((l = b[0]), (d = b[1]), (b[0] = a * l + s * d + r), (b[1] = o * l + n * d + i));
          break;
        case "bezierCurveTo":
          ((c = b[0]),
            (u = b[1]),
            (m = b[2]),
            (h = b[3]),
            (l = b[4]),
            (d = b[5]),
            (b[0] = a * c + s * u + r),
            (b[1] = o * c + n * u + i),
            (b[2] = a * m + s * h + r),
            (b[3] = o * m + n * h + i),
            (b[4] = a * l + s * d + r),
            (b[5] = o * l + n * d + i));
          break;
        case "quadraticCurveTo":
          ((c = b[0]),
            (u = b[1]),
            (l = b[2]),
            (d = b[3]),
            (b[0] = a * c + s * u + r),
            (b[1] = o * c + n * u + i),
            (b[2] = a * l + s * d + r),
            (b[3] = o * l + n * d + i));
          break;
        case "arcToSvg":
          ((l = b[5]),
            (d = b[6]),
            (p = b[0]),
            (f = b[1]),
            (b[0] = a * p + s * f),
            (b[1] = o * p + n * f),
            (b[5] = a * l + s * d + r),
            (b[6] = o * l + n * d + i));
          break;
        case "circle":
          b[4] = Tl(b[3], e);
          break;
        case "rect":
          b[4] = Tl(b[4], e);
          break;
        case "ellipse":
          b[8] = Tl(b[8], e);
          break;
        case "roundRect":
          b[5] = Tl(b[5], e);
          break;
        case "addPath":
          b[0].transform(e);
          break;
        case "poly":
          b[2] = Tl(b[2], e);
          break;
        case "regularPoly":
        case "chamferRect":
          b[5] = Tl(b[5], e);
          break;
        case "closePath":
          break;
        default:
          qt("unknown transform action", g.action);
          break;
      }
    }
    return ((this._dirty = !0), this);
  }
  get bounds() {
    return this.shapePath.bounds;
  }
  getLastPoint(e) {
    let a = this.instructions.length - 1,
      o = this.instructions[a];
    if (!o) return ((e.x = 0), (e.y = 0), e);
    for (; o.action === "closePath"; ) {
      if ((a--, a < 0)) return ((e.x = 0), (e.y = 0), e);
      o = this.instructions[a];
    }
    switch (o.action) {
      case "moveTo":
      case "lineTo":
        ((e.x = o.data[0]), (e.y = o.data[1]));
        break;
      case "quadraticCurveTo":
        ((e.x = o.data[2]), (e.y = o.data[3]));
        break;
      case "bezierCurveTo":
        ((e.x = o.data[4]), (e.y = o.data[5]));
        break;
      case "arc":
      case "arcToSvg":
        ((e.x = o.data[5]), (e.y = o.data[6]));
        break;
      case "addPath":
        o.data[0].getLastPoint(e);
        break;
    }
    return e;
  }
}
function Tl(t, e) {
  return t ? t.prepend(e) : e.clone();
}
function Io(t, e, a) {
  const o = t.getAttribute(e);
  return o ? Number(o) : a;
}
function dL(t, e) {
  const a = t.querySelectorAll("defs");
  for (let o = 0; o < a.length; o++) {
    const s = a[o];
    for (let n = 0; n < s.children.length; n++) {
      const r = s.children[n];
      switch (r.nodeName.toLowerCase()) {
        case "lineargradient":
          e.defs[r.id] = cL(r);
          break;
        case "radialgradient":
          e.defs[r.id] = uL(r);
          break;
      }
    }
  }
}
function jn(t, e, a) {
  const o = t.getAttribute(e);
  if (o != null && o.trim().endsWith("%")) {
    const s = Number(o.trim().slice(0, -1));
    return Number.isNaN(s) ? a : s / 100;
  }
  return Io(t, e, a);
}
function _A(t) {
  return (t.getAttribute("gradientUnits") || "objectBoundingBox") === "objectBoundingBox"
    ? "local"
    : "global";
}
function xA(t) {
  const e = [];
  for (let a = 0; a < t.children.length; a++) {
    const o = t.children[a],
      s = jn(o, "offset", 0),
      n = Fr.shared.setValue(o.getAttribute("stop-color")).toNumber();
    e.push({ offset: s, color: n });
  }
  return e;
}
function cL(t) {
  const e = jn(t, "x1", 0),
    a = jn(t, "y1", 0),
    o = jn(t, "x2", 1),
    s = jn(t, "y2", 0);
  return new Wu({
    type: "linear",
    start: { x: e, y: a },
    end: { x: o, y: s },
    textureSpace: _A(t),
    colorStops: xA(t),
  });
}
function uL(t) {
  const e = jn(t, "cx", 0.5),
    a = jn(t, "cy", 0.5),
    o = jn(t, "r", 0.5),
    s = jn(t, "fx", e),
    n = jn(t, "fy", a),
    r = jn(t, "fr", 0);
  return new Wu({
    type: "radial",
    center: { x: s, y: n },
    innerRadius: r,
    outerCenter: { x: e, y: a },
    outerRadius: o,
    textureSpace: _A(t),
    colorStops: xA(t),
  });
}
function ex(t) {
  const e = t.match(/url\s*\(\s*['"]?\s*#([^'"\s)]+)\s*['"]?\s*\)/i);
  return e ? e[1] : "";
}
const ax = {
  fill: { type: "paint", default: 0 },
  "fill-opacity": { type: "number", default: 1 },
  stroke: { type: "paint", default: 0 },
  "stroke-width": { type: "number", default: 1 },
  "stroke-opacity": { type: "number", default: 1 },
  "stroke-linecap": { type: "string", default: "butt" },
  "stroke-linejoin": { type: "string", default: "miter" },
  "stroke-miterlimit": { type: "number", default: 10 },
  "stroke-dasharray": { type: "string", default: "none" },
  "stroke-dashoffset": { type: "number", default: 0 },
  opacity: { type: "number", default: 1 },
};
function SA(t, e) {
  const a = t.getAttribute("style"),
    o = {},
    s = {},
    n = { strokeStyle: o, fillStyle: s, useFill: !1, useStroke: !1 };
  for (const r in ax) {
    const i = t.getAttribute(r);
    i && tx(e, n, r, i.trim());
  }
  if (a) {
    const r = a.split(";");
    for (let i = 0; i < r.length; i++) {
      const l = r[i].trim(),
        [d, c] = l.split(":");
      ax[d] && tx(e, n, d, c.trim());
    }
  }
  return {
    strokeStyle: n.useStroke ? o : null,
    fillStyle: n.useFill ? s : null,
    useFill: n.useFill,
    useStroke: n.useStroke,
  };
}
function tx(t, e, a, o) {
  switch (a) {
    case "stroke":
      if (o !== "none") {
        if (o.startsWith("url(")) {
          const s = ex(o);
          e.strokeStyle.fill = t.defs[s];
        } else e.strokeStyle.color = Fr.shared.setValue(o).toNumber();
        e.useStroke = !0;
      }
      break;
    case "stroke-width":
      e.strokeStyle.width = Number(o);
      break;
    case "fill":
      if (o !== "none") {
        if (o.startsWith("url(")) {
          const s = ex(o);
          e.fillStyle.fill = t.defs[s];
        } else e.fillStyle.color = Fr.shared.setValue(o).toNumber();
        e.useFill = !0;
      }
      break;
    case "fill-opacity":
      e.fillStyle.alpha = Number(o);
      break;
    case "stroke-opacity":
      e.strokeStyle.alpha = Number(o);
      break;
    case "opacity":
      ((e.fillStyle.alpha = Number(o)), (e.strokeStyle.alpha = Number(o)));
      break;
  }
}
function mL(t) {
  if (t.length <= 2) return !0;
  const e = t.map((i) => i.area).sort((i, l) => l - i),
    [a, o] = e,
    s = e[e.length - 1],
    n = a / o,
    r = o / s;
  return !(n > 3 && r < 2);
}
function hL(t) {
  return t.split(/(?=[Mm])/).filter((o) => o.trim().length > 0);
}
function pL(t) {
  const e = t.match(/[-+]?[0-9]*\.?[0-9]+/g);
  if (!e || e.length < 4) return 0;
  const a = e.map(Number),
    o = [],
    s = [];
  for (let c = 0; c < a.length; c += 2) c + 1 < a.length && (o.push(a[c]), s.push(a[c + 1]));
  if (o.length === 0 || s.length === 0) return 0;
  const n = Math.min(...o),
    r = Math.max(...o),
    i = Math.min(...s),
    l = Math.max(...s);
  return (r - n) * (l - i);
}
function ox(t, e) {
  const a = new zr_2(t, !1);
  for (const o of a.instructions) e.instructions.push(o);
}
function fL(t, e) {
  if (typeof t == "string") {
    const r = document.createElement("div");
    ((r.innerHTML = t.trim()), (t = r.querySelector("svg")));
  }
  const a = { context: e, defs: {}, path: new zr_2() };
  dL(t, a);
  const o = t.children,
    { fillStyle: s, strokeStyle: n } = SA(t, a);
  for (let r = 0; r < o.length; r++) {
    const i = o[r];
    i.nodeName.toLowerCase() !== "defs" && wA(i, a, s, n);
  }
  return e;
}
function wA(t, e, a, o) {
  const s = t.children,
    { fillStyle: n, strokeStyle: r } = SA(t, e);
  (n && a ? (a = { ...a, ...n }) : n && (a = n), r && o ? (o = { ...o, ...r }) : r && (o = r));
  const i = !a && !o;
  i && (a = { color: 0 });
  let l, d, c, u, m, h, p, f, v, g, b, x, y, M, w, C, E;
  switch (t.nodeName.toLowerCase()) {
    case "path": {
      M = t.getAttribute("d");
      const A = t.getAttribute("fill-rule"),
        S = hL(M),
        k = A === "evenodd",
        q = S.length > 1;
      if (k && q) {
        const I = S.map((j) => ({ path: j, area: pL(j) }));
        if ((I.sort((j, G) => G.area - j.area), S.length > 3 || !mL(I)))
          for (let j = 0; j < I.length; j++) {
            const G = I[j],
              N = j === 0;
            e.context.beginPath();
            const W = new zr_2(void 0, !0);
            (ox(G.path, W),
              e.context.path(W),
              N ? (a && e.context.fill(a), o && e.context.stroke(o)) : e.context.cut());
          }
        else
          for (let j = 0; j < I.length; j++) {
            const G = I[j],
              N = j % 2 === 1;
            e.context.beginPath();
            const W = new zr_2(void 0, !0);
            (ox(G.path, W),
              e.context.path(W),
              N ? e.context.cut() : (a && e.context.fill(a), o && e.context.stroke(o)));
          }
      } else {
        const I = A ? A === "evenodd" : !0;
        ((w = new zr_2(M, I)), e.context.path(w), a && e.context.fill(a), o && e.context.stroke(o));
      }
      break;
    }
    case "circle":
      ((p = Io(t, "cx", 0)),
        (f = Io(t, "cy", 0)),
        (v = Io(t, "r", 0)),
        e.context.ellipse(p, f, v, v),
        a && e.context.fill(a),
        o && e.context.stroke(o));
      break;
    case "rect":
      ((l = Io(t, "x", 0)),
        (d = Io(t, "y", 0)),
        (C = Io(t, "width", 0)),
        (E = Io(t, "height", 0)),
        (g = Io(t, "rx", 0)),
        (b = Io(t, "ry", 0)),
        g || b ? e.context.roundRect(l, d, C, E, g || b) : e.context.rect(l, d, C, E),
        a && e.context.fill(a),
        o && e.context.stroke(o));
      break;
    case "ellipse":
      ((p = Io(t, "cx", 0)),
        (f = Io(t, "cy", 0)),
        (g = Io(t, "rx", 0)),
        (b = Io(t, "ry", 0)),
        e.context.beginPath(),
        e.context.ellipse(p, f, g, b),
        a && e.context.fill(a),
        o && e.context.stroke(o));
      break;
    case "line":
      ((c = Io(t, "x1", 0)),
        (u = Io(t, "y1", 0)),
        (m = Io(t, "x2", 0)),
        (h = Io(t, "y2", 0)),
        e.context.beginPath(),
        e.context.moveTo(c, u),
        e.context.lineTo(m, h),
        o && e.context.stroke(o));
      break;
    case "polygon":
      ((y = t.getAttribute("points")),
        (x = y.match(/-?\d+/g).map((A) => parseInt(A, 10))),
        e.context.poly(x, !0),
        a && e.context.fill(a),
        o && e.context.stroke(o));
      break;
    case "polyline":
      ((y = t.getAttribute("points")),
        (x = y.match(/-?\d+/g).map((A) => parseInt(A, 10))),
        e.context.poly(x, !1),
        o && e.context.stroke(o));
      break;
    case "g":
    case "svg":
      break;
    default: {
      qt(`[SVG parser] <${t.nodeName}> elements unsupported`);
      break;
    }
  }
  i && (a = null);
  for (let A = 0; A < s.length; A++) wA(s[A], e, a, o);
}

export { fL, zr_2 };
