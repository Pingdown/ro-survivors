import { formatDecimal, translate } from "../i18n/traducao.js";
import { Wd } from "../dados/classes.js";
import { GP, UP, VP } from "../regras/status-do-jogador.js";
import { mergeSkillCfg } from "./base.js";
import { P8_2 as P8 } from "../itens/afixos.js";
import { Kf_2 as Kf, SKILLS, Tp, py_2 as py } from "./registro.js";

const XT = {
  swordsman: [
    "bash",
    "magnum",
    "sword_dance",
    "shield_bash",
    "provoke",
    "demoralizing_shout",
    "endure",
    "hp_recovery",
  ],
  mage: [
    "firebolt",
    "coldbolt",
    "lightning",
    "soul_strike",
    "napalm",
    "fire_wall",
    "frost_diver",
    "sight",
    "thunderstorm",
  ],
  archer: [
    "double_strafe",
    "arrow_shower",
    "arrow_rain",
    "arrow_repel",
    "retreat",
    "arcane_shot",
    "fire_arrow",
    "concentration",
  ],
  acolyte: [
    "heal",
    "holy_light",
    "ruwach",
    "decrease_agi",
    "signum_crucis",
    "aqua_benedicta",
    "blessing",
    "holy_smite",
  ],
  thief: [
    "envenom",
    "sand_attack",
    "hiding",
    "throw_stone",
    "poison_bomb",
    "shadowstep",
    "fan_of_knives",
    "caltrops",
  ],
  merchant: [
    "mammonite",
    "cart_revolution",
    "zeny_rain",
    "cart_rush",
    "vending",
    "crazy_uproar",
    "enlarge_weight",
  ],
  taekwon: ["tornado_kick", "heel_drop", "roundhouse", "counter_kick", "sprint"],
  ninja: ["shuriken", "kunai", "huuma", "flaming_petals", "lightning_strike"],
  gunslinger: ["triple_action", "rapid_shower", "spread_attack", "desperado", "ground_drift", "tracking"],
};
function PQ(t, e, a = 1) {
  var r;
  const o = Kf[t];
  if (!o) return "";
  const s = VP(((r = Tp[t]) == null ? undefined : r.call(Tp, a)) ?? GP[o[0]], o[0], e),
    n = py[t] ? Math.max(0, s + UP(py[t], o[0], e)) : s;
  return n > 0 ? translate("Casteo") + " " + formatDecimal(n, 1) + " s" : translate("Casteo instantáneo");
}
function kQ(t, e = []) {
  const a = [
    ...Wd(t).flatMap((o) => XT[o] ?? []),
    ...e.filter((o) => {
      var s;
      return (s = SKILLS[o]) == null ? undefined : s.create;
    }),
  ];
  return [...new Set(a)].map((o) => ({ id: o, max: SKILLS[o].maxLevel }));
}
const Dp = {};
const iK = new Set(["frost_diver"]);
const lK = (t) => {
  var a;
  const e = SKILLS[t];
  return (
    !!(e != null && e.create) &&
    !iK.has(t) &&
    e.type !== "buff" &&
    e.type !== "control" &&
    !!((a = e.tags) != null && a.some((o) => o === "physical" || o === "magic" || o === "hybrid"))
  );
};
P8({
  name: (t) => {
    var e;
    return ((e = SKILLS[t]) == null ? undefined : e.name) ?? t;
  },
  damaging: (t) => [...new Set(t.flatMap((e) => [...(XT[e] ?? []), ...(Dp[e] ?? [])]))].filter(lK),
  needsShield: (t) => {
    var e;
    return !!((e = SKILLS[t]) != null && e.needsShield);
  },
  weapons: (t) => {
    var e;
    return (e = SKILLS[t]) == null ? undefined : e.weapons;
  },
});
function TQ() {
  return {
    dmg: 0,
    cd: 0,
    count: 0,
    cast: 0,
    double: 0,
    bolts: 0,
    targets: 0,
    area: 0,
    areaRun: 0,
    reach: 0,
    pierce: 0,
    speed: 0,
    duration: 0,
    splash: 0,
    splashR: 0,
    cone: 0,
    hit: {},
  };
}
function zQ(t, e) {
  return {
    dmg: t.dmg + e.dmg,
    cd: t.cd + e.cd,
    count: t.count + e.count,
    cast: t.cast + e.cast,
    double: t.double + e.double,
    bolts: t.bolts + e.bolts,
    targets: t.targets + e.targets,
    area: t.area + e.area,
    areaRun: t.areaRun + e.areaRun,
    reach: t.reach + e.reach,
    pierce: t.pierce + e.pierce,
    speed: t.speed + e.speed,
    duration: t.duration + e.duration,
    splash: t.splash + e.splash,
    splashR: Math.max(t.splashR, e.splashR),
    cone: t.cone + e.cone,
    hit: mergeSkillCfg(t.hit, e.hit),
  };
}

export { Dp as Dp_2, PQ, TQ, XT, kQ, zQ };
