import { Wn_2 as Wn, t1_2 as t1, translate, translateText } from "../i18n/traducao.js";
import { am, gP, gu } from "../efeitos/escudos-e-faiscas.js";
import {
  BO_2 as BO,
  Cs,
  DO_2 as DO,
  Ed,
  FO_2 as FO,
  areaBonus,
  armorBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  doubleCastBonus,
  lm,
  moveSpeedBonus,
  nm,
  nn_2 as nn,
  ps_2 as ps,
  rc_2 as rc,
  regenBonus,
  yi_2 as yi,
} from "../dados/itens.js";
import { eU, tf } from "../entidades/atores.js";
import { ok } from "../habilidades/base.js";
import { SKILLS } from "../habilidades/registro.js";
import { J9, cC_2 as cC } from "../habilidades/vending-e-classes-extras.js";

const vy = (t) => `elem:${t}`;
const TALENT_TREES = {};
const TALENTS = {};
const JT = 5;
const cK = 4;
const MAX_BASE_LEVEL = 99;
const BASIC = "basic";
const Ei = (t) => {
  var e;
  return t === BASIC
    ? translate("los ataques básicos")
    : (((e = SKILLS[t]) == null ? undefined : e.name) ?? t);
};
const Su = (t) => (SKILLS[t] ? t1(SKILLS[t], "name") : t);
const Pi = (t) => {
  var e;
  return ((e = SKILLS[t]) == null ? undefined : e.icon) ?? "sm_sword";
};
const fmt1Comma = (t) => String(Math.round(t * 10) / 10).replace(".", ",");
const skillDmgTalent = (t, e, a, o = 3) => ({
  name: t,
  icon: Pi(e),
  maxRank: o,
  mod: { skill: e, per: { dmg: a } },
  desc: (s) => am("dmg", a * Math.max(1, s), Ei(e)),
});
const skillCdTalent = (t, e, a, o = 3) => ({
  name: t,
  icon: Pi(e),
  maxRank: o,
  mod: { skill: e, per: { cd: a } },
  desc: (s) => am("cd", a * Math.max(1, s), Ei(e)),
});
const skillCountTalent = (t, e, a, o = 2, s) => ({
  name: t,
  icon: Pi(e),
  maxRank: o,
  mod: { skill: e, per: { count: a } },
  desc: (n) => am("count", a * Math.max(1, n) * pK(e), Ei(e), s ?? hK(e)),
});
const uK = (t, e, a, o, s = 2) => ({
  name: t,
  icon: Pi(e),
  maxRank: s,
  mod: { skill: e, per: { splash: a, splashR: o } },
  desc: (n) =>
    translate("{skill}: {splash} (crece con el área).", { splash: gP(a * Math.max(1, n), o), skill: Ei(e) }),
});
const hC = (t) => {
  var e, a;
  return !!((a = (e = SKILLS[t]) == null ? undefined : e.create) != null && a.call(e).areaIsReach());
};
const skillAreaTalent = (t, e, a, o = 3) => ({
  name: t,
  icon: Pi(e),
  maxRank: o,
  mod: { skill: e, per: hC(e) ? { reach: a } : { area: a } },
  desc: (s) => am(hC(e) ? "reach" : "area", a * Math.max(1, s), Ei(e)),
});
const pC = 0.2;
const mf = (t, e, a = 2) => ({
  name: t,
  icon: Pi(e),
  maxRank: a,
  mod: { skill: e, per: { pierce: pC / a } },
  desc: (o) => am("pierce", (pC / a) * Math.max(1, o), Ei(e)),
});
const skillHitTalent = (t, e, a, o, s = 3) => ({
  name: t,
  icon: Pi(e),
  maxRank: s,
  mod: { skill: e, per: {}, hit: a },
  desc: o,
});
const fC = { fire: "fuego", water: "hielo", wind: "rayo" };
const Bh = (t, e, a, o, s, n = 3) => ({
  name: t,
  icon: a,
  maxRank: n,
  mod: { skill: vy(e), per: {}, hit: o },
  desc: s,
});
const mK = {
  fire: "alcanza a 1 enemigo más a la vez",
  water: "tiene un 20% de probabilidad de atravesar a otro enemigo",
  wind: "dispara 2 proyectiles más",
};
const O0 = (t, e) => ({
  name: t,
  icon: J9[e],
  maxRank: 1,
  stat: (a) => {
    eU(a, e);
  },
  desc: () =>
    `Tu ataque básico, sea cual sea tu arma, pasa a ser un proyectil mágico de ${fC[e]} que escala con MATK, hace un 75% más de daño que el del báculo, ${mK[e]} y gana los efectos que den tus talentos a los hechizos de ${fC[e]}. Con varias infusiones, el disparo las combina, se lleva los efectos y extras de todas y hace aún más daño: +150% con dos y +225% con tres.`,
});
const V0 = (t, e, a) => {
  const o = cC[e],
    s = () => tf.filter((n) => n !== e).map((n) => Su(cC[n]));
  return {
    name: t,
    icon: a,
    maxRank: 1,
    start: { skill: o, level: 1 },
    stat: (n) => {
      n.boltConduit |= 1 << tf.indexOf(e);
    },
    desc: () =>
      `Empiezas la partida con ${Su(o)}. ${Su(o)} se lleva también las mejoras de ${s().join(" y ")}: las que ganen en la partida (daño, objetivos, bolts, enfriamiento...), sus talentos, su daño de equipo y su Deity.${e === "water" ? " Con Escarcha persistente, Fire Bolt y Lightning Bolt convertidos en Cold Bolt también se lo llevan." : ""}`,
  };
};
const U0 = (t, e, a) => ({
  name: t,
  icon: a,
  maxRank: 2,
  mod: { skill: e, per: { bolts: 1 } },
  desc: (o) =>
    `+${Math.max(1, o)} ${Math.max(1, o) === 1 ? "bolt" : "bolts"} de ${Su(e)} sobre cada objetivo.`,
});
const statTalent = (t, e, a, o = 3) => ({
  name: t,
  icon: e,
  maxRank: o,
  stat: (s, n) => a.apply(s, n),
  desc: (s) => `${a.text(Math.max(1, s))}.`,
});
const Vn = (t, e, a, o) => ({
  name: t,
  icon: Pi(e),
  maxRank: 1,
  mod: { skill: e, per: a },
  desc: () => fK(e, a),
});
function hK(t) {
  var e, a;
  return (
    ((a = (e = SKILLS[t]) == null ? undefined : e.create) == null ? undefined : a.call(e).countUnit()) ??
    "proyectil"
  );
}
function pK(t) {
  var e, a;
  return (
    ((a = (e = SKILLS[t]) == null ? undefined : e.create) == null ? undefined : a.call(e).countStep) ?? 1
  );
}
function fK(t, e) {
  var n, r;
  const a = (r = (n = SKILLS[t]) == null ? undefined : n.create) == null ? undefined : r.call(n),
    o = (a == null ? undefined : a.countUnit()) ?? "proyectil",
    s = [];
  for (const [key, value] of Object.entries(e)) {
    if (!(!value || key === "splashR")) {
      if (key === "splash") {
        s.push(gP(value, e.splashR ?? 0));
      } else {
        if (key === "speed") {
          s.push(gu((a == null ? undefined : a.speedKey()) ?? "projSpeed", value));
        } else {
          if (key === "count") {
            s.push(gu("count", value, o));
          } else {
            s.push(gu(key, value));
          }
        }
      }
    }
  }
  return translate("{skill}: {mods}.", { skill: Ei(t), mods: s.join(", ") });
}
const U1 = (t, e, a) => ({
  name: t,
  icon: e,
  maxRank: 1,
  stat: (o) => a.forEach((s) => s.apply(o, 1)),
  desc: () => a.map((o) => o.text(1)).join(", ") + ".",
});
const multiStatTalent = (t, e, a, o = 3) => ({
  name: t,
  icon: e,
  maxRank: o,
  stat: (s, n) => a.forEach((r) => r.apply(s, n)),
  desc: (s) => a.map((n) => n.text(Math.max(1, s))).join(", ") + ".",
});
const skillModTalent = (t, e, a, o, s, n = 3) => ({
  name: t,
  icon: e,
  maxRank: n,
  mod: { skill: a, per: o },
  desc: (r) => s(Math.max(1, r)),
});
const cs = (t, e) => ({ ...t, weapons: e });
const QT = 1;
const gK = 0.6;
const vK = 0.35;
const W1 = () =>
  translate(
    "Tus ataques básicos cuerpo a cuerpo golpean en cono: todos los enemigos que tienes delante, a su alcance, reciben el golpe completo, y el enemigo al que apuntas, un {v}% más.",
    { v: Math.round(ok * 100) },
  );
