import { cameraShot, cellCenter } from "./base.js";

const EMOTES = {
  heh: 18,
  gg: 29,
  gasp: 0,
  what: 1,
  heart: 3,
  sweat: 5,
  angry: 7,
  dots: 10,
  thanks: 15,
  wah: 16,
  omg: 23,
  sob: 28,
  grats: 45,
  ok: 33,
};
const Rp = cellCenter(248, 80);
const jS = [
  [-6, 2],
  [4, -3],
  [7, 3.5],
  [-2.5, 5.5],
  [-8, -2.5],
  [2.5, 7],
];
const Ds = cellCenter(70, 30.6);
const ms = cellCenter(70, 37.5);
const s0 = cellCenter(68.7, 41.5);
const PS = cellCenter(71.3, 41.5);
const ts = cellCenter(70, 50);
const Bp = [
  cellCenter(65, 49.5),
  cellCenter(75.5, 49.5),
  cellCenter(62, 53),
  cellCenter(78.5, 53.5),
  cellCenter(66.5, 55.5),
  cellCenter(74, 56),
];
const qS = cellCenter(62.5, 38);
const as = [cellCenter(59.5, 72.5), cellCenter(80.5, 72.5)];
const _S = cellCenter(69.5, 90);
const IS = cellCenter(60.5, 78.5);
const Bn = cellCenter(70, 38.5);
const RS = cellCenter(69, 46.5);
const BS = [
  [-2.5, -1.5],
  [2.5, -1],
];
const DS = [cellCenter(67.4, 51.6), cellCenter(72.6, 51.6)];
const T8 = 1.1;
const NS = 360;
const A8 = 0.12;
const Dp = cellCenter(248, 70);
const ql = [cellCenter(248, 64.5), cellCenter(243.5, 66), cellCenter(252.5, 66), cellCenter(255, 68.5)];
const OS = [cellCenter(244, 71.5), cellCenter(252, 71.5)];
const MA = 1.45;
const CAMERA_SHOTS = L8({
  plazaHigh: cameraShot(248, 118, 22, 248, 78, 40),
  plaza: cameraShot(248, 106, 9, 248, 86, 40),
  captain: cameraShot(243, 104, 5.5, 248, 85, 40),
  group: cameraShot(252, 75, 3.8, 246.5, 90, 40),
  bridge: cameraShot(248, 57, 8, 248, 78, 40),
  gate: cameraShot(248, 84, 7, 248, 64, 40),
  hallHigh: cameraShot(70, 104, 30, 70, 40, 40),
  hall: cameraShot(70, 72, 11, 70, 40, 40),
  king: cameraShot(70, 49, 4.2, 70, 31, 34),
  altar: cameraShot(59, 50, 4, 70, 40, 36),
  couple: cameraShot(78.5, 30, 4.6, 69, 45, 38),
  entrance: cameraShot(70, 38, 12, 63, 61, 42),
  knight: cameraShot(57, 49, 3.6, 67, 56, 38),
  prince: cameraShot(81, 49, 4, 71, 41, 34),
  blow: cameraShot(61, 44, 4.5, 71, 32, 36),
  assault: cameraShot(70, 28, 15, 70, 60, 42),
  kingDown: cameraShot(70, 47.5, 4, 69.5, 32, 34),
  duel: cameraShot(81, 52, 4.6, 69, 43, 38),
  ring: cameraShot(70, 62, 10, 70, 43, 40),
  eliteIn: cameraShot(70, 30, 13, 70, 62, 42),
  fightLeft: cameraShot(54, 58, 7, 66, 45, 40),
  fightRight: cameraShot(86, 58, 7, 74, 45, 40),
  duelSide: cameraShot(58, 47, 4.4, 68, 46, 36),
  finale: cameraShot(86, 66, 10, 69, 46, 40),
  gather: cameraShot(70, 60, 8, 70, 38, 40),
});
function L8(a) {
  for (const value of Object.values(a)) value.fov *= MA;
  return a;
}
const FS = 90;
const j8 = 10;
const P8 = 12;
const q8 = [
  { id: "npc_minister", ...cellCenter(75.5, 34), dead: "npc_dead2" },
  { id: "npc_prince2", ...cellCenter(77.5, 38), dead: "npc_dead4" },
  { id: "npc_royalguard", ...cellCenter(60, 28), dead: "npc_dead3" },
  { id: "npc_royalguard", ...cellCenter(80, 28), dead: "npc_dead3" },
  { id: "npc_maid", ...cellCenter(55, 34), dead: "npc_dead6" },
  { id: "npc_maid", ...cellCenter(85, 34), dead: null },
  { id: "npc_minstrel", ...cellCenter(56.5, 41), dead: null, orc: "orc_warrior" },
  { id: "npc_jester", ...cellCenter(83.5, 41), dead: null, orc: "orc_warrior" },
  { id: "npc_noble", ...cellCenter(56, 47.5), dead: "npc_dead2" },
  { id: "npc_lady", ...cellCenter(57.5, 50.5), dead: null, orc: "orc_lady" },
  { id: "npc_noble2", ...cellCenter(84, 47.5), dead: "npc_dead1" },
  { id: "npc_lady2", ...cellCenter(82.5, 50.5), dead: null, orc: "orc_lady" },
  { id: "npc_counselor", ...cellCenter(58, 58), dead: "npc_dead2" },
  { id: "npc_butler", ...cellCenter(82, 58.5), dead: "npc_dead1" },
  { id: "npc_guard", ...cellCenter(57.5, 66), dead: "npc_dead3" },
  { id: "npc_guard", ...cellCenter(82.5, 66), dead: "npc_dead3" },
];
const _8 = [
  {
    job: "swordsman",
    name: "Garrett",
    color: "#b0563c",
    look: { gender: "m", hair: 2, hairColor: 1, cloth: 0 },
  },
  { job: "mage", name: "Lyra", color: "#7a5bb4", look: { gender: "f", hair: 8, hairColor: 4, cloth: 0 } },
  { job: "archer", name: "Robin", color: "#4c8a3c", look: { gender: "m", hair: 6, hairColor: 3, cloth: 0 } },
  { job: "acolyte", name: "Celia", color: "#3a7fc0", look: { gender: "f", hair: 4, hairColor: 0, cloth: 0 } },
  { job: "thief", name: "Vex", color: "#6b6b7a", look: { gender: "m", hair: 9, hairColor: 7, cloth: 0 } },
  {
    job: "merchant",
    name: "Bruno",
    color: "#b8862e",
    look: { gender: "m", hair: 5, hairColor: 2, cloth: 0 },
  },
  { job: "taekwon", name: "Mei", color: "#c0508a", look: { gender: "f", hair: 3, hairColor: 5, cloth: 0 } },
];
const Np = {
  key: "captain",
  job: "crusader",
  base: "swordsman",
  name: "Capitán de la guardia",
  color: "#3a5bb4",
  look: { gender: "m", hair: 13, hairColor: 6, cloth: 0 },
  equip: { weapon: 1101, shield: 2101 },
};
const Op = {
  key: "guard",
  job: "knight",
  base: "swordsman",
  name: "Guardia",
  color: "#3a5bb4",
  look: { gender: "m", hair: 11, hairColor: 3, cloth: 0 },
  equip: { weapon: 1101 },
};
const n0 = [
  {
    key: "paladin",
    job: "paladin",
    base: "swordsman",
    name: "Sir Aldric",
    color: "#c0392b",
    look: { gender: "m", hair: 1, hairColor: 6, cloth: 0 },
    equip: { weapon: 1101, shield: 2101 },
  },
  {
    key: "professor",
    job: "professor",
    base: "mage",
    name: "Selene",
    color: "#7a5bb4",
    look: { gender: "f", hair: 7, hairColor: 5, cloth: 0 },
    equip: { weapon: 1601 },
  },
  {
    key: "high_priest",
    job: "high_priest",
    base: "acolyte",
    name: "Padre Matthias",
    color: "#3a7fc0",
    look: { gender: "m", hair: 10, hairColor: 0, cloth: 0 },
    equip: { weapon: 1501 },
  },
  {
    key: "sniper",
    job: "sniper",
    base: "archer",
    name: "Nadia",
    color: "#4c8a3c",
    look: { gender: "f", hair: 12, hairColor: 3, cloth: 0 },
    equip: { weapon: 1701 },
  },
];

export {
  A8,
  BS,
  Bn,
  Bp,
  CAMERA_SHOTS,
  DS,
  Dp,
  Ds,
  EMOTES,
  FS,
  IS,
  MA,
  NS,
  Np,
  OS,
  Op,
  P8,
  PS,
  RS,
  Rp,
  T8,
  _8,
  _S,
  as,
  j8,
  jS,
  ms,
  n0,
  q8,
  qS,
  ql,
  s0,
  ts,
};
