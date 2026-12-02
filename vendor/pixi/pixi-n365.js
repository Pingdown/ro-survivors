import { qt_2 as qt } from "./pixi-n110.js";
import { Bp_2 as Bp, In, Zs } from "./pixi-n196.js";

const nA = class pp {
  constructor() {
    ((this.loadOptions = { ...pp.defaultOptions }),
      (this._parsers = []),
      (this._parsersValidated = !1),
      (this.parsers = new Proxy(this._parsers, {
        set: (e, a, o) => ((this._parsersValidated = !1), (e[a] = o), !0),
      })),
      (this.promiseCache = {}));
  }
  reset() {
    ((this._parsersValidated = !1), (this.promiseCache = {}));
  }
  _getLoadPromiseAndParser(e, a) {
    const o = { promise: null, parser: null };
    return (
      (o.promise = (async () => {
        var r, i;
        let s = null,
          n = null;
        if (
          ((a.parser || a.loadParser) &&
            ((n = this._parserHash[a.parser || a.loadParser]),
            a.loadParser && qt(`[Assets] "loadParser" is deprecated, use "parser" instead for ${e}`),
            n ||
              qt(
                `[Assets] specified load parser "${a.parser || a.loadParser}" not found while loading ${e}`,
              )),
          !n)
        ) {
          for (let l = 0; l < this.parsers.length; l++) {
            const d = this.parsers[l];
            if (d.load && (r = d.test) != null && r.call(d, e, a, this)) {
              n = d;
              break;
            }
          }
          if (!n)
            return (
              qt(
                `[Assets] ${e} could not be loaded as we don't know how to parse it, ensure the correct parser has been added`,
              ),
              null
            );
        }
        ((s = await n.load(e, a, this)), (o.parser = n));
        for (let l = 0; l < this.parsers.length; l++) {
          const d = this.parsers[l];
          d.parse &&
            d.parse &&
            (await ((i = d.testParse) == null ? void 0 : i.call(d, s, a, this))) &&
            ((s = (await d.parse(s, a, this)) || s), (o.parser = d));
        }
        return s;
      })()),
      o
    );
  }
  async load(e, a) {
    this._parsersValidated || this._validateParsers();
    const o =
        typeof a == "function"
          ? { ...pp.defaultOptions, ...this.loadOptions, onProgress: a }
          : { ...pp.defaultOptions, ...this.loadOptions, ...(a || {}) },
      { onProgress: s, onError: n, strategy: r, retryCount: i, retryDelay: l } = o;
    let d = 0;
    const c = {},
      u = Bp(e),
      m = In(e, (f) => ({ alias: [f], src: f, data: {} })),
      h = m.reduce((f, v) => f + (v.progressSize || 1), 0),
      p = m.map(async (f) => {
        const v = Zs.toAbsolute(f.src);
        c[f.src] ||
          (await this._loadAssetWithRetry(
            v,
            f,
            { onProgress: s, onError: n, strategy: r, retryCount: i, retryDelay: l },
            c,
          ),
          (d += f.progressSize || 1),
          s && s(d / h));
      });
    return (await Promise.all(p), u ? c[m[0].src] : c);
  }
  async unload(e) {
    const o = In(e, (s) => ({ alias: [s], src: s })).map(async (s) => {
      var i, l;
      const n = Zs.toAbsolute(s.src),
        r = this.promiseCache[n];
      if (r) {
        const d = await r.promise;
        (delete this.promiseCache[n],
          await ((l = (i = r.parser) == null ? void 0 : i.unload) == null ? void 0 : l.call(i, d, s, this)));
      }
    });
    await Promise.all(o);
  }
  _validateParsers() {
    ((this._parsersValidated = !0),
      (this._parserHash = this._parsers
        .filter((e) => e.name || e.id)
        .reduce(
          (e, a) => (
            !a.name && !a.id
              ? qt("[Assets] parser should have an id")
              : (e[a.name] || e[a.id]) && qt(`[Assets] parser id conflict "${a.id}"`),
            (e[a.name] = a),
            a.id && (e[a.id] = a),
            e
          ),
          {},
        )));
  }
  async _loadAssetWithRetry(e, a, o, s) {
    let n = 0;
    const { onError: r, strategy: i, retryCount: l, retryDelay: d } = o,
      c = (u) => new Promise((m) => setTimeout(m, u));
    for (;;)
      try {
        (this.promiseCache[e] || (this.promiseCache[e] = this._getLoadPromiseAndParser(e, a)),
          (s[a.src] = await this.promiseCache[e].promise));
        return;
      } catch (u) {
        (delete this.promiseCache[e], delete s[a.src], n++);
        const m = i !== "retry" || n > l;
        if (i === "retry" && !m) {
          (r && r(u, a), await c(d));
          continue;
        }
        if (i === "skip") {
          r && r(u, a);
          return;
        }
        r && r(u, a);
        const h = new Error(`[Loader.load] Failed to load ${e}.
${u}`);
        throw (u instanceof Error && u.stack && (h.stack = u.stack), h);
      }
  }
};
nA.defaultOptions = {
  onProgress: void 0,
  onError: void 0,
  strategy: "throw",
  retryCount: 3,
  retryDelay: 250,
};
let uR = nA;

export { uR };