const Yf = (t, e) => ({ name: t, icon: e, maxRank: 1, mod: { skill: BASIC, per: { cone: QT } }, desc: W1 });
const ZT = (t) => ({ ...t, mod: { skill: BASIC, per: { cone: QT } }, desc: (e) => `${t.desc(e)} ${W1()}` });
const startSkillTalent = (t, e) => ({
  ...e,
  start: { skill: t, level: 1 },
  desc: (a) => {
    var s;
    const o = translate("Empiezas la partida con {skill}.", {
      skill: ((s = SKILLS[t]) == null ? undefined : s.name) ?? t,
    });
    return `${o}${o.endsWith("。") ? "" : " "}${translateText(e.desc(a))}`;
  },
});
const gd = (t) => ({ ...t, needsShield: true });
function qQ(t, e, a) {
  return (!t.weapons || t.weapons.includes(e ?? "")) && (!t.needsShield || a);
}
function LQ(t) {
  return translate(bK[t] ?? "otra arma");
}
const bK = {
  검: "espada de una mano",
  양손검: "espada a dos manos",
  단검: "daga",
  창: "lanza de una mano",
  양손창: "lanza a dos manos",
  도끼: "hacha de una mano",
  양손도끼: "hacha a dos manos",
  클럽: "maza",
  롯드: "vara",
  활: "arco",
  카타르: "katar",
  너클: "nudillos",
  책: "libro",
  악기: "instrumento",
  채찍: "látigo",
  수리검: "huuma shuriken",
  권총: "pistola",
  라이플: "rifle",
  샷건: "escopeta",
  개틀링건: "ametralladora",
  그레네이드건: "lanzagranadas",
};
const withIcon = (t, e) => ({ ...t, icon: e });
const by = (t) => ({
  apply: (e, a) => (e.powerMelee += t * a),
  text: (e) => translateText(`+${fmt1Comma(t * e * 100)}% de ATK cuerpo a cuerpo`),
});
const talentAt = (t, e, a, o, s, n) => ({ key: a, row: t, col: e, spec: o, req: s, req2: n });
const yK = (t, e) => ({ ...e, path: t });
function cr(t, e) {
  TALENT_TREES[t] = e.map(({ name, icon, desc, paths }) =>
    Wn(
      {
        name,
        icon,
        desc,
        ...(paths
          ? {
              paths: Object.fromEntries(
                Object.entries(paths).map(([key, value]) => [key, Wn({ ...value }, ["name", "desc"])]),
              ),
            }
          : {}),
      },
      ["name", "desc"],
    ),
  );
  e.forEach((a, o) => {
    for (const talent of a.talents) {
      const n = `${t}.${o}.${talent.key}`;
      if (TALENTS[n]) throw new Error(`Talento repetido: ${n}`);
      TALENTS[n] = _K({
        ...talent.spec,
        id: n,
        job: t,
        branch: o,
        row: talent.row,
        col: talent.col,
        req: talent.req && `${t}.${o}.${talent.req}`,
        req2: talent.req2 && `${t}.${o}.${talent.req2}`,
      });
    }
  });
}
function _K(t) {
  const desc = t.desc;
  t.desc = (a) => translateText(desc(a));
  return Wn(t, ["name"]);
}
const Cl = (t) => (e) => ({ stun: 1, stunChance: t * e });
cr("swordsman", [
  {
    name: "Armas",
    icon: "sm_bash",
    desc: "Bash, Magnum Break y el dominio de la espada.",
    talents: [
      talentAt(
        2,
        0,
        "sword_mastery",
        cs(statTalent("Sword Mastery", "sm_sword", damageBonus(0.03), 5), ["검"]),
      ),
      talentAt(0, 0, "tempered", statTalent("Filo templado", "kn_onehand", critBonus(0.01))),
      talentAt(0, 1, "bash_dmg", skillDmgTalent("Bash mejorado", "bash", 0.06, 5)),
      talentAt(
        1,
        0,
        "deep_cut",
        statTalent("Tajo profundo", "lk_headcrush", critDamageBonus(0.1), 2),
        "tempered",
      ),
      talentAt(
        2,
        1,
        "fatal_blow",
        withIcon(
          skillHitTalent(
            "Fatal Blow",
            "bash",
            Cl(0.05),
            (t) => `Bash tiene un ${5 * Math.max(1, t)}% de aturdir.`,
          ),
          "sm_fatalblow",
        ),
        "bash_dmg",
      ),
      talentAt(
        2,
        3,
        "magnum_dmg",
        withIcon(skillDmgTalent("Magnum potenciado", "magnum", 0.06, 5), "rk_ignitionbreak"),
      ),
      talentAt(
        2,
        2,
        "two_hand",
        cs(statTalent("Two-Hand Mastery", "sm_twohand", areaBonus(0.04), 5), ["양손검", "양손창"]),
      ),
      talentAt(4, 0, "weapon_mastery", statTalent("Maestría del arma", "kn_pierce", by(0.03))),
      talentAt(3, 2, "giant_slayer", statTalent("Matagigantes", "rk_giantgrowth", ps(0.04))),
      talentAt(
        3,
        3,
        "magnum_cd",
        withIcon(skillCdTalent("Magnum rápido", "magnum", 0.06), "rk_windcutter"),
        "magnum_dmg",
      ),
      talentAt(
        4,
        1,
        "coup",
        withIcon(skillCountTalent("Golpe de gracia", "bash", 1, 1, "objetivo"), "lk_jointbeat"),
        "fatal_blow",
      ),
      talentAt(
        4,
        3,
        "magnum_mark",
        startSkillTalent(
          "magnum",
          withIcon(
            skillHitTalent(
              "Llamas de Magnum",
              "magnum",
              (t) => ({ mark: 0.05 * t, markTime: 4 }),
              (t) =>
                `Los enemigos que alcanza Magnum Break reciben un +${5 * Math.max(1, t)}% de daño durante 4 s.`,
              2,
            ),
            "rk_enchantblade",
          ),
        ),
        "magnum_cd",
      ),
      talentAt(
        5,
        0,
        "lethal",
        multiStatTalent("Precisión letal", "lk_concentration", [critBonus(0.01), critDamageBonus(0.05)]),
      ),
      talentAt(
        4,
        2,
        "warrior_reach",
        multiStatTalent("Alcance del guerrero", "kn_spearstab", [Ed(0.1), damageBonus(0.02)], 2),
        "giant_slayer",
      ),
      talentAt(5, 2, "magnum_inferno", {
        name: "Magnum infernal",
        icon: "mh_magma_flow",
        maxRank: 1,
        mod: { skill: "magnum", per: { area: 0.5 } },
        stat: (t) => (t.ext.magnumInferno = 1),
        desc: () =>
          translateText(
            "Magnum Break hace un 75% menos de daño al golpear, pero quema un 250% de su daño normal en 5 s y tiene un 50% más de área.",
          ),
      }),
      talentAt(
        0,
        3,
        "shout_weaken",
        withIcon(
          skillHitTalent(
            "Voz de mando",
            "demoralizing_shout",
            (t) => ({ weaken: 0.02 * t }),
            (t) => `Demoralizing Shout quita un ${2 * Math.max(1, t)}% más de daño a los enemigos.`,
            5,
          ),
          "gd_battleorder",
        ),
      ),
      talentAt(
        1,
        3,
        "shout_dread",
        startSkillTalent(
          "demoralizing_shout",
          withIcon(
            skillHitTalent(
              "Pavor",
              "demoralizing_shout",
              (t) => ({ slow: 1.5 * t }),
              (t) => `Demoralizing Shout ralentiza a los enemigos ${fmt1Comma(1.5 * Math.max(1, t))} s.`,
              2,
            ),
            "sc_chaospanic",
          ),
        ),
        "shout_weaken",
      ),
      talentAt(
        6,
        1,
        "bowling_bash",
        withIcon(
          {
            ...Vn("Bash demoledor", "bash", { reach: 0.3, cone: vK }),
            desc: () =>
              translateText(
                "Bash llega un 30% más lejos. Es un mazazo contra el suelo: los enemigos de alrededor del objetivo reciben el 35% del daño.",
              ),
          },
          "kn_bowlingbash",
        ),
        "coup",
      ),
    ],
  },
  {
    name: "Furia",
    icon: "sm_autoberserk",
    desc: "Ataques básicos rápidos, críticos y más peligro con poca vida.",
    talents: [
      talentAt(0, 1, "brutality", statTalent("Brutalidad", "rk_fightingspirit", damageBonus(0.02), 5)),
      talentAt(1, 0, "charge", statTalent("Carga", "cr_spearquicken", moveSpeedBonus(0.03), 2)),
      talentAt(1, 1, "double_slash", statTalent("Doble tajo", "rk_hundredspear", doubleCastBonus(0.02), 5)),
      talentAt(2, 0, "frenzy", statTalent("Frenesí", "lg_rageburst", by(0.025), 5)),
      talentAt(2, 1, "auto_berserk", {
        ...statTalent("Auto Berserk", "sm_autoberserk", yi(0.08)),
        gearStat: {
          weapons: ["양손검"],
          stat: (t, e) => {
            yi(0.08).apply(t, e);
            Ed(0.25).apply(t, 1);
          },
        },
        desc: (t) =>
          translateText(
            `+${8 * Math.max(1, t)}% de daño con poca vida. Con espada a dos manos, otro +${8 * Math.max(1, t)}% y +25% de alcance cuerpo a cuerpo.`,
          ),
      }),
      talentAt(
        2,
        3,
        "quicken",
        cs(withIcon(skillCdTalent("Two-Hand Quicken", BASIC, 0.1), "kn_twohandquicken"), [
          "양손검",
          "양손창",
        ]),
      ),
      talentAt(
        3,
        1,
        "bloodthirst",
        statTalent("Sed de sangre", "rk_deathbound", DO(0.15), 2),
        "auto_berserk",
      ),
      talentAt(
        0,
        2,
        "relentless",
        withIcon(skillDmgTalent("Filo implacable", BASIC, 0.08, 5), "lg_moonslasher"),
      ),
      talentAt(3, 3, "cleave", {
        ...Yf("Tajos encadenados", "lg_cannonspear"),
        stat: (t) => (t.ext.danceReach = 1),
        desc: () =>
          `${W1()} ${translateText("El radio de Sword Dance pasa a ser el alcance de tus ataques básicos cuerpo a cuerpo.")}`,
      }),
      talentAt(
        4,
        0,
        "adrenaline",
        statTalent(
          "Adrenalina",
          "rk_vitalityactivation",
          lm("areaSkillDmg", (t) =>
            translateText(`Tus skills de área hacen un ${Math.round(t * 100)}% más de daño`),
          )(0.15),
          2,
        ),
      ),
      talentAt(
        5,
        0,
        "roar",
        multiStatTalent("Rugido", "rk_dragonhowling", [damageBonus(0.02), moveSpeedBonus(0.02)], 2),
      ),
      talentAt(
        5,
        3,
        "steel_fury",
        skillModTalent(
          "Furia de acero",
          "lk_aurablade",
          BASIC,
          { dmg: 0.05, cd: 0.04 },
          (t) => `+${5 * t}% de daño y +${4 * t} de Celeridad de los ataques básicos.`,
          2,
        ),
        "cleave",
      ),
      talentAt(
        6,
        1,
        "berserk",
        {
          ...U1("Berserk", "lk_berserk", [FO(1), damageBonus(0.2), BO(0.01), Ed(0.2)]),
          mod: { skill: BASIC, per: { cd: 0.1 } },
          desc: () =>
            "+20% de daño, +20% de alcance cuerpo a cuerpo y +10 de Celeridad en los ataques básicos. Tu vida máxima baja al 40% y cuentas siempre como con poca vida. Te curas un 1% del daño que hace el sangrado, hasta un 10% de tu vida máxima por segundo.",
        },
        "bloodthirst",
      ),
      talentAt(1, 2, "dance_dmg", skillDmgTalent("Paso de baile", "sword_dance", 0.06, 5)),
      talentAt(
        3,
        2,
        "dance_area",
        withIcon(skillAreaTalent("Torbellino", "sword_dance", 0.1, 2), "rk_stormblast"),
        "dance_dmg",
      ),
      talentAt(5, 2, "dance_cd", withIcon(skillCdTalent("Danza veloz", "sword_dance", 0.06), "rk_sonicwave")),
      talentAt(
        6,
        2,
        "dance_finale",
        startSkillTalent(
          "sword_dance",
          withIcon(Vn("Danza de la muerte", "sword_dance", { count: 1, dmg: 0.15 }), "lk_spiralpierce"),
        ),
        "dance_cd",
      ),
    ],
  },
  {
    name: "Protección",
    icon: "sm_endure",
    desc: "Vida, armadura y recuperación. Provoke y Endure.",
    talents: [
      talentAt(0, 0, "hard_skin", statTalent("Piel dura", "rk_stonehardskin", Cs(0.03), 5)),
      talentAt(0, 1, "stance", statTalent("Postura firme", "cr_autoguard", armorBonus(0.4), 5)),
      talentAt(1, 0, "recovery", statTalent("Recuperación", "sm_recovery", regenBonus(0.24)), "hard_skin"),
      talentAt(
        1,
        1,
        "shield_mastery",
        gd(statTalent("Maestría con escudo", "cr_shieldcharge", damageReductionBonus(0.02))),
      ),
      talentAt(1, 2, "provoke_area", skillAreaTalent("Grito de guerra", "provoke", 0.12)),
      talentAt(0, 3, "endure_cd", {
        name: "Resistencia",
        icon: "sm_endure",
        maxRank: 3,
        stat: (t, e) => (t.ext.endureSecs = (t.ext.endureSecs ?? 0) + e),
        desc: (t) => `Endure dura ${Math.max(1, t)} s más.`,
      }),
      talentAt(
        2,
        0,
        "moving_recovery",
        statTalent("Moving HP Recovery", "sm_movingrecovery", nm(0.36), 2),
        "recovery",
      ),
      talentAt(2, 1, "guard_up", {
        name: "Guardia alzada",
        icon: "cr_defender",
        maxRank: 3,
        stat: (t, e) => (t.ext.guardUp = (t.ext.guardUp ?? 0) + 0.15 * e),
        desc: (t) =>
          `Si llevas 3 s sin recibir golpes, el siguiente golpe se reduce un ${15 * Math.max(1, t)}%.`,
      }),
      talentAt(
        2,
        2,
        "taunt",
        withIcon(
          skillHitTalent(
            "Provocación brutal",
            "provoke",
            (t) => ({ mark: 0.06 * t }),
            (t) => `Provoke aumenta un +${6 * Math.max(1, t)}% más el daño recibido.`,
            2,
          ),
          "pa_pressure",
        ),
        "provoke_area",
      ),
      talentAt(3, 1, "faith", cs(statTalent("Convicción", "cr_trust", damageBonus(0.05), 5), ["검", "창"])),
      talentAt(
        1,
        3,
        "endure_heal",
        startSkillTalent("endure", {
          name: "Tesón",
          icon: "lk_tensionrelax",
          maxRank: 2,
          stat: (t, e) => (t.ext.endureHeal = (t.ext.endureHeal ?? 0) + 0.05 * e),
          desc: (t) => `Al activar Endure recuperas un ${5 * Math.max(1, t)}% de la vida que te falta.`,
        }),
        "endure_cd",
      ),
      talentAt(
        2,
        3,
        "shield_bash_dmg",
        gd(withIcon(skillDmgTalent("Golpe de escudo", "shield_bash", 0.06, 5), "lg_shieldspell")),
      ),
      talentAt(
        4,
        3,
        "shield_bash_reach",
        gd(
          skillModTalent(
            "Vanguardia",
            "lg_forceofvanguard",
            "shield_bash",
            { reach: 0.15, area: 0.1 },
            (t) => `Shield Bash llega un +${15 * t}% más lejos y su escudo es un +${10 * t}% más grande.`,
            2,
          ),
        ),
        "shield_bash_dmg",
      ),
      talentAt(
        5,
        3,
        "bulldozer",
        startSkillTalent(
          "shield_bash",
          gd(
            withIcon(
              skillHitTalent(
                "Apisonadora",
                "shield_bash",
                () => ({ drag: 0.15 }),
                () =>
                  "Shield Bash arrastra a los enemigos que atraviesa (salvo jefes) hasta el final de su recorrido y allí los aplasta: un 40% de su daño, +15% por cada enemigo arrastrado.",
                1,
              ),
              "pa_shieldchain",
            ),
          ),
        ),
        "shield_bash_reach",
      ),
      talentAt(4, 0, "parry", gd(statTalent("Shield Mastery", "lk_parrying", damageBonus(0.05)))),
      talentAt(4, 2, "presence", statTalent("Presencia", "lg_prestige", nn(0.05), 2)),
      talentAt(5, 0, "immovable", statTalent("Inamovible", "rk_refresh", rc(0.6), 2)),
      talentAt(5, 1, "wall", {
        name: "Muro",
        icon: "lg_shieldpress",
        maxRank: 2,
        stat: (t, e) => (t.ext.wallRage = (t.ext.wallRage ?? 0) + 0.05 * e),
        desc: (t) =>
          `Cada golpe que recibes te da +${5 * Math.max(1, t)}% de daño durante 10 s (se acumula hasta 2 veces).`,
      }),
      talentAt(
        6,
        1,
        "last_breath",
        {
          name: "Último aliento",
          icon: "lg_kings_grace",
          maxRank: 1,
          stat: (t) => (t.ext.lastBreath = 1),
          desc: () =>
            "El golpe que te mataría no entra: te curas toda la vida y haces un +35% de daño durante 30 s. Puede volver a saltar a los 90 s.",
        },
        "wall",
      ),
    ],
  },
]);
const xK = {
  apply: (t) => (t.petrifyVuln = 1),
  text: () => translateText("los petrificados reciben un +100% de daño de cualquier fuente"),
};
const SK = (t) => ({
  apply: (e, a) => (e.petrifyChance += t * a),
  text: (e) => translateText(`+${Math.round(t * e * 100)}% de petrificar al golpear`),
});

export {
  BASIC,
  Bh as Bh_2,
  Cl,
  Ei,
  JT as JT_2,
  LQ,
  MAX_BASE_LEVEL,
  O0,
  SK,
  Su,
  TALENTS,
  TALENT_TREES,
  U0,
  U1,
  V0,
  Vn,
  Yf,
  ZT,
  by,
  cK,
  cr,
  cs,
  fmt1Comma,
  gK,
  gd,
  mf,
  multiStatTalent,
  qQ,
  skillAreaTalent,
  skillCdTalent,
  skillCountTalent,
  skillDmgTalent,
  skillHitTalent,
  skillModTalent,
  startSkillTalent,
  statTalent,
  talentAt,
  uK,
  vy,
  withIcon,
  xK,
  yK,
};
