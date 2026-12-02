import { hooks } from "../efeitos/escudos-e-faiscas.js";

let cr = null;
function nd() {
  const a = cr == null ? undefined : cr.contentWindow;
  if (a && cr != null && cr.isConnected) return a;
  try {
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    iframe.setAttribute("aria-hidden", "true");
    iframe.tabIndex = -1;
    (document.body ?? document.documentElement).appendChild(iframe);
    cr = iframe;
    return iframe.contentWindow ?? null;
  } catch {
    return null;
  }
}
function WR() {
  const a = nd();
  return a ? a.fetch.bind(a) : fetch;
}
function vx(a, e, t, s) {
  var o;
  (
    ((o = nd()) == null ? undefined : o.EventTarget.prototype.addEventListener) ??
    EventTarget.prototype.addEventListener
  ).call(a, e, t, s);
}
function xg(a) {
  var e;
  if (typeof a != "function") return "";
  try {
    return (
      ((e = nd()) == null ? undefined : e.Function.prototype.toString) ?? Function.prototype.toString
    ).call(a);
  } catch {
    return "";
  }
}
const XR = /^function (?:[gs]et )?[\w$.]*\(\) \{\s*\[native code\]\s*\}$/;
function Ow(a) {
  return typeof a == "function" && XR.test(xg(a));
}
function Fw(a) {
  var t;
  return (((t = nd()) == null ? undefined : t.Storage.prototype.getItem) ?? Storage.prototype.getItem).call(
    localStorage,
    a,
  );
}
function YR(a, e) {
  var s;
  (((s = nd()) == null ? undefined : s.Storage.prototype.setItem) ?? Storage.prototype.setItem).call(
    localStorage,
    a,
    e,
  );
}
function qb(a) {
  var t;
  (((t = nd()) == null ? undefined : t.Storage.prototype.removeItem) ?? Storage.prototype.removeItem).call(
    localStorage,
    a,
  );
}
function JR() {
  var s;
  const a = [],
    e = (n, o) => {
      if (typeof o == "function" && !Ow(o)) {
        a.push({ name: n, code: xg(o) });
      }
    };
  e("fetch", window.fetch);
  e("addEventListener", EventTarget.prototype.addEventListener);
  if (Object.prototype.hasOwnProperty.call(window, "addEventListener")) {
    e("window.addEventListener", window.addEventListener);
  }
  e("toString", Function.prototype.toString);
  e("getItem", Storage.prototype.getItem);
  e("setItem", Storage.prototype.setItem);
  if (typeof WeakRef == "function") {
    e("WeakRef", WeakRef);
  }
  const t = (s = Object.getOwnPropertyDescriptor(Document.prototype, "hidden")) == null ? undefined : s.get;
  if (t) {
    e("hidden", t);
  }
  return a;
}
let botReport = null;
const QR = "__RO_HELPER__";
const ZR = ["ROBot", "__RO_COPILOT_INSTALLED__", "__ROS_HELPER_BRIDGE__"];
const e6 = ["pickDeadline", "partyHooks"];
const t6 = [
  "ro_survivors_bot_cfg_v10",
  "ro_copilot_license_key",
  "ro_copilot_device_id",
  "ro_copilot_v2_config",
  "ro_copilot_login_user",
];
const rp = (a) => Ow(a);
let $l;
const a6 = new Set([
  "hurtPlayer",
  "damageMultiplier",
  "groundWarning",
  "enemyArrow",
  "firePatch",
  "meteorRain",
  "nearestEnemy",
  "nearestEnemies",
  "priorityEnemies",
  "priorityEnemiesOrVisible",
]);
const s6 = new Set(["finalCooldown", "finalCastTime"]);
let jh = false;
const Ur = "ro_gfx_cal";
const n6 = 168 * 36e5;
const o6 = {
  own: "t1",
  weapon: "t2",
  hooks: "t3",
  global: "t4",
  copilot: "t5",
  clicks: "t6",
  keys: "t7",
  decoy: "t8",
  cdp: "t9",
  ghost: "t10",
  rhythm: "t11",
  raf: "t12",
  server: "t13",
  panel: "t14",
  module: "t15",
  bot: "t16",
  tamper: "t17",
  known: "t18",
  headless: "t19",
};
const is = [];
const MC = 16;
let Go;
const i6 = new Set(["t1", "t2", "t3", "t4", "t5", "t12", "t14", "t15", "t16", "t17", "t18", "t19"]);
function $C() {
  if (Go != null)
    try {
      YR(Ur, `${Date.now() + n6}|${is.join(".")}|${Go}`);
    } catch {}
}
function Ea(a) {
  jh = true;
  const e = o6[a];
  if (!(is.includes(e) || is.length >= MC)) {
    is.push(e);
    $C();
  }
}
function Sg(a) {
  if (Go === a) return;
  const e = Go === undefined;
  if (((Go = a), !e)) {
    let t = 0;
    for (const s of is) {
      if (i6.has(s)) {
        is[t++] = s;
      }
    }
    is.length = t;
    jh = t > 0;
  }
  r6();
  if (is.some((t) => t[0] !== "p")) {
    $C();
  }
}
function r6() {
  try {
    const a = Fw(Ur);
    if (!a) return;
    const [e, t, s] = a.split("|");
    if (!(Number(e) > Date.now()) || s === undefined) {
      qb(Ur);
      return;
    }
    if (Go == null || s !== String(Go)) return;
    if (t && t.split(".").every((o) => /^p?t1[03]$/.test(o))) {
      qb(Ur);
      return;
    }
    jh = true;
    for (const o of (t ?? "").split(".")) {
      const i = o.startsWith("p") ? o : `p${o}`;
      if (/^pt\d{1,2}$/.test(i) && !is.includes(i) && is.length < MC) {
        is.push(i);
      }
    }
    if (!is.length) {
      is.push("pt0");
    }
  } catch {}
}
let kc = null;
const l6 = 640;
function c6(a) {
  kc = a;
}
function d6(a) {
  if (!kc) return;
  let e = null;
  if (a.width && a.height)
    try {
      const canvas = document.createElement("canvas");
      canvas.width = Math.min(l6, a.width);
      canvas.height = Math.round((canvas.width * a.height) / a.width);
      canvas.getContext("2d").drawImage(a, 0, 0, canvas.width, canvas.height);
      e = canvas.toDataURL("image/jpeg", 0.6);
    } catch {}
  kc(e, EC());
}
function u6() {
  if (kc != null) {
    kc(null, EC());
  }
}
let h6 = [];
function EC() {
  return [...h6, ...is];
}
function p6(a, e) {
  if (botReport != null) {
    botReport("trapcheck", [a ? "dead" : "alive", ...e]);
  }
}
function Sm(a) {
  Ea(a);
}
function m6() {
  var a;
  jh = false;
  is.length = 0;
  try {
    const e = (a = Fw(Ur)) == null ? undefined : a.split("|")[2];
    if (e === undefined || (Go != null && e === String(Go))) {
      qb(Ur);
    }
  } catch {}
}
function f6(a) {
  if (botReport) {
    botReport("clicks", [], a);
    Ea("clicks");
  }
}
function g6(a) {
  if (botReport) {
    botReport("keys", [], a);
    Ea("keys");
  }
}
function y6(a) {
  if (botReport) {
    botReport("decoy", [], a);
    Ea("decoy");
  }
}
function b6(a) {
  if (botReport) {
    botReport("cdp", a);
    Ea("cdp");
  }
}
function v6(a, e) {
  if (botReport) {
    botReport("rhythm", a);
    if (e) {
      Ea("rhythm");
    }
  }
}
const w6 = /userscript\.html|\.user\.js/;
const k6 = `function (f) {
    if (typeof f !== 'function') return reflectApply(requestAnimationFrame_, this, arguments);
    let r;
    const upr = pr;
    const g = function (_timeRes, ..._args) {
      const totalArgs = arguments;
      const thisArg = this;
      const q1 = tl_.currentTime;
      h2(r, upr).then(() => {
        totalArgs[0] = (totalArgs[0] - (q1 - tl_.currentTime)) || totalArgs[0];
        az.delete(r) && reflectApply(f, thisArg, totalArgs);
      }).catch(errCatch);
    };
    if (lastPr !== pr) queueMicrotask_(act);
    r = requestAnimationFrame_(g);
    return r;
  }`;
