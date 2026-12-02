import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Xi } from "../_ordem/jogo.js";
import { assets } from "../motor/recursos.js";
import { formatDecimal, translate } from "../i18n/traducao.js";
import { SKILLS } from "../habilidades/registro.js";
import { fc } from "../habilidades/vending-e-classes-extras.js";

const px = "ro-survivors.dps-open";
const mx = "ro-survivors.dps-mode";
const fx = [222, 145, 330, 190];
const cR = (a) => `hsl(${fx[a % fx.length]}, 62%, 74%)`;
const dR =
  '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><rect x="2" y="8" width="3" height="6" rx="1"/><rect x="6.5" y="3" width="3" height="11" rx="1"/><rect x="11" y="6" width="3" height="8" rx="1"/></svg>';
const ef = "";
const uR = new Set(["Golpe"]);
const hR = "Cono";
const pR = "Quemadura (talento)";
const Bw = "*burn";
const Zu = "*poison";
const mR = (a) => a === "Veneno" || a.startsWith("Veneno (");
function Eb(a) {
  const e = translate(a),
    match = e === a ? /^(.+) \((.+)\)$/.exec(a) : null;
  return match ? `${translate(match[1])} (${translate(match[2])})` : e;
}
const fR = 500;
function Ha(a) {
  return a >= 1e6
    ? `${formatDecimal(a / 1e6, 1)}M`
    : a >= 1e4
      ? `${formatDecimal(a / 1e3, 0)}k`
      : a >= 1e3
        ? `${formatDecimal(a / 1e3, 1)}k`
        : String(Math.round(a));
}
class gR {
  constructor(e) {
    __publicField(this, "btn", document.createElement("button"));
    __publicField(this, "panel", document.createElement("div"));
    __publicField(this, "list", document.createElement("div"));
    __publicField(this, "open", false);
    __publicField(this, "mode", "players");
    __publicField(this, "modeBtn", document.createElement("button"));
    __publicField(this, "next", 0);
    __publicField(this, "hover", null);
    __publicField(this, "onKey", (e) => {
      var t;
      if (
        !(
          ((t = e.target) == null ? undefined : t.tagName) === "INPUT" ||
          e.repeat ||
          e.ctrlKey ||
          e.metaKey ||
          e.altKey
        )
      ) {
        if (e.key.toLowerCase() === "k") {
          this.toggle();
        }
      }
    });
    this.game = e;
    this.btn.id = "dps-toggle";
    this.btn.className = "ro-btn small";
    this.btn.innerHTML = dR;
    this.btn.title = `${translate("Daño de la partida")} (K)`;
    this.btn.setAttribute("aria-label", translate("Daño de la partida"));
    this.btn.onclick = () => this.toggle();
    this.panel.id = "dps";
    this.panel.className = "ro-window";
    this.panel.innerHTML = `<div class="ro-title">${translate("Daño de la partida")}</div>`;
    this.list.className = "dps-list";
    this.modeBtn.className = "dps-mode hidden";
    this.modeBtn.onclick = () => {
      this.mode = this.mode === "players" ? "skills" : "players";
      try {
        localStorage.setItem(mx, this.mode);
      } catch {}
      this.apply();
    };
    this.panel.querySelector(".ro-title").append(this.modeBtn);
    this.panel.append(this.list);
    this.list.onmouseover = (t) => {
      var el;
      this.hover = ((el = t.target.closest("[data-key]")) == null ? undefined : el.dataset.key) ?? null;
      this.showTip();
    };
    this.list.onmouseleave = () => {
      this.hover = null;
      this.showTip();
    };
    document.getElementById("minimap").append(this.btn);
    document.getElementById("hud").append(this.panel);
    try {
      this.open = localStorage.getItem(px) === "1";
      this.mode = localStorage.getItem(mx) === "skills" ? "skills" : "players";
    } catch {
      this.open = false;
    }
    this.apply();
    window.addEventListener("keydown", this.onKey);
  }
  toggle() {
    this.open = !this.open;
    try {
      localStorage.setItem(px, this.open ? "1" : "0");
    } catch {}
    this.apply();
  }
  apply() {
    this.panel.classList.toggle("hidden", !this.open);
    this.btn.classList.toggle("on", this.open);
    this.panel.classList.toggle("skills", this.skillsMode);
    this.modeBtn.textContent = `${this.mode === "players" ? translate("Jugadores") : translate("Skills")} ⇄`;
    this.modeBtn.title =
      this.mode === "players" ? translate("Ver el daño por habilidad") : translate("Ver el daño por jugador");
    this.next = 0;
    if (!this.open) {
      this.hover = null;
    }
    this.showTip();
  }
  get skillsMode() {
    return !!this.game.coop && this.mode === "skills";
  }
  showTip() {
    const skillTipEl = document.getElementById("skill-tip"),
      t = this.hover
        ? [...this.list.querySelectorAll("[data-key]")].find((el) => el.dataset.key === this.hover)
        : undefined,
      s =
        t &&
        (this.skillsMode
          ? kR(this.game, this.hover)
          : this.game.coop
            ? bR(this.game, this.hover)
            : SR(this.game, this.hover));
    if (!t || !s) {
      if (skillTipEl.dataset.from === "dps") {
        skillTipEl.classList.add("hidden");
      }
      return;
    }
    skillTipEl.innerHTML = s;
    skillTipEl.dataset.from = "dps";
    skillTipEl.classList.add("st-short");
    skillTipEl.classList.remove("hidden");
    const n = Xi(),
      rect = t.getBoundingClientRect(),
      rect2 = this.panel.getBoundingClientRect(),
      { width, height } = skillTipEl.getBoundingClientRect(),
      c =
        rect2.left - width - 8 >= 8
          ? rect2.left - width - 8
          : Math.min(window.innerWidth - width - 8, rect2.right + 8);
    skillTipEl.style.left = `${c / n}px`;
    skillTipEl.style.top = `${Math.max(8, Math.min(window.innerHeight - height - 8, rect.top + rect.height / 2 - height / 2)) / n}px`;
  }
  update() {
    if (!this.open) return;
    const now = performance.now();
    if (!(now < this.next)) {
      this.next = now + fR;
      if (this.modeBtn.classList.contains("hidden") === !!this.game.coop) {
        this.modeBtn.classList.toggle("hidden", !this.game.coop);
        this.panel.classList.toggle("skills", this.skillsMode);
      }
      this.list.innerHTML = this.skillsMode ? wR(this.game) : this.game.coop ? yR(this.game) : fC(this.game);
      if (this.hover) {
        this.showTip();
      }
    }
  }
  destroy() {
    window.removeEventListener("keydown", this.onKey);
    this.hover = null;
    this.showTip();
    this.btn.remove();
    this.panel.remove();
  }
}
function pC(a, e) {
  const t = Math.round(82 - 46 * Math.min(1, a / 60));
  return { light: t, cls: t < 60 ? (e > 80 ? " dark full" : " dark") : "" };
}
function yR(a) {
  const e = a.coop.damageTable().sort((i, r) => r.total - i.total),
    t = e.reduce((i, r) => i + r.total, 0);
  if (!t) return `<div class="dps-empty">${translate("Aún nadie del grupo ha hecho daño.")}</div>`;
  const s = Math.max(1, a.time),
    total = e[0].total,
    o = (i) => i.replace(/[&<>"]/g, "");
  return (
    e
      .map((i, r) => {
        const l = (i.total / t) * 100,
          c = total ? (i.total / total) * 100 : 0,
          { light, cls } = pC(l, c);
        return `<div class="dps-row${cls}${i.me ? " me" : ""}" data-key="p:${i.mid}">
          <div class="dps-fill" style="width:${c}%;background:hsl(222, 62%, ${light}%)"></div>
          <span class="dps-name">${r + 1}. ${o(i.name)}</span>
          <span class="dps-val">${Ha(i.total)} (${Ha(i.total / s)}, ${formatDecimal(l, l < 10 ? 1 : 0)}%)</span>
        </div>`;
      })
      .join("") +
    `<div class="dps-total"><span>${translate("Total del grupo")}</span><b>${Ha(t)} · ${Ha(t / s)} ${translate("DPS")}</b></div>`
  );
}
function bR(a, e) {
  const t = a.coop.damageTable(),
    s = t.find((i) => `p:${i.mid}` === e);
  if (!s) return "";
  const n = t.reduce((i, r) => i + r.total, 0) || 1,
    o = (i) => Math.round(i).toLocaleString(translate("es-ES"));
  return `<div class="st-head"><div><b>${s.name.replace(/[&<>"]/g, "")}</b><small>${s.me ? translate("Tú") : translate("Compañero de grupo")}</small></div></div>
    <div class="st-rows"><span>${translate("Daño total")}</span><b>${o(s.total)}</b><span>${translate("DPS")}</span><b>${o(s.total / Math.max(1, a.time))}</b><span>${translate("% del daño")}</span><b>${formatDecimal((s.total / n) * 100, 1)}%</b></div>`;
}
function vR(a) {
  return Dw(a).map((e) => [e.src, e.part, Math.round(e.total)]);
}
function mC(a) {
  const e = [],
    t = [];
  a.coop.skillTable().forEach((s, n) => {
    const o = cR(n);
    e.push({ name: s.name, me: s.me, color: o });
    for (const [i, r, l] of s.skills) {
      if (l >= 1) {
        t.push({ key: `s:${s.mid}:${i}|${r}`, src: i, part: r, total: l, who: s.name, me: s.me, color: o });
      }
    }
  });
  return { rows: t.sort((s, n) => n.total - s.total), people: e };
}
function wR(a) {
  const { rows, people } = mC(a),
    s = (l) => l.replace(/[&<>"]/g, ""),
    n = `<div class="dps-legend">${people.map((l) => `<span><i style="background:${l.color}"></i>${s(l.name)}</span>`).join("")}</div>`,
    o = rows.reduce((l, c) => l + c.total, 0);
  if (!o) return n + `<div class="dps-empty">${translate("Aún nadie del grupo ha hecho daño.")}</div>`;
  const i = Math.max(1, a.time),
    total = rows[0].total;
  return (
    n +
    rows
      .map((l, c) => {
        const u = (l.total / o) * 100;
        return `<div class="dps-row" data-key="${s(l.key)}">
          <div class="dps-fill" style="width:${(l.total / total) * 100}%;background:${l.color}"></div>
          <span class="dps-name">${c + 1}. ${wg(l)}</span>
          <span class="dps-val">${Ha(l.total)} (${Ha(l.total / i)}, ${formatDecimal(u, u < 10 ? 1 : 0)}%)</span>
        </div>`;
      })
      .join("") +
    `<div class="dps-total"><span>${translate("Total del grupo")}</span><b>${Ha(o)} · ${Ha(o / i)} ${translate("DPS")}</b></div>`
  );
}
function kR(a, e) {
  const { rows } = mC(a),
    s = rows.find((l) => l.key === e);
  if (!s) return "";
  const n = rows.reduce((l, c) => l + c.total, 0) || 1,
    o = SKILLS[s.src === Zu ? "envenom" : s.src],
    i = o ? (assets.icons.get(o.icon ?? o.id) ?? "") : "",
    r = (l) => Math.round(l).toLocaleString(translate("es-ES"));
  return `<div class="st-head">${i ? `<img src="${i}" alt="">` : ""}<div><b>${wg(s)}</b><small>${s.who.replace(/[&<>"]/g, "")}${s.me ? ` (${translate("Tú")})` : ""}</small></div></div>
    <div class="st-rows"><span>${translate("Daño total")}</span><b>${r(s.total)}</b><span>${translate("DPS")}</span><b>${r(s.total / Math.max(1, a.time))}</b><span>${translate("% del daño del grupo")}</span><b>${formatDecimal((s.total / n) * 100, 1)}%</b></div>`;
}
function xR(a) {
  let e = 0;
  for (const t of a.dmgLog.values()) for (const s of t.values()) e += s;
  return `${Ha(e)} · ${Ha(e / Math.max(1, a.time))} ${translate("DPS")}`;
}
function Dw(a) {
  const map = new Map();
  for (const [t, s] of a.dmgLog) {
    const n = a.dmgSince.get(t) ?? 0;
    for (const [o, i] of s) {
      const r = o === pR ? Bw : mR(o) ? Zu : "",
        l = uR.has(o) || (o === hR && fc(t)) ? ef : o.endsWith("(Deity)") ? "Deity" : o,
        c = r || `${t}|${l}`,
        u = a.dmgMax.get(`${t}|${o}`) ?? 0,
        h = map.get(c);
      if (h) {
        h.total += i;
        h.since = Math.min(h.since, n);
        h.max = Math.max(h.max, u);
      } else {
        map.set(c, {
          key: c,
          src: r || t,
          part: l,
          total: i,
          since: n,
          max: u,
          from: r ? new Map() : undefined,
        });
      }
      const from = map.get(c).from;
      if (from) {
        from.set(t, (from.get(t) ?? 0) + i);
      }
    }
  }
  return [...map.values()].filter((t) => t.total >= 1).sort((t, s) => s.total - t.total);
}
function wg(a) {
  const e = SKILLS[a.src],
    name = e ? e.name : translate("Otros");
  return a.src === Zu
    ? translate("Venenos")
    : a.src === Bw
      ? Eb("Quemadura (Combustión)")
      : a.part === ef
        ? name
        : `${name} · ${Eb(a.part)}`;
}
function SR(a, e) {
  const t = Dw(a),
    s = t.find((m) => m.key === e);
  if (!s) return "";
  const n = t.reduce((m, f) => m + f.total, 0),
    o = SKILLS[s.src === Zu ? "envenom" : s.src],
    i = o ? (assets.icons.get(o.icon ?? o.id) ?? "") : "",
    r =
      s.src === Zu
        ? translate("Todos tus venenos")
        : s.src === Bw
          ? translate("Todos tus hechizos de fuego")
          : s.src === "provoke" && s.part === ef
            ? translate("Daño extra que reciben")
            : s.part === ef
              ? translate("Golpe de la habilidad")
              : `${translate("Proc")} · ${Eb(s.part)}`,
    l = (s.total / n) * 100,
    c = Math.max(1, a.time - s.since),
    u = (m) => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}`,
    h = (m) => Math.round(m).toLocaleString(translate("es-ES"));
  return `<div class="st-head">${i ? `<img src="${i}" alt="">` : ""}<div><b>${wg(s)}</b><small>${r}</small></div></div>
    <div class="st-rows"><span>${translate("Daño total")}</span><b>${h(s.total)}</b><span>${translate("DPS")}</span><b>${h(s.total / c)}</b>${s.max ? `<span>${translate("Golpe más alto")}</span><b>${h(s.max)}</b>` : ""}<span>${translate("% del daño")}</span><b>${formatDecimal(l, 1)}%</b><span>${translate("Hace daño desde")}</span><b>${translate("min")} ${u(s.since)}</b></div>${MR(s)}`;
}
function MR(a) {
  if (!a.from || a.from.size < 2) return "";
  const e = [...a.from].sort((t, s) => s[1] - t[1]);
  return `<div class="st-sub">${translate("De dónde viene")}</div><div class="st-rows">${e
    .map(([t, s]) => {
      var n;
      return `<span>${((n = SKILLS[t]) == null ? undefined : n.name) ?? translate("Otros")}</span><b>${formatDecimal((s / a.total) * 100, 1)}%</b>`;
    })
    .join("")}</div>`;
}
function fC(a, e = false) {
  const t = Dw(a),
    s = t.reduce((r, l) => r + l.total, 0);
  if (!s) return `<div class="dps-empty">${translate("Aún no has hecho daño.")}</div>`;
  const n = Math.max(1, a.time),
    o = (r) => Math.max(1, a.time - r),
    total = t[0].total;
  return (
    t
      .map((r, l) => {
        const c = wg(r),
          u = (r.total / s) * 100,
          h = (r.total / total) * 100,
          { light, cls } = pC(u, h);
        return `<div class="dps-row${cls}" data-key="${r.key}"${e ? ` title="${c}"` : ""}>
          <div class="dps-fill" style="width:${h}%;background:hsl(222, 62%, ${light}%)"></div>
          <span class="dps-name">${l + 1}. ${c}</span>
          ${e ? `<span class="dps-val"><small>${Ha(r.total)} · ${Ha(r.total / o(r.since))} ${translate("DPS")}</small><b>${formatDecimal(u, u < 10 ? 1 : 0)}%</b></span>` : `<span class="dps-val">${Ha(r.total)} (${Ha(r.total / o(r.since))}, ${formatDecimal(u, u < 10 ? 1 : 0)}%)</span>`}
        </div>`;
      })
      .join("") +
    (e
      ? ""
      : `<div class="dps-total"><span>${translate("Total")}</span><b>${Ha(s)} · ${Ha(s / n)} ${translate("DPS")}</b></div>`)
  );
}
const $R =
  '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><rect x="2" y="3" width="12" height="2" rx="1"/><rect x="2" y="7" width="9" height="2" rx="1"/><rect x="2" y="11" width="11" height="2" rx="1"/></svg>';
const ER = () =>
  `<button type="button" class="run-slot run-stats-btn" id="run-stats-btn" title="${translate("Estadísticas de la partida")} (C)" aria-label="${translate("Estadísticas de la partida")}">${$R}</button>`;

export { ER, fC, gR, vR, xR };
