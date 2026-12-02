import { REFINE_MATERIALS } from "../itens/refino.js";
import { STAGES, Ym, hl } from "./fases.js";
import { isJobUnlocked } from "../conta/conta-e-personagens.js";
import { Xi, hidePanel, showPanel } from "../interface/escolha-de-cartas.js";
import { Un, focusIf, ro } from "../interface/janelas.js";
import { e8 } from "../pets/falas.js";
import { _u, jr, n8, o8, t8 } from "../dados/elementos.js";
import { WY, YY, assets, fullItemName, itemIconUrl, zu } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { jobInfo } from "../dados/classes.js";
import { MONSTERS } from "../dados/monstros.js";
import { accountStorage, namespacedKey } from "../dados/fases-e-save.js";
import { MONSTER_CARD } from "../dados/cartas.js";
import { DROP_TABLES } from "../dados/drops.js";
import { SKILLS } from "../habilidades/registro.js";

const byId_6 = (a) => document.getElementById(a);
const escapeHtml_3 = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const kG = (a) => `${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
const Fd = new Map();
function monsterIconUrl(a, e = 1) {
  var i;
  const t = `${a}@${e}`;
  let s = Fd.get(t);
  if (s !== undefined) return s;
  s = "";
  const n = assets.sheetInfo(((i = MONSTERS[a]) == null ? undefined : i.sprite) ?? a);
  if (!n) {
    Fd.set(t, s);
    return s;
  }
  const o = n.action("idle").dirs[0][0];
  if (n.loaded && !zu(o.source)) s = JM(o.source.resource, o.frame, e);
  else if (n.url) {
    const r = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><desc>${t}</desc></svg>`)}`,
      img = new Image();
    img.onload = () => {
      const c = JM(img, o.frame, e);
      Fd.set(t, c);
      for (const u of Array.from(document.images)) {
        if (u.getAttribute("src") === r) {
          u.src = c;
        }
      }
    };
    img.onerror = () => Fd.delete(t);
    img.src = n.url;
    s = r;
  }
  Fd.set(t, s);
  return s;
}
function JM(a, e, t) {
  try {
    const { x: s, y: n, width, height } = e,
      canvas = document.createElement("canvas");
    canvas.width = Math.round(width * t);
    canvas.height = Math.round(height * t);
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(a, s, n, width, height, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL();
  } catch {
    return "";
  }
}
const uu = (a) => {
  var e;
  return ((e = MONSTERS[a]) == null ? undefined : e.name) ?? a;
};
function QM(a) {
  if (!a.secret) return { badge: "", pill: "" };
  if (!isJobUnlocked(a.secret.job)) {
    const n = translate("Esconde un desbloqueo secreto");
    return {
      badge: `<span class="stg-secret" title="${n}">?</span>`,
      pill: `<span class="stg-banner-secret" title="${n}">? ${translate("Secreto")}</span>`,
    };
  }
  const e = jobInfo(a.secret.job),
    t = `<img src="${assets.icons.get(SKILLS[e.start].icon)}" alt="">`,
    s = translate("Secreto descubierto: {job} desbloqueado", { job: e.name });
  return {
    badge: `<span class="stg-secret found" title="${s}">${t}</span>`,
    pill: `<span class="stg-banner-secret found" title="${s}">${t}${translate("{job} desbloqueado", { job: e.name })}</span>`,
  };
}
function xG(a) {
  const e = [a.mvp.id, ...a.minis.map((n) => n.id)],
    t = [
      ...new Set(
        e.flatMap((n) =>
          (DROP_TABLES[n] ?? [])
            .slice()
            .sort((o, i) => i.rate - o.rate)
            .map((o) => o.id),
        ),
      ),
    ],
    s = e.map((n) => MONSTER_CARD[n]).filter((n) => !!n);
  return { gear: t, cards: s };
}
function SG(a) {
  const e = MONSTERS[a],
    t =
      (e == null ? undefined : e.boss) === "mvp"
        ? "MVP"
        : (e == null ? undefined : e.boss) === "mini"
          ? "Mini"
          : translate("Monstruo"),
    s = monsterIconUrl(a),
    n = (DROP_TABLES[a] ?? []).slice().sort((h, m) => m.rate - h.rate),
    o = MONSTER_CARD[a],
    i = [
      ...n.map(
        (h) => `<li><img src="${itemIconUrl(h.id)}" alt=""><span>${escapeHtml_3(WY(h.id, ""))}</span></li>`,
      ),
      ...(o
        ? [`<li class="card"><img src="${YY(o)}" alt=""><span>${escapeHtml_3(fullItemName(o))}</span></li>`]
        : []),
    ],
    r = jr[a],
    l = r ? n8(r.element) : [],
    c = r ? o8(r.element) : null,
    u = [
      ...(r
        ? [
            `${translate("Raza")}: ${translate(e8[r.race])}`,
            `${translate("Elemento")}: ${translate(_u[r.element])}`,
            `${translate("Tamaño")}: ${translate(t8[r.size])}`,
          ]
        : []),
      ...(l.length ? [`${translate("Débil a")}: ${l.map((h) => translate(_u[h])).join(", ")}`] : []),
      ...(c ? [`${translate("Resiste")}: ${translate(_u[c])}`] : []),
      ...(e ? [`HP ${e.hp.toLocaleString(translate("es-ES"))}`] : []),
      ...(e != null && e.ranged ? [translate("A distancia")] : []),
      ...(e && !e.speed ? [translate("No se mueve")] : []),
    ];
  return `<div class="st-head">${s ? `<img src="${s}" alt="">` : ""}<div><b>${escapeHtml_3(uu(a))}</b><small>${e ? `${translate("Nv {n}", { n: e.level })} · ` : ""}${t}</small></div></div>
    ${u.length ? `<div class="st-tags">${u.map((h) => `<span>${h}</span>`).join("")}</div>` : ""}
    <div class="st-sub st-drops-sub">${translate("Puede soltar")}</div>
    ${i.length ? `<ul class="st-drops">${i.join("")}</ul>` : `<div class="st-note st-drops-none">${translate("Nada de equipo ni carta.")}</div>`}`;
}
const BA = (a) => namespacedKey(`ro-survivors.stages-seen.v1.${a}`);
function MG(a) {
  try {
    return new Set(JSON.parse(accountStorage.getItem(BA(a.id)) ?? "[]"));
  } catch {
    return new Set();
  }
}
function Ff(a, e = hl(a)) {
  return STAGES.flatMap((t, s) => (t.map && !t.season && Ym(a, s, e).unlocked ? [s] : []));
}
function DA(a, e) {
  const t = MG(a);
  return new Set(Ff(a, e).filter((s) => s > 0 && !t.has(STAGES[s].id)));
}
const $G = (a) => DA(a).size > 0;
function EG(a, e, t) {
  const s = hl(a),
    n = DA(a, s);
  try {
    accountStorage.setItem(BA(a.id), JSON.stringify(Ff(a, s).map((p) => STAGES[p].id)));
  } catch {}
  let o = Math.max(0, ...Ff(a, s));
  const i = (p) => {
      const b = STAGES[p],
        v = Ym(a, p, s);
      return b.map
        ? v.unlocked
          ? v.cleared
            ? { cls: "cleared", text: `✓ ${translate("Superado")}` }
            : { cls: "open", text: translate("Disponible") }
          : { cls: "locked", text: translate("Bloqueado") }
        : { cls: "soon", text: translate("Próximamente") };
    },
    r = () => {
      byId_6("stg-list").innerHTML = STAGES.map((p, b) => {
        if (p.season) return "";
        const v = i(b),
          x = monsterIconUrl(p.mvp.id);
        return `<button class="stg-card ${v.cls}${b === o ? " sel" : ""}" data-i="${b}">
        <span class="stg-face">${x ? `<img src="${x}" alt="">` : "?"}</span>
        <span class="stg-card-info"><b>${p.name}</b><small>MVP ${escapeHtml_3(uu(p.mvp.id))}</small></span>
        <span class="stg-lv">${translate("Nv {n}", { n: p.levels })}</span>
        <span class="stg-state">${v.text}</span>
        ${QM(p).badge}
        ${n.has(b) ? `<span class="stg-new">${translate("¡Nuevo!")}</span>` : ""}
      </button>`;
      }).join("");
      byId_6("stg-list")
        .querySelectorAll(".stg-card")
        .forEach((el) => {
          el.onclick = () => {
            o = Number(el.dataset.i);
            u();
          };
        });
    },
    l = (p, b, v) => {
      const x = monsterIconUrl(p);
      return `<div class="stg-boss${v ? " mvp" : ""}" data-mob="${p}">
      <span class="stg-boss-face">${x ? `<img src="${x}" alt="">` : "?"}</span>
      <b>${escapeHtml_3(uu(p))}</b><small>${v ? "MVP" : "Mini"}${b !== undefined ? ` · ${translate("min")} ${kG(b)}` : ""}</small>
    </div>`;
    },
    c = () => {
      const p = STAGES[o],
        b = Ym(a, o, s),
        v = i(o),
        href = new URL(`assets/stages/${p.id}.jpg`, document.baseURI).href,
        k = xG(p),
        M = (j, N) => `<span class="stg-req ${j ? "ok" : "no"}">${j ? "✓" : "✗"} ${N}</span>`,
        E = [
          b.needMvp
            ? M(b.mvpOk, translate("Vence a {mvp}", { mvp: escapeHtml_3(uu(b.needMvp.mvp.id)) }))
            : "",
          p.gsMin ? M(b.gsOk, translate("Gearscore {min} (tienes {gs})", { min: p.gsMin, gs: s })) : "",
          p.jobLvMin
            ? M(b.jobOk, translate("Job Lv {n} (tienes {lv})", { n: p.jobLvMin, lv: a.jobLevel }))
            : "",
          p.story ? M(b.storyOk, translate("Supera la historia")) : "",
        ].filter(Boolean),
        $ =
          k.gear.length || k.cards.length
            ? k.gear
                .map(
                  (j) =>
                    `<span class="stg-loot" title="${escapeHtml_3(WY(j, ""))}"><img src="${itemIconUrl(j)}" alt=""></span>`,
                )
                .join("") +
              k.cards
                .map(
                  (card) =>
                    `<span class="stg-loot card" title="${escapeHtml_3(fullItemName(card))}"><img src="${YY(card)}" alt=""></span>`,
                )
                .join("")
            : `<span class="stg-empty">${translate("Aún por descubrir")}</span>`;
      byId_6("stg-detail").innerHTML = `
      <div class="stg-banner${p.map ? "" : " nomap"}" style="--art:url('${href}')">
        <span class="stg-banner-lv">${translate("Nv {n}", { n: p.levels })}</span>
        <span class="stg-banner-state ${v.cls}">${v.text}</span>
        ${n.has(o) ? `<span class="stg-banner-new">${translate("¡Nuevo stage!")}</span>` : ""}
        ${QM(p).pill}
        <span class="stg-banner-mvp">${monsterIconUrl(p.mvp.id, 2) ? `<img src="${monsterIconUrl(p.mvp.id, 2)}" alt="">` : ""}</span>
        <div class="stg-banner-text"><b>${p.name}</b><small>${p.place} · MVP ${escapeHtml_3(uu(p.mvp.id))}</small></div>
      </div>
      <div class="stg-sec"><div class="box-title">${translate("Jefes")}</div><div class="stg-bosses">${p.minis.map((j) => l(j.id, j.t, false)).join("")}${l(p.mvp.id, p.mvp.t, true)}</div></div>
      <div class="stg-sec"><div class="box-title">${translate("Monstruos")}</div><div class="stg-mobs">${p.monsters
        .map((monster) => {
          const N = monsterIconUrl(monster);
          return `<span class="stg-mob" data-mob="${monster}">${N ? `<img src="${N}" alt="">` : "?"}</span>`;
        })
        .join("")}</div></div>
      <div class="stg-sec"><div class="box-title">${translate("Botín de los jefes")}</div><div class="stg-loots">${$}</div></div>
      ${E.length ? `<div class="stg-sec"><div class="box-title">${translate("Requisitos")}</div><div class="stg-reqs">${E.join("")}</div></div>` : ""}`;
      const stgGoEl = byId_6("stg-go");
      stgGoEl.classList.toggle("hidden", !!p.storyOnly);
      stgGoEl.disabled = !p.map || !b.unlocked || !b.storyOk;
      stgGoEl.textContent = p.map ? translate("Partir") : translate("Próximamente");
      stgGoEl.title = p.story && !b.storyOk ? translate("Supera antes la historia") : "";
      const stgStoryEl = byId_6("stg-story");
      stgStoryEl.classList.toggle("hidden", !p.story && !p.storyOnly);
      stgStoryEl.disabled = !p.map || !b.unlocked || (!!p.story && b.storyOk) || b.closed;
      stgStoryEl.title = (p.story && b.storyOk) || b.closed ? translate("Historia superada") : "";
      stgStoryEl.textContent = translate("Historia");
      stgStoryEl.classList.toggle("primary", (!!p.story && !b.storyOk) || (!!p.storyOnly && !b.closed));
      stgGoEl.classList.toggle("primary", !p.story || b.storyOk);
      const T = p.storyOnly ? p.id : p.story,
        stgSkipEl = byId_6("stg-skip");
      stgSkipEl.classList.toggle("hidden", !T || stgStoryEl.disabled || !(t != null && t.canSkip(T)));
      stgSkipEl.textContent = translate("Saltar historia");
      stgSkipEl.title = translate(
        "Ya la ha superado otro personaje de tu cuenta: te llevas su recompensa sin jugarla (sin EXP)",
      );
    },
    u = () => {
      hidePanel("skill-tip");
      r();
      c();
    },
    skillTipEl = byId_6("skill-tip");
  let m = 0;
  const stgDetailEl = byId_6("stg-detail");
  stgDetailEl.onmouseover = (p) => {
    const el = p.target.closest("[data-mob]");
    if (!el) return skillTipEl.classList.add("hidden");
    skillTipEl.innerHTML = SG(el.dataset.mob);
    skillTipEl.classList.add("st-short");
    skillTipEl.classList.remove("hidden");
    const v = Xi(),
      rect = el.getBoundingClientRect(),
      { width, height } = skillTipEl.getBoundingClientRect();
    skillTipEl.style.left = `${Math.max(8, Math.min(window.innerWidth - width - 8, rect.left + rect.width / 2 - width / 2)) / v}px`;
    skillTipEl.style.top = `${(rect.top - height - 10 >= 8 ? rect.top - height - 10 : rect.bottom + 10) / v}px`;
  };
  stgDetailEl.onmouseleave = () => skillTipEl.classList.add("hidden");
  stgDetailEl.onclick = (p) => {
    if (isTouchDevice) {
      stgDetailEl.onmouseover(p);
      clearTimeout(m);
      m = window.setTimeout(() => skillTipEl.classList.add("hidden"), 3e3);
    }
  };
  byId_6("stg-gs").innerHTML = `${translate("Tu gearscore")}: <b>${s}</b>`;
  byId_6("stg-close").onclick = () => hidePanel("stages");
  byId_6("stg-go").onclick = () => {
    if (!byId_6("stg-go").disabled) {
      hidePanel("stages");
      e(STAGES[o].id);
    }
  };
  byId_6("stg-skip").onclick = () => {
    const p = STAGES[o].storyOnly ? STAGES[o].id : STAGES[o].story;
    if (!(byId_6("stg-skip").classList.contains("hidden") || !p || !t)) {
      hidePanel("stages");
      t.onSkip(p);
    }
  };
  byId_6("stg-story").onclick = () => {
    const p = STAGES[o].storyOnly ? STAGES[o].id : STAGES[o].story;
    if (!(byId_6("stg-story").disabled || !p)) {
      hidePanel("stages");
      e(p);
    }
  };
  const g = () => document.querySelector("#stg-list .stg-card.sel"),
    y = () =>
      [byId_6("stg-skip"), byId_6("stg-story"), byId_6("stg-go")].filter(
        (el) => !el.classList.contains("hidden") && !el.disabled,
      );
  ro(
    "stages",
    (p) => {
      const focused = p.focused;
      if (focused != null && focused.classList.contains("stg-card")) {
        if (p.kind === "move") {
          const v = Un([...document.querySelectorAll("#stg-list .stg-card")], focused, p.dx, p.dy);
          if (v) {
            v.click();
            focusIf(g());
          }
          return true;
        }
        if (p.kind === "A") {
          const v = y(),
            x = v.find((el) => el.classList.contains("primary")) ?? v[0];
          if (x) {
            focusIf(x);
          }
          return true;
        }
        return false;
      }
      return focused && y().includes(focused)
        ? p.kind === "move"
          ? (p.dx && focusIf(Un(y(), focused, p.dx, 0) ?? focused), true)
          : p.kind === "B"
            ? (focusIf(g()), true)
            : false
        : p.kind === "move" || p.kind === "enter"
          ? (focusIf(g()), true)
          : false;
    },
    (el) =>
      el && y().includes(el)
        ? [
            ["A", el.textContent ?? ""],
            ...(y().length > 1 ? [["←/→", "Historia / Partir"]] : []),
            ["B", "Volver"],
          ]
        : [
            ["A", "Elegir"],
            ["B", "Cerrar"],
          ],
  );
  u();
  showPanel("stages");
}
const byId = (a) => document.getElementById(a);
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const ma = (a) => `${Math.round(a * 100)}%`;
const k0 = [
  { id: "all", name: "Todo", slots: null },
  { id: "weapon", name: "Armas", slots: ["weapon"] },
  { id: "head", name: "Cabeza", slots: ["head_top", "head_mid", "head_low"] },
  { id: "armor", name: "Armadura", slots: ["armor"] },
  { id: "shield", name: "Escudo", slots: ["shield"] },
  { id: "garment", name: "Capa", slots: ["garment"] },
  { id: "shoes", name: "Calzado", slots: ["shoes"] },
  { id: "acc", name: "Accesorios", slots: ["acc"] },
];
const ZM = "mats";
const CG = [
  REFINE_MATERIALS.phracon,
  REFINE_MATERIALS.emveretarcon,
  REFINE_MATERIALS.oridecon,
  REFINE_MATERIALS.elunium,
  REFINE_MATERIALS.enrichedOridecon,
  REFINE_MATERIALS.enrichedElunium,
];
const x0 = [
  { id: "all", name: "Todo", slot: null },
  { id: "weapon", name: "Arma", slot: "weapon" },
  { id: "headgear", name: "Casco", slot: "headgear" },
  { id: "armor", name: "Armadura", slot: "armor" },
  { id: "shield", name: "Escudo", slot: "shield" },
  { id: "garment", name: "Capa", slot: "garment" },
  { id: "shoes", name: "Calzado", slot: "shoes" },
  { id: "accessory", name: "Accesorio", slot: "accessory" },
];

export { $G, CG, EG, Ff, ZM, byId as byId_3, escapeHtml, k0, ma, monsterIconUrl, x0 };
