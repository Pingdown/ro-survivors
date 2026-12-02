import { E4, ff } from "../interface/instalar-app.js";
import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { settings } from "../config/preferencias.js";
import { ZY, translate } from "../i18n/traducao.js";
import { MONSTERS } from "../dados/monstros.js";

const C4 = [5, 1];
let $a = { state: "ok" };
const HC = [];
const GC = [];
let My = [];
let yo = null;
let Ox = 0;
function Fx() {
  return $a;
}
const $y = "ro-survivors-maint-key";
let Kw = "";
function T4() {
  try {
    const a = new URL(location.href),
      e = a.searchParams.get("acceso");
    if (e !== null) {
      if (e && e !== "off") {
        localStorage.setItem($y, e);
      } else {
        localStorage.removeItem($y);
      }
      a.searchParams.delete("acceso");
      history.replaceState(null, "", a.href);
    }
    Kw = localStorage.getItem($y) ?? "";
  } catch {}
}
T4();
const zc = () => Kw;
const Db = () => $a.state === "maintenance" && !Kw;
function UC(a) {
  HC.push(a);
}
function A4(a) {
  GC.push(a);
}
function KC(a = $a) {
  return a.at
    ? new Date(a.at).toLocaleTimeString(ZY(), { hour: "2-digit", minute: "2-digit", timeZoneName: "short" })
    : "";
}
function VC(a = $a) {
  const e = Math.max(0, (a.at ?? 0) - Date.now());
  return `${Math.floor(e / 6e4)}:${String(Math.floor((e % 6e4) / 1e3)).padStart(2, "0")}`;
}
function rc(a = $a) {
  const [e, t, s] = (a.message ?? "").split("||");
  return settings.lang === "zh-TW" && s != null && s.trim()
    ? s.trim()
    : (settings.lang !== "es" && t ? t : (e ?? "")).trim();
}
function oh(a = $a) {
  if (a.state === "maintenance")
    return rc(a) || translate("Estamos actualizando el servidor. Volvemos en unos minutos.");
  if (a.state === "info") return rc(a);
  if (a.state !== "warn" || !a.at) return "";
  const e = Math.max(0, a.at - Date.now()),
    t = Math.floor(e / 6e4),
    s = Math.floor((e % 6e4) / 1e3);
  return (
    translate("Mantenimiento a las {time} (en {left}): el servidor se actualizará.", {
      time: KC(a),
      left: `${t}:${String(s).padStart(2, "0")}`,
    }) + (rc(a) ? ` ${rc(a)}` : "")
  );
}
function ol(a) {
  const state = $a.state;
  if (JSON.stringify(a) !== JSON.stringify($a)) {
    $a = a;
    for (const t of My) clearTimeout(t);
    if (((My = []), $a.state === "warn" && $a.at))
      for (const t of C4) {
        const s = $a.at - t * 6e4 - Date.now();
        if (s > 0) {
          My.push(window.setTimeout(() => GC.forEach((n) => n(t)), s));
        }
      }
    XC();
    for (const t of HC) t($a);
    if (state === "maintenance" && $a.state === "ok") {
      ff();
    }
  }
}
const L4 =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 11v6M12 7.2v.1" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
const WC =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
let zx = 0;
function XC() {
  if ($a.state !== "warn" && $a.state !== "info") {
    if (yo != null) {
      yo.remove();
    }
    yo = null;
    clearInterval(Ox);
    return;
  }
  if (!yo) {
    const el = (yo = document.createElement("div"));
    el.id = "maint-banner";
    el.innerHTML = `<span class="mb-ico">${WC}</span><span class="mb-left"></span><span class="mb-text"></span>`;
    for (const e of ["pointerdown", "touchstart", "mousedown"])
      el.addEventListener(e, (ev) => ev.stopPropagation());
    el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      clearTimeout(zx);
      if (el.classList.toggle("open")) {
        zx = window.setTimeout(() => el.classList.remove("open"), 8e3);
      }
      YC(el);
    });
    document.body.appendChild(el);
    Ox = window.setInterval(() => {
      if (yo) {
        Hx(yo);
      }
    }, 1e3);
  }
  Hx(yo);
}
function Hx(el) {
  const e = $a.state === "info";
  if (el.classList.contains("info") !== e) {
    el.classList.toggle("info", e);
    el.querySelector(".mb-ico").innerHTML = e ? L4 : WC;
  }
  el.querySelector(".mb-left").textContent = e ? "" : VC();
  el.querySelector(".mb-text").textContent = oh();
  el.title = oh();
  el.classList.toggle("compact", document.documentElement.classList.contains("touch") || innerWidth <= 700);
  YC(el);
}
const j4 = ["#lobby-place", "#timer-box", "#boss-bar", "#endless-hud"];
const P4 = ["#lobby-actions", "#basic-info", "#minimap", "#timer-box"];
const cp = (a) => {
  const el = document.querySelector(a);
  return el != null && el.getClientRects().length ? el.getBoundingClientRect() : null;
};
const q4 = 320;
function YC(el) {
  let e = 0;
  for (const r of j4) {
    const l = cp(r);
    if (
      l != null &&
      l.height &&
      l.top < innerHeight / 3 &&
      l.left < innerWidth / 2 &&
      l.right > innerWidth / 2
    ) {
      e = Math.max(e, l.bottom);
    }
  }
  let t = null;
  const s = e ? null : cp("#charcreate .create-window"),
    n = e || s ? null : cp("#profile-bar");
  if (s && s.left - 28 >= 200) {
    t = [14, 14, Math.min(400, s.left - 28)];
  } else {
    if (n) {
      t = [n.bottom + 8, n.left, n.width];
    }
  }
  let o = innerWidth / 2 - 12,
    i = 0;
  if (!t)
    for (const r of P4) {
      const l = cp(r);
      if (!(!(l != null && l.height) || l.top > (e || 12) + 60)) {
        i = Math.max(i, l.bottom);
        if (l.right < innerWidth / 2) {
          o = Math.min(o, innerWidth / 2 - l.right - 8);
        } else {
          if (l.left > innerWidth / 2) {
            o = Math.min(o, l.left - innerWidth / 2 - 8);
          }
        }
      }
    }
  if (!t && o * 2 < q4 && i > e) {
    e = i;
    o = innerWidth / 2 - 12;
  }
  el.style.maxWidth = t ? "" : `${Math.round(Math.min(420, o * 2))}px`;
  el.classList.toggle("side", !!t);
  el.style.top = t ? `${Math.round(t[0])}px` : e ? `${Math.round(e + 8)}px` : "";
  el.style.left = t ? `${Math.round(t[1])}px` : "";
  el.style.width = t ? `${Math.round(t[2])}px` : "";
}
async function $m() {
  try {
    const res = await fetch("status.json", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json(),
      t = data.state === "warn" || data.state === "maintenance" || (data.state === "info" && !!data.message);
    ol(
      t
        ? {
            state: data.state,
            ...(Number.isFinite(data.at) ? { at: Number(data.at) } : {}),
            ...(data.message ? { message: String(data.message) } : {}),
          }
        : { state: "ok" },
    );
  } catch {}
}
async function _4() {
  await $m();
  return $a;
}
function I4() {
  window.setInterval(() => void $m(), E4);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      $m();
    }
  });
  window.addEventListener("ro-lang", XC);
  return $m();
}
function R4(a) {
  if (!a || typeof a != "object") return null;
  const e = a;
  return !Number.isInteger(e.mob) || !Number.isInteger(e.card) || !e.boss || typeof e.boss != "object"
    ? null
    : { mob: e.mob, card: e.card, boss: { ...e.boss } };
}
let Gx = null;
let Ey = null;
function Ux(a) {
  if (!Ey) {
    Gx = Object.keys(MONSTERS).sort();
    Ey = new Map(Gx.map((e, t) => [e, t]));
  }
  return Ey.get(a) ?? -1;
}
let dp = null;
function B4() {
  if (dp) return dp;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 40;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(17, 15, 2, 20, 20, 19);
  radialGradient.addColorStop(0, "#e6c8ff");
  radialGradient.addColorStop(0.55, "#a040ff");
  radialGradient.addColorStop(1, "#5a1aa0");
  ctx.fillStyle = radialGradient;
  ctx.beginPath();
  ctx.arc(20, 20, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#fff4ff";
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 26px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("?", 20, 22);
  dp = PixiTexture.from(canvas);
  return dp;
}
var Nb = { commit: "7e733d390", date: "2026-12-01T18:20:30.000Z" };
const SESSION_KEY = "ro-survivors-session";
const GUEST_SESSION_KEY = "ro-survivors-guest-session";
const Ob = (a) => `ro-survivors-sync.${a}`;
const Kx = "ro-survivors.";
const GUEST_KEY = "ro-survivors-guest";
const Ww = 3e3;
const D4 = 3e4;

export {
  A4,
  B4,
  D4,
  Db,
  Fx,
  GUEST_KEY,
  GUEST_SESSION_KEY,
  I4,
  KC,
  Kx,
  Nb,
  Ob,
  R4,
  SESSION_KEY,
  UC,
  Ux,
  VC,
  Ww,
  _4,
  oh,
  ol,
  rc,
  zc,
};
