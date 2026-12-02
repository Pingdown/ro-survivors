import { Ku, _f_2 as _f } from "../config/preferencias.js";
import { vP } from "./monstros.js";
import {
  CP,
  Cs,
  ITEMS,
  Sn_2 as Sn,
  areaBonus,
  armorBonus,
  bossUndeadBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  defineItem,
  fleeBonus,
  g1_2 as g1,
  hasteBonus,
  im,
  lc,
  maxHpBonus,
  moveSpeedBonus,
  nc,
  nm,
  nn_2 as nn,
  projSpeedBonus,
  ps_2 as ps,
  regenBonus,
  rm,
  v1,
  wl,
  wn,
} from "./itens.js";

function defineBaseItem(t, e, a, o, s = {}) {
  if (ITEMS[t]) {
    Object.assign(ITEMS[t], { base: o, bonuses: [] });
  } else {
    defineItem(t, e, a, [], { base: o, ...s });
  }
}
defineBaseItem(
  1105,
  "weapon",
  4,
  { atk: 39, matk: 0, def: 0, wlv: 1, elv: 2 },
  { jobs: ["merchant", "swordsman", "thief"], wtype: "검" },
);
defineBaseItem(
  1108,
  "weapon",
  4,
  { atk: 53, matk: 0, def: 0, wlv: 1, elv: 2 },
  { jobs: ["merchant", "swordsman", "thief"], wtype: "검" },
);
defineBaseItem(
  1202,
  "weapon",
  4,
  { atk: 17, matk: 0, def: 0, wlv: 1, elv: 1 },
  { jobs: ["archer", "mage", "merchant", "ninja", "swordsman", "thief"], wtype: "단검" },
);
defineBaseItem(
  1208,
  "weapon",
  4,
  { atk: 43, matk: 0, def: 0, wlv: 1, elv: 1 },
  { jobs: ["archer", "mage", "merchant", "ninja", "swordsman", "thief"], wtype: "단검" },
);
defineBaseItem(
  1302,
  "weapon",
  4,
  { atk: 38, matk: 0, def: 0, wlv: 1, elv: 3 },
  { jobs: ["merchant", "swordsman"], wtype: "도끼" },
);
defineBaseItem(
  1402,
  "weapon",
  4,
  { atk: 28, matk: 0, def: 0, wlv: 1, elv: 4 },
  { jobs: ["swordsman"], wtype: "창" },
);
defineBaseItem(
  1502,
  "weapon",
  4,
  { atk: 23, matk: 0, def: 0, wlv: 1, elv: 2 },
  { jobs: ["acolyte", "merchant", "swordsman"], wtype: "클럽" },
);
defineBaseItem(
  1524,
  "weapon",
  1,
  { atk: 110, matk: 0, def: 0, wlv: 4, elv: 40 },
  { jobs: ["acolyte"], wtype: "클럽" },
);
defineBaseItem(
  1602,
  "weapon",
  4,
  { atk: 15, matk: 30, def: 0, wlv: 1, elv: 1 },
  { jobs: ["acolyte", "mage"], wtype: "롯드" },
);
defineBaseItem(
  1702,
  "weapon",
  4,
  { atk: 15, matk: 0, def: 0, wlv: 1, elv: 4 },
  { jobs: ["archer", "thief"], wtype: "활" },
);
defineBaseItem(
  13011,
  "weapon",
  3,
  { atk: 50, matk: 50, def: 0, wlv: 1, elv: 12 },
  { jobs: ["ninja"], wtype: "단검" },
);
defineBaseItem(
  1104,
  "weapon",
  3,
  { atk: 39, matk: 0, def: 0, wlv: 1, elv: 2 },
  { jobs: ["merchant", "swordsman", "thief"], wtype: "검" },
);
defineBaseItem(
  1117,
  "weapon",
  4,
  { atk: 60, matk: 0, def: 0, wlv: 1, elv: 4 },
  { jobs: ["swordsman"], wtype: "양손검" },
);
defineBaseItem(
  1125,
  "weapon",
  3,
  { atk: 100, matk: 0, def: 0, wlv: 2, elv: 14 },
  { jobs: ["merchant", "swordsman", "thief"], wtype: "검" },
);
defineBaseItem(
  1127,
  "weapon",
  3,
  { atk: 115, matk: 0, def: 0, wlv: 3, elv: 27 },
  { jobs: ["merchant", "swordsman", "thief"], wtype: "검" },
);
defineBaseItem(
  1128,
  "weapon",
  2,
  { atk: 120, matk: 0, def: 0, wlv: 3, elv: 27 },
  { jobs: ["merchant", "swordsman", "thief"], wtype: "검" },
);
defineBaseItem(
  1135,
  "weapon",
  0,
  { atk: 150, matk: 0, def: 0, wlv: 4, elv: 40 },
  { jobs: ["merchant", "swordsman", "thief"], wtype: "검" },
);
defineBaseItem(
  1189,
  "weapon",
  3,
  { atk: 200, matk: 0, def: 0, wlv: 2, elv: 50 },
  { jobs: ["swordsman"], wtype: "양손검" },
);
defineBaseItem(
  1258,
  "weapon",
  0,
  { atk: 105, matk: 0, def: 0, wlv: 3, elv: 55 },
  { jobs: ["thief"], wtype: "단검" },
);
defineBaseItem(1207, "weapon", 2, { atk: 43, matk: 0, def: 0, wlv: 1, elv: 1 });
defineBaseItem(1408, "weapon", 2, { atk: 60, matk: 0, def: 0, wlv: 1, elv: 4 });
defineBaseItem(1613, "weapon", 0, { atk: 130, matk: 100, def: 0, wlv: 3, elv: 24 });
defineBaseItem(1133, "weapon", 0, { atk: 100, matk: 0, def: 0, wlv: 4, elv: 40 });
defineBaseItem(
  1517,
  "weapon",
  1,
  { atk: 130, matk: 0, def: 0, wlv: 3, elv: 27 },
  { jobs: ["acolyte", "merchant"], wtype: "클럽" },
);
defineBaseItem(
  13046,
  "weapon",
  3,
  { atk: 110, matk: 0, def: 0, wlv: 2, elv: 50 },
  { jobs: ["thief"], wtype: "단검" },
);
defineBaseItem(
  1477,
  "weapon",
  0,
  { atk: 170, matk: 0, def: 0, wlv: 4, elv: 75 },
  { jobs: ["swordsman"], wtype: "양손창" },
);
defineBaseItem(
  1234,
  "weapon",
  0,
  { atk: 50, matk: 0, def: 0, wlv: 4, elv: 36 },
  { jobs: ["thief", "ninja"], wtype: "단검" },
);
defineBaseItem(
  1525,
  "weapon",
  0,
  { atk: 135, matk: 0, def: 0, wlv: 4, elv: 40 },
  { jobs: ["acolyte"], wtype: "클럽" },
);
defineBaseItem(
  1648,
  "weapon",
  0,
  { atk: 30, matk: 170, def: 0, wlv: 4, elv: 50 },
  { jobs: ["mage"], wtype: "롯드" },
);
defineBaseItem(2213, "head_top", 0, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2220, "head_top", 0, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2221, "head_top", 1, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2226, "head_top", 0, { atk: 0, matk: 0, def: 4 });
defineBaseItem(2207, "head_top", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(2272, "head_top", 0, { atk: 0, matk: 0, def: 1 });
defineBaseItem(2289, "head_top", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(2254, "head_top", 0, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2255, "head_top", 0, { atk: 0, matk: 0, def: 3 });
defineBaseItem(2282, "head_top", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(2268, "head_low", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(2248, "head_top", 0, { atk: 0, matk: 0, def: 3 });
defineBaseItem(2308, "armor", 1, { atk: 0, matk: 0, def: 4 });
defineBaseItem(2329, "armor", 1, { atk: 0, matk: 0, def: 4 }, { jobs: ["swordsman", "merchant"] });
defineBaseItem(2324, "armor", 1, { atk: 0, matk: 0, def: 4 }, { jobs: ["acolyte"] });
defineBaseItem(2211, "head_top", 0, { atk: 0, matk: 0, def: 1 });
defineBaseItem(5019, "head_top", 0, { atk: 0, matk: 0, def: 5 });
defineBaseItem(2333, "armor", 1, { atk: 0, matk: 0, def: 4 }, { jobs: ["mage"] });
defineBaseItem(2336, "armor", 1, { atk: 0, matk: 0, def: 6 }, { jobs: ["thief", "ninja"] });
defineBaseItem(2102, "shield", 1, { atk: 0, matk: 0, def: 3 });
defineBaseItem(2116, "shield", 1, { atk: 0, matk: 0, def: 3, elv: 20 });
defineBaseItem(2209, "head_top", 1, { atk: 0, matk: 0, def: 1 });
defineBaseItem(2246, "head_top", 0, { atk: 0, matk: 0, def: 5, elv: 40 });
defineBaseItem(2247, "head_top", 0, { atk: 0, matk: 0, def: 3 });
defineBaseItem(2250, "head_top", 0, { atk: 0, matk: 0, def: 1 });
defineBaseItem(2257, "head_top", 0, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2298, "head_top", 0, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2262, "head_low", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(2303, "armor", 0, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2304, "armor", 1, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2302, "armor", 1, { atk: 0, matk: 0, def: 1 });
defineBaseItem(2306, "armor", 1, { atk: 0, matk: 0, def: 3 });
defineBaseItem(2355, "armor", 1, { atk: 0, matk: 0, def: 4, elv: 40 });
defineBaseItem(2420, "shoes", 1, { atk: 0, matk: 0, def: 2, elv: 25 });
defineBaseItem(2610, "acc", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(2244, "head_top", 0, { atk: 0, matk: 0, def: 1 });
defineBaseItem(2245, "head_top", 0, { atk: 0, matk: 0, def: 3 });
defineBaseItem(
  1405,
  "weapon",
  3,
  { atk: 44, matk: 0, def: 0, wlv: 1, elv: 4 },
  { jobs: ["swordsman"], wtype: "창" },
);
defineBaseItem(
  1460,
  "weapon",
  2,
  { atk: 150, matk: 0, def: 0, wlv: 3, elv: 33 },
  { jobs: ["swordsman"], wtype: "양손창" },
);
defineBaseItem(2205, "head_mid", 0, { atk: 0, matk: 0, def: 1 });
defineBaseItem(
  1505,
  "weapon",
  4,
  { atk: 37, matk: 0, def: 0, wlv: 1, elv: 2 },
  { jobs: ["acolyte", "merchant", "swordsman"], wtype: "클럽" },
);
defineBaseItem(
  1708,
  "weapon",
  3,
  { atk: 50, matk: 0, def: 0, wlv: 2, elv: 18 },
  { jobs: ["archer", "thief"], wtype: "활" },
);
defineBaseItem(
  1214,
  "weapon",
  3,
  { atk: 73, matk: 0, def: 0, wlv: 2, elv: 12 },
  { jobs: ["archer", "mage", "merchant", "ninja", "swordsman", "thief"], wtype: "단검" },
);
defineBaseItem(1216, "weapon", 2, { atk: 87, matk: 0, def: 0, wlv: 2, elv: 12 });
defineBaseItem(
  1217,
  "weapon",
  3,
  { atk: 87, matk: 0, def: 0, wlv: 2, elv: 12 },
  { jobs: ["archer", "mage", "merchant", "ninja", "swordsman", "thief"], wtype: "단검" },
);
defineBaseItem(1219, "weapon", 2, { atk: 105, matk: 0, def: 0, wlv: 3, elv: 24 });
defineBaseItem(
  1220,
  "weapon",
  3,
  { atk: 105, matk: 0, def: 0, wlv: 3, elv: 24 },
  { jobs: ["archer", "mage", "merchant", "ninja", "swordsman", "thief"], wtype: "단검" },
);
defineBaseItem(2264, "head_top", 0, { atk: 0, matk: 0, def: 5 });
defineBaseItem(5046, "head_top", 0, { atk: 0, matk: 0, def: 5 });
defineBaseItem(2277, "head_top", 0, { atk: 0, matk: 0, def: 2 }, { jobs: ["acolyte"] });
defineBaseItem(5008, "head_top", 0, { atk: 0, matk: 0, def: 1 });
defineBaseItem(2274, "head_top", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(2305, "armor", 0, { atk: 0, matk: 0, def: 3 });
defineBaseItem(2337, "armor", 0, { atk: 0, matk: 0, def: 7, elv: 50 }, { jobs: ["thief", "ninja"] });
defineBaseItem(2504, "garment", 1, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2404, "shoes", 1, { atk: 0, matk: 0, def: 2 });
defineBaseItem(
  2406,
  "shoes",
  1,
  { atk: 0, matk: 0, def: 4 },
  { jobs: ["swordsman", "archer", "thief", "merchant", "taekwon", "gunslinger"] },
);
defineBaseItem(2609, "acc", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(2503, "garment", 1, { atk: 0, matk: 0, def: 1 });
defineBaseItem(2405, "shoes", 1, { atk: 0, matk: 0, def: 4 });
defineBaseItem(1604, "weapon", 2, { atk: 25, matk: 15, def: 0, wlv: 1, elv: 1 });
defineBaseItem(2607, "acc", 1, { atk: 0, matk: 0, def: 0 });
defineBaseItem(1704, "weapon", 2, { atk: 29, matk: 0, def: 0, wlv: 1, elv: 4 });
defineBaseItem(13104, "weapon", 1, { atk: 50, matk: 0, def: 0, wlv: 1, elv: 1 });
defineBaseItem(2201, "head_mid", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(1610, "weapon", 1, { atk: 35, matk: 45, def: 0, wlv: 3, elv: 24 });
defineBaseItem(2103, "shield", 1, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2505, "garment", 1, { atk: 0, matk: 0, def: 4 });
defineBaseItem(2605, "acc", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(1304, "weapon", 0, { atk: 75, matk: 0, def: 0, wlv: 3, elv: 24 });
defineBaseItem(2212, "head_mid", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(2608, "acc", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(1351, "weapon", 2, { atk: 80, matk: 0, def: 0, wlv: 2, elv: 14 });
defineBaseItem(13151, "weapon", 1, { atk: 40, matk: 0, def: 0, wlv: 2, elv: 1 });
defineBaseItem(2107, "shield", 1, { atk: 0, matk: 0, def: 4 });
defineBaseItem(
  1110,
  "weapon",
  2,
  { atk: 70, matk: 0, def: 0, wlv: 2, elv: 14 },
  { jobs: ["swordsman", "thief"], wtype: "검" },
);
defineBaseItem(
  1152,
  "weapon",
  3,
  { atk: 90, matk: 0, def: 0, wlv: 2, elv: 18 },
  { jobs: ["swordsman"], wtype: "양손검" },
);
defineBaseItem(
  1407,
  "weapon",
  3,
  { atk: 60, matk: 0, def: 0, wlv: 1, elv: 4 },
  { jobs: ["swordsman"], wtype: "창" },
);
defineBaseItem(
  1309,
  "weapon",
  4,
  { atk: 75, matk: 0, def: 0, wlv: 3, elv: 3 },
  { jobs: ["merchant", "swordsman"], wtype: "도끼" },
);
defineBaseItem(
  1355,
  "weapon",
  3,
  { atk: 120, matk: 0, def: 0, wlv: 2, elv: 16 },
  { jobs: ["merchant"], wtype: "양손도끼" },
);
defineBaseItem(2104, "shield", 1, { atk: 0, matk: 0, def: 4 });
defineBaseItem(
  1511,
  "weapon",
  3,
  { atk: 69, matk: 0, def: 0, wlv: 2, elv: 14 },
  { jobs: ["acolyte", "merchant"], wtype: "클럽" },
);
defineBaseItem(
  1210,
  "weapon",
  2,
  { atk: 59, matk: 0, def: 0, wlv: 2, elv: 12 },
  { jobs: ["thief"], wtype: "단검" },
);
defineBaseItem(
  1607,
  "weapon",
  2,
  { atk: 40, matk: 70, def: 0, wlv: 2, elv: 12 },
  { jobs: ["mage", "acolyte"], wtype: "롯드" },
);
defineBaseItem(
  1711,
  "weapon",
  3,
  { atk: 65, matk: 0, def: 0, wlv: 2, elv: 18 },
  { jobs: ["archer"], wtype: "활" },
);
defineBaseItem(
  13007,
  "weapon",
  0,
  { atk: 70, matk: 0, def: 0, wlv: 2, elv: 35 },
  { jobs: ["ninja"], wtype: "단검" },
);
defineBaseItem(
  13150,
  "weapon",
  3,
  { atk: 50, matk: 0, def: 0, wlv: 1, elv: 1 },
  { jobs: ["gunslinger"], wtype: "라이플" },
);
defineBaseItem(1806, "weapon", 3, { atk: 65, matk: 0, def: 0, wlv: 2, elv: 12 }, { jobs: ["taekwon"] });
defineBaseItem(2502, "garment", 1, { atk: 0, matk: 0, def: 1 });
defineBaseItem(2402, "shoes", 1, { atk: 0, matk: 0, def: 1 });
defineBaseItem(2253, "head_top", 0, { atk: 0, matk: 0, def: 1 });
defineBaseItem(
  13006,
  "weapon",
  0,
  { atk: 150, matk: 0, def: 0, wlv: 3, elv: 65 },
  { jobs: ["ninja"], wtype: "단검" },
);
defineBaseItem(5010, "head_top", 0, { atk: 0, matk: 0, def: 3 });
defineBaseItem(2275, "head_top", 0, { atk: 0, matk: 0, def: 2 });
defineBaseItem(5087, "head_mid", 0, { atk: 0, matk: 0, def: 1 });
defineBaseItem(5088, "head_mid", 0, { atk: 0, matk: 0, def: 1 });
defineBaseItem(5089, "head_mid", 0, { atk: 0, matk: 0, def: 1 });
defineBaseItem(5090, "head_mid", 0, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2263, "head_mid", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(5113, "head_low", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(
  1508,
  "weapon",
  3,
  { atk: 54, matk: 0, def: 0, wlv: 2, elv: 14 },
  { jobs: ["acolyte", "merchant", "swordsman"], wtype: "클럽" },
);
defineBaseItem(1513, "weapon", 1, { atk: 110, matk: 0, def: 0, wlv: 3, elv: 27 });
defineBaseItem(
  1158,
  "weapon",
  2,
  { atk: 160, matk: 0, def: 0, wlv: 3, elv: 33 },
  { jobs: ["swordsman"], wtype: "양손검" },
);
defineBaseItem(
  1416,
  "weapon",
  0,
  { atk: 100, matk: 0, def: 0, wlv: 4, elv: 48 },
  { jobs: ["swordsman"], wtype: "창" },
);
defineBaseItem(
  1452,
  "weapon",
  3,
  { atk: 84, matk: 0, def: 0, wlv: 2, elv: 18 },
  { jobs: ["swordsman"], wtype: "양손창" },
);
defineBaseItem(2276, "head_mid", 0, { atk: 0, matk: 0, def: 2 });
defineBaseItem(2604, "acc", 0, { atk: 0, matk: 0, def: 0 });
defineBaseItem(2265, "head_low", 0, { atk: 0, matk: 0, def: 0 });
const y1 = "faroles";
const UO = (t, e) => (ITEMS[e] = { ...ITEMS[t], id: e, look: t, season: y1 });
for (const [t, e] of [
  [1117, 1118],
  [1133, 13435],
  [1207, 1209],
  [1214, 1213],
  [1216, 1218],
  [1219, 1221],
  [1258, 1277],
  [1351, 1352],
  [1408, 1409],
  [1460, 1461],
  [1477, 1479],
  [1505, 1506],
  [1517, 1518],
  [1610, 1612],
  [1648, 1663],
  [1708, 1707],
  [1711, 1710],
  [13151, 13152],
  [2107, 2108],
  [2226, 2227],
  [2264, 5167],
  [2324, 2323],
  [2329, 2328],
  [2337, 2359],
  [2404, 2403],
  [2505, 2506],
  [2509, 20813],
  [2603, 2623],
  [2605, 2625],
  [2608, 2626],
  [2609, 2715],
])
  UO(t, e);
const defineSeasonCard = (t, e, a, o = {}) => defineBaseItem(t, e, 0, a, { season: y1, ...o });
const WO = ["archer", "mage", "merchant", "ninja", "swordsman", "thief"];
defineSeasonCard(
  13420,
  "weapon",
  { atk: 160, matk: 0, def: 0, wlv: 4, elv: 70 },
  { jobs: ["merchant", "swordsman", "thief"], wtype: "검" },
);
defineSeasonCard(
  1166,
  "weapon",
  { atk: 150, matk: 0, def: 0, wlv: 4, elv: 48 },
  { jobs: ["swordsman"], wtype: "양손검" },
);
defineSeasonCard(
  13030,
  "weapon",
  { atk: 110, matk: 0, def: 0, wlv: 4, elv: 60 },
  { jobs: WO, wtype: "단검" },
);
defineSeasonCard(
  1724,
  "weapon",
  { atk: 100, matk: 0, def: 0, wlv: 4, elv: 60 },
  { jobs: ["archer", "thief"], wtype: "활" },
);
defineSeasonCard(2322, "armor", { atk: 0, matk: 0, def: 3 });
defineSeasonCard(2399, "armor", { atk: 0, matk: 0, def: 4 });
defineSeasonCard(2526, "garment", { atk: 0, matk: 0, def: 3 });
defineSeasonCard(2527, "garment", { atk: 0, matk: 0, def: 3 });
defineSeasonCard(2553, "garment", { atk: 0, matk: 0, def: 3 });
defineSeasonCard(2700, "acc", { atk: 0, matk: 0, def: 0 });
defineSeasonCard(2708, "acc", { atk: 0, matk: 0, def: 0 });
defineSeasonCard(2666, "acc", { atk: 0, matk: 0, def: 0 });
defineSeasonCard(2986, "acc", { atk: 0, matk: 0, def: 1 });
defineSeasonCard(28560, "acc", { atk: 0, matk: 0, def: 0 });
defineSeasonCard(18713, "head_top", { atk: 0, matk: 0, def: 4 });
defineSeasonCard(18753, "head_top", { atk: 0, matk: 0, def: 4 });
defineSeasonCard(18893, "head_top", { atk: 0, matk: 0, def: 4 });
defineSeasonCard(18725, "head_top", { atk: 0, matk: 0, def: 5 });
defineSeasonCard(18677, "head_low", { atk: 0, matk: 0, def: 0 });
Object.values(ITEMS)
  .filter((value) => value.season === y1)
  .map((value) => value.id);
const KO = {
  swordsman: [1110, 1152, 1407, 2104],
  merchant: [1309, 1355, 2104],
  thief: [1210, 1110],
  mage: [1607],
  acolyte: [1607, 1511],
  archer: [1711],
  ninja: [13007],
  gunslinger: [13150],
  taekwon: [1806],
};
const KX = {
  swordsman: [1101, 2101, 2301],
  mage: [1601, 2301],
  archer: [1701, 2301],
  acolyte: [1501, 2301],
  thief: [1201, 2301],
  merchant: [1301, 2301],
  taekwon: [2301],
  ninja: [1201, 2301],
  gunslinger: [13101, 2301],
};
const $O = { archer: "arco", hunter: "arco", gunslinger: "arma de fuego" };
const CARDS = {};
function defineCard(t, e, a, o, s) {
  CARDS[t] = { id: t, monster: e, compound: a, tier: o, bonuses: s };
}
defineCard(4001, "poring", "armor", 1, [fleeBonus(0.03), critBonus(0.02)]);
defineCard(4006, "lunatic", "garment", 1, [critBonus(0.03), fleeBonus(0.02)]);
defineCard(4002, "fabre", "armor", 1, [maxHpBonus(30)]);
defineCard(4004, "drops", "accessory", 1, [projSpeedBonus(0.06), damageBonus(0.03)]);
defineCard(4009, "chonchon", "garment", 1, [moveSpeedBonus(0.05)]);
defineCard(4021, "rocker", "accessory", 1, [damageBonus(0.04)]);
defineCard(4010, "willow", "headgear", 2, [hasteBonus(0.05)]);
defineCard(4015, "condor", "accessory", 1, [fleeBonus(0.05)]);
defineCard(4022, "spore", "armor", 2, [armorBonus(2)]);
defineCard(4033, "poporing", "headgear", 2, [regenBonus(0.5)]);
defineCard(4017, "savage_babe", "weapon", 1, [nn(0.05)]);
defineCard(4044, "smokie", "accessory", 2, [nc(0.12), moveSpeedBonus(0.03)]);
defineCard(4029, "wolf", "weapon", 2, [damageBonus(0.03), critBonus(0.02)]);
defineCard(4066, "orc_warrior", "shield", 2, [damageReductionBonus(0.08)]);
defineCard(4060, "goblin", "weapon", 3, [damageBonus(0.08)]);
defineCard(4091, "kobold", "weapon", 3, [critBonus(0.05)]);
defineCard(4038, "zombie", "armor", 2, [regenBonus(1)]);
defineCard(4085, "orc_skeleton", "weapon", 3, [bossUndeadBonus(0.12)]);
defineCard(4054, "angeling", "armor", 2, [maxHpBonus(60), armorBonus(2)]);
defineCard(4174, "deviling", "garment", 2, [damageReductionBonus(0.12)]);
defineCard(4047, "ghostring", "armor", 1, [fleeBonus(0.12), regenBonus(-0.5)]);
defineCard(4123, "eddga", "shoes", 2, [moveSpeedBonus(0.12), armorBonus(2)]);
defineCard(4143, "orc_hero", "headgear", 3, [armorBonus(3), maxHpBonus(40)]);
defineCard(4144, "osiris", "accessory", 3, [CP(1)]);
defineCard(4147, "baphomet", "weapon", 1, [areaBonus(0.2), damageBonus(0.1)]);
for (const [key, value] of Object.entries(Ku)) {
  const a = CARDS[value];
  defineCard(Number(key), a.monster, a.compound, a.tier, a.bonuses);
}
for (const [key, value] of Object.entries(_f)) {
  const a = CARDS[Ku[value]];
  defineCard(Number(key), a.monster, a.compound, a.tier, []);
}
defineCard(4003, "pupa", "armor", 1, [maxHpBonus(40)]);
defineCard(4008, "picky", "armor", 1, [damageBonus(0.03), maxHpBonus(10)]);
defineCard(4007, "peco_egg", "armor", 1, [damageReductionBonus(0.03)]);
defineCard(4012, "thief_bug_egg", "armor", 1, [maxHpBonus(25), armorBonus(1)]);
defineCard(4019, "hornet", "weapon", 1, [damageBonus(0.03), critBonus(0.01)]);
defineCard(4020, "familiar", "weapon", 1, [nn(0.03)]);
defineCard(4023, "baby_desert_wolf", "weapon", 1, [hasteBonus(0.03)]);
defineCard(4024, "plankton", "weapon", 1, [nn(0.04)]);
defineCard(4266, "eclipse", "garment", 1, [maxHpBonus(50), armorBonus(1)]);
defineCard(4211, "vocal", "headgear", 1, [moveSpeedBonus(0.06), fleeBonus(0.03)]);
defineCard(4197, "mastering", "accessory", 1, [fleeBonus(0.06), critBonus(0.03)]);
defineCard(4128, "golden_thief_bug", "shield", 1, [damageReductionBonus(0.15)]);
defineCard(4016, "thief_bug", "armor", 1, [fleeBonus(0.03)]);
defineCard(4026, "thief_bug_female", "weapon", 1, [critBonus(0.02), damageBonus(0.02)]);
defineCard(4014, "roda_frog", "armor", 1, [maxHpBonus(40)]);
defineCard(4040, "creamy", "accessory", 1, [moveSpeedBonus(0.04), fleeBonus(0.02)]);
defineCard(4030, "mandragora", "weapon", 1, [damageBonus(0.05)]);
defineCard(4306, "toad", "garment", 1, [fleeBonus(0.05)]);
defineCard(4179, "dragon_fly", "garment", 1, [rm(1), fleeBonus(0.02)]);
defineCard(4028, "tarou", "accessory", 1, [lc(2)]);
defineCard(4069, "drainliar", "weapon", 1, [damageBonus(0.05)]);
defineCard(4296, "cramp", "headgear", 1, [wn(0.12)]);
defineCard(4027, "kukre", "accessory", 1, [rm(2)]);
defineCard(4055, "marina", "weapon", 1, [nn(0.05), damageBonus(0.02)]);
defineCard(4035, "hydra", "weapon", 1, [damageBonus(0.05)]);
defineCard(4102, "whisper", "garment", 1, [fleeBonus(0.08), damageReductionBonus(-0.04)]);
defineCard(4314, "penomena", "shield", 1, [damageReductionBonus(0.06)]);
defineCard(4089, "sword_fish", "armor", 1, [armorBonus(1), damageReductionBonus(0.03)]);
defineCard(4073, "pirate_skel", "accessory", 1, [wn(0.15)]);
defineCard(4137, "drake", "weapon", 1, [ps(0.15), damageBonus(0.05)]);
defineCard(4049, "vadon", "weapon", 2, [damageBonus(0.05)]);
defineCard(4061, "cornutus", "armor", 2, [armorBonus(1), damageReductionBonus(0.03)]);
defineCard(4095, "marse", "garment", 2, [fleeBonus(0.05)]);
defineCard(4077, "phen", "accessory", 2, [hasteBonus(0.04)]);
defineCard(4093, "obeaune", "accessory", 2, [maxHpBonus(25)]);
defineCard(4084, "marine_sphere", "accessory", 2, [areaBonus(0.05)]);
defineCard(4199, "merman", "accessory", 2, [regenBonus(0.6)]);
defineCard(4125, "deviace", "weapon", 2, [damageBonus(0.06)]);
defineCard(4111, "strouf", "weapon", 2, [ps(0.08)]);
defineCard(4524, "king_dramoh", "headgear", 2, [lc(2)]);
defineCard(4525, "kraken", "garment", 2, [fleeBonus(0.08), critBonus(0.03)]);
defineCard(4037, "snake", "weapon", 2, [critBonus(0.03), damageBonus(0.02)]);
defineCard(4034, "worm_tail", "accessory", 2, [v1(2)]);
defineCard(4048, "poison_spore", "accessory", 2, [lc(2)]);
defineCard(4052, "elder_willow", "headgear", 2, [im(2)]);
defineCard(4074, "bigfoot", "shield", 2, [damageReductionBonus(0.03)]);
defineCard(4098, "dokebi", "armor", 2, [fleeBonus(0.04), moveSpeedBonus(0.02)]);
defineCard(4159, "nine_tail", "garment", 2, [rm(2), fleeBonus(0.025)]);
defineCard(4283, "greatest_general", "accessory", 2, [maxHpBonus(30), armorBonus(1)]);
defineCard(4178, "dragon_tail", "garment", 2, [moveSpeedBonus(0.04)]);
defineCard(4183, "vagabond_wolf", "garment", 2, [lc(1), damageBonus(0.04)]);
defineCard(4131, "moonlight", "shoes", 2, [moveSpeedBonus(0.08), nm(0.6)]);
defineCard(4025, "skeleton", "weapon", 2, [damageBonus(0.04), nn(0.02)]);
defineCard(4094, "skel_archer", "weapon", 2, [critBonus(0.02), critDamageBonus(0.05)]);
defineCard(4086, "skel_soldier", "weapon", 2, [critBonus(0.05)]);
defineCard(4090, "munak", "shield", 2, [armorBonus(2)]);
defineCard(4212, "bon_gun", "accessory", 2, [g1(2)]);
defineCard(4100, "sohee", "shoes", 2, [hasteBonus(0.04), maxHpBonus(15)]);
defineCard(4103, "horong", "accessory", 2, [areaBonus(0.04)]);
defineCard(4221, "skeleton_general", "shoes", 2, [moveSpeedBonus(0.06), bossUndeadBonus(0.05)]);
defineCard(4290, "cat_o_nine_tail", "shoes", 2, [maxHpBonus(50), regenBonus(0.5)]);
defineCard(4328, "hyegun", "garment", 2, [damageReductionBonus(0.06), fleeBonus(0.03)]);
defineCard(4041, "coco", "headgear", 3, [armorBonus(1), maxHpBonus(20)]);
defineCard(4118, "petite", "weapon", 3, [damageBonus(0.05)]);
defineCard(4120, "petite_sky", "shield", 3, [damageReductionBonus(0.04)]);
defineCard(4080, "flora", "weapon", 3, [damageBonus(0.05)]);
defineCard(4075, "argos", "shield", 3, [armorBonus(1), damageReductionBonus(0.02)]);
defineCard(4114, "argiope", "armor", 3, [armorBonus(1), maxHpBonus(25)]);
defineCard(4292, "kobold_archer", "weapon", 3, [critBonus(0.02), critDamageBonus(0.1)]);
defineCard(4291, "kobold_leader", "weapon", 3, [damageBonus(0.08), critBonus(0.03)]);
defineCard(95061, "goblin_1", "weapon", 3, [critBonus(0.04), critDamageBonus(0.08)]);
defineCard(95062, "goblin_2", "armor", 3, [maxHpBonus(30)]);
defineCard(95063, "goblin_3", "shoes", 3, [moveSpeedBonus(0.05)]);
defineCard(95064, "goblin_4", "shield", 3, [damageReductionBonus(0.03)]);
defineCard(95065, "goblin_5", "garment", 3, [fleeBonus(0.03)]);
defineCard(95092, "kobold_2", "headgear", 3, [hasteBonus(0.05)]);
defineCard(95093, "kobold_3", "accessory", 3, [damageBonus(0.05)]);
defineCard(4157, "goblin_archer", "weapon", 3, [critBonus(0.02), critDamageBonus(0.1)]);
defineCard(4156, "goblin_steam", "weapon", 3, [critBonus(0.02), critDamageBonus(0.1)]);
defineCard(4155, "goblin_leader", "weapon", 3, [damageBonus(0.08), critBonus(0.03)]);
defineCard(300297, "goblin_king", "shoes", 3, [damageBonus(0.1)]);
defineCard(4195, "leaf_cat", "armor", 2, [damageReductionBonus(0.05)]);
defineCard(4172, "the_paper", "weapon", 2, [critDamageBonus(0.2)]);
defineCard(4287, "kapha", "garment", 2, [damageReductionBonus(0.04), maxHpBonus(30)]);
defineCard(4225, "stone_shooter", "accessory", 2, [damageBonus(0.05)]);
defineCard(4239, "iron_fist", "weapon", 2, [Sn(0.08)]);
defineCard(4210, "wanderer", "shoes", 2, [fleeBonus(0.06), moveSpeedBonus(0.04)]);
defineCard(4259, "wooden_golem", "armor", 2, [armorBonus(2), regenBonus(1)]);
defineCard(4227, "spring_rabbit", "accessory", 2, [wl(0.5)]);
defineCard(4217, "live_peach_tree", "headgear", 2, [regenBonus(1.2)]);
defineCard(4372, "bacsojin", "headgear", 2, [Cs(0.08), regenBonus(1)]);
defineCard(4330, "dark_snake_lord", "headgear", 1, [im(3), hasteBonus(0.06)]);
const MONSTER_CARD = Object.fromEntries(
  Object.values(CARDS)
    .filter((value) => !Ku[value.id] && !_f[value.id])
    .map((value) => [value.monster, value.id]),
);
MONSTER_CARD.kobold_axe = 4091;
MONSTER_CARD.kobold_mace = 95092;
MONSTER_CARD.kobold_hammer = 95093;
MONSTER_CARD.gef_dragon_fly = 4179;
MONSTER_CARD.gef_argiope = 4114;
MONSTER_CARD.goblin_king_t = 300297;
for (const t of vP) {
  if (MONSTER_CARD[t]) {
    MONSTER_CARD[`${t}_t`] = MONSTER_CARD[t];
  }
}

export { $O as $O_2, CARDS, KO as KO_2, KX, MONSTER_CARD };
