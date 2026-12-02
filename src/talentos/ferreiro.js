import { Sprite } from "../../vendor/pixi/Sprite.js";
import { assets, audio } from "../motor/recursos.js";
import { lightningStrike } from "../efeitos/raios-desenho.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  Cs,
  Sn_2 as Sn,
  armorBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  hasteBonus,
  maxHpBonus,
  nc,
  nn_2 as nn,
  regenBonus,
  wn,
  yi_2 as yi,
} from "../dados/itens.js";
import { Mi, constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill } from "../habilidades/base.js";
import { Cn_2 as Cn } from "../habilidades/tipo-projetil.js";
import { PulseSkill } from "../habilidades/tipo-pulso.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { E1_2 as E1, If } from "../habilidades/tipo-zeny.js";
import { Es_2 as Es, anchorTo, effectAt } from "../dados/atributos.js";
import { HIT_SOUNDS, defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { BASIC } from "./arvores.js";
import { talentKit } from "./justiceiro.js";
import { gc, learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Jo_2 as Jo, pctComma } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, sh, st, sm, capMod, ic, wpn } = talentKit;
const sp = "blacksmith";
const tY = gc(
  (t, e) => (t.chestDiscount += e),
  (t) => `Los cofres cuestan un ${pctComma(t)} menos`,
);
const oY =
  (t = 1.3) =>
  () => {
    const sprite = new Sprite(assets.itemTextures.get(1301));
    sprite.anchor.set(0.5);
    sprite.scale.set(t);
    return sprite;
  };
