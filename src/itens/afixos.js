import { formatDecimal, translate } from "../i18n/traducao.js";
import { BASE_JOBS, SECOND_JOBS, Wd, jobInfo } from "../dados/classes.js";
import { tierInfo } from "../dados/fases-e-save.js";
import {
  AP,
  ITEMS,
  LO_2 as LO,
  Sn_2 as Sn,
  an,
  areaBonus,
  armorBonus,
  critBonus,
  damageBonus,
  fleeBonus,
  hasteBonus,
  jO_2 as jO,
  maxHpBonus,
  moveSpeedBonus,
  nc,
  regenBonus,
  wn,
  xP,
} from "../dados/itens.js";
import { PP } from "../dados/armas.js";
import { $O_2 as $O } from "../dados/cartas.js";
import { QUALITIES, ml_2 as ml } from "./qualidades.js";
import { PRIMARY_STATS, PRIMARY_STAT_STEP } from "../dados/atributos.js";

const SECONDARY_STATS = {
  crit: { bonus: critBonus, base: 0.01 },
  pierce: { bonus: LO, base: 0.01 },
  cd: { bonus: hasteBonus, base: 0.01 },
  area: { bonus: areaBonus, base: 0.01 },
  hp: { bonus: maxHpBonus, base: 5 },
  armor: { bonus: armorBonus, base: 0.4 },
  spd: { bonus: moveSpeedBonus, base: 0.01 },
  flee: { bonus: fleeBonus, base: 0.01 },
  discovery: { bonus: xP, base: 0.03 },
};
const jw = ["crit", "cd", "area"];
function w8(t) {
  const e = ITEMS[t];
  return !!e && (e.slot === "armor" || (e.slot === "weapon" && jO.has(e.wtype ?? "")))
    ? [...jw, "pierce"]
    : jw;
}
const M8 = ["hp", "armor", "spd", "flee", "discovery"];
const C8 = { dmg: damageBonus, cast: an, regen: regenBonus, pickup: nc, exp: Sn, zeny: wn, dodge: fleeBonus };
const ey = [[], [1], [1, 3], [1, 2, 3, 4], [1, 2, 3, 4], [1, 2, 3, 4]];
function OJ(t) {
  return ey[Math.max(0, Math.min(ey.length - 1, t))].length;
}
const z0 = [0.1, 0.2];
const BASIC_ATTACK_STAT = "basic";
const A8 = 0.05;
const E8 = (t) => Number((A8 * tierInfo(t).mult).toFixed(3));
let Xo = null;
const VJ = (t) => (Xo == null ? undefined : Xo.name(t)) ?? t;
function P8(t) {
  Xo = t;
  ay = null;
}
const k8 = (t) => t[Math.floor(Math.random() * t.length)];
const T8 = 4;
function Iw(t, e, a) {
  var n;
  const o = e >= T8,
    set = new Set(t.filter((r) => !!jobInfo(r).base === o));
  if (!o && a)
    for (const r of t) {
      if ((n = z8[r]) != null && n.includes(a)) {
        set.add(jobInfo(r).base);
      }
    }
  return [...set];
}
const z8 = { rogue: ["활"] };
function lk(t, e, a) {
  var d;
  const o = Hw(t, e);
  if (a === undefined) return o;
  const wtype = ((d = ITEMS[t]) == null ? undefined : d.slot) === "weapon" ? ITEMS[t].wtype : undefined,
    n = Iw(o, a, wtype);
  if (n.length || !e) return n;
  const r = Iw(Hw(t), a, wtype),
    base = jobInfo(e).base ?? e,
    l = r.filter((c) => c === base || jobInfo(c).base === base);
  return l.length ? l : r;
}
function Hw(t, e) {
  const a = ITEMS[t],
    o = a ? (a.slot === "shield" ? R8() : (PP(a) ?? a.jobs)) : undefined,
    s = e ? Wd(e) : [];
  if (!o) return s.length ? s : [...BASE_JOBS, ...SECOND_JOBS].map((i) => i.id);
  const n = s.filter((i) => o.includes(i));
  if (n.length) return n;
  const r = o.filter((i) => !jobInfo(i).base);
  return e && !jobInfo(e).base && r.length ? r : o;
}
let R0 = null;
function R8() {
  if (R0) return R0;
  const set = new Set();
  for (const value of Object.values(ITEMS))
    if (value.slot === "weapon" && !AP(value)) for (const a of PP(value) ?? []) set.add(a);
  return (R0 = [...BASE_JOBS, ...SECOND_JOBS].map((e) => e.id).filter((e) => !$O[e] || set.has(e)));
}
function UJ(t) {
  return (Xo == null ? undefined : Xo.damaging(lk(0, t))) ?? [];
}
const Nw = ["archer", "hunter"];
let ay = null;
function ty(t, e, a) {
  const o = (Xo == null ? undefined : Xo.damaging(lk(t, e, a))) ?? [],
    s = ITEMS[t];
  if (Xo && (s == null ? undefined : s.slot) === "shield") {
    const c = ay ?? (ay = new Set(Xo.damaging(Nw))),
      u = o.filter((m) => {
        var h;
        return !c.has(m) && !((h = Gw[m]) != null && h.every((p) => L8.has(p)));
      });
    return u.length || !e ? u : ty(t, undefined, a);
  }
  if (!Xo || (s == null ? undefined : s.slot) !== "weapon") return o;
  const n = Xo,
    r = ay ?? (ay = new Set(n.damaging(Nw))),
    i = AP(s),
    wtype = s.wtype ?? "",
    d = o.filter((c) => {
      const u = n.weapons(c) ?? Gw[c] ?? (r.has(c) ? q8 : undefined);
      return !(i && n.needsShield(c)) && (!u || u.includes(wtype));
    });
  return d.length || !e ? d : ty(t, undefined, a);
}
const Gw = {
  sonic_blow: ["카타르"],
  grimtooth: ["카타르"],
  pierce: ["창", "양손창"],
  brandish_spear: ["창", "양손창"],
  spear_boomerang: ["창", "양손창"],
  axe_boomerang: ["도끼", "양손도끼"],
  axe_tornado: ["도끼", "양손도끼"],
  arrow_vulcan: ["악기", "채찍"],
  dissonance: ["악기", "채찍"],
};
const q8 = ["활"];
const L8 = new Set(["카타르"]);
function D8(t, e, a) {
  const o = ty(t, a, e),
    s = Math.floor(Math.random() * (o.length + 1));
  return s >= o.length
    ? null
    : {
        stat: "skill",
        value: Math.round((z0[0] + (z0[1] - z0[0]) * Math.random()) * 100) / 100,
        skill: o[s],
      };
}
function rollAffixes(t, e = 1, a = 0, o) {
  const s = Math.max(0, Math.min(QUALITIES.length - 1, t)),
    mult = tierInfo(e).mult,
    r = [],
    keys = Object.keys(PRIMARY_STATS);
  for (const l of ey[s])
    if (l === 1 || l === 2) {
      const d = keys.splice(Math.floor(Math.random() * keys.length), 1)[0];
      r.push({ stat: d, value: PRIMARY_STAT_STEP * mult });
    } else {
      const d = k8(l === 3 ? w8(a) : M8);
      r.push({ stat: d, value: Number((SECONDARY_STATS[d].base * mult).toFixed(3)) });
    }
  if (s >= ml) {
    const l = D8(a, e, o);
    r.push(l ?? { stat: BASIC_ATTACK_STAT, value: E8(e) });
  }
  return r;
}
function F8(t, e) {
  const a = (Xo == null ? undefined : Xo.name(t.skill ?? "")) ?? t.skill ?? "";
  return translate("+{p}% de daño de {skill}", { p: formatDecimal(t.value * e * 100, 1), skill: a });
}
function affixInfo(t) {
  if (t.stat === "skill") return t.skill ? { apply: () => {}, text: (s) => F8(t, s) } : null;
  if (t.stat === BASIC_ATTACK_STAT)
    return {
      apply: () => {},
      text: (s) =>
        translate("+{p}% de daño de los ataques básicos", { p: formatDecimal(t.value * s * 100, 1) }),
    };
  const e = PRIMARY_STATS[t.stat];
  if (e) return e.bonus(t.value);
  const a = SECONDARY_STATS[t.stat];
  if (a) return a.bonus(t.value);
  const o = C8[t.stat];
  return o ? o(t.value) : null;
}
function KJ(t) {
  return (t ?? []).map(affixInfo).filter((e) => !!e);
}
function $J(t, e = 1) {
  const a = [];
  for (const o of t ?? []) {
    if (o.stat === "skill" && o.skill) {
      a.push({ skill: o.skill, dmg: o.value * e });
    } else {
      if (o.stat === BASIC_ATTACK_STAT) {
        a.push({ skill: BASIC_ATTACK_STAT, dmg: o.value * e });
      }
    }
  }
  return a;
}
function YJ(t) {
  return (t ?? []).every(
    (e) =>
      e.stat === "skill" ||
      e.stat === BASIC_ATTACK_STAT ||
      e.stat in PRIMARY_STATS ||
      e.stat in SECONDARY_STATS,
  );
}
function XJ(t) {
  let e = null;
  for (const a of t ?? []) {
    if (a.stat in PRIMARY_STATS && (!e || a.value > e.value)) {
      e = a;
    }
  }
  return e ? PRIMARY_STATS[e.stat].suffix : "";
}

export { $J, BASIC_ATTACK_STAT, KJ, OJ, P8 as P8_2, SECONDARY_STATS, UJ, VJ, XJ, YJ, affixInfo, rollAffixes };
