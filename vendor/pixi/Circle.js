import { ExtensionType } from "./ObservablePoint.js";
import { Rectangle } from "./Point.js";
import { qt_2 as qt } from "./pixi-n110.js";
import { Vo } from "./Sprite.js";
import { No, Si_2 as Si, Zs } from "./pixi-n196.js";

function $d(t, e) {
  if (Array.isArray(e)) {
    for (const a of e) if (t.startsWith(`data:${a}`)) return !0;
    return !1;
  }
  return t.startsWith(`data:${e}`);
}
function Yd(t, e) {
  const a = t.split("?")[0],
    o = Zs.extname(a).toLowerCase();
  return Array.isArray(e) ? e.includes(o) : o === e;
}
const mR = ".json";
const hR = "application/json";
const pR = {
  extension: { type: ExtensionType.LoadParser, priority: Si.Low },
  name: "loadJson",
  id: "json",
  test(t) {
    return $d(t, hR) || Yd(t, mR);
  },
  async load(t) {
    return await (await Vo.get().fetch(t)).json();
  },
};
const fR = ".txt";
const gR = "text/plain";
const vR = {
  name: "loadTxt",
  id: "text",
  extension: { type: ExtensionType.LoadParser, priority: Si.Low, name: "loadTxt" },
  test(t) {
    return $d(t, gR) || Yd(t, fR);
  },
  async load(t) {
    return await (await Vo.get().fetch(t)).text();
  },
};
const bR = ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"];
const yR = [".ttf", ".otf", ".woff", ".woff2"];
const _R = ["font/ttf", "font/otf", "font/woff", "font/woff2"];
const xR = /^(--|-?[A-Z_])[0-9A-Z_-]*$/i;
function SR(t) {
  const e = Zs.extname(t),
    s = Zs.basename(t, e)
      .replace(/(-|_)/g, " ")
      .toLowerCase()
      .split(" ")
      .map((i) => i.charAt(0).toUpperCase() + i.slice(1));
  let n = s.length > 0;
  for (const i of s)
    if (!i.match(xR)) {
      n = !1;
      break;
    }
  let r = s.join(" ");
  return (n || (r = `"${r.replace(/[\\"]/g, "\\$&")}"`), r);
}
const wR = /^[0-9A-Za-z%:/?#\[\]@!\$&'()\*\+,;=\-._~]*$/;
function MR(t) {
  return wR.test(t) ? t : encodeURI(t);
}
const CR = {
  extension: { type: ExtensionType.LoadParser, priority: Si.Low },
  name: "loadWebFont",
  id: "web-font",
  test(t) {
    return $d(t, _R) || Yd(t, yR);
  },
  async load(t, e) {
    var o, s, n;
    const a = Vo.get().getFontFaceSet();
    if (a) {
      const r = [],
        i = ((o = e.data) == null ? void 0 : o.family) ?? SR(t),
        l = ((n = (s = e.data) == null ? void 0 : s.weights) == null
          ? void 0
          : n.filter((c) => bR.includes(c))) ?? ["normal"],
        d = e.data ?? {};
      for (let c = 0; c < l.length; c++) {
        const u = l[c],
          m = new FontFace(i, `url('${MR(t)}')`, { ...d, weight: u });
        (await m.load(), a.add(m), r.push(m));
      }
      return (
        No.has(`${i}-and-url`)
          ? No.get(`${i}-and-url`).entries.push({ url: t, faces: r })
          : No.set(`${i}-and-url`, { entries: [{ url: t, faces: r }] }),
        r.length === 1 ? r[0] : r
      );
    }
    return (qt("[loadWebFont] FontFace API is not supported. Skipping loading font"), null);
  },
  unload(t) {
    const e = Array.isArray(t) ? t : [t],
      a = e[0].family,
      o = No.get(`${a}-and-url`),
      s = o.entries.find((n) => n.faces.some((r) => e.indexOf(r) !== -1));
    ((s.faces = s.faces.filter((n) => e.indexOf(n) === -1)),
      s.faces.length === 0 && (o.entries = o.entries.filter((n) => n !== s)),
      e.forEach((n) => {
        Vo.get().getFontFaceSet().delete(n);
      }),
      o.entries.length === 0 && No.remove(`${a}-and-url`));
  },
};
const wg = { a: 7, c: 6, h: 1, l: 2, m: 2, q: 4, s: 4, t: 2, v: 1, z: 0 };
const AR = /([astvzqmhlc])([^astvzqmhlc]*)/gi;
const ER = /-?[0-9]*\.?[0-9]+(?:e[-+]?\d+)?/gi;
function PR(t) {
  const e = [];
  return (
    t.replace(AR, (a, o, s) => {
      let n = o.toLowerCase(),
        r = o;
      const i = kR(s);
      for (
        n === "m" && i.length > 2 && (e.push([r, ...i.splice(0, 2)]), (n = "l"), (r = r === "m" ? "l" : "L"));
        ;
      ) {
        if (i.length === wg[n]) return (e.push([r, ...i]), "");
        if (i.length < wg[n]) throw new Error("malformed path data");
        e.push([r, ...i.splice(0, wg[n])]);
      }
    }),
    e
  );
}
function kR(t) {
  const e = t.match(ER);
  return e ? e.map(Number) : [];
}
function TR(t, e) {
  const a = PR(t),
    o = [];
  let s = null,
    n = 0,
    r = 0;
  for (let i = 0; i < a.length; i++) {
    const l = a[i],
      d = l[0],
      c = l;
    switch (d) {
      case "M":
        ((n = c[1]), (r = c[2]), e.moveTo(n, r));
        break;
      case "m":
        ((n += c[1]), (r += c[2]), e.moveTo(n, r));
        break;
      case "H":
        ((n = c[1]), e.lineTo(n, r));
        break;
      case "h":
        ((n += c[1]), e.lineTo(n, r));
        break;
      case "V":
        ((r = c[1]), e.lineTo(n, r));
        break;
      case "v":
        ((r += c[1]), e.lineTo(n, r));
        break;
      case "L":
        ((n = c[1]), (r = c[2]), e.lineTo(n, r));
        break;
      case "l":
        ((n += c[1]), (r += c[2]), e.lineTo(n, r));
        break;
      case "C":
        ((n = c[5]), (r = c[6]), e.bezierCurveTo(c[1], c[2], c[3], c[4], n, r));
        break;
      case "c":
        (e.bezierCurveTo(n + c[1], r + c[2], n + c[3], r + c[4], n + c[5], r + c[6]),
          (n += c[5]),
          (r += c[6]));
        break;
      case "S":
        ((n = c[3]), (r = c[4]), e.bezierCurveToShort(c[1], c[2], n, r));
        break;
      case "s":
        (e.bezierCurveToShort(n + c[1], r + c[2], n + c[3], r + c[4]), (n += c[3]), (r += c[4]));
        break;
      case "Q":
        ((n = c[3]), (r = c[4]), e.quadraticCurveTo(c[1], c[2], n, r));
        break;
      case "q":
        (e.quadraticCurveTo(n + c[1], r + c[2], n + c[3], r + c[4]), (n += c[3]), (r += c[4]));
        break;
      case "T":
        ((n = c[1]), (r = c[2]), e.quadraticCurveToShort(n, r));
        break;
      case "t":
        ((n += c[1]), (r += c[2]), e.quadraticCurveToShort(n, r));
        break;
      case "A":
        ((n = c[6]), (r = c[7]), e.arcToSvg(c[1], c[2], c[3], c[4], c[5], n, r));
        break;
      case "a":
        ((n += c[6]), (r += c[7]), e.arcToSvg(c[1], c[2], c[3], c[4], c[5], n, r));
        break;
      case "Z":
      case "z":
        (e.closePath(),
          o.length > 0 && ((s = o.pop()), s ? ((n = s.startX), (r = s.startY)) : ((n = 0), (r = 0))),
          (s = null));
        break;
      default:
        qt(`Unknown SVG path command: ${d}`);
    }
    d !== "Z" && d !== "z" && s === null && ((s = { startX: n, startY: r }), o.push(s));
  }
  return e;
}
class Circle {
  constructor(e = 0, a = 0, o = 0) {
    ((this.type = "circle"), (this.x = e), (this.y = a), (this.radius = o));
  }
  clone() {
    return new Circle(this.x, this.y, this.radius);
  }
  contains(e, a) {
    if (this.radius <= 0) return !1;
    const o = this.radius * this.radius;
    let s = this.x - e,
      n = this.y - a;
    return ((s *= s), (n *= n), s + n <= o);
  }
  strokeContains(e, a, o, s = 0.5) {
    if (this.radius === 0) return !1;
    const n = this.x - e,
      r = this.y - a,
      i = this.radius,
      l = (1 - s) * o,
      d = Math.sqrt(n * n + r * r);
    return d <= i + l && d > i - (o - l);
  }
  getBounds(e) {
    return (
      e || (e = new Rectangle()),
      (e.x = this.x - this.radius),
      (e.y = this.y - this.radius),
      (e.width = this.radius * 2),
      (e.height = this.radius * 2),
      e
    );
  }
  copyFrom(e) {
    return ((this.x = e.x), (this.y = e.y), (this.radius = e.radius), this);
  }
  copyTo(e) {
    return (e.copyFrom(this), e);
  }
  toString() {
    return `[pixi.js/math:Circle x=${this.x} y=${this.y} radius=${this.radius}]`;
  }
}
class Ellipse {
  constructor(e = 0, a = 0, o = 0, s = 0) {
    ((this.type = "ellipse"), (this.x = e), (this.y = a), (this.halfWidth = o), (this.halfHeight = s));
  }
  clone() {
    return new Ellipse(this.x, this.y, this.halfWidth, this.halfHeight);
  }
  contains(e, a) {
    if (this.halfWidth <= 0 || this.halfHeight <= 0) return !1;
    let o = (e - this.x) / this.halfWidth,
      s = (a - this.y) / this.halfHeight;
    return ((o *= o), (s *= s), o + s <= 1);
  }
  strokeContains(e, a, o, s = 0.5) {
    const { halfWidth: n, halfHeight: r } = this;
    if (n <= 0 || r <= 0) return !1;
    const i = o * (1 - s),
      l = o - i,
      d = n - l,
      c = r - l,
      u = n + i,
      m = r + i,
      h = e - this.x,
      p = a - this.y;
    return (h * h) / (u * u) + (p * p) / (m * m) > 1
      ? !1
      : d <= 0 || c <= 0
        ? !0
        : (h * h) / (d * d) + (p * p) / (c * c) > 1;
  }
  getBounds(e) {
    return (
      e || (e = new Rectangle()),
      (e.x = this.x - this.halfWidth),
      (e.y = this.y - this.halfHeight),
      (e.width = this.halfWidth * 2),
      (e.height = this.halfHeight * 2),
      e
    );
  }
  copyFrom(e) {
    return (
      (this.x = e.x),
      (this.y = e.y),
      (this.halfWidth = e.halfWidth),
      (this.halfHeight = e.halfHeight),
      this
    );
  }
  copyTo(e) {
    return (e.copyFrom(this), e);
  }
  toString() {
    return `[pixi.js/math:Ellipse x=${this.x} y=${this.y} halfWidth=${this.halfWidth} halfHeight=${this.halfHeight}]`;
  }
}

export { $d as $d_2, CR, Circle, Ellipse, TR as TR_2, Yd, pR, vR as vR_2 };
