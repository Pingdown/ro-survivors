import { Wn_2 as Wn, translateText } from "../i18n/traducao.js";
import { statText } from "../efeitos/escudos-e-faiscas.js";

let RO = 0;
const qO = (t, e) => t + e;
function OX(t) {
  const e = [],
    map = new Map();
  for (const o of t) {
    if (!o.group) {
      e.push(o.text(1));
      continue;
    }
    const s = map.get(o.group.id);
    if (s) s.v = o.group.add(s.v, o.group.value);
    else {
      const n = { g: o.group, v: o.group.value };
      map.set(o.group.id, n);
      e.push(n);
    }
  }
  return e.map((o) => (typeof o == "string" ? o : o.g.text(o.v)));
}
function VX(t, e) {
  if (e === 1) return t;
  const group = t.group;
  return {
    apply: (o, s) => t.apply(o, e * s),
    text: (o) => t.text(e * o),
    group: group && { ...group, value: group.value * e },
  };
}
const pctText = (t) => `${String(Math.round(t * 1e3) / 10).replace(".", ",")}%`;
const sm = (t) => String(Math.round(t * 100) / 100).replace(".", ",");
const bonus = (t, e) => {
  const a = ++RO;
  return (o) => ({
    apply: (s, n) => t(s, o * n),
    text: (s) => translateText(e(o * s)),
    group: { id: a, value: o, add: qO, text: (s) => translateText(e(s)) },
  });
};
const damageBonus = bonus(
  (t, e) => (t.damageMult += e),
  (t) => statText("dmg", t),
);
const hasteBonus = bonus(
  (t, e) => (t.haste += e),
  (t) => statText("cd", t),
);
const moveSpeedBonus = bonus(
  (t, e) => (t.speedMult += e),
  (t) => statText("moveSpeed", t),
);
const maxHpBonus = bonus(
  (t, e) => (t.maxHp += e),
  (t) => `+${sm(t)} HP máximo`,
);
const armorBonus = bonus(
  (t, e) => (t.armor += e),
  (t) => `+${sm(t)} de armadura`,
);
const damageReductionBonus = bonus(
  (t, e) => (t.damageReduction += e),
  (t) => (t < 0 ? `+${pctText(-t)} de daño recibido` : `-${pctText(t)} de daño recibido`),
);
const critBonus = bonus(
  (t, e) => (t.critChance += e),
  (t) => `+${pctText(t)} de crítico`,
);
const LO = bonus(
  (t, e) => (t.pierceChance += e),
  (t) => statText("pierce", t),
);
const critDamageBonus = bonus(
  (t, e) => (t.critMult += e),
  (t) => `+${pctText(t)} de daño crítico`,
);
const fleeBonus = bonus(
  (t, e) => (t.flee += e),
  (t) => `+${pctText(t)} de Flee`,
);
const areaBonus = bonus(
  (t, e) => (t.areaMult += e),
  (t) => statText("area", t),
);
const Ed = bonus(
  (t, e) => (t.reachMult += e),
  (t) => statText("reach", t),
);
const projSpeedBonus = bonus(
  (t, e) => (t.projSpeedMult += e),
  (t) => statText("projSpeed", t),
);
const Sn = bonus(
  (t, e) => (t.expMult += e),
  (t) => `+${pctText(t)} de EXP`,
);
const nc = bonus(
  (t, e) => (t.pickupRadius *= 1 + e),
  (t) => `+${pctText(t)} de radio de recogida`,
);
const regenBonus = bonus(
  (t, e) => (t.regen += e),
  (t) => `+${sm(t)} HP/s`,
);
const nm = bonus(
  (t, e) => (t.regenMoving += e),
  (t) => `+${sm(t)} HP/s al moverte`,
);
const bossUndeadBonus = bonus(
  (t, e) => (t.bossUndeadMult += e),
  (t) => `+${pctText(t)} de daño a jefes y no-muertos`,
);
const ps = bonus(
  (t, e) => (t.bossEliteMult += e),
  (t) => `+${pctText(t)} de daño a jefes y élites`,
);
const doubleCastBonus = bonus(
  (t, e) => (t.doubleChance += e),
  (t) => `+${pctText(t)} de doble casteo`,
);
const wn = bonus(
  (t, e) => (t.zenyMult += e),
  (t) => `+${pctText(t)} de zeny`,
);
const xP = bonus(
  (t, e) => (t.discovery += e),
  (t) => `+${pctText(t)} de descubrimiento`,
);
const nn = bonus(
  (t, e) => (t.stunChance += e),
  (t) => `+${pctText(t)} de aturdir al golpear`,
);
const DO = bonus(
  (t, e) => (t.lowHpBleed += e),
  (t) => `Con poca vida, tus golpes hacen sangrar un ${pctText(t)} de su daño en 3 s`,
);
const FO = bonus(
  (t, e) => (t.berserk += e),
  () => "Tu vida máxima baja al 40% y cuentas siempre como con poca vida",
);
const BO = bonus(
  (t, e) => (t.bleedLifesteal += e),
  (t) => `Te curas un ${pctText(t)} del daño que hace el sangrado`,
);
const Cs = bonus(
  (t, e) => (t.maxHpPct += e),
  (t) => `+${pctText(t)} de HP máximo`,
);
const rc = bonus(
  (t, e) => (t.regenStill += e),
  (t) => `+${sm(t)} HP/s estando quieto`,
);
bonus(
  (t, e) => (t.endureReduction += e),
  (t) => `Endure reduce un ${pctText(t)} más el daño`,
);
bonus(
  (t, e) => (t.endureReflect += e),
  (t) => `Con Endure activo, devuelves al atacante el ${pctText(t)} del golpe recibido (sin reducir)`,
);
const yi = bonus(
  (t, e) => (t.lowHpDamage += e),
  (t) => `+${pctText(t)} de daño con poca vida`,
);
const SP = bonus(
  (t, e) => (t.dotDmg += e),
  (t) => `+${pctText(t)} de daño de venenos, quemaduras y sangrados`,
);
const wl = bonus(
  (t, e) => (t.potionMult += e),
  (t) => `+${pctText(t)} curación de la carne`,
);
const wP = bonus(
  (t, e) => (t.extraProjectiles += Math.round(e)),
  (t) => statText("count", Math.round(t), "proyectil"),
);
const ic = (t) =>
  bonus(
    (e, a) => (e[t] += Math.round(a)),
    (e) => `+${Math.round(e)} ${t.toUpperCase()}`,
  );
