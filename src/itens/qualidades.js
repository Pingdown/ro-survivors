import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Wn_2 as Wn, formatDecimal, t1_2 as t1, translate, translateText } from "../i18n/traducao.js";
import { gu, statText } from "../efeitos/escudos-e-faiscas.js";
import { detPow, nextRandom } from "../motor/sprite-de-personagem.js";
import { Xb, _w_2 as _w, x1 } from "../entidades/atores.js";

const CU = 3;
const Sw = [1, 1, 1, 0.7, 0.33, 0.33];
const zJ = 0.5;
function WP(t) {
  let e = 0,
    a = 0;
  for (let s = 0; s < t.length; s++) {
    const n = Sw[s] ?? 1;
    if (n < 1) {
      e += t[s] * (1 - n);
    } else {
      a += t[s];
    }
  }
  if (!e || !a) return;
  const o = (a + e) / a;
  for (let s = 0; s < t.length; s++) {
    const n = Sw[s] ?? 1;
    t[s] *= n < 1 ? n : o;
  }
}
const ww = 0.25;
const AU = 4;
const EU = [0.01, 0.02, 0.03];
const PU = 4;
const ul = 4;
const nu = 5;
function Mw(t, e) {
  for (let a = 0; a < ul && e > 0; a++) {
    const o = t[a] < e ? t[a] : e;
    t[a] -= o;
    e -= o;
  }
}
function KP(t, e, a, o = 0) {
  if (
    (t.length > nu && (t[nu] = 0),
    e <= 0 || t.length <= ul || (Mw(t, t[ul] * ww * e), (t[ul] *= 1 + ww * e), e < AU || t.length <= nu))
  )
    return;
  let s = 0;
  for (let r = 0; r < t.length; r++) s += t[r];
  const n = s * EU[a < 2 ? (a > 0 ? a : 0) : 2] * (1 + PU * (o > 0 ? o : 0));
  Mw(t, n);
  t[nu] = n;
}
const kU = [0.9761, 0.9545, 0.8907];
function $P(t, e, a) {
  if (t.length <= ul || t[ul] <= 0) return;
  const o = 1 + (a > 0 ? a : 0),
    s = o * o;
  t[ul] = kU[e < 2 ? (e > 0 ? e : 0) : 2] * s * s;
}
function RJ(t, e, a, o, s = false, n = 0, r = false) {
  // mesma correcao de Jb: sem Relic garantido no tier 3
  const i = Math.max(0, Math.min(CU, o)),
    l = i / (1 + i),
    d = [];
  let c = 1,
    u = 0;
  for (let f = 0; f < e.length; f++) {
    const v = f >= a ? e[f] * c : 0;
    d.push(v);
    u += v;
    c *= 1 + l;
  }
  const m = o > 0 ? o : 0,
    h = m / (1 + m);
  if (r) {
    $P(d, a, h);
  }
  KP(d, n, a, h);
  u = 0;
  for (let f = 0; f < d.length; f++) u += d[f];
  if (s) {
    WP(d);
  }
  let p = t * u;
  for (let f = 0; f < d.length; f++) if (((p -= d[f]), p < 0)) return f;
  return a;
}
const QUALITIES = [
  { name: "Común", nameF: "Común", cls: "r0", color: 15921906, mult: 1, baseMult: 1, weight: 55 },
  {
    name: "Poco común",
    nameF: "Poco común",
    cls: "r1",
    color: 4054106,
    mult: 1.25,
    baseMult: 1.05,
    weight: 25,
  },
  { name: "Raro", nameF: "Rara", cls: "r2", color: 3111935, mult: 1.5, baseMult: 1.1, weight: 13 },
  { name: "Épico", nameF: "Épica", cls: "r3", color: 10502399, mult: 2, baseMult: 1.15, weight: 6.6 },
  {
    name: "Legendario",
    nameF: "Legendaria",
    cls: "r4",
    color: 16751150,
    mult: 3,
    baseMult: 1.2,
    weight: 1.5,
  },
  { name: "Relic", nameF: "Relic", cls: "r5", color: 14694735, mult: 3, baseMult: 1.2, weight: 0 },
].map((t) => Wn(t, ["name", "nameF"]));
const Cw = 0;
const qJ = 1;
const TU = 2;
const zU = 3;
const ml = 4;
const Ep = x1("quality", () => ({ discovery: 0 }));
function LJ(t) {
  const e = Math.max(0, t);
  Ep().discovery = e / (1 + e);
}
function RU(t, e, a, o) {
  const s = QUALITIES.map((n, r) => (r >= t ? n.weight * detPow(1 + Ep().discovery, r) : 0));
  if (o) {
    $P(s, t, Ep().discovery);
  }
  KP(s, a, t, Ep().discovery);
  if (e) {
    WP(s);
  }
  return s;
}
function Jb(t = 0, e = false, a = 0, o = false) {
  // o 1.0 "The Last Ride" devolvia Relic sempre que o = true (toda peca de tier 3). Volta a chance normal:
  // Relic so com os quatro checks de tier 3, ~1% (KP abaixo).
  const s = RU(t, e, a, o);
  let n = nextRandom() * s.reduce((r, i) => r + i, 0);
  for (let r = 0; r < s.length; r++) if (((n -= s[r]), n < 0)) return r;
  return t;
}
function qualityColor(t) {
  return "#" + QUALITIES[t].color.toString(16).padStart(6, "0");
}
const SKILL_SLOTS = 4;
function FJ(t = 1) {
  return t >= 2 ? SKILL_SLOTS + 1 : SKILL_SLOTS;
}
const w1 = QUALITIES.map((t) =>
  Wn({ name: t1(t, "nameF"), cls: t.cls, mult: t.mult, weight: t.weight }, ["name"]),
);
function YP(t) {
  return t >= 4 ? 3 : t >= 3 ? 2 : 1;
}
const xu = {
  dmg: { base: 0.2, max: 1 / 0 },
  cd: { base: 0.06, max: 1 / 0 },
  area: { base: 0.12, max: 2 },
  reach: { base: 0.12, max: 2 },
  count: { base: 1, max: 10, int: true },
  targets: { base: 1, max: 4, int: true },
  pierce: { base: 0.02, max: 0.75 },
  speed: { base: 0.15, max: 2 },
  duration: { base: 0.25, max: 4 },
  effect: { base: 1, max: 1 / 0 },
};
const Ew = (t) => xu[t].max;
const qU = (t) => xu.speed.base * w1[t].mult;
function LU() {
  return {
    dmg: 0,
    cd: 0,
    area: 0,
    reach: 0,
    count: 0,
    targets: 0,
    pierce: 0,
    speed: 0,
    duration: 0,
    effect: 0,
  };
}
function XP() {
  return Jb();
}
function DU(t, e, a = XP(), o = 1 / 0, s = null) {
  const n = (c) =>
      Math.min(
        (c === "targets" && s !== null ? Math.min(s, xu[c].max) : xu[c].max) - e[c],
        c === "pierce" ? o : 1 / 0,
      ),
    r = t.filter((c) => n(c) > 1e-9);
  if (!r.length) return null;
  const i = r[Math.floor(nextRandom() * r.length)],
    l = xu[i],
    d = l.int ? YP(a) : i === "pierce" ? l.base * (a + 1) : l.base * w1[a].mult;
  return { aspect: i, rarity: a, amount: Math.min(d, n(i)) };
}
function JP(t) {
  const e = [];
  for (const a of t) {
    const idx = e.findIndex((s) => s.aspect === a.aspect && s.effect === a.effect);
    if (idx < 0) {
      e.push(a);
    } else {
      e[idx] = { ...a, amount: e[idx].amount + a.amount };
    }
  }
  return e;
}
function zd(t, e, a = "projSpeed", o = "") {
  return t.parts
    ? JP(t.parts)
        .map((s) => zd(s, e, a, o))
        .join(" + ")
    : t.aspect === "effect"
      ? (t.text ?? translate("Efecto más fuerte"))
      : t.aspect === "duration" && o
        ? translateText(`${statText("duration", t.amount)} ${o}`)
        : gu(t.aspect === "speed" ? a : t.aspect, t.amount, e);
}
const Pw = /[+\-−]?\d+(?:[.,]\d+)?%?/;
function FU(t, e, a, o = "projSpeed", s = "") {
  var c;
  if (t.parts)
    return JP(t.parts)
      .map((u) => FU(u, e, a, o, s))
      .join(" + ");
  if (t.aspect === "effect") return zd(t, a, o, s);
  const [n, r] = e(t.aspect),
    i = r + Xb(t.aspect, n),
    l = zd({ ...t, amount: r + Xb(t.aspect, n + t.amount) }, a, o, s),
    d = (c = zd({ ...t, amount: i }, a, o, s).match(Pw)) == null ? undefined : c[0];
  return d ? l.replace(Pw, (u) => `${d} → ${u}`) : l;
}
const kw = {
  damageMult: ["de daño", true],
  haste: ["de Celeridad", false],
  speedMult: ["de velocidad", true],
  areaMult: ["de área", true],
  projSpeedMult: ["de velocidad de proyectiles", true],
  extraProjectiles: ["proyectiles", false],
  armor: ["de armadura", false],
  damageReduction: ["de reducción de daño", true],
  maxHp: ["de HP máximo", false],
  regen: ["HP/s", false],
  regenStill: ["HP/s quieto", false],
  pickupRadius: ["de radio de recogida", false],
  critChance: ["de crítico", true],
  critMult: ["de daño crítico", true],
  doubleChance: ["de doble casteo", true],
  flee: ["de Flee", true],
  expMult: ["de EXP", true],
  potionMult: ["de curación de la carne", true],
  potionDropMult: ["de carne", true],
  bossUndeadMult: ["de daño a jefes y no-muertos", true],
  bossEliteMult: ["de daño a jefes y élites", true],
  lowHpDamage: ["de daño con poca vida", true],
  petrifyChance: ["de petrificar", true],
  extraGemChance: ["de gema extra", true],
  zenyMult: ["de zeny", true],
  stunChance: ["de aturdir", true],
  revives: ["revivir", false],
  chestDiscount: ["de descuento en cofres", true],
};
function BJ(t, e, a, o) {
  const s = { ...t },
    n = { ...t },
    r = { ...t };
  if (a > 0) {
    _w(n, e, a);
  }
  _w(r, e, o);
  for (const d of [s, n, r]) {
    d.extraProjectiles = Math.floor(d.extraProjectiles + 1e-6);
    d.revives = Math.floor(d.revives + 1e-6);
  }
  const i = (d, c, u) =>
      `${c > 0 ? "+" : "-"}${d === "haste" ? formatDecimal(Math.abs(c) * 100, 1) : u ? `${Math.round(Math.abs(c) * 100)}%` : formatDecimal(Math.abs(c), 1)}`,
    l = [];
  for (const key of Object.keys(kw)) {
    const c = r[key] - n[key];
    if (Math.abs(c) < 1e-6) continue;
    const [u, m] = kw[key],
      h = n[key] - s[key],
      p = r[key] - s[key];
    l.push(`${Math.abs(h) < 1e-6 ? i(key, p, m) : `${i(key, h, m)} → ${i(key, p, m)}`} ${translate(u)}`);
  }
  return l.join(", ");
}
const BU = { count: 0, targets: 0, pierce: 0 };
const jU = new Set(["zeny_rain"]);
function IU(t, e) {
  const a = [...t],
    o = Math.min(e, a.length);
  for (let s = 0; s < o; s++) {
    const n = s + Math.floor(nextRandom() * (a.length - s));
    [a[s], a[n]] = [a[n], a[s]];
  }
  return a.slice(0, o);
}
const HU = {
  single: { label: "Un objetivo", aspects: ["dmg", "cd", "count", "reach"] },
  multi: { label: "Varios objetivos", aspects: ["dmg", "cd", "count"] },
  projectile: { label: "Proyectil", aspects: ["dmg", "cd", "count", "targets", "pierce", "speed", "area"] },
  aoe: { label: "Área", aspects: ["dmg", "cd", "area", "count"] },
  control: { label: "Control", aspects: ["cd", "area"] },
  zone: { label: "Zona", aspects: ["dmg", "cd", "count", "area", "duration"] },
  orbit: { label: "Orbital", aspects: ["dmg", "cd", "count", "area", "speed", "duration"] },
  buff: { label: "Buff", aspects: ["cd", "duration"] },
};
const NU = 3;
const Tw = ["atk_bow", "atk_gun", "atk_shuriken", "atk_rod", "atk_instrument", "arrow_repel"];
const zw = ["celda", "orbe"];
const GU = 4;
const Rw = 4;
const OU = 3;
const VU = ["pulso", "andanada"];
const UU = ["atk_infused"];
const k0 = "~dmg";
const qw = ["firebolt", "coldbolt", "lightning"];
function kh(t, e) {
  return t.fmt === "pct"
    ? e < 0.1
      ? `${formatDecimal(e * 100, 1)}%`
      : `${Math.round(e * 100)}%`
    : t.fmt === "s"
      ? `${formatDecimal(e, 1)} s`
      : formatDecimal(e, 1);
}
const jJ = {
  melee: "Cuerpo a cuerpo",
  projectile: "Proyectil",
  ranged_strike: "Golpe a distancia",
  aura: "Aura",
  ground: "Zona en el suelo",
  orbit: "Orbital",
  buff: "Buff",
  single: "Un objetivo",
  multi: "Varios objetivos",
  area: "Área",
  pierce: "Penetrante",
  return: "Retorno",
  burst: "Ráfaga",
  cast: "Casteo",
  persistent: "Persistente",
  basic: "Ataque básico",
  physical: "Física",
  magic: "Mágica",
  hybrid: "Escala con ATK e INT",
  neutral: "Neutro",
  fire: "Fuego",
  water: "Agua",
  wind: "Viento",
  earth: "Tierra",
  holy: "Sagrado",
  ghost: "Fantasma",
};
const scaleByLevel = (t, e) => (a) => t * (1 + e * (a - 1));
const um = (t, e) => (a) => t + Math.floor((a - 1) / e);
const constant = (t) => () => t;
function Mi(t, e) {
  t.lift = e;
  return t;
}
class fs {
  constructor(e, a, o) {
    __publicField(this, "view");
    __publicField(this, "anchor");
    __publicField(this, "lift");
    __publicField(this, "upright");
    __publicField(this, "t", 0);
    __publicField(this, "duration");
    __publicField(this, "animate");
    this.view = e;
    this.duration = a;
    this.animate = o;
    o(0, e);
  }
  update(e) {
    this.t += e;
    const a = Math.min(1, this.t / this.duration);
    this.animate(a, this.view);
    return a >= 1;
  }
}

export {
  BJ,
  BU as BU_2,
  CU as CU_2,
  Cw,
  DU as DU_2,
  Ew as Ew_2,
  FJ,
  FU as FU_2,
  GU,
  HU,
  IU as IU_2,
  Jb as Jb_2,
  LJ,
  LU as LU_2,
  Mi,
  NU as NU_2,
  OU as OU_2,
  QUALITIES,
  RJ,
  Rw,
  SKILL_SLOTS,
  TU as TU_2,
  Tw as Tw_2,
  UU,
  VU,
  XP,
  YP,
  constant,
  fs,
  jJ,
  jU as jU_2,
  k0 as k0_2,
  kh,
  ml as ml_2,
  qJ,
  qU as qU_2,
  qualityColor,
  qw as qw_2,
  scaleByLevel,
  um,
  w1,
  ww,
  zJ,
  zU,
  zd,
  zw as zw_2,
};
