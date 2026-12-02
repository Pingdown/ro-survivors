import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { BY } from "../config/preferencias.js";
import { translate } from "../i18n/traducao.js";
import { jobInfo, jobName } from "../dados/classes.js";

const escapeHtml = (a) => a.replace(/[&<>"]/g, (e) => `&#${e.charCodeAt(0)};`);
class KG {
  constructor(e) {
    __publicField(this, "el", document.getElementById("party-frame"));
    __publicField(this, "view", null);
    __publicField(this, "open", 0);
    __publicField(this, "ready", null);
    this.actions = e;
    this.el.onclick = (t) => this.onClick(t);
  }
  set(e) {
    this.view = e;
    if (!(e != null && e.members.some((member) => member.mid === this.open))) {
      this.open = 0;
    }
    this.render();
  }
  setCheck(e) {
    this.ready = e;
    this.render();
  }
  get leader() {
    var e;
    return (
      ((e = this.view) == null ? undefined : e.members.find((member) => member.mid === this.view.leader)) ??
      null
    );
  }
  get members() {
    var e;
    return ((e = this.view) == null ? undefined : e.members) ?? [];
  }
  get inParty() {
    return !!this.view;
  }
  get isLeader() {
    return !!this.view && this.view.leader === this.view.me;
  }
  get canInvite() {
    return !this.view || (this.isLeader && this.view.members.length < BY);
  }
  get leaderElsewhere() {
    const view = this.view,
      leader = this.leader,
      s = view == null ? undefined : view.members.find((member) => member.mid === view.me);
    return leader && s && leader !== s && leader.online && leader.channel !== s.channel ? leader.channel : 0;
  }
  has(e) {
    var t;
    return !!((t = this.view) != null && t.members.some((member) => member.id === e));
  }
  row(e, t) {
    var u;
    const s = jobName(jobInfo(e.promotion ?? e.job), e.gender),
      n = e.mid === t.me,
      o = ((u = t.members.find((member) => member.mid === t.me)) == null ? undefined : u.channel) ?? 0,
      i = e.online
        ? !n && e.channel !== o
          ? `${translate("Canal {c}", { c: e.channel })} <button class="pf-hop" data-hop="${e.channel}">${translate("Ir")}</button>`
          : translate("Canal {c}", { c: e.channel })
        : e.inRun
          ? translate("En la partida del grupo")
          : translate("Fuera de la plaza"),
      r = ["pf-row", n ? "me" : "", e.online ? "" : "off", this.open === e.mid ? "open" : ""]
        .filter(Boolean)
        .join(" "),
      l =
        this.open === e.mid && this.isLeader && !n
          ? `<div class="pf-acts"><button class="ro-btn small" data-lead="${e.mid}">${translate("Hacer líder")}</button><button class="ro-btn small" data-kick="${e.mid}">${translate("Expulsar")}</button></div>`
          : "",
      c = this.isLeader && !n ? ' tabindex="0"' : "";
    return `<div class="${r}" data-mid="${e.mid}"${c}>
      <div class="pf-name"><b>${escapeHtml(e.name)}</b>${e.mid === t.leader ? `<span class="pf-lead">${translate("Líder")}</span>` : ""}${this.ready ? (this.ready.includes(e.mid) ? `<span class="pf-ready">${translate("Listo")}</span>` : `<span class="pf-wait">${translate("Esperando…")}</span>`) : ""}</div>
      <div class="pf-info"><span>${s} · ${translate("Nv {n}", { n: e.level })}</span><span class="pf-gs">GS ${e.gs}</span></div>
      <small class="pf-where">${i}</small>${l}
    </div>`;
  }
  render() {
    const view = this.view;
    if (
      (this.el.classList.toggle("hidden", !view), this.el.classList.toggle("leader", this.isLeader), !view)
    ) {
      this.el.innerHTML = "";
      return;
    }
    this.el.innerHTML = `<div class="pf-head"><b>${translate("Grupo")}</b><span>${view.members.length}/${BY}</span></div>
      ${view.members.map((member) => this.row(member, view)).join("")}
      ${this.ready && this.isLeader ? `<button class="ro-btn small pf-leave" data-cancel="1">${translate("Cancelar salida")}</button>` : `<button class="ro-btn small pf-leave" data-leave="1">${translate("Salir del grupo")}</button>`}`;
  }
  onClick(e) {
    var n;
    const el = e.target.closest("button, .pf-row");
    if (!el) return;
    if (el.dataset.leave) return this.actions.leave();
    if (el.dataset.cancel) return this.actions.cancelTrip();
    if (el.dataset.kick) return this.actions.kick(Number(el.dataset.kick));
    if (el.dataset.lead) return this.actions.lead(Number(el.dataset.lead));
    if (el.dataset.hop) return this.actions.hop(Number(el.dataset.hop));
    const s = Number(el.dataset.mid);
    if (!(!this.isLeader || s === ((n = this.view) == null ? undefined : n.me))) {
      this.open = this.open === s ? 0 : s;
      this.render();
    }
  }
  destroy() {
    this.el.onclick = null;
    this.el.classList.add("hidden");
    this.el.innerHTML = "";
  }
}

export { KG };
