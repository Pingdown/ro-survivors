import { Eh, Vu, bc, gw, parseJewelKey, pg, w_ } from "../joias/joias.js";
import { Ri, ed, itemDisplayName, kn } from "../itens/refino.js";
import { $n, F5, O5, Zn, mg } from "../pets/pets.js";
import { Cn, GI, Oc, _w, isJobUnlocked } from "../_ordem/jogo.js";
import { Wn_2 as Wn, translate } from "../i18n/traducao.js";
import { Wd, jobInfo } from "../dados/classes.js";
import { HEADGEAR, HEAD_SLOTS, MVP_ARENA, STAGE_SCRIPTS, ef, jX } from "../dados/fases-e-save.js";
import { AP, EQUIP_SLOTS, ITEMS, UX, jO_2 as jO } from "../dados/itens.js";
import { PP } from "../dados/armas.js";
import { $O_2 as $O, CARDS } from "../dados/cartas.js";
import { DROP_TABLES } from "../dados/drops.js";
import { YX } from "../dados/bonus-de-status.js";
import { ZX, aJ, eJ, kP } from "../motor/png.js";
import { AJ, CJ, MJ, STAT_DEFS, bJ, xJ } from "../regras/status-do-jogador.js";
import { $J, BASIC_ATTACK_STAT, KJ, UJ } from "../itens/afixos.js";
import { TQ } from "../habilidades/conjuracao.js";
import { BASIC, TALENTS, qQ } from "../talentos/arvores.js";

