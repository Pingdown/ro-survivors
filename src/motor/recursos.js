import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Rectangle, St } from "../../vendor/pixi/Point.js";
import { Ds_2 as Ds, PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Qs_2 as Qs } from "../../vendor/pixi/pixi-n588.js";
import { YL } from "../i18n/nomes-de-itens.pt.js";
import { XL } from "../i18n/nomes-de-itens.ja.js";
import { JL } from "../i18n/nomes-de-itens.zh.js";
import { By, Ku, RA, TA, _f_2 as _f, qA, sD, settings } from "../config/preferencias.js";

var px = { commit: "7e733d390" };
const Ys = "assets/";
const nD = /^(ui|npc|chest)_/;
const rD = /^fx_/;
const Uv = new Ds({ width: 1, height: 1, label: "sheet-pending" });
const iD = (t) => t === Uv;
const Tu = Object.assign(document.createElement("canvas"), { width: 1, height: 1 });
const xf = new WeakMap();
const Rr = new Set();
const fp = new Map();
const gp = (t) => xf.has(t);
const zu = (t) => Rr.has(t);
const lD = () => [...Rr];
function LA(t) {
  if (!xf.has(t) || Rr.has(t) || fp.has(t)) return;
  const resource = t.resource;
  t.resource = Tu;
  Rr.add(t);
  if (typeof ImageBitmap < "u" && resource instanceof ImageBitmap) {
    resource.close();
  }
}
function dD(t) {
  const e = xf.get(t);
  if (!e || !Rr.has(t)) return Promise.resolve();
  let a = fp.get(t);
  if (!a) {
    a = fetch(e)
      .then((o) => o.blob())
      .then((o) => createImageBitmap(o))
      .then((o) => {
        if (!Rr.has(t) || t.destroyed) return o.close();
        t.resource = o;
        Rr.delete(t);
      })
      .finally(() => fp.delete(t));
    fp.set(t, a);
  }
  return a;
}
function Wv(t) {
  const e = Qs.cache.has(t) ? Qs.get(t) : null;
  if (e) {
    Rr.delete(e.source);
  }
  const a = e == null ? undefined : e.source.resource,
    o = Qs.unload(t).then(() => {
      if (typeof ImageBitmap < "u" && a instanceof ImageBitmap) {
        a.close();
      }
      if (vp.get(t) === o) {
        vp.delete(t);
      }
    });
  vp.set(t, o);
}
const vp = new Map();
let bp = null;
function UY(t) {
  bp = t;
}
function DA(t) {
  let e = 0;
  const a = [];
  return (o) =>
    new Promise((s) => {
      if (e < t) {
        e++;
        s();
      } else {
        a.push(s);
      }
    })
      .then(o)
      .finally(() => {
        const s = a.shift();
        if (s) {
          s();
        } else {
          e--;
        }
      });
}
const cD = DA(4);
function si(t, e = false) {
  const a = vp.get(t),
    o = a ? a.then(() => Qs.load(t)) : Qs.load(t);
  return e ? o.then((s) => (xf.set(s.source, t), s)) : o;
}
class fx {
  constructor(e, a, o) {
    __publicField(this, "id");
    __publicField(this, "actions", {});
    __publicField(this, "url");
    __publicField(this, "frames");
    __publicField(this, "loading", null);
    __publicField(this, "loaded");
    this.id = e;
    let s = Uv;
    if (typeof a == "string") {
      this.url = a;
    } else {
      a.source.scaleMode = "nearest";
      s = a.source;
    }
    this.loaded = !this.url;
    const n = (this.frames = o.frames.map(
      ([r, i, l, d, c, u, m = 1, h = 0]) =>
        new PixiTexture({
          source: s,
          frame: new Rectangle(r, i, l, d),
          orig: new Rectangle(0, 0, l * m, d * m),
          rotate: h ? St.MIRROR_HORIZONTAL : 0,
          defaultAnchor: { x: c / l, y: u / d },
        }),
    ));
    for (const [key, value] of Object.entries(o.actions)) {
      const l = {};
      for (const [key2, value2] of Object.entries(value.sounds)) l[Number(key2)] = value2;
      this.actions[key] = {
        delay: Math.max(30, value.delay),
        dirs: value.dirs.map((dir) => dir.map((c) => n[c])),
        sounds: l,
      };
    }
  }
  load() {
    if (this.loaded || !this.url) return Promise.resolve();
    const url = this.url;
    if (!(this.loading || bp == null)) {
      bp(this.id);
    }
    this.loading ??
      (this.loading = cD(() => si(url, !rD.test(this.id))).then(
        (a) => {
          a.source.scaleMode = "nearest";
          for (const frame of this.frames) {
            frame.source = a.source;
            frame.updateUvs();
          }
          this.loaded = true;
        },
        (a) => {
          this.loading = null;
          console.warn(a);
        },
      ));
    return this.loading;
  }
  get lazySource() {
    var e;
    return this.url && this.loaded ? (((e = this.frames[0]) == null ? undefined : e.source) ?? null) : null;
  }
  get pixels() {
    var a;
    if (this.url && !this.loaded) return 0;
    const e = (a = this.frames[0]) == null ? undefined : a.source;
    return e && !Rr.has(e) ? e.pixelWidth * e.pixelHeight : 0;
  }
  unload() {
    if (!(!this.url || !this.loaded)) {
      for (const frame of this.frames) {
        frame.source = Uv;
        frame.updateUvs();
      }
      this.loaded = false;
      this.loading = null;
      Wv(this.url);
    }
  }
  action(e) {
    return this.actions[e] ?? this.actions.idle ?? Object.values(this.actions)[0];
  }
}
class uD {
  constructor() {
    __publicField(this, "manifest");
    __publicField(this, "sheets", new Map());
    __publicField(this, "icons", new Map());
    __publicField(this, "iconTextures", new Map());
    __publicField(this, "itemTextures", new Map());
    __publicField(this, "sounds", new Map());
    __publicField(this, "bgm", new Map());
    __publicField(this, "maps", new Map());
    __publicField(this, "strs", new Map());
    __publicField(this, "fxTextures", new Map());
    __publicField(this, "mapLoads", new Map());
    __publicField(this, "mapUrls", new Map());
  }
  str(e) {
    const a = this.strs.get(e);
    if (a) {
      if (!a.data.ready && !a.loading) {
        const urls = a.urls;
        a.loading = Promise.all(urls.map((s) => Promise.all(s.map((n) => si(n)))))
          .then((s) => {
            s.forEach((n, r) => (a.data.layers[r].tex = n));
            a.data.ready = true;
          })
          .catch((s) => console.warn(s))
          .finally(() => {
            if (!a.data.ready) {
              a.loading = null;
            }
          });
      }
      return a.data;
    }
  }
  async load(e) {
    const a = typeof px > "u" ? "" : `?v=${px.commit}`;
    this.manifest = await (await fetch(`${Ys}manifest.json${a}`)).json();
    const manifest = this.manifest;
    for (const [key, value] of Object.entries(manifest.icons)) this.icons.set(key, Ys + value);
    for (const [key, value] of Object.entries(manifest.sounds)) this.sounds.set(key, Ys + value);
    for (const [key, value] of Object.entries(manifest.bgm)) this.bgm.set(key, Ys + value);
    const entries = Object.entries(manifest.items ?? {}),
      entries2 = Object.entries(manifest.str ?? {}),
      entries3 = Object.entries(manifest.fxTextures ?? {}),
      keys = Object.keys(manifest.sprites),
      l = this.icons.size + entries.length + entries2.length + entries3.length + keys.length;
    let d = 0;
    const c = () => (e == null ? undefined : e(Math.min(1, ++d / l)));
    await Promise.all([
      ...[...this.icons].map(async ([u, m]) => {
        const h = await Qs.load(m);
        h.source.scaleMode = "nearest";
        this.iconTextures.set(u, h);
        c();
      }),
      ...entries.map(async ([u, m]) => {
        const h = await Qs.load(Ys + m.icon);
        h.source.scaleMode = "nearest";
        this.itemTextures.set(Number(u), h);
        c();
      }),
      ...entries2.map(async ([u, m]) => {
        const h = Ys + m,
          p = h.slice(0, h.lastIndexOf("/") + 1),
          data = await (await fetch(h)).json(),
          v = data.layers.map((layer) => ({ keys: layer.keys, frames: layer.tex.length, tex: [] }));
        this.strs.set(u, {
          data: { fps: data.fps, layers: v, ready: false },
          urls: data.layers.map((layer) => layer.tex.map((b) => p + b)),
          loading: null,
        });
        c();
      }),
      ...entries3.map(async ([u, m]) => {
        this.fxTextures.set(u, await Qs.load(Ys + m));
        c();
      }),
      ...keys.map(async (u) => {
        const m = Ys + manifest.sprites[u],
          data = await (await fetch(m)).json(),
          p = m.slice(0, m.lastIndexOf("/") + 1);
        if (nD.test(u)) {
          this.sheets.set(u, new fx(u, await Qs.load(p + data.image), data));
        } else {
          this.sheets.set(u, new fx(u, p + data.image, data));
        }
        c();
      }),
    ]);
  }
  loadMap(e) {
    let a = this.mapLoads.get(e);
    return a || ((a = this.fetchMap(e)), this.mapLoads.set(e, a), a.catch(() => this.mapLoads.delete(e)), a);
  }
  async mapFiles(e, a) {
    var d, c, u;
    const o = this.manifest.maps[e];
    if (!o || this.mapLoads.has(e)) return [];
    const href = new URL(Ys + o, location.href).href,
      n = href.slice(0, href.lastIndexOf("/") + 1),
      r = (m) => fetch(m, { signal: a, priority: "low" }),
      data = await (await r(href)).json(),
      l = [
        data.atlas,
        data.shadow,
        data.light,
        data.cells,
        data.heights,
        data.walls,
        data.minimap,
        (d = data.collision) == null ? undefined : d.file,
        (c = data.altitude) == null ? undefined : c.file,
      ];
    for (const m of data.themes ?? []) l.push(m.cells);
    if (data.models) {
      const data2 = await (await r(n + data.models)).json();
      l.push(
        "models.bin",
        ...data2.textures,
        ...Array.from(
          { length: ((u = data2.water) == null ? undefined : u.frames) ?? 0 },
          (h, p) => `water/w${p}.jpg`,
        ),
      );
      for (const [key, value] of Object.entries(data2.themeWater ?? {}))
        l.push(...Array.from({ length: value.frames }, (f, v) => `water_${key}/w${v}.jpg`));
    }
    if (data.ambient) {
      l.push(...(await (await r(n + data.ambient)).json()).files);
    }
    return l.filter((m) => !!m).map((m) => n + m);
  }
  async warmMap(e, a) {
    for (const o of await this.mapFiles(e, a))
      await (await fetch(o, { signal: a, priority: "low" })).arrayBuffer();
  }
  async fetchMap(e) {
    var o;
    const a = this.manifest.maps[e];
    if (!a) throw new Error(`Mapa no extraído: ${e}`);
    {
      const s = Ys + a,
        n = s.slice(0, s.lastIndexOf("/") + 1),
        data = await (await fetch(s)).json(),
        [i, l, d, c, u, m] = await Promise.all([
          si(n + data.atlas, true),
          si(n + data.shadow, true),
          si(n + data.light, true),
          fetch(n + data.cells).then((g) => g.arrayBuffer()),
          fetch(n + data.heights).then((g) => g.arrayBuffer()),
          fetch(n + data.walls).then((g) => g.arrayBuffer()),
        ]),
        h = [n + data.atlas, n + data.shadow, n + data.light];
      let p = null;
      if (data.models) {
        const data2 = await (await fetch(n + data.models)).json(),
          [b, x] = await Promise.all([
            fetch(n + "models.bin").then((C) => C.arrayBuffer()),
            Promise.all(data2.textures.map((texture) => si(n + texture, true))),
          ]),
          y = ((o = data2.water) == null ? undefined : o.frames) ?? 0,
          M = await Promise.all(Array.from({ length: y }, (C, E) => si(`${n}water/w${E}.jpg`, true)));
        let w;
        if (data2.themeWater) {
          w = {};
          for (const [key, value] of Object.entries(data2.themeWater)) {
            const A = Array.from({ length: value.frames }, (S, k) => `${n}water_${key}/w${k}.jpg`);
            w[key] = { ...value, frames: await Promise.all(A.map((S) => si(S, true))) };
            h.push(...A);
          }
        }
        p = { ...data2, textures: x, waterTextures: M, themeWater: w, data: new Float32Array(b) };
        h.push(
          ...data2.textures.map((texture) => n + texture),
          ...Array.from({ length: y }, (C, E) => `${n}water/w${E}.jpg`),
        );
      }
      let f = null;
      if (data.ambient) {
        const data2 = await (await fetch(n + data.ambient)).json();
        f = {
          ids: data2.files.map((file, y) => {
            const M = `amb_${e}_${y}`;
            this.sounds.set(M, n + file);
            return M;
          }),
          emitters: data2.emitters,
        };
      }
      const v = await Promise.all(
        (data.themes ?? []).map(async (g) => ({
          id: g.id,
          cells: new Float32Array(await (await fetch(n + g.cells)).arrayBuffer()),
        })),
      );
      this.maps.set(e, {
        themes: v,
        ambient: f,
        minimap: data.minimap ? n + data.minimap : null,
        walk: data.collision
          ? {
              w: data.collision.w,
              h: data.collision.h,
              mask: new Uint8Array(await (await fetch(n + data.collision.file)).arrayBuffer()),
            }
          : null,
        altitude: data.altitude
          ? {
              w: data.altitude.w,
              h: data.altitude.h,
              heights: new Float32Array(await (await fetch(n + data.altitude.file)).arrayBuffer()),
            }
          : null,
        warps: data.warps ?? [],
        start: data.start ?? null,
        center: data.center ?? null,
        fires: data.fires ?? [],
        lights: data.lights ?? [],
        models: p,
        name: e,
        width: data.width,
        height: data.height,
        lightmapCell: data.lightmapCell,
        atlas: i,
        shadow: l,
        light: d,
        cells: new Float32Array(c),
        heights: new Float32Array(u),
        walls: new Float32Array(m),
        zoom: data.zoom ?? 10,
        effects: data.effects ?? [],
      });
      this.mapUrls.set(e, h);
      return this.maps.get(e);
    }
  }
  sheet(e) {
    const a = this.sheets.get(e);
    if (!a) throw new Error(`Sprite no extraído: ${e}`);
    if (!a.loaded) {
      a.load();
    }
    return a;
  }
  sheetInfo(e) {
    return this.sheets.get(e);
  }
  loadSheets(e) {
    const a = [];
    for (const o of e) {
      const s = this.sheets.get(o);
      if (s && !s.loaded) {
        a.push(s.load());
      }
    }
    return Promise.all(a).then(() => {});
  }
  parkMap(e) {
    var s, n, r;
    const a = this.maps.get(e);
    if (!a) return;
    const o = [
      a.atlas,
      a.shadow,
      a.light,
      ...(((s = a.models) == null ? undefined : s.textures) ?? []),
      ...(((n = a.models) == null ? undefined : n.waterTextures) ?? []),
    ];
    for (const value of Object.values(((r = a.models) == null ? undefined : r.themeWater) ?? {}))
      o.push(...value.frames);
    for (const i of o) LA(i.source);
  }
  releaseScene(e) {
    for (const a of this.sheets.values()) a.unload();
    for (const a of this.strs.values())
      if (a.data.ready) {
        a.data.ready = false;
        a.loading = null;
        for (const layer of a.data.layers) layer.tex = [];
        for (const url of a.urls.flat()) Wv(url);
      }
    for (const [a, o] of this.mapUrls)
      if (!e.includes(a) && this.maps.has(a)) {
        for (const s of o) Wv(s);
        this.maps.delete(a);
        this.mapLoads.delete(a);
        this.mapUrls.delete(a);
      }
  }
}
const assets = new uD();
const Op = (t) =>
  settings.lang === "pt-BR"
    ? (YL[t] ?? t)
    : settings.lang === "ja"
      ? (XL[t] ?? t)
      : settings.lang === "zh-TW"
        ? (JL[t] ?? t)
        : t;
