import { SECOND_JOBS } from "./classes.js";
import {
  an,
  areaBonus,
  bossUndeadBonus,
  critBonus,
  damageBonus,
  defineItem,
  doubleCastBonus,
  fleeBonus,
  hasteBonus,
  maxHpBonus,
  moveSpeedBonus,
  nn_2 as nn,
  projSpeedBonus,
  regenBonus,
  wP,
  yi_2 as yi,
} from "./itens.js";

const Or = ["swordsman"];
const b1 = ["mage", "acolyte"];
const Rf = ["archer"];
const qf = ["acolyte", "merchant"];
const EP = ["thief", "ninja"];
const Lf = ["merchant"];
defineItem(1107, "weapon", 2, [damageBonus(0.08)], { jobs: Or, wtype: "검" });
defineItem(1126, "weapon", 2, [damageBonus(0.06), critBonus(0.02)], { jobs: Or, wtype: "검" });
defineItem(1163, "weapon", 1, [damageBonus(0.12), areaBonus(0.06)], { jobs: Or, wtype: "양손검" });
defineItem(1124, "weapon", 0, [damageBonus(0.1), maxHpBonus(30)], { jobs: Or, rare: true, wtype: "검" });
defineItem(1133, "weapon", 0, [damageBonus(0.12), bossUndeadBonus(0.05)], {
  jobs: Or,
  rare: true,
  wtype: "검",
});
defineItem(1131, "weapon", 0, [damageBonus(0.1), hasteBonus(0.05)], { jobs: Or, rare: true, wtype: "검" });
defineItem(1138, "weapon", 0, [damageBonus(0.15), bossUndeadBonus(0.1)], {
  jobs: Or,
  rare: true,
  wtype: "검",
});
defineItem(1466, "weapon", 0, [damageBonus(0.16), areaBonus(0.1)], { jobs: Or, rare: true, wtype: "양손창" });
defineItem(1408, "weapon", 2, [damageBonus(0.07), areaBonus(0.08)], { jobs: Or, wtype: "창" });
defineItem(1604, "weapon", 2, [hasteBonus(0.06)], { jobs: b1, wtype: "롯드" });
defineItem(1610, "weapon", 1, [hasteBonus(0.05), damageBonus(0.06)], { jobs: b1, wtype: "롯드" });
defineItem(1613, "weapon", 0, [damageBonus(0.14), hasteBonus(0.04)], { jobs: b1, rare: true, wtype: "롯드" });
defineItem(1704, "weapon", 2, [damageBonus(0.07), critBonus(0.02)], { jobs: Rf, wtype: "활" });
defineItem(1718, "weapon", 1, [damageBonus(0.1), projSpeedBonus(0.06)], { jobs: Rf, wtype: "활" });
defineItem(1722, "weapon", 0, [damageBonus(0.14), wP(1)], { jobs: Rf, rare: true, wtype: "활" });
defineItem(1734, "weapon", 0, [damageBonus(0.12), critBonus(0.04)], { jobs: Rf, rare: true, wtype: "활" });
defineItem(1504, "weapon", 2, [damageBonus(0.06), nn(0.02)], { jobs: qf, wtype: "클럽" });
defineItem(1513, "weapon", 1, [damageBonus(0.08), critBonus(0.03)], { jobs: qf, wtype: "클럽" });
defineItem(1519, "weapon", 2, [damageBonus(0.07), nn(0.03)], { jobs: qf, wtype: "클럽" });
defineItem(1528, "weapon", 0, [damageBonus(0.1), bossUndeadBonus(0.12)], {
  jobs: qf,
  rare: true,
  wtype: "클럽",
});
defineItem(1207, "weapon", 2, [damageBonus(0.05), doubleCastBonus(0.03)], {
  jobs: ["archer", "mage", "merchant", "ninja", "swordsman", "thief"],
  wtype: "단검",
});
defineItem(1216, "weapon", 2, [damageBonus(0.04), critBonus(0.03)], {
  jobs: ["archer", "mage", "merchant", "ninja", "swordsman", "thief"],
  wtype: "단검",
});
defineItem(1219, "weapon", 2, [damageBonus(0.06), fleeBonus(0.02)], {
  jobs: ["archer", "mage", "merchant", "ninja", "swordsman", "thief"],
  wtype: "단검",
});
defineItem(1222, "weapon", 1, [damageBonus(0.08), critBonus(0.04)], { jobs: EP, rare: true, wtype: "단검" });
defineItem(1228, "weapon", 0, [damageBonus(0.1), bossUndeadBonus(0.08)], { jobs: EP, wtype: "단검" });
defineItem(1250, "weapon", 2, [damageBonus(0.07), critBonus(0.05)], { jobs: ["thief"], wtype: "단검" });
defineItem(1253, "weapon", 2, [damageBonus(0.08), critBonus(0.06)], { jobs: ["thief"], wtype: "단검" });
defineItem(1261, "weapon", 0, [damageBonus(0.12), doubleCastBonus(0.05)], {
  jobs: ["thief"],
  rare: true,
  wtype: "단검",
});
defineItem(1265, "weapon", 0, [damageBonus(0.16), critBonus(0.05)], {
  jobs: ["thief"],
  rare: true,
  wtype: "단검",
});
defineItem(1351, "weapon", 2, [damageBonus(0.08), areaBonus(0.04)], { jobs: Lf, wtype: "양손도끼" });
defineItem(1304, "weapon", 0, [damageBonus(0.11), maxHpBonus(25)], { jobs: Lf, rare: true, wtype: "도끼" });
defineItem(1370, "weapon", 0, [damageBonus(0.16), moveSpeedBonus(-0.04)], {
  jobs: Lf,
  rare: true,
  wtype: "양손도끼",
});
defineItem(1377, "weapon", 1, [damageBonus(0.1), areaBonus(0.08)], { jobs: Lf, wtype: "양손도끼" });
defineItem(1801, "weapon", 2, [damageBonus(0.07), critBonus(0.03)], { jobs: ["taekwon"] });
defineItem(13301, "weapon", 2, [damageBonus(0.08), areaBonus(0.06)], { jobs: ["ninja"], wtype: "수리검" });
defineItem(13303, "weapon", 0, [damageBonus(0.13), projSpeedBonus(0.08)], {
  jobs: ["ninja"],
  rare: true,
  wtype: "수리검",
});
defineItem(13001, "weapon", 0, [damageBonus(0.1), bossUndeadBonus(0.08)], {
  jobs: ["ninja"],
  rare: true,
  wtype: "단검",
});
defineItem(13104, "weapon", 1, [damageBonus(0.08), critBonus(0.03)], { jobs: ["gunslinger"], wtype: "권총" });
defineItem(13151, "weapon", 1, [damageBonus(0.1), projSpeedBonus(0.1)], {
  jobs: ["gunslinger"],
  wtype: "라이플",
});
defineItem(13156, "weapon", 0, [damageBonus(0.12), areaBonus(0.08)], {
  jobs: ["gunslinger"],
  rare: true,
  wtype: "샷건",
});
defineItem(13160, "weapon", 0, [damageBonus(0.16), wP(1)], {
  jobs: ["gunslinger"],
  rare: true,
  wtype: "샷건",
});
defineItem(1252, "weapon", 3, [damageBonus(0.08), critBonus(0.04)], { jobs: ["assassin"], wtype: "카타르" });
defineItem(1254, "weapon", 2, [damageBonus(0.1), doubleCastBonus(0.03)], {
  jobs: ["assassin"],
  wtype: "카타르",
});
defineItem(1256, "weapon", 1, [damageBonus(0.1), hasteBonus(0.04)], { jobs: ["assassin"], wtype: "카타르" });
defineItem(1258, "weapon", 1, [damageBonus(0.12), areaBonus(0.05)], { jobs: ["assassin"], wtype: "카타르" });
defineItem(1262, "weapon", 0, [damageBonus(0.15), critBonus(0.06)], {
  jobs: ["assassin"],
  rare: true,
  wtype: "카타르",
});
defineItem(1803, "weapon", 2, [damageBonus(0.07), hasteBonus(0.03)], { jobs: ["monk"], wtype: "너클" });
defineItem(1805, "weapon", 2, [damageBonus(0.08), critBonus(0.03)], { jobs: ["monk"], wtype: "너클" });
defineItem(1809, "weapon", 1, [damageBonus(0.1), doubleCastBonus(0.03)], { jobs: ["monk"], wtype: "너클" });
defineItem(1812, "weapon", 0, [damageBonus(0.13), bossUndeadBonus(0.08)], {
  jobs: ["monk"],
  rare: true,
  wtype: "너클",
});
defineItem(1813, "weapon", 0, [damageBonus(0.16), yi(0.1)], { jobs: ["monk"], rare: true, wtype: "너클" });
defineItem(1550, "weapon", 3, [damageBonus(0.06), hasteBonus(0.04)], {
  jobs: ["sage", "priest"],
  wtype: "책",
});
defineItem(1553, "weapon", 2, [damageBonus(0.08), an(0.05)], { jobs: ["sage", "priest"], wtype: "책" });
defineItem(1555, "weapon", 2, [damageBonus(0.08), areaBonus(0.06)], {
  jobs: ["sage", "priest"],
  wtype: "책",
});
defineItem(1557, "weapon", 0, [damageBonus(0.14), hasteBonus(0.05)], {
  jobs: ["sage", "priest"],
  rare: true,
  wtype: "책",
});
defineItem(1558, "weapon", 0, [damageBonus(0.1), regenBonus(0.6)], {
  jobs: ["sage", "priest"],
  rare: true,
  wtype: "책",
});
defineItem(1901, "weapon", 3, [damageBonus(0.06), hasteBonus(0.04)], {
  jobs: ["bard"],
  wtype: "악기",
  gender: "m",
});
defineItem(1905, "weapon", 2, [damageBonus(0.08), areaBonus(0.05)], {
  jobs: ["bard"],
  wtype: "악기",
  gender: "m",
});
defineItem(1909, "weapon", 1, [damageBonus(0.1), hasteBonus(0.05)], {
  jobs: ["bard"],
  wtype: "악기",
  gender: "m",
});
defineItem(1913, "weapon", 0, [damageBonus(0.14), critBonus(0.04)], {
  jobs: ["bard"],
  rare: true,
  wtype: "악기",
  gender: "m",
});
defineItem(1950, "weapon", 3, [damageBonus(0.06), moveSpeedBonus(0.03)], {
  jobs: ["bard"],
  wtype: "채찍",
  gender: "f",
});
defineItem(1954, "weapon", 2, [damageBonus(0.08), critBonus(0.03)], {
  jobs: ["bard"],
  wtype: "채찍",
  gender: "f",
});
defineItem(1958, "weapon", 1, [damageBonus(0.1), areaBonus(0.05)], {
  jobs: ["bard"],
  wtype: "채찍",
  gender: "f",
});
defineItem(1964, "weapon", 0, [damageBonus(0.14), hasteBonus(0.05)], {
  jobs: ["bard"],
  rare: true,
  wtype: "채찍",
  gender: "f",
});
const OO = { 활: ["thief", "rogue"], 롯드: ["soul_linker"], 책: ["priest"] };
const VO = { 활: ["assassin"] };
function PP(t) {
  if (!t.jobs) return;
  const set = new Set(t.jobs);
  for (const secondJob of SECOND_JOBS) {
    if (secondJob.base && t.jobs.includes(secondJob.base)) {
      set.add(secondJob.id);
    }
  }
  for (const a of OO[t.wtype ?? ""] ?? []) set.add(a);
  for (const a of VO[t.wtype ?? ""] ?? []) set.delete(a);
  return [...set];
}
const Vr = (t, e, a = {}) => defineItem(t, e, 0, [], { starter: true, ...a });
Vr(1101, "weapon", { jobs: ["swordsman"], wtype: "검" });
Vr(1601, "weapon", { jobs: ["mage", "acolyte"], wtype: "롯드" });
Vr(1701, "weapon", { jobs: ["archer"], wtype: "활" });
Vr(1501, "weapon", { jobs: ["acolyte", "merchant"], wtype: "클럽" });
Vr(1201, "weapon", { jobs: ["thief", "ninja"], wtype: "단검" });
Vr(1301, "weapon", { jobs: ["merchant"], wtype: "도끼" });
Vr(13101, "weapon", { jobs: ["gunslinger"], wtype: "권총" });
Vr(2101, "shield");
Vr(2301, "armor");

export { PP };
