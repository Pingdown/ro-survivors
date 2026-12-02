import { itemTier } from "../_ordem/jogo.js";
import { WY } from "../motor/recursos.js";
import { CX, Wb, tierInfo } from "../dados/fases-e-save.js";
import { AP, ITEMS, VX } from "../dados/itens.js";
import { $X } from "../dados/drops.js";
import { YX } from "../dados/bonus-de-status.js";
import { QUALITIES } from "./qualidades.js";
import { KJ, XJ } from "./afixos.js";

const REFINE_MATERIALS = {
  phracon: 1010,
  emveretarcon: 1011,
  oridecon: 984,
  elunium: 985,
  enrichedOridecon: 7620,
  enrichedElunium: 7619,
};
const hb = {
  [REFINE_MATERIALS.phracon]: 15,
  [REFINE_MATERIALS.emveretarcon]: 40,
  [REFINE_MATERIALS.oridecon]: 350,
  [REFINE_MATERIALS.elunium]: 250,
};
const k_ = [1101, 1601, 1701, 1501, 1201, 1301, 13101];
const Ml = 60;
const x_ = [1, 2, 4, 8, 16, 24];
const S_ = 1.35;
const q5 = (a) => S_ ** Math.max(0, Math.floor(a ?? 1) - 1);
function M_(a) {
  return !a || a.starter ? 0 : (20 + 10 * a.bonuses.length) * (a.rare ? 3 : 1);
}
function $_(a, e, t = "weapon") {
  var n;
  if (!a) return 0;
  const s =
    (a * x_[e.quality ?? 0] +
      15 * (((n = e.affixes) == null ? undefined : n.length) ?? 0) +
      10 * e.cards.length) *
    q5(e.tier);
  return Math.round(s * (1 + E_(e.refine ?? 0))) + C_(t, e.refine ?? 0);
}
function E_(a) {
  let e = 0;
  for (let t = 5; t <= Math.min(a, MAX_REFINE); t++) e += t <= 7 ? 0.08 : 0.2;
  return e;
}
function C_(a, e) {
  let t = 0;
  for (let s = 1; s <= Math.min(e, MAX_REFINE); s++) t += Math.floor(hb[pb(a, s)] / 2);
  return t;
}
const T_ = { normal: 150, mini: 3400, mvp: 9e3 };
function A_(a, e) {
  return Math.round(T_[a ?? "normal"] * q5(e));
}
const _5 = 0.9;
const L_ = (a, e) => Math.min(a, e) >= Math.max(a, e) * _5 - 1e-9;
const MAX_REFINE = 10;
const I5 = [100, 100, 100, 100, 90, 80, 60, 40, 30, 20];
function R5(a) {
  return !a || a.starter || a.slot === "acc" || a.slot === "head_mid" || a.slot === "head_low"
    ? null
    : a.slot === "weapon"
      ? "weapon"
      : "armor";
}
function pb(a, e) {
  return e <= 4
    ? REFINE_MATERIALS.phracon
    : e <= 7
      ? REFINE_MATERIALS.emveretarcon
      : a === "weapon"
        ? REFINE_MATERIALS.oridecon
        : REFINE_MATERIALS.elunium;
}
function ic(a) {
  return I5[a - 1] ?? 0;
}
function j_() {
  return I5.lastIndexOf(100) + 1;
}
const mb = {
  [REFINE_MATERIALS.phracon]: "Refina cualquier pieza de +1 a +4",
  [REFINE_MATERIALS.emveretarcon]: "Refina cualquier pieza de +5 a +7",
  [REFINE_MATERIALS.oridecon]: "Refina armas de +8 a +10",
  [REFINE_MATERIALS.elunium]: "Refina armaduras, escudos, capas, calzado y cascos de +8 a +10",
  [REFINE_MATERIALS.enrichedOridecon]: "El herrero ya no lo usa",
  [REFINE_MATERIALS.enrichedElunium]: "El herrero ya no lo usa",
};
const P_ = [0.04, 0.04, 0.04, 0.04, 0.06, 0.06, 0.06, 0.12, 0.12, 0.12];
const q_ = {
  단검: 0,
  너클: 0.15,
  채찍: 0.15,
  악기: 0.2,
  책: 0.25,
  롯드: 0.3,
  클럽: 0.3,
  검: 0.35,
  창: 0.4,
  도끼: 0.45,
  활: 0.55,
  권총: 0.55,
  라이플: 0.7,
  카타르: 0.75,
  수리검: 0.75,
  샷건: 0.85,
  양손검: 0.9,
  양손창: 0.95,
  양손도끼: 1,
};
const __ = new Set(["롯드", "책"]);
const I_ = 0.4;
const R_ = { armor: 4, shield: 3, head_top: 2, garment: 2, shoes: 2 };
function B_(a) {
  var r, l;
  const e = ITEMS[a.itemId];
  if (!e || e.starter) return { atk: 0, matk: 0, def: 0 };
  const t = tierInfo(Math.min(Wb[Wb.length - 1].tier, itemTier(a) + ($X(a.itemId) ? 1 : 0)));
  if (e.slot !== "weapon") return { atk: 0, matk: 0, def: (R_[e.slot] ?? 0) * t.mult };
  const [s, n] = CX,
    o = q_[e.wtype ?? ""] ?? (AP(e) ? 0.8 : 0.15),
    i =
      (s + (n - s) * o) *
      t.weaponMult *
      (((r = QUALITIES[a.quality ?? 0]) == null ? undefined : r.baseMult) ?? 1);
  return __.has(e.wtype ?? "")
    ? { atk: i * I_, matk: i, def: 0 }
    : { atk: i, matk: (l = e.base) != null && l.matk ? i : 0, def: 0 };
}
function kn(a, e = a.refine ?? 0) {
  const t = B_(a),
    s = ed(e);
  return { atk: Math.round(t.atk * s), matk: Math.round(t.matk * s), def: Math.round(t.def * s * 10) / 10 };
}
function au(a) {
  return R5(a);
}
function ed(a) {
  return 1 + P_.slice(0, Math.max(0, Math.min(MAX_REFINE, a ?? 0))).reduce((e, t) => e + t, 0);
}
function Ri(a) {
  var t;
  const e = ed(a.refine);
  return [
    ...(((t = ITEMS[a.itemId]) == null ? undefined : t.bonuses) ?? []),
    ...YX(a.itemId, itemTier(a)),
    ...KJ(a.affixes),
  ].map((s) => VX(s, e));
}
function itemDisplayName(a) {
  const e = WY(a.itemId, XJ(a.affixes));
  return a.refine ? `+${a.refine} ${e}` : e;
}
function tryRefine(a) {
  const refine = a.refine ?? 0;
  if (!au(ITEMS[a.itemId]) || refine >= MAX_REFINE) return false;
  const t = Math.random() * 100 < ic(refine + 1);
  if (t) {
    a.refine = refine + 1;
  }
  return t;
}
const bw = "ro-survivors.pets.v1";

export {
  $_,
  A_,
  L_,
  MAX_REFINE,
  M_,
  Ml,
  R5,
  REFINE_MATERIALS,
  Ri,
  _5,
  au,
  bw,
  ed,
  hb,
  ic as ic_2,
  itemDisplayName,
  j_,
  k_,
  kn,
  mb,
  pb,
  tryRefine,
};
