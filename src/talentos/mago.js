import { translateText } from "../i18n/traducao.js";
import {
  an,
  areaBonus,
  armorBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  doubleCastBonus,
  hasteBonus,
  maxHpBonus,
  regenBonus,
} from "../dados/itens.js";
import { nM } from "../habilidades/parametros.js";
import { zT_2 as zT } from "../habilidades/mago.js";
import {
  Bh_2 as Bh,
  O0,
  SK,
  U0,
  V0,
  cr,
  fmt1Comma,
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
  vy,
  withIcon,
  xK,
} from "./arvores.js";

cr("mage", [
  {
    name: "Fuego",
    icon: "mg_firebolt",
    desc: "Fire Bolt, Fire Wall y llamas orbitales.",
    talents: [
      talentAt(0, 0, "firebolt_dmg", skillDmgTalent("Llama viva", "firebolt", 0.04, 5)),
      talentAt(1, 1, "firewall_dmg", skillDmgTalent("Muro abrasador", "fire_wall", 0.04, 5)),
      talentAt(0, 2, "inner_heat", statTalent("Calor interior", "sa_elementfire", critBonus(0.01), 5)),
      talentAt(0, 3, "firebolt_bolts", U0("Ráfaga ígnea", "firebolt", "wl_summonfb")),
      talentAt(1, 0, "fire_infusion", O0("Infusión de fuego", "fire"), "firebolt_dmg"),
      talentAt(
        2,
        3,
        "firebolt_count",
        {
          name: "Fuego múltiple",
          icon: "sa_flamelauncher",
          maxRank: 1,
          mod: { skill: vy("fire"), per: { targets: 1 } },
          desc: () =>
            "Tus hechizos de fuego que eligen objetivo (Fire Bolt, el ataque infusionado de fuego...) alcanzan a 1 enemigo más a la vez.",
        },
        "combustion",
      ),
      talentAt(
        2,
        1,
        "firewall_cd",
        startSkillTalent(
          "fire_wall",
          withIcon(skillCdTalent("Muro rápido", "fire_wall", 0.06), "wz_firepillar"),
        ),
        "firewall_dmg",
      ),
      talentAt(
        1,
        3,
        "combustion",
        Bh(
          "Combustión",
          "fire",
          "mg_fireball",
          (t) => ({ burn: 0.225 * t }),
          (t) =>
            `Tus hechizos de fuego queman al objetivo: sufre un ${fmt1Comma(22.5 * Math.max(1, t))}% del daño del golpe como fuego durante 10 s (se suma si ya ardía).`,
        ),
      ),
      talentAt(
        2,
        2,
        "sight_count",
        withIcon(skillCountTalent("Más llamas", "sight", 1, 3, "llama"), "wz_sightrasher"),
      ),
      talentAt(
        1,
        2,
        "pyro",
        statTalent("Pirotecnia", "wz_sightblaster", critDamageBonus(0.1), 2),
        "inner_heat",
      ),
      talentAt(3, 3, "warmth", statTalent("Calor reconfortante", "so_warmer", regenBonus(0.2), 5)),
      talentAt(4, 1, "eternal_fire", {
        name: "Fuego eterno",
        icon: "am_flamecontrol",
        maxRank: 5,
        mod: { skill: vy("fire"), per: { cd: 0.05 } },
        desc: (t) =>
          `+${5 * Math.max(1, t)} de Celeridad en tus hechizos de fuego (también el ataque infusionado de fuego).`,
      }),
      talentAt(3, 0, "fire_conduit", V0("Conducto ígneo", "fire", "sa_autospell"), "fire_infusion"),
      talentAt(5, 3, "heat_wave", statTalent("Ola de calor", "wz_heaven", areaBonus(0.03))),
      talentAt(
        4,
        2,
        "orbit_flames",
        startSkillTalent(
          "sight",
          skillModTalent(
            "Llamas orbitales",
            "hw_magicpower",
            "sight",
            { dmg: 0.07, speed: 0.1 },
            (t) => `Sight hace +${7 * t}% de daño y gira un ${10 * t}% más rápido.`,
            2,
          ),
        ),
        "sight_count",
      ),
      talentAt(5, 0, "pyromaniac", {
        name: "Pirómano",
        icon: "wl_hellinferno",
        maxRank: 1,
        stat: (t) => (t.burnCrit = 1),
        desc: () =>
          "La quemadura de Combustión también puede ser crítica: cada pulso tira su propio crítico.",
      }),
      talentAt(4, 3, "firestorm", {
        name: "Firestorm",
        icon: "wz_meteorstorm",
        maxRank: 1,
        stat: (t) => (t.firestorm = 1),
        desc: () =>
          translateText(
            `Thunderstorm pasa a ser una tormenta de fuego: tornados de llamas en vez de rayos, y hace un ${Math.round((zT - 1) * 100)}% más de daño. Es un hechizo de fuego: se lleva los talentos de fuego (Combustión, Fuego múltiple, Fuego eterno...) en vez de los de rayo.`,
          ),
      }),
      talentAt(
        6,
        1,
        "meteor",
        {
          name: "Fuego gemelo",
          icon: "wz_meteor",
          maxRank: 1,
          stat: (t) => (t.fireMirror = 0.2),
          desc: () =>
            "Cada hechizo de fuego que lanzas se repite al momento sobre otro objetivo (o, si es de área, sobre otro grupo) con un 20% de su daño: los mismos bolts y efectos. Si no hay otro enemigo, se pierde.",
        },
        "eternal_fire",
      ),
    ],
  },
  {
    name: "Hielo",
    icon: "mg_frostdiver",
    desc: "Congela y controla a la horda.",
    talents: [
      talentAt(0, 0, "coldbolt_dmg", skillDmgTalent("Frío penetrante", "coldbolt", 0.08, 5)),
      talentAt(0, 3, "coldbolt_bolts", U0("Ráfaga gélida", "coldbolt", "wl_summonwb")),
      talentAt(0, 2, "frost_dmg", statTalent("Increase SP Recovery", "mg_srecovery", hasteBonus(0.04), 5)),
      talentAt(
        1,
        1,
        "energy_coat",
        statTalent("Energy Coat", "mg_energycoat", damageReductionBonus(0.015), 5),
      ),
      talentAt(1, 0, "water_infusion", O0("Infusión de hielo", "water"), "coldbolt_dmg"),
      talentAt(
        1,
        3,
        "freeze",
        Bh(
          "Congelación",
          "water",
          "wz_frostnova",
          (t) => ({ freezeChance: 0.06 * t }),
          (t) => `Tus hechizos de hielo congelan con un +${6 * Math.max(1, t)}% de probabilidad.`,
          5,
        ),
      ),
      talentAt(
        2,
        3,
        "shatter",
        Bh(
          "Fragmentación",
          "water",
          "wz_icewall",
          (t) => ({ mark: 0.05 * t, markTime: 3 }),
          (t) =>
            `Los enemigos que alcanzan tus hechizos de hielo reciben un +${5 * Math.max(1, t)}% de daño durante 3 s.`,
          2,
        ),
        "freeze",
      ),
      talentAt(
        2,
        2,
        "glaciation",
        withIcon(
          skillHitTalent(
            "Glaciación",
            "frost_diver",
            (t) => ({ freeze: 0.3 * t }),
            (t) => `Frost Diver congela ${fmt1Comma(0.3 * Math.max(1, t))} s más.`,
            5,
          ),
          "sa_elementwater",
        ),
      ),
      talentAt(1, 2, "frost_armor", statTalent("Armadura de escarcha", "sa_deluge", armorBonus(0.5), 3)),
      talentAt(
        4,
        1,
        "ice_rain",
        Bh(
          "Deep Freeze",
          "water",
          "wl_jackfrost",
          (t) => ({ frozenBonus: 0.2 * t }),
          (t) =>
            `Tus hechizos de hielo hacen un +${20 * Math.max(1, t)}% de daño a los enemigos congelados o helados (ralentizados por un hechizo de hielo).`,
          5,
        ),
      ),
      talentAt(
        3,
        2,
        "frost_chain",
        withIcon(skillCountTalent("Escarcha en cadena", "frost_diver", 1, 2, "objetivo"), "wz_stormgust"),
        "glaciation",
      ),
      talentAt(3, 0, "water_conduit", V0("Conducto gélido", "water", "so_spellfist"), "water_infusion"),
      talentAt(3, 3, "winter_skin", statTalent("Piel de invierno", "sa_landprotector", maxHpBonus(8), 5)),
      talentAt(
        5,
        0,
        "slow",
        {
          name: "Escarcha persistente",
          icon: "wz_quagmire",
          maxRank: 1,
          stat: (t) => (t.allColdBolt = 1),
          desc: () =>
            "Fire Bolt y Lightning Bolt se convierten en Cold Bolt: siguen siendo habilidades aparte, pero los tres comparten las mejoras de la partida (cada uno lanza los bolts de todos), los talentos y el Deity de Cold Bolt. Los bolts hacen un 40% menos de daño.",
        },
        "water_conduit",
      ),
      talentAt(
        5,
        2,
        "frost_area",
        startSkillTalent("frost_diver", {
          name: "Ventisca",
          icon: "sa_violentgale",
          maxRank: 1,
          mod: { skill: "frost_diver", per: {}, hit: () => ({ freezeNova: 2 }) },
          desc: () =>
            "Frost Diver suelta una nova de hielo al impactar que congela a todos los enemigos a 2 m (crece con el área).",
        }),
        "frost_chain",
      ),
      talentAt(
        6,
        1,
        "eternal_winter",
        {
          name: "Estallido helado",
          icon: "wz_waterball",
          maxRank: 1,
          stat: (t) => (t.ext.iceBurst = 1),
          desc: () =>
            translateText(
              `Cuando muere un enemigo congelado, revienta y hace un ${Math.round(nM.pct * 100)}% de su vida máxima a los que tiene a ${fmt1Comma(nM.r)} m (crece con el área). Es daño de hielo.`,
            ),
        },
        "ice_rain",
      ),
    ],
  },
  {
    name: "Arcano",
    icon: "mg_soulstrike",
    desc: "Almas, rayos y tormentas. Enfriamiento y casteo.",
    talents: [
      talentAt(0, 3, "soul_dmg", skillDmgTalent("Alma poderosa", "soul_strike", 0.04, 5)),
      talentAt(0, 0, "lightning_dmg", skillDmgTalent("Alto voltaje", "lightning", 0.04, 5)),
      talentAt(0, 2, "lightning_bolts", U0("Ráfaga voltaica", "lightning", "wl_summonbl")),
      talentAt(1, 2, "quick_cast", statTalent("Conjuro veloz", "sa_freecast", an(0.05), 5)),
      talentAt(1, 0, "wind_infusion", O0("Infusión de rayo", "wind"), "lightning_dmg"),
      talentAt(2, 2, "stone_curse", multiStatTalent("Stone Curse", "mg_stonecurse", [SK(0.01), xK])),
      talentAt(
        1,
        3,
        "soul_count",
        {
          name: "Legión de almas",
          icon: "hw_souldrain",
          maxRank: 2,
          mod: { skill: "soul_strike", per: { bolts: 1 } },
          desc: (t) =>
            `+${Math.max(1, t)} ${Math.max(1, t) === 1 ? "alma" : "almas"} de Soul Strike sobre cada objetivo.`,
        },
        "soul_dmg",
      ),
      talentAt(1, 1, "storm_dmg", skillDmgTalent("Tormenta furiosa", "thunderstorm", 0.05)),
      talentAt(
        2,
        1,
        "storm_area",
        withIcon(skillAreaTalent("Frente tormentoso", "thunderstorm", 0.1, 2), "wz_heavendrive"),
        "storm_dmg",
      ),
      talentAt(
        3,
        1,
        "storm_cd",
        skillModTalent(
          "Tormenta rápida",
          "sa_lightningloader",
          "thunderstorm",
          { cast: 0.05 },
          (t) => `+${5 * t} de rapidez de casteo en Thunderstorm.`,
        ),
        "storm_area",
      ),
      talentAt(
        3,
        2,
        "napalm_area",
        skillModTalent(
          "Napalm potenciado",
          "hw_napalmvulcan",
          "napalm",
          { dmg: 0.04, area: 0.04 },
          (t) => `Napalm Beat hace +${4 * t}% de daño y tiene +${4 * t}% de área.`,
          5,
        ),
      ),
      talentAt(3, 0, "wind_conduit", V0("Conducto voltaico", "wind", "wl_release"), "wind_infusion"),
      talentAt(
        5,
        0,
        "double_cast",
        withIcon(statTalent("Double Casting", "pf_doublecasting", doubleCastBonus(0.02)), "pf_doublecasting"),
      ),
      talentAt(
        5,
        2,
        "arcane_power",
        multiStatTalent("Poder arcano", "hw_magiccrasher", [damageBonus(0.02), hasteBonus(0.01)]),
      ),
      talentAt(
        4,
        2,
        "clearcast",
        startSkillTalent("napalm", {
          name: "Clearcast",
          icon: "pf_memorize",
          maxRank: 2,
          stat: (t, e) => (t.clearcast += 0.1 * e),
          desc: (t) =>
            `Al lanzar Soul Strike, ${10 * Math.max(1, t)}% de probabilidad de reiniciar el enfriamiento de Napalm Beat.`,
        }),
        "napalm_area",
      ),
      talentAt(
        3,
        3,
        "soul_split",
        {
          name: "Alma dividida",
          icon: "wl_soulexpansion",
          maxRank: 5,
          start: { skill: "soul_strike", level: 1 },
          mod: { skill: "soul_strike", per: {}, hit: (t) => ({ soulSplit: 0.2 * t }) },
          desc: (t) =>
            `Empiezas la partida con Soul Strike. Cada alma de Soul Strike que golpea suelta otra alma hacia otro monstruo cercano, con el ${20 * Math.max(1, t)}% de su daño.`,
        },
        "soul_count",
      ),
      talentAt(
        6,
        3,
        "soul_ward",
        {
          name: "Escudo de almas",
          icon: "so_elemental_shield",
          maxRank: 1,
          mod: { skill: "soul_strike", per: {}, hit: () => ({ soulWard: 0.02 }) },
          desc: () =>
            "Cada monstruo que matas con Soul Strike te da un 2% de reducción de daño durante 6 s, acumulable hasta un 20%.",
        },
        "soul_split",
      ),
      talentAt(
        6,
        1,
        "lord_of_storms",
        startSkillTalent("thunderstorm", {
          name: "Electrical Mayhem",
          icon: "wz_vermilion",
          maxRank: 1,
          mod: { skill: "thunderstorm", per: { area: 0.4 } },
          stat: (t) => (t.stormVortex = 1),
          desc: () =>
            translateText(
              "Thunderstorm tiene +40% de área, arrastra a los monstruos hacia su centro y los ralentiza 2 s.",
            ),
        }),
        "storm_cd",
      ),
    ],
  },
]);
