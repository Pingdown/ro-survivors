import { audio } from "../motor/recursos.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { nP } from "../efeitos/nuvens-de-poeira.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  Cs,
  Sn_2 as Sn,
  areaBonus,
  armorBonus,
  critBonus,
  critDamageBonus,
  damageReductionBonus,
  doubleCastBonus,
  fleeBonus,
  hasteBonus,
  maxHpBonus,
  moveSpeedBonus,
  ps_2 as ps,
  rc_2 as rc,
  regenBonus,
  wl,
} from "../dados/itens.js";
import { detCos, detSin, nextRandom } from "../motor/sprite-de-personagem.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill } from "../habilidades/base.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { Es_2 as Es, anchorTo, effectAt, fxTexture, hitSpark, mm } from "../dados/atributos.js";
import { Ur } from "../habilidades/registro.js";
import { HIT_SOUNDS, YT_2 as YT, defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Jo_2 as Jo, Wo_2 as Wo, Wr, i5, pctComma, scaledDmg } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, ssp, sh, st, sm, capMod, ic } = talentKit;
const lp = "alchemist";
defineSkill(
  "acid_terror",
  "Acid Terror",
  "am_acidterror",
  { cd: 6, type: "projectile", tags: ["melee", "projectile", "single", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Lanzas un frasco de ácido al enemigo más cercano: mucho daño y le corroe la armadura (recibe un 15% más de daño durante 5 s)."
      : "+20% daño.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(6),
      dmg: scaleByLevel(36, 0.2),
      count: constant(1),
      speed: 480,
      aim: "spread",
      radius: 13,
      life: 1.1,
      spin: 10,
      view: () => Ur("tex_poisonbottle", 0.8, false, 12124042),
      sound: "nj_throw",
      hit: () => ({ mark: 0.15, markTime: 5, hitFx: (e, a) => effectAt("str_venomsplasher", e, a, 0.5, 0) }),
    }),
);
defineSkill(
  "demonstration",
  "Demonstration",
  "am_demonstration",
  { cd: 12, type: "zone", tags: ["ground", "area", "persistent", "physical", "fire"] },
  (t) =>
    t === 1
      ? "Lanzas una botella incendiaria sobre un grupo: el suelo arde 6 s y quema a los que lo pisan."
      : "+15% daño y +8% área.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(12),
      (game, a, o) => {
        const s = game.clusterTarget(true);
        if (!s) return false;
        const n = o.mod(game),
          r = 95 * game.stats.areaMult * (1 + n.area),
          i = 6 * (1 + n.duration),
          l = scaledDmg(game, o, 10),
          d = Wo(game, o, HIT_SOUNDS.FIREHIT);
        game.player.cast();
        audio.play("nj_throw", 0.4);
        const [c, u] = [s.x, s.y];
        game.addFx(
          nP(
            game,
            game.player,
            { x: c, y: u },
            450,
            () => {
              audio.play("ef_firewall", 0.5);
              Wr(game, c, u, r, i, 0.5, [16742960, 16756800, 13122074], (m) => {
                for (const h of m) game.damageEnemy(h, l, d);
              });
            },
            fxTexture("tex_poisonbottle"),
          ),
        );
        return true;
      },
      ["dmg", "cd", "area", "duration"],
    ),
);
const n2 = 18;
YT("homunculus", "Vanilmirth", "am_callhomun");
defineSkill(
  "call_homunculus",
  "Call Homunculus",
  "am_callhomun",
  { cd: 26, type: "orbit", tags: ["orbit", "melee", "physical", "neutral"] },
  (t) =>
    t === 1
      ? `Llamas a tu homúnculo durante ${n2} s: te sigue y salta sobre el enemigo más cercano una vez por segundo.`
      : "+15% daño.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(26),
      (game, a, o) => {
        if (!game.nearestEnemy(400)) return false;
        const s = o.mod(game),
          player = game.player;
        audio.play("ef_beginspell", 0.4);
        player.cast();
        const r = 1 / (1 + extStat(game, "homunHaste"));
        for (let i = 0; i <= s.count; i++)
          i5(game, {
            sheet: "homun_vanilmirth",
            scale: 0.9,
            x: player.x - 40 - i * 30,
            y: player.y + 18,
            follow: true,
            life: n2 * (1 + s.duration),
            every: r,
            range: 230,
            dash: true,
            hit: (l, d) => {
              game.addFx(hitSpark(l.x, l.y));
              game.damageEnemy(
                l,
                scaledDmg(game, o, 20),
                Wo(game, o, { knock: 50, fromX: d.x, fromY: d.y, sounds: ["hit_fist1", "hit_fist2"] }),
              );
            },
          });
        return true;
      },
      ["dmg", "cd", "count", "duration"],
    ),
  6,
);
const r2 = 14;
defineSkill(
  "summon_flora",
  "Summon Flora",
  "am_cannibalize",
  { cd: 16, type: "zone", tags: ["ground", "area", "persistent", "physical", "neutral"] },
  (t) =>
    t === 1
      ? `Plantas una Mandrágora a tu lado durante ${r2} s: muerde a los enemigos que se le acercan.`
      : "+15% daño y +8% área.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(16),
      (game, a, o) => {
        if (!game.nearestEnemy(350)) return false;
        const s = o.mod(game),
          player = game.player,
          r = 170 * game.stats.areaMult * (1 + s.area);
        audio.play("ef_beginspell", 0.4);
        player.cast();
        for (let i = 0; i <= s.count; i++) {
          const l = nextRandom() * Math.PI * 2;
          i5(game, {
            sheet: "summon_mandragora",
            scale: 0.85,
            x: player.x + detCos(l) * 60,
            y: player.y + detSin(l) * 45,
            life: r2 * (1 + s.duration),
            every: 0.9,
            range: r,
            hit: (d) => {
              game.addFx(hitSpark(d.x, d.y));
              game.damageEnemy(d, scaledDmg(game, o, 14), Wo(game, o, { knock: 30, sounds: ["hit_fist3"] }));
            },
          });
        }
        return true;
      },
      ["dmg", "cd", "count", "area", "duration"],
    ),
);
const i2 = 0.18;
defineSkill(
  "potion_pitcher",
  "Potion Pitcher",
  "am_potionpitcher",
  { cd: 14, type: "buff", tags: ["buff"] },
  () => `Cuando te han herido, te lanzas una poción que te cura un ${i2 * 100}% de la vida máxima.`,
  (t) =>
    new TriggeredSkill(t, constant(14), (e) => {
      if (e.hp > e.stats.maxHp * 0.8) return false;
      const player = e.player;
      audio.play("heal", 0.5);
      player.cast();
      mm(e, player.x, player.y, () => e.player);
      e.healPlayer(e.stats.maxHp * (i2 + extStat(e, "pitcherHeal")) * e.stats.potionMult);
      const o = extStat(e, "pitcherRegen");
      if (o) {
        e.addBuff("regen", e.stats.maxHp * o, 5, "potion_pitcher");
      }
      const s = extStat(e, "pitcherBurst");
      if (s) {
        groundRing(e, player, 100, 10354589);
        for (const n of e.enemiesInRadius(player.x, player.y, 100))
          e.damageEnemy(n, s * e.stats.powerMelee, {
            src: "potion_pitcher",
            part: "Salpicadura",
            knock: 120,
            fromX: player.x,
            fromY: player.y,
          });
      }
      return true;
    }),
);
defineSkill(
  "chemical_protection",
  "Chemical Protection",
  "am_cp_armor",
  { cd: 26, type: "buff", tags: ["buff"] },
  () => "Durante 15 s recibes un 12% menos de daño y tienes +1 de armadura.",
  (t) =>
    new TriggeredSkill(t, constant(26), (game, a, o) => {
      if (!game.enemiesInRadius(game.player.x, game.player.y, 300).length) return false;
      const player = game.player,
        n = 15 * o.dur(game);
      audio.play("ef_angelus", 0.4);
      player.cast();
      game.addFx(anchorTo(Es(player.x, player.y), player));
      game.addBuff("reduction", 0.12 + extStat(game, "cpPower"), n, o.id);
      game.addBuff("armor", 1, n, o.id);
      game.ext.cpUntil = game.time + n;
      return true;
    }),
);
hooks.hurt.push((t, e, a) => {
  const o = extStat(t, "cpThorns");
  if (o && a && !a.dead && (t.ext.cpUntil ?? 0) > t.time) {
    t.damageEnemy(a, o * t.stats.powerMelee, {
      src: "chemical_protection",
      part: "Espinas",
      numColor: 12124042,
    });
  }
  return e;
});
trees(lp, [
  buildClassTree(
    lp,
    {
      name: "Química",
      icon: "am_acidterror",
      desc: "Acid Terror y Demonstration: ácidos que corroen y botellas que arden.",
      skills: ["acid_terror", "demonstration"],
      paths: [
        {
          name: "Dos frascos",
          desc: "Más frascos, que salpican y salen más a menudo, hasta una reacción en cadena.",
          steps: [
            ic(sn("Dos frascos", "acid_terror", 1, 2, "frasco"), "gn_makebomb"),
            ic(ssp("Salpicadura ácida", "acid_terror", 0.4, 1.5, 3), "bo_acidified_zone_ground"),
            ic(sc("Frasco rápido", "acid_terror", 0.06, 3), "mh_absolute_zephyr"),
          ],
          final: procTalents.chain("acid_terror.a", "acid_terror", "Reacción en cadena", "mh_angriffs_modus"),
        },
        {
          name: "Ácido concentrado",
          desc: "Acid Terror pega más, corroe y quema, hasta una bomba ácida.",
          steps: [
            ic(sd("Ácido concentrado", "acid_terror", 0.08, 3), "cr_aciddemonstration"),
            ic(
              sh(
                "Corrosión",
                "acid_terror",
                (t) => ({ mark: 0.04 * t }),
                (t) => `Acid Terror corroe un ${4 * Math.max(1, t)}% más.`,
                3,
              ),
              "bo_acidified_zone_water",
            ),
            talentEffects.weaken("Quemadura química", "acid_terror", "mh_blast_forge", 2),
          ],
          final: ic(capMod("Bomba ácida", "acid_terror", { dmg: 0.35, count: 1 }), "gn_spore_explosion"),
        },
        {
          name: "Charco ardiente",
          desc: "Demonstration más grande, más duradera y pegajosa, hasta no apagarse.",
          steps: [
            ic(sa("Charco ardiente", "demonstration", 0.1, 3), "bo_dust_explosion"),
            sm(
              "Combustión lenta",
              "gn_demonic_fire",
              "demonstration",
              { duration: 0.2 },
              (t) => `Demonstration arde un ${20 * t}% más.`,
              3,
            ),
            talentEffects.slow("Brea", "demonstration", "mh_blazing_and_furious", 2),
          ],
          final: procTalents.long("demonstration.a", "demonstration", "Fuego eterno", "mh_blazing_lava"),
        },
        {
          name: "Fuego químico",
          desc: "Demonstration pega más, más a menudo y con críticos, hasta lanzarla con tus golpes.",
          steps: [
            ic(sd("Fuego químico", "demonstration", 0.08, 3), "bo_acidified_zone_fire"),
            ic(sc("Botella rápida", "demonstration", 0.06, 3), "mh_brushup_claw"),
            talentEffects.crit("Llamarada química", "demonstration", "mh_cbc", 2),
          ],
          final: procTalents.auto("demonstration.b", "demonstration", "Botella refleja", "mh_classy_flutter"),
        },
      ],
      passives: [
        st("Laboratorio", "gn_mix_cooking", hasteBonus(0.02), 5),
        st("Guantes de goma", "cr_slimpitcher", damageReductionBonus(0.01), 5),
        st("Fórmula", "cr_synthesispotion", critDamageBonus(0.08), 5),
        st("Alchemy", "cr_alchemy", critBonus(0.01), 5),
        st("Explosivos", "bo_explosive_powder", areaBonus(0.02), 5),
        st("Mezcla volátil", "bo_mystery_powder", doubleCastBonus(0.02), 5),
        st("Bata", "mh_eqc", maxHpBonus(6), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    lp,
    {
      name: "Bioética",
      icon: "am_bioethics",
      desc: "Call Homunculus y Summon Flora: criaturas que pelean a tu lado.",
      skills: ["call_homunculus", "summon_flora"],
      paths: [
        {
          name: "Lazo duradero",
          desc: "Tu homúnculo dura más, ataca más rápido y tienes otro, hasta no separarse de ti.",
          steps: [
            sm(
              "Lazo duradero",
              "am_rest",
              "call_homunculus",
              { duration: 0.15 },
              (t) => `Call Homunculus dura un ${15 * t}% más.`,
              3,
            ),
            scaledStatTalent(
              "Instrucción",
              "am_drillmaster",
              "homunHaste",
              0.1,
              (t) => `Tu homúnculo ataca un ${pctComma(t)} más deprisa`,
              3,
            ),
            ic(sn("Segundo homúnculo", "call_homunculus", 1, 1, "homúnculo"), "am_resurrecthomun"),
          ],
          final: procTalents.long("call_homunculus.a", "call_homunculus", "Lazo eterno", "mh_eraser_cutter"),
        },
        {
          name: "Homúnculo feroz",
          desc: "Tu homúnculo pega más, desgarra y aturde, hasta evolucionar.",
          steps: [
            ic(sd("Homúnculo feroz", "call_homunculus", 0.08, 3), "am_healhomun"),
            talentEffects.bleed("Garras del homúnculo", "call_homunculus", "mh_glanzen_spies", 3),
            talentEffects.stun("Embestida del homúnculo", "call_homunculus", "mh_goldene_ferse", 0.06, 2),
          ],
          final: procTalents.heavy("call_homunculus.b", "call_homunculus", "Homúnculo S", "mh_goldene_tone"),
        },
        {
          name: "Huerto",
          desc: "Más plantas, que enredan y duran más, hasta un jardín carnívoro.",
          steps: [
            ic(sn("Huerto", "summon_flora", 1, 2, "planta"), "bo_wooden_fairy"),
            ic(
              sh(
                "Enredaderas",
                "summon_flora",
                (t) => ({ slow: 0.5 * t }),
                (t) => `Summon Flora ralentiza ${Jo(0.5 * Math.max(1, t))} s a los que muerde.`,
                3,
              ),
              "gn_thorns_trap",
            ),
            sm(
              "Raíces largas",
              "mh_granitic_armor",
              "summon_flora",
              { duration: 0.15 },
              (t) => `Summon Flora dura un ${15 * t}% más.`,
              3,
            ),
          ],
          final: ic(capMod("Jardín carnívoro", "summon_flora", { dmg: 0.3, duration: 0.3 }), "bo_helltree"),
        },
        {
          name: "Raíces voraces",
          desc: "Tus plantas pegan más, debilitan y marcan, y te curan con lo que muerden.",
          steps: [
            ic(sd("Raíces voraces", "summon_flora", 0.08, 3), "gn_mandragora"),
            talentEffects.weaken("Polen", "summon_flora", "mh_heilige_pferd", 3),
            talentEffects.mark("Savia ácida", "summon_flora", "mh_heilige_stange", 2),
          ],
          final: procTalents.leech("summon_flora.b", "summon_flora", "Raíces vitales", "mh_lava_slide"),
        },
      ],
      passives: [
        st("Biotechnology", "am_biotechnology", maxHpBonus(6), 5),
        st("Creación", "am_createcreature", regenBonus(0.15), 5),
        st("Vínculo", "bo_bionics_m", ps(0.03), 5),
        st("Cultivation", "am_cultivation", rc(0.3), 5),
        st("Investigación", "bo_researchreport", Cs(0.02), 5),
        st("Raíces firmes", "bo_woodenwarrior", armorBonus(0.4), 5),
        st("Genética", "mh_licht_gehorn", hasteBonus(0.02), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    lp,
    {
      name: "Farmacia",
      icon: "am_potionpitcher",
      desc: "Potion Pitcher y Chemical Protection: pociones y protecciones para no caer.",
      skills: ["potion_pitcher", "chemical_protection"],
      paths: [
        {
          name: "Poción concentrada",
          desc: "Potion Pitcher cura más, más a menudo y durante más tiempo, hasta un botiquín sin fondo.",
          steps: [
            scaledStatTalent(
              "Poción concentrada",
              "am_learningpotion",
              "pitcherHeal",
              0.02,
              (t) => `Potion Pitcher cura un ${pctComma(t)} más de tu vida máxima`,
              3,
            ),
            ic(sc("Pulso firme", "potion_pitcher", 0.08, 3), "am_berserkpitcher"),
            scaledStatTalent(
              "Efecto prolongado",
              "cr_cultivation",
              "pitcherRegen",
              0.005,
              (t) => `Tras Potion Pitcher te curas un ${pctComma(t)} de tu vida por segundo durante 5 s`,
              2,
            ),
          ],
          final: procTalents.quick("potion_pitcher.a", "potion_pitcher", "Botiquín", "mh_light_of_regene"),
        },
        {
          name: "Frasco que estalla",
          desc: "Potion Pitcher salpica a los enemigos y te da daño y velocidad, hasta una poción de berserk.",
          steps: [
            scaledStatTalent(
              "Frasco que estalla",
              "gn_crazyweed",
              "pitcherBurst",
              20,
              (t) =>
                `Potion Pitcher salpica: ${Math.round(t)} de daño (crece con el ATK) a los enemigos cercanos`,
              3,
            ),
            talentEffects.castBuff(
              "Poción de furia",
              "potion_pitcher",
              "mh_midnight_frenzy",
              "damage",
              0.03,
              6,
              3,
            ),
            talentEffects.castBuff(
              "Poción de agilidad",
              "potion_pitcher",
              "mh_needle_of_paralyze",
              "speed",
              0.04,
              6,
              2,
            ),
          ],
          final: procTalents.empower(
            "potion_pitcher.b",
            "potion_pitcher",
            "Poción de berserk",
            "mh_needle_stinger",
            "crit",
            0.1,
            6,
          ),
        },
        {
          name: "Capa gruesa",
          desc: "Chemical Protection dura más, protege más y se renueva antes, hasta cubrirte entero.",
          steps: [
            sm(
              "Capa gruesa",
              "am_cp_helm",
              "chemical_protection",
              { duration: 0.15 },
              (t) => `Chemical Protection dura un ${15 * t}% más.`,
              3,
            ),
            scaledStatTalent(
              "Capa reforzada",
              "am_cp_shield",
              "cpPower",
              0.03,
              (t) => `Chemical Protection quita un ${pctComma(t)} más de daño`,
              3,
            ),
            ic(sc("Capa rápida", "chemical_protection", 0.06, 2), "mh_overed_boost"),
          ],
          final: {
            ...ic(
              capMod("Full Chemical Protection", "chemical_protection", { duration: 0.5 }),
              "cr_fullprotection",
            ),
            stat: (t) => (t.ext.cpPower = (t.ext.cpPower ?? 0) + 0.08),
            desc: () => "Chemical Protection dura un 50% más y quita un 8% más de daño.",
          },
        },
        {
          name: "Capa espinosa",
          desc: "Chemical Protection hiere al que te golpea y te da daño y velocidad, hasta no quitártela.",
          steps: [
            scaledStatTalent(
              "Capa espinosa",
              "am_cp_weapon",
              "cpThorns",
              15,
              (t) =>
                `Con Chemical Protection, el que te golpea recibe ${Math.round(t)} de daño (crece con el ATK)`,
              3,
            ),
            talentEffects.castBuff("Capa ofensiva", "chemical_protection", "mh_p89_ad", "damage", 0.03, 8, 3),
            talentEffects.castBuff("Capa ligera", "chemical_protection", "mh_p89_os", "speed", 0.04, 8, 2),
          ],
          final: procTalents.quick(
            "chemical_protection.b",
            "chemical_protection",
            "Protección constante",
            "mh_pain_killer",
          ),
        },
      ],
      passives: [
        st("Pharmacy", "gn_s_pharmacy", wl(0.1), 5),
        st("Tolerancia", "gn_illusiondoping", maxHpBonus(6), 5),
        st("Elixir", "gn_blood_sucker", moveSpeedBonus(0.015), 5),
        st("Destilado", "gn_changematerial", hasteBonus(0.02), 5),
        st("Resistencia", "am_twilight1", fleeBonus(0.01), 5),
        st("Twilight Alchemy", "am_twilight2", Sn(0.03), 5),
        st("Antídoto universal", "mh_poison_mist", damageReductionBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
