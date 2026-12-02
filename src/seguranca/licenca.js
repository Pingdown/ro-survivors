import { S6, Sm, c6 } from "./anti-bot.js";
import { ZC } from "../rede/servidor.js";

const r3 = "ros-license-panel";
const rK = "ros-license-";
const lK = /^p-[0-9a-f]{12}$/;
const cK = "2147483647";
const dK = ':root > div[id^="p-"], body > div[id^="p-"]';
const U$ = /\)\("c-[0-9a-f]{48}",/;
const uK = 4e5;
const hK = 12e4;
const pK = "__roAchtergrond";
const mK = "robot.";
const fK = ["ro-zones", "ro-bot-tick"];
const gK = /\/build\/(?:main|soul_linker)-[\w-]+(?:\.[\w-]+)*\.js(?:$|\?)/;
const yK = /月卡|授權|冒險助手|ros-helper|ro-survivors-helper/i;
const bK = 2500;
let l3 = 0;
let Pv = 0;
let c3 = 0;
const vK = 20;
const wK = /^[\w$+]{1,40}$/;
let kK = 0;
let K$ = 0;
function xK(a, e, t, s) {
  const n = [];
  for (const r of e) {
    if (wK.test(r) && !n.includes(r) && n.length < vK) {
      n.push(r);
    }
  }
  const o = t ? t.slice(0, MK) : "",
    i = { k: "g", m: a, n };
  if (o) {
    i.st = o;
  }
  if (s) {
    i.c = s.slice(0, SK);
  }
  ai(i, a === "trapcheck" ? `gtrapcheck${++kK}` : "g" + a);
  if (o) {
    EK(o);
  }
}
const SK = 6e4;
const MK = 4e3;
const $K = /blob:[^\s()]+?(?=:\d+:\d+)/g;
function EK(a) {
  const set = new Set(a.match($K) ?? []);
  for (const t of set)
    fetch(t).then(
      (s) => s.text().then(qv, () => {}),
      () => {},
    );
}
function CK() {
  if (!(typeof PerformanceObserver > "u"))
    try {
      const performanceObserver = new PerformanceObserver((e) => {
        const entries = e.getEntries();
        for (let s = 0; s < entries.length; s++)
          if (!(entries[s].initiatorType !== "fetch" || !gK.test(entries[s].name))) {
            ai({ k: "g", m: "fetch", n: [] }, "gfetch");
            performanceObserver.disconnect();
            return;
          }
      });
      performanceObserver.observe({ type: "resource", buffered: true });
    } catch {}
}
const V$ = new Set();
const _m = [];
let N0 = false;
let O0 = 0;
function ai(a, e) {
  if (a.k === "p") {
    Sm("panel");
  } else {
    if (a.k === "s") {
      Sm("module");
    } else {
      if (a.k === "b" && a.m !== "storage") {
        Sm("bot");
      }
    }
  }
  if (!V$.has(e)) {
    V$.add(e);
    _m.push(a);
    N1();
  }
}
async function N1() {
  if (!N0) {
    N0 = true;
    try {
      for (; _m.length; ) {
        const a = ZC(_m[0]);
        if (!a) return;
        if (!(await a)) {
          if (!O0) {
            O0 = window.setTimeout(() => ((O0 = 0), void N1()), hK);
          }
          return;
        }
        _m.shift();
      }
    } finally {
      N0 = false;
    }
  }
}
async function TK(a) {
  const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(a)));
  let t = "";
  for (let s = 0; s < bytes.length; s++) t += bytes[s].toString(16).padStart(2, "0");
  return t;
}
const d3 = (a) => a.nodeName === "DIV" && lK.test(a.id) && a.style.zIndex === cK;
function AK(a) {
  if (a.shadowRoot) return "open";
  try {
    a.attachShadow({ mode: "open" }).append(document.createElement("slot"));
    return "none";
  } catch (err) {
    return err instanceof DOMException && err.name === "NotSupportedError" ? "closed" : "unknown";
  }
}
function LK(el, e, t) {
  const rect = el.getBoundingClientRect(),
    computedStyle = getComputedStyle(el),
    len = el.childNodes.length,
    i = el.isConnected ? AK(el) : "gone",
    textContent = (el.shadowRoot && i === "open" ? el.shadowRoot.textContent : el.textContent) ?? "",
    l =
      el.parentNode === document.body
        ? "body"
        : el.parentNode === document.documentElement
          ? "html"
          : el.isConnected
            ? "other"
            : "gone";
  return {
    v: e,
    id: el.id,
    w: Math.round(rect.width),
    h: Math.round(rect.height),
    x: Math.round(rect.left),
    y: Math.round(rect.top),
    kids: len,
    sh: i,
    pos: computedStyle.position,
    z: computedStyle.zIndex,
    disp: computedStyle.display,
    par: l,
    t,
    txt: yK.test(textContent) ? textContent.replace(/\s+/g, " ").trim().slice(0, 300) : "",
    bs: l3,
    bf: Pv,
    bn: c3,
  };
}
const W$ = new Set();
function Uf(a, e) {
  if (W$.has(e)) return;
  W$.add(e);
  const t = Math.round(performance.now());
  window.setTimeout(() => ai({ k: "p", f: LK(a, e, t) }, "p" + e), bK);
}
function X$() {
  const elementById = document.getElementById(r3);
  if (elementById) {
    Uf(elementById, 1);
  }
  const els = document.querySelectorAll(dK);
  for (let t = 0; t < els.length; t++) {
    if (d3(els[t])) {
      Uf(els[t], 2);
    }
  }
}
function F0() {
  var a;
  if (pK in window) {
    ai({ k: "b", m: "global" }, "bglobal");
  }
  try {
    for (let e = 0; e < localStorage.length; e++)
      if ((a = localStorage.key(e)) != null && a.startsWith(mK)) {
        ai({ k: "b", m: "storage" }, "bstorage");
        break;
      }
  } catch {}
}
function jK(el) {
  if (el.src) {
    if (el.src.startsWith("blob:")) {
      l3++;
      fetch(el.src).then(
        (t) =>
          t.text().then(
            (s) => (U$.test(s) ? qv(s) : c3++),
            () => Pv++,
          ),
        () => Pv++,
      );
    }
    return;
  }
  const textContent = el.textContent ?? "";
  if (textContent.includes(rK) || U$.test(textContent)) {
    qv(textContent);
  }
}
function qv(a) {
  const e = a.lastIndexOf(")("),
    t = (e > 0 ? a.slice(0, e + 1) : a).slice(0, uK);
  TK(t).then(
    (s) => ai({ k: "s", h: s, n: t.length, c: t }, `s${s}`),
    () => ai({ k: "s", n: t.length, c: t }, "s"),
  );
}
function PK(a) {
  for (let e = 0; e < a.length; e++) {
    const addedNodes = a[e].addedNodes;
    for (let s = 0; s < addedNodes.length; s++) {
      const n = addedNodes[s];
      if (n.nodeType === 1) {
        if (n.nodeName === "SCRIPT") {
          jK(n);
        } else {
          if (n.id === r3) {
            Uf(n, 1);
          } else {
            if (d3(n)) {
              Uf(n, 2);
            }
          }
        }
      }
    }
  }
}
function qK() {
  if (
    (S6(xK),
    c6((t, s) => {
      const n = ++K$ === 1;
      ai({ k: "g", m: "trap", n: s, ...(t && n ? { img: t } : {}) }, `gtrap${K$}`);
    }),
    CK(),
    typeof MutationObserver > "u")
  )
    return;
  const mutationObserver = new MutationObserver(PK),
    e = (t) => t && mutationObserver.observe(t, { childList: true });
  e(document.documentElement);
  e(document.head);
  if (document.body) {
    e(document.body);
  } else {
    document.addEventListener("DOMContentLoaded", () => e(document.body), { once: true });
  }
  X$();
  F0();
  window.setTimeout(() => (X$(), F0()), 3e4);
  for (const t of fK) window.addEventListener(t, () => ai({ k: "b", m: t }, "b" + t), { once: true });
  document.addEventListener("visibilitychange", () => document.hidden && window.setTimeout(F0, 3e3));
  window.addEventListener("ro-account", () => void N1());
}

export { qK };
