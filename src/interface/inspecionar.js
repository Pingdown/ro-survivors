import { itemDisplayName } from "../itens/refino.js";
import { K5, STAGES, W5, Xm, Xo, gI, hl, zo } from "../fases/fases.js";
import { Ju, vg } from "../conta/conta-e-personagens.js";
import { hidePanel, showPanel } from "./escolha-de-cartas.js";
import { gl } from "../itens/comercio.js";
import { ll, tn } from "../partida/botim-do-grupo.js";
import { FA, zA, zf } from "./painel-do-personagem.js";
import { YY, fullItemName, itemIconUrl } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { AX } from "../dados/fases-e-save.js";
import { EQUIP_SLOTS, ITEMS } from "../dados/itens.js";
import { CARDS } from "../dados/cartas.js";
import { STAT_DEFS, nU, rU_2 as rU, yJ } from "../regras/status-do-jogador.js";
import { QUALITIES } from "../itens/qualidades.js";
import { TALENTS } from "../talentos/arvores.js";

const byId = (a) => document.getElementById(a);
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
function WA(a) {
  var e;
  return {
    level: a.level,
    jobLevel: a.jobLevel,
    stats: { ...a.stats },
    talents: { ...a.talents },
    gear: zo(a).map(({ slot, inst }) => ({
      slot,
      itemId: inst.itemId,
      cards: inst.cards,
      quality: inst.quality,
      refine: inst.refine,
      affixes: inst.affixes,
      ilvl: inst.ilvl,
      tier: inst.tier,
    })),
    record: {
      stage: YG(a),
      bestLevel: a.record.bestLevel,
      wins: a.record.wins,
      runs: a.record.runs,
      totalKills: a.record.totalKills,
      mvps: ((e = a.mvpsDefeated) == null ? undefined : e.length) ?? 0,
    },
    gs: Math.round(hl(a)),
  };
}
function YG(a) {
  const mvpsDefeated = a.mvpsDefeated ?? [];
  let t = 0;
  for (; t < STAGES.length && Xm(mvpsDefeated, STAGES[t].mvp.id); ) t++;
  return t;
}
function JG(a, e, t) {
  const s = [],
    n = {};
  for (const h of t.gear) {
    const equipSlot = EQUIP_SLOTS.find((equipSlot2) => equipSlot2.id === h.slot),
      f = ITEMS[h.itemId];
    if (!equipSlot || !f || !W5(e.job, f, equipSlot.id) || n[equipSlot.id]) continue;
    const g = `ins${s.length}`;
    s.push({
      uid: g,
      itemId: h.itemId,
      cards: h.cards.map((card) => (card && CARDS[card] ? card : null)),
      quality: h.quality && h.quality < QUALITIES.length ? h.quality : undefined,
      refine: h.refine ? Math.min(10, h.refine) : undefined,
      affixes: h.affixes,
      ilvl: gI(h.ilvl),
      tier: AX(h.tier),
    });
    n[equipSlot.id] = g;
  }
  const o = yJ();
  for (const { id } of STAT_DEFS) {
    if (t.stats[id]) {
      o[id] = Math.max(nU, Math.min(rU, t.stats[id]));
    }
  }
  const i = {};
  for (const [key, value] of Object.entries(t.talents)) {
    const f = TALENTS[key];
    if (f && f.job === e.job && value > 0) {
      i[key] = Math.min(value, f.maxRank);
    }
  }
  const { gender, hair, hairColor, cloth } = e;
  return {
    id: "inspect",
    slot: -1,
    name: a,
    job: e.job,
    ...(e.promotion ? { promotion: e.promotion } : {}),
    look: { gender, hair, hairColor, cloth },
    createdAt: 0,
    record: {
      bestTime: 0,
      bestLevel: t.record.bestLevel,
      bestKills: 0,
      totalKills: t.record.totalKills,
      runs: t.record.runs,
      wins: t.record.wins,
    },
    level: t.level,
    exp: 0,
    jobLevel: t.jobLevel,
    jobExp: 0,
    talents: i,
    stats: o,
    inventory: s,
    cards: {},
    equipped: n,
  };
}
let Cv = () => {};
function QG(a, e, t) {
  Ru();
  const s = JG(a, e, t),
    n = zo(s),
    o = (L) => {
      var T;
      return (T = n.find((q) => q.slot === L)) == null ? undefined : T.inst;
    };
  byId("ins-title").textContent = `${s.name} · ${Ju(s)}`;
  const i = t.gs ?? n.reduce((L, T) => L + Xo(T.inst, s.job), 0);
  byId("ins-head").innerHTML =
    `<b class="cp-lv">Base Lv ${s.level}</b><b class="cp-lv">Job Lv ${vg(s)}</b><span class="gs-total"><span>${translate("Gearscore")}</span><b>${i}</b></span>`;
  const r = (L) => {
    document
      .querySelectorAll("#inspect .tab-btn")
      .forEach((el2) => el2.classList.toggle("active", el2.dataset.tab === L));
    for (const T of ["equip", "stats", "job"]) byId(`ins-tab-${T}`).classList.toggle("off", T !== L);
    ll();
  };
  document.querySelectorAll("#inspect .tab-btn").forEach((el2) => (el2.onclick = () => r(el2.dataset.tab)));
  r("equip");
  const l = (L) => {
      const equipSlot = EQUIP_SLOTS.find((equipSlot2) => equipSlot2.id === L),
        q = o(L),
        len = q ? q.cards.filter(Boolean).length : 0;
      return `<div class="equip-slot${q != null && q.quality ? ` q${q.quality}` : ""}" data-slot="${L}" data-uid="${(q == null ? undefined : q.uid) ?? ""}">
      <div class="ico">${q ? `<img src="${itemIconUrl(q.itemId)}">` : ""}</div>
      <div><span class="lbl">${equipSlot.name}</span><span class="nm">${q ? escapeHtml(itemDisplayName(q)) : "—"}</span></div>
      ${q ? `<span class="slot-side">${q.cards.length ? `<span class="cards">${"◆".repeat(len)}${"◇".repeat(q.cards.length - len)}</span>` : ""}<span class="slot-gs">${Xo(q, s.job)}</span></span>` : ""}
    </div>`;
    },
    c = ["head_top", "head_mid", "armor", "garment", "acc1"],
    u = ["head_low", "weapon", "shield", "shoes", "acc2"];
  byId("ins-slots-left").innerHTML = c.map(l).join("");
  byId("ins-slots-right").innerHTML = u.map(l).join("");
  const h = (el2) => {
      const T = o(el2.dataset.slot);
      if (!T) return "";
      const q = T.cards.filter((card) => !!card);
      return gl(
        T,
        q.length
          ? `<div class="ins-cards">${q.map((j) => `<img src="${YY(j)}" title="${escapeHtml(fullItemName(j))}">`).join("")}</div>`
          : "",
      );
    },
    insEquipEl = byId("ins-equip");
  tn(insEquipEl, ".equip-slot", h);
  const insDetailEl = byId("ins-detail"),
    g = (el2) => {
      insEquipEl.querySelectorAll(".equip-slot.sel").forEach((el3) => el3.classList.remove("sel"));
      el2.classList.add("sel");
      insDetailEl.innerHTML = h(el2) || `<div class="muted">${translate("Ranura vacía.")}</div>`;
    };
  insEquipEl.querySelectorAll(".equip-slot").forEach((L) => (L.onclick = () => g(L)));
  const el =
    insEquipEl.querySelector('.equip-slot[data-slot="weapon"]:not([data-uid=""])') ??
    insEquipEl.querySelector('.equip-slot:not([data-uid=""])');
  if (el) {
    g(el);
  } else {
    insDetailEl.innerHTML = `<div class="muted">${translate("No lleva nada equipado.")}</div>`;
  }
  const insTreesEl = byId("ins-trees"),
    insJobDetailEl = byId("ins-job-detail");
  let v = 0;
  const x = () => {
    insTreesEl.innerHTML = FA(s, v, true);
    insTreesEl.querySelectorAll(".tree-tab").forEach((el2) => {
      el2.onclick = () => {
        v = Number(el2.dataset.b);
        x();
      };
    });
    insTreesEl
      .querySelectorAll(".talent")
      .forEach((el2) => (el2.onclick = () => (insJobDetailEl.innerHTML = zf(s, TALENTS[el2.dataset.t]))));
  };
  x();
  tn(insTreesEl, ".talent", (el2) => zf(s, TALENTS[el2.dataset.t]));
  insJobDetailEl.classList.toggle("hidden", !isTouchDevice);
  insJobDetailEl.innerHTML = `<div class="muted">${translate("Toca un talento para ver lo que hace.")}</div>`;
  const k = K5(s);
  byId("ins-prim").innerHTML = STAT_DEFS.map(({ id, name, desc }) => {
    const j = s.stats[id],
      N = k[id] - j;
    return `<div class="prim-row ins-prim" title="${escapeHtml(desc)}"><b class="prim-name">${name}</b><span class="prim-val">${j}${N ? `<span class="prim-bonus"> +${N}</span>` : ""}</span></div>`;
  }).join("");
  byId("ins-derived").innerHTML = zA(k)
    .map(([L, T]) => `<span>${translate(L)}</span><b>${T}</b>`)
    .join("");
  const record = t.record,
    E = STAGES[Math.min(record.stage, STAGES.length) - 1],
    $ = [
      [translate("Stage superado"), E ? E.name : translate("Ninguno")],
      [translate("Nv récord en partida"), String(Math.round(record.bestLevel))],
      [
        translate("Partidas"),
        `${Math.round(record.runs)} (${translate("{n} victorias", { n: Math.round(record.wins) })})`,
      ],
      [translate("Monstruos"), String(Math.round(record.totalKills))],
      [translate("MVPs vencidos"), String(Math.round(record.mvps))],
    ];
  byId("ins-record").innerHTML = $.map(([L, T]) => `<span>${L}</span><b>${T}</b>`).join("");
  const C = (L) => L.key === "Escape" && Ru();
  window.addEventListener("keydown", C);
  Cv = () => window.removeEventListener("keydown", C);
  byId("ins-close").onclick = Ru;
  showPanel("inspect");
}
function Ru() {
  Cv();
  Cv = () => {};
  ll();
  hidePanel("inspect");
}

export { QG, Ru, WA };
