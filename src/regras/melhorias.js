import { PX_PER_METER } from "../motor/camera.js";
import { Wn_2 as Wn, translateText } from "../i18n/traducao.js";
import { fP, statText } from "../efeitos/escudos-e-faiscas.js";
import { Yb } from "../entidades/atores.js";
import { POTIONS, pctLabel, pi } from "../dados/pocoes.js";

const $8 = 0.25;
const bs = (t, e) => (a, o) => Math.round(((e - t) / 10) * a + (2 * t - e) * o);
const Y8 = (t, e) => (a, o) => Math.round((((e - t) / 10) * a + (2 * t - e) * o) * 10) / 10;
const QJ = 4;
const UPGRADES = {
  dmg: { curve: "damageMult", apply: (t, e) => (t.damageMult += e / 100), text: (t) => `+${t}% de daño` },
  critDmg: {
    curve: "critMult",
    apply: (t, e) => (t.critMult += e / 100),
    text: (t) => `+${t}% de daño crítico`,
  },
  dot: {
    apply: (t, e) => (t.dotDmg += e / 100),
    text: (t) => `+${t}% de daño de venenos, quemaduras y sangrados`,
  },
  flee: { apply: (t, e) => (t.flee += e / 100), text: (t) => `+${t}% de Flee`, low: true },
  hpHalf: {
    curve: "maxHp",
    apply: (t, e) => (t.maxHp *= 1 + e / 100),
    text: (t) => `+${t}% HP máximo`,
    share: 0.5,
  },
  discovery: {
    apply: (t, e) => (t.discovery += e / 100),
    text: (t) => `+${t}% de descubrimiento`,
    roll: bs(4, 12),
  },
  zeny: { apply: (t, e) => (t.zenyMult += e / 100), text: (t) => `+${t}% de zeny`, roll: bs(10, 20) },
  exp: {
    curve: "expMult",
    apply: (t, e) => (t.expMult += e / 100),
    text: (t) => `+${t}% de EXP`,
    roll: bs(5, 15),
  },
  crit: { apply: (t, e) => (t.critChance += e / 100), text: (t) => `+${t}% de crítico`, roll: bs(1, 3) },
  speed: { apply: (t, e) => (t.speedMult += e / 100), text: (t) => `+${t}% de velocidad`, roll: bs(5, 10) },
  str: { apply: (t, e) => (t.str += e), text: (t) => `+${t} STR`, roll: bs(1, 2) },
  int: { apply: (t, e) => (t.int += e), text: (t) => `+${t} INT`, roll: bs(1, 2) },
  dex: { apply: (t, e) => (t.dex += e), text: (t) => `+${t} DEX`, roll: bs(1, 2) },
  double: {
    apply: (t, e) => (t.doubleChance += e / 100),
    text: (t) => `+${t}% de doble casteo`,
    roll: bs(2, 4),
  },
  cast: {
    apply: (t, e) => (t.castHaste += e / 100),
    text: (t) => statText("cast", t / 100),
    roll: bs(2, 10),
  },
  pierce: {
    apply: (t, e) => (t.pierceChance += e / 100),
    text: (t) => `+${t}% de perforación`,
    roll: bs(1, 2),
  },
  pierceNext: {
    apply: (t, e) => (t.ext.pierceNext = (t.ext.pierceNext ?? 0) + e / 100),
    text: (t) => `+${pi(t, 1)}% de daño al siguiente objetivo tras perforar`,
    roll: Y8(2.5, 5),
  },
  dodgeDmg: {
    apply: (t, e) => (t.ext.dodgeDmg = (t.ext.dodgeDmg ?? 0) + e / 100),
    text: (t) => `+${t}% de daño durante 4 s tras esquivar`,
    roll: bs(15, 30),
  },
  armor: {
    apply: (t, e) => (t.armor += e),
    text: (t) => `+${pi(t, 1)} de armadura`,
    roll: (t, e) => Math.round(6 * e) / 10,
  },
  regen: { apply: (t, e) => (t.regen5 += e), text: (t) => `+${t} HP cada 5 s`, roll: bs(2, 3) },
  area: { apply: (t, e) => (t.areaMult += e / 100), text: (t) => `+${t}% de área`, roll: bs(10, 15) },
  dmgBinding: {
    curve: "damageMult",
    apply: (t, e) => (t.damageMult += e / 100),
    text: (t) => `+${t}% de daño`,
    roll: bs(10, 15),
  },
};
const X8 = (t, e, a) =>
  t.roll ? t.roll(e, a) : t.share ? Math.round(e * t.share) : t.low ? Math.round(e * $8) : e;
