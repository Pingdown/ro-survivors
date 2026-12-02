import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  an,
  areaBonus,
  armorBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  doubleCastBonus,
  fleeBonus,
  hasteBonus,
  maxHpBonus,
} from "../dados/itens.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill } from "../habilidades/base.js";
import { Cn_2 as Cn } from "../habilidades/tipo-projetil.js";
import { PulseSkill } from "../habilidades/tipo-pulso.js";
import { Hf_2 as Hf, fxSprite } from "../habilidades/tipo-zeny.js";
import { Nf_2 as Nf, burstParticles, effectAt, fxTexture, hm, ik } from "../dados/atributos.js";
import { HIT_SOUNDS, defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { pctComma } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, sp, sh, st, ic, dec } = talentKit;
const Uh = "wizard";
defineSkill(
  "meteor_storm",
  "Meteor Storm",
  "wz_meteor",
  {
    cd: 14,
    type: "aoe",
    tags: ["ground", "area", "magic", "fire"],
    cast: ["area", "fire"],
    effects: [{ key: "stun", label: "Probabilidad de aturdir", base: 0.1, step: 0.05, max: 0.6, fmt: "pct" }],
  },
  (t) =>
    t === 1
      ? "Meteoros que caen al azar sobre un grupo de enemigos: cada uno revienta en área y puede aturdir."
      : "+1 meteoro y +15% daño.",
  (t) =>
    new Cn(t, {
      cd: constant(14),
      dmg: scaleByLevel(34, 0.15),
      ticks: (e) => 4 + Math.floor(e / 2),
      interval: 0.32,
      area: scaleByLevel(130, 0.06),
      tickRadius: 62,
      delay: 0.3,
      sound: "meteor",
      hit: (e, a) => ({ stun: 1.2, stunChance: a.eff("stun"), knock: 90, ...HIT_SOUNDS.FIREHIT }),
      fxTick: (e, a, o, s) =>
        Nf(["str_meteor1", "str_meteor2", "str_meteor3", "str_meteor4"], a, o, s / 70, 0),
    }),
);
defineSkill(
  "fire_pillar",
  "Fire Pillar",
  "wz_firepillar",
  { cd: 9, type: "aoe", tags: ["ground", "area", "magic", "fire"], cast: ["area", "fire"] },
  (t) =>
    t === 1
      ? "Una columna de fuego brota bajo un grupo de enemigos y los quema cuatro veces seguidas."
      : "+20% daño y +8% área.",
  (t) =>
    new Cn(t, {
      cd: constant(9),
      dmg: scaleByLevel(17, 0.2),
      ticks: constant(4),
      interval: 0.18,
      area: constant(0),
      tickRadius: 58,
      delay: 0.35,
      scatter: false,
      sound: "fire_pillar",
      hit: () => ({ knock: 30, ...HIT_SOUNDS.FIREHIT }),
      fxStart: (e, a, o, s, n) => fxSprite("fx_firepillar", s, n, { ms: 1100, ground: true }),
      fxTick: (e, a, o) => effectAt("str_firehit", a, o, 0.8, 0),
    }),
);
defineSkill(
  "frost_nova",
  "Frost Nova",
  "wz_frostnova",
  {
    cd: 12,
    type: "aoe",
    tags: ["aura", "area", "magic", "water"],
    cast: ["single", "water"],
    effects: [
      { key: "freeze", label: "Probabilidad de congelar", base: 0.6, step: 0.06, max: 1, fmt: "pct" },
    ],
  },
  (t) =>
    t === 1
      ? "Estallido de hielo a tu alrededor: daña y congela a los enemigos cercanos 2 s."
      : "+20% daño y +8% área.",
  (t) =>
    new PulseSkill(t, {
      halo: 12576511,
      cd: constant(12),
      dmg: scaleByLevel(20, 0.2),
      radius: scaleByLevel(150, 0.08),
      sound: "ef_frostdiver",
      hit: (e, a) => ({ freeze: 2, freezeChance: a.eff("freeze"), sounds: ["hit_fist3", "hit_fist4"] }),
      fx: (e, a, o) => (hm(e, a, o), burstParticles(a, o, fxTexture("tex_ice"), 14, 14217471, 900, 96, 0.5)),
    }),
);
defineSkill(
  "storm_gust",
  "Storm Gust",
  "wz_stormgust",
  {
    cd: 16,
    type: "aoe",
    tags: ["ground", "area", "magic", "water"],
    cast: ["area", "water"],
    effects: [
      { key: "freeze", label: "Probabilidad de congelar", base: 0.12, step: 0.03, max: 0.45, fmt: "pct" },
    ],
  },
  (t) =>
    t === 1
      ? "Ventisca enorme sobre un grupo: muchos golpes de hielo que empujan y pueden congelar."
      : "+2 golpes y +15% daño.",
  (t) =>
    new Cn(t, {
      cd: constant(16),
      dmg: scaleByLevel(12, 0.15),
      ticks: (e) => 10 + 2 * Math.floor(e / 2),
      interval: 0.22,
      area: scaleByLevel(150, 0.06),
      tickRadius: 70,
      sound: "ef_frostdiver",
      hit: (e, a) => ({
        freeze: 1.5,
        freezeChance: a.eff("freeze"),
        slow: 1,
        knock: 60,
        sounds: ["hit_fist3", "hit_fist4"],
      }),
      fxTick: (e, a, o, s) => burstParticles(a, o, fxTexture("tex_ice"), 6, 13625599, 700, 64, s / 140),
    }),
);
defineSkill(
  "jupitel_thunder",
  "Jupitel Thunder",
  "wz_jupitel",
  { cd: 6, type: "projectile", tags: ["projectile", "single", "magic", "wind"], cast: ["single", "wind"] },
  (t) =>
    t === 1
      ? "Esfera de rayo hacia el enemigo más cercano: mucho daño y lo manda lejos. Atraviesa a un enemigo."
      : "+20% daño.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(6),
      dmg: scaleByLevel(52, 0.2),
      count: constant(1),
      speed: 460,
      aim: "spread",
      pierce: constant(1),
      radius: 16,
      life: 1.4,
      view: () => Hf(9425151, 16777215, 14),
      orient: null,
      sound: "ef_lightbolt",
      hit: () => ({
        knock: 320,
        hitFx: (e, a) => effectAt("str_lightning", e, a, 0.5, 0),
        sounds: ["hit_fist1", "hit_fist2"],
      }),
    }),
);
defineSkill(
  "lord_of_vermilion",
  "Lord of Vermilion",
  "wz_vermilion",
  {
    cd: 18,
    type: "aoe",
    tags: ["ground", "area", "magic", "wind"],
    cast: ["area", "wind"],
    effects: [{ key: "blind", label: "Probabilidad de cegar", base: 0.15, step: 0.05, max: 0.6, fmt: "pct" }],
  },
  (t) =>
    t === 1
      ? "Rayos sin parar sobre una zona enorme: golpean muchas veces y pueden cegar a los enemigos."
      : "+2 rayos y +15% daño.",
  (t) =>
    new Cn(t, {
      cd: constant(18),
      dmg: scaleByLevel(18, 0.15),
      ticks: (e) => 12 + 2 * Math.floor(e / 2),
      interval: 0.16,
      area: scaleByLevel(185, 0.06),
      tickRadius: 55,
      sound: "magician_thunderstorm",
      hit: (e, a) => ({ blind: 2, blindChance: a.eff("blind"), ...HIT_SOUNDS.WINDHIT }),
      fxTick: (e, a, o) => (ik(["ef_lightbolt"], 0.2, 2), effectAt("str_lightning", a, o, 0.6, 0)),
    }),
);
hooks.damageMult.push((t, e) => {
  const a = extStat(t, "shatter");
  return a && e.freezeUntil > t.time ? 1 + a : 1;
});
trees(Uh, [
  buildClassTree(
    Uh,
    {
      name: "Fuego",
      icon: "so_summon_agni",
      desc: "Meteor Storm y Fire Pillar: el cielo y el suelo arden.",
      skills: ["meteor_storm", "fire_pillar"],
      paths: [
        {
          name: "Lluvia de meteoros",
          desc: "Más meteoros, en más área y más a menudo, hasta cubrir el cielo.",
          steps: [
            ic(sn("Lluvia de meteoros", "meteor_storm", 1, 2, "meteoro"), "wl_crimsonrock"),
            ic(sa("Cráter", "meteor_storm", 0.1, 3), "ag_climax"),
            ic(sc("Cielo ardiente", "meteor_storm", 0.06, 3), "star_of_masterarcher"),
          ],
          final: procTalents.more("meteor_storm.a", "meteor_storm", "Lluvia de fuego", "wl_comet", 3),
        },
        {
          name: "Meteoro colosal",
          desc: "Meteor Storm pega más, aturde y quema, hasta caer como una sola roca enorme.",
          steps: [
            ic(sd("Meteoros ardientes", "meteor_storm", 0.08, 3), "hn_meteor_storm_buster"),
            talentEffects.stun("Impacto", "meteor_storm", "ag_crimson_arrow", 0.05, 3),
            ic(
              sh(
                "Brasas",
                "meteor_storm",
                (t) => ({ poison: 3 * t }),
                (t) =>
                  `Meteor Storm deja ardiendo a los enemigos: +${3 * Math.max(1, t)} de daño por segundo durante 3 s.`,
                2,
              ),
              "em_conflagration",
            ),
          ],
          final: procTalents.heavy("meteor_storm.b", "meteor_storm", "Roca del cielo", "star_of_mettle"),
        },
        {
          name: "Columnas",
          desc: "Más llamaradas, más a menudo y que marcan, hasta dejar el suelo ardiendo.",
          steps: [
            ic(sn("Más llamaradas", "fire_pillar", 1, 2, "llamarada"), "gn_fire_expansion"),
            ic(sc("Fuego rápido", "fire_pillar", 0.06, 3), "star_of_sharp"),
            talentEffects.mark("Marca de fuego", "fire_pillar", "gn_demonic_fire", 3),
          ],
          final: procTalents.field("fire_pillar.a", "fire_pillar", "Suelo en llamas", "star_of_speed"),
        },
        {
          name: "Pilar abrasador",
          desc: "Fire Pillar pega más, con críticos y sofocando, hasta salir solo con tus golpes.",
          steps: [
            ic(sd("Columna abrasadora", "fire_pillar", 0.08, 3), "star_of_spell"),
            talentEffects.crit("Llama voraz", "fire_pillar", "star_of_spirit", 3),
            talentEffects.weaken("Calor sofocante", "fire_pillar", "star_of_vital", 2),
          ],
          final: procTalents.auto("fire_pillar.b", "fire_pillar", "Pilar reflejo", "star_robe_of_spl"),
        },
      ],
      passives: [
        st("Fuego del averno", "star_robe_of_wis", damageBonus(0.02), 5),
        st("Piel ígnea", "star_suit_of_con", damageReductionBonus(0.01), 5),
        st("Furia volcánica", "so_firewalk", critDamageBonus(0.08), 5),
        st("Sobrecalentamiento", "em_activity_burn", hasteBonus(0.02), 5),
        st("Piromante", "em_summon_elemental_ardor", areaBonus(0.02), 5),
        st("Llama interior", "star_suit_of_crt", maxHpBonus(6), 5),
        st("Ascuas", "lmn_abc_c_bow", critBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Uh,
    {
      name: "Hielo",
      icon: "wl_jackfrost",
      desc: "Frost Nova y Storm Gust: congela a la horda entera.",
      skills: ["frost_nova", "storm_gust"],
      paths: [
        {
          name: "Onda gélida",
          desc: "Frost Nova más amplia, más a menudo y que frena, hasta salir con tus golpes.",
          steps: [
            ic(sa("Onda gélida", "frost_nova", 0.1, 3), "wl_frostmisty"),
            ic(sc("Frío constante", "frost_nova", 0.08, 3), "wl_freeze_sp"),
            talentEffects.slow("Escarcha", "frost_nova", "lmn_abc_dagger", 2),
          ],
          final: procTalents.auto("frost_nova.a", "frost_nova", "Nova refleja", "lmn_ag_staff"),
        },
        {
          name: "Hielo quebradizo",
          desc: "Frost Nova pega más, congela más y los congelados reciben más daño.",
          steps: [
            ic(sd("Nova helada", "frost_nova", 0.08, 3), "hn_jack_frost_nova"),
            ic(
              sh(
                "Hielo perpetuo",
                "frost_nova",
                (t) => ({ freeze: 0.3 * t }),
                (t) => `Frost Nova congela ${dec(0.3 * Math.max(1, t))} s más.`,
                3,
              ),
              "ag_frozen_slash",
            ),
            scaledStatTalent(
              "Hielo quebradizo",
              "ag_crystal_impact",
              "shatter",
              0.06,
              (t) => `Los enemigos congelados reciben un ${pctComma(t)} más de daño`,
              2,
            ),
          ],
          final: procTalents.heavy("frost_nova.b", "frost_nova", "Nova devastadora", "lmn_ag_wand"),
        },
        {
          name: "Cero absoluto",
          desc: "Storm Gust dura más, frena y cubre más, hasta congelar a todos.",
          steps: [
            ic(sn("Ventisca larga", "storm_gust", 2, 2), "wl_whiteimprison"),
            ic(
              sh(
                "Viento helado",
                "storm_gust",
                (t) => ({ slow: 0.6 * t }),
                (t) => `Storm Gust ralentiza ${dec(0.6 * Math.max(1, t))} s más.`,
                3,
              ),
              "em_diamond_storm",
            ),
            ic(sa("Ventisca amplia", "storm_gust", 0.1, 3), "lmn_bo_hall"),
          ],
          final: procTalents.control("storm_gust.a", "storm_gust", "Cero absoluto", "wl_stasis", "freeze", 1),
        },
        {
          name: "Tormenta de hielo",
          desc: "Storm Gust pega más, más a menudo y con críticos, hasta salir dos veces.",
          steps: [
            ic(sd("Ventisca feroz", "storm_gust", 0.08, 3), "so_diamonddust"),
            ic(sc("Ventisca rápida", "storm_gust", 0.06, 3), "lmn_bo_sword"),
            talentEffects.crit("Esquirlas", "storm_gust", "lmn_cd_book", 2),
          ],
          final: procTalents.echo("storm_gust.b", "storm_gust", "Doble ventisca", "lmn_cd_wand"),
        },
      ],
      passives: [
        st("Corazón de hielo", "lmn_dk_lance", maxHpBonus(6), 5),
        st("Escarcha protectora", "em_summon_elemental_diluvio", armorBonus(0.4), 5),
        st("Mente glacial", "wl_spellfrozen", an(0.03), 5),
        st("Cristales", "ag_rain_of_crystal", critBonus(0.01), 5),
        st("Escudo de escarcha", "lmn_dk_sword", damageReductionBonus(0.01), 5),
        st("Invierno", "lmn_em_book", hasteBonus(0.02), 5),
        st("Frío interior", "lmn_em_s_book", fleeBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Uh,
    {
      name: "Tormenta",
      icon: "wz_yupitel",
      desc: "Jupitel Thunder y Lord of Vermilion: rayos que no paran.",
      skills: ["jupitel_thunder", "lord_of_vermilion"],
      paths: [
        {
          name: "Cadena de rayos",
          desc: "Más esferas, que atraviesan y salen más a menudo, hasta saltar de enemigo en enemigo.",
          steps: [
            ic(sn("Esferas gemelas", "jupitel_thunder", 1, 2, "esfera"), "wl_chainlightning"),
            ic(sp("Rayo penetrante", "jupitel_thunder", 3), "ag_storm_cannon"),
            ic(sc("Trueno rápido", "jupitel_thunder", 0.06, 3), "lmn_hn_sword"),
          ],
          final: procTalents.chain("jupitel_thunder.a", "jupitel_thunder", "Rayo en cadena", "lmn_hn_wand"),
        },
        {
          name: "Descarga",
          desc: "Jupitel Thunder pega más, aturde e ioniza, hasta un solo trueno enorme.",
          steps: [
            ic(sd("Trueno potente", "jupitel_thunder", 0.08, 3), "hn_jupitel_thunder_storm"),
            talentEffects.stun("Descarga", "jupitel_thunder", "wl_chainlightning_atk", 0.06, 3),
            talentEffects.mark("Ionización", "jupitel_thunder", "em_lightning_land", 2),
          ],
          final: procTalents.heavy("jupitel_thunder.b", "jupitel_thunder", "Ira de Júpiter", "lmn_ig_spear"),
        },
        {
          name: "Cielo abierto",
          desc: "Lord of Vermilion cubre más, ciega y sale más a menudo, hasta llenar el cielo de rayos.",
          steps: [
            ic(sa("Cielo abierto", "lord_of_vermilion", 0.1, 3), "ag_destructive_hurricane"),
            talentEffects.blind("Fogonazo", "lord_of_vermilion", "em_psychic_stream", 3),
            ic(sc("Relámpago veloz", "lord_of_vermilion", 0.06, 2), "lmn_ig_sword"),
          ],
          final: procTalents.more(
            "lord_of_vermilion.a",
            "lord_of_vermilion",
            "Ira del cielo",
            "em_elemental_buster",
            4,
          ),
        },
        {
          name: "Señor del trueno",
          desc: "Lord of Vermilion pega más, con críticos y electrocutando, y deja el suelo cargado.",
          steps: [
            ic(sd("Señor del trueno", "lord_of_vermilion", 0.08, 3), "wz_lord"),
            talentEffects.crit("Sobrecarga eléctrica", "lord_of_vermilion", "lmn_iq_claw", 3),
            talentEffects.weaken("Electrocución", "lord_of_vermilion", "lmn_iq_knuckle", 2),
          ],
          final: procTalents.field(
            "lord_of_vermilion.b",
            "lord_of_vermilion",
            "Campo eléctrico",
            "lmn_mt_axe",
          ),
        },
      ],
      passives: [
        st("Carga estática", "em_increasing_activity", hasteBonus(0.02), 5),
        st("Pararrayos", "lmn_nw_gatling", fleeBonus(0.01), 5),
        st("Palabras rápidas", "wz_estimation", an(0.03), 5),
        st("Sobrecarga", "so_varetyr_spear", critDamageBonus(0.08), 5),
        st("Tormenta perpetua", "ag_tornado_storm", doubleCastBonus(0.02), 5),
        st("Voltaje", "lmn_nw_pistol", damageBonus(0.02), 5),
        st("Aislante", "lmn_se_book_n", damageReductionBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
