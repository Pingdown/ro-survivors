import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Th } from "../fases/fases.js";
import { confirmDialog, hidePanel, showPanel } from "../interface/escolha-de-cartas.js";
import { loggedAccount } from "../rede/servidor.js";
import { xY } from "../i18n/nomes-de-itens.zh.js";
import { AY, CY, EY, MY } from "../config/preferencias.js";
import { translate } from "../i18n/traducao.js";

function c$(a) {
  const e = Math.max(0, Math.floor(a)),
    t = String(Math.floor((e % 3600) / 60)).padStart(e >= 3600 ? 2 : 1, "0");
  return `${e >= 3600 ? `${Math.floor(e / 3600)}:` : ""}${t}:${String(e % 60).padStart(2, "0")}`;
}
const escapeHtml = (a) => a.replace(/[&<>"]/g, "");
function VG() {
  const a = AY,
    e = EY;
  return [
    [a[0], translate("Equipo común")],
    [a[1], translate("Equipo poco común")],
    [a[2], translate("Equipo raro")],
    [e.normal, translate("Cartas de monstruos normales")],
    [a[3], translate("Equipo épico")],
    [e.mini, translate("Cartas de minis")],
    [a[4], translate("Equipo legendario")],
    [a[5], translate("Equipo Relic")],
    [e.mvp, translate("Cartas de MVP")],
  ].sort((t, s) => t[0] - s[0]);
}
function WG(a) {
  const e = VG(),
    t = e.find(([i]) => i > a),
    s = e.filter(([i]) => i <= a).map(([, i]) => i),
    n = t
      ? translate("Siguiente a {p}: {what}", { p: t[0], what: t[1] })
      : translate("Afinidad al máximo: sin balance en todo"),
    o = `${translate("Afinidad")}: ${a}/${CY}. ${s.length ? translate("Sin balance en el comercio: {list}.", { list: s.join(", ") }) : translate("Jugad juntos en grupo un stage al día hasta que caiga el MVP: +1 punto. Si pasan 3 días sin hacerlo, baja 1 punto por día.")}`;
  return `<div class="fr-aff" title="${escapeHtml(o)}"><span class="fr-aff-n">${translate("Afinidad")} ${a}/${CY}</span><span class="fr-aff-bar"><i style="width:${Math.round((a / CY) * 100)}%"></i></span><span class="fr-aff-next">${n}</span></div>`;
}
class XG {
  constructor(e, t) {
    __publicField(this, "list", []);
    __publicField(this, "asks", []);
    __publicField(this, "btn", document.getElementById("lobby-friends"));
    __publicField(this, "onBadge", document.getElementById("lobby-friends-on"));
    __publicField(this, "badge", document.getElementById("lobby-friends-n"));
    __publicField(this, "body", document.getElementById("fr-body"));
    __publicField(this, "input", document.getElementById("fr-name"));
    __publicField(this, "msg", document.getElementById("fr-msg"));
    __publicField(this, "overlay", document.getElementById("friends"));
    __publicField(this, "got", 0);
    __publicField(this, "tick", 0);
    this.actions = e;
    this.channel = t;
    this.btn.onclick = () => this.open();
    document.getElementById("fr-close").onclick = () => this.close();
    this.overlay.onpointerdown = (ev) => {
      if (!ev.target.closest(".player-menu")) {
        this.actions.closeMenu();
        if (ev.target === ev.currentTarget) {
          this.close();
        }
      }
    };
    this.tick = window.setInterval(() => {
      if (!this.overlay.classList.contains("hidden")) {
        this.paintTimes();
      }
    }, 1e3);
    document.getElementById("fr-form").onsubmit = (ev) => {
      ev.preventDefault();
      const n = this.input.value.trim();
      if (n) {
        this.actions.add(n);
        this.input.value = "";
      }
    };
    this.body.onclick = (ev) => {
      var i;
      const el = ev.target.closest("[data-act]");
      if (!el) return;
      const name = el.dataset.name;
      if (el.dataset.act === "yes" || el.dataset.act === "no")
        this.actions.reply(name, el.dataset.act === "yes");
      else if (el.dataset.act === "menu")
        this.actions.menu(
          Number(el.dataset.id),
          name,
          Number(el.dataset.ch),
          ev.clientX,
          ev.clientY,
          this.overlay,
        );
      else if (el.dataset.act === "remove") {
        const r = ((i = this.list.find((l) => l.name === name)) == null ? undefined : i.aff) ?? 0;
        confirmDialog(
          translate("Quitar de amigos"),
          r
            ? translate(
                "¿Quitas a {name} de tus amigos? Perderéis la afinidad que tenéis ({n}/{max}) y habrá que empezar de cero.",
                { name: `<b>${escapeHtml(name)}</b>`, n: r, max: CY },
              )
            : translate("¿Quitas a {name} de tus amigos?", { name: `<b>${escapeHtml(name)}</b>` }),
          translate("Quitar"),
          () => this.actions.remove(name),
        );
      } else if (el.dataset.act === "invite") {
        this.actions.inviteFar(name);
      }
    };
    this.paint();
  }
  has(e) {
    const t = e.toLowerCase();
    return this.list.some((s) => s.name.toLowerCase() === t);
  }
  set(e, t) {
    this.list = e;
    this.asks = t;
    this.got = performance.now();
    this.paint();
  }
  note(e) {
    this.msg.textContent = e;
  }
  close() {
    this.actions.closeMenu();
    hidePanel("friends");
  }
  paintTimes() {
    const e = (performance.now() - this.got) / 1e3;
    this.body
      .querySelectorAll("[data-secs]")
      .forEach((el) => (el.textContent = c$(Number(el.dataset.secs) + e)));
  }
  open() {
    this.actions.closeMenu();
    this.msg.textContent = "";
    this.paint();
    showPanel("friends");
    if (loggedAccount()) {
      this.input.focus();
    }
  }
  paint() {
    this.badge.textContent = String(this.asks.length);
    this.badge.classList.toggle("hidden", !this.asks.length);
    const len = this.list.filter((r) => r.on > 0).length;
    this.onBadge.textContent = String(len);
    this.onBadge.classList.toggle("hidden", !len);
    this.btn.title = len
      ? translate(len === 1 ? "{n} amigo en la plaza" : "{n} amigos en la plaza", { n: len })
      : "";
    const t = !loggedAccount();
    if (
      (document.getElementById("fr-form").classList.toggle("hidden", t),
      (document.getElementById("fr-count").textContent = t ? "" : `${this.list.length}/${MY}`),
      t)
    ) {
      this.body.innerHTML = `<p class="fr-empty">${translate("Crea una cuenta para tener amigos: créala desde la selección de personaje.")}</p>`;
      return;
    }
    const s = this.asks.length
        ? `<div class="fr-head">${translate("Peticiones")}</div>${this.asks
            .map(
              (
                ask,
              ) => `<div class="fr-row ask"><b>${escapeHtml(ask)}</b><span class="fr-where">${translate("Quiere ser tu amigo")}</span>
              <span class="fr-acts"><button class="ro-btn small primary" data-act="yes" data-name="${escapeHtml(ask)}">${translate("Aceptar")}</button><button class="ro-btn small" data-act="no" data-name="${escapeHtml(ask)}">${translate("Rechazar")}</button></span></div>`,
            )
            .join("")}`
        : "",
      n = (r) => (r.on === this.channel() && !r.lb ? 0 : r.on > 0 ? 1 : r.on < 0 ? 2 : 3),
      o = [...this.list].sort((r, l) => n(r) - n(l) || r.name.localeCompare(l.name)),
      i = o.length
        ? o
            .map((r) => {
              const l =
                  r.on < 0
                    ? [
                        translate("En partida"),
                        r.stage ? Th(r.stage) : "",
                        r.secs !== undefined ? `<span data-secs="${r.secs}">${c$(r.secs)}</span>` : "",
                      ]
                        .filter(Boolean)
                        .join(" · ")
                    : "",
                u =
                  (r.lb && r.on ? `${xY[r.lb - 1] ? translate(xY[r.lb - 1]) : r.lb} · ` : "") +
                  (r.on > 0
                    ? translate("Canal {c}", { c: r.on })
                    : r.on < 0
                      ? l
                      : translate("Desconectado")) +
                  (r.party ? ` <em class="fr-party">${translate("En grupo")}</em>` : ""),
                h =
                  r.id && r.on > 0
                    ? `<button class="fr-name" data-act="menu" data-id="${r.id}" data-ch="${r.on}" data-name="${escapeHtml(r.name)}" title="${translate("Opciones")}">${escapeHtml(r.name)} <i>▾</i></button>`
                    : `<b>${escapeHtml(r.name)}</b>`,
                m = `<button class="ro-btn small fr-remove" data-act="remove" data-name="${escapeHtml(r.name)}" title="${translate("Quitar de amigos")}" aria-label="${translate("Quitar de amigos")}">✕</button>`,
                f =
                  r.lb && r.on > 0 && !r.party
                    ? `<button class="ro-btn small" data-act="invite" data-name="${escapeHtml(r.name)}" title="${translate("Invitar al grupo")}">${translate("Invitar")}</button>`
                    : "";
              return `<div class="fr-row${r.on ? " on" : ""}"><i class="fr-dot"></i>${h}<span class="fr-where">${u}</span><span class="fr-acts">${f}${m}</span>${WG(r.aff ?? 0)}</div>`;
            })
            .join("")
        : `<p class="fr-empty">${translate("Aún no tienes amigos. Añade a alguien por el nombre de su personaje o desde su menú en la plaza.")}</p>`;
    this.body.innerHTML = s + `<div class="fr-head">${translate("Amigos")}</div>` + i;
    this.paintTimes();
  }
  destroy() {
    this.close();
    clearInterval(this.tick);
    this.btn.onclick = null;
    this.overlay.onpointerdown = this.body.onclick = null;
    document.getElementById("fr-close").onclick = null;
    document.getElementById("fr-form").onsubmit = null;
    this.body.replaceChildren();
  }
}

export { XG };