const Kw = (t, e, a = 1) => {
  const o = X8(t, e, a);
  return t.curve ? Math.round(Yb(t.curve, o / 100) * 100) : o;
};
function rn(t, e, a, o, s = false) {
  POTIONS[t] = {
    id: t,
    slot: "deity",
    name: e,
    icon: a,
    range: [10, 20],
    unit: true,
    late: s,
    apply: (n, r, i = 1) => {
      for (const l of o) l.apply(n, Kw(l, r, i));
    },
    text: (n, r = 1) => o.map((i) => translateText(i.text(Kw(i, n, r)))).join(" · "),
  };
}
rn("g_avarice", "Artefacto de la avaricia", 2630, [UPGRADES.zeny, UPGRADES.discovery]);
rn("g_war", "Artefacto de la guerra", 1530, [UPGRADES.dmg, UPGRADES.crit]);
rn("g_executioner", "Artefacto del verdugo", 1413, [UPGRADES.crit, UPGRADES.critDmg]);
rn("g_might", "Artefacto de la fuerza", 2629, [UPGRADES.str, UPGRADES.double]);
rn("g_thought", "Artefacto del pensamiento", 6599, [UPGRADES.int, UPGRADES.cast]);
rn("g_memory", "Artefacto de la memoria", 6600, [UPGRADES.dex, UPGRADES.pierce, UPGRADES.pierceNext]);
rn("g_bulwark", "Artefacto del baluarte", 2357, [UPGRADES.armor, UPGRADES.hpHalf], true);
rn("g_wind", "Artefacto del viento", 2410, [UPGRADES.speed, UPGRADES.flee]);
rn("g_life", "Artefacto de la vida", 2353, [UPGRADES.regen, UPGRADES.hpHalf], true);
rn("g_wisdom", "Artefacto de la sabiduría", 7019, [UPGRADES.exp, UPGRADES.discovery]);
rn("g_binding", "Artefacto de la atadura", 7058, [UPGRADES.area, UPGRADES.dmgBinding]);
rn("g_trickery", "Artefacto del engaño", 1262, [UPGRADES.flee, UPGRADES.dodgeDmg]);
rn("g_torment", "Artefacto del tormento", 2678, [UPGRADES.dot, UPGRADES.dmg]);
for (const value of Object.values(POTIONS)) Wn(value, ["name"]);
for (const value of Object.values(POTIONS)) {
  if (value.slot === "potion" || value.slot === "elixir" || value.slot === "blessing") {
    value.img = `runitems/${value.id}.png`;
  }
}
[...new Set(Object.values(POTIONS).map((value) => value.icon))];
const $w = (t) => Math.ceil(t / 2);
const dmgMod = (t) => ({ text: (e) => statText("dmg", t * e), mod: (e, a) => (e.dmg += t * a) });
const oy = (t, e, a = "sangran") => ({
  text: (o) => `Los objetivos ${a} un ${pctLabel(t + e * o)} del golpe en 3 s`,
  mod: (o, s) => (o.hit.bleed = (o.hit.bleed ?? 0) + t + e * s),
});
const Yw = (t, e, a) => ({
  text: (o) => fP(t + e * o, a / PX_PER_METER),
  mod: (o, s) => {
    o.splash += t + e * s;
    o.splashR = Math.max(o.splashR, a / PX_PER_METER);
  },
});
const Xw = (t) => 1 + Math.floor((t - 1) / 3);
const Jw = { text: (t) => statText("targets", Xw(t)), mod: (t, e) => (t.targets += Xw(e)) };
const Rd = (t) => ({ text: (e) => statText("count", $w(e), t), mod: (e, a) => (e.count += $w(a)) });
const areaMod = (t, e) => ({
  text: (a) => statText("area", t + e * a),
  mod: (a, o) => (a.area += t + e * o),
});
const tr = (t, e) => ({
  text: (a) => statText("duration", t + e * a),
  mod: (a, o) => (a.duration += t + e * o),
});
const pn = (t) => ({ text: (e) => statText("cd", t * e), mod: (e, a) => (e.cd += t * a) });
const Qw = 0.1;
const J8 = { text: () => statText("pierce", Qw), mod: (t) => (t.pierce += Qw) };
const Q8 = (t) => ({ text: (e) => statText("orbitSpeed", t * e), mod: (e, a) => (e.speed += t * a) });
function Yl(t) {
  switch (t) {
    case "fire":
      return oy(0.25, 0.03, "arden con");
    case "water":
      return {
        text: (e) => `${pctLabel(0.1 + 0.01 * e)} de congelar 1,5 s`,
        mod: (e, a) => {
          e.hit.freezeChance = (e.hit.freezeChance ?? 0) + 0.1 + 0.01 * a;
          e.hit.freeze = Math.max(e.hit.freeze ?? 0, 1.5);
        },
      };
    case "wind":
      return {
        text: (e) => `${pctLabel(0.1 + 0.01 * e)} de aturdir 1 s`,
        mod: (e, a) => {
          e.hit.stunChance = (e.hit.stunChance ?? 0) + 0.1 + 0.01 * a;
          e.hit.stun = Math.max(e.hit.stun ?? 0, 1);
        },
      };
    case "ghost":
    case "holy":
      return {
        text: (e) => `Los objetivos reciben un ${pctLabel(0.15 + 0.02 * e)} más de daño durante 4 s`,
        mod: (e, a) => {
          e.hit.mark = Math.max(e.hit.mark ?? 0, 0.15 + 0.02 * a);
          e.hit.markTime = 4;
        },
      };
    default:
      return oy(0.2, 0.02);
  }
}
const Z8 = (t) => 0.6 + 0.05 * (t - 1);
const hk = 5;
const e7 = 4;
const a7 = 0.2;
const t7 = 0.02;
const o7 = 6;
const s7 = (t) => 0.2 + 0.02 * (t - 1);
const ru = { buff: 5, burn: 1, time: 10, infernoTime: 5 };
const n7 = 0.02;
const r7 = (t) => 0.2 + 0.05 * (t - 1);
const ZJ = 90;
const eQ = 0.1;
const aQ = 2;
const tQ = 110;
const i7 = 0.15;
const nf = { reduction: 0.1, secs: 0.5 };
const z1 = 2;
const sy = [0.6, 0.3];
const l7 = 240;
const pk = 0.5;
const fk = 0.6;
const Zw = 110;
const gk = 3;
const d7 = 0.5;
const c7 = 0.3;
const eM = 55;
const u7 = 0.35;
const rf = { speed: 1.4, lure: 1.5 };
const m7 = (t) => 0.15 + 0.01 * (t - 1);
const vk = (t) => 0.15 + 0.03 * (t - 1);
const bk = (t) => 0.15 + 0.02 * (t - 1);
const h7 = (t) => 0.2 + 0.05 * (t - 1);
const p7 = 3;
const ny = 4;
const f7 = 0.6;
const ry = 3;
const g7 = 1.5;
const yk = 3;
const _k = (t) => 0.6;
const xk = 0.25;
const Sk = 6;
const v7 = 34;
const b7 = 2600;
const iy = 4;
const ly = 0.4;
const wk = (t) => 0.5 + 0.05 * (t - 1);
const y7 = 0.6;
const Mk = 0.1;
const Ck = 0.05;
const Ak = (t) => 0.5 + 0.05 * (t - 1);
const Ek = 5;
const Pk = 4;
const kk = (t) => 0.3 + 0.03 * (t - 1);
const Tk = (t) => 0.2 + 0.02 * (t - 1);
const zk = 4;
const _7 = (t) => 0.15 + 0.05 * (t - 1);
const x7 = 1;
const oQ = 1;
const Rk = 1.15;
const S7 = 0.12;
const qk = (t) => 0.2 + 0.02 * (t - 1);
const Lk = 1.5;
const Dk = 10;
const sQ = Dk * 60;
const nQ = 70;
const rQ = 150;
const aM = (t) => 1.5 + 0.1 * (t - 1);
const w7 = 8;

export {
  Ak,
  Ck,
  Dk,
  Ek,
  J8,
  Jw,
  Lk,
  Mk,
  Pk,
  Q8,
  QJ,
  Rd,
  Rk,
  S7,
  Sk,
  Tk,
  Yl,
  Yw,
  Z8,
  ZJ,
  Zw as Zw_2,
  _7,
  _k,
  a7,
  aM as aM_2,
  aQ,
  areaMod,
  b7,
  bk,
  c7,
  d7,
  dmgMod,
  e7,
  eM as eM_2,
  eQ,
  f7,
  fk,
  g7,
  gk,
  h7,
  hk,
  i7,
  iy,
  kk,
  l7,
  ly,
  m7,
  n7,
  nQ,
  nf,
  ny,
  o7,
  oQ,
  oy,
  p7,
  pk,
  pn,
  qk,
  r7,
  rQ,
  rf,
  ru,
  ry,
  s7,
  sQ,
  sy,
  t7,
  tQ,
  tr,
  u7,
  v7,
  vk,
  w7,
  wk,
  x7,
  xk,
  y7,
  yk,
  z1,
  zk,
};