function wx(a, e) {
  if (!botReport) return;
  const t = w6.test(a),
    s =
      t &&
      e.replace(
        /\r\n/g,
        `
`,
      ) === k6;
  botReport("raf", [s ? "tamer" : t ? "userscript" : "other"], a || undefined, e || undefined);
  if (t && !s) {
    Ea("raf");
  }
}
function x6(a, e, t) {
  if (botReport) {
    botReport("ghost", a, e || undefined);
    if (t) {
      Ea("ghost");
    }
  }
}
const Kr = Object.keys(hooks);
let sh = null;
const kx = new WeakMap();
function S6(a) {
  sh = Kr.map((e) => hooks[e].length);
  botReport = a;
}
function M6(a) {
  let e = kx.get(a);
  if (e) return e;
  e = new Set();
  for (let t = a; t && t !== Object.prototype; t = Object.getPrototypeOf(t))
    for (const s of Object.getOwnPropertyNames(t)) {
      if (s === "constructor") continue;
      const ownPropertyDescriptor = Object.getOwnPropertyDescriptor(t, s);
      if (ownPropertyDescriptor && typeof ownPropertyDescriptor.value == "function") {
        e.add(s);
      }
    }
  kx.set(a, e);
  return e;
}
function vy(a, e) {
  const prototypeOf = Object.getPrototypeOf(a);
  if (!prototypeOf || prototypeOf === Object.prototype) return e;
  const s = M6(prototypeOf),
    n = a;
  for (const key of Object.keys(a)) {
    if (s.has(key) && typeof n[key] == "function") {
      (e ?? (e = [])).push(key);
    }
  }
  return e;
}
const $6 = { call: (a) => xg(a) };
const CC = 2e4;
const sf = 6e4;
const nf = new Set();
function wy(a, e) {
  if (nf.has(a)) return;
  nf.add(a);
  let t = "";
  const set = new Set();
  for (const [n, o] of e) {
    if (typeof o != "function" || set.has(o)) continue;
    set.add(o);
    let i;
    try {
      i = $6.call(o);
    } catch {
      continue;
    }
    if (
      ((t += `// ${n}
${i.slice(0, CC)}

`),
      t.length >= sf)
    )
      break;
  }
  return t ? t.slice(0, sf) : undefined;
}
function E6() {
  const a = [];
  if (sh)
    for (let t = 0; t < Kr.length; t++) {
      const s = hooks[Kr[t]];
      for (let n = sh[t]; n < s.length; n++) a.push([`HOOKS.${Kr[t]}[${n}]`, s[n]]);
    }
  const tick = hooks.tick;
  hooks.start.forEach((t, s) => tick.includes(t) && a.push([`HOOKS.start[${s}] (también en tick)`, t]));
  return a;
}
function C6() {
  let a = null;
  if (sh)
    for (let t = 0; t < Kr.length; t++) {
      if (hooks[Kr[t]].length > sh[t]) {
        (a ?? (a = [])).push(Kr[t]);
      }
    }
  const tick = hooks.tick;
  for (const t of hooks.start) if (tick.includes(t)) return (a ?? (a = [])).concat("start+tick");
  return a;
}
function T6() {
  let a = null,
    e = false;
  for (const t of ZR) {
    if (t in globalThis) {
      (a ?? (a = [])).push(t);
      e = true;
    }
  }
  for (const t of e6) {
    if (Object.getOwnPropertyDescriptor(Object.prototype, t)) {
      (a ?? (a = [])).push(t);
      e = true;
    }
  }
  if (document.getElementById("ros-helper-panel")) {
    (a ?? (a = [])).push("panel");
    e = true;
  }
  if (document.documentElement.hasAttribute("data-ros-radar")) {
    (a ?? (a = [])).push("radar");
    e = true;
  }
  try {
    if (!rp(Object.defineProperty)) {
      (a ?? (a = [])).push("defineProperty");
    }
    if (!rp(EventTarget.prototype.addEventListener)) {
      (a ?? (a = [])).push("addEventListener");
    }
    if (!rp(EventTarget.prototype.removeEventListener)) {
      (a ?? (a = [])).push("removeEventListener");
    }
    if (!rp(Document.prototype.hasFocus)) {
      (a ?? (a = [])).push("hasFocus");
    }
  } catch {}
  if ($l === undefined) {
    $l = null;
    try {
      for (const t of t6) {
        if (localStorage.getItem(t) !== null) {
          ($l ?? ($l = [])).push(t);
        }
      }
    } catch {}
  }
  if ($l) {
    (a ?? (a = [])).push(...$l);
  }
  return a && (e || $l) ? { names: a, sure: e } : null;
}
function xx(a) {
  if (botReport != null) {
    botReport("tamper", [`fake_event_${a}`]);
  }
  Ea("tamper");
}
let of = null;
function A6(a) {
  of = a;
}
const L6 = [
  "ro_survivors_helper_v14",
  "ro_survivors_helper_v16",
  "ro_survivors_helper_v17",
  "ro_survivors_pick_history_v1",
  "roHelperCode",
  "roHelperPass",
  "roHelperLogV1",
];
const j6 = ["__roBattleGame"];
const P6 =
  '[id^="ro-helper-"],[id^="ro-h-"],[id^="ro-items-"],[id^="ro-modal-"],[id^="ro-diff-"],[id^="rh-lock"],[id^="hans-"],[id^="ro-forest-camp"],[id^="ro-loot-journal"],[id^="ro-rogue-loot"]';
