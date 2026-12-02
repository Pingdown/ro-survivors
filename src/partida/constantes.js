import { PX_PER_METER } from "../motor/camera.js";
import { gn_2 as gn } from "../efeitos/raios-desenho.js";
import { detPow } from "../motor/sprite-de-personagem.js";
import { QUALITIES } from "../itens/qualidades.js";

const HS = [16738890, 14673663, 7004026];
const R8 = new Set(["blessing", "castHaste", "haste", "regen"]);
const GS = QUALITIES.map((a) => a.weight);
const US = 30;
const B8 = 5;
const D8 = (a) => 2 - 1.7 * detPow(Math.min(1, a), 0.7);
const N8 = 1;
const KS = 1.5;
const O8 = 0.15;
const F8 = 6;
const VS = 0.2;
const WS = 320;
const z8 = 1;
const Fp = ["firebolt", "lightning"];
const H8 = 10;
const XS = 3;
const YS = 0.3;
const JS = 16765562;
const G8 = 5;
const o0 = 0.5;
const U8 = 16767082;
const K8 = 0.4;
const zp = 3 * PX_PER_METER;
const QS = gn;
const V8 = (a) => (a.aspect === "effect" ? `effect:${a.effect}` : a.aspect);
const $A = 12;
function ZS(a) {
  const upgrade = a.upgrade,
    t = (s) => `${s.aspect}:${s.effect ?? ""}`;
  return `${a.id}|${a.rarity}|${upgrade ? (upgrade.parts ? upgrade.parts.map(t).join("+") : t(upgrade)) : ""}`;
}
function eM(a) {
  return `${a.slot}|${a.item}|${a.quality}`;
}
function tM(a, e, t) {
  const s = t(e);
  let n = null;
  for (let o = 0; o < $A && ((n = a()), !(!n || t(n) !== s)); o++);
  return n;
}
function aM(a, e, t, s) {
  const set = new Set(e.map(t)),
    set2 = new Set(e.map(s));
  let i = [],
    r = 1 / 0;
  for (let l = 0; l < $A && r > 0; l++) {
    const c = a();
    let u = 0;
    for (const h of c) u += set.has(t(h)) ? 2 : set2.has(s(h)) ? 1 : 0;
    if (u < r) {
      i = c;
      r = u;
    }
  }
  return i;
}
const cc = 10;
const Dn = 64;
const EA = 32;
const Hp = 29;

export {
  B8,
  D8,
  Dn,
  EA,
  F8,
  Fp,
  G8,
  GS,
  H8,
  HS,
  Hp,
  JS,
  K8,
  KS,
  N8,
  O8,
  QS,
  R8,
  U8,
  US,
  V8,
  VS,
  WS,
  XS,
  YS,
  ZS,
  aM,
  cc,
  eM,
  o0,
  tM,
  z8,
  zp,
};
