import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { translateText } from "../i18n/traducao.js";
import { nextRandom } from "../motor/sprite-de-personagem.js";
import { Jb_2 as Jb, ml_2 as ml } from "../itens/qualidades.js";
import { Cr, Pp_2 as Pp } from "../habilidades/base.js";
import { uk } from "../efeitos/pocoes.js";
import { POTIONS, Ww_2 as Ww } from "../dados/pocoes.js";
import { J8, Q8, Rd, Yl, Yw, areaMod, dmgMod, oy, pn, tr } from "./melhorias.js";
import { aT } from "../habilidades/parametros.js";
import { SKILLS } from "../_ordem/nucleo.js";

const T7 = [
  {
    text: (t) =>
      `Cada ${Cr.secs} s, aunque no ataques, el ataque básico suma +${Math.round(Pp(t) * 100)} de Celeridad y +${Math.round(Pp(t) * 100)}% de daño, hasta +${Math.round(Pp(t) * Cr.max * 100)}%; luego vuelve a empezar`,
    mod: () => {},
  },
];
function dM(t) {
  if (t.id.startsWith("atk_")) return T7;
  const e = aT[t.id];
  if (e) return e;
  switch (t.type) {
    case "single":
      return [dmgMod(0.2), t.element === "neutral" ? oy(0.2, 0.02) : Yl(t.element), Yw(0.2, 0.01, 160)];
    case "multi":
      return [dmgMod(0.15), Rd(t.countUnit()), Yl(t.element)];
    case "projectile":
      return [dmgMod(0.15), Rd(t.countUnit()), t.piercesAll() ? areaMod(0.1, 0.02) : J8, Yw(0.15, 0.01, 110)];
    case "aoe":
      return [dmgMod(0.15), areaMod(0.15, 0.03), Yl(t.element)];
    case "zone":
      return [dmgMod(0.15), tr(0.2, 0.05), areaMod(0.1, 0.02), Yl(t.element)];
    case "orbit":
      return [dmgMod(0.15), Rd(t.countUnit()), Q8(0.1), Yl(t.element)];
    case "control":
      return [pn(0.1), areaMod(0.2, 0.05), Yl("ghost")];
    default:
      return [pn(0.12), tr(0.25, 0.25)];
  }
}
function dQ(t) {
  var e;
  return ((e = SKILLS[t]) == null ? undefined : e.kind) === "weapon" && !t.startsWith("atk_");
}
const cQ = (t) => {
  var e;
  return t.startsWith("atk_") && ((e = SKILLS[t]) == null ? undefined : e.kind) === "weapon";
};
const uQ = {
  melee: ["p_reach", "b_reach"],
  dot: ["e_dot", "g_torment"],
  cast: ["p_cast", "e_cast", "b_cast"],
  str: ["d_str", "g_might"],
  int: ["d_int", "g_thought"],
};
const mQ = new Set(["potion_pitcher", "chemical_protection", "enchant_poison", "auto_guard"]);
const hQ = new Set(["blessing", "kaupe", "kaahi", "hindsight"]);
const Rh = 3;
function cM(t, e) {
  let a = nextRandom() * t.reduce((s, n) => s + e(n), 0),
    o = 0;
  for (; o < t.length - 1 && (a -= e(t[o])) >= 0; ) o++;
  return o;
}
const uM = 0.12;
class kp_2 {
  constructor() {
    __publicField(this, "slots", new Map());
  }
  static total(e, a) {
    return e.stack ? 1 - a.reduce((o, s) => o * (1 - s), 1) : a.reduce((o, s) => o + s, 0);
  }
  apply(e) {
    const a = [...this.slots.values()].flatMap((o) => (POTIONS[o.item] ? [{ def: POTIONS[o.item], o }] : []));
    for (const o of [false, true])
      for (const { def, o: n } of a) {
        if (!!def.late === o) {
          def.apply(e, kp_2.total(def, n.vals), n.vals.length);
        }
      }
  }
  skillDeity() {
    const e = this.slots.get("skill");
    if (e) return e;
    const a = this.slots.get("deity");
    return a && !POTIONS[a.item] ? a : undefined;
  }
  deityMod(e) {
    const a = this.skillDeity();
    if (!a || a.item !== e.id) return null;
    const o = {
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
    for (const s of dM(e)) s.mod(o, a.vals.length);
    return o;
  }
  deityLevel(e) {
    const a = this.skillDeity();
    return a && a.item === e ? a.vals.length : 0;
  }
  static deityTexts(e, a) {
    return dM(e).map((o) => translateText(o.text(a)));
  }
  roll(e, a = {}, o = 3, s = []) {
    const n = uk.map((i) => i.id).filter((i) => i !== "skill" && !s.includes(i)),
      r = [];
    for (; r.length < o && n.length; ) {
      const i = (c) =>
          this.slotItems(c, e, a).some((u) => {
            var m;
            return (m = a.focused) == null ? undefined : m.has(u);
          })
            ? Rh
            : 1,
        l = n.splice(cM(n, i), 1)[0],
        d = this.rollSlot(l, e, a);
      if (d) {
        r.push(d);
      }
    }
    return r;
  }
  slotItems(e, a, o) {
    const s = this.slots.get(e),
      n = (i) => {
        var l;
        return !((l = o.banished) != null && l.has(i));
      };
    if (s) {
      const i = n(s.item) ? [s.item] : [];
      if (e === "deity" && o.swap) {
        i.push(...a.filter((l) => l !== s.item && n(l)));
      }
      return i;
    }
    return [
      ...Object.values(POTIONS)
        .filter((value) => {
          var l;
          return value.slot === e && !((l = o.useless) != null && l.has(value.id));
        })
        .map((value) => value.id),
      ...(e === "deity" ? a : []),
    ].filter(n);
  }
  rollSlot(e, a, o = {}) {
    const s = this.slots.get(e),
      n = (m) => {
        var h;
        return !((h = o.banished) != null && h.has(m));
      },
      r = (m) =>
        m[
          cM(m, (h) => {
            var p;
            return (p = o.focused) != null && p.has(h) ? Rh : 1;
          })
        ],
      i = (m) => ({
        slot: e,
        item: m,
        quality: ml,
        value: 1,
        refine: (s == null ? undefined : s.item) === m ? s.vals.length : 0,
      });
    if (e === "deity") {
      const m = a.filter(n);
      if (s && !POTIONS[s.item]) {
        const p = o.swap ? m.filter((v) => v !== s.item) : [],
          f = p.some((v) => {
            var g;
            return (g = o.focused) == null ? undefined : g.has(v);
          });
        return p.length && (!n(s.item) || nextRandom() < uM * (f ? Rh : 1))
          ? i(r(p))
          : n(s.item)
            ? i(s.item)
            : null;
      }
      const h = m.some((p) => {
        var f;
        return (f = o.focused) == null ? undefined : f.has(p);
      });
      if (m.length && (!s || o.swap) && nextRandom() < uM * (h ? Rh : 1)) return i(r(m));
    }
    const l =
      s && POTIONS[s.item]
        ? [s.item].filter(n)
        : Object.values(POTIONS)
            .filter((value) => {
              var h;
              return value.slot === e && n(value.id) && !((h = o.useless) != null && h.has(value.id));
            })
            .map((value) => value.id);
    if (!l.length) return null;
    const d = r(l),
      c = POTIONS[d],
      u = Jb();
    return {
      slot: e,
      item: d,
      quality: u,
      value: Ww(c.range, u, c.unit),
      refine: (s == null ? undefined : s.item) === d ? s.vals.length : 0,
    };
  }
  choose(e) {
    const a = this.slots.get(e.slot);
    if (a && a.item === e.item) {
      a.vals.push(e.value);
      a.quality = Math.max(a.quality, e.quality);
    } else {
      this.slots.set(e.slot, { item: e.item, vals: [e.value], quality: e.quality });
    }
  }
  static pool(e, a) {
    const o = Object.values(POTIONS)
      .filter((value) => value.slot === e)
      .map((value) => value.id);
    return e === "deity" ? [...o, ...a] : o;
  }
  static rollLeveled(e, a, o) {
    const s = kp_2.pool(e, a),
      n = s[Math.floor(nextRandom() * s.length)],
      r = POTIONS[n];
    if (!r) return { slot: e, item: n, vals: Array(o).fill(1), quality: ml };
    const i = Array.from({ length: o }, () => Jb());
    return { slot: e, item: n, vals: i.map((l) => Ww(r.range, l, r.unit)), quality: Math.max(...i) };
  }
  grant(e) {
    this.slots.set(e.slot, { item: e.item, vals: [...e.vals], quality: e.quality });
  }
  refine(e) {
    var a;
    return (((a = this.slots.get(e)) == null ? undefined : a.vals.length) ?? 1) - 1;
  }
  static itemText(e, a, o) {
    const s = o === undefined ? a : [...a, o];
    return e.text(kp_2.total(e, s), s.length);
  }
}

export { cQ, dQ, hQ, kp_2, mQ, uQ };