function itemName(t) {
  var a, o;
  const e = (o = (a = assets.manifest.items) == null ? undefined : a[t]) == null ? undefined : o.name;
  return e ? Op(e) : "#" + t;
}
function WY(t, e) {
  return e
    ? settings.lang === "zh-TW"
      ? `${Op(e)}${itemName(t)}`
      : `${itemName(t)}${settings.lang === "ja" ? "" : " "}${Op(e)}`
    : itemName(t);
}
function itemIconUrl(t) {
  var e, a;
  return (
    Ys + (((a = (e = assets.manifest.items) == null ? undefined : e[t]) == null ? undefined : a.icon) ?? "")
  );
}
function $Y(t) {
  var a, o;
  const e = (o = (a = assets.manifest.items) == null ? undefined : a[t]) == null ? undefined : o.art;
  return e ? Ys + e : null;
}
const gx = { es: "Premio", en: "Prize", "zh-TW": "獎品", "pt-BR": "Prêmio", ja: "賞品" };
const vx = {
  es: (t) => (t === 1 ? "1 día" : `${t} días`),
  en: (t) => (t === 1 ? "1 day" : `${t} days`),
  "zh-TW": (t) => `${t} 天`,
  "pt-BR": (t) => (t === 1 ? "1 dia" : `${t} dias`),
  ja: (t) => `残り${t}日`,
};
const bx = { es: "Caducada", en: "Expired", "zh-TW": "已過期", "pt-BR": "Expirada", ja: "期限切れ" };
function fullItemName(t) {
  var n, r;
  const e = Ku[t],
    a = gx[settings.lang] ?? gx.en;
  if (e) {
    const i = sD(t);
    return `${fullItemName(e)} [${a}${i === null ? "" : ` · ${(vx[settings.lang] ?? vx.en)(i)}`}]`;
  }
  if (_f[t]) return `${fullItemName(RA(t))} [${a} · ${bx[settings.lang] ?? bx.en}]`;
  const o = qA[t];
  if (o) return `${fullItemName(o.base)} ${o.n}`;
  const s = (r = (n = assets.manifest.cards) == null ? undefined : n[t]) == null ? undefined : r.name;
  return s ? Op(s) : "#" + t;
}
function YY(t) {
  var e, a, o;
  return (
    Ys +
    (((o =
      (a = assets.manifest.cards) == null
        ? undefined
        : a[RA(t) ?? ((e = qA[t]) == null ? undefined : e.base) ?? t]) == null
      ? undefined
      : o.image) ?? "")
  );
}
const yx = { sfx: 0.6, ambient: 0.6, ui: 0.6, music: 0.35 };
const mD = 22050;
class hD {
  constructor() {
    __publicField(this, "ctx", null);
    __publicField(this, "buffers", new Map());
    __publicField(this, "loading", new Map());
    __publicField(this, "voices", new Map());
    __publicField(this, "bgmEl", null);
    __publicField(this, "master", null);
    __publicField(this, "channels", new Map());
    __publicField(this, "hiddenMute", false);
    __publicField(this, "urlMute", false);
    __publicField(this, "hush", false);
    By(() => this.applyVolumes());
    const e = () => {
      const hidden = (document.hidden || !document.hasFocus()) && settings.muteHidden;
      if (hidden !== this.hiddenMute) {
        this.hiddenMute = hidden;
        this.applyVolumes();
      }
    };
    document.addEventListener("visibilitychange", e);
    window.addEventListener("blur", e);
    window.addEventListener("focus", e);
  }
  get muted() {
    return settings.muted;
  }
  silent() {
    return settings.muted || this.hiddenMute || this.urlMute || this.hush;
  }
  applyVolumes() {
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.silent() ? 0 : settings.master, this.ctx.currentTime, 0.03);
    }
    for (const [e, a] of this.channels) a.gain.value = yx[e] * settings[e];
    if (this.bgmEl) {
      const e = this.silent() ? 0 : Math.min(1, yx.music * settings.music * settings.master);
      this.bgmEl.volume = e;
      this.bgmEl.muted = e <= 0;
    }
  }
  unlock() {
    if (!this.ctx) {
      try {
        this.ctx = new AudioContext({ sampleRate: mD, latencyHint: "balanced" });
      } catch {
        this.ctx = new AudioContext({ latencyHint: "balanced" });
      }
      this.master = this.ctx.createGain();
      const dynamicsCompressor = this.ctx.createDynamicsCompressor();
      dynamicsCompressor.threshold.value = -6;
      dynamicsCompressor.knee.value = 0;
      dynamicsCompressor.ratio.value = 20;
      dynamicsCompressor.attack.value = 0.002;
      dynamicsCompressor.release.value = 0.2;
      this.master.connect(dynamicsCompressor).connect(this.ctx.destination);
      for (const s of ["sfx", "ambient", "ui"]) {
        const gain = this.ctx.createGain();
        gain.connect(this.master);
        this.channels.set(s, gain);
      }
      this.applyVolumes();
      const a = [...assets.sounds.keys()],
        o = () => {
          const s = a.shift();
          return s === undefined ? Promise.resolve() : this.loadBuffer(s).then(o);
        };
      o();
      o();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }
  memory() {
    let e = 0;
    for (const o of this.buffers.values()) e += o.length * o.numberOfChannels * 4;
    let a = 0;
    for (const o of this.voices.values()) a += o;
    return { mb: Math.round(e / 1e6), playing: a };
  }
  loadBuffer(e) {
    const a = this.loading.get(e);
    if (a) return a;
    const o = assets.sounds.get(e);
    if (!o || !this.ctx) return Promise.resolve(null);
    const ctx = this.ctx,
      n = fetch(o)
        .then((r) => r.arrayBuffer())
        .then((r) => ctx.decodeAudioData(r))
        .then((r) => (this.buffers.set(e, r), r))
        .catch(() => null);
    this.loading.set(e, n);
    return n;
  }
  play(e, a = 1, o = 4, s = "sfx") {
    this.playAt(e, a, 0, o, s);
  }
  ui(e, a = 1) {
    this.playAt(e, a, 0, 2, "ui");
  }
  tick() {
    const e = this.channels.get("ui");
    if (this.silent() || !this.ctx || !e || settings.ui <= 0) return;
    const currentTime = this.ctx.currentTime,
      oscillator = this.ctx.createOscillator();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(820, currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(520, currentTime + 0.04);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(1e-4, currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, currentTime + 0.002);
    gain.gain.exponentialRampToValueAtTime(1e-4, currentTime + 0.045);
    oscillator.connect(gain);
    gain.connect(e);
    oscillator.start(currentTime);
    oscillator.stop(currentTime + 0.06);
  }
  playAt(e, a = 1, o = 0, s = 4, n = "sfx") {
    const r = this.channels.get(n);
    if (this.silent() || !this.ctx || !r || settings[n] <= 0) return;
    const i = this.buffers.get(e);
    if (!i) {
      this.loadBuffer(e);
      return;
    }
    const l = this.voices.get(e) ?? 0;
    if (l >= s) return;
    this.voices.set(e, l + 1);
    const bufferSource = this.ctx.createBufferSource();
    bufferSource.buffer = i;
    const gain = this.ctx.createGain();
    if (((gain.gain.value = a), o !== 0 && this.ctx.createStereoPanner)) {
      const stereoPanner = this.ctx.createStereoPanner();
      stereoPanner.pan.value = o;
      bufferSource.connect(gain).connect(stereoPanner).connect(r);
    } else bufferSource.connect(gain).connect(r);
    bufferSource.onended = () => this.voices.set(e, (this.voices.get(e) ?? 1) - 1);
    bufferSource.start();
  }
  loop(e) {
    const a = this.channels.get("ambient");
    if (!this.ctx || !a) return null;
    const o = this.buffers.get(e);
    if (!o) {
      this.loadBuffer(e);
      return null;
    }
    const bufferSource = this.ctx.createBufferSource();
    bufferSource.buffer = o;
    bufferSource.loop = true;
    const gain = this.ctx.createGain();
    gain.gain.value = 0;
    bufferSource.connect(gain).connect(a);
    bufferSource.start();
    const ctx = this.ctx;
    return {
      setVolume: (i) => gain.gain.setTargetAtTime(i, ctx.currentTime, 0.3),
      stop: () => {
        try {
          bufferSource.stop();
        } catch {}
        gain.disconnect();
      },
    };
  }
  music(e) {
    var s;
    const a = assets.bgm.get(e);
    if (!a) return;
    if (this.bgmEl && this.bgmEl.dataset.id === e) {
      if (this.bgmEl.paused) {
        this.bgmEl.play().catch(() => {});
      }
      return;
    }
    if ((s = this.bgmEl) != null) {
      s.pause();
    }
    const audio2 = new Audio(a);
    audio2.dataset.id = e;
    audio2.loop = true;
    this.bgmEl = audio2;
    this.applyVolumes();
    audio2.play().catch(() => {});
  }
  toggleMute() {
    if (this.urlMute) {
      this.urlMute = false;
      this.applyVolumes();
      return;
    }
    TA({ muted: !settings.muted });
  }
}
const audio = new hD();
const pD = 'button, .ro-btn, [role="tab"], input[type="checkbox"], input[type="radio"], select';
const fD = "#touch-ui, #skillbar, [data-nosound]";
document.addEventListener(
  "click",
  (t) => {
    var a, o;
    const e = (o = (a = t.target) == null ? undefined : a.closest) == null ? undefined : o.call(a, pD);
    if (!(!e || e.closest(fD) || e.disabled)) {
      audio.tick();
    }
  },
  true,
);
const TILE = 64;

export {
  $Y,
  DA,
  LA,
  TILE,
  Tu as Tu_2,
  UY,
  WY,
  YY,
  assets,
  audio,
  dD,
  fullItemName,
  gp,
  iD,
  itemIconUrl,
  itemName,
  lD,
  zu,
};
