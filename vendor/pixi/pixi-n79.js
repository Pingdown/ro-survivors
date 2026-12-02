var p3 = { grad: 0.9, turn: 360, rad: 360 / (2 * Math.PI) };
var mr = function (t) {
  return typeof t == "string" ? t.length > 0 : typeof t == "number";
};
var Ho = function (t, e, a) {
  return (e === void 0 && (e = 0), a === void 0 && (a = Math.pow(10, e)), Math.round(a * t) / a + 0);
};
var yn = function (t, e, a) {
  return (e === void 0 && (e = 0), a === void 0 && (a = 1), t > a ? a : t > e ? t : e);
};
var y2 = function (t) {
  return (t = isFinite(t) ? t % 360 : 0) > 0 ? t : t + 360;
};
var l_ = function (t) {
  return { r: yn(t.r, 0, 255), g: yn(t.g, 0, 255), b: yn(t.b, 0, 255), a: yn(t.a) };
};
var og = function (t) {
  return { r: Ho(t.r), g: Ho(t.g), b: Ho(t.b), a: Ho(t.a, 3) };
};
var f3 = /^#([0-9a-f]{3,8})$/i;
var Sm = function (t) {
  var e = t.toString(16);
  return e.length < 2 ? "0" + e : e;
};
var _2 = function (t) {
  var e = t.r,
    a = t.g,
    o = t.b,
    s = t.a,
    n = Math.max(e, a, o),
    r = n - Math.min(e, a, o),
    i = r ? (n === e ? (a - o) / r : n === a ? 2 + (o - e) / r : 4 + (e - a) / r) : 0;
  return { h: 60 * (i < 0 ? i + 6 : i), s: n ? (r / n) * 100 : 0, v: (n / 255) * 100, a: s };
};
var x2 = function (t) {
  var e = t.h,
    a = t.s,
    o = t.v,
    s = t.a;
  ((e = (e / 360) * 6), (a /= 100), (o /= 100));
  var n = Math.floor(e),
    r = o * (1 - a),
    i = o * (1 - (e - n) * a),
    l = o * (1 - (1 - e + n) * a),
    d = n % 6;
  return {
    r: 255 * [o, i, r, r, l, o][d],
    g: 255 * [l, o, o, i, r, r][d],
    b: 255 * [r, r, l, o, o, i][d],
    a: s,
  };
};
var d_ = function (t) {
  return { h: y2(t.h), s: yn(t.s, 0, 100), l: yn(t.l, 0, 100), a: yn(t.a) };
};
var c_ = function (t) {
  return { h: Ho(t.h), s: Ho(t.s), l: Ho(t.l), a: Ho(t.a, 3) };
};
var u_ = function (t) {
  return x2(
    ((a = (e = t).s),
    {
      h: e.h,
      s: (a *= ((o = e.l) < 50 ? o : 100 - o) / 100) > 0 ? ((2 * a) / (o + a)) * 100 : 0,
      v: o + a,
      a: e.a,
    }),
  );
  var e, a, o;
};
var iu = function (t) {
  return {
    h: (e = _2(t)).h,
    s:
      (s = ((200 - (a = e.s)) * (o = e.v)) / 100) > 0 && s < 200
        ? ((a * o) / 100 / (s <= 100 ? s : 200 - s)) * 100
        : 0,
    l: s / 2,
    a: e.a,
  };
  var e, a, o, s;
};
var g3 =
  /^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s*,\s*([+-]?\d*\.?\d+)%\s*,\s*([+-]?\d*\.?\d+)%\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i;
var v3 =
  /^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s+([+-]?\d*\.?\d+)%\s+([+-]?\d*\.?\d+)%\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i;
var b3 =
  /^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i;
var y3 =
  /^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i;
