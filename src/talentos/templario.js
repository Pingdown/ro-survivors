import { Sprite } from "../../vendor/pixi/Sprite.js";
import { assets, audio } from "../motor/recursos.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { Tf_2 as Tf } from "../efeitos/raios-desenho.js";
import { Qu } from "../efeitos/arco-de-golpe.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  Cs,
  armorBonus,
  bossUndeadBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  fleeBonus,
  hasteBonus,
  maxHpBonus,
  ps_2 as ps,
  rc_2 as rc,
  regenBonus,
} from "../dados/itens.js";
import { detAtan2, detCos, detSin, nextRandom } from "../motor/sprite-de-personagem.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill, Zo_2 as Zo } from "../habilidades/base.js";
import { ProjectileSkill } from "../habilidades/tipo-projetil.js";
import { PulseSkill } from "../habilidades/tipo-pulso.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { Es_2 as Es, anchorTo, effectAt } from "../dados/atributos.js";
import { SKILLS } from "../habilidades/registro.js";
import { HIT_SOUNDS, defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { BASIC } from "./arvores.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Wo_2 as Wo, ZK_2 as ZK, c5, d5, pctComma, scaledDmg, u5_2 as u5, us } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, st, sm, capMod, ic, wpn, withShield } = talentKit;
const Gh = "crusader";
defineSkill(
  "spear_quicken",
  "Spear Quicken",
  "cr_spearquicken",
  {
    cd: 24,
    type: "buff",
    tags: ["buff"],
    effects: [{ key: "haste", label: "Celeridad", base: 25, step: 4, max: 60, fmt: "n" }],
  },
  (t) => `Durante 10 s: +${21 + 4 * t} de Celeridad y +4% de crítico.`,
  (t) =>
    new TriggeredSkill(t, constant(24), (game, a, o) => {
      if (!game.nearestEnemy(450)) return false;
      const player = game.player,
        n = 10 * o.dur(game);
      audio.play("ac_concentration", 0.5);
      player.cast();
      game.addFx(anchorTo(Es(player.x, player.y), player));
      game.addBuff("haste", o.eff("haste"), n, o.id);
      game.addBuff("crit", 0.04 + extStat(game, "quickenCrit"), n, o.id);
      game.ext.quickenUntil = game.time + n;
      return true;
    }),
);
const m$ = 170;
const h$ = 48;
defineSkill(
  "shield_charge",
  "Shield Charge",
  "cr_shieldcharge",
  {
    cd: 9,
    type: "aoe",
    tags: ["melee", "area", "physical", "neutral"],
    effects: [{ key: "stun", label: "Probabilidad de aturdir", base: 0.3, step: 0.1, max: 0.9, fmt: "pct" }],
  },
  () =>
    "Embistes con el escudo hacia el enemigo más cercano: el Peco avanza y golpea, aparta y puede aturdir a todos los de la línea. Requiere escudo.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(9),
      (game, a, o) => {
        const player = game.player,
          n = game.nearestEnemy(360);
        if (!n) return false;
        const r = o.mod(game),
          i = m$ * game.stats.reachMult * (1 + r.reach),
          l = h$ * game.stats.areaMult * (1 + r.area),
          d = detAtan2(n.y - player.y, n.x - player.x),
          c = { x: player.x, y: player.y };
        let u = { x: player.x + detCos(d) * i, y: player.y + detSin(d) * i };
        if (game.walk) {
          const [h, p] = game.walk.resolve(player.x, player.y, u.x, u.y);
          u = { x: h, y: p };
        }
        Zo(game, n.x, n.y);
        player.cast();
        audio.play("ef_shieldpress", 0.5);
        game.addFx(Qu(game, player.x, player.y, d, i, 0.25, 16773824));
        const set = new Set();
        for (let h = 1; h <= 5; h++)
          game.schedule(h * 0.03, () => {
            const p = h / 5;
            [player.x, player.y] = [c.x + (u.x - c.x) * p, c.y + (u.y - c.y) * p];
            for (const f of game.enemiesInRadius(player.x, player.y, l)) {
              if (set.has(f)) continue;
              set.add(f);
              game.addFx(Tf(f.x, f.y));
              const v = nextRandom() < o.eff("stun") ? { stun: 1, stunChance: 1 } : {};
              game.damageEnemy(
                f,
                scaledDmg(game, o, 40),
                Wo(game, o, { knock: 220, fromX: player.x, fromY: player.y, ...v }),
              );
            }
          });
        return true;
      },
      ["dmg", "cd", "area"],
    ),
);
SKILLS.shield_charge.needsShield = true;
defineSkill(
  "holy_cross",
  "Holy Cross",
  "cr_holycross",
  { cd: 5, type: "single", tags: ["melee", "single", "burst", "physical", "holy"] },
  (t) =>
    t === 1
      ? "Dos tajos en cruz de luz sagrada al enemigo más cercano (eficaz contra no-muertos y sombra)."
      : "+20% daño.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(5),
      dmg: scaleByLevel(26, 0.2),
      count: constant(1),
      target: "nearest",
      range: 130,
      melee: true,
      burst: () => 2,
      burstGap: 0.12,
      sound: "hit_sword",
      hit: () => ({ knock: 40, ...HIT_SOUNDS.LENS }),
      fx: (e, a, o) => effectAt("str_cross", a, o, 0.55, 0),
    }),
);
const RC = 0.08;
defineSkill(
  "grand_cross",
  "Grand Cross",
  "cr_grandcross",
  { cd: 12, type: "aoe", tags: ["aura", "area", "melee", "physical", "holy"], cast: ["area", "holy"] },
  (t) =>
    t === 1
      ? `Gran cruz de luz a tu alrededor: mucho daño sagrado (eficaz contra no-muertos y sombra), pero te cuesta un ${RC * 100}% de tu vida actual.`
      : "+20% daño y +8% área.",
  (t) =>
    new PulseSkill(t, {
      halo: 16770442,
      cd: constant(12),
      dmg: scaleByLevel(70, 0.2),
      radius: scaleByLevel(160, 0.08),
      sound: "ef_signum",
      hit: () => ({ knock: 90, ...HIT_SOUNDS.LENS_ONLY }),
      fx: () => null,
      cast: (game, a) => {
        groundRing(game, game.player, a, 16770442);
        game.addFx(effectAt("str_cross", game.player.x, game.player.y, a / 110, 0));
        const o = game.hp * RC * (1 - extStat(game, "gcCost"));
        game.hp = Math.max(1, game.hp - o);
        game.healPlayer(o * extStat(game, "gcHeal"));
      },
    }),
);
defineSkill(
  "shield_boomerang",
  "Shield Boomerang",
  "cr_shieldboomerang",
  { cd: 6, type: "projectile", tags: ["melee", "projectile", "pierce", "return", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Lanzas tu escudo: golpea a todo lo que atraviesa y vuelve a tu brazo. Requiere escudo."
      : "+20% daño.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(6),
      dmg: scaleByLevel(28, 0.2),
      count: constant(1),
      speed: 480,
      aim: "spread",
      pierce: constant(99),
      returns: true,
      radius: 24,
      life: 1.1,
      spin: 16,
      view: () => {
        const sprite = new Sprite(assets.itemTextures.get(2103));
        sprite.anchor.set(0.5);
        sprite.scale.set(1.3);
        return sprite;
      },
      orient: null,
      sound: "ef_shieldpress",
      hit: () => ({ knock: 80, hitFx: (e, a) => Tf(e, a) }),
    }),
);
SKILLS.shield_boomerang.needsShield = true;
defineSkill(
  "auto_guard",
  "Auto Guard",
  "cr_autoguard",
  {
    cd: 26,
    type: "buff",
    tags: ["buff"],
    effects: [
      { key: "block", label: "Probabilidad de bloquear", base: 0.25, step: 0.03, max: 0.55, fmt: "pct" },
    ],
  },
  () =>
    "Durante 12 s tu escudo bloquea un 25% de los golpes que recibes (no te hacen nada). Requiere escudo.",
  (t) =>
    new TriggeredSkill(t, constant(26), (game, a, o) => {
      if (!game.enemiesInRadius(game.player.x, game.player.y, 260).length) return false;
      const player = game.player;
      audio.play("ef_endure", 0.5);
      player.cast();
      game.addFx(anchorTo(effectAt("str_guardstance", player.x, player.y, 0.9, 0), player));
      game.addBuff("autoguard", o.eff("block") + extStat(game, "guardCap"), 12 * o.dur(game), o.id);
      return true;
    }),
);
SKILLS.auto_guard.needsShield = true;
hooks.hurt.push((game, e, a) => {
  const player = game.player,
    s = game.buffValue("autoguard");
  if (s > 0 && nextRandom() < s) {
    game.addFx(Tf(player.x, player.y - 30));
    audio.play("ef_shieldpress", 0.35, 2);
    const r = extStat(game, "guardBurst");
    if (r) {
      groundRing(game, player, 90, 16770442, 300);
      for (const l of game.enemiesInRadius(player.x, player.y, 90))
        game.damageEnemy(l, r * game.stats.powerMelee, {
          src: "auto_guard",
          part: "Luz del escudo",
          knock: 120,
          fromX: player.x,
          fromY: player.y,
          undeadMult: 2,
        });
    }
    const i = extStat(game, "guardHeal");
    if (i) {
      game.healPlayer(game.stats.maxHp * i);
    }
    return 0;
  }
  const n = extStat(game, "reflect");
  if (n && a && !a.dead) {
    game.damageEnemy(a, e * n * 3, { src: "auto_guard", part: "Reflect Shield", numColor: 16765562 });
  }
  return e;
});
hooks.damageMult.push((t, e, a) => {
  const o = extStat(t, "crusade");
  return !o || (t.ext.quickenUntil ?? 0) <= t.time ? 1 : a.src === "peco" ? 2 : 1 + 0.15 * o;
});
trees(Gh, [
  buildClassTree(
    Gh,
    {
      name: "Caballería sagrada",
      icon: "sl_crusader",
      desc: "Grand Peco te monta en tu Peco: pisotón sagrado, Spear Quicken y Shield Charge.",
      skills: ["spear_quicken", "shield_charge"],
      paths: [
        {
          name: "Celeridad sagrada",
          desc: "Spear Quicken dura más, se recarga antes y da crítico, hasta no apagarse nunca.",
          steps: [
            sm(
              "Ritmo de batalla",
              "iq_will_of_faith",
              "spear_quicken",
              { duration: 0.15 },
              (t) => `Spear Quicken dura un ${15 * t}% más.`,
              3,
            ),
            ic(sc("Fe incansable", "spear_quicken", 0.08, 3), "iq_sincere_faith"),
            scaledStatTalent(
              "Filo veloz",
              "iq_powerful_faith",
              "quickenCrit",
              0.02,
              (t) => `Spear Quicken da un ${pctComma(t)} más de crítico`,
              2,
            ),
          ],
          final: procTalents.long("spear_quicken.a", "spear_quicken", "Quicken eterno", "mer_autoberserk"),
        },
        {
          name: "Cruzada",
          desc: "Lanzar Spear Quicken te da daño, velocidad y crítico, y con él activo tu Peco pisotea el doble.",
          steps: [
            talentEffects.castBuff("Furia santa", "spear_quicken", "mer_benediction", "damage", 0.03, 8, 3),
            talentEffects.castBuff("Paso del cruzado", "spear_quicken", "mer_blessing", "speed", 0.04, 8, 3),
            talentEffects.castBuff("Ojo del cruzado", "spear_quicken", "mer_compress", "crit", 0.02, 8, 2),
          ],
          final: {
            name: "Cruzada",
            icon: "ig_attack_stance",
            maxRank: 1,
            stat: (t) => (t.ext.crusade = (t.ext.crusade ?? 0) + 1),
            desc: () => "Con Spear Quicken activo haces +15% de daño y el pisotón de tu Peco hace el doble.",
          },
        },
        {
          name: "Embestida",
          desc: "Shield Charge pega más, en más área y aturde, hasta ser una carga demoledora.",
          steps: [
            withShield(ic(sd("Embestida feroz", "shield_charge", 0.08, 3), "ig_shield_shooting")),
            withShield(ic(sa("Carga arrolladora", "shield_charge", 0.12, 3), "ig_imperial_cross")),
            withShield(talentEffects.stun("Escudo aturdidor", "shield_charge", "ig_rebound_shield", 0.1, 2)),
          ],
          final: procTalents.heavy("shield_charge.a", "shield_charge", "Carga del bastión", "mer_crash"),
        },
        {
          name: "Carga incesante",
          desc: "Shield Charge se recarga antes, debilita y marca, y si mata vuelve a estar lista.",
          steps: [
            withShield(ic(sc("Escudo rápido", "shield_charge", 0.06, 3), "mer_decagi")),
            withShield(talentEffects.weaken("Escudo intimidante", "shield_charge", "mer_estimation", 3)),
            withShield(talentEffects.mark("Marca sagrada", "shield_charge", "mer_incagi", 2)),
          ],
          final: procTalents.refresh(
            "shield_charge.b",
            "shield_charge",
            "Carga sin tregua",
            "mer_invincibleoff2",
          ),
        },
      ],
      passives: [
        d5("Grand Peco", "dk_dragonic_aura"),
        scaledStatTalent("Pezuñas sagradas", "iq_first_brand", us.trample, 3, c5, 5),
        scaledStatTalent("Pisotón sagrado", "iq_judge", us.trampleMark, 0.04, ZK, 5),
        scaledStatTalent("Galope santo", "iq_firm_faith", us.gallop, 0.03, u5, 5),
        wpn(st("Lanza bendita", "ig_radiant_spear", damageBonus(0.03), 5), ["창", "양손창"]),
        st("Barda sagrada", "ig_guardian_shield", armorBonus(0.4), 5),
        st("Brío del cruzado", "cd_fidus_animus", Cs(0.02), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Gh,
    {
      name: "Fe",
      icon: "cr_holycross",
      desc: "Holy Cross y Grand Cross: la luz como arma, a costa de tu vida.",
      skills: ["holy_cross", "grand_cross"],
      paths: [
        {
          name: "Cruz múltiple",
          desc: "Holy Cross alcanza a más, más a menudo y marca, hasta salir sola con tus golpes.",
          steps: [
            ic(sn("Doble cruz", "holy_cross", 1, 2, "objetivo"), "iq_second_judgement"),
            ic(sc("Cruz rápida", "holy_cross", 0.06, 3), "mer_kyrie"),
            talentEffects.mark("Estigma", "holy_cross", "iq_third_consecration", 3),
          ],
          final: procTalents.auto("holy_cross.a", "holy_cross", "Cruz refleja", "mer_lexdivina"),
        },
        {
          name: "Cruz de juicio",
          desc: "Holy Cross pega más, con críticos más fuertes y aturde, hasta un golpe enorme.",
          steps: [
            ic(sd("Cruz de luz", "holy_cross", 0.08, 3), "ig_grand_judgement"),
            talentEffects.crit("Juicio", "holy_cross", "mer_magnificat", 3),
            talentEffects.stun("Cruz aturdidora", "holy_cross", "mer_mentalcure", 0.08, 2),
          ],
          final: procTalents.heavy("holy_cross.b", "holy_cross", "Cruz del juicio", "mer_provoke"),
        },
        {
          name: "Gran cruz",
          desc: "Grand Cross más grande, ciega y te cuesta menos, y consagra el suelo.",
          steps: [
            ic(sa("Cruz extendida", "grand_cross", 0.1, 3), "iq_exposion_blaster"),
            talentEffects.blind("Luz cegadora", "grand_cross", "iq_blazing_flame_blast", 3),
            scaledStatTalent(
              "Sacrificio",
              "pa_sacrifice",
              "gcCost",
              0.2,
              (t) => `Grand Cross te cuesta un ${pctComma(t)} menos de vida`,
              2,
            ),
          ],
          final: procTalents.field("grand_cross.a", "grand_cross", "Suelo consagrado", "mer_quicken"),
        },
        {
          name: "Gospel",
          desc: "Grand Cross pega más, más a menudo y con críticos, y te devuelve la vida que cuesta.",
          steps: [
            ic(sd("Cruz mayor", "grand_cross", 0.08, 3), "iq_massive_f_blaster"),
            ic(sc("Plegaria rápida", "grand_cross", 0.06, 3), "mer_recuperate"),
            talentEffects.crit("Fervor sagrado", "grand_cross", "mer_regain", 2),
          ],
          final: {
            ...ic(capMod("Gospel", "grand_cross", { dmg: 0.3, area: 0.15 }), "pa_gospel"),
            stat: (t) => (t.ext.gcHeal = (t.ext.gcHeal ?? 0) + 1),
            desc: () => "Grand Cross: +30% de daño y +15% de área, y te devuelve la vida que te cuesta.",
          },
        },
      ],
      passives: [
        st("Faith", "iq_oleum_sanctum", maxHpBonus(8), 5),
        st("Juramento", "iq_third_punish", bossUndeadBonus(0.03), 5),
        st("Gracia", "cd_reparatio", regenBonus(0.15), 5),
        ic(sd("Brazo de la fe", BASIC, 0.05, 5), "cd_effligo"),
        st("Celo", "cd_competentia", hasteBonus(0.02), 5),
        st("Fervor", "cd_presens_acies", critDamageBonus(0.08), 5),
        st("Coraza de fe", "mer_scapegoat", damageReductionBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Gh,
    {
      name: "Escudo",
      icon: "cr_shieldboomerang",
      desc: "Shield Boomerang y Auto Guard: el escudo para golpear y para no caer.",
      skills: ["shield_boomerang", "auto_guard"],
      paths: [
        {
          name: "Escudos voladores",
          desc: "Más escudos, más rápidos y más a menudo, que acaban rebotando de enemigo en enemigo.",
          steps: [
            withShield(ic(sn("Dos escudos", "shield_boomerang", 1, 2, "escudo"), "ig_holy_shield")),
            withShield(
              sm(
                "Escudo veloz",
                "lg_banding",
                "shield_boomerang",
                { speed: 0.12, area: 0.08 },
                (t) => `Shield Boomerang vuela un ${12 * t}% más rápido y es un ${8 * t}% más grande.`,
                3,
              ),
            ),
            withShield(ic(sc("Lanzamiento de escudo", "shield_boomerang", 0.06, 3), "mer_sight")),
          ],
          final: procTalents.chain(
            "shield_boomerang.a",
            "shield_boomerang",
            "Escudo rebotador",
            "mer_tender",
          ),
        },
        {
          name: "Escudo pesado",
          desc: "Shield Boomerang pega más, aturde y humilla, hasta un golpe enorme.",
          steps: [
            withShield(ic(sd("Escudo pesado", "shield_boomerang", 0.08, 3), "hn_shield_chain_rush")),
            withShield(
              talentEffects.stun("Golpe de canto", "shield_boomerang", "dk_servant_w_demol", 0.08, 3),
            ),
            withShield(talentEffects.weaken("Escudo humillante", "shield_boomerang", "gd_approval", 2)),
          ],
          final: procTalents.heavy(
            "shield_boomerang.b",
            "shield_boomerang",
            "Escudo del bastión",
            "gd_chargeshout_beating",
          ),
        },
        {
          name: "Guardia sagrada",
          desc: "Auto Guard dura más, bloquea más y suelta luz al bloquear, hasta no bajarse nunca.",
          steps: [
            withShield(
              sm(
                "Guardia firme",
                "cd_benedictum",
                "auto_guard",
                { duration: 0.15 },
                (t) => `Auto Guard dura un ${15 * t}% más.`,
                3,
              ),
            ),
            scaledStatTalent(
              "Luz del escudo",
              "iq_second_flame",
              "guardBurst",
              12,
              (t) =>
                `Al bloquear con Auto Guard, una luz sagrada hace ${Math.round(t)} de daño (crece con el ATK) a los enemigos cercanos`,
              3,
            ),
            scaledStatTalent(
              "Escudo inquebrantable",
              "ig_judgement_cross",
              "guardCap",
              0.05,
              (t) => `Auto Guard bloquea un ${pctComma(t)} más de golpes`,
              2,
            ),
          ],
          final: procTalents.long("auto_guard.a", "auto_guard", "Guardia eterna", "gd_chargeshout_flag"),
        },
        {
          name: "Escudo bendito",
          desc: "Auto Guard te cura al bloquear, se recarga antes y te da daño, hasta estar siempre listo.",
          steps: [
            scaledStatTalent(
              "Escudo bendito",
              "cd_dilectio_heal",
              "guardHeal",
              0.01,
              (t) => `Al bloquear con Auto Guard te curas un ${pctComma(t)} de tu vida máxima`,
              3,
            ),
            ic(sc("Guardia rápida", "auto_guard", 0.08, 3), "gd_charisma"),
            talentEffects.castBuff(
              "Contraataque sagrado",
              "auto_guard",
              "gd_development",
              "damage",
              0.04,
              6,
              2,
            ),
          ],
          final: procTalents.quick("auto_guard.b", "auto_guard", "Guardia constante", "gd_emergency_move"),
        },
      ],
      passives: [
        withShield(st("Escudo templado", "ig_shield_mastery", damageReductionBonus(0.01), 5)),
        st("Defender", "ml_defender", armorBonus(0.5), 5),
        scaledStatTalent(
          "Reflect Shield",
          "em_elemental_veil",
          "reflect",
          0.06,
          (t) => `Devuelves al atacante el ${pctComma(t * 3)} del daño que te hace`,
          5,
        ),
        st("Providence", "cr_providence", Cs(0.02), 5),
        st("Baluarte", "cd_mediale_votum", rc(0.3), 5),
        st("Devotion", "cr_devotion", fleeBonus(0.01), 5),
        st("Muro de fe", "gd_emergencycall", ps(0.03), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
