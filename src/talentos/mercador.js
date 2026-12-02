import { translate, translateText } from "../i18n/traducao.js";
import {
  Ed,
  Sn_2 as Sn,
  areaBonus,
  armorBonus,
  bossUndeadBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  doubleCastBonus,
  hasteBonus,
  maxHpBonus,
  moveSpeedBonus,
  wl,
  wn,
} from "../dados/itens.js";
import { tl_2 as tl } from "../habilidades/gatuno.js";
import { UT_2 as UT } from "../habilidades/mercador.js";
import {
  BASIC,
  Cl,
  ZT,
  cr,
  cs,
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
  withIcon,
} from "./arvores.js";
import { wK } from "./arqueiro.js";

const jK = (t) => ({
  apply: (e, a) => (e.freeChest += t * a),
  text: (e) => translateText(`${Math.round(t * e * 100)}% de que abrir un cofre salga gratis`),
});
const IK = {
  name: "Maximize Power",
  icon: "bs_maximize",
  maxRank: 1,
  mod: { skill: "mammonite", per: {}, hit: () => ({ zenyCost: 5 }) },
  desc: () =>
    translate(
      "Mammonite gasta 5 zeny al usarse (si los tienes) y entonces hace +35% de daño y un 15% de su daño a los enemigos a 1,5 m de su objetivo (crece con el alcance cuerpo a cuerpo). En la Endless Tower, donde no hay zeny, lo hace siempre sin gastar nada.",
    ),
};
const HK = {
  name: "Arrollar",
  icon: "mt_rush_quake",
  maxRank: 5,
  mod: { skill: "cart_rush", per: { reach: 0.05 } },
  stat: (t, e) => (t.ext.rushCart = (t.ext.rushCart ?? 0) + 0.2 * e),
  desc: (t) =>
    `Cart Rush llega un +${5 * Math.max(1, t)}% más lejos y, al frenar, tiene un ${20 * Math.max(1, t)}% de probabilidad de lanzar Cart Revolution con un ${Math.round(UT * 100)}% de su daño (con sus mejoras si la has aprendido).`,
};
const NK = {
  name: "Gran comerciante",
  icon: "bs_making_scrolls",
  maxRank: 1,
  stat: (t) => (t.ext.greatMerchant = 1),
  desc: () =>
    translate(
      "Las cápsulas de Vending hacen un 50% más de daño y marcan 10 s a los que alcanzan: si mueren marcados, sueltan zeny de más.",
    ),
};
const GK = {
  name: "Premio doble",
  icon: "mc_cartdecorate",
  maxRank: 1,
  stat: (t) => (t.ext.vendDouble = 1),
  desc: () => "El doble casteo afecta a las cápsulas de Vending: cada una puede salir dos veces.",
};
cr("merchant", [
  {
    name: "Comercio",
    icon: "mc_overcharge",
    desc: "Zeny Rain, Vending y zeny: el dinero como arma.",
    talents: [
      talentAt(0, 0, "overcharge", statTalent("Overcharge", "mc_overcharge", Sn(0.02), 5)),
      talentAt(1, 0, "haggle", statTalent("Regateo", "bs_unfairlytrick", wn(0.04), 5)),
      talentAt(0, 3, "discount", statTalent("Discount", "mc_discount", wl(0.08), 5)),
      talentAt(
        0,
        1,
        "zeny_count",
        withIcon(skillCountTalent("Lluvia densa", "zeny_rain", 1), "gn_slingitem"),
      ),
      talentAt(1, 2, "vend_cd", statTalent("Reposición", "nc_repair", hasteBonus(0.02))),
      talentAt(1, 3, "good_eye", statTalent("Buen ojo", "mc_identify", wK(0.04))),
      talentAt(2, 3, "zeny_slow", statTalent("Calderilla", "ws_createcoin", jK(0.01), 1), "good_eye"),
      talentAt(
        2,
        0,
        "zeny_self",
        {
          name: "Lluvia a tus pies",
          icon: "nc_selfdestruction",
          maxRank: 1,
          stat: (t) => (t.zenySelf = 1),
          mod: { skill: "zeny_rain", per: { dmg: -0.2, area: 0.15 } },
          desc: () =>
            "Zeny Rain cae sobre ti en vez de sobre un grupo de enemigos: hace un 20% menos de daño y tiene un 15% más de área.",
        },
        "zeny_mark",
      ),
      talentAt(
        2,
        1,
        "zeny_mark",
        startSkillTalent(
          "zeny_rain",
          withIcon(
            skillHitTalent(
              "Marca duradera",
              "zeny_rain",
              (t) => ({ zenyMark: 2 * t }),
              (t) => `La marca de Zeny Rain dura ${2 * Math.max(1, t)} s más.`,
              3,
            ),
            "nc_infraredscan",
          ),
        ),
        "zeny_count",
      ),
      talentAt(
        5,
        2,
        "vend_lure",
        withIcon(skillAreaTalent("Reclamo", "vending", 0.08), "nc_magicdecoy"),
        "vend_dur",
      ),
      talentAt(4, 0, "vend_double", GK),
      talentAt(
        5,
        0,
        "vend_efficient",
        skillModTalent(
          "Carga eficiente",
          "bs_greed",
          "vending",
          { double: 0.05 },
          (t) => `Las cápsulas de Vending tienen un +${5 * Math.max(1, t)}% de doble casteo.`,
        ),
        "vend_double",
      ),
      talentAt(
        3,
        2,
        "vend_dur",
        skillModTalent(
          "Liquidación",
          "nc_mainframe",
          "vending",
          { duration: 0.05 },
          (t) => `Vending dura un +${5 * Math.max(1, t)}%.`,
          5,
        ),
      ),
      talentAt(
        3,
        3,
        "zeny_cd",
        multiStatTalent("Bolsa amplia", "ws_createnugget", [maxHpBonus(10), damageBonus(0.02)]),
      ),
      talentAt(
        3,
        1,
        "zeny_pierce",
        {
          name: "Saldo",
          icon: "nc_axeboomerang",
          maxRank: 1,
          mod: { skill: "cart_revolution", per: {}, hit: () => ({ zenyVuln: 1 }) },
          desc: () =>
            "Los marcados por Zeny Rain también reciben más daño de Cart Revolution, como de Mammonite.",
        },
        "zeny_mark",
      ),
      talentAt(2, 2, "investment", statTalent("Inversión", "ws_systemcreate", damageBonus(0.04))),
      talentAt(6, 2, "vending", startSkillTalent("vending", NK), "vend_lure"),
    ],
  },
  {
    name: "Carro",
    icon: "mc_cartrevolution",
    desc: "Cart Revolution y Cart Rush: el carro como arma y escudo.",
    talents: [
      talentAt(0, 0, "pushcart", statTalent("Pushcart", "mc_pushcart", moveSpeedBonus(0.015), 5)),
      talentAt(
        0,
        1,
        "cart_dmg",
        withIcon(skillDmgTalent("Carro pesado", "cart_revolution", 0.06, 5), "gn_cartcannon"),
      ),
      talentAt(0, 2, "rush_dmg", withIcon(skillDmgTalent("Embestida", "cart_rush", 0.08), "mt_rush_strike")),
      talentAt(1, 0, "reinforced", statTalent("Carro reforzado", "bs_orideocon", armorBonus(0.4))),
      talentAt(
        2,
        1,
        "cart_cd",
        withIcon(skillCdTalent("Ruedas engrasadas", "cart_revolution", 0.05), "ws_cartboost"),
        "cart_dmg",
      ),
      talentAt(
        5,
        3,
        "cart_area",
        withIcon(skillAreaTalent("Carro de largo alcance", "cart_revolution", 0.06), "gn_cart_tornado"),
        "momentum",
      ),
      talentAt(
        2,
        2,
        "rush_cd",
        withIcon(skillCdTalent("Ruedas nuevas", "cart_rush", 0.06), "nc_hovering"),
        "rush_dmg",
      ),
      talentAt(5, 2, "brute", statTalent("Fuerza bruta", "bs_steel", maxHpBonus(10))),
      talentAt(
        2,
        3,
        "enlarge_cd",
        withIcon(skillCdTalent("Carga aligerada", "enlarge_weight", 0.06), "nc_neutralbarrier"),
        "enlarge_dur",
      ),
      talentAt(3, 2, "rush_stun", startSkillTalent("cart_rush", HK), "rush_cd"),
      talentAt(
        4,
        2,
        "cart_count",
        withIcon(skillCountTalent("Doble vuelta", "cart_revolution", 1, 1, "objetivo"), "gn_remodeling_cart"),
        "rush_knock",
      ),
      talentAt(
        0,
        3,
        "enlarge_dur",
        skillModTalent(
          "Carga máxima",
          "am_cp_armor",
          "enlarge_weight",
          { duration: 0.15 },
          (t) => `Enlarge Weight Limit dura un +${15 * t}%.`,
          2,
        ),
      ),
      talentAt(4, 1, "rush_knock", statTalent("Golpe certero", "mt_twoaxedef", critBonus(0.01), 3)),
      talentAt(
        3,
        0,
        "axe_mastery",
        cs(statTalent("Maestría con hacha", "am_axemastery", damageBonus(0.05), 2), ["양손도끼"]),
      ),
      talentAt(3, 3, "momentum", statTalent("Momento", "nc_powerswing", areaBonus(0.03), 3)),
      talentAt(
        6,
        1,
        "cart_termination",
        startSkillTalent("cart_revolution", {
          name: "Cart Termination",
          icon: "ws_carttermination",
          maxRank: 1,
          stat: (t) => (t.cartSolo = 3),
          mod: { skill: "cart_revolution", per: { speed: 0.5 } },
          desc: () =>
            translateText(
              "Cart Revolution hace +300% de daño cuando solo alcanza a un enemigo y su carro vuela un +50% más rápido.",
            ),
        }),
        "rush_knock",
      ),
    ],
  },
  {
    name: "Herrería",
    icon: "mc_mammonite",
    desc: "Mammonite, gritos y el golpe del arma.",
    talents: [
      talentAt(0, 0, "strength", statTalent("Fuerza", "bs_axe", damageBonus(0.02), 5)),
      talentAt(
        0,
        1,
        "mammo_dmg",
        withIcon(skillDmgTalent("Zeny pesado", "mammonite", 0.06, 5), "mt_mighty_smash"),
      ),
      talentAt(
        1,
        0,
        "weapon_research",
        withIcon(skillDmgTalent("Weapon Research", BASIC, 0.1), "bs_weaponresearch"),
      ),
      talentAt(
        1,
        1,
        "mammo_cd",
        withIcon(skillCdTalent("Golpe rápido", "mammonite", 0.05), "mt_powerful_swing"),
      ),
      talentAt(
        0,
        2,
        "uproar_cd",
        withIcon(skillCdTalent("Grito frecuente", "crazy_uproar", 0.06), "bs_adrenaline2"),
      ),
      talentAt(
        2,
        1,
        "mammo_area",
        withIcon(
          skillHitTalent(
            "Impacto",
            "mammonite",
            (t) => ({ zenyBonus: 0.1 * t }),
            (t) => `Mammonite hace un +${10 * Math.max(1, t)}% más a los marcados por Zeny Rain.`,
            2,
          ),
          "mt_axe_stomp",
        ),
      ),
      talentAt(
        2,
        2,
        "uproar_dur",
        skillModTalent(
          "Grito potente",
          "mc_loud_on",
          "crazy_uproar",
          { count: 1 },
          (t) => `Crazy Uproar da ${Math.max(1, t)} carga${t > 1 ? "s" : ""} más.`,
          2,
        ),
        "uproar_cd",
      ),
      talentAt(2, 3, "aim", statTalent("Puntería", "bs_weaponperfect", critBonus(0.01), 5)),
      talentAt(
        3,
        0,
        "hilt",
        ZT(statTalent("Hilt Binding", "bs_hiltbinding", Ed(0.05), 2)),
        "weapon_research",
      ),
      talentAt(
        3,
        1,
        "hammerfall",
        withIcon(
          skillHitTalent(
            "Hammer Fall",
            "mammonite",
            Cl(0.05),
            (t) => `Mammonite aturde con un ${5 * Math.max(1, t)}% de probabilidad.`,
            5,
          ),
          "bs_hammerfall",
        ),
      ),
      talentAt(3, 2, "armor_break", statTalent("Rompecorazas", "bs_findingore", bossUndeadBonus(0.04))),
      talentAt(4, 3, "crit_hit", statTalent("Golpe crítico", "ws_overthrustmax", critDamageBonus(0.1), 2)),
      talentAt(4, 0, "adrenaline", withIcon(skillCdTalent("Adrenaline Rush", BASIC, 0.05), "bs_adrenaline")),
      talentAt(1, 3, "overthrust", statTalent("Over Thrust", "bs_overthrust", doubleCastBonus(0.02))),
      talentAt(5, 2, "melt", {
        name: "Meltdown",
        icon: "ws_meltdown",
        maxRank: 2,
        stat: (t, e) => (t.ext.meltdown = (t.ext.meltdown ?? 0) + tl.dmg * e),
        desc: (t) =>
          translateText(
            `Tus ataques básicos dejan al enemigo fundido ${fmt1Comma(tl.secs)} s: Mammonite le hace un ${Math.round(tl.dmg * 100) * Math.max(1, t)}% más de daño. Mammonite lo deja fundido ${fmt1Comma(tl.secs)} s para tus ataques básicos, que le hacen un ${Math.round(tl.dmg * 100) * Math.max(1, t)}% más.`,
          ),
      }),
      talentAt(6, 1, "maximize", startSkillTalent("mammonite", IK), "hammerfall"),
    ],
  },
]);
