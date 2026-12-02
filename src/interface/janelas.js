import { T5 } from "../seguranca/copia-oficial.js";
import {
  BD,
  DD,
  Jb,
  Mc,
  Qb,
  RD,
  _y,
  c2,
  d1,
  d2,
  f2,
  h2,
  hp,
  inputAxes,
  l2,
  m2,
  p2,
  pp,
  u2,
  vT,
} from "../seguranca/entrada-confiavel.js";
import { settings } from "../config/preferencias.js";
import { translate } from "../i18n/traducao.js";

const ND = [
  "#options",
  "#account-popup",
  "#legal-popup",
  "#news-popup",
  "#drop-reveal",
  "#picker",
  "#npc-dialog",
  "#player-menu",
  "#emote-panel",
  "#friends",
  "#trade",
  "#story",
  "#gameover",
  "#pause",
  "#cp-sock",
  "#charpanel",
  "#stages",
  "#shop",
  "#smith",
  "#chronicle",
  "#petkeeper",
  "#festival",
  "#mailbox",
  "#wiki",
  "#towerkeeper",
  "#stylist",
  "#charcreate",
  "#inspect",
  "#portrait-picker",
  "#charselect",
  "#splash .sp-card",
];
const wT = '.tab-btn, .sp-tabs [role="tab"]';
const kT = ".inv-filters .inv-chip, .tree-tabs .tree-tab";
const u1 =
  'button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';
const OD = (a) => a.onclick !== null || a.oncontextmenu !== null || a.ondblclick !== null;
const $u = (a) =>
  a instanceof HTMLElement &&
  !a.matches(":disabled") &&
  !a.matches(wT) &&
  !a.matches(kT) &&
  (a.matches(u1) || OD(a)) &&
  !a.closest('[aria-hidden="true"]');
const Zb = (a) =>
  (a.matches("input, select") ? (a.closest("label, .opt-row") ?? a) : a).getBoundingClientRect();
const isVisible = (el) => {
  if (el.classList.contains("hidden") || el.closest(".hidden")) return false;
  const e = Zb(el);
  return e.width > 0 && e.height > 0 && getComputedStyle(el).visibility !== "hidden";
};
function FD() {
  const a = [];
  for (const e of ND) {
    const el = document.querySelector(e);
    if (el && isVisible(el)) {
      a.push(el);
    }
  }
  if (Rr && isVisible(Rr)) {
    a.push(Rr);
  } else {
    Rr = null;
  }
  return a;
}
let Rr = null;
function xT(el) {
  const e = [...el.querySelectorAll("*")].filter($u),
    set = new Set(e);
  return e.filter((el2) => {
    if (!el2.matches(u1)) {
      let n = 0;
      for (const o of el2.querySelectorAll("*")) if (set.has(o) && ++n >= 2) return false;
      if (getComputedStyle(el2).pointerEvents === "none") return false;
    }
    return isVisible(el2);
  });
}
function g2(el, e) {
  const el2 = ev(e);
  if (!(el.querySelector(".pk-card") && !(el2 != null && el2.classList.contains("pk-card")))) return el2;
}
const ev = (a) =>
  a.find((el) => el.classList.contains("pk-card")) ??
  a.find((el) => el.classList.contains("sel") || el.classList.contains("selected")) ??
  a.find((el) => el.classList.contains("primary")) ??
  a[0];
