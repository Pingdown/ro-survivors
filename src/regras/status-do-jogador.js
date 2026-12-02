import { Wn_2 as Wn, formatDecimal } from "../i18n/traducao.js";
import { detPow } from "../motor/sprite-de-personagem.js";
import { BP, P0, aU_2 as aU, jP, li, oU, tU_2 as tU } from "../entidades/atores.js";

const IP = 0.001;
const sU = IP / 2;
function sf(t) {
  return 1 / (1 + Math.max(0, t));
}
function bJ(t) {
  return {
    damageMult: 1,
    haste: 0,
    speedMult: 1,
    areaMult: 1,
    areaBase: 0,
    reachBase: 0,
    speedBase: 0,
    areaRun: 0,
    reachMult: 1,
    projSpeedMult: 1,
    extraProjectiles: 0,
    armor: t.armor,
    def: 0,
    damageReduction: 0,
    maxHp: t.hp,
    regen: 0,
    regenStill: 0,
    regenMoving: 0,
    regen5: 0,
    regenPct5: 0,
    lifesteal: 0,
    discovery: 0,
    levelUpHeal: 0.3,
    pickupRadius: 130,
    critChance: 0.03,
    pierceChance: 0,
    critMult: 1.6,
    doubleChance: 0,
    flee: 0,
    expMult: 1,
    potionMult: 1,
    potionDropMult: 1,
    bossUndeadMult: 1,
    bossEliteMult: 1,
    lowHpDamage: 0,
    lowHpBleed: 0,
    poisonDmg: 0,
    dotDmg: 0,
    poisonStack: 0,
    poisonTime: 0,
    poisonSlow: 0,
    poisonVuln: 0,
    poisonSpread: 0,
    poisonFast: 0,
    sonicBlow: 0,
    hideFan: 0,
    stepDmg: 0,
    critStun: 0,
    stepChain: 0,
    stepPickup: 0,
    maxHpPct: 0,
    endureReduction: 0,
    endureReflect: 0,
    berserk: 0,
    bleedLifesteal: 0,
    petrifyChance: 0,
    infuse: 0,
    boltConduit: 0,
    allColdBolt: 0,
    zenySelf: 0,
    cartSolo: 0,
    firestorm: 0,
    burnCrit: 0,
    strafeOnCrit: 0,
    fireMirror: 0,
    stormVortex: 0,
    clearcast: 0,
    petrifyVuln: 0,
    extraGemChance: 0,
    zenyMult: 1,
    stunChance: 0,
    revives: 0,
    chestDiscount: 0,
    freeChest: 0,
    str: 1,
    agi: 1,
    vit: 1,
    int: 1,
    dex: 1,
    luk: 1,
    castHaste: 0,
    atk: 0,
    matk: 0,
    atkRanged: 0,
    powerMelee: 1,
    powerRanged: 1,
    powerMagic: 1,
    intPoints: 1,
    poisonIntX: 1,
    powerHybrid: 1,
    jumpMelee: 1,
    jumpRanged: 1,
    jumpMagic: 1,
    jumpHybrid: 1,
    skillMelee: 1,
    skillRanged: 1,
    skillMagic: 1,
    skillHybrid: 1,
    basicExpBonus: 0,
    hybridDmg: 0,
    elemConverge: 0,
    arcaneSurge: 0,
    stillDmg: 0,
    areaSkillDmg: 0,
    siegeRain: 0,
    ext: {},
  };
}
const STAT_DEFS = [
  {
    id: "str",
    name: "STR",
    desc: "Fuerza: +3 ATK por punto en jobs cuerpo a cuerpo, +1 ATK en jobs a distancia.",
  },
  {
    id: "agi",
    name: "AGI",
    desc: "Agilidad: +0,67 de Celeridad por punto (con 99, un 40% menos de enfriamiento en todas las skills), y +0,2% de Flee por punto (cuenta también la AGI del equipo).",
  },
  {
    id: "vit",
    name: "VIT",
    desc: "Vitalidad: +2% de HP máximo, +0,1 HP/s de regeneración y +2% de curación de pociones por punto.",
  },
  {
    id: "int",
    name: "INT",
    desc: "Inteligencia: +3 MATK por punto (daño y curación de los jobs mágicos). Cada punto repartido da +2 % al veneno de las skills físicas.",
  },
  {
    id: "dex",
    name: "DEX",
    desc: "Destreza: casteos más cortos (instantáneos a 100 DEX a un objetivo, 150 DEX zonales). +0,1% de doble casteo por punto; en jobs a distancia, además +3 ATK por punto.",
  },
  {
    id: "luk",
    name: "LUK",
    desc: "Suerte: +0,3% de crítico, +0,1% de Flee y +0,05% de doble casteo por punto.",
  },
];
for (const statDef of STAT_DEFS) Wn(statDef, ["desc"]);
const nU = 1;
const rU = 99;
const iU = 48;
function yJ() {
  return { str: 1, agi: 1, vit: 1, int: 1, dex: 1, luk: 1 };
}
function NP(t) {
  return Math.floor((t - 1) / 10) + 2;
}
function lU(t) {
  let e = 0;
  for (let a = nU; a < t; a++) e += NP(a);
  return e;
}
function dU(t) {
  let e = iU;
  for (let a = 1; a < t; a++) e += Math.floor(a / 5) + 3;
  return e;
}
function cU(t, e) {
  return dU(t) - STAT_DEFS.reduce((a, { id }) => a + lU(e[id]), 0);
}
function _J(t, e, a) {
  return e[a] < rU && cU(t, e) >= NP(e[a]);
}
const uU = 15.46;
const mU = { 1: 0.045, 2: 0.045, 3: 1 };
const hU = { 1: 2, 2: 2, 3: 2 };
const pU = 1.25;
const fU = { knight: 0.8, crusader: 0.8 };
const gU = ["sword_dance"];
function statCurve(t, e = 1, a = 1) {
  const o = Math.max(0, t) / uU,
    s = 1 + detPow(o, hU[e]) * mU[e] * a;
  return e > 1 ? Math.max(s, pU * statCurve(t, e - 1, a)) : s;
}
const vU = 80;
function xJ(t) {
  return t > 0 ? t / (t + vU) : 0;
}
const bU = 0.02;
const SJ = 0.03;
const wJ = 0.005;
const yU = { 1: 0, 2: 0, 3: 0 };
const _U = 0.02;
const xU = 0.1;
const SU = 0.02;
function MJ(t, e = 1, a = "") {
  const o = P0(t.str),
    s = P0(t.dex);
  t.atkRanged = t.atk + o + 3 * s;
  t.atk += 3 * o;
  t.matk += 3 * P0(t.int);
  t.doubleChance += IP * t.dex;
  t.powerMelee *= statCurve(t.atk, e);
  t.powerRanged *= statCurve(t.atkRanged, e);
  t.powerMagic *= statCurve(t.matk, e);
  t.powerHybrid *= statCurve(t.atkRanged + t.matk, e);
  t.poisonIntX = 1 + bU * Math.max(0, t.intPoints - 1);
  const n = (i) => statCurve(i, e) / statCurve(i, 1);
  t.jumpMelee = n(t.atk);
  t.jumpRanged = n(t.atkRanged);
  t.jumpMagic = n(t.matk);
  t.jumpHybrid = n(t.atkRanged + t.matk);
  const r = fU[a] ?? 1;
  if (r !== 1) {
    const i = (l) => statCurve(l, e, r) / statCurve(l, e);
    t.skillMelee = i(t.atk);
    t.skillRanged = i(t.atkRanged);
    t.skillMagic = i(t.matk);
    t.skillHybrid = i(t.atkRanged + t.matk);
  }
  t.basicExpBonus += yU[e];
  t.haste += aU * t.agi;
  t.flee += jP * t.agi;
  t.maxHp *= 1 + _U * t.vit + t.maxHpPct;
  t.regen += xU * t.vit;
  t.potionMult += SU * t.vit;
  t.critChance += tU * t.luk;
  t.flee += oU * t.luk;
  t.doubleChance += sU * t.luk;
  if (t.berserk > 0) {
    t.maxHp *= 0.4;
  }
}
const GP = { single: 2, area: 5 };
const OP = { single: 100, area: 150 };
function VP(t, e, a) {
  return t <= 0 ? 0 : t * Math.max(0, 1 - a.dex / OP[e]) * sf(a.castHaste);
}
function UP(t, e, a) {
  return t * Math.max(0, 1 - a.dex / OP[e]);
}
const wU = 2;
const xw = (t) => (t > 0 ? t / (1 + t / wU) : t);
function CJ(t) {
  t.areaBase = t.areaMult - 1;
  t.reachBase = t.reachMult - 1;
  t.speedBase = t.speedMult - 1;
}
function AJ(t) {
  t.areaRun = t.areaMult - 1 - t.areaBase;
  t.areaMult = 1 + t.areaBase + li(t.areaRun, BP);
  t.reachMult = 1 + t.reachBase + xw(t.reachMult - 1 - t.reachBase);
  t.speedMult = 1 + t.speedBase + xw(t.speedMult - 1 - t.speedBase);
}
function MU(t, e, a) {
  return (1 + t.areaBase + e + li(t.areaRun + a, BP)) / t.areaMult - 1;
}
const EJ = [
  ["HP", (t) => t.maxHp, "int"],
  ["ATK cuerpo a cuerpo", (t) => t.atk, "int"],
  ["ATK a distancia", (t) => t.atkRanged, "int"],
  ["MATK", (t) => t.matk, "int"],
  ["Daño", (t) => t.damageMult - 1, "pct"],
  ["Celeridad", (t) => t.haste * 100, "dec"],
  ["Velocidad", (t) => t.speedMult - 1, "pct"],
  ["DEF", (t) => t.def, "dec"],
  ["Armadura", (t) => t.armor, "dec"],
  ["Daño recibido", (t) => t.damageReduction, "red"],
  ["Crítico", (t) => t.critChance, "pct"],
  ["Perforación", (t) => t.pierceChance, "pct"],
  ["Daño crítico", (t) => t.critMult, "pct"],
  ["Flee", (t) => t.flee, "pct"],
  ["Doble casteo", (t) => t.doubleChance, "pct"],
  ["Área", (t) => t.areaMult - 1, "pct"],
  ["Alcance cuerpo a cuerpo", (t) => t.reachMult - 1, "pct"],
  ["Rapidez de casteo", (t) => t.castHaste * 100, "dec"],
  ["Regeneración", (t) => t.regen, "dec"],
  ["Robo de vida", (t) => t.lifesteal, "pct"],
  ["EXP", (t) => t.expMult - 1, "pct"],
  ["Zeny", (t) => t.zenyMult - 1, "pct"],
  ["Descubrimiento", (t) => t.discovery, "pct"],
  ["STR", (t) => t.str, "int"],
  ["AGI", (t) => t.agi, "int"],
  ["VIT", (t) => t.vit, "int"],
  ["INT", (t) => t.int, "int"],
  ["DEX", (t) => t.dex, "int"],
  ["LUK", (t) => t.luk, "int"],
];
function PJ(t, e) {
  if (e === "int") return String(Math.round(t));
  if (e === "dec") return formatDecimal(t, 1);
  const a = `${formatDecimal(t * 100, 1)}%`;
  return e === "red" ? `-${a}` : a;
}
function kJ(t, e, a, o) {
  let s = (t ^ 2654435769) >>> 0;
  const n = `${e}:${a}:${o}`;
  for (let r = 0; r < n.length; r++) {
    s = Math.imul(s ^ n.charCodeAt(r), 1540483477);
    s ^= s >>> 15;
  }
  s ^= s >>> 16;
  s = Math.imul(s, 2246822507);
  s ^= s >>> 13;
  s = Math.imul(s, 3266489909);
  s ^= s >>> 16;
  return (s >>> 0) / 4294967296;
}
function TJ(t, e) {
  let a = 0;
  for (const [, s] of e) a += s;
  let o = t * a;
  for (const [s, n] of e) if (((o -= n), o < 0)) return s;
  return e.length ? e[e.length - 1][0] : null;
}

export {
  AJ,
  CJ,
  EJ,
  GP,
  MJ,
  MU as MU_2,
  NP,
  OP,
  PJ,
  SJ,
  STAT_DEFS,
  TJ,
  UP,
  VP,
  _J,
  bJ,
  cU as cU_2,
  dU as dU_2,
  gU,
  hU as hU_2,
  iU as iU_2,
  kJ,
  lU as lU_2,
  mU as mU_2,
  nU,
  pU as pU_2,
  rU as rU_2,
  sf,
  statCurve,
  vU,
  wJ,
  xJ,
  yJ,
};
