import { PX_PER_METER } from "../motor/camera.js";
import { translate, translateText } from "../i18n/traducao.js";
import {
  an,
  areaBonus,
  armorBonus,
  bossUndeadBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  doubleCastBonus,
  hasteBonus,
  im,
  lm,
  maxHpBonus,
  moveSpeedBonus,
  projSpeedBonus,
  ps_2 as ps,
  regenBonus,
} from "../dados/itens.js";
import { kr } from "../habilidades/base.js";
import { Rp_2 as Rp } from "../habilidades/mago.js";
import { Ld, Lp_2 as Lp } from "../habilidades/novico.js";
import { BT_2 as BT, jT_2 as jT } from "../habilidades/gatuno.js";
import {
  BASIC,
  Cl,
  Yf,
  by,
  cr,
  cs,
  fmt1Comma,
  mf,
  multiStatTalent,
  skillAreaTalent,
  skillCdTalent,
  skillCountTalent,
  skillDmgTalent,
  skillHitTalent,
  skillModTalent,
  startSkillTalent,
  statTalent,
  talentAt,
  withIcon,
} from "./arvores.js";

cr("archer", [
  {
    name: "Tirador",
    icon: "ac_double",
    desc: "Ataque básico, críticos, Double Strafe y Retirada.",
    talents: [
      talentAt(0, 0, "owls_eye", statTalent("Owl's Eye", "ac_owl", critBonus(0.01), 5)),
      talentAt(
        0,
        1,
        "ds_dmg",
        withIcon(skillDmgTalent("Flechas afiladas", "double_strafe", 0.06, 5), "ma_double"),
      ),
      talentAt(
        0,
        2,
        "bow_mastery",
        withIcon(skillDmgTalent("Maestría con el arco", BASIC, 0.06), "ht_beastbane"),
      ),
      talentAt(1, 0, "kiting", statTalent("Paso de arquero", "st_preserve", moveSpeedBonus(0.02), 5)),
      talentAt(
        1,
        1,
        "ds_cd",
        withIcon(skillCdTalent("Tensado rápido", "double_strafe", 0.05), "dc_throwarrow"),
        "ds_dmg",
      ),
      talentAt(
        2,
        1,
        "ds_count",
        withIcon(
          skillModTalent(
            "Salva prolongada",
            "cg_arrowvulcan",
            "double_strafe",
            { targets: 1 },
            () => "Double Strafe dispara a 1 enemigo más a la vez.",
            1,
          ),
          "cg_arrowvulcan",
        ),
        "ds_cd",
      ),
      talentAt(2, 2, "piercing", withIcon(mf("Flecha penetrante", BASIC, 1), "ht_steelcrow"), "bow_mastery"),
      talentAt(
        2,
        3,
        "retreat_cd",
        withIcon(skillCdTalent("Retirada rápida", "retreat", 0.06), "st_chasewalk"),
      ),
      talentAt(3, 0, "hunter", statTalent("Instinto de cazador", "ht_detecting", ps(0.04))),
      talentAt(
        3,
        3,
        "covering_fire",
        startSkillTalent(
          "retreat",
          withIcon(skillDmgTalent("Disparo de cobertura", "retreat", 0.08), "ra_camouflage"),
        ),
        "retreat_cd",
      ),
      talentAt(
        3,
        2,
        "serrated",
        withIcon(
          skillHitTalent(
            "Puntas dentadas",
            BASIC,
            (t) => ({ critBonus: 0.03 * t }),
            (t) => `Tus ataques básicos tienen un +${3 * Math.max(1, t)}% de probabilidad de crítico.`,
          ),
          "ra_toothofwug",
        ),
        "piercing",
      ),
      talentAt(4, 1, "ds_ramp", {
        name: "Presa marcada",
        icon: "sn_sight",
        maxRank: 2,
        stat: (t, e) => (t.ext.preyMark = Rp.dmg * e),
        desc: (t) =>
          `Los enemigos alcanzados por tus ataques básicos quedan marcados ${Rp.secs} s: Double Strafe les hace un ${Math.round(Rp.dmg * 100) * Math.max(1, t)}% más de daño.`,
      }),
      talentAt(
        4,
        2,
        "twin_arrows",
        skillModTalent(
          "Flechas gemelas",
          "ma_chargearrow",
          BASIC,
          { targets: 1 },
          () => "Tus ataques básicos disparan a 1 enemigo más a la vez.",
          1,
        ),
        "serrated",
      ),
      talentAt(5, 0, "vultures_eye", statTalent("Vulture's Eye", "ac_vulture", projSpeedBonus(0.05), 2)),
      talentAt(5, 3, "weak_point", statTalent("Punto débil", "sn_sharpshooting", critDamageBonus(0.08), 5)),
      talentAt(
        6,
        1,
        "strafe_storm",
        {
          name: "Tormenta de salvas",
          icon: "sn_falconassault",
          maxRank: 1,
          start: { skill: "double_strafe", level: 1 },
          stat: (t) => (t.strafeOnCrit = 1),
          desc: () =>
            translateText(
              `Empiezas la partida con Double Strafe. Cada crítico de tu ataque básico tiene un ${Math.round(vC.chance * 100)}% de probabilidad de disparar gratis una salva de Double Strafe sobre ese enemigo con un ${Math.round(vC.dmg * 100)}% de su daño, sin gastar su enfriamiento.`,
            ),
        },
        "ds_ramp",
      ),
    ],
  },
  {
    name: "Arcano",
    icon: "ac_arcaneshot",
    desc: "Celeridad, área, Arcane Shot y Flecha ígnea.",
    talents: [
      talentAt(0, 0, "haste", statTalent("Mente ágil", "wm_song_of_mana", hasteBonus(0.02), 5)),
      talentAt(
        0,
        1,
        "arcane_dmg",
        withIcon(skillDmgTalent("Disparo arcano", "arcane_shot", 0.06, 5), "wm_dominion_impulse"),
      ),
      talentAt(
        1,
        1,
        "pulse_area",
        withIcon(skillAreaTalent("Pulso amplio", "arcane_shot", 0.08), "wm_voiceofsiren"),
        "arcane_dmg",
      ),
      talentAt(
        1,
        2,
        "live_flame",
        withIcon(
          skillHitTalent(
            "Llama viva",
            "fire_arrow",
            (t) => ({ burn: 0.3 * t }),
            (t) =>
              `La quemadura de la Flecha ígnea hace un +${30 * Math.max(1, t)}% del daño del golpe (sin talentos, un 200%).`,
            5,
          ),
          "ra_firingtrap",
        ),
      ),
      talentAt(
        3,
        2,
        "fire_area",
        startSkillTalent(
          "fire_arrow",
          withIcon(skillAreaTalent("Fuego extendido", "fire_arrow", 0.08), "ra_clusterbomb"),
        ),
        "live_flame",
      ),
      talentAt(2, 3, "insight", statTalent("Intuición", "ab_praefatio", im(2), 5)),
      talentAt(
        5,
        0,
        "fire_targets",
        withIcon(skillCountTalent("Flechas ígneas", "fire_arrow", 1, 2), "ra_detonator"),
        "embers",
      ),
      talentAt(2, 0, "arcane_surge", {
        name: "Ráfaga arcana",
        icon: "ra_unlimit",
        maxRank: 3,
        stat: (t, e) => (t.arcaneSurge += 0.4 * e),
        desc: (t) =>
          `Cada Arcane Shot o Flecha ígnea que lanzas quita ${String(Math.round(4 * Math.max(1, t)) / 10).replace(".", ",")} s al enfriamiento de la otra.`,
      }),
      talentAt(
        4,
        1,
        "gravity",
        withIcon(
          skillHitTalent(
            "Gravedad",
            "arcane_shot",
            (t) => ({ slow: t }),
            (t) => `Arcane Shot ralentiza ${Math.max(1, t)} s a los que golpea.`,
            2,
          ),
          "ra_verduretrap",
        ),
      ),
      talentAt(3, 3, "elemental_focus", {
        name: "Foco elemental",
        icon: "ab_canto",
        maxRank: 5,
        stat: (t, e) => (t.hybridDmg += 0.02 * e),
        desc: (t) =>
          `+${2 * Math.max(1, t)}% de daño de tus flechas elementales (Arcane Shot y Flecha ígnea).`,
      }),
      talentAt(3, 0, "embers", withIcon(skillCdTalent("Ascuas", "fire_arrow", 0.06), "ra_researchtrap")),
      talentAt(
        3,
        1,
        "arcane_twin",
        withIcon(skillCountTalent("Disparo doble", "arcane_shot", 1, 1), "wm_metalicsound"),
        "pulse_area",
      ),
      talentAt(4, 2, "reach", statTalent("Alcance arcano", "wm_great_echo", areaBonus(0.03))),
      talentAt(5, 3, "flow", statTalent("Flujo arcano", "wm_lerads_dew", doubleCastBonus(0.02), 5)),
      talentAt(
        6,
        1,
        "convergence",
        startSkillTalent("arcane_shot", {
          name: "Convergencia elemental",
          icon: "wz_meteorstorm",
          maxRank: 1,
          stat: (t) => (t.elemConverge = 1),
          desc: () =>
            translateText(
              "Si el pulso de Arcane Shot arrastra a algún monstruo que esté ardiendo, al cerrarse estalla una explosión de fuego de 3 m que hace daño según tu ATK e INT y deja ardiendo a todos los que alcanza.",
            ),
        }),
      ),
    ],
  },
  {
    name: "Asedio",
    icon: "ac_shower",
    desc: "Arrow Shower, Arrow Rain y Arrow Repel: aguanta la posición y cubre el campo de flechas.",
    talents: [
      talentAt(5, 0, "field", statTalent("Campo de tiro", "ht_power", areaBonus(0.02), 5)),
      talentAt(
        1,
        0,
        "improve_concentration",
        withIcon(
          skillModTalent(
            "Concentración prolongada",
            "ac_concentration",
            "concentration",
            { duration: 0.15, cd: 0.05 },
            (t) => `Improve Concentration dura un ${15 * t}% más y tiene un ${5 * t}% menos de enfriamiento.`,
          ),
          "ba_poembragi",
        ),
      ),
      talentAt(2, 0, "siege_stance", {
        name: "Posición de asedio",
        icon: "dc_dontforgetme",
        maxRank: 5,
        stat: (t, e) => (t.stillDmg += 0.03 * e),
        desc: (t) => `Mientras estás quieto, haces un +${3 * Math.max(1, t)}% de daño.`,
      }),
      talentAt(3, 0, "camouflage", statTalent("Camuflaje", "ht_phantasmic", damageReductionBonus(0.02))),
      talentAt(
        0,
        1,
        "shower_dmg",
        withIcon(skillDmgTalent("Abanico letal", "arrow_shower", 0.06, 5), "ba_musicalstrike"),
      ),
      talentAt(
        4,
        1,
        "shower_volley",
        startSkillTalent(
          "arrow_shower",
          withIcon(skillCountTalent("Andanada extra", "arrow_shower", 1, 1), "ba_frostjoker"),
        ),
        "mark_prey",
      ),
      talentAt(
        2,
        1,
        "mark_prey",
        withIcon(
          skillHitTalent(
            "Marcar presa",
            "arrow_shower",
            (t) => ({ mark: 0.05 * t, markTime: 3 }),
            (t) =>
              `Los que alcanza Arrow Shower reciben un ${5 * Math.max(1, t)}% más de daño de todo durante 3 s.`,
            3,
          ),
          "ht_flasher",
        ),
        "shower_dmg",
      ),
      talentAt(
        0,
        2,
        "rain_dmg",
        withIcon(skillDmgTalent("Lluvia letal", "arrow_rain", 0.06, 5), "ba_dissonance"),
      ),
      talentAt(
        3,
        2,
        "more_arrows",
        startSkillTalent(
          "arrow_rain",
          withIcon(skillCountTalent("Más flechas", "arrow_rain", 2, 2), "ba_pangvoice"),
        ),
        "weighted",
      ),
      talentAt(
        1,
        2,
        "weighted",
        withIcon(
          skillHitTalent(
            "Flechas lastradas",
            "arrow_rain",
            (t) => ({ slow: 0.5 * t }),
            (t) =>
              `Arrow Rain ralentiza ${String(0.5 * Math.max(1, t)).replace(".", ",")} s a los que alcanza.`,
            2,
          ),
          "ht_anklesnare",
        ),
        "rain_dmg",
      ),
      talentAt(
        1,
        3,
        "repel_dmg",
        withIcon(skillDmgTalent("Flecha cargada", "arrow_repel", 0.06, 5), "ht_shockwave"),
      ),
      talentAt(
        2,
        3,
        "repel_cd",
        withIcon(skillCdTalent("Recarga rápida", "arrow_repel", 0.06), "ht_springtrap"),
        "repel_dmg",
      ),
      talentAt(
        4,
        3,
        "repel_wide",
        startSkillTalent("arrow_repel", {
          name: "Saeta aturdidora",
          icon: "ht_sandman",
          maxRank: 3,
          mod: { skill: "arrow_repel", per: { area: 0.08 }, hit: Cl(0.06) },
          desc: (t) =>
            `Arrow Repel tiene un +${8 * Math.max(1, t)}% de área y aturde con un ${6 * Math.max(1, t)}% de probabilidad.`,
        }),
        "repel_cd",
      ),
      talentAt(5, 3, "arrow_crafting", {
        name: "Arrow Crafting",
        icon: "ac_makingarrow",
        maxRank: 1,
        stat: (t) => (t.areaSkillDmg += 0.1),
        desc: () => "+10% de daño con las skills de área.",
      }),
      talentAt(6, 1, "siege_rain", {
        name: "Asedio total",
        icon: "ra_arrowstorm",
        maxRank: 1,
        stat: (t) => (t.siegeRain = 1),
        desc: () =>
          "Al lanzar Arrow Shower, Arrow Rain o Arrow Repel, lanzas gratis otra de las tres, al azar, sobre otro objetivo (sin gastar su enfriamiento, aunque no la lleves).",
      }),
    ],
  },
]);
const Dn = ["클럽", "너클", "책"];
const Hi = (t, e, a, o, s, n = 3) => statTalent(t, e, lm(a, s)(o), n);
cr("acolyte", [
  {
    name: "Sagrado",
    icon: "al_heal",
    desc: "Heal, Aqua Benedicta y Blessing: aguantar curándote en medio de la horda.",
    talents: [
      talentAt(0, 0, "angelus", statTalent("Angelus", "al_angelus", armorBonus(0.3), 5)),
      talentAt(
        0,
        1,
        "heal_dmg",
        withIcon(skillDmgTalent("Sanación divina", "heal", 0.06, 5), "cd_dilectio_heal"),
      ),
      talentAt(
        0,
        2,
        "aqua_dmg",
        withIcon(skillDmgTalent("Agua bendita", "aqua_benedicta", 0.06, 5), "iq_oleum_sanctum"),
      ),
      talentAt(
        1,
        0,
        "divine_protection",
        multiStatTalent("Divine Protection", "al_dp", [maxHpBonus(4), damageReductionBonus(0.005)], 5),
      ),
      talentAt(
        1,
        1,
        "heal_area",
        withIcon(skillAreaTalent("Pulso amplio", "heal", 0.08), "cd_mediale_votum"),
        "heal_dmg",
      ),
      talentAt(
        1,
        3,
        "bless_dur",
        skillModTalent(
          "Bendición duradera",
          "cd_benedictum",
          "blessing",
          { duration: 0.15 },
          (t) => `Blessing dura un ${15 * t}% más.`,
        ),
      ),
      talentAt(
        3,
        1,
        "grace_dmg",
        Hi(
          "Gracia desbordante",
          "cd_divinus_flos",
          "graceDmg",
          0.25,
          (t) => translateText(`La Gracia de Heal hace un ${Math.round(t * 100)}% más de daño`),
          2,
        ),
      ),
      talentAt(
        2,
        2,
        "aqua_area",
        withIcon(skillAreaTalent("Charco extenso", "aqua_benedicta", 0.08), "cd_religio"),
        "aqua_dmg",
      ),
      talentAt(3, 0, "meditatio", statTalent("Meditatio", "hp_meditatio", regenBonus(0.3))),
      talentAt(2, 1, "heal_cd", withIcon(skillCdTalent("Heal rápido", "heal", 0.06), "al_cure"), "heal_area"),
      talentAt(
        3,
        2,
        "aqua_heal",
        Hi("Agua viva", "cd_reparatio", "aquaHeal", 0.05, (t) =>
          translateText(`Aqua Benedicta cura un ${Math.round(t * 100)}% más`),
        ),
      ),
      talentAt(
        3,
        3,
        "bless_haste",
        Hi(
          "Bendición compartida",
          "pr_gloria",
          "blessHaste",
          15,
          (t) => translateText(`Blessing da además +${Math.round(t)} de Celeridad mientras dura`),
          1,
        ),
        "bless_dur",
      ),
      talentAt(4, 0, "assumptio", statTalent("Assumptio", "hp_assumptio", damageReductionBonus(0.02))),
      talentAt(
        4,
        2,
        "aqua_slow",
        startSkillTalent(
          "aqua_benedicta",
          withIcon(
            skillHitTalent(
              "Charco sagrado",
              "aqua_benedicta",
              (t) => ({ slow: 0.5 * t }),
              (t) => `Aqua Benedicta ralentiza ${fmt1Comma(0.5 * Math.max(1, t))} s a los que lo pisan.`,
              2,
            ),
            "pr_slowpoison",
          ),
        ),
      ),
      talentAt(
        5,
        1,
        "basilica",
        Hi("Basilica", "hp_basilica", "basilicaHp", 4, (t) =>
          translateText(`Cada Heal que te cura te da +${Math.round(t)} de vida máxima durante 4 s`),
        ),
      ),
      talentAt(4, 3, "mana_recharge", statTalent("Mana Recharge", "hp_manarecharge", hasteBonus(0.02), 5)),
      talentAt(6, 1, "fountain", {
        name: "Fuente de vida",
        icon: "ab_convenio",
        maxRank: 1,
        start: { skill: "heal", level: 1 },
        stat: (t) => (t.ext.fountain = 1),
        desc: () =>
          "Empiezas la partida con Heal. Con la vida llena, Heal cae sobre el grupo de enemigos más grande a tiro en vez de sobre ti, y gana mejoras de +objetivo: cada una es un pulso más sobre otro grupo. Cada Heal deja donde cae un charco de Aqua Benedicta, igual que el tuyo (con sus talentos y sus mejoras de la partida), aunque no la lleves.",
      }),
    ],
  },
  {
    name: "Exorcismo",
    icon: "al_holylight",
    desc: "Holy Light, Signum Crucis y Decrease AGI: la luz que purga, marca y frena.",
    talents: [
      talentAt(0, 0, "demon_bane", statTalent("Demon Bane", "al_demonbane", bossUndeadBonus(0.03), 5)),
      talentAt(
        0,
        1,
        "holy_dmg",
        withIcon(skillDmgTalent("Luz cegadora", "holy_light", 0.04, 5), "cd_arbitrium"),
      ),
      talentAt(
        0,
        2,
        "crucis_dmg",
        withIcon(skillDmgTalent("Cruz ardiente", "signum_crucis", 0.06, 5), "iq_first_brand"),
      ),
      talentAt(
        1,
        1,
        "holy_cd",
        withIcon(skillCdTalent("Plegaria rápida", "holy_light", 0.05), "cd_presens_acies"),
        "holy_dmg",
      ),
      talentAt(
        1,
        2,
        "crucis_area",
        withIcon(skillAreaTalent("Cruz extendida", "signum_crucis", 0.08), "iq_third_consecration"),
        "crucis_dmg",
      ),
      talentAt(
        1,
        3,
        "decagi_area",
        withIcon(skillAreaTalent("Lentitud divina", "decrease_agi", 0.1, 2), "iq_second_judgement"),
      ),
      talentAt(2, 0, "lex_divina", {
        name: "Lex Divina",
        icon: "pr_lexdivina",
        maxRank: 2,
        mod: { skill: "holy_light", per: {}, hit: Cl(0.1) },
        desc: (t) => `Holy Light aturde 1 s con un ${10 * Math.max(1, t)}% de probabilidad.`,
      }),
      talentAt(
        2,
        1,
        "holy_count",
        withIcon(skillCountTalent("Doble luz", "holy_light", 1, 1), "cd_argutus_telum"),
        "holy_cd",
      ),
      talentAt(
        2,
        3,
        "sin",
        withIcon(
          skillHitTalent(
            "Peso del pecado",
            "decrease_agi",
            (t) => ({ slow: 0.5 * t }),
            (t) => `Decrease AGI ralentiza ${fmt1Comma(0.5 * Math.max(1, t))} s más.`,
            2,
          ),
          "iq_third_punish",
        ),
      ),
      talentAt(
        4,
        1,
        "lex_aeterna",
        startSkillTalent(
          "holy_light",
          Hi("Lex Aeterna", "pr_lexaeterna", "lexAeterna", 0.05, (t) =>
            translateText(
              `Holy Light hace un ${Math.round(t * 100)}% más de daño a los marcados por Signum Crucis`,
            ),
          ),
        ),
        "holy_count",
      ),
      talentAt(
        3,
        2,
        "condemn",
        withIcon(
          skillHitTalent(
            "Condena",
            "signum_crucis",
            (t) => ({ mark: 0.04 * t, markTime: 2 }),
            (t) =>
              `Los que alcanza Signum Crucis reciben además un ${4 * Math.max(1, t)}% más de daño de todo durante 2 s.`,
          ),
          "cd_effligo",
        ),
        "crucis_area",
      ),
      talentAt(5, 3, "judgement", statTalent("Juicio", "iq_judge", critDamageBonus(0.1), 2)),
      talentAt(4, 0, "faith", statTalent("Fe", "iq_firm_faith", critBonus(0.01), 5)),
      talentAt(5, 2, "crucis_dur", {
        name: "Suelo consagrado",
        icon: "pr_aspersio",
        maxRank: 3,
        mod: { skill: "signum_crucis", also: ["aqua_benedicta"], per: { duration: 0.15 } },
        stat: (t, e) => (t.ext.groundDur = (t.ext.groundDur ?? 0) + 0.15 * e),
        desc: (t) =>
          `Todo tu suelo sagrado (Signum Crucis, Aqua Benedicta y los charcos de Fuente de vida) dura un ${15 * Math.max(1, t)}% más.`,
      }),
      talentAt(4, 3, "suffragium", statTalent("Suffragium", "pr_suffragium", an(0.05))),
      talentAt(
        3,
        0,
        "purify",
        Hi(
          "Purificación",
          "pr_turnundead",
          "purify",
          0.1,
          (t) =>
            translateText(
              `Holy Light, Ruwach y tus ataques básicos hacen un ${Math.round(t * 100)}% más de daño a los ralentizados`,
            ),
          2,
        ),
      ),
      talentAt(
        3,
        3,
        "zeal",
        multiStatTalent("Celo", "iq_powerful_faith", [damageBonus(0.02), hasteBonus(0.04)], 2),
      ),
      talentAt(6, 1, "divine_judgement", {
        name: "Juicio divino",
        icon: "cd_pneumaticus_procella",
        maxRank: 1,
        start: { skill: "signum_crucis", level: 1 },
        stat: (t) => (t.ext.divineJudgement = 1),
        desc: () =>
          translateText(
            `Empiezas la partida con Signum Crucis. Mientras dura el suelo de Signum Crucis, cada 2 s caen ${Lp} Holy Light sin casteo sobre los ${Lp} enemigos más fuertes que hay dentro del círculo (aunque no lleves Holy Light). Si la llevas, con su daño, su área y sus efectos; siempre ${Lp}, tenga los objetivos que tenga.`,
          ),
      }),
    ],
  },
  {
    name: "Retribution",
    icon: "pr_macemastery",
    desc: "Golpe sagrado, ataques con maza, nudillos o libro y Ruwach: la build de cara al Monk.",
    talents: [
      talentAt(
        0,
        0,
        "mace_mastery",
        cs(withIcon(skillDmgTalent("Mace Mastery", BASIC, 0.06, 5), "cd_mace_book_m"), Dn),
      ),
      talentAt(
        0,
        1,
        "smite_dmg",
        cs(withIcon(skillDmgTalent("Mazazo", "holy_smite", 0.06, 5), "iq_exposion_blaster"), Dn),
      ),
      talentAt(
        0,
        2,
        "ruwach_dmg",
        withIcon(skillDmgTalent("Orbes ardientes", "ruwach", 0.05, 5), "cd_argutus_vita"),
      ),
      talentAt(
        1,
        3,
        "increase_agi",
        multiStatTalent("Increase AGI", "al_incagi", [moveSpeedBonus(0.015), hasteBonus(0.01)], 5),
      ),
      talentAt(
        2,
        1,
        "fervor",
        cs(
          Hi(
            "Fervor",
            "iq_sincere_faith",
            "fervorCharges",
            1,
            (t) =>
              translateText(
                `Golpe sagrado bendice ${Math.round(t)} ${Math.round(t) === 1 ? "ataque básico" : "ataques básicos"} más`,
              ),
            2,
          ),
          Dn,
        ),
        "smite_dmg",
      ),
      talentAt(
        1,
        2,
        "ruwach_count",
        withIcon(skillCountTalent("Más orbes", "ruwach", 1, 1, "orbe"), "cd_fidus_animus"),
        "ruwach_dmg",
      ),
      talentAt(2, 3, "iron_hand", cs(statTalent("Iron Hand", "mo_ironhand", critBonus(0.01), 5), Dn)),
      talentAt(
        4,
        0,
        "smite_cd",
        {
          name: "Castigo certero",
          icon: "ch_palmstrike",
          maxRank: 3,
          weapons: Dn,
          mod: { skill: BASIC, also: ["holy_smite"], per: {}, hit: (t) => ({ critDmg: 0.1 * t }) },
          desc: (t) => `+${10 * Math.max(1, t)}% de daño crítico en los ataques básicos y en Golpe sagrado.`,
        },
        "holy_sweep",
      ),
      talentAt(
        3,
        3,
        "triple_attack",
        cs(statTalent("Triple Attack", "mo_tripleattack", doubleCastBonus(0.01), 5), Dn),
      ),
      talentAt(
        3,
        2,
        "ruwach_cd",
        startSkillTalent(
          "ruwach",
          skillModTalent(
            "Orbes veloces",
            "iq_will_of_faith",
            "ruwach",
            { speed: 0.15 },
            (t) => `Los orbes de Ruwach giran un ${15 * t}% más rápido.`,
            1,
          ),
        ),
        "ruwach_count",
      ),
      talentAt(
        4,
        1,
        "blessed_hand",
        cs(
          withIcon(
            skillHitTalent(
              "Mano bendita",
              "holy_smite",
              (t) => ({ stun: 1 * t }),
              (t) => `Golpe sagrado aturde ${fmt1Comma(1 * Math.max(1, t))} s más.`,
              1,
            ),
            "mo_balkyoung",
          ),
          Dn,
        ),
      ),
      talentAt(4, 2, "investigate", statTalent("Investigate", "mo_investigate", ps(0.04))),
      talentAt(
        5,
        0,
        "holy_rhythm",
        {
          name: "Ritmo sagrado",
          icon: "iq_second_flame",
          maxRank: 3,
          weapons: Dn,
          mod: { skill: BASIC, also: ["holy_smite"], per: { cd: 0.06 }, own: { dmg: 0.06 } },
          desc: (t) =>
            `+${6 * Math.max(1, t)} de Celeridad en los ataques básicos y en Golpe sagrado, y +${6 * Math.max(1, t)}% de daño de los ataques básicos.`,
        },
        "smite_cd",
      ),
      talentAt(
        2,
        0,
        "holy_sweep",
        cs(Yf("Barrido sagrado", "iq_massive_f_blaster"), Dn),
        "bless_proc",
        "fervor",
      ),
      talentAt(
        5,
        2,
        "faith_power",
        cs(statTalent("Fuerza de la fe", "iq_first_faith_power", by(0.06), 2), Dn),
      ),
      talentAt(
        1,
        0,
        "bless_proc",
        cs(
          {
            name: "Bendición fugaz",
            icon: "iq_third_exor_flame",
            maxRank: 3,
            stat: (t, e) => {
              t.ext.blessProc = (t.ext.blessProc ?? 0) + 0.02 * e;
              t.ext.blessCrit = (t.ext.blessCrit ?? 0) + 0.02 * e;
            },
            desc: (t) =>
              translateText(
                `Tus ataques básicos tienen un ${2 * Math.max(1, t)}% de probabilidad de lanzarte Blessing (aunque no la hayas aprendido). Mientras dura Blessing, tus ataques básicos tienen un +${2 * Math.max(1, t)}% de probabilidad de crítico.`,
              ),
          },
          Dn,
        ),
        "mace_mastery",
      ),
      talentAt(
        6,
        1,
        "light_strike",
        {
          name: "Orbes centinela",
          icon: "cd_framen",
          maxRank: 1,
          start: { skill: "holy_smite", level: 1 },
          stat: (t) => (t.ext.sentinel = 1),
          desc: () =>
            translateText(
              `Empiezas la partida con Golpe sagrado. Cada enemigo que golpea Golpe sagrado añade un orbe de Ruwach que gira a tu alrededor durante ${Ld.secs} s y pega un ${Math.round((Ld.dmg - 1) * 100)}% más que uno normal (como mucho ${Ld.max} a la vez; si llevas Ruwach, se suman a su anillo).`,
            ),
        },
        "blessed_hand",
      ),
    ],
  },
]);
const wK = (t) => ({
  apply: (e, a) => (e.chestDiscount += t * a),
  text: (e) => translateText(`Los cofres cuestan un ${Math.round(t * e * 100)}% menos`),
});
const MK = (t) => ({
  apply: (e, a) => (e.poisonDmg += t * a),
  text: (e) => translateText(`+${Math.round(t * e * 100)}% de daño de todos tus venenos`),
});
const CK = {
  name: "Venom Splasher",
  icon: "as_splasher",
  maxRank: 1,
  stat: (t) => (t.poisonSpread += 1),
  desc: () =>
    translate(
      "Cuando muere un enemigo envenenado, sus venenos pasan a otro enemigo a 2 m o menos que no esté envenenado, con la misma potencia y la duración entera.",
    ),
};
const AK = (t) => ({
  apply: (e, a) => (e.poisonFast += t * a),
  text: (e) =>
    translateText(
      `Tus venenos duran un ${Math.round(t * e * 100)}% menos y hacen el mismo daño total en ese tiempo`,
    ),
});
const EK = {
  name: "Adrenaline Rush",
  icon: "bs_adrenaline",
  maxRank: 1,
  stat: (t) => (t.sonicBlow += 1),
  desc: () =>
    translateText(
      `Al lanzar Fan of Knives, Throw Stone o Sand Attack, esas tres skills ganan +${kr.haste} de Celeridad y +${Math.round(kr.dmg * 100)}% de daño durante ${kr.seconds} s.`,
    ),
};
const gC = 3;
const PK = {
  name: "Salida de las sombras",
  icon: "gc_counterslash",
  maxRank: 1,
  stat: (t) => (t.hideFan = Math.max(t.hideFan, gC)),
  desc: () =>
    translateText(
      `Al salir de Hiding lanzas un Fan of Knives con un ${gC * 100}% de su daño, aunque no tengas la skill.`,
    ),
};
const W0 = { value: 0.001, secs: 1 };
const kK = {
  name: "Dimension Door",
  icon: "sc_dimensiondoor",
  maxRank: 3,
  stat: (t, e) => {
    t.stepDmg += 0.01 * e;
    t.stepPickup = Math.max(t.stepPickup, 2 * PX_PER_METER);
    t.ext.stepLifesteal = W0.value;
  },
  desc: (t) =>
    translateText(
      `Mientras dura el buff de Shadowstep: +${Math.max(1, t)}% de daño y 2 m más de radio de recogida. Durante ${W0.secs} s tras usarlo, un ${String(W0.value * 100).replace(".", ",")}% de robo de vida.`,
    ),
};
const jh = { pct: 0.3, m: 2, n: 2 };
const vC = { chance: 0.4, dmg: 0.3 };
const TK = {
  name: "Emboscada",
  icon: "rg_closeconfine",
  maxRank: 1,
  stat: (t) => (t.ext.critSplash = jh.pct),
  desc: () =>
    translateText(
      `Tus golpes críticos salpican: los ${jh.n} enemigos más cercanos al golpeado, a ${jh.m} m o menos, se llevan un ${Math.round(jh.pct * 100)}% del golpe.`,
    ),
};
const zK = {
  name: "Sombra errante",
  icon: "gc_cloakingexceed",
  maxRank: 1,
  stat: (t) => (t.stepChain = Math.max(t.stepChain, 2)),
  desc: () =>
    translateText(
      `Shadowstep salta a 2 enemigos más (si no hay más, repite sobre el mismo). Cada salto deja un círculo de Caltrops donde apareces, aunque no tengas la skill. Tras el último salto, tus ataques básicos hacen el ${jT * 100}% de su daño durante ${BT} s.`,
    ),
};
const RK = (t) => ({
  apply: (e, a) => (e.poisonVuln += t * a),
  text: (e) =>
    translateText(`Los enemigos envenenados reciben un ${Math.round(t * e * 100)}% más de daño de todo`),
});
const qK = (t) => ({
  apply: (e, a) => (e.poisonSlow += t * a),
  text: (e) => translateText(`Los enemigos envenenados van un ${Math.round(t * e * 100)}% más lentos`),
});
const LK = (t) => ({
  apply: (e, a) => (e.poisonTime += t * a),
  text: (e) => translateText(`Todos tus venenos duran ${fmt1Comma(t * e)} s más`),
});
const DK = {
  name: "Venenos combinados",
  icon: "gc_venomimpress",
  maxRank: 1,
  stat: (t) => (t.poisonStack += 1),
  desc: () =>
    translate(
      "Los venenos de skills distintas se suman sobre el mismo enemigo. Sin este talento, solo hace daño el más fuerte.",
    ),
};
const bC = 0.05;
const yC = withIcon(skillDmgTalent("Maestría con la hoja", BASIC, 0.04, 5), "rg_backstap");
const FK = {
  ...yC,
  gearStat: { weapons: ["단검", "카타르"], stat: (t, e) => (t.basicExpBonus += bC * e) },
  desc: (t) =>
    `${yC.desc(t)} ${translateText(`Con daga o katar, tu ataque básico escala un ${Math.round((bC / 0.5) * 100 * Math.max(1, t))}% mejor con el ATK.`)}`,
};
const BK = (t) => ({ poisonTime: t });

export { AK, BK, CK, DK, EK, FK, LK, MK, PK, RK, TK, jh, kK, qK as qK_2, vC, wK, zK };
