import { __vitePreload } from "../vite/ajudantes.js";
import { ExtensionType } from "./ObservablePoint.js";
import { PixiTexture } from "./EMPTY.js";
import { Vo } from "./Sprite.js";
import { Si_2 as Si, Zs } from "./pixi-n196.js";
import { Ev_2 as Ev } from "./pixi-n231.js";

const Sg = {
  test(t) {
    return typeof t == "string" && t.startsWith("info face=");
  },
  parse(t) {
    const e = t.match(/^[a-z]+\s+.+$/gm),
      a = {
        info: [],
        common: [],
        page: [],
        char: [],
        chars: [],
        kerning: [],
        kernings: [],
        distanceField: [],
      };
    for (const u in e) {
      const m = e[u].match(/^[a-z]+/gm)[0],
        h = e[u].match(/[a-zA-Z]+=([^\s"']+|"([^"]*)")/gm),
        p = {};
      for (const f in h) {
        const v = h[f].split("="),
          g = v[0],
          b = v[1].replace(/"/gm, ""),
          x = parseFloat(b),
          y = isNaN(x) ? b : x;
        p[g] = y;
      }
      a[m].push(p);
    }
    const o = {
        chars: {},
        pages: [],
        lineHeight: 0,
        fontSize: 0,
        fontFamily: "",
        distanceField: null,
        baseLineOffset: 0,
      },
      [s] = a.info,
      [n] = a.common,
      [r] = a.distanceField ?? [];
    (r && (o.distanceField = { range: parseInt(r.distanceRange, 10), type: r.fieldType }),
      (o.fontSize = parseInt(s.size, 10)),
      (o.fontFamily = s.face),
      (o.lineHeight = parseInt(n.lineHeight, 10)));
    const i = a.page;
    for (let u = 0; u < i.length; u++) o.pages.push({ id: parseInt(i[u].id, 10) || 0, file: i[u].file });
    const l = {};
    o.baseLineOffset = n.base === void 0 ? 0 : o.lineHeight - parseInt(n.base, 10);
    const d = a.char;
    for (let u = 0; u < d.length; u++) {
      const m = d[u],
        h = parseInt(m.id, 10);
      let p = m.letter ?? m.char ?? String.fromCharCode(h);
      (p === "space" && (p = " "),
        (l[h] = p),
        (o.chars[p] = {
          id: h,
          page: parseInt(m.page, 10) || 0,
          x: parseInt(m.x, 10),
          y: parseInt(m.y, 10),
          width: parseInt(m.width, 10),
          height: parseInt(m.height, 10),
          xOffset: parseInt(m.xoffset, 10),
          yOffset: parseInt(m.yoffset, 10),
          xAdvance: parseInt(m.xadvance, 10),
          kerning: {},
        }));
    }
    const c = a.kerning || [];
    for (let u = 0; u < c.length; u++) {
      const m = parseInt(c[u].first, 10),
        h = parseInt(c[u].second, 10),
        p = parseInt(c[u].amount, 10);
      o.chars[l[h]] && (o.chars[l[h]].kerning[l[m]] = p);
    }
    return o;
  },
};
const z_ = {
  test(t) {
    const e = t;
    return (
      typeof e != "string" &&
      "getElementsByTagName" in e &&
      e.getElementsByTagName("page").length &&
      e.getElementsByTagName("info")[0].getAttribute("face") !== null
    );
  },
  parse(t) {
    const e = {
        chars: {},
        pages: [],
        lineHeight: 0,
        fontSize: 0,
        fontFamily: "",
        distanceField: null,
        baseLineOffset: 0,
      },
      a = t.getElementsByTagName("info")[0],
      o = t.getElementsByTagName("common")[0],
      s = t.getElementsByTagName("distanceField")[0];
    s &&
      (e.distanceField = {
        type: s.getAttribute("fieldType"),
        range: parseInt(s.getAttribute("distanceRange"), 10),
      });
    const n = t.getElementsByTagName("page"),
      r = t.getElementsByTagName("char"),
      i = t.getElementsByTagName("kerning");
    ((e.fontSize = parseInt(a.getAttribute("size"), 10)),
      (e.fontFamily = a.getAttribute("face")),
      (e.lineHeight = parseInt(o.getAttribute("lineHeight"), 10)));
    for (let c = 0; c < n.length; c++)
      e.pages.push({ id: parseInt(n[c].getAttribute("id"), 10) || 0, file: n[c].getAttribute("file") });
    const l = {},
      d = o.getAttribute("base");
    e.baseLineOffset = d === null ? 0 : e.lineHeight - parseInt(d, 10);
    for (let c = 0; c < r.length; c++) {
      const u = r[c],
        m = parseInt(u.getAttribute("id"), 10);
      let h = u.getAttribute("letter") ?? u.getAttribute("char") ?? String.fromCharCode(m);
      (h === "space" && (h = " "),
        (l[m] = h),
        (e.chars[h] = {
          id: m,
          page: parseInt(u.getAttribute("page"), 10) || 0,
          x: parseInt(u.getAttribute("x"), 10),
          y: parseInt(u.getAttribute("y"), 10),
          width: parseInt(u.getAttribute("width"), 10),
          height: parseInt(u.getAttribute("height"), 10),
          xOffset: parseInt(u.getAttribute("xoffset"), 10),
          yOffset: parseInt(u.getAttribute("yoffset"), 10),
          xAdvance: parseInt(u.getAttribute("xadvance"), 10),
          kerning: {},
        }));
    }
    for (let c = 0; c < i.length; c++) {
      const u = parseInt(i[c].getAttribute("first"), 10),
        m = parseInt(i[c].getAttribute("second"), 10),
        h = parseInt(i[c].getAttribute("amount"), 10);
      e.chars[l[m]] && (e.chars[l[m]].kerning[l[u]] = h);
    }
    return e;
  },
};
const R_ = {
  test(t) {
    return typeof t == "string" && t.match(/<font(\s|>)/) ? z_.test(Vo.get().parseXML(t)) : !1;
  },
  parse(t) {
    return z_.parse(Vo.get().parseXML(t));
  },
};
const Zz = [".xml", ".fnt"];
const eR = {
  extension: { type: ExtensionType.CacheParser, name: "cacheBitmapFont" },
  test: (t) =>
    !!(t != null && t.pages) &&
    !!(t != null && t.chars) &&
    typeof (t == null ? void 0 : t.fontFamily) == "string" &&
    t.fontFamily !== "",
  getCacheableAssets(t, e) {
    const a = {};
    return (
      t.forEach((o) => {
        ((a[o] = e), (a[`${o}-bitmap`] = e));
      }),
      (a[`${e.fontFamily}-bitmap`] = e),
      a
    );
  },
};
const aR = {
  extension: { type: ExtensionType.LoadParser, priority: Si.Normal },
  name: "loadBitmapFont",
  id: "bitmap-font",
  test(t) {
    return Zz.includes(Zs.extname(t).toLowerCase());
  },
  async testParse(t) {
    return Sg.test(t) || R_.test(t);
  },
  async parse(t, e, a) {
    const o = Sg.test(t) ? Sg.parse(t) : R_.parse(t),
      { src: s } = e,
      { pages: n } = o,
      r = [],
      i = o.distanceField
        ? {
            scaleMode: "linear",
            alphaMode: "premultiply-alpha-on-upload",
            autoGenerateMipmaps: !1,
            resolution: 1,
          }
        : {};
    for (let m = 0; m < n.length; ++m) {
      const h = n[m].file;
      let p = Zs.join(Zs.dirname(s), h);
      ((p = Ev(p, s)), r.push({ src: p, data: i }));
    }
    const [l, { BitmapFont: d }] = await Promise.all([
        a.load(r),
        __vitePreload(() => import("./BitmapFont.js"), [], import.meta.url),
      ]),
      c = r.map((m) => l[m.src]);
    return new d({ data: o, textures: c }, s);
  },
  async load(t, e) {
    return await (await Vo.get().fetch(t)).text();
  },
  async unload(t, e, a) {
    (await Promise.all(t.pages.map((o) => a.unload(o.texture.source._sourceOrigin))), t.destroy());
  },
};
class tR {
  constructor(e, a = !1) {
    ((this._loader = e),
      (this._assetList = []),
      (this._isLoading = !1),
      (this._maxConcurrent = 1),
      (this.verbose = a));
  }
  add(e) {
    (e.forEach((a) => {
      this._assetList.push(a);
    }),
      this.verbose && console.log("[BackgroundLoader] assets: ", this._assetList),
      this._isActive && !this._isLoading && this._next());
  }
  async _next() {
    if (this._assetList.length && this._isActive) {
      this._isLoading = !0;
      const e = [],
        a = Math.min(this._assetList.length, this._maxConcurrent);
      for (let o = 0; o < a; o++) e.push(this._assetList.pop());
      (await this._loader.load(e), (this._isLoading = !1), this._next());
    }
  }
  get active() {
    return this._isActive;
  }
  set active(e) {
    this._isActive !== e && ((this._isActive = e), e && !this._isLoading && this._next());
  }
}
const oR = {
  extension: { type: ExtensionType.CacheParser, name: "cacheTextureArray" },
  test: (t) => Array.isArray(t) && t.every((e) => e instanceof PixiTexture),
  getCacheableAssets: (t, e) => {
    const a = {};
    return (
      t.forEach((o) => {
        e.forEach((s, n) => {
          a[o + (n === 0 ? "" : n + 1)] = s;
        });
      }),
      a
    );
  },
};
async function sA(t) {
  if ("Image" in globalThis)
    return new Promise((e) => {
      const a = new Image();
      ((a.onload = () => {
        e(!0);
      }),
        (a.onerror = () => {
          e(!1);
        }),
        (a.src = t));
    });
  if ("createImageBitmap" in globalThis && "fetch" in globalThis) {
    try {
      const e = await (await fetch(t)).blob();
      await createImageBitmap(e);
    } catch {
      return !1;
    }
    return !0;
  }
  return !1;
}
const sR = {
  extension: { type: ExtensionType.DetectionParser, priority: 1 },
  test: async () =>
    sA(
      "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=",
    ),
  add: async (t) => [...t, "avif"],
  remove: async (t) => t.filter((e) => e !== "avif"),
};
const q_ = ["png", "jpg", "jpeg"];
const nR = {
  extension: { type: ExtensionType.DetectionParser, priority: -1 },
  test: () => Promise.resolve(!0),
  add: async (t) => [...t, ...q_],
  remove: async (t) => t.filter((e) => !q_.includes(e)),
};
const rR = "WorkerGlobalScope" in globalThis && globalThis instanceof globalThis.WorkerGlobalScope;
function vf(t) {
  return rR ? !1 : document.createElement("video").canPlayType(t) !== "";
}
const iR = {
  extension: { type: ExtensionType.DetectionParser, priority: 0 },
  test: async () => vf("video/mp4"),
  add: async (t) => [...t, "mp4", "m4v"],
  remove: async (t) => t.filter((e) => e !== "mp4" && e !== "m4v"),
};
const lR = {
  extension: { type: ExtensionType.DetectionParser, priority: 0 },
  test: async () => vf("video/ogg"),
  add: async (t) => [...t, "ogv"],
  remove: async (t) => t.filter((e) => e !== "ogv"),
};
const dR = {
  extension: { type: ExtensionType.DetectionParser, priority: 0 },
  test: async () => vf("video/webm"),
  add: async (t) => [...t, "webm"],
  remove: async (t) => t.filter((e) => e !== "webm"),
};
const cR = {
  extension: { type: ExtensionType.DetectionParser, priority: 0 },
  test: async () => sA("data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA="),
  add: async (t) => [...t, "webp"],
  remove: async (t) => t.filter((e) => e !== "webp"),
};

export { aR, cR, dR, eR as eR_2, iR, lR as lR_2, nR, oR, sR, tR, vf };
