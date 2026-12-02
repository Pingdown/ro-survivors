import { Ow, b6, f6, g6, v6, vx, wx, x6, xg, y6 } from "./anti-bot.js";
import { Ys, ZC, Zo, apiRequest, session } from "../rede/servidor.js";

async function t2() {
  if (!(!session || session.guest)) {
    await Ys().catch(() => {});
    apiRequest("POST", "logout").catch(() => {});
    Zo();
  }
}
const sD = 5;
const nD = 10;
const oD = 10;
const iD = 30;
const rD = 50;
let kf = 0;
let Ly = -1e9;
let n1 = 0;
let xf = 0;
let Sf = 0;
let Mf = 0;
let fT = 0;
let il = false;
let lD = 0;
let a2 = false;
let lh = new Set();
let Ni = 0;
let Tg = 0;
let Ag = 0;
let o1 = 0;
const cD = 3e4;
const dD = 1200;
const uD = 20;
const hD = 0.05;
const pD = 200;
let i1 = false;
let gT = 0;
const mD = 1200;
const fD = 3e3;
const gD = { KeyW: 0, KeyA: 1, KeyS: 2, KeyD: 3, ArrowUp: 4, ArrowLeft: 5, ArrowDown: 6, ArrowRight: 7 };
const Em = new Float64Array(8).fill(-1);
const jy = new Uint8Array(8);
let Xr = 0;
let Lg = 0;
let jg = 0;
const $f = 24;
const s2 = 1;
let r1 = NaN;
let l1 = NaN;
let c1 = "";
let Kc = 0;
let Pg = 0;
let Sc = 0;
let ch = 0;
const yD = 20;
const bD = 2;
const vD = 20;
let Yb = false;
function yT() {
  if (!(Yb || Xr < yD || Lg !== Xr || Sc < bD || Sc * vD < Kc)) {
    Yb = true;
    b6([`h${Xr}`, `l${jg}`, `c${Sc}_${Kc}`, `j${Pg}`]);
  }
}
function wD(ev) {
  if (ev.pointerType === "mouse" && ev.isTrusted) {
    r1 = ev.clientX;
    l1 = ev.clientY;
  }
}
function kD(ev, e) {
  if (!il || !ev.isTrusted || ev.detail === 0 || (ev.pointerType || c1) !== "mouse") return;
  Kc++;
  const clientX = ev.clientX,
    clientY = ev.clientY;
  if (!(Math.abs(clientX - r1) <= $f && Math.abs(clientY - l1) <= $f)) {
    Pg++;
  }
  const rect = e.getBoundingClientRect();
  if (
    Math.abs(clientX - (rect.left + rect.width / 2)) <= s2 &&
    Math.abs(clientY - (rect.top + rect.height / 2)) <= s2
  ) {
    Sc++;
    yT();
  }
}
const n2 = 2;
let o2 = false;
let i2 = false;
function xD(ev, e, t, s) {
  if (!il || kf || (ev.isTrusted && ev.detail === 0)) return;
  const n = !ev.isTrusted;
  if (n ? o2 : i2) return;
  if (n) {
    o2 = true;
  } else {
    i2 = true;
  }
  const pointerType = ev.pointerType || c1 || "none",
    rect = e.getBoundingClientRect(),
    r =
      Math.abs(ev.clientX - (rect.left + rect.width / 2)) <= n2 &&
      Math.abs(ev.clientY - (rect.top + rect.height / 2)) <= n2,
    l = !(Math.abs(ev.clientX - r1) <= $f && Math.abs(ev.clientY - l1) <= $f),
    c = [
      ev.isTrusted ? "trusted" : "script",
      `p_${pointerType.replace(/\W/g, "") || "none"}`,
      r ? "center" : "off",
      l ? "jump" : "still",
      `ms${Math.round(s)}`,
      `card${t + 1}`,
    ];
  x6(c, n ? dh() : "", n);
}
function SD(a, e) {
  const t = gD[a.code];
  if (t === undefined) {
    if (a.code === "F8" && a.type === "keydown" && !a.repeat) {
      ch++;
    }
    return;
  }
  if (a.type === "keydown") {
    if (a.altKey && t === 1 && !a.repeat) {
      ch++;
    }
    if (a.repeat) {
      jy[t] = 1;
    } else {
      Em[t] = e;
      jy[t] = 0;
    }
    return;
  }
  const s = Em[t];
  if (((Em[t] = -1), s < 0)) return;
  const n = e - s;
  if (!(n < mD)) {
    Xr++;
    if (!jy[t]) {
      Lg++;
      if (n >= fD) {
        jg++;
      }
      yT();
    }
  }
}
const rl = { hidden: false, frames: 0 };
function d1(a) {
  kf++;
  try {
    a();
  } finally {
    kf--;
  }
}
function MD(a) {
  return a instanceof HTMLElement
    ? a instanceof HTMLTextAreaElement || a.isContentEditable
      ? true
      : a instanceof HTMLInputElement &&
        !/^(checkbox|radio|button|submit|reset|range|color|file|image)$/.test(a.type)
    : false;
}
function $D(a) {
  if (!il) return;
  if (a.isTrusted) {
    n1++;
    Ly = performance.now();
    if (a.type === "keydown" || a.type === "keyup") {
      SD(a, Ly);
    } else {
      if (a.type === "pointerdown") {
        c1 = a.pointerType;
      }
    }
    return;
  }
  if (kf || performance.now() - Ly < rD) return;
  const type = a.type;
  if (type === "click") {
    if (Py === null) {
      Py = dh();
    }
    if (++Mf === nD) {
      f6(Py);
    }
  } else if (type === "keydown" || type === "keyup") {
    if (MD(a.target)) return;
    if ((xf++, type === "keydown")) {
      const key = a.key;
      if (key && key.length === 1 && key >= "1" && key <= "9") {
        if (qy === null) {
          qy = dh();
        }
        if (++fT === oD) {
          g6(qy);
        }
      }
    }
  } else Sf++;
}
let Py = null;
let qy = null;
const ED = 40;
function CD() {
  y6(dh());
}
function dh() {
  const a = Error,
    stackTraceLimit = a.stackTraceLimit;
  try {
    a.stackTraceLimit = ED;
    return String(new Error().stack ?? "");
  } catch {
    return "";
  } finally {
    a.stackTraceLimit = stackTraceLimit;
  }
}
function TD(a) {
  return typeof a != "function" || Ow(a);
}
function Ef() {
  const a = [
    ["raf", window.requestAnimationFrame],
    ["getContext", typeof HTMLCanvasElement < "u" ? HTMLCanvasElement.prototype.getContext : null],
    ["gl.drawArrays", typeof WebGLRenderingContext < "u" ? WebGLRenderingContext.prototype.drawArrays : null],
    [
      "gl2.drawArrays",
      typeof WebGL2RenderingContext < "u" ? WebGL2RenderingContext.prototype.drawArrays : null,
    ],
    [
      "gl2.drawElements",
      typeof WebGL2RenderingContext < "u" ? WebGL2RenderingContext.prototype.drawElements : null,
    ],
  ];
  for (const [e, t] of a) {
    if (!TD(t)) {
      lh.add(e);
    }
  }
  if (lh.has("raf")) {
    LD();
  }
}
let r2 = false;
const AD = 2e4;
function LD() {
  if (r2) return;
  r2 = true;
  const requestAnimationFrame = window.requestAnimationFrame;
  let e = "";
  try {
    e = xg(requestAnimationFrame).slice(0, AD);
  } catch {}
  try {
    requestAnimationFrame.call(window, () => wx(dh(), e));
  } catch {
    wx("", e);
  }
}
function jD() {
  if (a2) return;
  a2 = true;
  const a = { capture: true, passive: true };
  for (const e of ["keydown", "keyup", "pointerdown", "pointerup", "mousedown", "click"])
    vx(window, e, $D, a);
  vx(window, "pointermove", wD, a);
  rl.hidden = document.hidden;
  document.addEventListener("visibilitychange", () => {
    rl.hidden = document.hidden;
    if (document.hidden) {
      window.setTimeout(Ef, 3e3);
    }
  });
  Ef();
}
function PD() {
  il = true;
  n1 = xf = Sf = Mf = fT = 0;
  rl.frames = 0;
  lh = new Set();
  Ni = Tg = Ag = o1 = 0;
  Xr = Lg = jg = 0;
  Kc = Pg = Sc = ch = 0;
  Yb = i1 = false;
  Em.fill(-1);
  Ef();
}
function qD(a, e) {
  if (!il || !(a >= 0) || a > cD) return;
  const t = Math.round(a);
  Ni++;
  Tg += t;
  Ag += t * t;
  if (t < dD) {
    o1++;
  }
  gT = e;
  if (!i1 && Ni >= uD) {
    _D();
  }
}
function _D() {
  const a = Tg / Ni,
    e = Math.sqrt(Math.max(0, Ag / Ni - a * a));
  if (!a || e / a >= hD) return;
  i1 = true;
  const t = Math.max(0, Math.round(a - gT));
  v6([`n${Ni}`, `m${Math.round(a)}`, `cv${Math.round((e / a) * 1e3)}`, `f${t}`], t >= pD);
}
function ID() {
  if (!Ni && !Xr && !Kc && !ch) return;
  const a = (e) => Math.min(e, 9999);
  return `${a(Ni)},${Tg},${Ag},${a(o1)},${a(Xr)},${a(Lg)},${a(jg)},${a(Kc)},${a(Pg)},${a(Sc)},${a(ch)}`;
}
function bT(a, e) {
  if (!(!il || ((il = false), Ef(), xf + Sf + Mf < sD && rl.frames < iD && !lh.size))) {
    ZC({
      k: "r",
      seq: ++lD,
      stage: a,
      secs: Math.round(e),
      n: n1,
      uk: xf,
      up: Sf,
      uc: Mf,
      hf: rl.frames,
      nat: [...lh],
    });
  }
}
const inputAxes = { move: { x: 0, y: 0 }, look: { x: 0, y: 0 } };
const Mc = 0.2;
const hp = 0.55;
const RD = 380;
const BD = 130;
const _y = 0;
const pp = 1;
const l2 = 2;
const c2 = 3;
const d2 = 4;
const u2 = 5;
const vT = 6;
const Jb = 7;
const DD = 8;
const Qb = 9;
const h2 = 12;
const p2 = 13;
const m2 = 14;
const f2 = 15;

export {
  BD,
  CD,
  DD,
  ID,
  Jb,
  Mc,
  PD,
  Qb,
  RD,
  _y,
  bT,
  c2,
  d1,
  d2,
  f2,
  h2,
  hp,
  inputAxes,
  jD,
  kD,
  l2,
  m2,
  p2,
  pp,
  qD,
  rl,
  t2,
  u2,
  vT,
  xD,
};