defineSkill(
  "axe_tornado",
  "Axe Tornado",
  "nc_axetornado",
  { cd: 8, type: "aoe", tags: ["aura", "area", "melee", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Giras con el arma tres veces: cada vuelta daña y aparta a los enemigos de tu alrededor."
      : "+20% daño y +8% área.",
  (t) =>
    new PulseSkill(t, {
      halo: 16767136,
      cd: constant(8),
      dmg: scaleByLevel(17, 0.2),
      radius: scaleByLevel(125, 0.08),
      ticks: constant(3),
      interval: 0.25,
      sound: "hit_sword",
      hit: () => ({ knock: 80, ...HIT_SOUNDS.LENS_ONLY }),
      fx: (e, a, o, s) => Mi(E1(a, o - 25, s, 16767136), 25),
    }),
);
defineSkill(
  "axe_boomerang",
  "Axe Boomerang",
  "nc_axeboomerang",
  { cd: 7, type: "projectile", tags: ["melee", "projectile", "pierce", "return", "physical", "neutral"] },
  (t) => (t === 1 ? "Lanzas un hacha que gira, atraviesa a todos los enemigos y vuelve." : "+20% daño."),
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(7),
      dmg: scaleByLevel(32, 0.2),
      count: constant(1),
      speed: 470,
      aim: "spread",
      pierce: constant(99),
      returns: true,
      radius: 24,
      life: 1.2,
      spin: 16,
      view: oY(),
      orient: null,
      sound: "nj_throw",
      hit: () => ({ knock: 90, ...HIT_SOUNDS.LENS }),
    }),
);
const o2 = 0.12;
const I5 = 0.2;
defineSkill(
  "weapon_perfection",
  "Weapon Perfection",
  "bs_weaponperfect",
  { cd: 24, type: "buff", tags: ["buff"] },
  () => `Durante 14 s haces un ${o2 * 100}% más de daño, y un ${I5 * 100}% más a jefes y élites.`,
  (t) =>
    new TriggeredSkill(t, constant(24), (game, a, o) => {
      if (!game.nearestEnemy(450)) return false;
      const player = game.player,
        n = 14 * o.dur(game);
      audio.play("bs_refinesuccess", 0.5);
      player.cast();
      game.addFx(anchorTo(Es(player.x, player.y), player));
      game.addBuff("damage", o2, n, o.id);
      const r = extStat(game, "wpHaste");
      if (r) {
        game.addBuff("haste", r, n, o.id);
      }
      game.ext.wpUntil = game.time + n;
      return true;
    }),
);
defineSkill(
  "rush_quake",
  "Rush Quake",
  "mt_rush_quake",
  {
    cd: 12,
    type: "aoe",
    tags: ["aura", "area", "melee", "physical", "earth"],
    effects: [{ key: "stun", label: "Probabilidad de aturdir", base: 0.4, step: 0.08, max: 1, fmt: "pct" }],
  },
  (t) =>
    t === 1
      ? "Golpeas el suelo con todas tus fuerzas: la onda daña y puede aturdir a todos los enemigos de alrededor."
      : "+20% daño y +8% área.",
  (t) =>
    new PulseSkill(t, {
      halo: 16756832,
      cd: constant(12),
      dmg: scaleByLevel(40, 0.2),
      radius: scaleByLevel(150, 0.08),
      sound: "hammerfall",
      hit: (e, a) => ({ stun: 1.2, stunChance: a.eff("stun"), knock: 120, ...HIT_SOUNDS.LENS_ONLY }),
      fx: (e, a, o, s) => (
        lightningStrike(e, a, o, s),
        e.shake(0.25, 6),
        effectAt("str_dust", a, o, s / 90, 0)
      ),
    }),
);
defineSkill(
  "greed",
  "Greed",
  "bs_greed",
  { cd: 16, type: "aoe", tags: ["aura", "area", "melee", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Recoges de golpe todo el botín de alrededor y tu codicia golpea a los enemigos cercanos (te dan algo de zeny)."
      : "+20% daño y +8% área.",
  (t) =>
    new PulseSkill(t, {
      halo: 16769130,
      cd: constant(16),
      dmg: scaleByLevel(24, 0.2),
      radius: scaleByLevel(150, 0.08),
      sound: "ef_coin",
      hit: () => ({
        knock: 60,
        afterHit: (game, a) => {
          game.zeny += Math.round((1 + extStat(game, "greedZeny")) * game.stats.zenyMult);
          game.addFx(If(a.x, a.y));
        },
      }),
      fx: () => null,
      cast: (game, a) => {
        game.addBuff("pickup", 600, 0.6, "greed");
        game.addFx(Mi(E1(game.player.x, game.player.y - 20, a, 16769130), 20));
      },
    }),
);
defineSkill(
  "ore_discovery",
  "Ore Discovery",
  "bs_findingore",
  { cd: 11, type: "aoe", tags: ["ground", "area", "melee", "physical", "earth"] },
  (t) =>
    t === 1
      ? "Una lluvia de mineral cae sobre un grupo de enemigos: seis rocas que golpean y apartan."
      : "+1 roca y +15% daño.",
  (t) =>
    new Cn(t, {
      cd: constant(11),
      dmg: scaleByLevel(22, 0.15),
      ticks: (e) => 6 + Math.floor(e / 2),
      interval: 0.12,
      area: scaleByLevel(115, 0.06),
      tickRadius: 50,
      sound: "ef_hit4",
      hit: () => ({ knock: 100, ...HIT_SOUNDS.LENS_ONLY }),
      fxTick: (e, a, o, s) => effectAt("str_dust", a, o, s / 60, 0),
    }),
);
hooks.damageMult.push((t, e) =>
  (t.ext.wpUntil ?? 0) > t.time && (e.elite || e.def.boss) ? 1 + I5 + extStat(t, "wpBoss") : 1,
);
trees(sp, [
  buildClassTree(
    sp,
    {
      name: "Furia",
      icon: "nc_axetornado",
      desc: "Axe Tornado y Axe Boomerang: el hacha que gira y que vuela.",
      skills: ["axe_tornado", "axe_boomerang"],
      paths: [
        {
          name: "Torbellino",
          desc: "Axe Tornado más amplio, con más vueltas y más a menudo, hasta girar con tus golpes.",
          steps: [
            ic(sa("Giro amplio", "axe_tornado", 0.1, 3), "hs_bs_giant_axe"),
            ic(sn("Otra vuelta", "axe_tornado", 1, 2, "vuelta"), "nc_vulcanarm"),
            ic(sc("Inercia", "axe_tornado", 0.08, 3), "nc_boostknuckle"),
          ],
          final: procTalents.auto("axe_tornado.a", "axe_tornado", "Tornado reflejo", "nc_analyze"),
        },
        {
          name: "Tornado de acero",
          desc: "Axe Tornado pega más, desgarra y aturde, hasta un tornado de acero.",
          steps: [
            ic(sd("Torbellino de acero", "axe_tornado", 0.08, 3), "axe_furious"),
            talentEffects.bleed("Hacha dentada", "axe_tornado", "nc_armscannon", 3),
            talentEffects.stun("Golpe giratorio", "axe_tornado", "nc_b_sideslide", 0.06, 2),
          ],
          final: ic(
            capMod("Tornado de acero", "axe_tornado", { dmg: 0.3, count: 1, area: 0.15 }),
            "nc_selfdestruction",
          ),
        },
        {
          name: "Lluvia de hachas",
          desc: "Más hachas, más rápidas y más a menudo, que rebotan de enemigo en enemigo.",
          steps: [
            ic(sn("Dos hachas", "axe_boomerang", 1, 2, "hacha"), "itm_tomahawk"),
            ic(sc("Lanzamiento ligero", "axe_boomerang", 0.06, 3), "nc_coldslower"),
            sm(
              "Vuelo de hacha",
              "nc_disjoint",
              "axe_boomerang",
              { speed: 0.12, area: 0.08 },
              (t) => `Axe Boomerang vuela un ${12 * t}% más rápido y es un ${8 * t}% más grande.`,
              3,
            ),
          ],
          final: procTalents.chain("axe_boomerang.a", "axe_boomerang", "Hacha rebotadora", "nc_f_sideslide"),
        },
        {
          name: "Hacha arrojadiza",
          desc: "Axe Boomerang pega más, desgarra y con críticos, hasta un hacha de gigante.",
          steps: [
            ic(sd("Hacha arrojadiza", "axe_boomerang", 0.08, 3), "hs_bs_axe"),
            ic(
              sh(
                "Filo dentado",
                "axe_boomerang",
                (t) => ({ bleed: 0.15 * t }),
                (t) => `Axe Boomerang hace sangrar un ${15 * Math.max(1, t)}% de su daño en 3 s.`,
                3,
              ),
              "war_axe_il",
            ),
            talentEffects.crit("Golpe certero de hacha", "axe_boomerang", "nc_flamelauncher", 2),
          ],
          final: procTalents.heavy("axe_boomerang.b", "axe_boomerang", "Hacha del gigante", "nc_madolicence"),
        },
      ],
      passives: [
        wpn(st("Hachas pesadas", "nc_trainingaxe", damageBonus(0.03), 5), ["도끼", "양손도끼"]),
        st("Skin Tempering", "bs_skintemper", damageReductionBonus(0.01), 5),
        ic(sd("Brazo fuerte", BASIC, 0.05, 5), "bs_twohandsword"),
        st("Herrero robusto", "bs_iron", Cs(0.02), 5),
        st("Impulso", "nc_acceleration", hasteBonus(0.02), 5),
        st("Golpe demoledor", "nc_pilebunker", critDamageBonus(0.08), 5),
        st("Músculo", "nc_magma_eruption", critBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    sp,
    {
      name: "Forja",
      icon: "bs_weaponperfect",
      desc: "Weapon Perfection y Rush Quake: un arma perfecta y un martillazo que sacude el suelo.",
      skills: ["weapon_perfection", "rush_quake"],
      paths: [
        {
          name: "Temple duradero",
          desc: "Weapon Perfection dura más, se afila antes y da Celeridad, hasta no perder el filo.",
          steps: [
            sm(
              "Temple duradero",
              "bs_dagger",
              "weapon_perfection",
              { duration: 0.15 },
              (t) => `Weapon Perfection dura un ${15 * t}% más.`,
              3,
            ),
            ic(sc("Afilado rápido", "weapon_perfection", 0.08, 3), "bs_mace"),
            scaledStatTalent(
              "Temple",
              "bs_enchantedstone",
              "wpHaste",
              6,
              (t) => `Weapon Perfection da además ${Math.round(t)} de Celeridad`,
              2,
            ),
          ],
          final: procTalents.long("weapon_perfection.a", "weapon_perfection", "Filo eterno", "nc_researchfe"),
        },
        {
          name: "Filo para gigantes",
          desc: "Weapon Perfection pega más a los grandes y afilar te da crítico, velocidad y daño.",
          steps: [
            scaledStatTalent(
              "Filo para gigantes",
              "bs_spear",
              "wpBoss",
              0.05,
              (t) => `Weapon Perfection hace un ${pctComma(t)} más de daño a jefes y élites`,
              3,
            ),
            talentEffects.castBuff("Acero afilado", "weapon_perfection", "nc_shapeshift", "crit", 0.02, 8, 3),
            talentEffects.castBuff("Ligereza", "weapon_perfection", "nc_silversniper", "speed", 0.04, 8, 2),
          ],
          final: procTalents.empower(
            "weapon_perfection.b",
            "weapon_perfection",
            "Forja de guerra",
            "nc_stealthfield",
            "damage",
            0.15,
            8,
          ),
        },
        {
          name: "Onda sísmica",
          desc: "Rush Quake más amplio, que rompe el suelo y frena, hasta dejar una grieta.",
          steps: [
            ic(sa("Onda sísmica", "rush_quake", 0.1, 3), "nc_magneticfield"),
            ic(
              sh(
                "Suelo roto",
                "rush_quake",
                (t) => ({ mark: 0.06 * t, markTime: 4 }),
                (t) =>
                  `Los enemigos que alcanza Rush Quake reciben un +${6 * Math.max(1, t)}% de daño durante 4 s.`,
                3,
              ),
              "mt_d_machine",
            ),
            talentEffects.slow("Temblor", "rush_quake", "nc_trainigaxe", 2),
          ],
          final: procTalents.field("rush_quake.a", "rush_quake", "Grieta", "mt_a_machine"),
        },
        {
          name: "Martillo divino",
          desc: "Rush Quake pega más, más a menudo y aturde, hasta el martillo divino.",
          steps: [
            ic(sd("Golpe sísmico", "rush_quake", 0.08, 3), "mt_energy_cannonade"),
            ic(sc("Martillazo rápido", "rush_quake", 0.06, 3), "mt_abr_m"),
            talentEffects.stun("Golpe de yunque", "rush_quake", "mt_m_machine", 0.08, 2),
          ],
          final: ic(capMod("Martillo divino", "rush_quake", { dmg: 0.35, area: 0.2 }), "mt_spark_blaster"),
        },
      ],
      passives: [
        st("Forja maestra", "bs_sword", critBonus(0.01), 5),
        st("Yunque", "bs_knuckle", armorBonus(0.4), 5),
        st("Weapon Repair", "bs_repairweapon", regenBonus(0.15), 5),
        st("Refinado", "ws_weaponrefine", damageBonus(0.02), 5),
        st("Peso del martillo", "lmn_mt_mace", nn(0.02), 5),
        st("Fuego de fragua", "nc_emergencycool", yi(0.05), 5),
        st("Mandil", "mt_summon_abr_battle_warior", maxHpBonus(6), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    sp,
    {
      name: "Mena",
      icon: "bs_findingore",
      desc: "Greed y Ore Discovery: botín, zeny y lluvias de mineral.",
      skills: ["greed", "ore_discovery"],
      paths: [
        {
          name: "Brazos largos",
          desc: "Greed llega más lejos, sale más a menudo y agarra, hasta salir con tus golpes.",
          steps: [
            ic(sa("Brazos largos", "greed", 0.1, 3), "acc_ore_3"),
            ic(sc("Siempre más", "greed", 0.08, 3), "acc_ore_4"),
            talentEffects.slow("Agarrón", "greed", "mt_summon_abr_dual_cannon", 2),
          ],
          final: procTalents.auto("greed.a", "greed", "Codicia refleja", "mt_summon_abr_infinity"),
        },
        {
          name: "Bolsa llena",
          desc: "Greed pega más, saca más zeny y debilita, y te cura con lo que se lleva.",
          steps: [
            ic(sd("Codicia afilada", "greed", 0.08, 3), "acc_ore_2"),
            scaledStatTalent(
              "Bolsa llena",
              "acc_stone_2",
              "greedZeny",
              1,
              (t) => `Greed saca ${Jo(t)} zeny más de cada enemigo que golpea`,
              3,
            ),
            talentEffects.weaken("Golpe de avaro", "greed", "mt_summon_abr_mother_net", 2),
          ],
          final: procTalents.leech("greed.b", "greed", "Avaricia vital", "mt_triple_laser"),
        },
        {
          name: "Derrumbe",
          desc: "Más rocas, en más área y más a menudo, hasta una lluvia de oricalco.",
          steps: [
            ic(sn("Derrumbe", "ore_discovery", 2, 2, "roca"), "con_meteor_extract"),
            ic(sa("Lluvia amplia", "ore_discovery", 0.1, 3), "gn_cartboost"),
            ic(sc("Vetas rápidas", "ore_discovery", 0.06, 3), "gn_hells_plant"),
          ],
          final: ic(
            capMod("Lluvia de oricalco", "ore_discovery", { dmg: 0.3, area: 0.2 }),
            "spl_meteorite_fragment",
          ),
        },
        {
          name: "Mineral pesado",
          desc: "Ore Discovery pega más, aturde y marca, hasta un meteorito.",
          steps: [
            ic(sd("Mineral pesado", "ore_discovery", 0.08, 3), "con_meteorite_fragment"),
            talentEffects.stun("Pedrada", "ore_discovery", "con_meteorite_dust", 0.08, 3),
            talentEffects.mark("Mineral marcado", "ore_discovery", "gn_training_sword", 2),
          ],
          final: procTalents.heavy("ore_discovery.b", "ore_discovery", "Meteorito", "gn_wallofthorn"),
        },
      ],
      passives: [
        st("Avaricia", "acc_ore_1", wn(0.05), 5),
        st("Minero", "acc_stone_1", nc(0.06), 5),
        st("Callos", "acc_stone_3", maxHpBonus(6), 5),
        st("Vetas", "acc_stone_4", Sn(0.02), 5),
        st("Pico afilado", "pow_orb", critDamageBonus(0.08), 5),
        st("Oro puro", "spl_orb", tY(0.03), 5),
        st("Espalda de minero", "mh_polishing_needle", damageReductionBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