const rs = "pad-hover";
const y2 = new WeakSet();
function ST(a) {
  const e = [];
  let t = 0,
    s = 0;
  for (let n = 0; n < a.length; n++) {
    const o = a[n];
    if (o === "(" || o === "[") {
      t++;
    } else {
      if (o === ")" || o === "]") {
        t--;
      } else {
        if (o === "," && !t) {
          e.push(a.slice(s, n));
          s = n + 1;
        }
      }
    }
  }
  e.push(a.slice(s));
  return e.map((n) => n.trim());
}
function zD(a) {
  const e = ST(a)
    .filter((t) => /:hover|:focus-visible/.test(t))
    .map((t) => t.replace(/:hover|:focus-visible/g, `.${rs}`));
  return e.length ? [...new Set(e)].join(", ") : null;
}
const b2 = new RegExp("(?<=^|[\\s>+~(])(input|select)((\\[[^\\]]*\\])|([.:#][\\w-]+(\\([^)]*\\))?))*");
function HD(a) {
  const e = ST(a)
    .filter((t) => b2.test(t) && !t.includes(`.${rs}`))
    .map((t) => t.replace(b2, (s) => `${s}.${rs}`));
  return e.length ? e.join(", ") : null;
}
const GD = typeof CSS < "u" && CSS.supports("color", "oklch(from red l c h)");
const v2 = (a) => (GD ? `oklch(from ${a} l calc(c * 1.6) 29)` : `color-mix(in oklab, ${a} 35%, #c0392b)`);
const UD = /^(var|rgba?|hsla?|color-mix|oklch|oklab|lab|lch|color)\(/i;
function MT(a) {
  var s;
  let e = "",
    t = 0;
  for (; t < a.length; ) {
    const n = a.slice(t);
    if (UD.test(n) && (t === 0 || /[\s,(]/.test(a[t - 1]))) {
      let i = 0,
        r = t;
      for (; r < a.length; r++)
        if (a[r] === "(") i++;
        else if (a[r] === ")" && --i === 0) break;
      const l = a.slice(t, r + 1),
        c = (s = /^var\((--[\w-]+)/.exec(l)) == null ? undefined : s[1],
        u = c ? getComputedStyle(document.documentElement).getPropertyValue(c).trim() : "";
      e += u && /gradient\(|,/.test(u) ? MT(u) : v2(l);
      t = r + 1;
      continue;
    }
    const match = /^#[0-9a-f]{3,8}\b/i.exec(n);
    if (match) {
      e += v2(match[0]);
      t += match[0].length;
      continue;
    }
    e += a[t];
    t++;
  }
  return e;
}
const KD =
  /^(color|background(-color|-image)?|border(-(top|right|bottom|left))?(-color)?|outline(-color)?|box-shadow|text-shadow|accent-color|fill|stroke|caret-color|text-decoration(-color)?)$/;
function w2(a, e) {
  return a
    .split(/;(?![^(]*\))/)
    .map((t) => {
      const idx = t.indexOf(":");
      if (idx < 0) return "";
      const n = t.slice(0, idx).trim(),
        o = KD.test(n);
      if (e && !o) return "";
      const i = /!important\s*$/.test(t),
        r = t
          .slice(idx + 1)
          .replace(/!important\s*$/, "")
          .trim();
      return `${n}: ${o ? MT(r) : r}${i ? " !important" : ""}`;
    })
    .filter(Boolean)
    .join("; ");
}
const VD = {
  ".ro-btn.primary": `.ro-btn.${rs}:not(:disabled)`,
  '.prim-btn[data-d="1"]': `.prim-row.${rs} .prim-btn:not(:disabled)`,
  ".prim-name": `.prim-row.${rs} .prim-name`,
  ".sock.sel": `.sock.${rs}`,
  ".lobby-name.npc": `.lobby-name.other.${rs}`,
};
function $T(a) {
  for (let e = a.cssRules.length - 1; e >= 0; e--) {
    const t = a.cssRules[e];
    if (t instanceof CSSStyleRule) {
      const s = VD[t.selectorText.replace(/'/g, '"')];
      if (s)
        try {
          a.insertRule(`${s} { ${w2(t.style.cssText, false)} }`, e + 1);
        } catch {}
      const n = zD(t.selectorText),
        o = n ?? HD(t.selectorText);
      if (!o) continue;
      const i = w2(t.style.cssText, !n);
      if (!i) continue;
      try {
        a.insertRule(`${o} { ${i} }`, e + 1);
      } catch {}
    } else if (t instanceof CSSGroupingRule) {
      $T(t);
    }
  }
}
function ET() {
  for (const styleSheet of document.styleSheets)
    if (!y2.has(styleSheet)) {
      y2.add(styleSheet);
      try {
        $T(styleSheet);
      } catch {}
    }
}
let tv = null;
function yn(a, e = true) {
  const rect = a.getBoundingClientRect();
  return {
    clientX: rect.left + rect.width / 2,
    clientY: rect.top + rect.height / 2,
    bubbles: e,
    cancelable: true,
    view: window,
  };
}
function WD(a) {
  a.dispatchEvent(new PointerEvent("pointerover", { ...yn(a), pointerType: "mouse" }));
  a.dispatchEvent(new PointerEvent("pointerenter", { ...yn(a, false), pointerType: "mouse" }));
  a.dispatchEvent(new MouseEvent("mouseover", yn(a)));
  a.dispatchEvent(new MouseEvent("mouseenter", yn(a, false)));
  a.dispatchEvent(new MouseEvent("mousemove", yn(a)));
  tv = a;
}
function XD() {
  const a = tv;
  tv = null;
  if (a) {
    a.dispatchEvent(new PointerEvent("pointerout", { ...yn(a), pointerType: "mouse" }));
    a.dispatchEvent(new PointerEvent("pointerleave", { ...yn(a, false), pointerType: "mouse" }));
    a.dispatchEvent(new MouseEvent("mouseout", yn(a)));
    a.dispatchEvent(new MouseEvent("mouseleave", yn(a, false)));
  }
}
function Cf(a, e = false) {
  if (e) return a.dispatchEvent(new MouseEvent("contextmenu", { ...yn(a), button: 2, buttons: 2 }));
  if (a.matches("input, select, a[href]")) return a.click();
  a.dispatchEvent(new MouseEvent("click", { ...yn(a), detail: 1 }));
}
function Tf() {
  XD();
  for (const a of document.querySelectorAll(`.${rs}`)) a.classList.remove(rs);
}
let Ro = null;
function h1(el) {
  var n, o;
  if (el.id) return `#${el.id}`;
  const e = [...el.classList]
      .filter((i) => !/^(sel|active|pad-hover|has-new|worn|equipped|filled)$/.test(i))
      .join("."),
    t = Object.entries(el.dataset)
      .map(([key, value]) => `${key}=${value}`)
      .join(",");
  return `${((o = (n = el.parentElement) == null ? undefined : n.closest("[id]")) == null ? undefined : o.id) ?? ""}>${el.tagName}.${e}[${t}]`;
}
function Ks(el) {
  if (!el.matches(u1) && !el.hasAttribute("tabindex")) {
    el.setAttribute("tabindex", "-1");
  }
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: "nearest", inline: "nearest" });
  ET();
  Tf();
  for (let el2 = el; el2 && el2 !== document.body; el2 = el2.parentElement) el2.classList.add(rs);
  WD(el);
  const rect = el.getBoundingClientRect();
  Ro = { key: h1(el), x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  Cm = true;
}
function k2(a) {
  if (!Ro || !a.length) return null;
  const e = a.find((n) => h1(n) === Ro.key);
  if (e) return e;
  let t = null,
    s = 1 / 0;
  for (const n of a) {
    const rect = n.getBoundingClientRect(),
      dist = Math.hypot(rect.left + rect.width / 2 - Ro.x, rect.top + rect.height / 2 - Ro.y);
    if (dist < s) {
      s = dist;
      t = n;
    }
  }
  return t;
}
const YD = 8e3;
let mp = 0;
function JD(el, e) {
  if (!Ro) return false;
  let t = false;
  for (const s of el.querySelectorAll(":disabled"))
    if (h1(s) === Ro.key && isVisible(s)) {
      t = true;
      break;
    }
  return t ? (mp || (mp = e), e - mp < YD) : ((mp = 0), false);
}
function CT(el) {
  const e = [...el.querySelectorAll(wT)].filter((t) => isVisible(t) && !t.disabled);
  return e.filter((t) => {
    var s;
    return t.parentElement === ((s = e[0]) == null ? undefined : s.parentElement);
  });
}
function TT(el) {
  const e = [...el.querySelectorAll(kT)].filter((t) => isVisible(t) && !t.disabled);
  return e.filter((t) => {
    var s;
    return t.parentElement === ((s = e[0]) == null ? undefined : s.parentElement);
  });
}
function x2(a, e) {
  const t = TT(a);
  if (t.length < 2) return;
  const s = Math.max(
    0,
    t.findIndex((el) => el.classList.contains("active")),
  );
  Cf(t[(s + e + t.length) % t.length]);
}
function S2(a, e) {
  const t = CT(a);
  if (t.length < 2) return false;
  const s = Math.max(
    0,
    t.findIndex((el) => el.classList.contains("active")),
  );
  Cf(t[(s + e + t.length) % t.length]);
  return true;
}
function QD(a, e, t, s) {
  const n = p1(a, e, t, s);
  if (n) {
    Ks(n);
  }
}
function p1(a, e, t, s) {
  const n = Zb(e),
    o = n.left + n.width / 2,
    i = n.top + n.height / 2;
  let r = null,
    l = 1 / 0,
    c = false;
  for (const u of a) {
    if (u === e) continue;
    const h = Zb(u),
      m = h.left + h.width / 2 - o,
      f = h.top + h.height / 2 - i,
      g = m * t + f * s;
    if (g <= 4) continue;
    const y = Math.abs(m * s - f * t),
      p = t ? h.top < n.bottom && h.bottom > n.top : h.left < n.right && h.right > n.left;
    if ((!p && y > g * (t ? 0.5 : 2.5)) || (c && !p)) continue;
    const b = g + y * 2.5;
    if ((p && !c) || b < l) {
      l = b;
      r = u;
      c = p;
    }
  }
  return r;
}
const Af = new Map();
function ro(a, e, t) {
  Af.set(a, e);
  if (t) {
    uh.set(a, t);
  } else {
    uh.delete(a);
  }
}
function av(a) {
  Af.delete(a);
  uh.delete(a);
}
const uh = new Map();
let wi = null;
let sv = "";
function Jl(a) {
  const e = a != null && a.length ? a.map((t) => t.join(":")).join("|") : "";
  if (e !== sv) {
    sv = e;
    if (!wi) {
      wi = document.createElement("div");
      wi.id = "pad-hints";
      document.body.appendChild(wi);
    }
    wi.classList.toggle("hidden", !e);
    wi.innerHTML = (a ?? [])
      .map(([t, s]) => `<span><kbd>${translate(t)}</kbd>${translate(s)}</span>`)
      .join("");
  }
  ZD();
}
function ZD() {
  const partyFrameEl = document.getElementById("party-frame");
  if (!partyFrameEl || document.documentElement.classList.contains("touch")) return;
  let e = "";
  if (wi && sv && isVisible(partyFrameEl)) {
    const t = parseFloat(getComputedStyle(partyFrameEl).zoom) || 1;
    e = `${Math.round((window.innerHeight - wi.getBoundingClientRect().top + 8) / t)}px`;
  }
  if (partyFrameEl.style.bottom !== e) {
    partyFrameEl.style.bottom = e;
  }
}
function AT(a) {
  const e = [];
  if (a instanceof HTMLInputElement && a.type === "range") {
    e.push(["←/→", "Ajustar"]);
  } else {
    if (a instanceof HTMLSelectElement) {
      e.push(["←/→", "Cambiar"]);
    } else {
      if (a) {
        e.push(["A", a instanceof HTMLInputElement && a.type === "checkbox" ? "Marcar" : "Elegir"]);
      }
    }
  }
  e.push(["B", "Atrás"]);
  return e;
}
function eN(a, e) {
  const t = e.filter(([i]) => i !== "LB/RB" && i !== "LT/RT"),
    s = [];
  if (CT(a).length >= 2) {
    s.push(["LB/RB", "Pestañas"]);
  }
  const n = TT(a);
  if (n.length >= 2) {
    s.push(["LT/RT", n[0].classList.contains("tree-tab") ? "Rama" : "Filtro"]);
  }
  const idx = t.findIndex(([i]) => i === "B");
  return idx < 0 ? [...t, ...s] : [...t.slice(0, idx), ...s, ...t.slice(idx)];
}
function focusIf(a) {
  if (a) {
    Ks(a);
  }
}
const Un = p1;
let ji = null;
function M2(el) {
  if (ji && ji !== el) {
    ji.classList.remove(rs);
  }
  ji = el;
  if (el) {
    ET();
    el.classList.add(rs);
  }
}
function tN(a, e) {
  if (!e) return false;
  if (a instanceof HTMLInputElement && a.type === "range") {
    const t = Number(a.min || 0),
      s = Number(a.max || 100),
      n = Number(a.step) || 1,
      o = Math.max(n, Math.round((s - t) / 20 / n) * n);
    a.value = String(Math.min(s, Math.max(t, Number(a.value) + e * o)));
  } else if (a instanceof HTMLSelectElement) {
    const t = a.selectedIndex + e;
    if (t < 0 || t >= a.options.length) return true;
    a.selectedIndex = t;
  } else return false;
  a.dispatchEvent(new Event("input", { bubbles: true }));
  a.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}
const $2 = (a) => a.scrollHeight > a.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(a).overflowY);
function E2(a, el) {
  for (let t = a; t && el.contains(t); t = t.parentElement) if ($2(t)) return t;
  return [...el.querySelectorAll("*")].find($2) ?? null;
}
function fp(a) {
  window.dispatchEvent(new KeyboardEvent("keydown", { key: a, bubbles: true }));
  window.dispatchEvent(new KeyboardEvent("keyup", { key: a, bubbles: true }));
}
const C2 = (a) => (Math.abs(a) < Mc ? 0 : a);
const Os = { x: 0, y: 0 };
function aN(a, e) {
  const dist = Math.hypot(a, e);
  if (dist < Mc) {
    Os.x = Os.y = 0;
    return;
  }
  const s = Math.min(1, (dist - Mc) / (1 - Mc)) / dist;
  Os.x = a * s;
  Os.y = e * s;
}
const nv = [];
const T2 = 0.3;
const sN = 0.9;
const LT = 1.05;
const nN = 2e3;
function oN(a, e) {
  let t = nv[a];
  if (!t || t.id !== e.id || t.axes.length !== e.axes.length || t.pressed.length !== e.buttons.length) {
    const len = e.axes.length,
      len2 = e.buttons.length;
    t = nv[a] = {
      id: e.id,
      off: new Uint8Array(len),
      zeroAt: new Float64Array(len),
      trig: new Uint8Array(len),
      btn: new Int8Array(len2),
      btnAxis: new Int8Array(len2),
      tentative: new Uint8Array(len2),
      axes: new Float32Array(len),
      pressed: new Uint8Array(len2),
      seen: false,
    };
  }
  return t;
}
function iN(a, e, t) {
  const axes = a.axes,
    buttons = a.buttons;
  if (!e.seen) {
    e.seen = true;
    for (let o = 0; o < axes.length; o++) {
      e.axes[o] = axes[o];
      e.off[o] = Math.abs(axes[o]) > Mc ? 1 : 0;
    }
    for (let o = 0; o < buttons.length; o++) e.pressed[o] = buttons[o].pressed ? 1 : 0;
    return;
  }
  for (let o = 0; o < buttons.length; o++) {
    const i = buttons[o].pressed ? 1 : 0;
    if (i !== e.pressed[o]) {
      if (((e.pressed[o] = i), i)) {
        if (e.btn[o]) continue;
        for (let r = 0; r < axes.length; r++) {
          const l = axes[r] - e.axes[r];
          if (!(Math.abs(l) < T2 || Math.abs(axes[r]) < sN || Math.abs(axes[r]) > LT)) {
            e.btn[o] = l < 0 ? -1 : 1;
            e.btnAxis[o] = r;
            e.tentative[o] = 1;
            e.trig[r]++;
            break;
          }
        }
      } else if (e.tentative[o]) {
        e.tentative[o] = 0;
        const r = e.btnAxis[o];
        if (Math.abs(axes[r] - e.axes[r]) < T2) {
          e.btn[o] = 0;
          e.trig[r]--;
        }
      }
    }
  }
  for (let o = 0; o < axes.length; o++) {
    e.axes[o] = axes[o];
    if (e.off[o]) {
      e.zeroAt[o] = Math.abs(axes[o]) < 0.05 ? e.zeroAt[o] || t : 0;
    }
  }
}
function ru(a, e, t, s) {
  const n = a.axes[t] ?? 0;
  if (!e || t >= e.off.length) return n;
  if (e.trig[t] || Math.abs(n) > LT) return 0;
  if (e.off[t]) {
    if (!e.zeroAt[t] || s - e.zeroAt[t] < nN) return 0;
    e.off[t] = 0;
  }
  return n;
}
let bs = new Uint8Array(32);
let Lf = new Uint8Array(32);
let ov = false;
function rN(a, e) {
  const t = Lf;
  Lf = bs;
  bs = t;
  bs.fill(0);
  ov = false;
  const s = Math.min(a.buttons.length, bs.length);
  for (let n = 0; n < s; n++) {
    if (!a.buttons[n].pressed) continue;
    ov = true;
    const o = e && n < e.btn.length ? e.btn[n] : 0;
    bs[o ? (o < 0 ? vT : Jb) : n] = 1;
  }
}
let Iy = -1;
let gp = "";
let A2 = 0;
let Cm = false;
let yp = null;
let Ry = false;
let li = null;
const lN = 1500;
let L2 = new Set();
const By = new Map();
let iv = 0;
let Ed = -1;
const j2 = [];
function cN(a, e, t) {
  for (let s = 0; s < a.buttons.length; s++) if (a.buttons[s].pressed) return true;
  for (let s = 0; s < a.axes.length; s++) if (Math.abs(ru(a, e, s, t)) > Mc) return true;
  return false;
}
function dN() {
  var o;
  const a = (o = navigator.getGamepads) == null ? undefined : o.call(navigator);
  if (!a) return null;
  const now = performance.now();
  let t = null,
    s = null;
  for (let i = 0; i < a.length; i++) {
    const r = a[i];
    if (!r || !r.connected || r.buttons.length <= Qb) {
      if (Ed === i) {
        Ed = -1;
      }
      continue;
    }
    const l = r.mapping === "standard" ? null : oN(i, r);
    if (r.timestamp !== j2[i] || (l && !l.seen)) {
      j2[i] = r.timestamp;
      if (l) {
        iN(r, l, now);
      }
      if (cN(r, l, now)) {
        Ed = i;
      }
    }
    if (!t && r.mapping === "standard") {
      t = r;
    }
    s ?? (s = r);
  }
  return (Ed >= 0 ? a[Ed] : null) ?? t ?? s;
}
function jT() {
  requestAnimationFrame(jT);
  d1(PT);
}
function PT() {
  var M, E, $, C, L;
  iv = performance.now();
  const a = settings.gamepad ? dN() : null;
  if (!a) {
    inputAxes.move.x = inputAxes.move.y = inputAxes.look.x = inputAxes.look.y = 0;
    bs.fill(0);
    Iy = -1;
    if (!settings.gamepad && document.body.classList.contains("pad-nav")) {
      document.body.classList.remove("pad-nav");
      Tf();
      Cm = false;
    }
    Jl(null);
    return;
  }
  const e = a.mapping === "standard" ? null : (nv[a.index] ?? null);
  if ((rN(a, e), e && a.index !== Iy && Lf.set(bs), (Iy = a.index), !document.hasFocus())) {
    inputAxes.move.x = inputAxes.move.y = inputAxes.look.x = inputAxes.look.y = 0;
    return;
  }
  const t = (T) => bs[T] === 1 && Lf[T] === 0,
    s = iv;
  aN(ru(a, e, 0, s), ru(a, e, 1, s));
  const n = C2(ru(a, e, 2, s)),
    o = C2(ru(a, e, 3, s));
  if (ov || Os.x || Os.y || n || o) {
    document.body.classList.add("pad-nav");
    T5();
  }
  const i = FD(),
    r = i[0] ?? null,
    l = i.filter((T) => !L2.has(T));
  L2 = new Set(i);
  for (const T of l) By.delete(T);
  if (!r) {
    if (Cm) {
      Tf();
      Cm = false;
    }
    const chatInputEl = document.getElementById("chat-input");
    if (chatInputEl && document.activeElement === chatInputEl) {
      inputAxes.move.x = inputAxes.move.y = inputAxes.look.x = inputAxes.look.y = 0;
      if (t(_y)) {
        if ((M = chatInputEl.form) != null) {
          M.requestSubmit();
        }
      }
      if (t(pp)) {
        chatInputEl.blur();
      }
      Jl(
        document.body.classList.contains("pad-nav")
          ? [
              ["A", "Enviar"],
              ["B", "Cerrar chat"],
            ]
          : null,
      );
      return;
    }
    inputAxes.move.x = Os.x;
    inputAxes.move.y = Os.y;
    inputAxes.look.x = n + (bs[u2] ? 1 : 0) - (bs[d2] ? 1 : 0);
    inputAxes.look.y = o;
    if (t(Qb)) {
      fp("Escape");
    }
    if (ji != null && ji.isConnected && document.body.classList.contains("pad-nav")) {
      ji.classList.add(rs);
    }
    const q = Af.get("town"),
      j = (O, A = 0) => (q == null ? undefined : q({ kind: O, dx: A, dy: 0, focused: null })) ?? false;
    if (t(m2)) {
      j("move", -1);
    }
    if (t(f2)) {
      j("move", 1);
    }
    if (t(pp)) {
      j("B");
    }
    const chatEmoteEl = document.getElementById("chat-emote");
    if (t(h2) && chatInputEl && isVisible(chatInputEl) && !chatInputEl.disabled) {
      chatInputEl.focus();
    }
    if (t(p2) && chatEmoteEl && isVisible(chatEmoteEl)) {
      chatEmoteEl.click();
    }
    const lobbyPromptEl = document.getElementById("lobby-prompt");
    if (t(_y) && !j("A") && lobbyPromptEl && isVisible(lobbyPromptEl)) {
      lobbyPromptEl.click();
    }
    const bankBtnEl = document.getElementById("bank-btn");
    if (t(c2)) {
      if (bankBtnEl && !bankBtnEl.disabled && isVisible(bankBtnEl)) {
        bankBtnEl.click();
      } else {
        fp("c");
      }
    }
    const partyFrameEl = document.getElementById("party-frame");
    if (t(Jb) && partyFrameEl && isVisible(partyFrameEl)) {
      Rr = partyFrameEl;
    }
    const lobbyFriendsEl = document.getElementById("lobby-friends"),
      lobbySwitchEl = document.getElementById("lobby-switch");
    if (t(l2) && lobbyFriendsEl && isVisible(lobbyFriendsEl)) {
      lobbyFriendsEl.click();
    }
    if (t(DD) && lobbySwitchEl && isVisible(lobbySwitchEl)) {
      lobbySwitchEl.click();
    }
    const lobbyUiEl = document.getElementById("lobby-ui"),
      G = [...(((E = uh.get("town")) == null ? undefined : E(null)) ?? [])];
    if (lobbyPromptEl && isVisible(lobbyPromptEl) && !G.some(([O]) => O === "A")) {
      G.push(["A", "Hablar"]);
    }
    if (chatInputEl && isVisible(chatInputEl) && !chatInputEl.disabled) {
      G.push(["↑", "Chat"]);
    }
    if (chatEmoteEl && isVisible(chatEmoteEl)) {
      G.push(["↓", "Emotes"]);
    }
    if (lobbyFriendsEl && isVisible(lobbyFriendsEl)) {
      G.push(["X", "Amigos"]);
    }
    G.push(["Y", "Personaje"]);
    if (partyFrameEl && isVisible(partyFrameEl)) {
      G.push(["RT", "Grupo"]);
    }
    if (lobbySwitchEl && isVisible(lobbySwitchEl)) {
      G.push(["Select", "Cambiar personaje"]);
    }
    G.push(["Start", "Opciones"]);
    Jl(document.body.classList.contains("pad-nav") && lobbyUiEl && isVisible(lobbyUiEl) ? G : null);
    return;
  }
  inputAxes.move.x = inputAxes.move.y = inputAxes.look.x = inputAxes.look.y = 0;
  if (r !== yp) {
    if (yp) {
      By.set(yp, Ro);
    }
    Ro = By.get(r) ?? null;
  }
  yp = r;
  const c = Af.get(r.id),
    u = (T, q = 0, j = 0) => {
      if (!c) return false;
      const activeElement2 = document.activeElement;
      return c({
        kind: T,
        dx: q,
        dy: j,
        focused: activeElement2 instanceof HTMLElement && r.contains(activeElement2) ? activeElement2 : null,
      });
    };
  let h = null;
  const m = () => h ?? (h = xT(r)),
    activeElement = document.activeElement,
    el =
      activeElement && r.contains(activeElement) && $u(activeElement) && isVisible(activeElement)
        ? activeElement
        : null,
    y = document.body.classList.contains("pad-nav"),
    p = (T) => {
      if (((h = null), u("enter"))) return;
      const q = T(m());
      if (q) {
        Ks(q);
      }
    };
  if (y && l.includes(r))
    if (((Ry = true), (li = { menu: r, until: performance.now() + lN, own: false }), (h = null), u("enter")))
      li.own = true;
    else {
      const T = g2(r, m());
      if (T) {
        Ks(T);
      }
    }
  else if (y && (li == null ? undefined : li.menu) === r && !li.own && performance.now() < li.until) {
    const T = g2(r, m());
    if (T && document.activeElement !== T) {
      Ks(T);
    }
  } else if (!el && y && m().length && !JD(r, performance.now())) {
    Ks(k2(m()) ?? ev(m()));
  } else {
    if (el && y && !el.classList.contains(rs)) {
      Ks(el);
    }
  }
  if (
    (t(_y) && !u("A") && (el ? Cf(el) : m().length || fp(" ")),
    t(l2) && !u("X") && el && Cf(el, true),
    t(c2) && u("Y"),
    t(vT) && !u("LT") && x2(r, -1),
    t(Jb) && !u("RT") && x2(r, 1),
    ((t(d2) && S2(r, -1)) || (t(u2) && S2(r, 1))) && p((T) => T[0]),
    t(pp) && r === Rr ? (Rr = null) : ((t(pp) && !u("B")) || t(Qb)) && fp("Escape"),
    o && (($ = E2(el ?? r, r)) == null || $.scrollBy(0, o * 18)),
    y)
  ) {
    const activeElement2 =
      document.activeElement instanceof HTMLElement && r.contains(document.activeElement)
        ? document.activeElement
        : null;
    Jl(
      eN(
        r,
        ((C = uh.get(r.id)) == null ? undefined : C(activeElement2)) ??
          AT(activeElement2 && $u(activeElement2) ? activeElement2 : null),
      ),
    );
  } else Jl(null);
  const b = bs[m2] || Os.x < -hp ? -1 : bs[f2] || Os.x > hp ? 1 : 0,
    v = bs[h2] || Os.y < -hp ? -1 : bs[p2] || Os.y > hp ? 1 : 0,
    x = b || v ? `${b},${v}` : "",
    now = performance.now();
  if (!x) {
    gp = "";
    Ry = false;
  } else if (!Ry) {
    if (x !== gp || now >= A2) {
      li = null;
      A2 = now + (x !== gp ? RD : BD);
      gp = x;
      const activeElement2 = document.activeElement,
        q = activeElement2 && r.contains(activeElement2) && $u(activeElement2) ? activeElement2 : null;
      if (!u("move", v ? 0 : b, v)) {
        if (q) {
          if (!tN(q, v ? 0 : b)) {
            QD(m(), q, v ? 0 : b, v);
          }
        } else {
          if (m().length) {
            Ks(k2(m()) ?? ev(m()));
          } else {
            if (v) {
              if ((L = E2(r, r)) != null) {
                L.scrollBy(0, v * 90);
              }
            }
          }
        }
      }
    }
  }
}

export { $u, AT, Jl, Ks, M2, PT, Tf, Un, av, focusIf, isVisible, iv, jT, p1, ro, xT };
