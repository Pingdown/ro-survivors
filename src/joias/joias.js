import { translate } from "../i18n/traducao.js";
import { fX, gu } from "../efeitos/escudos-e-faiscas.js";
import {
  AP,
  ITEMS,
  MP,
  areaBonus,
  critBonus,
  critDamageBonus,
  damageReductionBonus,
  g1_2 as g1,
  hasteBonus,
  im,
  lc,
  maxHpBonus,
  regenBonus,
  rm,
  v1,
} from "../dados/itens.js";
import { VJ } from "../itens/afixos.js";

const h_ = {
  g: null,
  r: ["weapon", "shield"],
  y: ["acc"],
  o: ["head_top", "head_mid", "head_low"],
  b: ["armor", "garment", "shoes"],
};
const fw = {
  g: ["str", "agi", "vit", "int", "dex", "luk"],
  o: ["crit", "cd", "area", "critDmg"],
  b: ["hp", "regen", "dr"],
};
const hy = {
  str: [1, 2, 3, 4, 5],
  agi: [1, 2, 3, 4, 5],
  vit: [1, 2, 3, 4, 5],
  int: [1, 2, 3, 4, 5],
  dex: [1, 2, 3, 4, 5],
  luk: [1, 2, 3, 4, 5],
  crit: [0.01, 0.015, 0.02, 0.025, 0.03],
  cd: [0.02, 0.025, 0.03, 0.04, 0.06],
  area: [0.03, 0.04, 0.05, 0.06, 0.09],
  critDmg: [0.05, 0.06, 0.075, 0.1, 0.15],
  hp: [15, 19, 23, 30, 45],
  regen: [0.5, 0.6, 0.75, 1, 1.5],
  dr: [0.005, 0.0075, 0.01, 0.0125, 0.015],
  dmg: [0.04, 0.05, 0.06, 0.08, 0.12],
  "u:haste": [0.04, 0.05, 0.06, 0.08, 0.12],
  "u:area": [0.05, 0.06, 0.08, 0.1, 0.15],
  "u:reach": [0.05, 0.06, 0.08, 0.1, 0.15],
  "u:pierce": [0.01, 0.02, 0.03, 0.04, 0.05],
};
const Ti = "basic";
const p_ = (a) => `${Ti}-${a}`;
const jewelSpec = (a, ...e) => ({ dmg: a, utils: ["haste", ...e] });
const ex = (a, ...e) => ({ ...jewelSpec(a, ...e), legacy: ["pierce"] });
const Gr = {
  swordsman: {
    basic: jewelSpec(true, "reach"),
    bash: jewelSpec(true, "reach"),
    magnum: jewelSpec(true, "area"),
    sword_dance: jewelSpec(true, "area"),
    provoke: jewelSpec(false, "area"),
    demoralizing_shout: jewelSpec(true, "area"),
    shield_bash: ex(true),
    endure: jewelSpec(false),
    hp_recovery: jewelSpec(false),
  },
  mage: {
    basic: jewelSpec(true, "pierce"),
    napalm: jewelSpec(true, "area"),
    fire_wall: jewelSpec(true, "area"),
    thunderstorm: jewelSpec(true, "area"),
    firebolt: jewelSpec(true),
    coldbolt: jewelSpec(true),
    lightning: jewelSpec(true),
    soul_strike: jewelSpec(true),
    frost_diver: jewelSpec(false),
    sight: jewelSpec(true),
  },
  archer: {
    basic: jewelSpec(true, "pierce"),
    double_strafe: jewelSpec(true, "pierce"),
    arrow_repel: ex(true),
    retreat: jewelSpec(true, "pierce"),
    arrow_shower: jewelSpec(true, "area"),
    arrow_rain: jewelSpec(true, "area"),
    fire_arrow: jewelSpec(true, "area"),
    arcane_shot: jewelSpec(true),
    concentration: jewelSpec(false),
  },
  acolyte: {
    basic: jewelSpec(true, "reach", "pierce"),
    holy_smite: jewelSpec(true, "reach"),
    heal: jewelSpec(true, "area"),
    decrease_agi: jewelSpec(false, "area"),
    signum_crucis: jewelSpec(true, "area"),
    aqua_benedicta: jewelSpec(true, "area"),
    holy_light: jewelSpec(true),
    ruwach: jewelSpec(true),
    blessing: jewelSpec(false),
  },
  thief: {
    basic: jewelSpec(true, "reach"),
    envenom: jewelSpec(true, "reach"),
    sand_attack: jewelSpec(true, "area", "reach"),
    poison_bomb: jewelSpec(true, "area", "reach"),
    fan_of_knives: jewelSpec(true, "area"),
    caltrops: jewelSpec(true, "area"),
    throw_stone: jewelSpec(true, "pierce"),
    shadowstep: jewelSpec(false),
    hiding: jewelSpec(false),
  },
  merchant: {
    basic: jewelSpec(true, "reach"),
    mammonite: jewelSpec(true, "reach"),
    cart_revolution: jewelSpec(true, "area", "reach"),
    cart_rush: jewelSpec(true, "area", "reach"),
    zeny_rain: jewelSpec(true, "area"),
    vending: jewelSpec(true, "area"),
    crazy_uproar: jewelSpec(false),
    enlarge_weight: jewelSpec(false),
  },
};
const JEWEL_BREAK_DUST = [20, 40, 70, 100, 160];
const JEWEL_CRAFT_DUST = 100;
const JEWEL_CRAFT_KAFRA = 1e3;
const JEWEL_QUALITY_ODDS = [35, 30, 20, 11.5, 3.5];
const m_ = 1;
const Kl = 0.33;
const L5 = 3;
function Vu(a) {
  if (a.startsWith(Ti + "-")) {
    const e = a.slice(Ti.length + 1);
    return Gr[e] ? { job: e, skill: Ti } : null;
  }
  for (const key in Gr) if (a !== Ti && Gr[key][a]) return { job: key, skill: a };
  return null;
}
function gw(a) {
  return a.color === "r" && a.what.startsWith(Ti + "-");
}
function parseJewelKey(a) {
  var n;
  if (typeof a != "string" || a.length > 48) return null;
  const parts = a.split("."),
    t = parts[0],
    s = Number(parts[parts.length - 1]);
  if (!Number.isInteger(s) || s < 0 || s > 4) return null;
  if (t === "g" || t === "o" || t === "b")
    return parts.length !== 3 || !fw[t].includes(parts[1]) ? null : { color: t, what: parts[1], quality: s };
  if (t === "r") {
    const o = parts.length === 3 ? Vu(parts[1]) : null;
    return o && Gr[o.job][o.skill].dmg ? { color: t, what: parts[1], quality: s } : null;
  }
  if (t === "y") {
    const o = parts.length === 4 ? Vu(parts[1]) : null,
      i = parts[2],
      r = o && Gr[o.job][o.skill];
    return r && (r.utils.includes(i) || ((n = r.legacy) != null && n.includes(i)))
      ? { color: t, what: parts[1], util: i, quality: s }
      : null;
  }
  return null;
}
function f_(a) {
  return a.util ? `${a.color}.${a.what}.${a.util}.${a.quality}` : `${a.color}.${a.what}.${a.quality}`;
}
const Vl = 2;
function pg(a, e = 1) {
  const dmg = a.color === "r" ? hy.dmg : a.color === "y" ? hy[`u:${a.util}`] : hy[a.what];
  return ((dmg == null ? undefined : dmg[a.quality]) ?? 0) * e;
}
function tx(a, e) {
  const t = h_[a];
  return !t || t.includes(e);
}
const g_ = 5;
function jewelSlotCount(a, e) {
  return (a ?? 1) < L5 ? 0 : (e ?? 0) >= g_ ? 2 : 1;
}
const bc = {
  str: lc,
  agi: rm,
  vit: g1,
  int: im,
  dex: v1,
  luk: MP,
  crit: critBonus,
  cd: hasteBonus,
  area: areaBonus,
  critDmg: critDamageBonus,
  hp: maxHpBonus,
  regen: regenBonus,
  dr: damageReductionBonus,
};
const y_ = {
  str: "STR",
  agi: "AGI",
  vit: "VIT",
  int: "INT",
  dex: "DEX",
  luk: "LUK",
  crit: "Crítico",
  cd: "Celeridad",
  area: "Área",
  critDmg: "Daño crítico",
  hp: "HP máximo",
  regen: "Regeneración",
  dr: "Reducción de daño",
};
const yw = { haste: "cd", area: "area", pierce: "pierce", reach: "reach" };
const _s = {
  g: { name: "Esmeralda", icon: "jewel_g", css: "#3ddc5a" },
  r: { name: "Rubí", icon: "jewel_r", css: "#e8434a" },
  y: { name: "Citrino", icon: "jewel_y", css: "#e0b21a" },
  o: { name: "Topacio", icon: "jewel_o", css: "#ff9a2e" },
  b: { name: "Aguamarina", icon: "jewel_b", css: "#3aa8e8" },
};
const py = { g: "Verde", r: "Roja", y: "Amarilla", o: "Naranja", b: "Azul" };
const b_ = {
  g: "Stat principal · cualquier pieza",
  r: "Daño de una skill · arma y escudo",
  y: "Utilidad de una skill · accesorio",
  o: "Stats de daño · casco",
  b: "Stats de defensa · armadura, capa y zapatos",
};
const j5 = (a) => translate(y_[a] ?? a);
const P5 = (a) => translate(fX[yw[a]]);
function Wm(a) {
  return a.startsWith(Ti + "-") ? translate("Ataque básico") : VJ(a);
}
function Yn(a) {
  const e = a.color === "r" || a.color === "y" ? Wm(a.what) : j5(a.what),
    t = translate("{stone} de {what}", { stone: translate(_s[a.color].name), what: e });
  return a.util ? `${t} (${P5(a.util)})` : t;
}
function Eh(a) {
  return AP(ITEMS[a]) ? Vl : 1;
}
function yi(a, e = 1) {
  var s;
  const t = pg(a, e);
  return a.color === "r"
    ? translate("{mod} en {skill}.", { mod: gu("dmg", t), skill: Wm(a.what) })
    : a.color === "y"
      ? translate("{mod} en {skill}.", { mod: gu(yw[a.util], t), skill: Wm(a.what) })
      : (((s = bc[a.what]) == null ? undefined : s.call(bc, t).text(1)) ?? "");
}
function v_(a) {
  var e;
  return (a.color === "r" || a.color === "y") && !gw(a)
    ? (((e = Vu(a.what)) == null ? undefined : e.job) ?? null)
    : null;
}
function w_(a, e, t, s, n, o, i, r) {
  if (a)
    for (const l of a) {
      const c = l ? parseJewelKey(l) : null;
      if (!c) continue;
      const u = pg(c, e);
      if (c.color !== "r" && c.color !== "y") {
        const y = bc[c.what];
        if (y) {
          i.push(y(u));
        }
        continue;
      }
      const h = Vu(c.what);
      if (!h || (!t.includes(h.job) && !gw(c))) continue;
      const m = h.skill === Ti ? o : h.skill,
        f = s[m] ?? (s[m] = n()),
        g = c.color === "r" ? "dmg" : yw[c.util];
      f[g] += u;
      (r[m] ?? (r[m] = [])).push({ name: Yn(c), text: yi(c, e) });
    }
}

export {
  Eh,
  Gr,
  JEWEL_BREAK_DUST,
  JEWEL_CRAFT_DUST,
  JEWEL_CRAFT_KAFRA,
  JEWEL_QUALITY_ODDS,
  Kl,
  L5,
  P5,
  Vl,
  Vu,
  Wm,
  Yn,
  _s,
  b_,
  bc,
  f_,
  fw,
  gw,
  j5,
  jewelSlotCount,
  m_,
  p_,
  parseJewelKey,
  pg,
  py,
  tx,
  v_,
  w_,
  yi,
};
