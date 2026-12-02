import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { itemDisplayName } from "../itens/refino.js";
import { loadAccount } from "../conta/conta-e-personagens.js";
import { npcDialog } from "../interface/escolha-de-cartas.js";
import { loggedAccount } from "../rede/servidor.js";
import { av, ro } from "../interface/janelas.js";
import { gl, rd } from "../itens/comercio.js";
import { tn } from "../partida/botim-do-grupo.js";
import { FM, GM, HM, zM } from "../interface/slots-de-personagem.js";
import { wY } from "../i18n/nomes-de-itens.zh.js";
import { By, FY, TA, oD, settings } from "../config/preferencias.js";
import { fullItemName } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { CARDS } from "../dados/cartas.js";
import { qualityColor } from "../itens/qualidades.js";

const nG = [
  "¡Hola!",
  "¿Grupo?",
  "¿Comerciamos?",
  "¡Gracias!",
  "¡Vamos!",
  "Un momento",
  "¡Buena partida!",
  "¡Adiós!",
];
const oG = ["local", "party", "general", "trade", "cn", "ind", "jp"];
const g0 = {
  local: "Canal",
  general: "General",
  trade: "Comercio",
  party: "Grupo",
  cn: "中文",
  ind: "Indonesia",
  jp: "日本語",
};
const UM = 80;
const qA = /\[#([1-9])\]/g;
const _A = (a) => ({ uid: "", ...a.g, affixes: a.g.affixes });
const IA = (a) => (a ? ("card" in a ? fullItemName(a.card) : itemDisplayName(_A(a))) : "?");
function iG(a, e) {
  return e ? a.replace(qA, (t, s) => (Number(s) <= e.length ? `[${IA(e[Number(s) - 1])}]` : t)) : a;
}
const KM = (a) => (a ? ("card" in a ? rd(a.card) : gl(_A(a))) : "");
let Uo = null;
const rG = () => !!(Uo != null && Uo.canLink);
function lG(a) {
  return !!(Uo != null && Uo.link(a));
}
let wo = null;
let VM = 0;
function WM(a) {
  if (!wo) {
    wo = document.createElement("div");
    wo.className = "chat-link-note hidden";
    document.body.append(wo);
  }
  wo.textContent = a;
  wo.classList.remove("hidden");
  clearTimeout(VM);
  VM = window.setTimeout(() => (wo == null ? undefined : wo.classList.add("hidden")), 2500);
}
const XM = (a, e) => a.ch === e || a.all || a.ch === "whisper" || a.ch === "system" || a.ch === "announce";
const Pm = [
  {
    ch: "cn",
    inviteKey: "ro-survivors:cnInvite",
    zones: [
      "Asia/Taipei",
      "Asia/Shanghai",
      "Asia/Chongqing",
      "Asia/Harbin",
      "Asia/Urumqi",
      "Asia/Hong_Kong",
      "Asia/Macau",
    ],
    nav: ["zh"],
    texts: () => ({
      title: translate("Canal 中文"),
      invite: translate(
        "Los mensajes en chino van al canal 中文. Actívalo para ver lo que escriben los demás jugadores y hablar con ellos.",
      ),
      wrote: translate(
        "Tu mensaje ha ido al canal 中文, pero no lo tienes activado: no verás lo que te contesten. Actívalo para hablar allí.",
      ),
      already: translate(
        "Los mensajes en chino van al canal 中文: escribe ahí para hablar con otros jugadores en chino.",
      ),
      on: translate("Canal 中文 activado. Puedes quitarlo en Opciones › Idioma."),
      later: translate("Ahora no"),
      ok: translate("Activar"),
    }),
  },
  {
    ch: "ind",
    inviteKey: "ro-survivors:indInvite",
    zones: [
      "Asia/Jakarta",
      "Asia/Pontianak",
      "Asia/Makassar",
      "Asia/Jayapura",
      "Asia/Kuala_Lumpur",
      "Asia/Kuching",
      "Asia/Brunei",
    ],
    nav: ["id", "in", "ms"],
    texts: () => ({
      title: "Kanal Indonesia",
      invite:
        "Pesan dalam bahasa Indonesia dan Melayu masuk ke kanal Indonesia. Aktifkan untuk melihat pesan pemain lain dan mengobrol dengan mereka.",
      wrote:
        "Pesanmu masuk ke kanal Indonesia, tapi kanal itu belum aktif: kamu tidak akan melihat balasannya. Aktifkan untuk mengobrol di sana.",
      already:
        "Pesan dalam bahasa Indonesia dan Melayu masuk ke kanal Indonesia: tulis di sana untuk mengobrol dengan pemain lain.",
      on: `Kanal Indonesia aktif. Kamu bisa menonaktifkannya di ${translate("Opciones")} › ${translate("Idioma")}.`,
      later: "Nanti saja",
      ok: "Aktifkan",
    }),
  },
  {
    ch: "jp",
    inviteKey: "ro-survivors:jpInvite",
    zones: ["Asia/Tokyo"],
    nav: ["ja"],
    texts: () => ({
      title: translate("Canal 日本語"),
      invite: translate(
        "Los mensajes en japonés van al canal 日本語. Actívalo para ver lo que escriben los demás jugadores y hablar con ellos.",
      ),
      wrote: translate(
        "Tu mensaje ha ido al canal 日本語, pero no lo tienes activado: no verás lo que te contesten. Actívalo para hablar allí.",
      ),
      already: translate(
        "Los mensajes en japonés van al canal 日本語: escribe ahí para hablar con otros jugadores en japonés.",
      ),
      on: translate("Canal 日本語 activado. Puedes quitarlo en Opciones › Idioma."),
      later: translate("Ahora no"),
      ok: translate("Activar"),
    }),
  },
];
function cG(a) {
  var t;
  if ((a.ch === "cn" && settings.lang === "zh-TW") || (a.ch === "jp" && settings.lang === "ja")) return true;
  const languages =
    (t = navigator.languages) != null && t.length ? navigator.languages : [navigator.language ?? ""];
  for (const s of languages) {
    const n = s.toLowerCase();
    for (const o of a.nav) if (n === o || n.startsWith(o + "-")) return true;
  }
  try {
    return a.zones.includes(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return false;
  }
}
const dG = (a) => Pm.find((e) => e.ch === a);
const uG = { local: "chatLocal", general: "chatGeneral", trade: "chatTrade", ...oD };
function Sv(a) {
  const e = uG[a];
  return !e || settings[e];
}
const Od = [];
let chatChannel = "local";
let y0 = "";
function hG(a) {
  const match = /^\/(?:w|whisper)\s+(?:"([^"]+)"|(\S+))\s*(.*)$/i.exec(a);
  return match ? [(match[1] ?? match[2]).trim(), match[3].trim()] : null;
}
function pG(el) {
  const card = el.dataset.card;
  if (card !== undefined) return CARDS[Number(card)] ? Number(card) : null;
  const uid = el.dataset.uid;
  return uid && loadAccount().inventory.some((s) => s.uid === uid) ? uid : null;
}
const Kp = (a) => `/w "${a}" `;
const b0 = [
  [300, 100, 200],
  [380, 150, 280],
  [480, 230, 400],
  [600, 330, 560],
];
const YM = "chatSize";
class mG {
  constructor(e) {
    __publicField(this, "root", document.getElementById("lobby-chat"));
    __publicField(this, "log", document.getElementById("chat-log"));
    __publicField(this, "tabs", document.getElementById("chat-tabs"));
    __publicField(this, "fresh", new Set());
    __publicField(this, "form", document.getElementById("chat-form"));
    __publicField(this, "input", document.getElementById("chat-input"));
    __publicField(this, "chBtn", document.getElementById("chat-channel"));
    __publicField(this, "emoteBtn", document.getElementById("chat-emote"));
    __publicField(this, "panel", document.getElementById("emote-panel"));
    __publicField(this, "actions");
    __publicField(this, "cleanup", []);
    __publicField(this, "reading", false);
    __publicField(this, "toggle", document.getElementById("chat-toggle"));
    __publicField(this, "unreadEl", document.getElementById("chat-unread"));
    __publicField(this, "collapsed", isTouchDevice);
    __publicField(this, "unread", 0);
    __publicField(this, "inParty", false);
    __publicField(this, "links", []);
    __publicField(this, "chipLinks", new WeakMap());
    __publicField(this, "smaller", document.getElementById("chat-smaller"));
    __publicField(this, "bigger", document.getElementById("chat-bigger"));
    __publicField(this, "size", 1);
    __publicField(this, "shownTab", null);
    this.actions = e;
    Uo = this;
    const t = () => e.onFocus();
    if (
      ((this.input.maxLength = wY),
      isTouchDevice && (this.input.placeholder = translate("Toca para escribir")),
      (this.input.disabled = !loggedAccount()),
      (this.chBtn.disabled = this.input.disabled),
      this.input.disabled
        ? (this.input.placeholder = translate("Crea una cuenta para escribir en el chat"))
        : isTouchDevice || (this.input.placeholder = translate("Pulsa Enter para escribir")),
      this.root.classList.remove("hidden"),
      !isTouchDevice)
    ) {
      let f = 1;
      try {
        f = Number(localStorage.getItem(YM) ?? 1);
      } catch {}
      this.setSize(f);
      this.smaller.onpointerdown = this.bigger.onpointerdown = (ev) => this.typing && ev.preventDefault();
      this.smaller.onclick = () => this.setSize(this.size - 1, true);
      this.bigger.onclick = () => this.setSize(this.size + 1, true);
    }
    if (isTouchDevice) {
      this.toggle.classList.remove("hidden");
      this.toggle.onclick = () => this.setCollapsed(!this.collapsed);
      this.setCollapsed(this.collapsed);
    }
    if (chatChannel === "party") {
      chatChannel = "local";
    }
    const s = Pm.map((f) => settings[oD[f.ch]]);
    this.cleanup.push(
      By((f) => {
        Pm.forEach((g, y) => {
          const p = f[oD[g.ch]];
          if (p !== s[y]) {
            e.setLang(g.ch, (s[y] = p));
          }
        });
        this.fixChannel();
      }),
    );
    this.fixChannel();
    const n = setTimeout(() => this.firstVisit(), 1500);
    this.cleanup.push(() => clearTimeout(n));
    this.form.onsubmit = (ev) => {
      var k;
      ev.preventDefault();
      const g = this.input.value.trim();
      if (!g) return this.input.blur();
      this.input.value = "";
      const links = this.links;
      this.links = [];
      this.input.maxLength = wY;
      const p = (M) => {
          const E = [];
          for (const $ of links) {
            const idx = M.indexOf($.label);
            if (!(idx < 0)) {
              E.push($.ref);
              M = `${M.slice(0, idx)}[#${E.length}]${M.slice(idx + $.label.length)}`;
            }
          }
          return [M, E.length ? E : undefined];
        },
        match = /^\/r(?:\s+(.*))?$/i.exec(g),
        v = match ? (y0 ? [y0, ((k = match[1]) == null ? undefined : k.trim()) ?? ""] : null) : hG(g);
      if (match && !v) return this.system(translate("Nadie te ha susurrado todavía."));
      if (v) {
        const [M, E] = v;
        if (!E) return void (this.input.value = Kp(M));
        if (!this.actions.whisper(M, ...p(E)))
          return this.system(translate("Sin conexión: el mensaje no se ha enviado."));
        this.input.value = Kp(M);
        return;
      }
      const x = HM(g);
      if (x !== null) return this.actions.emote(x);
      if (!(g.startsWith("/") && this.actions.command(g))) {
        if (/^\/\S+$/.test(g)) return this.system(translate("Comando desconocido: {c}", { c: g }));
        if (!this.actions.send(chatChannel, ...p(g))) {
          this.system(translate("Sin conexión: el mensaje no se ha enviado."));
        }
      }
    };
    this.chBtn.onpointerdown = (ev) => this.typing && ev.preventDefault();
    this.chBtn.onclick = () => {
      this.cycle();
      this.input.focus();
    };
    const o = (ev) => {
        if (ev.key === "Tab") {
          ev.preventDefault();
          this.cycle(ev.shiftKey ? -1 : 1);
        } else {
          if (ev.key === "Escape") {
            ev.stopPropagation();
            this.togglePanel(false);
            this.input.blur();
          }
        }
      },
      i = () => {
        this.root.classList.add("typing");
        this.expand();
        t();
      },
      r = () => {
        if (/^\/w "[^"]+" $/.test(this.input.value)) {
          this.input.value = "";
        }
        this.root.classList.remove("typing");
        this.expand();
      };
    this.log.onclick = () => {
      if (!(isTouchDevice || this.typing)) {
        this.reading = !this.reading;
        this.expand();
      }
    };
    this.emoteBtn.onpointerdown = (ev) => this.typing && ev.preventDefault();
    this.emoteBtn.onclick = () => this.togglePanel();
    this.buildPanel();
    const l = (f) => {
        if (!this.root.contains(f.target)) {
          this.togglePanel(false);
        }
        if (this.reading && !this.root.contains(f.target)) {
          this.reading = false;
          this.expand();
        }
      },
      visualViewport = window.visualViewport,
      u = () => {
        const f = visualViewport
          ? Math.max(0, window.innerHeight - visualViewport.height - visualViewport.offsetTop)
          : 0;
        this.root.style.setProperty("--kb", `${Math.round(f)}px`);
      };
    this.input.addEventListener("keydown", o);
    this.input.addEventListener("focus", i);
    this.input.addEventListener("blur", r);
    window.addEventListener("pointerdown", l);
    const h = (ev) => {
      var p, b;
      if (!ev.shiftKey || !this.canLink) return;
      const g =
          (b = (p = ev.target) == null ? undefined : p.closest) == null
            ? undefined
            : b.call(p, "[data-uid], [data-card]"),
        y = g ? pG(g) : null;
      if (y !== null) {
        ev.preventDefault();
        ev.stopPropagation();
        this.link(y);
      }
    };
    document.addEventListener("click", h, true);
    tn(this.log, ".chat-item", (f) => KM(this.chipLinks.get(f) ?? null));
    const m = () => isTouchDevice && !this.collapsed && this.placeBelowSign();
    window.addEventListener("resize", m);
    if (visualViewport != null) {
      visualViewport.addEventListener("resize", u);
    }
    if (visualViewport != null) {
      visualViewport.addEventListener("scroll", u);
    }
    this.cleanup.push(() => {
      this.input.removeEventListener("keydown", o);
      this.input.removeEventListener("focus", i);
      this.input.removeEventListener("blur", r);
      window.removeEventListener("pointerdown", l);
      document.removeEventListener("click", h, true);
      window.removeEventListener("resize", m);
      if (visualViewport != null) {
        visualViewport.removeEventListener("resize", u);
      }
      if (visualViewport != null) {
        visualViewport.removeEventListener("scroll", u);
      }
    });
  }
  get canLink() {
    return !this.input.disabled;
  }
  link(e) {
    if (!this.canLink) return false;
    const t = typeof e == "string" ? loadAccount().inventory.find((u) => u.uid === e) : undefined,
      s = typeof e == "number" ? (CARDS[e] ? fullItemName(e) : "") : t ? itemDisplayName(t) : "";
    if (!s) return false;
    const n = `[${s}]`;
    if (
      ((this.links = this.links.filter((link) => this.input.value.includes(link.label))),
      this.links.length >= FY)
    ) {
      WM(translate("Como mucho {n} objetos por mensaje.", { n: FY }));
      return false;
    }
    const value = this.input.value,
      selectionStart = this.typing ? (this.input.selectionStart ?? value.length) : value.length,
      r = value.slice(0, selectionStart),
      l = r && !r.endsWith(" ") ? " " : "";
    this.links.push({ ref: e, label: n });
    this.input.maxLength = wY + this.links.reduce((u, h) => u + Math.max(0, h.label.length - 4), 0);
    this.input.value = `${r}${l}${n} ${value.slice(selectionStart).trimStart()}`;
    const c = r.length + l.length + n.length + 1;
    if (this.collapsed) {
      this.setCollapsed(false);
    }
    if (document.querySelector(".overlay:not(.hidden)")) {
      WM(translate("{item} está en el chat: escribe el mensaje al cerrar la ventana.", { item: n }));
    } else {
      this.input.focus();
      this.input.setSelectionRange(c, c);
    }
    return true;
  }
  async buildPanel() {
    this.panel.replaceChildren();
    const e = await Promise.all(FM.map((s) => GM(s)));
    if (e.some((s) => !s)) return;
    if (
      (FM.forEach((s, n) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "emote-cell";
        button.title = zM(s);
        button.append(e[n]);
        button.onpointerdown = (ev) => this.typing && ev.preventDefault();
        button.onclick = () => {
          this.togglePanel(false);
          this.actions.emote(HM(zM(s)) ?? s);
        };
        this.panel.append(button);
      }),
      !this.input.disabled)
    ) {
      const div = document.createElement("div");
      div.className = "emote-phrases";
      for (const n of nG) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "ro-btn small";
        button.textContent = translate(n);
        button.onpointerdown = (ev) => this.typing && ev.preventDefault();
        button.onclick = () => {
          this.togglePanel(false);
          if (!this.actions.send(chatChannel, translate(n))) {
            this.system(translate("Sin conexión: el mensaje no se ha enviado."));
          }
        };
        div.append(button);
      }
      this.panel.append(div);
    }
    ro("emote-panel", (s) => (s.kind !== "B" ? false : (this.togglePanel(false), true)));
    const t = await GM(18);
    if (t) {
      this.emoteBtn.replaceChildren(t);
    }
  }
  setCollapsed(e) {
    this.collapsed = e;
    this.root.classList.toggle("collapsed", e);
    this.toggle.classList.toggle("on", !e);
    if (e) {
      this.input.blur();
      this.togglePanel(false);
    } else {
      this.unread = 0;
      this.placeBelowSign();
      this.log.scrollTop = this.log.scrollHeight;
    }
    this.unreadEl.textContent = this.unread > 9 ? "9+" : String(this.unread);
    this.unreadEl.classList.toggle("hidden", !this.unread);
  }
  placeBelowSign() {
    var t;
    const e = (t = document.getElementById("lobby-place")) == null ? undefined : t.getBoundingClientRect();
    if (e != null && e.height) {
      this.root.style.top = `${Math.round(e.bottom + 8)}px`;
    }
  }
  togglePanel(e = this.panel.classList.contains("hidden")) {
    this.panel.classList.toggle("hidden", !e);
    this.emoteBtn.classList.toggle("on", e);
  }
  setSize(e, t = false) {
    e = Math.max(0, Math.min(b0.length - 1, Number.isFinite(e) ? Math.round(e) : 1));
    this.size = e;
    const [s, n, o] = b0[e],
      style = this.root.style;
    if (
      (style.setProperty("--chat-w", s + "px"),
      style.setProperty("--chat-h", n + "px"),
      style.setProperty("--chat-ho", o + "px"),
      (this.smaller.disabled = e === 0),
      (this.bigger.disabled = e === b0.length - 1),
      (this.log.scrollTop = this.log.scrollHeight),
      !!t)
    )
      try {
        localStorage.setItem(YM, String(e));
      } catch {}
  }
  expand() {
    this.root.classList.toggle("open", this.typing || this.reading);
    this.log.scrollTop = this.log.scrollHeight;
  }
  get typing() {
    return document.activeElement === this.input;
  }
  focus() {
    this.input.focus();
  }
  whisperTo(e) {
    if (!this.input.disabled) {
      if (this.collapsed) {
        this.setCollapsed(false);
      }
      this.input.value = Kp(e);
      this.input.focus();
      this.input.setSelectionRange(this.input.value.length, this.input.value.length);
    }
  }
  whisper(e, t, s, n, o, i, r) {
    if (!e) {
      y0 = t;
    }
    this.push({ ch: "whisper", name: t, text: s, self: e, out: e, id: n, c: o, gm: i, links: r });
  }
  whisperFailed(e) {
    if (this.input.value === Kp(e)) {
      this.input.value = "";
    }
    this.system(translate("{name} no está en la plaza: el susurro no ha llegado.", { name: e }));
  }
  add(e, t, s, n, o, i, r, l) {
    const c = oD[e];
    if (c && n && !settings[c]) {
      this.push({ ch: e, name: t, text: s, self: n, id: o, c: i, gm: r, all: true, links: l });
      return this.inviteLang(dG(e), true);
    }
    if (Sv(e)) {
      this.push({ ch: e, name: t, text: s, self: n, id: o, c: i, gm: r, links: l });
    }
  }
  inviteLang(e, t = false) {
    const s = e.texts();
    npcDialog(s.title, t ? s.wrote : s.invite, [
      { label: s.later },
      {
        label: s.ok,
        primary: true,
        run: () => {
          TA({ [oD[e.ch]]: true });
          chatChannel = e.ch;
          this.showChannel();
          this.system(s.on);
        },
      },
    ]);
  }
  firstVisit() {
    for (const e of Pm)
      if (cG(e)) {
        try {
          if (localStorage.getItem(e.inviteKey)) continue;
          localStorage.setItem(e.inviteKey, "1");
        } catch {
          return;
        }
        return settings[oD[e.ch]]
          ? ((chatChannel = e.ch), this.showChannel(), this.system(e.texts().already))
          : this.inviteLang(e);
      }
  }
  system(e) {
    this.push({ ch: "system", text: e });
  }
  announce(e) {
    this.push({ ch: "announce", text: e });
  }
  push(e) {
    if (
      (Od.push(e),
      Od.filter((t) => t.ch === e.ch).length > UM &&
        Od.splice(
          Od.findIndex((t) => t.ch === e.ch),
          1,
        ),
      XM(e, chatChannel))
    )
      for (this.render(e); this.log.childElementCount > UM * 2; ) this.log.firstElementChild.remove();
    else if (!e.self && e.ch !== "system" && e.ch !== "announce" && e.ch !== "whisper") {
      this.fresh.add(e.ch);
      this.showTabs();
    }
    if (this.collapsed && !e.self && e.ch !== "system") {
      this.unread++;
      this.unreadEl.textContent = this.unread > 9 ? "9+" : String(this.unread);
      this.unreadEl.classList.remove("hidden");
    }
  }
  render(e) {
    const t = this.log.scrollTop + this.log.clientHeight >= this.log.scrollHeight - 4,
      div = document.createElement("div");
    if (
      ((div.className = `chat-line ${e.ch}${e.self ? " self" : ""}${e.gm ? " gm" : ""}`),
      e.ch === "whisper" || e.ch === "announce" || e.all)
    ) {
      const span = document.createElement("span");
      span.className = "chat-tag";
      span.textContent =
        e.ch === "announce"
          ? translate("Aviso")
          : e.ch === "whisper"
            ? translate("Susurro")
            : translate(g0[e.ch]);
      div.append(span);
    }
    if (e.gm) {
      const span = document.createElement("span");
      span.className = "chat-tag gm";
      span.textContent = "GM";
      div.append(span);
    }
    if (e.name) {
      const bold = document.createElement("b");
      if (
        ((bold.textContent = e.out ? translate("Para {name}: ", { name: e.name }) : `${e.name}: `),
        (!e.self || e.out) && e.id !== undefined)
      ) {
        const { id, c: i } = e,
          name = e.name;
        bold.className = "chat-name";
        bold.onclick = (ev) => this.actions.pick(id, name, i ?? 0, ev.clientX, ev.clientY);
      }
      div.append(bold);
    }
    if (e.links) {
      this.appendLinked(div, e.text, e.links);
    } else {
      div.append(e.text);
    }
    this.log.append(div);
    if (t) {
      this.log.scrollTop = this.log.scrollHeight;
    }
  }
  appendLinked(e, t, s) {
    let n = 0;
    for (const o of t.matchAll(qA)) {
      const i = Number(o[1]);
      if (i > s.length) continue;
      if (o.index > n) {
        e.append(t.slice(n, o.index));
      }
      n = o.index + o[0].length;
      const r = s[i - 1],
        span = document.createElement("span");
      span.className = `chat-item${r ? "" : " gone"}`;
      span.textContent = `[${IA(r)}]`;
      if (r && "g" in r && r.g.quality) {
        span.style.color = qualityColor(r.g.quality);
      }
      this.chipLinks.set(span, r);
      if (isTouchDevice && r) {
        span.onclick = (ev) => {
          ev.stopPropagation();
          npcDialog(span.textContent ?? "", KM(r), [{ label: translate("Cerrar") }]);
        };
      }
      e.append(span);
    }
    if (n < t.length) {
      e.append(t.slice(n));
    }
  }
  cycle(e = 1) {
    const t = this.writable();
    chatChannel = t[(t.indexOf(chatChannel) + e + t.length) % t.length];
    this.showChannel();
  }
  setParty(e) {
    if (e !== this.inParty) {
      this.inParty = e;
      if (e) {
        chatChannel = "party";
      }
      this.fixChannel();
    }
  }
  writable() {
    const e = oG.filter((t) => (t !== "party" || this.inParty) && Sv(t));
    return e.length ? e : ["local"];
  }
  fixChannel() {
    const e = this.writable();
    if (!e.includes(chatChannel)) {
      chatChannel = e[0];
    }
    this.showChannel();
  }
  showChannel() {
    if (
      ((this.chBtn.textContent = translate(g0[chatChannel])),
      (this.chBtn.className = `chat-ch ${chatChannel}`),
      this.shownTab !== chatChannel)
    ) {
      this.shownTab = chatChannel;
      this.log.replaceChildren();
      for (const e of Od) {
        if (XM(e, chatChannel)) {
          this.render(e);
        }
      }
      this.log.scrollTop = this.log.scrollHeight;
    }
    this.fresh.delete(chatChannel);
    this.showTabs();
  }
  showTabs() {
    const e = this.writable();
    this.tabs.replaceChildren(
      ...e.map((t) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `chat-tab ${t}${t === chatChannel ? " on" : ""}${this.fresh.has(t) ? " new" : ""}`;
        button.textContent = translate(g0[t]);
        button.onpointerdown = (ev) => this.typing && ev.preventDefault();
        button.onclick = () => {
          chatChannel = t;
          this.showChannel();
        };
        return button;
      }),
    );
  }
  destroy() {
    if (Uo === this) {
      Uo = null;
    }
    this.links = [];
    this.input.maxLength = wY;
    this.cleanup.forEach((e) => e());
    this.input.blur();
    this.input.value = "";
    this.reading = false;
    this.togglePanel(false);
    this.root.classList.remove("open", "typing");
    this.root.classList.add("hidden");
    this.toggle.classList.add("hidden");
    this.toggle.onclick =
      this.form.onsubmit =
      this.log.onclick =
      this.chBtn.onclick =
      this.emoteBtn.onclick =
        null;
    this.chBtn.onpointerdown = this.emoteBtn.onpointerdown = null;
    this.log.replaceChildren();
    this.tabs.replaceChildren();
    this.panel.replaceChildren();
    av("emote-panel");
  }
}

export { Sv, iG, lG, mG, rG };
