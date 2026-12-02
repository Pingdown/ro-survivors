import { t1_2 as t1, translate, translateText } from "../i18n/traducao.js";
import { Wd, jobInfo } from "../dados/classes.js";
import { devMode } from "../dados/fases-e-save.js";
import { lm } from "../dados/itens.js";
import { detPow } from "../motor/sprite-de-personagem.js";
import { SKILLS } from "../habilidades/registro.js";
import { Dp_2 as Dp } from "../habilidades/conjuracao.js";
import { JT_2 as JT, TALENTS, cK } from "./arvores.js";
import { talentKit } from "./justiceiro.js";

function gm(t) {
  return Object.values(TALENTS).filter((value) => value.job === t);
}
function e5(t, e, a) {
  return gm(t)
    .filter((o) => o.branch === e)
    .reduce((o, s) => o + (a[s.id] ?? 0), 0);
}
function a5(t, e) {
  return Object.entries(t).reduce((a, [o, s]) => {
    var n;
    return a + (!e || ((n = TALENTS[o]) == null ? undefined : n.job) === e ? s : 0);
  }, 0);
}
function DQ(t) {
  return t;
}
function t5(t, e, a = t) {
  return a === t ? e : Wd(t).includes(a) ? XK[jobInfo(a).rank ?? 1] : 0;
}
function OK(t, e, a, o = t) {
  return Math.max(0, t5(t, e, o) - a5(a, o));
}
function FQ(t, e, a) {
  return (
    Object.keys(a).some((key) => {
      var s;
      return !Wd(t).includes((s = TALENTS[key]) == null ? undefined : s.job);
    }) || Wd(t).some((o) => a5(a, o) > t5(t, e, o))
  );
}
function o5(t, e) {
  return e5(t.job, t.branch, e) - n5(t, e) >= t.row * JT;
}
function VK(t) {
  return [t.req, t.req2].filter((e) => !!e);
}
function K1(t, e) {
  return VK(t).every((a) => {
    var o;
    return (e[a] ?? 0) >= (((o = TALENTS[a]) == null ? undefined : o.maxRank) ?? 0);
  });
}
function talentAllowedBySpec(t, e) {
  return devMode || (jobInfo(t.job).rank ?? 1) < 2 || e === undefined || e === t.branch;
}
function BQ(t) {
  return Math.max(cK, ...gm(t).map((e) => Math.ceil(e.col) + 1));
}
function WK(t, e) {
  if (!t.path) return null;
  const a = t.path.slice(0, t.path.lastIndexOf("."));
  for (const o of gm(t.job))
    if (
      !(o.branch !== t.branch || !o.path || o.path === t.path || (e[o.id] ?? 0) <= 0) &&
      o.path.slice(0, o.path.lastIndexOf(".")) === a
    )
      return o.path;
  return null;
}
function s5(t, e) {
  return WK(t, e) === null;
}
function canLearnTalent(t, e, a, o, s) {
  return (
    talentAllowedBySpec(t, s) &&
    s5(t, o) &&
    (o[t.id] ?? 0) < t.maxRank &&
    OK(e, a, o, t.job) > 0 &&
    o5(t, o) &&
    K1(t, o)
  );
}
function jQ(t, e) {
  if ((e[t.id] ?? 0) <= 0) return false;
  const a = { ...e, [t.id]: e[t.id] - 1 };
  return gm(t.job)
    .filter((o) => o.branch === t.branch && (a[o.id] ?? 0) > 0)
    .every((o) => e5(t.job, t.branch, a) - n5(o, a) >= o.row * JT && K1(o, a));
}
function validateTalents(t, e, a, o) {
  const s = t.filter(([r, i]) => TALENTS[r] && Number.isInteger(i) && i > 0);
  s.sort(
    ([r], [i]) =>
      (jobInfo(TALENTS[r].job).rank ?? 1) - (jobInfo(TALENTS[i].job).rank ?? 1) ||
      TALENTS[r].row - TALENTS[i].row,
  );
  const n = {};
  for (let r = true; r; ) {
    r = false;
    for (const [i, l] of s)
      for (; (n[i] ?? 0) < l && canLearnTalent(TALENTS[i], e, a, n, o); ) {
        n[i] = (n[i] ?? 0) + 1;
        r = true;
      }
  }
  return n;
}
function HQ(t) {
  return Object.keys(t).every((key) => {
    const a = TALENTS[key];
    return !!a && o5(a, t) && K1(a, t) && s5(a, t);
  });
}
function n5(t, e) {
  return gm(t.job)
    .filter((a) => a.branch === t.branch && a.row >= t.row)
    .reduce((a, o) => a + (e[o.id] ?? 0), 0);
}
function NQ(t) {
  return Math.round(30 * t * t * detPow(1.07, t));
}
function GQ(t, e) {
  const a = t - e;
  return a <= 0 ? 1 : Math.max(YK, detPow($K, a));
}
const $K = 0.5;
const YK = 0.01;
const XK = { 1: 50, 2: 50, 3: 70 };
const r5 = 0.75;
const OQ = r5 * 1.7;
function VQ(t) {
  const e = xC * t;
  return Math.max(10, Math.round(r5 * xC * 30 * e * e * detPow(1.07, e)));
}
const xC = 0.47;
function UQ(t) {
  return Math.round(20 * t * t * detPow(1.06, t));
}
function WQ(t) {
  return Math.floor((t - 1) / 2);
}
function KQ(t, e) {
  if (e < 2) return 80 + 45 * (t - 1);
  const a = 34.375 + 11.25 * (t - 1);
  return Math.round(e < 3 ? a : 4 * a);
}
function $Q(t) {
  const e = t - 1;
  return Math.round(60 + 40 * e + 2 * e * e);
}
function learnSkillTalent(t, e) {
  const a = SKILLS[e];
  if (!a) throw new Error(`Skill sin definir: ${e}`);
  (Dp[t] ?? (Dp[t] = [])).push(e);
  return {
    name: t1(a, "name"),
    icon: a.icon,
    maxRank: 1,
    learn: e,
    desc: () => `${translate("Aprendes la skill {skill}", { skill: a.name })}: ${a.desc(1)}`,
  };
}
function scaledStatTalent(t, e, a, o, s, n = 3) {
  return talentKit.st(t, e, lm(a, s)(o), n);
}
function gc(t, e) {
  return (a) => ({ apply: (o, s) => t(o, a * s), text: (o) => translateText(e(a * o)) });
}

export {
  $K,
  $Q,
  BQ,
  DQ,
  FQ,
  GQ,
  HQ,
  K1,
  KQ,
  NQ,
  OK,
  OQ,
  UQ,
  VK,
  VQ,
  WK,
  WQ,
  XK,
  a5,
  canLearnTalent,
  e5,
  gc,
  gm,
  jQ,
  learnSkillTalent,
  o5,
  scaledStatTalent,
  t5,
  validateTalents,
};
