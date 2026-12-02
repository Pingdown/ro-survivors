function J5(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var eg = { exports: {} };
var t_;
function Q5() {
  return (
    t_ ||
      ((t_ = 1),
      (function (t) {
        var e = Object.prototype.hasOwnProperty,
          a = "~";
        function o() {}
        Object.create && ((o.prototype = Object.create(null)), new o().__proto__ || (a = !1));
        function s(l, d, c) {
          ((this.fn = l), (this.context = d), (this.once = c || !1));
        }
        function n(l, d, c, u, m) {
          if (typeof c != "function") throw new TypeError("The listener must be a function");
          var h = new s(c, u || l, m),
            p = a ? a + d : d;
          return (
            l._events[p]
              ? l._events[p].fn
                ? (l._events[p] = [l._events[p], h])
                : l._events[p].push(h)
              : ((l._events[p] = h), l._eventsCount++),
            l
          );
        }
        function r(l, d) {
          --l._eventsCount === 0 ? (l._events = new o()) : delete l._events[d];
        }
        function i() {
          ((this._events = new o()), (this._eventsCount = 0));
        }
        ((i.prototype.eventNames = function () {
          var d = [],
            c,
            u;
          if (this._eventsCount === 0) return d;
          for (u in (c = this._events)) e.call(c, u) && d.push(a ? u.slice(1) : u);
          return Object.getOwnPropertySymbols ? d.concat(Object.getOwnPropertySymbols(c)) : d;
        }),
          (i.prototype.listeners = function (d) {
            var c = a ? a + d : d,
              u = this._events[c];
            if (!u) return [];
            if (u.fn) return [u.fn];
            for (var m = 0, h = u.length, p = new Array(h); m < h; m++) p[m] = u[m].fn;
            return p;
          }),
          (i.prototype.listenerCount = function (d) {
            var c = a ? a + d : d,
              u = this._events[c];
            return u ? (u.fn ? 1 : u.length) : 0;
          }),
          (i.prototype.emit = function (d, c, u, m, h, p) {
            var f = a ? a + d : d;
            if (!this._events[f]) return !1;
            var v = this._events[f],
              g = arguments.length,
              b,
              x;
            if (v.fn) {
              switch ((v.once && this.removeListener(d, v.fn, void 0, !0), g)) {
                case 1:
                  return (v.fn.call(v.context), !0);
                case 2:
                  return (v.fn.call(v.context, c), !0);
                case 3:
                  return (v.fn.call(v.context, c, u), !0);
                case 4:
                  return (v.fn.call(v.context, c, u, m), !0);
                case 5:
                  return (v.fn.call(v.context, c, u, m, h), !0);
                case 6:
                  return (v.fn.call(v.context, c, u, m, h, p), !0);
              }
              for (x = 1, b = new Array(g - 1); x < g; x++) b[x - 1] = arguments[x];
              v.fn.apply(v.context, b);
            } else {
              var y = v.length,
                M;
              for (x = 0; x < y; x++)
                switch ((v[x].once && this.removeListener(d, v[x].fn, void 0, !0), g)) {
                  case 1:
                    v[x].fn.call(v[x].context);
                    break;
                  case 2:
                    v[x].fn.call(v[x].context, c);
                    break;
                  case 3:
                    v[x].fn.call(v[x].context, c, u);
                    break;
                  case 4:
                    v[x].fn.call(v[x].context, c, u, m);
                    break;
                  default:
                    if (!b) for (M = 1, b = new Array(g - 1); M < g; M++) b[M - 1] = arguments[M];
                    v[x].fn.apply(v[x].context, b);
                }
            }
            return !0;
          }),
          (i.prototype.on = function (d, c, u) {
            return n(this, d, c, u, !1);
          }),
          (i.prototype.once = function (d, c, u) {
            return n(this, d, c, u, !0);
          }),
          (i.prototype.removeListener = function (d, c, u, m) {
            var h = a ? a + d : d;
            if (!this._events[h]) return this;
            if (!c) return (r(this, h), this);
            var p = this._events[h];
            if (p.fn) p.fn === c && (!m || p.once) && (!u || p.context === u) && r(this, h);
            else {
              for (var f = 0, v = [], g = p.length; f < g; f++)
                (p[f].fn !== c || (m && !p[f].once) || (u && p[f].context !== u)) && v.push(p[f]);
              v.length ? (this._events[h] = v.length === 1 ? v[0] : v) : r(this, h);
            }
            return this;
          }),
          (i.prototype.removeAllListeners = function (d) {
            var c;
            return (
              d
                ? ((c = a ? a + d : d), this._events[c] && r(this, c))
                : ((this._events = new o()), (this._eventsCount = 0)),
              this
            );
          }),
          (i.prototype.off = i.prototype.removeListener),
          (i.prototype.addListener = i.prototype.on),
          (i.prefixed = a),
          (i.EventEmitter = i),
          (t.exports = i));
      })(eg)),
    eg.exports
  );
}
var Z5 = Q5();
const Gr = J5(Z5);

export { Gr as Gr_2 };
