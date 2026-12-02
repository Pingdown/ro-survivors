import { bw } from "../itens/refino.js";
import { translate } from "../i18n/traducao.js";
import { MONSTERS } from "../dados/monstros.js";
import { accountStorage, namespacedKey } from "../dados/fases-e-save.js";
import {
  Cs,
  MP,
  an,
  armorBonus,
  critBonus,
  damageBonus,
  damageReductionBonus,
  fleeBonus,
  g1_2 as g1,
  hasteBonus,
  im,
  lc,
  maxHpBonus,
  moveSpeedBonus,
  nm,
  regenBonus,
  rm,
  v1,
  wl,
} from "../dados/itens.js";

const PETS = [];
function definePet(a, e, t, s, n, o) {
  PETS.push({ id: a, egg: e, acc: t, bonuses: s, from: n, ...o });
}
definePet("poring", 9001, 10013, [MP(3), critBonus(0.01)]);
definePet("lunatic", 9004, 10007, [critBonus(0.02), damageBonus(0.02)]);
definePet("drops", 9002, 10013, [damageBonus(0.04)]);
definePet("picky", 9005, 10012, [lc(2), damageBonus(0.02)]);
definePet("savage_babe", 9009, 10015, [g1(2), maxHpBonus(40)]);
definePet("baby_desert_wolf", 9010, 10003, [im(2), hasteBonus(0.02)]);
definePet("rocker", 9011, 10014, [regenBonus(0.5), maxHpBonus(25)]);
definePet("familiar", 9138, 10031, [im(3)]);
definePet("mastering", 9069, undefined, [MP(4), critBonus(0.02), fleeBonus(0.02)], "poring");
definePet("whisper", 9045, 10027, [fleeBonus(0.05)]);
definePet("spore", 9012, 10017, [v1(3)]);
definePet("poison_spore", 9013, 10017, [lc(2), im(2)]);
definePet("poporing", 9003, 10013, [MP(2), damageReductionBonus(0.03)]);
definePet("smokie", 9015, 10019, [rm(2), fleeBonus(0.02)]);
definePet("dokebi", 9019, 10005, [im(2), an(0.03)]);
definePet("nine_tail", 9095, 10040, [critBonus(0.02), v1(2)]);
definePet("willow", 9103, 10023, [im(3)]);
definePet("angeling", 9088, undefined, [Cs(0.05), wl(0.15)], "mastering");
definePet("munak", 9018, 10008, [armorBonus(2), im(2)]);
definePet("bon_gun", 9025, 10020, [g1(3), maxHpBonus(20)]);
definePet("sohee", 9020, 10016, [lc(2), v1(2)]);
definePet("hyegun", 9093, undefined, [g1(4), damageReductionBonus(0.04)], "bon_gun");
definePet("cat_o_nine_tail", 9096, undefined, [critBonus(0.04), regenBonus(0.6)], "nine_tail");
definePet("moonlight", 9112, undefined, [critBonus(0.04), nm(0.6), moveSpeedBonus(0.03)]);
definePet("petite", 9022, 10011, [rm(2), hasteBonus(0.02)]);
definePet("goblin_leader", 9046, 10028, [damageBonus(0.05)]);
definePet(
  "dark_snake_lord",
  9148,
  undefined,
  [damageBonus(0.04), critBonus(0.03), moveSpeedBonus(0.03)],
  undefined,
  { secret: true, scale: 0.55 },
);
const $n = Object.fromEntries(PETS.map((a) => [a.id, a]));
const B5 = Object.fromEntries(PETS.filter((a) => !a.from && !a.secret).map((a) => [a.egg, a.id]));
function N_(a = Ln()) {
  return PETS.filter((e) => !e.secret || !!a.pets[e.id]);
}
const bi = PETS.filter((a) => !a.secret);
function un(a) {
  return a ? 0.01 : 0.001;
}
const fb = 1e3;
const D5 = 250;
const O_ = 5;
const tl = [
  { name: "Neutral", min: 0, mult: 0.5 },
  { name: "Cordial", min: 750, mult: 0.75 },
  { name: "Leal", min: 910, mult: 1 },
];
const vw = tl[2].min;
const gn = 1.5;
const Wn = 200;
const gb = tl[1].min;
const Si = 5;
function N5(a) {
  return [...tl].reverse().find((e) => a >= e.min);
}
function Ln() {
  try {
    const item = accountStorage.getItem(namespacedKey(bw)),
      data = item ? JSON.parse(item) : null;
    return { pets: (data == null ? undefined : data.pets) ?? {} };
  } catch {
    return { pets: {} };
  }
}
function ww(a) {
  try {
    accountStorage.setItem(namespacedKey(bw), JSON.stringify(a));
  } catch {}
}
function Bc() {
  return Ln();
}
function F_() {
  try {
    accountStorage.removeItem(namespacedKey(bw));
  } catch {}
}
function mg(a, e = Ln()) {
  return $n[a] ? e.pets[a] : undefined;
}
function O5(a) {
  return N5(a.intimacy).mult * (a.acc ? gn : 1);
}
function F5(a, e = Ln()) {
  const t = $n[a],
    s = mg(a, e);
  if (!t || !s) return [];
  const n = O5(s);
  return t.bonuses.map((bonuse) => ({
    apply: (i, r) => bonuse.apply(i, n * r),
    text: (i) => bonuse.text(n * i),
  }));
}
function vu(a, e) {
  var t;
  return (((t = $n[a]) == null ? undefined : t.bonuses) ?? []).map((s) => s.text(e));
}
function z_(a, e, t) {
  const s = Ln();
  for (const o of t) {
    const i = B5[o];
    if (i && !s.pets[i]) {
      s.pets[i] = { intimacy: D5, at: Date.now() };
    }
  }
  const n = a ? s.pets[a] : undefined;
  if (n) {
    n.intimacy = Math.min(fb, n.intimacy + Math.floor(e / O_));
  }
  ww(s);
}
function yb(a, e = Ln()) {
  const t = $n[a],
    s = e.pets[a];
  return t != null && t.acc
    ? s
      ? s.acc
        ? translate("Ya lo tiene.")
        : s.intimacy < gb
          ? translate("{pet} tiene que estar en Cordial ({n}/{min}).", {
              pet: petName(a),
              n: s.intimacy,
              min: gb,
            })
          : ""
      : translate("Necesitas a {pet}.", { pet: petName(a) })
    : translate("No lleva accesorio.");
}
function H_(a) {
  const e = Ln();
  return yb(a, e) ? false : ((e.pets[a].acc = true), ww(e), true);
}
function kw(a, e, t = Ln()) {
  const s = $n[a];
  if (!(s != null && s.from)) return translate("No evoluciona.");
  if (t.pets[a]) return translate("Ya lo tienes.");
  const n = t.pets[s.from];
  return n
    ? n.intimacy < vw
      ? translate("{pet} tiene que estar en Leal.", { pet: petName(s.from) })
      : (e[a] ?? 0) < Si
        ? translate("Vence a {m} {n} veces ({k}/{n}).", { m: petName(a), n: Si, k: e[a] ?? 0 })
        : ""
    : translate("Necesitas a {pet}.", { pet: petName(s.from) });
}
function G_(a, e) {
  const t = Ln();
  return kw(a, e, t) ? false : ((t.pets[a] = { intimacy: D5, at: Date.now() }), ww(t), true);
}
function petName(a) {
  var e;
  return ((e = MONSTERS[a]) == null ? undefined : e.name) ?? a;
}
function Zn(a) {
  return a.pet && mg(a.pet) ? a.pet : null;
}
const z5 = new Set([
  "poring",
  "lunatic",
  "drops",
  "picky",
  "savage_babe",
  "baby_desert_wolf",
  "rocker",
  "whisper",
  "spore",
  "poison_spore",
  "poporing",
  "smokie",
  "dokebi",
  "munak",
  "bon_gun",
  "sohee",
  "petite",
]);
function oo(a, e = Ln()) {
  var t;
  return (t = e.pets[a]) != null && t.acc && z5.has(a) ? `${a}_acc` : a;
}
function Wo(a) {
  return a.endsWith("_acc") ? a : `${a}_pet`;
}
function fg(a) {
  const e = a.endsWith("_acc") ? a.slice(0, -4) : a;
  return $n[e] && (e === a || z5.has(e)) ? e : null;
}
function U_(a = Ln()) {
  return PETS.filter((e) => a.pets[e.id]).map((e) => e.id);
}

export {
  $n,
  B5,
  Bc,
  F5,
  F_,
  G_,
  H_,
  N5,
  N_,
  O5,
  PETS,
  Si,
  U_,
  Wn,
  Wo,
  Zn,
  bi,
  fb,
  fg,
  gb,
  gn,
  kw,
  mg,
  oo,
  petName,
  tl,
  un,
  vu,
  vw,
  yb,
  z_,
};