const H5 = {
  damageMult: 250,
  speedMult: 120,
  areaMult: 100,
  extraProjectiles: 30,
  armor: 4,
  damageReduction: 250,
  maxHp: 0.25,
  maxHpPct: 180,
  regen: 12,
  regenStill: 6,
  regenMoving: 6,
  regen5: 2,
  lifesteal: 300,
  discovery: 80,
  dotDmg: 80,
  critChance: 150,
  pierceChance: 60,
  critMult: 50,
  doubleChance: 150,
  flee: 220,
  expMult: 60,
  zenyMult: 30,
  potionMult: 20,
  bossUndeadMult: 70,
  bossEliteMult: 70,
  lowHpDamage: 40,
  lowHpBleed: 50,
  endureReduction: 60,
  endureReflect: 40,
  berserk: 20,
  bleedLifesteal: 50,
  petrifyChance: 80,
  stunChance: 120,
  revives: 60,
  castHaste: 60,
  haste: 250,
  atk: 0.3,
  matk: 0.3,
  str: 1,
  agi: 1.5,
  vit: 1.5,
  int: 1,
  dex: 1.5,
  luk: 1.5,
};
const K_ = {
  melee: { atk: 1.2, str: 3, dex: 1.5, reachMult: 80, critChance: 180, castHaste: 40 },
  ranged: {
    atk: 1.2,
    dex: 3,
    str: 1,
    projSpeedMult: 40,
    extraProjectiles: 50,
    critChance: 180,
    pierceChance: 150,
    castHaste: 40,
  },
  magic: {
    matk: 1.2,
    int: 3,
    dex: 2.5,
    atk: 0.2,
    str: 0.3,
    castHaste: 180,
    critChance: 180,
    doubleChance: 40,
  },
};
const V_ = { pickupRadius: 40 };
const ax = 20;
const W_ = H5.damageReduction * (xJ(ax + 1) - xJ(ax));
const sx = new Map();
function G5(a) {
  let e = sx.get(a);
  if (!e) {
    sx.set(a, (e = { ...H5, ...K_[jobInfo(a).scaling] }));
  }
  return e;
}
const nx = new WeakMap();
function gg(a, e) {
  let t = nx.get(a);
  if (!t) {
    nx.set(a, (t = new Map()));
  }
  let s = t.get(e);
  if (s === undefined) {
    t.set(e, (s = X_(a, e)));
  }
  return s;
}
function X_(a, e) {
  const t = bJ(jobInfo(e)),
    s = bJ(jobInfo(e));
  a.apply(s, 1);
  const n = G5(e);
  let o = 0;
  for (const key of Object.keys(t)) {
    if (key === "ext") continue;
    const r = s[key] - t[key];
    if (!r) continue;
    const l = V_[key];
    if (l !== undefined) {
      o += l * (r / t[key]);
    } else {
      o += (n[key] ?? 0) * r;
    }
  }
  return o;
}
function Y_(a, e) {
  const t = kn(a),
    s = G5(e);
  return (s.atk ?? 0) * t.atk + (s.matk ?? 0) * t.matk + W_ * t.def;
}
const xw = 60;
function J_(a, e) {
  const t = UJ(e);
  return $J(a.affixes, ed(a.refine)).reduce(
    (s, n) => s + (n.skill === BASIC_ATTACK_STAT || t.includes(n.skill) ? n.dmg * xw : 0),
    0,
  );
}
const Wu = (a) => Math.max(0, Math.round(a));
function Wl(a, e) {
  const t = typeof a == "number" ? CARDS[a] : a;
  return t ? Wu(t.bonuses.reduce((s, n) => s + gg(n, e), 0)) : 0;
}
const Q_ = 3;
const Z_ = 0.25;
function eI(a) {
  const e = ITEMS[a.itemId];
  return !e || e.starter ? 0 : Q_ * itemTier(a) * (1 + Z_ * (a.quality ?? 0));
}
function tI(a, e) {
  const t = ITEMS[a.itemId];
  if (!t) return 0;
  const s =
    [...t.bonuses, ...YX(a.itemId, itemTier(a)), ...KJ(a.affixes)].reduce((n, o) => n + gg(o, e), 0) *
    ed(a.refine);
  return Wu(Y_(a, e) + s + J_(a, e) + eI(a));
}
function aI(a, e) {
  const t = Zn(a);
  return t ? U5(t, e) : 0;
}
function U5(a, e) {
  const t = mg(a);
  return t ? Wu($n[a].bonuses.reduce((s, n) => s + gg(n, e), 0) * O5(t)) : 0;
}
const sI = xw / 2;
function nI(a, e, t = 1) {
  const s = parseJewelKey(a);
  if (!s) return 0;
  const n = pg(s, t);
  if (s.color !== "r" && s.color !== "y") {
    const i = bc[s.what];
    return i ? Wu(gg(i(n), e)) : 0;
  }
  const o = Vu(s.what);
  return !o || (!Wd(e).includes(o.job) && !gw(s)) ? 0 : Wu(n * (s.color === "r" ? xw : sI));
}
const oI = 1.6;
function Xo(a, e) {
  let t = 0;
  if (a.jewels)
    for (const jewel of a.jewels) {
      if (jewel) {
        t += nI(jewel, e, Eh(a.itemId));
      }
    }
  const s = tI(a, e) + a.cards.reduce((n, o) => n + (o ? Wl(o, e) : 0), 0);
  return (AP(ITEMS[a.itemId]) ? Math.round(s * oI) : s) + t;
}
function K5(a) {
  const e = bJ(Oc(a));
  yg(a).applyStats(e);
  CJ(e);
  MJ(e, jobInfo(a.promotion ?? a.job).rank, a.promotion ?? a.job);
  e.damageReduction = Math.min(0.6, e.damageReduction);
  e.flee = Math.min(0.5, e.flee);
  AJ(e);
  e.maxHp = Math.max(30, Math.round(e.maxHp));
  return e;
}
function Qs(a, e) {
  const t = (n) => {
      var i;
      const o = a.equipped[n];
      return o ? ((i = a.inventory.find((r) => r.uid === o)) == null ? undefined : i.itemId) : undefined;
    },
    s = {
      headTop: t("head_top"),
      headMid: t("head_mid"),
      headLow: t("head_low"),
      weapon: t("weapon"),
      shield: Dc(a) ? t("shield") : undefined,
      offhand: Dc(a) ? undefined : t("shield"),
      cart: ZX.has(a.job) ? eJ(a.level) : undefined,
    };
  return iI(a, s, e);
}
const my = { head_top: "headTop", head_mid: "headMid", head_low: "headLow" };
function iI(a, e, t = jX(a.id)) {
  var l, c;
  if (!Object.keys(t).length) return e;
  const s = kP(Cn(a)),
    gender = a.look.gender,
    o = [];
  for (const headSlot of HEAD_SLOTS) {
    const h = t[headSlot];
    if (h !== undefined) {
      if (h === ef) e[my[headSlot]] = undefined;
      else if (aJ("head", s, gender, h)) {
        e[my[headSlot]] = h;
        for (const m of HEADGEAR[h].covers ?? []) o.push(m);
      }
    }
  }
  for (const u of o) e[my[u]] = undefined;
  const weapon = t.weapon;
  if (
    weapon &&
    e.weapon &&
    !e.offhand &&
    ((l = ITEMS[e.weapon]) == null ? undefined : l.wtype) ===
      ((c = HEADGEAR[weapon]) == null ? undefined : c.wtype) &&
    aJ("weapon", s, gender, weapon)
  ) {
    e.weapon = weapon;
  }
  const shield = t.shield;
  if (shield && e.shield && aJ("shield", s, gender, shield)) {
    e.shield = shield;
  }
  return e;
}
function bb(a) {
  const e = $O[a.job];
  return e && !a.equipped.weapon ? e : null;
}
function rI(a, e) {
  const t = a;
  for (const [key, value] of Object.entries(e)) {
    if (typeof value == "number") {
      t[key] = (t[key] ?? 0) + value;
    }
  }
}
function zo(a) {
  const e = [];
  for (const { id } of EQUIP_SLOTS) {
    const s = a.equipped[id],
      n = s ? a.inventory.find((i) => i.uid === s) : undefined,
      o = n ? ITEMS[n.itemId] : undefined;
    if (n && o) {
      e.push({ slot: id, inst: n, def: o });
    }
  }
  return e;
}
const lI = { archer: 0.85 };
const cI = {
  swordsman: { oneHand: 0.75, twoHand: 0.915 },
  merchant: { oneHand: 0.925, twoHand: 1.475, cd: 0.05 },
  thief: { oneHand: 0.35, twoHand: 0.5 },
  acolyte: { oneHand: 0.25, twoHand: 0.25, reach: 0.25 },
};
function yg(a) {
  var y, p, b;
  const e = {},
    t = {},
    s = [],
    n = [],
    o = [],
    i = Wd(a.job),
    r = a.promotion ? Wd(a.promotion) : i;
  o.push((v) => {
    for (const { id } of STAT_DEFS) v[id] += a.stats[id] - 1;
    v.intPoints = a.stats.int;
  });
  const l = i.reduce((v, x) => v * (lI[x] ?? 1), 1);
  if (l !== 1) {
    o.push((v) => (v.ext.jobDmg = l));
  }
  const c = (y = zo(a).find((v) => v.slot === "weapon")) == null ? undefined : y.def.wtype,
    u = Dc(a);
  for (const [key, value] of Object.entries(a.talents)) {
    const k = TALENTS[key];
    if (!(!k || value <= 0 || !i.includes(k.job)) && (k.learn && n.push(k.learn), !!qQ(k, c, u))) {
      if (
        (k.stat && o.push((M) => k.stat(M, value)),
        (p = k.gearStat) != null && p.weapons.includes(c ?? "") && o.push((M) => k.gearStat.stat(M, value)),
        k.mod)
      )
        for (const M of [k.mod.skill, ...(k.mod.also ?? [])]) {
          const E = e[M] ?? (e[M] = TQ());
          for (const [key2, value2] of Object.entries(
            M === k.mod.skill && k.mod.own ? { ...k.mod.per, ...k.mod.own } : k.mod.per,
          )) {
            const L = E;
            if (key2 === "splashR") {
              L.splashR = Math.max(L.splashR, value2);
            } else {
              L[key2] += value2 * value;
            }
          }
          if (k.mod.hit) {
            rI(E.hit, k.mod.hit(value));
          }
          (t[M] ?? (t[M] = [])).push({ name: k.name, text: k.desc(value) });
        }
      if (k.start) {
        s.push(k.start);
      }
    }
  }
  const h = i.map((v) => cI[v]).find(Boolean);
  if (h && !jO.has(c ?? "")) {
    const v = e[(b = BASIC)] ?? (e[b] = TQ());
    v.dmg += AP(Y5(a, "weapon")) ? h.twoHand : h.oneHand;
    v.cd += h.cd ?? 0;
    v.reach += h.reach ?? 0;
  }
  for (const { inst } of zo(a)) {
    const x = kn(inst);
    if (x.atk || x.matk || x.def) {
      o.push((k) => {
        k.atk += x.atk;
        k.matk += x.matk;
        k.def += x.def;
      });
    }
    for (const k of Ri(inst)) o.push((M) => k.apply(M, 1));
    for (const { skill, dmg } of $J(inst.affixes, ed(inst.refine))) {
      (e[skill] ?? (e[skill] = TQ())).dmg += dmg;
      (t[skill] ?? (t[skill] = [])).push({
        name: itemDisplayName(inst),
        text: translate("+{p}% de daño", { p: Math.round(dmg * 100) }),
      });
    }
    for (const card of inst.cards) {
      const M = card ? CARDS[card] : undefined;
      if (M) for (const bonuse of M.bonuses) o.push(($) => bonuse.apply($, 1));
    }
    if (inst.jewels) {
      const k = [];
      w_(inst.jewels, Eh(inst.itemId), r, e, TQ, BASIC, k, t);
      for (const M of k) o.push((E) => M.apply(E, 1));
    }
  }
  const m = Zn(a);
  if (m) for (const v of F5(m)) o.push((x) => v.apply(x, 1));
  const f = zo(a).find((v) => v.slot === "weapon"),
    g = f ? { itemId: f.inst.itemId, wtype: f.def.wtype } : null;
  return {
    applyStats: (v) => o.forEach((x) => x(v)),
    mods: e,
    skillTalents: t,
    starts: s,
    learned: n,
    missingWeapon: bb(a),
    weapon: g,
    shield: u,
    pet: m,
  };
}
function Ao(a, e) {
  var t;
  return (
    (!e.jobs || !!((t = PP(e)) != null && t.includes(a.job))) && (!e.gender || e.gender === a.look.gender)
  );
}
function Lo(a, e) {
  return !e.owner || e.owner === a.id;
}
const dI = { assassin: ["단검", "검"] };
function V5(a, e) {
  var t;
  return !!e && e.slot === "weapon" && !!((t = dI[a]) != null && t.includes(e.wtype ?? ""));
}
function W5(a, e, t) {
  var s;
  return (
    ((s = EQUIP_SLOTS.find((equipSlot) => equipSlot.id === t)) == null ? undefined : s.gear) === e.slot ||
    (t === "shield" && V5(a, e))
  );
}
function Dc(a) {
  return zo(a).some((e) => e.slot === "shield" && e.def.slot === "shield");
}
function uI(a, e) {
  return EQUIP_SLOTS.filter(
    (equipSlot) => equipSlot.gear === a.slot || (e && equipSlot.id === "shield" && V5(e, a)),
  ).map((equipSlot) => equipSlot.id);
}
function X5(a, e, t) {
  const s = a.inventory.find((r) => r.uid === e),
    n = s && ITEMS[s.itemId];
  if (!s || !n || !Ao(a, n) || !Lo(a, s) || Object.values(a.equipped).includes(e) || _w(a, e)) return;
  const o = uI(n, a.job),
    i = t && o.includes(t) ? t : n.slot === "weapon" ? "weapon" : (o.find((r) => !a.equipped[r]) ?? o[0]);
  a.equipped[i] = e;
  if (i === "weapon" && AP(n)) {
    delete a.equipped.shield;
  } else {
    if (i === "shield" && AP(Y5(a, "weapon"))) {
      delete a.equipped.weapon;
    }
  }
}
function Y5(a, e) {
  const t = a.equipped[e],
    s = t ? a.inventory.find((n) => n.uid === t) : undefined;
  return s ? ITEMS[s.itemId] : undefined;
}
function hI(a, e) {
  delete a.equipped[e];
}
function Jn(a, e) {
  return Object.values(a.equipped).includes(e);
}
function vb(a, e, t, s) {
  const n = a.inventory.find((r) => r.uid === e),
    o = n && ITEMS[n.itemId],
    i = CARDS[s];
  return !n || !o || !i || t < 0 || t >= n.cards.length
    ? translate("Objeto no válido.")
    : (a.cards[s] ?? 0) <= 0
      ? translate("No tienes esa carta.")
      : i.compound !== UX(o.slot)
        ? translate("Esta carta no encaja en ese tipo de equipo.")
        : (Xu(a, e, t), (n.cards[t] = s), a.cards[s]--, a.cards[s] <= 0 && delete a.cards[s], null);
}
function pI(a, e, t) {
  const s = a.inventory.find((i) => i.uid === e),
    n = a.inventory.find((i) => i.uid === t);
  if (!s || !n) return 0;
  let o = 0;
  for (let i = 0; i < s.cards.length; i++) {
    const r = s.cards[i],
      idx = n.cards.indexOf(null);
    if (!(!r || idx < 0)) {
      n.cards[idx] = r;
      s.cards[i] = null;
      o++;
    }
  }
  return o;
}
function Xu(a, e, t) {
  const s = a.inventory.find((o) => o.uid === e),
    n = s == null ? undefined : s.cards[t];
  if (!(!s || !n)) {
    s.cards[t] = null;
    a.cards[n] = (a.cards[n] ?? 0) + 1;
  }
}
function fy(a, e) {
  const t = a.inventory.find((n) => n.uid === e);
  if (!t) return 0;
  let s = 0;
  for (let n = 0; n < t.cards.length; n++) {
    const o = t.cards[n];
    if (o) {
      t.cards[n] = null;
      a.cards[o] = (a.cards[o] ?? 0) + 1;
      s++;
    }
  }
  return s;
}
function J5(a, e) {
  const t = a.inventory.find((s) => s.uid === e);
  if (!(!t || _w(a, e))) {
    for (let s = 0; s < t.cards.length; s++) Xu(a, e, s);
    for (const [key, value] of Object.entries(a.equipped)) {
      if (value === e) {
        delete a.equipped[key];
      }
    }
    a.inventory = a.inventory.filter((s) => s.uid !== e);
    GI(e);
  }
}
function sn(a) {
  const e = STAGE_SCRIPTS[a],
    t = e.bosses.map((boss) => ({ id: boss.id, t: boss.t }));
  return {
    monsters: [...new Set(e.waves.flatMap((wave) => wave.pool))],
    minis: t.slice(0, -1),
    mvp: t[t.length - 1],
    map: e.map,
    storyOnly: e.storyOnly,
    season: e.season,
  };
}
const STAGES = [
  {
    id: "prontera",
    name: "Campos de Prontera",
    place: "Al sur de Prontera",
    levels: "1–8",
    tier: 1,
    gsMin: 0,
    ...sn("prontera"),
  },
  {
    id: "sewer",
    name: "Alcantarillas de Prontera",
    place: "Bajo las calles de Prontera",
    levels: "9–12",
    tier: 1,
    gsMin: 20,
    ...sn("sewer"),
  },
  {
    id: "sunken",
    name: "Barco hundido",
    place: "Costa de Alberta",
    levels: "13–15",
    tier: 1,
    gsMin: 40,
    story: "sunken_story",
    ...sn("sunken"),
  },
  {
    id: "byalan",
    name: "Isla de Byalan",
    place: "Mazmorra de Izlude",
    levels: "16–20",
    tier: 2,
    gsMin: 110,
    ...sn("byalan"),
  },
  {
    id: "payon",
    name: "Bosque de Payon",
    place: "Alrededores de Payon",
    levels: "21–25",
    tier: 2,
    gsMin: 135,
    ...sn("payon"),
  },
  {
    id: "payon_cave",
    name: "Cueva de Payon",
    place: "Bajo las montañas de Payon",
    levels: "26–30",
    tier: 2,
    gsMin: 165,
    ...sn("payon_cave"),
  },
  {
    id: "prt_castle",
    name: "Castillo de Prontera",
    place: "Sala del trono",
    levels: "31–35",
    tier: 2,
    gsMin: 185,
    jobLvMin: 50,
    ...sn("prt_castle"),
  },
  {
    id: "geffen",
    name: "Campos de Geffen",
    place: "Alrededores de Geffen",
    levels: "31–34",
    tier: 3,
    gsMin: 280,
    ...sn("geffen"),
  },
  {
    id: "goblin_camp",
    name: "Campamento goblin",
    place: "Bosque de Geffen",
    levels: "34–37",
    tier: 3,
    gsMin: 310,
    ...sn("goblin_camp"),
  },
  {
    id: "goblin_throne",
    name: "Trono goblin",
    place: "Montes de Geffen",
    levels: "37–40",
    tier: 3,
    gsMin: 340,
    ...sn("goblin_throne"),
  },
  {
    id: "pyramid",
    name: "Pirámides de Morroc",
    place: "Desierto de Morroc",
    levels: "41–50",
    tier: 3,
    monsters: ["zombie", "orc_skeleton"],
    minis: [{ id: "ghostring" }, { id: "deviling" }],
    mvp: { id: "osiris" },
    gsMin: 1200,
  },
  {
    id: "louyang",
    name: "Festival de los Faroles",
    place: "Louyang",
    levels: "26–30",
    tier: 2,
    gsMin: 0,
    ...sn("louyang"),
  },
];
for (const a of STAGES) Wn(a, ["name", "place"]);
function secretStageForJob(a) {
  if (!(jobInfo(a).tier !== "extended" || isJobUnlocked(a)))
    return (
      STAGES.find((e) => {
        var t;
        return ((t = e.secret) == null ? undefined : t.job) === a;
      }) ?? null
    );
}
function hl(a) {
  return zo(a).reduce((e, t) => e + Xo(t.inst, a.job), 0) + aI(a, a.job);
}
const mI = { mastering: ["golden_thief_bug"], kraken: ["eddga", "moonlight"] };
function Xm(a, e) {
  return a.includes(e) || (mI[e] ?? []).some((t) => a.includes(t));
}
function Ym(a, e, t = hl(a)) {
  const s = STAGES[e],
    mvpsDefeated = a.mvpsDefeated ?? [];
  let o = e - 1;
  for (; o >= 0 && STAGES[o].season; ) o--;
  const i = s.season || o < 0 ? null : STAGES[o],
    r = !i || Xm(mvpsDefeated, i.mvp.id),
    l = t >= s.gsMin,
    c = !s.jobLvMin || a.jobLevel >= s.jobLvMin,
    u = !s.story || (a.stagesCleared ?? []).includes(s.story),
    h = !!s.storyOnly && (!!a.promotion || (a.stagesCleared ?? []).includes(s.id));
  return {
    needMvp: i,
    mvpOk: r,
    gsOk: l,
    jobOk: c,
    unlocked: localStorage.getItem("ro-admin.fases") === "1" || (r && l && c),
    cleared: Xm(mvpsDefeated, s.mvp.id),
    storyOk: u,
    closed: h,
  };
}
function Ch(a) {
  var t, s;
  const e = ((t = STAGES.find((n) => n.id === a || n.story === a)) == null ? undefined : t.levels) ?? "";
  return Number(((s = e.match(/\d+/g)) == null ? undefined : s.pop()) ?? 10);
}
function xn(a) {
  var e;
  return ((e = STAGES.find((t) => t.id === a || t.story === a)) == null ? undefined : e.tier) ?? 1;
}
function itemTier(a) {
  var t;
  if (a.tier) return a.tier;
  const e = fI(a);
  return (
    ((t = STAGES.find((s) => !s.season && Ch(s.id) >= e)) == null ? undefined : t.tier) ??
    STAGES.filter((s) => !s.season).pop().tier
  );
}
const gy = new Map();
function fI(a) {
  var e;
  if (a.ilvl) return a.ilvl;
  if (!gy.size)
    for (const t of [...STAGES].reverse()) {
      const s = [...t.monsters, ...t.minis.map((o) => o.id), t.mvp.id].flatMap((o) =>
          (DROP_TABLES[o] ?? []).map((i) => i.id),
        ),
        n = (e = STAGE_SCRIPTS[t.id]) == null ? undefined : e.reward;
      for (const o of n ? [...s, n] : s) gy.set(o, Ch(t.id));
    }
  return gy.get(a.itemId) ?? 10;
}
function gI(a) {
  return typeof a == "number" && a >= 1 && a <= 99 ? Math.round(a) : undefined;
}
function Th(a = "prontera") {
  if (a === "endless") return translate("Endless Tower");
  if (a === MVP_ARENA) return translate("Desafío de Ms008");
  const e = STAGES.find((s) => s.id === a);
  if (e) return e.name;
  const t = STAGES.find((s) => s.story === a);
  return t ? translate("{stage} (historia)", { stage: t.name }) : a;
}

export {
  Ao,
  Ch,
  Dc,
  J5,
  Jn,
  K5,
  Lo,
  Qs,
  STAGES,
  Th,
  U5,
  W5,
  Wl,
  X5,
  Xm,
  Xo,
  Xu,
  Ym,
  bb,
  fy,
  gI,
  hI,
  hl,
  itemTier,
  pI,
  secretStageForJob,
  vb,
  xn,
  yg,
  zo,
};