const lc = ic("str");
const rm = ic("agi");
const g1 = ic("vit");
const im = ic("int");
const v1 = ic("dex");
const MP = ic("luk");
const an = bonus(
  (t, e) => (t.castHaste += e),
  (t) => statText("cast", t),
);
function lm(t, e) {
  return bonus((a, o) => (a.ext[t] = (a.ext[t] ?? 0) + o), e);
}
const CP = bonus(
  (t, e) => (t.revives += Math.round(e)),
  () => "Revives una vez por partida con toda la vida",
);
const jO = new Set(["활", "권총", "라이플", "샷건", "수리검", "롯드", "악기"]);
const EQUIP_SLOTS = [
  { id: "head_top", name: "Cabeza (arriba)", gear: "head_top" },
  { id: "head_mid", name: "Cabeza (medio)", gear: "head_mid" },
  { id: "head_low", name: "Cabeza (abajo)", gear: "head_low" },
  { id: "armor", name: "Armadura", gear: "armor" },
  { id: "weapon", name: "Arma", gear: "weapon" },
  { id: "shield", name: "Escudo", gear: "shield" },
  { id: "garment", name: "Capa", gear: "garment" },
  { id: "shoes", name: "Calzado", gear: "shoes" },
  { id: "acc1", name: "Accesorio", gear: "acc" },
  { id: "acc2", name: "Accesorio", gear: "acc" },
];
for (const equipSlot of EQUIP_SLOTS) Wn(equipSlot, ["name"]);
function UX(t) {
  return t.startsWith("head") ? "headgear" : t === "acc" ? "accessory" : t;
}
const ITEMS = {};
const HO = new Set(["양손검", "양손창", "양손도끼", "활", "권총", "라이플", "샷건", "수리검", "카타르"]);
function AP(t) {
  return !!t && t.slot === "weapon" && HO.has(t.wtype ?? "");
}
const NO = [0, 1, 2, 3, 4, 4];
const GO = [0, 0, 1, 1, 2, 2];
function WX(t, e = 0) {
  const a = ITEMS[t];
  return !a || a.starter
    ? ((a == null ? undefined : a.cardSlots) ?? 0)
    : ((a.slot === "weapon" ? NO : GO)[e] ?? 0);
}
function defineItem(t, e, a, o, s = {}) {
  ITEMS[t] = { id: t, slot: e, cardSlots: a, bonuses: o, ...s };
}
defineItem(2254, "head_top", 0, [maxHpBonus(40), armorBonus(1), regenBonus(0.4)], { rare: true });
defineItem(2282, "head_top", 0, [hasteBonus(0.06), damageBonus(0.04)], { rare: true });
defineItem(5038, "head_top", 0, [damageBonus(0.08), critBonus(0.03)], { rare: true });
defineItem(2255, "head_top", 0, [damageBonus(0.12), maxHpBonus(-15)], { rare: true });
defineItem(2274, "head_top", 0, [fleeBonus(0.05), moveSpeedBonus(0.04)]);
defineItem(5017, "head_top", 1, [armorBonus(2), bossUndeadBonus(0.06)]);
defineItem(2299, "head_top", 0, [armorBonus(2), maxHpBonus(30)]);
defineItem(2256, "head_top", 0, [damageBonus(0.1), bossUndeadBonus(0.08)], { rare: true });
defineItem(5013, "head_top", 0, [areaBonus(0.1), damageBonus(0.06)], { rare: true });
defineItem(5035, "head_top", 0, [Sn(0.08), wn(0.1)]);
defineItem(2252, "head_top", 0, [hasteBonus(0.05), areaBonus(0.05)]);
defineItem(2251, "head_top", 0, [regenBonus(0.5), wl(0.2)]);
defineItem(2235, "head_top", 0, [Sn(0.06), damageBonus(0.04)]);
defineItem(2234, "head_top", 0, [hasteBonus(0.04), critBonus(0.02)]);
defineItem(2246, "head_top", 0, [projSpeedBonus(0.1), damageBonus(0.04)]);
defineItem(2285, "head_top", 0, [critBonus(0.04), projSpeedBonus(0.08)]);
defineItem(2280, "head_top", 1, [armorBonus(1), fleeBonus(0.03)]);
defineItem(5012, "head_top", 0, [Sn(0.1)]);
defineItem(2214, "head_top", 0, [moveSpeedBonus(0.05), nc(0.1)]);
defineItem(2213, "head_top", 0, [critBonus(0.03), fleeBonus(0.02)]);
defineItem(2287, "head_top", 1, [wn(0.15), damageBonus(0.03)]);
defineItem(2201, "head_mid", 0, [critBonus(0.03)]);
defineItem(2260, "head_mid", 0, [projSpeedBonus(0.08)]);
defineItem(2286, "head_mid", 0, [fleeBonus(0.03), moveSpeedBonus(0.02)]);
defineItem(2291, "head_mid", 0, [yi(0.15)]);
defineItem(2296, "head_mid", 0, [areaBonus(0.06)]);
defineItem(2212, "head_mid", 0, [damageBonus(0.04)]);
defineItem(2297, "head_low", 0, [maxHpBonus(25), armorBonus(1)]);
defineItem(2288, "head_low", 0, [nn(0.03)]);
defineItem(2292, "head_low", 0, [damageReductionBonus(0.04)]);
defineItem(2311, "armor", 1, [maxHpBonus(60), damageReductionBonus(0.04)], { rare: true });
defineItem(2320, "armor", 1, [wn(0.1), Sn(0.05), maxHpBonus(20)]);
defineItem(2353, "armor", 1, [maxHpBonus(50), regenBonus(0.6), armorBonus(1)], { rare: true });
defineItem(2321, "armor", 1, [hasteBonus(0.05), maxHpBonus(20)]);
defineItem(2335, "armor", 1, [fleeBonus(0.04), moveSpeedBonus(0.03)]);
defineItem(2330, "armor", 1, [critBonus(0.03), projSpeedBonus(0.05)]);
defineItem(2314, "armor", 1, [armorBonus(2), maxHpBonus(30)]);
defineItem(2316, "armor", 1, [armorBonus(4), moveSpeedBonus(-0.03)]);
defineItem(2367, "armor", 1, [critBonus(0.05), damageBonus(0.03)], { rare: true });
defineItem(2307, "armor", 1, [armorBonus(1), maxHpBonus(40)]);
defineItem(2503, "garment", 1, [damageReductionBonus(0.03)]);
defineItem(2505, "garment", 1, [armorBonus(1), fleeBonus(0.02)]);
defineItem(2511, "garment", 0, [fleeBonus(0.05), bossUndeadBonus(0.04)]);
defineItem(2515, "garment", 1, [moveSpeedBonus(0.05), fleeBonus(0.03)], { rare: true });
defineItem(2507, "garment", 0, [damageBonus(0.06), critBonus(0.02)], { rare: true });
defineItem(2509, "garment", 0, [maxHpBonus(40), regenBonus(0.3)]);
defineItem(2405, "shoes", 1, [moveSpeedBonus(0.04), maxHpBonus(15)]);
defineItem(2411, "shoes", 1, [armorBonus(1), maxHpBonus(25)]);
defineItem(2418, "shoes", 0, [maxHpBonus(70), moveSpeedBonus(0.03)], { rare: true });
defineItem(2419, "shoes", 0, [armorBonus(2), moveSpeedBonus(0.05)], { rare: true });
defineItem(2424, "shoes", 1, [regenBonus(0.5), moveSpeedBonus(0.03)]);
defineItem(2103, "shield", 1, [armorBonus(1)]);
defineItem(2107, "shield", 1, [damageReductionBonus(0.06)], { rare: true });
defineItem(2115, "shield", 1, [armorBonus(2), damageReductionBonus(0.04)], { rare: true });
defineItem(2124, "shield", 1, [armorBonus(1), damageBonus(0.04)]);
defineItem(2114, "shield", 1, [armorBonus(2), moveSpeedBonus(-0.02)]);
defineItem(2110, "shield", 0, [bossUndeadBonus(0.08), armorBonus(1)]);
defineItem(2607, "acc", 1, [hasteBonus(0.03)]);
defineItem(2608, "acc", 0, [regenBonus(0.4), fleeBonus(0.02)]);
defineItem(2605, "acc", 0, [moveSpeedBonus(0.04)]);
defineItem(2616, "acc", 0, [critBonus(0.05)]);
defineItem(2615, "acc", 0, [damageReductionBonus(0.05)]);
defineItem(2614, "acc", 0, [maxHpBonus(40), critBonus(0.03), damageBonus(0.04)], { rare: true });
defineItem(2678, "acc", 0, [damageBonus(0.08), areaBonus(0.05)], { rare: true });
defineItem(2679, "acc", 0, [maxHpBonus(50), hasteBonus(0.04)], { rare: true });
defineItem(2627, "acc", 1, [maxHpBonus(20), armorBonus(1)]);
defineItem(2619, "acc", 0, [projSpeedBonus(0.1), critBonus(0.02)]);
defineItem(2617, "acc", 0, [hasteBonus(0.04), wl(0.15)]);
defineItem(2620, "acc", 0, [wn(0.15), fleeBonus(0.02)]);
defineItem(2603, "acc", 0, [SP(0.15)]);
defineItem(22847, "acc", 0, [Cs(0.08), armorBonus(3), damageReductionBonus(0.05), damageBonus(0.05)]);

export {
  AP,
  BO as BO_2,
  CP,
  Cs,
  DO as DO_2,
  EQUIP_SLOTS,
  Ed,
  FO as FO_2,
  ITEMS,
  LO as LO_2,
  MP,
  OX,
  SP,
  Sn as Sn_2,
  UX,
  VX,
  WX,
  an,
  areaBonus,
  armorBonus,
  bossUndeadBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  defineItem,
  doubleCastBonus,
  fleeBonus,
  g1 as g1_2,
  hasteBonus,
  im,
  jO as jO_2,
  lc,
  lm,
  maxHpBonus,
  moveSpeedBonus,
  nc,
  nm,
  nn as nn_2,
  projSpeedBonus,
  ps as ps_2,
  rc as rc_2,
  regenBonus,
  rm,
  v1,
  wP,
  wl,
  wn,
  xP,
  yi as yi_2,
};
