import { hidePanel, showPanel } from "./escolha-de-cartas.js";
import { S4, zC } from "./instalar-app.js";
import { NY, OY, TA, settings } from "../config/preferencias.js";
import { QY, translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { jobInfo } from "../dados/classes.js";
import { ITEMS } from "../dados/itens.js";
import { KX } from "../dados/cartas.js";
import { C0_2 as C0, ZX, eJ, zP } from "../motor/png.js";

var RM = { commit: "7e733d390", date: "2026-12-01T18:20:30.000Z" };
const byId_6 = (a) => document.getElementById(a);
let ki = "sound";
let xv = null;
let Bo = null;
const G7 = [
  { id: "sound", label: "Sonido" },
  { id: "graphics", label: "Gráficos" },
  { id: "game", label: "Juego" },
  { id: "lang", label: "Idioma" },
  { id: "controls", label: "Controles" },
];
const LA = {
  sound: ["master", "music", "sfx", "ambient", "ui", "muted", "muteHidden"],
  graphics: ["fxOpacity", "fxQuality", "resolution", "fpsCap", "fpsLimit", "weatherFx"],
  game: ["damageNumbers", "straightNumbers", "screenShake", "autoPause", "profanityFilter", "uiScale"],
  lang: ["chatLocal", "chatGeneral", "chatTrade", "chatCn", "chatInd", "chatJp"],
  controls: ["gamepad"],
};
const U7 = [
  { key: "master", label: "Volumen general", hint: "Todo el sonido del juego" },
  { key: "music", label: "Música", hint: "Temas de Prontera, los campos y los MVP" },
  { key: "sfx", label: "Efectos", hint: "Habilidades, golpes, monstruos y botín" },
  { key: "ambient", label: "Ambiente", hint: "Viento, tormentas y animales" },
  { key: "ui", label: "Interfaz", hint: "Equipar, vender y subir estadísticas" },
];
const K7 = [
  { key: "chatLocal", label: "Canal", hint: "Los jugadores de tu canal de la plaza (también en bocadillos)" },
  { key: "chatGeneral", label: "General", hint: "Todos los canales de la plaza" },
  { key: "chatTrade", label: "Comercio", hint: "Compraventa, de todos los canales de la plaza" },
  {
    key: "chatCn",
    label: "Canal 中文 (chino)",
    hint: "Los mensajes en chino del General y el Comercio van a este canal; solo los ves con él activado",
  },
  {
    key: "chatInd",
    label: "Canal Indonesia (indonesio)",
    hint: "Los mensajes en indonesio o malayo del General y el Comercio van a este canal; solo los ves con él activado",
  },
  {
    key: "chatJp",
    label: "Canal 日本語 (japonés)",
    hint: "Los mensajes en japonés del General y el Comercio van a este canal; solo los ves con él activado",
  },
];
const V7 = [0, 0.8, 0.9, 1, 1.15, 1.35, 1.55];
const W7 = [30, 60, 120];
const X7 = [
  { id: "high", label: "Alta" },
  { id: "mid", label: "Media" },
  { id: "low", label: "Baja" },
];
function Y7() {
  return !byId_6("options").classList.contains("hidden");
}
function Df(a, e) {
  xv = null;
  Bo = e ?? null;
  du();
  byId_6("opt-version").textContent = J7();
  showPanel("options");
}
function mh() {
  hidePanel("options");
  const a = xv;
  xv = null;
  Bo = null;
  if (a != null) {
    a();
  }
}
function J7() {
  const a = new Date(RM.date).toLocaleString(settings.lang, { dateStyle: "short", timeStyle: "short" });
  return translate("Versión {v}", { v: `${a} · ${RM.commit}⁠​​‌​​‌​​​‌​​‌‌‌‌‌​‌​‌​‌‌‌‌​‌‌‌‌‌⁠` });
}
function rn(a, e, t = "") {
  return `<label class="opt-row opt-check"><span><b>${translate(e)}</b>${t ? `<small>${translate(t)}</small>` : ""}</span>
    <input type="checkbox" data-check="${a}"${settings[a] ? " checked" : ""}><i class="opt-switch"></i></label>`;
}
function BM(a, e, t) {
  return `<div class="opt-row"><span><b>${translate(e)}</b><small>${translate(t)}</small></span>
    <div class="seg opt-seg">${X7.map((s) => `<button class="ro-btn small${NY(a) === s.id ? " active" : ""}" data-level="${a}" data-value="${s.id}">${translate(s.label)}</button>`).join("")}</div></div>`;
}
function du() {
  byId_6("opt-tabs").innerHTML = G7.map(
    (e) =>
      `<button class="tab-btn${e.id === ki ? " active" : ""}" data-opt-tab="${e.id}">${translate(e.label)}</button>`,
  ).join("");
  const optBodyEl = byId_6("opt-body");
  if (ki === "sound")
    optBodyEl.innerHTML =
      rn("muted", "Silenciar todo", isTouchDevice ? "" : "También con la tecla M") +
      U7.map(
        (
          e,
        ) => `<div class="opt-row opt-range${settings.muted ? " off" : ""}"><span><b>${translate(e.label)}</b><small>${translate(e.hint)}</small></span>
          <input type="range" min="0" max="100" step="1" value="${Math.round(settings[e.key] * 100)}" data-vol="${e.key}"><output>${Math.round(settings[e.key] * 100)}%</output></div>`,
      ).join("") +
      rn("muteHidden", "Silenciar en segundo plano", "Cuando cambias de pestaña o de app");
  else if (ki === "graphics") {
    const e = Math.round(settings.fxOpacity * 100);
    optBodyEl.innerHTML =
      `<div class="opt-row opt-range"><span><b>${translate("Opacidad de los efectos")}</b><small>${translate("Skills y golpes; los avisos de los jefes y el botín siempre se ven enteros")}</small></span>
        <input type="range" min="10" max="100" step="5" value="${e}" data-pct="fxOpacity"><output>${e}%</output></div>` +
      BM(
        "fxQuality",
        "Calidad de los efectos",
        "En media y baja hay menos chispas de golpe, críticos, humo y números de daño a la vez",
      ) +
      rn("weatherFx", "Lluvia y relámpagos", "Tormentas y destellos en los mapas de exterior") +
      BM(
        "resolution",
        "Resolución",
        "El mundo y los efectos se dibujan con menos píxeles: más fluido en móviles y equipos justos",
      ) +
      rn(
        "fpsCap",
        "Limitar FPS",
        "Menos fotogramas por segundo: gasta menos batería y calienta menos el móvil",
      ) +
      `<div class="opt-row${settings.fpsCap ? "" : " off"}"><span><b>${translate("Tope de FPS")}</b><small>${translate("Fotogramas por segundo como máximo")}</small></span>
        <div class="seg opt-seg">${W7.map((t) => `<button class="ro-btn small${settings.fpsLimit === t ? " active" : ""}" data-fps="${t}"${settings.fpsCap ? "" : " disabled"}>${t}</button>`).join("")}</div></div>`;
  } else if (ki === "game")
    optBodyEl.innerHTML =
      rn("damageNumbers", "Números de daño", "El daño que haces y recibes sobre los personajes") +
      rn(
        "straightNumbers",
        "Números en línea recta",
        "Suben derechos y se desvanecen, en vez del arco de RO",
      ) +
      rn("screenShake", "Temblor de pantalla", "Magnum Break, meteoritos y otros golpes fuertes") +
      rn("autoPause", "Pausa automática", "Pausa la partida al cambiar de pestaña o de app") +
      rn(
        "profanityFilter",
        "Filtro de palabras",
        "Tapa palabrotas e insultos en el chat; lo más grave se tapa siempre",
      ) +
      `<div class="opt-row"><span><b>${translate("Tamaño de la interfaz")}</b><small>${translate("Ventanas, HUD y textos")}</small></span>
        <div class="seg opt-seg">${V7.map((e) => `<button class="ro-btn small${settings.uiScale === e ? " active" : ""}" data-scale="${e}">${e ? Math.round(e * 100) + "%" : translate("Auto")}</button>`).join("")}</div></div>` +
      (Bo
        ? `<div class="opt-section-title">${translate("Cuenta")}</div>
        <div class="opt-row"><span><b>${Bo.label}</b><small>${Bo.hint}</small></span><button class="ro-btn small" data-action>${Bo.label}</button></div>`
        : "");
  else if (ki === "lang")
    optBodyEl.innerHTML =
      `<div class="opt-row"><span><b>${translate("Idioma")}</b><small>${translate("Textos del juego y de las ventanas")}</small></span>
        <div class="seg opt-seg">${QY.map((e) => `<button class="ro-btn small${settings.lang === e.id ? " active" : ""}" data-lang="${e.id}">${e.name}</button>`).join("")}</div></div>
      <p class="muted opt-note">${translate("Los nombres de habilidades, monstruos y objetos son los del cliente de Ragnarok.")}</p>
      <div class="opt-section-title">${translate("Canales de chat")}</div>` +
      K7.map((e) => rn(e.key, e.label, e.hint)).join("");
  else {
    const e = isTouchDevice
        ? [
            ["Un dedo", "Moverse (joystick)"],
            ["Toque corto", "Ir andando hasta ahí"],
            ["Dos dedos", "Girar la cámara y hacer zoom"],
            ["❚❚", "Pausa"],
          ]
        : [
            ["WASD / ↑↓←→", "Moverse"],
            ["Q / E", "Girar la cámara"],
            ["Clic derecho + arrastrar", "Girar la cámara"],
            ["Rueda del ratón", "Acercar o alejar la cámara"],
            ["Esc", "Opciones, pausa o volver atrás"],
            ["C", "Personaje (en Prontera)"],
            ["X", "Cambiar personaje (en Prontera)"],
            ["M", "Silenciar"],
            ["Enter", "Jugar (en la selección)"],
          ],
      t = [
        ["Stick izquierdo", "Moverse"],
        ["Stick derecho / LB RB", "Girar la cámara"],
        ["Stick derecho ↑↓", "Acercar o alejar la cámara"],
        ["Start", "Pausa"],
        ["Cruceta / stick", "Moverse por los menús"],
        ["A", "Elegir o hablar con un NPC"],
        ["B", "Volver atrás"],
        ["X", "Clic derecho: quitar un talento o la pieza de una casilla, +10 a una estadística"],
        ["X", "Amigos (en Prontera)"],
        ["Y", "Personaje (en Prontera); añadir cartas a la pieza de una casilla"],
        ["Select", "Cambiar personaje (en Prontera)"],
        ["←/→", "Elegir a un jugador de alrededor (en Prontera); A, su menú"],
        ["↑ / ↓", "Chat / emotes y frases rápidas (en Prontera)"],
        ["RT", "Entrar en el panel del grupo (en Prontera); B sale"],
        ["LB / RB", "Cambiar de pestaña en las ventanas"],
        ["LT / RT", "Cambiar de filtro o de rama de talentos"],
      ],
      s = (n) =>
        `<div class="opt-keys">${n.map(([o, i]) => `<kbd>${translate(o)}</kbd><span>${translate(i)}</span>`).join("")}</div>`;
    optBodyEl.innerHTML = `${s(e)}<div class="opt-keys-title">${translate("Mando")}</div>${rn("gamepad", "Usar mando", "Apagado, el juego no hace caso al mando aunque esté conectado (solo en este navegador)")}${s(t)}`;
  }
  byId_6("opt-defaults").classList.toggle("hidden", !LA[ki].length);
  byId_6("opt-install").classList.toggle("hidden", !zC());
}
function m0() {
  const style = document.documentElement.style;
  if (settings.uiScale) {
    style.setProperty("--ui", String(settings.uiScale));
  } else {
    style.removeProperty("--ui");
  }
}
function Q7() {
  byId_6("opt-tabs").addEventListener("click", (e) => {
    const el = e.target.closest("[data-opt-tab]");
    if (el) {
      ki = el.dataset.optTab;
      du();
    }
  });
  const optBodyEl = byId_6("opt-body");
  optBodyEl.addEventListener("input", (e) => {
    const target = e.target;
    if (target.dataset.vol) {
      TA({ [target.dataset.vol]: Number(target.value) / 100 });
      target.nextElementSibling.textContent = `${target.value}%`;
    } else {
      if (target.dataset.pct) {
        TA({ [target.dataset.pct]: Number(target.value) / 100 });
        target.nextElementSibling.textContent = `${target.value}%`;
      }
    }
  });
  optBodyEl.addEventListener("change", (e) => {
    const target = e.target;
    if (target.dataset.check) {
      TA({ [target.dataset.check]: target.checked });
      if (target.dataset.check === "muted" || target.dataset.check === "fpsCap") {
        du();
      }
    }
  });
  optBodyEl.addEventListener("click", (e) => {
    const el = e.target.closest("[data-scale], [data-lang], [data-level], [data-fps], [data-action]");
    if (el) {
      if (el.dataset.action !== undefined) return Bo == null ? undefined : Bo.run();
      if (el.dataset.fps) {
        TA({ fpsLimit: Number(el.dataset.fps) });
      } else {
        if (el.dataset.level) {
          TA({ [el.dataset.level]: el.dataset.value });
        } else {
          if (el.dataset.scale) {
            TA({ uiScale: Number(el.dataset.scale) });
            m0();
          } else {
            TA({ lang: el.dataset.lang });
          }
        }
      }
      du();
    }
  });
  byId_6("opt-defaults").onclick = () => {
    OY(LA[ki]);
    m0();
    du();
  };
  byId_6("opt-close").onclick = () => mh();
  byId_6("opt-install").onclick = () => void S4();
  window.addEventListener("ro-install", () => byId_6("opt-install").classList.toggle("hidden", !zC()));
  byId_6("options").addEventListener("pointerdown", (ev) => {
    if (ev.target === ev.currentTarget) {
      mh();
    }
  });
  m0();
}
const DM = (a, e) =>
  e
    ? translate("{job} se desbloquea con un secreto de {stage}", { job: a, stage: e.name })
    : translate("{job} se desbloquea con un secreto", { job: a });
function Z7(a) {
  const e = KX[a] ?? KX[jobInfo(a).base ?? ""] ?? [];
  return {
    weapon: e.find((t) => {
      var s;
      return ((s = ITEMS[t]) == null ? undefined : s.slot) === "weapon";
    }),
    shield: e.find((t) => {
      var s;
      return ((s = ITEMS[t]) == null ? undefined : s.slot) === "shield";
    }),
    cart: ZX.has(a) ? eJ(1) : undefined,
  };
}
const eG = { melee: "str", ranged: "dex", magic: "int" };
const Dd = {
  acolyte: { stats: ["int", "str"], note: "Daño del Acolyte: INT camino de Priest, STR camino de Monk." },
};
const byId = (a) => document.getElementById(a);
function E1(a, e) {
  const now = performance.now();
  let s = false;
  const n = (o) => {
    if (!(s || !a.isConnected)) {
      if (a.offsetParent !== null) {
        e(o - now);
      }
      requestAnimationFrame(n);
    }
  };
  requestAnimationFrame(n);
  return () => (s = true);
}
const NM = 60;
const OM = 50;
function tG() {
  const a = [
      "Ka",
      "Ri",
      "Lu",
      "Mo",
      "Ae",
      "Sel",
      "Dar",
      "Fe",
      "Ny",
      "To",
      "Va",
      "Zen",
      "Mi",
      "Ro",
      "Ash",
      "El",
    ],
    e = ["ra", "li", "no", "ve", "ri", "sa", "ki", "ma", "do", "ne"],
    t = ["n", "ra", "el", "is", "ko", "th", "ya", "on", "ia", "us"],
    s = (n) => n[Math.floor(Math.random() * n.length)];
  return s(a) + (Math.random() < 0.5 ? s(e) : "") + s(t);
}
function Nf(el, e, t, s, n, o, i) {
  el.innerHTML = "";
  for (const [key, value] of e.entries()) {
    const button = document.createElement("button"),
      u = i == null ? undefined : i(value);
    button.className = `ro-btn swatch${value === t ? " active" : ""}${u ? " locked" : ""}`;
    const h = n ? zP().find((g) => g.row === value) : undefined,
      m = value === 0 ? translate("Original") : h ? translate(h.name) : translate("Color {n}", { n: key });
    button.title = u ? `${m} — ${u}` : m;
    const canvas = document.createElement("canvas");
    canvas.width = 30;
    canvas.height = 30;
    button.appendChild(canvas);
    if (u) {
      button.insertAdjacentHTML("beforeend", '<i class="swatch-lock">🔒</i>');
    }
    button.onclick = () => o(value);
    el.appendChild(button);
    if (s) {
      C0(s.json, value).then((g) => {
        const y = g.frames[g.action("idle").dirs[0][0][0]];
        if (!y) return;
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = false;
        const b = Math.min(28 / y.w, 28 / y.h, 1.5);
        ctx.drawImage(g.canvas, y.x, y.y, y.w, y.h, 15 - (y.w * b) / 2, 15 - (y.h * b) / 2, y.w * b, y.h * b);
      });
    }
  }
}

export { DM, Dd, Df, E1, NM, Nf, OM, Q7, Y7, Z7, byId as byId_2, eG, mh, tG };
