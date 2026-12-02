import { Eh, Yn, _s, bc, jewelSlotCount, parseJewelKey, pg, yi } from "../joias/joias.js";
import { Ri, ed, itemDisplayName, kn } from "./refino.js";
import { itemTier } from "../fases/fases.js";
import { A6 } from "../seguranca/anti-bot.js";
import { _h } from "../rede/servidor.js";
import { Is } from "../partida/partida.js";
import { YY, assets, fullItemName, itemIconUrl } from "../motor/recursos.js";
import { formatDecimal, translate } from "../i18n/traducao.js";
import { jobInfo } from "../dados/classes.js";
import { AP, EQUIP_SLOTS, ITEMS, OX } from "../dados/itens.js";
import { CARDS } from "../dados/cartas.js";
import { QUALITIES, qualityColor } from "./qualidades.js";

A6(Is.prototype.springTrap);
let $M = null;
let EM = new Set();
const CA = () =>
  `<span class="untradable-tag" title="${translate("No se puede dar en un intercambio")}">${translate("No comerciable")}</span>`;
function I7(a) {
  var e;
  return Math.max(0, Math.min(a, ((e = _h()) == null ? undefined : e.kafra) ?? 0));
}
const CM = () =>
  translate(
    "Los Puntos Kafra comerciables son los que ganas desde que llegó el comercio equitativo: se pueden dar en un comercio. Los de antes no, y se gastan primero en la tienda, el herrero y la torre.",
  );
function Xc(a, e, t = false) {
  const s = I7(a),
    n = (o) => (t ? `<b>${e(o)}</b>` : e(o));
  return s
    ? s >= a
      ? `<span title="${CM()}">${n(a)} ${translate("Puntos Kafra")} <span class="kafra-trade">${translate("(todos comerciables)")}</span></span>`
      : `<span title="${CM()}">${n(a - s)} ${translate("Puntos Kafra")} + <span class="kafra-trade">${translate("{n} comerciables", { n: n(s) })}</span></span>`
    : `${n(a)} ${translate("Puntos Kafra")}`;
}
function TA(a) {
  var t;
  if (((t = ITEMS[a.itemId]) != null && t.starter) || a.owner) return true;
  const e = _h();
  return e != null && e.bound ? (e !== $M && (($M = e), (EM = new Set(e.bound))), EM.has(a.uid)) : false;
}
function wv(a) {
  return TA(a) ? CA() : "";
}
function TM(a) {
  return TA(a) ? `<span class="nt-mark" title="${translate("No comerciable")}"></span>` : "";
}
function AM(a, e) {
  const t = _h();
  if (!t || e <= 0) return "";
  const s = Math.min(e, t.cards[a] ?? 0);
  return s >= e
    ? ""
    : s
      ? `<span class="untradable-tag" title="${translate("No se puede dar en un intercambio")}">${translate("{n} comerciables", { n: s })}</span>`
      : CA();
}
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const R7 = (a) =>
  a.length
    ? `<ul class="bon-list">${OX(a)
        .map((e) => `<li>${e}</li>`)
        .join("")}</ul>`
    : "";