var Sv = {
  string: [
    [
      function (t) {
        var e = f3.exec(t);
        return e
          ? (t = e[1]).length <= 4
            ? {
                r: parseInt(t[0] + t[0], 16),
                g: parseInt(t[1] + t[1], 16),
                b: parseInt(t[2] + t[2], 16),
                a: t.length === 4 ? Ho(parseInt(t[3] + t[3], 16) / 255, 2) : 1,
              }
            : t.length === 6 || t.length === 8
              ? {
                  r: parseInt(t.substr(0, 2), 16),
                  g: parseInt(t.substr(2, 2), 16),
                  b: parseInt(t.substr(4, 2), 16),
                  a: t.length === 8 ? Ho(parseInt(t.substr(6, 2), 16) / 255, 2) : 1,
                }
              : null
          : null;
      },
      "hex",
    ],
    [
      function (t) {
        var e = b3.exec(t) || y3.exec(t);
        return e
          ? e[2] !== e[4] || e[4] !== e[6]
            ? null
            : l_({
                r: Number(e[1]) / (e[2] ? 100 / 255 : 1),
                g: Number(e[3]) / (e[4] ? 100 / 255 : 1),
                b: Number(e[5]) / (e[6] ? 100 / 255 : 1),
                a: e[7] === void 0 ? 1 : Number(e[7]) / (e[8] ? 100 : 1),
              })
          : null;
      },
      "rgb",
    ],
    [
      function (t) {
        var e = g3.exec(t) || v3.exec(t);
        if (!e) return null;
        var a,
          o,
          s = d_({
            h: ((a = e[1]), (o = e[2]), o === void 0 && (o = "deg"), Number(a) * (p3[o] || 1)),
            s: Number(e[3]),
            l: Number(e[4]),
            a: e[5] === void 0 ? 1 : Number(e[5]) / (e[6] ? 100 : 1),
          });
        return u_(s);
      },
      "hsl",
    ],
  ],
  object: [
    [
      function (t) {
        var e = t.r,
          a = t.g,
          o = t.b,
          s = t.a,
          n = s === void 0 ? 1 : s;
        return mr(e) && mr(a) && mr(o)
          ? l_({ r: Number(e), g: Number(a), b: Number(o), a: Number(n) })
          : null;
      },
      "rgb",
    ],
    [
      function (t) {
        var e = t.h,
          a = t.s,
          o = t.l,
          s = t.a,
          n = s === void 0 ? 1 : s;
        if (!mr(e) || !mr(a) || !mr(o)) return null;
        var r = d_({ h: Number(e), s: Number(a), l: Number(o), a: Number(n) });
        return u_(r);
      },
      "hsl",
    ],
    [
      function (t) {
        var e = t.h,
          a = t.s,
          o = t.v,
          s = t.a,
          n = s === void 0 ? 1 : s;
        if (!mr(e) || !mr(a) || !mr(o)) return null;
        var r = (function (i) {
          return { h: y2(i.h), s: yn(i.s, 0, 100), v: yn(i.v, 0, 100), a: yn(i.a) };
        })({ h: Number(e), s: Number(a), v: Number(o), a: Number(n) });
        return x2(r);
      },
      "hsv",
    ],
  ],
};
var m_ = function (t, e) {
  for (var a = 0; a < e.length; a++) {
    var o = e[a][0](t);
    if (o) return [o, e[a][1]];
  }
  return [null, void 0];
};
var _3 = function (t) {
  return typeof t == "string"
    ? m_(t.trim(), Sv.string)
    : typeof t == "object" && t !== null
      ? m_(t, Sv.object)
      : [null, void 0];
};
var sg = function (t, e) {
  var a = iu(t);
  return { h: a.h, s: yn(a.s + 100 * e, 0, 100), l: a.l, a: a.a };
};
var ng = function (t) {
  return (299 * t.r + 587 * t.g + 114 * t.b) / 1e3 / 255;
};
var h_ = function (t, e) {
  var a = iu(t);
  return { h: a.h, s: a.s, l: yn(a.l + 100 * e, 0, 100), a: a.a };
};
var wv = (function () {
  function t(e) {
    ((this.parsed = _3(e)[0]), (this.rgba = this.parsed || { r: 0, g: 0, b: 0, a: 1 }));
  }
  return (
    (t.prototype.isValid = function () {
      return this.parsed !== null;
    }),
    (t.prototype.brightness = function () {
      return Ho(ng(this.rgba), 2);
    }),
    (t.prototype.isDark = function () {
      return ng(this.rgba) < 0.5;
    }),
    (t.prototype.isLight = function () {
      return ng(this.rgba) >= 0.5;
    }),
    (t.prototype.toHex = function () {
      return (
        (e = og(this.rgba)),
        (a = e.r),
        (o = e.g),
        (s = e.b),
        (r = (n = e.a) < 1 ? Sm(Ho(255 * n)) : ""),
        "#" + Sm(a) + Sm(o) + Sm(s) + r
      );
      var e, a, o, s, n, r;
    }),
    (t.prototype.toRgb = function () {
      return og(this.rgba);
    }),
    (t.prototype.toRgbString = function () {
      return (
        (e = og(this.rgba)),
        (a = e.r),
        (o = e.g),
        (s = e.b),
        (n = e.a) < 1
          ? "rgba(" + a + ", " + o + ", " + s + ", " + n + ")"
          : "rgb(" + a + ", " + o + ", " + s + ")"
      );
      var e, a, o, s, n;
    }),
    (t.prototype.toHsl = function () {
      return c_(iu(this.rgba));
    }),
    (t.prototype.toHslString = function () {
      return (
        (e = c_(iu(this.rgba))),
        (a = e.h),
        (o = e.s),
        (s = e.l),
        (n = e.a) < 1
          ? "hsla(" + a + ", " + o + "%, " + s + "%, " + n + ")"
          : "hsl(" + a + ", " + o + "%, " + s + "%)"
      );
      var e, a, o, s, n;
    }),
    (t.prototype.toHsv = function () {
      return ((e = _2(this.rgba)), { h: Ho(e.h), s: Ho(e.s), v: Ho(e.v), a: Ho(e.a, 3) });
      var e;
    }),
    (t.prototype.invert = function () {
      return er({ r: 255 - (e = this.rgba).r, g: 255 - e.g, b: 255 - e.b, a: e.a });
      var e;
    }),
    (t.prototype.saturate = function (e) {
      return (e === void 0 && (e = 0.1), er(sg(this.rgba, e)));
    }),
    (t.prototype.desaturate = function (e) {
      return (e === void 0 && (e = 0.1), er(sg(this.rgba, -e)));
    }),
    (t.prototype.grayscale = function () {
      return er(sg(this.rgba, -1));
    }),
    (t.prototype.lighten = function (e) {
      return (e === void 0 && (e = 0.1), er(h_(this.rgba, e)));
    }),
    (t.prototype.darken = function (e) {
      return (e === void 0 && (e = 0.1), er(h_(this.rgba, -e)));
    }),
    (t.prototype.rotate = function (e) {
      return (e === void 0 && (e = 15), this.hue(this.hue() + e));
    }),
    (t.prototype.alpha = function (e) {
      return typeof e == "number" ? er({ r: (a = this.rgba).r, g: a.g, b: a.b, a: e }) : Ho(this.rgba.a, 3);
      var a;
    }),
    (t.prototype.hue = function (e) {
      var a = iu(this.rgba);
      return typeof e == "number" ? er({ h: e, s: a.s, l: a.l, a: a.a }) : Ho(a.h);
    }),
    (t.prototype.isEqual = function (e) {
      return this.toHex() === er(e).toHex();
    }),
    t
  );
})();
var er = function (t) {
  return t instanceof wv ? t : new wv(t);
};
var p_ = [];
var x3 = function (t) {
  t.forEach(function (e) {
    p_.indexOf(e) < 0 && (e(wv, Sv), p_.push(e));
  });
};

export { er, x3 as x3_2 };
