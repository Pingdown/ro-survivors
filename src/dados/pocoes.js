import { translateText } from "../i18n/traducao.js";
import { statText } from "../efeitos/escudos-e-faiscas.js";
import { Yb } from "../entidades/atores.js";
import { ml_2 as ml } from "../itens/qualidades.js";

const pm = { low: [1, 5], mid: [15, 30] };
const POTION_RANGES = { low: [0.01, 0.05], mid: [0.1, 0.2], high: [0.18, 0.4] };
const mk = { potion: [0.06, 0.15], blessing: [0.04, 0.1] };
const T1 = { potion: [0.06, 0.15], blessing: [0.04, 0.1] };
const U8 = [0.001, 0.005];
function Ww(t, e, a) {
  const o = t[0] + ((t[1] - t[0]) * e) / ml;
  return a ? Math.round(o) : o;
}
const pi = (t, e) => String(Math.round(t * 10 ** e) / 10 ** e).replace(".", ",");
const pctLabel = (t) => `${pi(t * 100, t < 0.1 ? 1 : 0)}%`;
const W8 = 32;
const K8 = (t) => `${pi(t * 100, 2)}%`;
const POTIONS = {};
function definePotion(t) {
  const { text, apply, curve } = t,
    s = (n) => {
      const r = text(n);
      return r.includes(" · ")
        ? r
            .split(" · ")
            .map((i) => translateText(i))
            .join(" · ")
        : translateText(r);
    };
  POTIONS[t.id] = curve
    ? { ...t, apply: (n, r, i) => apply(n, Yb(curve, r), i), text: (n) => s(Yb(curve, n)) }
    : { ...t, text: s };
}
definePotion({
  id: "p_regen",
  slot: "potion",
  name: "Poción de regeneración",
  icon: 501,
  range: pm.low,
  unit: true,
  apply: (t, e) => (t.regen5 += e),
  text: (t) => `+${t} HP cada 5 s`,
});
definePotion({
  id: "p_cd",
  curve: "haste",
  slot: "potion",
  name: "Poción de enfriamiento",
  icon: 656,
  range: mk.potion,
  unit: false,
  apply: (t, e) => (t.haste += e),
  text: (t) => statText("cd", t),
});
definePotion({
  id: "p_hp",
  curve: "maxHp",
  slot: "potion",
  name: "Poción de vida",
  icon: 504,
  range: POTION_RANGES.mid,
  unit: false,
  late: true,
  apply: (t, e) => (t.maxHp *= 1 + e),
  text: (t) => `+${pctLabel(t)} HP máximo`,
});
definePotion({
  id: "p_armor",
  slot: "potion",
  name: "Poción de armadura",
  icon: 502,
  range: pm.low,
  unit: true,
  apply: (t, e) => (t.armor += e),
  text: (t) => `+${t} de armadura`,
});
definePotion({
  id: "p_area",
  slot: "potion",
  name: "Poción de área",
  icon: 505,
  range: POTION_RANGES.high,
  unit: false,
  apply: (t, e) => (t.areaMult += e),
  text: (t) => statText("area", t),
});
definePotion({
  id: "p_pickup",
  slot: "potion",
  name: "Poción de recolección",
  icon: 545,
  range: pm.low,
  unit: true,
  apply: (t, e) => (t.pickupRadius += e * W8),
  text: (t) => `+${t} m de radio de recogida`,
});
definePotion({
  id: "p_greed",
  slot: "potion",
  name: "Poción de la avaricia",
  icon: 546,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.zenyMult += e),
  text: (t) => `+${pctLabel(t)} de zeny`,
});
definePotion({
  id: "p_discovery",
  slot: "potion",
  name: "Poción de descubrimiento",
  icon: 501,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.discovery += e),
  text: (t) => `+${pctLabel(t)} de descubrimiento`,
});
definePotion({
  id: "p_speed",
  slot: "potion",
  name: "Poción de velocidad",
  icon: 12016,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.speedMult += e),
  text: (t) => statText("moveSpeed", t),
});
definePotion({
  id: "p_cast",
  slot: "potion",
  name: "Poción de casteo",
  icon: 547,
  range: T1.potion,
  unit: false,
  apply: (t, e) => (t.castHaste += e),
  text: (t) => statText("cast", t),
});
definePotion({
  id: "p_reach",
  slot: "potion",
  name: "Poción de alcance",
  icon: 503,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.reachMult += e),
  text: (t) => statText("reach", t),
});
definePotion({
  id: "p_dmg",
  curve: "damageMult",
  slot: "potion",
  name: "Poción de daño",
  icon: 657,
  range: POTION_RANGES.high,
  unit: false,
  apply: (t, e) => (t.damageMult += e),
  text: (t) => statText("dmg", t),
});
definePotion({
  id: "e_crit",
  slot: "elixir",
  name: "Elixir de crítico",
  icon: 645,
  range: POTION_RANGES.low,
  unit: false,
  apply: (t, e) => (t.critChance += e),
  text: (t) => `+${pctLabel(t)} de crítico`,
});
definePotion({
  id: "e_dmg",
  curve: "damageMult",
  slot: "elixir",
  name: "Elixir de daño",
  icon: 7308,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.damageMult += e),
  text: (t) => statText("dmg", t),
});
definePotion({
  id: "e_hp",
  slot: "elixir",
  name: "Elixir de vida",
  icon: 607,
  range: pm.mid,
  unit: true,
  apply: (t, e) => (t.maxHp += e),
  text: (t) => `+${t} HP máximo`,
});
definePotion({
  id: "e_critdmg",
  curve: "critMult",
  slot: "elixir",
  name: "Elixir de daño crítico",
  icon: 522,
  range: POTION_RANGES.high,
  unit: false,
  apply: (t, e) => (t.critMult += e),
  text: (t) => `+${pctLabel(t)} de daño crítico`,
});
definePotion({
  id: "e_surprise",
  slot: "elixir",
  name: "Elixir de sorpresa",
  icon: 12259,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.discovery += e),
  text: (t) => `+${pctLabel(t)} de descubrimiento`,
});
definePotion({
  id: "e_dot",
  slot: "elixir",
  name: "Elixir de daño en el tiempo",
  icon: 506,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.dotDmg += e),
  text: (t) => `+${pctLabel(t)} de daño de venenos, quemaduras y sangrados`,
});
definePotion({
  id: "e_dodge",
  slot: "elixir",
  name: "Elixir de Flee",
  icon: 525,
  range: POTION_RANGES.low,
  unit: false,
  apply: (t, e) => (t.flee += e),
  text: (t) => `+${pctLabel(t)} de Flee`,
});
definePotion({
  id: "e_cast",
  slot: "elixir",
  name: "Elixir de casteo",
  icon: 12299,
  range: T1.potion,
  unit: false,
  apply: (t, e) => (t.castHaste += e),
  text: (t) => statText("cast", t),
});
definePotion({
  id: "e_area",
  slot: "elixir",
  name: "Elixir de área",
  icon: 12114,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.areaMult += e),
  text: (t) => statText("area", t),
});
definePotion({
  id: "e_armor",
  slot: "elixir",
  name: "Elixir de armadura",
  icon: 526,
  range: POTION_RANGES.low,
  unit: false,
  apply: (t, e) => (t.damageReduction += e),
  text: (t) => `-${pctLabel(t)} de daño recibido`,
});
definePotion({
  id: "b_dmg",
  curve: "damageMult",
  slot: "blessing",
  name: "Bendición de daño",
  icon: 12215,
  range: POTION_RANGES.high,
  unit: false,
  apply: (t, e) => (t.damageMult += e),
  text: (t) => statText("dmg", t),
});
definePotion({
  id: "b_regen",
  slot: "blessing",
  name: "Bendición de regeneración",
  icon: 12303,
  range: POTION_RANGES.low,
  unit: false,
  apply: (t, e) => (t.regenPct5 += e),
  text: (t) => `+${pctLabel(t)} de la vida máxima cada 5 s`,
});
definePotion({
  id: "b_cd",
  curve: "haste",
  slot: "blessing",
  name: "Bendición de enfriamiento",
  icon: 12220,
  range: mk.blessing,
  unit: false,
  apply: (t, e) => (t.haste += e),
  text: (t) => statText("cd", t),
});
definePotion({
  id: "b_lifesteal",
  slot: "blessing",
  name: "Bendición vampírica",
  icon: 12279,
  range: U8,
  unit: false,
  apply: (t, e) => (t.lifesteal += e),
  text: (t) => `+${K8(t)} de robo de vida`,
});
definePotion({
  id: "b_double",
  slot: "blessing",
  name: "Bendición de doble casteo",
  icon: 12219,
  range: POTION_RANGES.low,
  unit: false,
  apply: (t, e) => (t.doubleChance += e),
  text: (t) => `+${pctLabel(t)} de doble casteo`,
});
definePotion({
  id: "b_plenty",
  slot: "blessing",
  name: "Bendición de la abundancia",
  icon: 12315,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => {
    t.zenyMult += e;
    t.discovery += e;
  },
  text: (t) => `+${pctLabel(t)} de zeny · +${pctLabel(t)} de descubrimiento`,
});
definePotion({
  id: "b_cast",
  slot: "blessing",
  name: "Bendición de casteo",
  icon: 717,
  range: T1.blessing,
  unit: false,
  apply: (t, e) => (t.castHaste += e),
  text: (t) => statText("cast", t),
});
definePotion({
  id: "b_area",
  slot: "blessing",
  name: "Bendición de área",
  icon: 715,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.areaMult += e),
  text: (t) => `+${pctLabel(t)} de área`,
});
definePotion({
  id: "b_reach",
  slot: "blessing",
  name: "Bendición de alcance",
  icon: 686,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.reachMult += e),
  text: (t) => statText("reach", t),
});
definePotion({
  id: "b_wisdom",
  curve: "expMult",
  slot: "blessing",
  name: "Bendición de la sabiduría",
  icon: 7433,
  range: POTION_RANGES.mid,
  unit: false,
  apply: (t, e) => (t.expMult += e),
  text: (t) => `+${pctLabel(t)} de EXP`,
});
const mc = (t, e) =>
  definePotion({
    id: `d_${t}`,
    slot: "dish",
    name: `Plato de ${t.toUpperCase()}`,
    icon: e,
    range: pm.low,
    unit: true,
    apply: (a, o) => (a[t] += o),
    text: (a) => `+${a} ${t.toUpperCase()}`,
  });
mc("str", 12202);
mc("agi", 12203);
mc("vit", 12207);
mc("int", 12204);
mc("dex", 12205);
mc("luk", 12206);

export { POTIONS, Ww as Ww_2, pctLabel, pi };
