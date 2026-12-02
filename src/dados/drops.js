import { EQUIP_VISUAL_SLOTS, HEADGEAR } from "./fases-e-save.js";
import { ITEMS, defineItem } from "./itens.js";
import { KO_2 as KO } from "./cartas.js";

const DROP_TABLES = {
  poring: [
    { id: 1202, rate: 100 },
    { id: 2102, rate: 2 },
  ],
  lunatic: [{ id: 2262, rate: 4 }],
  fabre: [{ id: 1502, rate: 80 }],
  pupa: [{ id: 2102, rate: 2 }],
  drops: [{ id: 1602, rate: 80 }],
  picky: [{ id: 2302, rate: 150 }],
  peco_egg: [{ id: 2102, rate: 2 }],
  condor: [{ id: 1702, rate: 150 }],
  savage_babe: [{ id: 1302, rate: 100 }],
  hornet: [{ id: 1208, rate: 15 }],
  thief_bug_egg: [{ id: 2102, rate: 2 }],
  baby_desert_wolf: [
    { id: 2306, rate: 80 },
    { id: 13011, rate: 5 },
  ],
  rocker: [
    { id: 2298, rate: 4 },
    { id: 1402, rate: 80 },
  ],
  familiar: [
    { id: 1105, rate: 20 },
    { id: 2209, rate: 15 },
  ],
  eclipse: [
    { id: 2250, rate: 200 },
    { id: 2355, rate: 1e3 },
  ],
  vocal: [
    { id: 2247, rate: 50 },
    { id: 2420, rate: 1e3 },
  ],
  mastering: [
    { id: 5035, rate: 500 },
    { id: 2257, rate: 200 },
    { id: 2116, rate: 1e3 },
  ],
  creamy: [
    { id: 2321, rate: 10 },
    { id: 2207, rate: 2 },
  ],
  mandragora: [{ id: 1405, rate: 30 }],
  roda_frog: [{ id: 2424, rate: 15 }],
  toad: [
    { id: 2244, rate: 50 },
    { id: 2424, rate: 30 },
  ],
  dragon_fly: [
    { id: 2245, rate: 200 },
    { id: 2607, rate: 3e3 },
  ],
  tarou: [{ id: 2288, rate: 20 }],
  drainliar: [{ id: 2286, rate: 15 }],
  cramp: [{ id: 2616, rate: 10 }],
  plankton: [{ id: 2615, rate: 10 }],
  tarou_bite: [
    { id: 2292, rate: 150 },
    { id: 2627, rate: 100 },
    { id: 2620, rate: 50 },
  ],
  tarou_plague: [
    { id: 2292, rate: 150 },
    { id: 2627, rate: 100 },
    { id: 2620, rate: 50 },
  ],
  tarou_burrow: [
    { id: 2292, rate: 150 },
    { id: 2627, rate: 100 },
    { id: 2620, rate: 50 },
  ],
  thief_bug: [
    { id: 2303, rate: 120 },
    { id: 2304, rate: 80 },
  ],
  thief_bug_female: [{ id: 1108, rate: 15 }],
  golden_thief_bug: [
    { id: 1524, rate: 150 },
    { id: 2246, rate: 250 },
    { id: 2610, rate: 2e3 },
  ],
  kukre: [
    { id: 2503, rate: 80 },
    { id: 2405, rate: 40 },
  ],
  marina: [
    { id: 1604, rate: 60 },
    { id: 2607, rate: 30 },
  ],
  hydra: [
    { id: 1704, rate: 50 },
    { id: 13104, rate: 30 },
    { id: 2201, rate: 30 },
  ],
  whisper: [{ id: 2333, rate: 10 }],
  penomena: [
    { id: 2308, rate: 150 },
    { id: 2505, rate: 150 },
    { id: 2406, rate: 100 },
  ],
  sword_fish: [
    { id: 1117, rate: 25 },
    { id: 2257, rate: 2 },
  ],
  pirate_skel: [
    { id: 2211, rate: 250 },
    { id: 1104, rate: 250 },
    { id: 2287, rate: 15 },
  ],
  ghostring: [
    { id: 2274, rate: 100 },
    { id: 2336, rate: 50 },
  ],
  drake: [
    { id: 1125, rate: 950 },
    { id: 1127, rate: 600 },
    { id: 1128, rate: 400 },
    { id: 5019, rate: 350 },
    { id: 1135, rate: 150 },
    { id: 1189, rate: 100 },
  ],
  vadon: [{ id: 2104, rate: 10 }],
  cornutus: [{ id: 2102, rate: 15 }],
  marse: [{ id: 2205, rate: 20 }],
  obeaune: [{ id: 2607, rate: 20 }],
  phen: [{ id: 2424, rate: 15 }],
  marine_sphere: [{ id: 2605, rate: 5 }],
  merman: [
    { id: 1460, rate: 20 },
    { id: 2205, rate: 10 },
  ],
  deviace: [
    { id: 2205, rate: 300 },
    { id: 2424, rate: 150 },
    { id: 2505, rate: 100 },
  ],
  strouf: [
    { id: 1460, rate: 200 },
    { id: 2424, rate: 150 },
    { id: 2603, rate: 100 },
  ],
  king_dramoh: [
    { id: 2235, rate: 150 },
    { id: 2104, rate: 300 },
    { id: 2603, rate: 100 },
  ],
  kraken: [
    { id: 2205, rate: 500 },
    { id: 2509, rate: 250 },
    { id: 1460, rate: 200 },
    { id: 2235, rate: 100 },
  ],
  willow: [
    { id: 1610, rate: 50 },
    { id: 2103, rate: 60 },
  ],
  nine_tail: [
    { id: 2505, rate: 50 },
    { id: 2605, rate: 30 },
    { id: 1711, rate: 40 },
  ],
  spore: [{ id: 2220, rate: 40 }],
  poporing: [],
  snake: [{ id: 1117, rate: 15 }],
  worm_tail: [{ id: 1408, rate: 30 }],
  poison_spore: [{ id: 2221, rate: 20 }],
  wolf: [{ id: 2308, rate: 10 }],
  smokie: [{ id: 2213, rate: 1 }],
  elder_willow: [{ id: 2329, rate: 30 }],
  bigfoot: [{ id: 2289, rate: 5 }],
  greatest_general: [{ id: 2272, rate: 1 }],
  dokebi: [
    { id: 1517, rate: 2 },
    { id: 1613, rate: 1 },
  ],
  dragon_tail: [
    { id: 2207, rate: 8 },
    { id: 2226, rate: 2 },
  ],
  angeling: [
    { id: 2254, rate: 100 },
    { id: 2324, rate: 60 },
    { id: 2282, rate: 1 },
  ],
  deviling: [{ id: 2255, rate: 100 }],
  vagabond_wolf: [{ id: 2248, rate: 200 }],
  moonlight: [
    { id: 1525, rate: 150 },
    { id: 1234, rate: 100 },
    { id: 1648, rate: 100 },
    { id: 1477, rate: 50 },
  ],
  eddga: [
    { id: 2268, rate: 250 },
    { id: 1258, rate: 500 },
    { id: 1133, rate: 150 },
    { id: 13046, rate: 100 },
  ],
  zombie: [
    { id: 2212, rate: 30 },
    { id: 2608, rate: 30 },
  ],
  horong: [
    { id: 1351, rate: 40 },
    { id: 13151, rate: 30 },
    { id: 2107, rate: 20 },
  ],
  skeleton: [
    { id: 1505, rate: 80 },
    { id: 2609, rate: 30 },
  ],
  skel_archer: [
    { id: 1708, rate: 35 },
    { id: 2285, rate: 3 },
  ],
  skel_soldier: [
    { id: 1216, rate: 50 },
    { id: 1214, rate: 12 },
  ],
  munak: [
    { id: 2305, rate: 100 },
    { id: 2404, rate: 15 },
    { id: 2264, rate: 2 },
    { id: 2337, rate: 1 },
  ],
  bon_gun: [{ id: 5046, rate: 1 }],
  sohee: [
    { id: 2504, rate: 5 },
    { id: 2277, rate: 1 },
  ],
  skeleton_general: [
    { id: 1219, rate: 80 },
    { id: 1220, rate: 35 },
    { id: 2274, rate: 1 },
  ],
  cat_o_nine_tail: [
    { id: 1234, rate: 150 },
    { id: 5008, rate: 1 },
    { id: 2603, rate: 100 },
  ],
  hyegun: [{ id: 2406, rate: 1 }],
  coco: [
    { id: 2402, rate: 25 },
    { id: 2502, rate: 20 },
    { id: 2296, rate: 10 },
  ],
  petite: [
    { id: 1416, rate: 150 },
    { id: 2330, rate: 20 },
  ],
  petite_sky: [
    { id: 2276, rate: 5 },
    { id: 5012, rate: 3 },
  ],
  argos: [
    { id: 2329, rate: 15 },
    { id: 2406, rate: 5 },
    { id: 2321, rate: 5 },
  ],
  flora: [
    { id: 2253, rate: 3 },
    { id: 2291, rate: 3 },
  ],
  argiope: [
    { id: 2406, rate: 5 },
    { id: 2321, rate: 5 },
  ],
  kobold: [
    { id: 2104, rate: 5 },
    { id: 1416, rate: 2 },
  ],
  kobold_2: [
    { id: 2114, rate: 3 },
    { id: 1452, rate: 3 },
  ],
  kobold_3: [
    { id: 1355, rate: 5 },
    { id: 2316, rate: 3 },
  ],
  kobold_archer: [
    { id: 1718, rate: 5 },
    { id: 2604, rate: 3 },
  ],
  gef_dragon_fly: [
    { id: 2252, rate: 200 },
    { id: 2607, rate: 3e3 },
  ],
  gef_argiope: [
    { id: 2252, rate: 200 },
    { id: 2607, rate: 3e3 },
  ],
  kobold_axe: [
    { id: 5017, rate: 100 },
    { id: 1452, rate: 50 },
  ],
  kobold_hammer: [
    { id: 2260, rate: 100 },
    { id: 1355, rate: 50 },
  ],
  kobold_mace: [
    { id: 2110, rate: 100 },
    { id: 1513, rate: 50 },
  ],
  kobold_leader: [
    { id: 1416, rate: 6 },
    { id: 1613, rate: 2 },
  ],
  goblin_1: [
    { id: 2297, rate: 3 },
    { id: 1158, rate: 10 },
    { id: 2335, rate: 5 },
  ],
  goblin_2: [
    { id: 5010, rate: 3 },
    { id: 1158, rate: 10 },
    { id: 2297, rate: 3 },
    { id: 2314, rate: 3 },
  ],
  goblin_3: [
    { id: 2275, rate: 3 },
    { id: 5088, rate: 15 },
    { id: 2505, rate: 3 },
    { id: 2280, rate: 3 },
  ],
  goblin_4: [
    { id: 5087, rate: 15 },
    { id: 2263, rate: 3 },
    { id: 1508, rate: 10 },
    { id: 2314, rate: 3 },
    { id: 2251, rate: 3 },
  ],
  goblin_5: [
    { id: 1607, rate: 15 },
    { id: 5089, rate: 15 },
    { id: 2505, rate: 3 },
    { id: 2320, rate: 3 },
  ],
  goblin_archer: [
    { id: 1704, rate: 25 },
    { id: 2297, rate: 3 },
    { id: 2411, rate: 5 },
    { id: 2214, rate: 3 },
  ],
  goblin_steamrider: [
    { id: 2205, rate: 150 },
    { id: 1508, rate: 100 },
  ],
  goblin_steam: [
    { id: 2205, rate: 5 },
    { id: 1508, rate: 10 },
    { id: 2307, rate: 3 },
  ],
  goblin_leader: [
    { id: 5090, rate: 300 },
    { id: 5113, rate: 100 },
    { id: 2617, rate: 150 },
  ],
  goblin_king: [
    { id: 2235, rate: 6 },
    { id: 1460, rate: 2 },
  ],
  goblin_king_t: [
    { id: 2235, rate: 6 },
    { id: 1460, rate: 2 },
    { id: 1107, rate: 4 },
    { id: 1207, rate: 4 },
    { id: 2265, rate: 4 },
    { id: 1228, rate: 4 },
    { id: 1377, rate: 4 },
    { id: 2619, rate: 4 },
  ],
  goblin_1_t: [
    { id: 1126, rate: 10 },
    { id: 2305, rate: 5 },
  ],
  goblin_2_t: [
    { id: 1407, rate: 10 },
    { id: 1302, rate: 10 },
  ],
  goblin_3_t: [
    { id: 1163, rate: 10 },
    { id: 2605, rate: 3 },
  ],
  goblin_4_t: [{ id: 2124, rate: 5 }],
  goblin_5_t: [{ id: 2511, rate: 3 }],
  goblin_archer_t: [{ id: 2268, rate: 3 }],
};
for (const { id } of Object.values(DROP_TABLES).flat()) {
  if (ITEMS[id]) {
    ITEMS[id].bonuses = [];
  }
}
Object.assign(DROP_TABLES, {
  leaf_cat: [
    { id: 18677, rate: 300 },
    { id: 2403, rate: 200 },
    { id: 1218, rate: 80 },
  ],
  the_paper: [
    { id: 28560, rate: 150 },
    { id: 2700, rate: 100 },
    { id: 1612, rate: 40 },
  ],
  kapha: [
    { id: 2323, rate: 80 },
    { id: 2108, rate: 60 },
    { id: 1518, rate: 40 },
  ],
  chung_e: [
    { id: 2708, rate: 150 },
    { id: 1221, rate: 50 },
  ],
  stone_shooter: [
    { id: 2328, rate: 100 },
    { id: 1707, rate: 60 },
    { id: 1710, rate: 40 },
  ],
  iron_fist: [
    { id: 13152, rate: 40 },
    { id: 2359, rate: 30 },
    { id: 1277, rate: 20 },
  ],
  dancing_dragon: [
    { id: 2526, rate: 300 },
    { id: 18893, rate: 200 },
    { id: 13030, rate: 50 },
    { id: 1724, rate: 50 },
  ],
  live_peach_tree: [
    { id: 2666, rate: 200 },
    { id: 18713, rate: 200 },
  ],
  wanderer: [
    { id: 20813, rate: 200 },
    { id: 1166, rate: 50 },
    { id: 13420, rate: 30 },
  ],
  wooden_golem: [
    { id: 2399, rate: 200 },
    { id: 1479, rate: 40 },
  ],
  rice_cake_boy: [{ id: 18753, rate: 300 }],
  spring_rabbit: [{ id: 18725, rate: 300 }],
  bacsojin: [
    { id: 2553, rate: 300 },
    { id: 1663, rate: 50 },
  ],
  dark_snake_lord: [{ id: 2986, rate: 300 }],
});
const dm = new Set();
const dc = (t, e, a, o = {}) => {
  dm.add(t);
  defineItem(t, e, 0, [], { base: a, rare: true, ...o });
};
dc(1413, "weapon", { atk: 200, matk: 0, def: 0, wlv: 4, elv: 1 }, { jobs: ["swordsman"], wtype: "창" });
dc(
  1530,
  "weapon",
  { atk: 250, matk: 0, def: 0, wlv: 4, elv: 1 },
  { jobs: ["acolyte", "merchant", "swordsman"], wtype: "클럽" },
);
dc(2357, "armor", { atk: 0, matk: 0, def: 9, elv: 1 });
dc(2410, "shoes", { atk: 0, matk: 0, def: 4, elv: 1 });
dc(2629, "acc", { atk: 0, matk: 0, def: 0, elv: 1 });
dc(2630, "acc", { atk: 0, matk: 0, def: 0, elv: 1 });
for (const { id } of Object.values(DROP_TABLES).flat())
  if (dm.has(id)) throw new Error(`pieza ${id} en el botín de un monstruo`);
for (const value of Object.values(KO).flat())
  if (dm.has(value)) throw new Error(`pieza ${value} en las armas de historia`);
const $X = (t) => dm.has(t);
for (const [key, value] of Object.entries(DROP_TABLES))
  for (const { id } of value) {
    const o = ITEMS[id];
    if (
      !o ||
      o.starter ||
      dm.has(id) ||
      !EQUIP_VISUAL_SLOTS.includes(o.slot) ||
      (o.slot === "weapon" && !o.wtype)
    )
      continue;
    const s = HEADGEAR[id];
    if (s) {
      if (s.drop && !s.drop.includes(key)) {
        s.drop.push(key);
      }
    } else {
      HEADGEAR[id] = { id, slot: o.slot, drop: [key], ...(o.wtype ? { wtype: o.wtype } : {}) };
    }
  }

export { $X, DROP_TABLES };
