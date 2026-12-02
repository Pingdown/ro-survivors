import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { y5 } from "../../vendor/pixi/initHook.js";
import { STAGES } from "../fases/fases.js";
import { Ff } from "../fases/segredos.js";
import { assets } from "../motor/recursos.js";
import { STAGE_SCRIPTS } from "../dados/fases-e-save.js";

const U0 = "ro-survivors.perf";
const iE = 500;
const rE = 33;
function vV() {
  const a = new URLSearchParams(location.search).get("perf");
  try {
    if (a !== null) {
      if (a === "0") {
        localStorage.removeItem(U0);
      } else {
        localStorage.setItem(U0, "1");
      }
    }
    return localStorage.getItem(U0) === "1";
  } catch {
    return a !== null && a !== "0";
  }
}
const lE = () => ({ frames: 0, frameMs: 0, worst: 0, slow: 0, logic: 0, world: 0, overlay: 0 });
class z1_2 {
  constructor(e) {
    __publicField(this, "box", document.createElement("div"));
    __publicField(this, "win", lE());
    __publicField(this, "next", performance.now() + iE);
    __publicField(this, "recent", []);
    __publicField(this, "overlayStart", 0);
    this.app = e;
    this.box.id = "perf";
    this.box.style.cssText =
      "position:fixed;left:calc(8px + env(safe-area-inset-left));top:calc(92px + env(safe-area-inset-top));z-index:1000;pointer-events:none;padding:4px 8px;border-radius:8px;background:rgba(255,255,255,0.88);border:1px solid #c5d3ee;color:#24427e;font:11px/1.35 ui-monospace,Consolas,monospace;white-space:nowrap;box-shadow:0 2px 8px rgba(40,70,140,0.18)";
    document.body.append(this.box);
    const t = e.renderer.render.bind(e.renderer);
    e.renderer.render = (...s) => {
      this.overlayStart = performance.now();
      const n = t(...s);
      this.win.overlay += performance.now() - this.overlayStart;
      return n;
    };
  }
  static create(e) {
    return vV() ? new z1_2(e) : null;
  }
  frame(e, t, s, n) {
    const win = this.win;
    win.frames++;
    win.frameMs += e;
    win.worst = Math.max(win.worst, e);
    win.logic += t;
    win.world += s;
    const now = performance.now();
    if (e > rE) {
      win.slow++;
      this.recent.push({ t: now, ms: e });
    }
    if (!(now < this.next)) {
      this.next = now + iE;
      this.recent = this.recent.filter((r) => now - r.t < 1e4);
      this.paint(n);
      this.win = lE();
    }
  }
  paint(e) {
    const win = this.win,
      s = Math.max(1, win.frames),
      n = (1e3 * s) / Math.max(1, win.frameMs),
      o = (c) => (c / s).toFixed(1),
      i = (win.logic + win.world + win.overlay) / s,
      r = [
        `<b>${n.toFixed(0)} FPS</b> · ${(win.frameMs / s).toFixed(1)} ms · peor ${win.worst.toFixed(0)} ms`,
        `lógica ${o(win.logic)} · 3D ${o(win.world)} · 2D ${o(win.overlay)} ms`,
        `CPU ${i.toFixed(1)} ms · resto (espera/GPU) ${Math.max(0, win.frameMs / s - i).toFixed(1)} ms`,
        `tirones >${rE} ms: ${win.slow} ahora · ${this.recent.length} en 10 s${this.recent.length ? ` (máx ${Math.max(...this.recent.map((c) => c.ms)).toFixed(0)})` : ""}`,
      ];
    if (e) {
      const render = e.world3d.renderer.info.render;
      r.push(
        `monstruos ${e.enemies.length} · efectos ${e.fx.length} · 3D ${e.world3d.scene.children.length} obj · números ${e.numbers.length}`,
        `draw calls 3D ${render.calls} · triángulos ${render.triangles}`,
        `resolución 3D ${e.world3d.renderer.getPixelRatio()}× · 2D ${this.app.renderer.resolution}× · ${window.innerWidth}×${window.innerHeight}`,
      );
    }
    const memory = performance.memory;
    if (memory) {
      r.push(`memoria JS ${(memory.usedJSHeapSize / 1048576).toFixed(0)} MB`);
    }
    this.box.innerHTML = r.join("<br>");
  }
}
const wV = 4e3;
let _o = null;
function kV(a) {
  var t;
  const e = [];
  for (const s of Ff(a).reverse()) {
    const n = STAGES[s];
    for (const o of [n.story, n.storyOnly ? undefined : n.id]) {
      const i = o ? ((t = STAGE_SCRIPTS[o]) == null ? undefined : t.map) : undefined;
      if (i && !e.includes(i)) {
        e.push(i);
      }
    }
  }
  return e;
}
function xV(a) {
  var n;
  if ((w3(), (n = navigator.connection) != null && n.saveData)) return;
  const e = (_o = new AbortController()),
    { signal } = e,
    s = kV(a);
  setTimeout(async () => {
    const controller = "serviceWorker" in navigator ? navigator.serviceWorker.controller : null;
    if (controller) {
      const i = [];
      for (const r of s) {
        if (signal.aborted) return;
        try {
          i.push(...(await assets.mapFiles(r, signal)));
        } catch {
          if (signal.aborted) return;
        }
      }
      if (!signal.aborted && i.length) {
        controller.postMessage({ t: "warm", urls: i });
      }
      if (_o === e) {
        _o = null;
      }
      return;
    }
    for (const i of s) {
      if (signal.aborted) return;
      try {
        await assets.warmMap(i, signal);
      } catch {
        if (signal.aborted) return;
      }
    }
    if (_o === e) {
      _o = null;
    }
  }, wV);
}
function w3() {
  var a;
  if (_o != null) {
    _o.abort();
  }
  _o = null;
  if ("serviceWorker" in navigator) {
    if ((a = navigator.serviceWorker.controller) != null) {
      a.postMessage({ t: "warm-stop" });
    }
  }
}
const Bv = "ro-survivors.party-run";
const SV = 6e4;
function H1() {
  try {
    const item = sessionStorage.getItem(Bv);
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
}
function Oh(a) {
  try {
    if (a) {
      sessionStorage.setItem(Bv, JSON.stringify(a));
    } else {
      sessionStorage.removeItem(Bv);
    }
  } catch {}
}
function MV(a, e) {
  Oh({ char: a, trip: e, seen: Date.now() });
}
function $V(a, e) {
  const t = H1();
  if (t && t.char === a) {
    Oh({ ...t, snap: e, seen: Date.now() });
  }
}
function k3(a) {
  const e = H1();
  if (e && e.char === a) {
    Oh({ ...e, seen: Date.now() });
  }
}
function x3(a) {
  const e = H1();
  return !e || e.char !== a ? null : Date.now() - (e.seen ?? 0) <= SV ? e : (Oh(null), null);
}
function Wf() {
  Oh(null);
}
var EV = { commit: "7e733d390" };
const cE = 0.5;
function dE(a, e) {
  for (const t of e) if (a.focused.has(t.id)) return t;
  return e[Math.floor(Math.random() * e.length)];
}
function uE(a, e) {
  for (const t of e) if (a.focusedItems.has(t.item)) return t;
  return e[Math.floor(Math.random() * e.length)];
}
const Es = new y5();

export { $V, EV, Es, MV, Wf, cE, dE, k3, uE, w3, x3, xV, z1_2 };
