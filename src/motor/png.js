import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Rectangle } from "../../vendor/pixi/Point.js";
import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { DA, assets } from "./recursos.js";
import { kO_2 as kO } from "../dados/fases-e-save.js";
import { ITEMS } from "../dados/itens.js";

async function eV(t) {
  if (typeof DecompressionStream > "u") return null;
  const bytes = new Uint8Array(t),
    dataView = new DataView(t);
  if (bytes.length < 33 || dataView.getUint32(0) !== 2303741511) return null;
  let o = 0,
    s = 0;
  const n = [];
  let r = 8;
  for (; r + 8 <= bytes.length; ) {
    const uint32 = dataView.getUint32(r),
      h = String.fromCharCode(bytes[r + 4], bytes[r + 5], bytes[r + 6], bytes[r + 7]),
      p = bytes.subarray(r + 8, r + 8 + uint32);
    if (h === "IHDR") {
      if (
        ((o = dataView.getUint32(r + 8)),
        (s = dataView.getUint32(r + 12)),
        p[8] !== 8 || p[9] !== 6 || p[12] !== 0)
      )
        return null;
    } else if (h === "IDAT") n.push(p);
    else if (h === "IEND") break;
    r += 12 + uint32;
  }
  if (!o || !s || !n.length) return null;
  const i = new Blob(n).stream().pipeThrough(new DecompressionStream("deflate")),
    bytes2 = new Uint8Array(await new Response(i).arrayBuffer()),
    d = o * 4;
  if (bytes2.length < (d + 1) * s) return null;
  const uint8ClampedArray = new Uint8ClampedArray(d * s);
  let bytes3 = new Uint8Array(d);
  for (let m = 0; m < s; m++) {
    const h = bytes2[m * (d + 1)],
      p = bytes2.subarray(m * (d + 1) + 1, (m + 1) * (d + 1)),
      bytes4 = new Uint8Array(d);
    for (let v = 0; v < d; v++) {
      const g = v >= 4 ? bytes4[v - 4] : 0,
        b = bytes3[v],
        x = v >= 4 ? bytes3[v - 4] : 0;
      let y = p[v];
      switch (h) {
        case 1:
          y += g;
          break;
        case 2:
          y += b;
          break;
        case 3:
          y += (g + b) >> 1;
          break;
        case 4: {
          const M = g + b - x,
            w = Math.abs(M - g),
            C = Math.abs(M - b),
            E = Math.abs(M - x);
          y += w <= C && w <= E ? g : C <= E ? b : x;
          break;
        }
      }
      bytes4[v] = y;
    }
    uint8ClampedArray.set(bytes4, m * d);
    bytes3 = bytes4;
  }
  return new ImageData(uint8ClampedArray, o, s);
}
const aV = "assets/";
class tV {
  constructor(e, a) {
    __publicField(this, "canvas");
    __publicField(this, "frames");
    __publicField(this, "textures");
    __publicField(this, "actions");
    this.canvas = e;
    this.frames = a.frames.map(([s, n, r, i, l, d]) => ({ x: s, y: n, w: r, h: i, ox: l, oy: d }));
    const o = PixiTexture.from(e, true);
    o.source.scaleMode = "nearest";
    this.textures = this.frames.map(
      (frame) =>
        new PixiTexture({
          source: o.source,
          frame: new Rectangle(frame.x, frame.y, frame.w, frame.h),
          defaultAnchor: { x: frame.ox / frame.w, y: frame.oy / frame.h },
        }),
    );
    this.actions = {};
    for (const [key, value] of Object.entries(a.actions))
      this.actions[key] = { delay: Math.max(30, value.delay), dirs: value.dirs };
  }
  action(e) {
    return this.actions[e] ?? this.actions.idle;
  }
}
const jc = new Map();
const oV = 5e3;
const Eh = new Map();
const sV = DA(2);
async function mw(t) {
  try {
    const res = await fetch(t);
    if (res.ok) {
      const a = await eV(await res.arrayBuffer());
      if (a) return a;
    }
  } catch {}
  return nV(t);
}
function nV(t) {
  return new Promise((e, a) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, img.width, img.height);
      canvas.width = canvas.height = 0;
      img.onload = img.onerror = null;
      img.src = "";
      e(imageData);
    };
    img.onerror = () => a(new Error(`No se pudo cargar ${t}`));
    img.src = t;
  });
}
function rV(t) {
  let e = jc.get(t);
  if ((e != null && e.timer && clearTimeout(e.timer), !e)) {
    const o = (async () => {
      const s = aV + t,
        n = s.slice(0, s.lastIndexOf("/") + 1),
        data = await (await fetch(s)).json(),
        [i, l] = await Promise.all([mw(n + data.image), mw(n + data.palette)]);
      return { json: data, indices: i, palettes: l };
    })();
    e = { p: o, timer: null };
    jc.set(t, e);
    o.catch(() => jc.delete(t));
  }
  const a = e;
  a.timer = setTimeout(() => jc.get(t) === a && jc.delete(t), oV);
  return a.p;
}
function C0(t, e) {
  const a = `${t}#${e}`,
    o = Eh.get(a);
  if (o instanceof Promise) return o;
  const s = o == null ? undefined : o.deref();
  if (s) return Promise.resolve(s);
  {
    const n = sV(() =>
      rV(t).then(({ json, indices, palettes }) => {
        const d = Math.min(Math.max(0, e), palettes.height - 1) * 256 * 4,
          data = palettes.data,
          data2 = indices.data,
          imageData = new ImageData(indices.width, indices.height),
          data3 = imageData.data;
        for (let v = 0; v < data2.length; v += 4) {
          if (data2[v + 3] === 0) continue;
          const g = d + data2[v] * 4;
          data3[v] = data[g];
          data3[v + 1] = data[g + 1];
          data3[v + 2] = data[g + 2];
          data3[v + 3] = 255;
        }
        const canvas = document.createElement("canvas");
        canvas.width = imageData.width;
        canvas.height = imageData.height;
        canvas.getContext("2d").putImageData(imageData, 0, 0);
        const f = new tV(canvas, json);
        Eh.set(a, new WeakRef(f));
        return f;
      }),
    );
    Eh.set(a, n);
    n.catch(() => Eh.delete(a));
    return n;
  }
}
const iV = new Set(["창", "양손창"]);
function hw(t, e) {
  var a;
  return !!(
    (a = t.actions[e]) != null &&
    a.dirs.some((dir) =>
      dir.some(([s]) => {
        var n, r;
        return (
          s >= 0 &&
          (((n = t.frames[s]) == null ? undefined : n.w) ?? 0) *
            (((r = t.frames[s]) == null ? undefined : r.h) ?? 0) >
            16
        );
      }),
    )
  );
}
function pw(t) {
  if (!t.weapon) return "attack";
  const [e, a] = iV.has(t.weaponType ?? "") ? ["attack3", "attack2"] : ["attack2", "attack3"];
  return hw(t.weapon, e) || !hw(t.weapon, a) ? e : a;
}
const ZX = new Set(["merchant", "blacksmith", "alchemist"]);
function kP(t) {
  return t.endsWith("_peco") && !assets.manifest.characters.bodies[t] ? t.slice(0, -5) : t;
}
function eJ(t) {
  return Math.min(4, Math.max(0, Math.floor((t - 1) / 20)));
}
const af = (t) => {
  var e;
  return ((e = ITEMS[t]) == null ? undefined : e.wtype) ?? kO(t);
};
const A0 = new Map();
function TP(t, e, a) {
  var i, l;
  const o = `${t}|${e}|${a}`;
  if (A0.has(o)) return A0.get(o);
  const s =
    (l = (i = assets.manifest.equipment) == null ? undefined : i.weapons[t]) == null ? undefined : l[e];
  let n = s == null ? undefined : s[a];
  const r = n ? undefined : af(a);
  if (s && r) {
    for (const [key, value] of Object.entries(s))
      if (af(Number(key)) === r) {
        n = value;
        break;
      }
  }
  A0.set(o, n);
  return n;
}
function aJ(t, e, a, o) {
  var n, r, i;
  const equipment = assets.manifest.equipment;
  return equipment
    ? t === "head"
      ? !!((n = equipment.headgear[o]) != null && n[a])
      : t === "weapon"
        ? !!TP(e, a, o)
        : !!((i = (r = equipment.shields[e]) == null ? undefined : r[a]) != null && i[o])
    : false;
}
function _1(t, e) {
  var a;
  return (a = assets.manifest.characters.bodies[kP(t)]) == null ? undefined : a[e];
}
function zP() {
  return assets.manifest.characters.dyes ?? [];
}
function tJ(t, e) {
  var o;
  const a = ((o = _1(t, e)) == null ? undefined : o.palettes) ?? 1;
  return [
    ...Array(a).keys(),
    ...zP()
      .filter((s) => s.creation)
      .map((s) => s.row),
  ];
}
function oJ(t, e, a) {
  var o;
  return a < (((o = _1(t, e)) == null ? undefined : o.palettes) ?? 1) || zP().some((s) => s.row === a);
}
function lV(t, e) {
  var a;
  return (a = assets.manifest.characters.heads[t]) == null ? undefined : a[String(e)];
}
function sJ(t) {
  return Object.keys(assets.manifest.characters.heads[t] ?? {})
    .map(Number)
    .sort((e, a) => e - a);
}
const fw = ["단검", "검", "도끼"];
function dV(t, e, a, o) {
  var l, d, c, u, m;
  const s = af(a),
    n = o ? ((l = ITEMS[o]) == null ? undefined : l.wtype) : undefined;
  if (!s || !n) return;
  const [r, i] = [s, n].sort((h, p) => fw.indexOf(h) - fw.indexOf(p));
  return (m =
    (u = (c = (d = assets.manifest.equipment) == null ? undefined : d.dual) == null ? undefined : c[t]) ==
    null
      ? undefined
      : u[e]) == null
    ? undefined
    : m[`${r}_${i}`];
}
async function nJ(t, e, a = {}) {
  var v, g;
  const o = _1(t, e.gender),
    s = lV(e.gender, e.hair);
  if (!o || !s) throw new Error(`Apariencia no disponible: ${t} ${e.gender} pelo ${e.hair}`);
  const equipment = assets.manifest.equipment,
    gender = e.gender;
  t = kP(t);
  const i = (b) => (b ? C0(b, 0) : Promise.resolve(undefined)),
    l = [a.headLow, a.headMid, a.headTop],
    carts = assets.manifest.carts ?? [],
    [c, u, m, h, p, ...f] = await Promise.all([
      C0(o.json, e.cloth),
      C0(s.json, e.hairColor),
      i(a.weapon ? (dV(t, gender, a.weapon, a.offhand) ?? TP(t, gender, a.weapon)) : undefined),
      i(
        a.shield
          ? (g =
              (v = equipment == null ? undefined : equipment.shields[t]) == null ? undefined : v[gender]) ==
            null
            ? undefined
            : g[a.shield]
          : undefined,
      ),
      i(a.cart !== undefined ? carts[Math.min(a.cart, carts.length - 1)] : undefined),
      ...l.map((b) => {
        var x;
        return i(
          b
            ? (x = equipment == null ? undefined : equipment.headgear[b]) == null
              ? undefined
              : x[gender]
            : undefined,
        );
      }),
    ]);
  return {
    body: c,
    head: u,
    weapon: m,
    shield: h,
    cart: p,
    weaponType: a.weapon ? af(a.weapon) : undefined,
    headgear: f.filter((b) => !!b),
  };
}

export { C0 as C0_2, ZX, _1 as _1_2, aJ, eJ, kP, lV, nJ, oJ, pw as pw_2, sJ, tJ, zP };