let Sx = false;
const Mx = /HeadlessChrome/;
let $x = false;
function q6() {
  var t;
  if ($x) return null;
  $x = true;
  const a = navigator;
  if (Mx.test(a.userAgent)) return "ua";
  const e = (t = a.userAgentData) == null ? undefined : t.brands;
  if (e) {
    for (const s of e) if (Mx.test(s.brand)) return "brand";
  }
  return null;
}
const _6 = /RO-Survivor\s*v?\d+\.\d+/;
const I6 = /停止\s*[(（]\s*F8/;
const R6 = 600;
let TC;
function Ex(el) {
  const shadowRoot = el.shadowRoot;
  for (let t = 0; t < 2; t++) {
    const s = t ? (shadowRoot == null ? undefined : shadowRoot.textContent) : el.textContent;
    if (!(!s || s.length > R6 || !I6.test(s) || !_6.test(s))) {
      TC ??
        (TC = (t ? `<!-- shadow root de ${el.tagName} -->` + shadowRoot.innerHTML : el.outerHTML).slice(
          0,
          sf,
        ));
      return `dom_text_${el.tagName}${el.id ? "_" + el.id : ""}`.replace(/\W/g, "_").slice(0, 40);
    }
  }
  return null;
}
function B6() {
  const documentElement = document.documentElement;
  for (
    let firstElementChild = documentElement.firstElementChild;
    firstElementChild;
    firstElementChild = firstElementChild.nextElementSibling
  ) {
    if (firstElementChild === document.head || firstElementChild === document.body) continue;
    const s = Ex(firstElementChild);
    if (s) return s;
  }
  const body = document.body;
  if (body)
    for (
      let firstElementChild = body.firstElementChild;
      firstElementChild;
      firstElementChild = firstElementChild.nextElementSibling
    ) {
      const s = Ex(firstElementChild);
      if (s) return s;
    }
  return null;
}
function D6() {
  var n;
  const a = [];
  if (!Sx) {
    Sx = true;
    for (const o of L6)
      try {
        if (Fw(o) !== null) {
          a.push(`key_${o}`);
        }
      } catch {}
    for (const o of j6) {
      if (o in globalThis) {
        a.push(`global_${o}`);
      }
    }
  }
  const el = document.querySelector(P6);
  if (el) {
    a.push(`dom_${el.id.replace(/\W/g, "_").slice(0, 30)}`);
  }
  const t = B6();
  if (t) {
    a.push(t);
  }
  const s = (n = document.querySelector("#minimap canvas")) == null ? undefined : n.getContext("2d");
  if (s) {
    for (const key of Object.keys(s))
      if (typeof s[key] == "function") {
        a.push(`radar_${key}`);
        break;
      }
  }
  return a;
}
const N6 = /\/env\b/;
const ky = `
`;
const O6 = /\.(?:enemies|stageId)\b/;
let Cx = false;
function F6(a) {
  const e = [],
    prototypeOf = Object.getPrototypeOf(a);
  if (of && prototypeOf.springTrap !== of) {
    e.push("springTrap");
  }
  const ownPropertyDescriptor = Object.getOwnPropertyDescriptor(a, "trapAt");
  if (ownPropertyDescriptor && (ownPropertyDescriptor.get || ownPropertyDescriptor.set)) {
    e.push("trapAt");
  }
  if (Object.getOwnPropertyDescriptor(prototypeOf, "trapAt")) {
    e.push("trapAt_proto");
  }
  const n = e.length > 0;
  if (!Cx) {
    Cx = true;
    const o = JR(),
      i = o.some((u) => u.name === "fetch" && N6.test(u.code)),
      r = o.some((u) => (u.name === "getItem" || u.name === "setItem") && u.code.includes(Ur)),
      l = o.some((u) => u.name === "WeakRef" && O6.test(u.code));
    for (const u of o) e.push(u.name);
    if (i) {
      e.push("fetch_env");
    }
    if (r) {
      e.push("storage_key");
    }
    if (l) {
      e.push("weakref_game");
    }
    const c = o
      .map((u) => "// " + u.name + ky + u.code.slice(0, CC))
      .join(ky + ky)
      .slice(0, sf);
    if (e.length && botReport) {
      botReport("tamper", e, undefined, c || undefined);
    }
    if (n || i || r || l) {
      Ea("tamper");
    }
    return;
  }
  if (n) {
    if (botReport != null) {
      botReport("tamper", e);
    }
    Ea("tamper");
  }
}
function xy(a) {
  if (!botReport) return;
  const e = vy(a, null);
  if (e) {
    const r = a;
    botReport(
      "own",
      e,
      undefined,
      wy(
        "own",
        e.map((l) => [`game.${l}`, r[l]]),
      ),
    );
    if (e.some((l) => a6.has(l))) {
      Ea("own");
    }
  }
  let t = null;
  for (const weapon of a.weapons) t = vy(weapon, t);
  if (t) {
    const r = [];
    if (!nf.has("weapon"))
      for (const weapon of a.weapons)
        for (const c of vy(weapon, null) ?? []) r.push([`${weapon.id}.${c}`, weapon[c]]);
    botReport("weapon", t, undefined, wy("weapon", r));
    if (t.some((l) => s6.has(l))) {
      Ea("weapon");
    }
  }
  const s = C6();
  if (s) {
    botReport("hooks", s, undefined, nf.has("hooks") ? undefined : wy("hooks", E6()));
    Ea("hooks");
  }
  if (QR in globalThis) {
    botReport("global", []);
    Ea("global");
  }
  const n = T6();
  if (n) {
    botReport("copilot", n.names);
    if (n.sure) {
      Ea("copilot");
    }
  }
  F6(a);
  const o = D6();
  if (o.length) {
    botReport("known", o, undefined, TC);
    Ea("known");
  }
  const i = q6();
  if (i) {
    botReport("headless", [i]);
    Ea("headless");
  }
  if (jh) {
    (of ?? a.springTrap).call(a);
  }
}

export { A6, Ow, S6, Sg, Sm, WR, b6, c6, d6, f6, g6, m6, p6, u6, v6, vx, wx, x6, xg, xx, xy, y6 };
