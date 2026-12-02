import { yC } from "../interface/estatisticas-da-partida.js";
import { settings } from "../config/preferencias.js";
import { UY, assets, audio } from "../motor/recursos.js";
import { iX } from "../motor/sprite-animado.js";

const vc = "ro-survivors.blackbox";
const vC = Math.random().toString(36).slice(2, 10);
const sl = `${vc}.${vC}`;
const _R = 400;
const vm = typeof BroadcastChannel < "u" ? new BroadcastChannel(vc) : null;
if (vm) {
  vm.onmessage = (a) => a.data === "alive?" && vm.postMessage({ alive: vC });
}
const Tb = "ro-survivors.incidents";
const Ab = 2e3;
const IR = 8;
const yx = 14;
const RR = 3;
const Lb = (a) => {
  try {
    const item = localStorage.getItem(a);
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
};
const pl = (a, e) => {
  try {
    localStorage.setItem(a, JSON.stringify(e));
  } catch {}
};
let runTrace = null;
let jb = 0;
let Yl = 0;
let ou = 0;
let iu = 0;
let wm = 0;
let km = 0;
let af = 0;
let wC = 0;
let wc = null;
let xm = 0;
function BR() {
  const set = new Set();
  if (!vm) return Promise.resolve(set);
  const broadcastChannel = new BroadcastChannel(vc);
  broadcastChannel.onmessage = (t) => {
    var n;
    const s = (n = t.data) == null ? undefined : n.alive;
    if (s) {
      set.add(s);
    }
  };
  broadcastChannel.postMessage("alive?");
  return new Promise((t) =>
    window.setTimeout(() => {
      broadcastChannel.close();
      t(set);
    }, _R),
  );
}
async function DR() {
  const a = [];
  try {
    for (let s = 0; s < localStorage.length; s++) {
      const n = localStorage.key(s);
      if (n && (n === vc || n.startsWith(vc + "."))) {
        a.push(n);
      }
    }
  } catch {
    return [];
  }
  if (!a.length) return [];
  const e = await BR(),
    t = [];
  for (const s of a) {
    const n = s.slice(vc.length + 1);
    if (n && e.has(n)) continue;
    const o = Lb(s);
    try {
      localStorage.removeItem(s);
    } catch {}
    if (!o || o.end === "ok" || o.end === "hidden" || o.end === "closed") continue;
    const i = o.end === "webgl" ? "WebGL perdido (recarga del juego)" : "la página murió (memoria)";
    t.push({ ...o, kind: i, gap: Math.round((Date.now() - o.at) / 1e3) });
  }
  if (t.length) {
    pl(Tb, [...t, ...(Lb(Tb) ?? [])].slice(0, IR));
  }
  return t.slice(0, 3);
}
function NR() {
  return Lb(Tb) ?? [];
}
function kC(a, e) {
  const now = Date.now();
  runTrace = {
    start: now,
    at: now,
    stage: a,
    job: e,
    t: 0,
    enemies: 0,
    fps: 0,
    worst: 0,
    logic: 0,
    world: 0,
    tex: 0,
    geo: 0,
    prog: 0,
    calls: 0,
    screen: "",
    phys: `${screen.width}x${screen.height}`,
    cores: navigator.hardwareConcurrency || undefined,
    res: settings.resolution,
    runs: wC,
    rl: yC() || undefined,
    events: [],
  };
  jb = performance.now();
  Yl = ou = iu = wm = km = af = 0;
  runTrace.gpu = runTrace.gpuMax = Pb = Nw();
  pl(sl, runTrace);
}
function OR(a, e) {
  kg();
  wC++;
  kC(a, e);
}
const eh = new Map();
const th = new WeakMap();
let Pb = 0;
const FR = 20;
function Nw() {
  let a = 0;
  for (const [e, t] of eh) {
    if (e.isContextLost()) {
      eh.delete(e);
      continue;
    }
    a += t.bytes + e.drawingBufferWidth * e.drawingBufferHeight * 8;
  }
  return Math.round(a / 1048576);
}
function gs(a) {
  let e = eh.get(a);
  if (!e) {
    eh.set(a, (e = { unit: 0, bound: new Map(), buffers: new Map(), bytes: 0 }));
  }
  return e;
}
function vd(a, e, t) {
  if (!e) return;
  const s = gs(a);
  if (((s.bytes += t - (th.get(e) ?? 0)), th.set(e, t), !runTrace || t <= 0)) return;
  const n = Nw();
  if (n > (runTrace.gpuMax ?? 0)) {
    runTrace.gpuMax = n;
  }
  if (n >= Pb + FR) {
    Pb = n;
    runTrace.gpu = n;
    pl(sl, runTrace);
  }
}
function bx(a, e) {
  if (!e) return;
  const t = eh.get(a);
  if (t) {
    t.bytes -= th.get(e) ?? 0;
  }
  th.delete(e);
}
function zR(a) {
  if (a.length >= 9) return [a[3], a[4]];
  const e = a[5];
  return e
    ? [e.videoWidth || e.naturalWidth || e.width || 0, e.videoHeight || e.naturalHeight || e.height || 0]
    : [0, 0];
}
function HR() {
  for (const a of [globalThis.WebGLRenderingContext, globalThis.WebGL2RenderingContext]) {
    if (!a) continue;
    const e = a.prototype,
      t = (s, n) => {
        const o = e[s];
        if (typeof o == "function") {
          e[s] = function (...i) {
            const r = o.apply(this, i);
            try {
              n(this, i);
            } catch {}
            return r;
          };
        }
      };
    t("activeTexture", (s, [n]) => (gs(s).unit = n));
    t("bindTexture", (s, [n, o]) => {
      if (n === s.TEXTURE_2D) {
        gs(s).bound.set(gs(s).unit, o);
      }
    });
    t("texImage2D", (s, n) => {
      if (n[0] !== s.TEXTURE_2D || n[1] !== 0) return;
      const [o, i] = zR(n);
      vd(s, gs(s).bound.get(gs(s).unit), o * i * 4);
    });
    t("texStorage2D", (s, [, n, , o, i]) => {
      vd(s, gs(s).bound.get(gs(s).unit), o * i * 4 * (n > 1 ? 4 / 3 : 1));
    });
    t("compressedTexImage2D", (s, n) => {
      if (n[1] !== 0) return;
      const o = n[n.length - 1];
      if (o && "byteLength" in o) {
        vd(s, gs(s).bound.get(gs(s).unit), o.byteLength);
      }
    });
    t("generateMipmap", (s, [n]) => {
      if (n !== s.TEXTURE_2D) return;
      const o = gs(s).bound.get(gs(s).unit),
        i = o ? th.get(o) : undefined;
      if (o && i) {
        vd(s, o, Math.round((i * 4) / 3));
      }
    });
    t("deleteTexture", (s, [n]) => bx(s, n));
    t("bindBuffer", (s, [n, o]) => gs(s).buffers.set(n, o));
    t("bufferData", (s, [n, o]) => {
      const i = typeof o == "number" ? o : ((o == null ? undefined : o.byteLength) ?? 0);
      vd(s, gs(s).buffers.get(n), i);
    });
    t("deleteBuffer", (s, [n]) => bx(s, n));
  }
}
if (typeof window < "u") {
  HR();
}
function xC(a) {
  var o;
  if (!runTrace) return;
  const info = a.renderer.info,
    memory = performance.memory;
  let s = 0;
  for (const i of assets.sheets.values()) s += i.pixels;
  const n = audio.memory();
  Object.assign(runTrace, {
    at: Date.now(),
    tex: info.memory.textures,
    geo: info.memory.geometries,
    prog: ((o = info.programs) == null ? undefined : o.length) ?? 0,
    calls: info.render.calls,
    heap: memory ? Math.round(memory.usedJSHeapSize / 1e6) : undefined,
    img: Math.round((s * 4) / 1e6),
    gpu: Nw(),
    parts: iX(a),
    snd: n.mb,
    voices: n.playing,
    dom: document.getElementsByTagName("*").length,
    up: Math.round(performance.now() / 1e3),
    screen: `${innerWidth}x${innerHeight}@${devicePixelRatio}`,
    res: settings.resolution,
  });
  af = 0;
  pl(sl, runTrace);
}
function GR(a, e, t, s) {
  if (!runTrace || wc) return;
  Yl++;
  ou += a;
  wm += e;
  km += t;
  if (a > iu) {
    iu = a;
  }
  const now = performance.now();
  if (!(now - jb < Ab)) {
    jb = now;
    Object.assign(runTrace, {
      t: Math.round(s.time),
      enemies: s.enemies.length,
      fps: ou ? Math.round((Yl * 1e3) / ou) : 0,
      worst: Math.round(iu),
      logic: +(wm / Yl).toFixed(1),
      world: +(km / Yl).toFixed(1),
    });
    Yl = ou = iu = wm = km = 0;
    xC(s.world3d);
  }
}
function UR(a, e, t) {
  kg();
  kC(a, e);
  wc = t;
  let now = performance.now();
  xm = window.setInterval(() => {
    if (!runTrace || !wc) return;
    const now2 = performance.now();
    runTrace.worst = Math.max(0, Math.round(now2 - now - Ab));
    runTrace.t = Math.round((Date.now() - runTrace.start) / 1e3);
    now = now2;
    xC(wc);
  }, Ab);
}
function KR() {
  if (wc) {
    kg();
    ah("ok");
  }
}
function kg() {
  if (xm) {
    window.clearInterval(xm);
  }
  xm = 0;
  wc = null;
}
function Jo(a) {
  if (runTrace) {
    runTrace.events.push(`${Math.round((Date.now() - runTrace.start) / 1e3)}s ${a}`);
    if (runTrace.events.length > yx) {
      runTrace.events.splice(0, runTrace.events.length - yx);
    }
    pl(sl, runTrace);
  }
}
UY((a) => Jo(`carga ${a}`));
const SC = (a) => {
  if (!(!runTrace || af >= RR)) {
    af++;
    Jo(`error: ${a.slice(0, 120)}`);
  }
};
window.addEventListener("error", (a) => SC(String(a.message || a.error || "error")));
window.addEventListener("unhandledrejection", (a) => {
  var e;
  return SC(String(((e = a.reason) == null ? undefined : e.message) ?? a.reason));
});
function ah(a) {
  if (runTrace && !(runTrace.end === "webgl" && a === "closed")) {
    if (((runTrace.end = a), a === "ok")) {
      runTrace = null;
      kg();
      try {
        localStorage.removeItem(sl);
      } catch {}
      return;
    }
    pl(sl, runTrace);
  }
}
function VR() {
  if (!(!runTrace || runTrace.end !== "hidden")) {
    runTrace.end = undefined;
    pl(sl, runTrace);
  }
}

export { DR, GR, Jo, KR, NR, OR, UR, VR, ah };