function Am(a) {
  var t;
  const e = OX(Ri(a)).map((s) => `<li>${s}</li>`);
  for (const card of a.cards) {
    const n = card ? CARDS[card] : undefined;
    if (!n) continue;
    const o = escapeHtml(fullItemName(card));
    e.push(
      `<li class="bon-card" title="${o}"><img src="${YY(card)}" alt="">${OX(n.bonuses).join(" · ")}</li>`,
    );
  }
  for (let s = 0; s < jewelSlotCount(a.tier, a.quality); s++) {
    const n = (t = a.jewels) != null && t[s] ? parseJewelKey(a.jewels[s]) : null;
    e.push(
      n
        ? `<li class="bon-card bon-jewel" title="${escapeHtml(Yn(n))}"><img src="${assets.icons.get(_s[n.color].icon) ?? ""}" alt="">${escapeHtml(yi(n, Eh(a.itemId)))}</li>`
        : `<li class="bon-card bon-jewel empty">${translate("Hueco de gema vacío")}</li>`,
    );
  }
  return e.length ? `<ul class="bon-list">${e.join("")}</ul>` : "";
}
function LM(a) {
  var n;
  const map = new Map();
  if (!a) return map;
  const t = kn(a);
  if (t.atk) {
    map.set("atk", { v: t.atk, text: (o) => `+${o} ATK` });
  }
  if (t.matk) {
    map.set("matk", { v: t.matk, text: (o) => `+${o} MATK` });
  }
  if (t.def) {
    map.set("def", { v: t.def, text: (o) => `DEF ${formatDecimal(o, 1)}` });
  }
  const s = (o) => {
    const group = o.group,
      r = group ? group.id : "t:" + o.text(1),
      l = map.get(r);
    if (l) {
      l.v = group ? group.add(l.v, group.value) : l.v + 1;
    } else {
      map.set(r, group ? { v: group.value, text: group.text } : { v: 1, text: () => o.text(1), count: true });
    }
  };
  for (const o of Ri(a)) s(o);
  for (const card of a.cards)
    if (card) for (const i of ((n = CARDS[card]) == null ? undefined : n.bonuses) ?? []) s(i);
  for (const o of a.jewels ?? []) {
    const i = o ? parseJewelKey(o) : null,
      r = i && i.color !== "r" && i.color !== "y" ? bc[i.what] : undefined;
    if (i && r) {
      s(r(pg(i, Eh(a.itemId))));
    }
  }
  return map;
}
function B7(a, e) {
  var r;
  const t = LM(a),
    s = LM(e),
    n = [],
    o = [],
    i = (l, c) => {
      if (Math.abs(c) < 1e-6) return;
      const u = c > 0 ? n : o;
      if (l.count) for (let h = Math.abs(c); h > 0; h--) u.push(l.text(1));
      else u.push(l.text(Math.abs(c)));
    };
  for (const [l, c] of s) i(c, c.v - (((r = t.get(l)) == null ? undefined : r.v) ?? 0));
  for (const [l, c] of t) {
    if (!s.has(l)) {
      i(c, -c.v);
    }
  }
  return { gain: n, lose: o };
}
const D7 = {
  weapon: "Arma",
  armor: "Armadura",
  shield: "Escudo",
  garment: "Capa",
  shoes: "Calzado",
  headgear: "Casco",
  accessory: "Accesorio",
};
const AA = '<span class="safe-tag" aria-hidden="true">🔒</span>';
const kv = (a) =>
  AP(a)
    ? `<span class="two-hand-tag" title="${translate("No se puede llevar escudo con esta arma")}">${translate("Dos manos")}</span>`
    : "";
function gl(a, e = "") {
  const t = ITEMS[a.itemId];
  if (!t) return "";
  const s = kn(a),
    n = [
      s.atk ? `+${s.atk} ATK` : "",
      s.matk ? `+${s.matk} MATK` : "",
      s.def ? `DEF ${formatDecimal(s.def, 1)}` : "",
    ].filter(Boolean),
    o = [
      a.refine ? translate("Refinado +{n}: ×{m}", { n: a.refine, m: formatDecimal(ed(a.refine), 2) }) : "",
    ].filter(Boolean),
    name = EQUIP_SLOTS.find((equipSlot) => equipSlot.gear === t.slot).name,
    r = a.cards.filter((card) => !!card);
  return `<div class="tip-item"><img class="tip-icon" src="${itemIconUrl(a.itemId)}" alt=""><div>
    <b style="color:${a.quality ? qualityColor(a.quality) : "inherit"}">${escapeHtml(itemDisplayName(a))}</b>
    <div class="muted">${a.quality ? `${QUALITIES[a.quality].name} · ` : ""}${t.starter ? "" : `Tier ${itemTier(a)} · `}${name}${t.rare ? ` · ★ ${translate("raro")}` : ""}${t.starter ? ` · ${translate("equipo inicial")}` : ""}${t.season ? ` · ${translate("Festival")}` : ""}</div>${kv(t)}${wv(a)}${a.safe ? `<span class="safe-chip">${translate("Protegido")}</span>` : ""}
  </div></div>
  ${t.jobs ? `<div class="muted">${t.jobs.map((job) => jobInfo(job).name).join(", ")}</div>` : ""}
  ${n.length ? `<div class="base-stats">${n.join(" · ")}</div>` : ""}${o.length ? `<div class="muted">${o.join(" · ")}</div>` : ""}
  ${Am(a)}${a.unid ? `<div class="muted">${translate("Sin identificar: sus propiedades se revelan al cobrar la partida")}</div>` : ""}
  ${a.cards.length ? `<div class="muted">${translate("Cartas")}: ${r.length ? r.map((l) => escapeHtml(fullItemName(l))).join(", ") : translate("{n} huecos para cartas libres", { n: a.cards.length })}</div>` : ""}
  ${e}`;
}
function rd(a, e = "") {
  const t = CARDS[a];
  return t
    ? `<div class="tip-item"><img class="tip-card" src="${YY(a)}" alt=""><div>
    <b>${escapeHtml(fullItemName(a))}</b>
    <div class="muted">${translate("Se encaja en")}: ${translate(D7[t.compound] ?? t.compound)}</div>
    ${R7(t.bonuses)}
  </div></div>${e}`
    : "";
}

export { AA, AM, Am, B7, TM, Xc, gl, kv, rd, wv };
