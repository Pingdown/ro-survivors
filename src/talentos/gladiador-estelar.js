import { audio } from "../motor/recursos.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { Qu } from "../efeitos/arco-de-golpe.js";
import { extStat } from "../efeitos/escudos-e-faiscas.js";
import {
  Cs,
  Sn_2 as Sn,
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
  moveSpeedBonus,
  ps_2 as ps,
  regenBonus,
} from "../dados/itens.js";
import { vecLength } from "../entidades/atores.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { StrikeSkill, Zo_2 as Zo } from "../habilidades/base.js";
import { ProjectileSkill } from "../habilidades/tipo-projetil.js";
import { PulseSkill } from "../habilidades/tipo-pulso.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { Es_2 as Es, Hu, anchorTo, burstParticles, effectAt, fxTexture } from "../dados/atributos.js";
import { HIT_SOUNDS, defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { BASIC } from "./arvores.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Wo_2 as Wo, pctComma, scaledDmg } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, sh, st, sm, capMod, ic } = talentKit;
const dp = "star_gladiator";
defineSkill(
  "warmth_sun",
  "Warmth of the Sun",
  "sg_sun_warm",
  { cd: 16, type: "zone", tags: ["aura", "area", "persistent", "melee", "physical", "fire"] },
  (t) =>
    t === 1
      ? "El calor del sol te rodea 8 s: quema y aparta a los enemigos que se te acercan."
      : "+15% daño y +8% área.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(16),
      (game, a, o) => {
        if (!game.nearestEnemy(300)) return false;
        const s = o.mod(game),
          player = game.player,
          r = 95 * game.stats.areaMult * (1 + s.area),
          i = 8 * (1 + s.duration);
        audio.play("ef_firewall", 0.4);
        player.cast();
        game.addFx(anchorTo(Es(player.x, player.y), player));
        for (let l = 1; l * 0.5 <= i; l++)
          game.schedule(l * 0.5, () => {
            if (!player.dead) {
              if (l % 2) {
                groundRing(game, player, r, 16756800, 300);
              }
              for (const d of game.enemiesInRadius(player.x, player.y, r))
                game.damageEnemy(
                  d,
                  scaledDmg(game, o, 9),
                  Wo(game, o, { knock: 70, fromX: player.x, fromY: player.y, ...HIT_SOUNDS.FIREHIT }),
                );
            }
          });
        return true;
      },
      ["dmg", "cd", "area", "duration"],
    ),
);
defineSkill(
  "solar_burst",
  "Solar Burst",
  "sj_solarburst",
  { cd: 9, type: "aoe", tags: ["melee", "area", "physical", "fire"] },
  (t) =>
    t === 1
      ? "Una llamarada solar en abanico delante de ti: mucho daño de fuego a todos los enemigos que alcanza."
      : "+20% daño y +8% área.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(9),
      dmg: scaleByLevel(50, 0.2),
      range: scaleByLevel(170, 0.08),
      sound: "ef_firehit",
      hit: () => ({ knock: 110, ...HIT_SOUNDS.FIREHIT }),
      cone: { pct: 1, angle: 100, fx: (e, a, o, s, n, r) => Qu(e, a, o, s, n, r, 16752704) },
    }),
);
defineSkill(
  "full_moon_kick",
  "Full Moon Kick",
  "sj_fullmoonkick",
  { cd: 9, type: "aoe", tags: ["aura", "area", "melee", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Patada giratoria como una luna llena: daña y aparta a todos los enemigos de tu alrededor."
      : "+20% daño y +8% área.",
  (t) =>
    new PulseSkill(t, {
      halo: 14213375,
      cd: constant(9),
      dmg: scaleByLevel(42, 0.2),
      radius: scaleByLevel(140, 0.08),
      sound: "hit_fist4",
      hit: () => ({ knock: 160, ...HIT_SOUNDS.FIST }),
      fx: (e, a, o, s) => burstParticles(a, o, fxTexture("tex_pok3"), 12, 14213375, 700, 64, s / 300),
    }),
);
defineSkill(
  "new_moon_kick",
  "New Moon Kick",
  "sj_newmoonkick",
  { cd: 8, type: "single", tags: ["melee", "single", "physical", "neutral"] },
  () =>
    "Saltas sobre el enemigo más fuerte a tu alcance y caes con una patada brutal; un instante después de caer eres inmune al daño.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(8),
      (game, a, o) => {
        const player = game.player,
          n = game
            .enemiesInRadius(player.x, player.y, 320)
            .filter((d) => !d.dead)
            .sort((d, c) => +!!c.def.boss - +!!d.def.boss || c.hp - d.hp)[0];
        if (!n) return false;
        const r = vecLength(n.x - player.x, n.y - player.y) || 1;
        let [i, l] = [n.x - ((n.x - player.x) / r) * 28, n.y - ((n.y - player.y) / r) * 28];
        if (game.walk) {
          [i, l] = game.walk.nearestWalkable(i, l);
        }
        [player.x, player.y] = [i, l];
        Zo(game, n.x, n.y);
        player.attack();
        audio.play("hit_fist4", 0.6);
        game.addFx(Es(n.x, n.y));
        game.addBuff("immune", 1, 0.5, o.id);
        game.damageEnemy(
          n,
          scaledDmg(game, o, 58),
          Wo(game, o, { knock: 200, fromX: i, fromY: l, ...HIT_SOUNDS.FIST }),
        );
        return true;
      },
      ["dmg", "cd"],
    ),
);
defineSkill(
  "falling_star",
  "Falling Star",
  "sj_fallingstar",
  { cd: 8, type: "multi", tags: ["melee", "multi", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Cuatro estrellas caen sobre enemigos al azar y revientan alrededor."
      : "+1 estrella y +15% daño.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(8),
      dmg: scaleByLevel(24, 0.15),
      count: (e) => 4 + Math.floor(e / 2),
      target: "random",
      range: 480,
      delay: 0.4,
      splash: constant(45),
      sound: "meteor",
      hit: () => ({ knock: 60, ...HIT_SOUNDS.LENS }),
      fx: (e, a, o) => Hu(a, o, [fxTexture("tex_pok3")], 400, 0.9),
    }),
);
defineSkill(
  "union",
  "Union of the Sun, Moon and Stars",
  "sg_fusion",
  { cd: 40, type: "buff", tags: ["buff"] },
  () => "Durante 15 s: +20% de daño, +20 de Celeridad y +15% de velocidad. Cuesta un 10% de tu vida actual.",
  (t) =>
    new TriggeredSkill(t, constant(40), (game, a, o) => {
      if (!game.nearestEnemy(400)) return false;
      const player = game.player,
        n = 15 * o.dur(game);
      audio.play("ef_angelus", 0.5);
      player.cast();
      game.addFx(anchorTo(effectAt("str_angelus", player.x, player.y, 1, 0), player));
      game.hp = Math.max(1, game.hp * 0.9);
      game.addBuff("damage", 0.2 + extStat(game, "unionPower"), n, o.id);
      game.addBuff("haste", 20, n, o.id);
      game.addBuff("speed", 0.15, n, o.id);
      return true;
    }),
);
trees(dp, [
  buildClassTree(
    dp,
    {
      name: "Sol",
      icon: "sj_sunstance",
      desc: "Warmth of the Sun y Solar Burst: el sol que quema a la horda.",
      skills: ["warmth_sun", "solar_burst"],
      paths: [
        {
          name: "Halo solar",
          desc: "Warmth of the Sun más grande, que dura más y vuelve antes, hasta no ponerse nunca.",
          steps: [
            ic(sa("Halo solar", "warmth_sun", 0.1, 3), "ske_sky_sun"),
            sm(
              "Día largo",
              "sj_lightofsun",
              "warmth_sun",
              { duration: 0.15 },
              (t) => `Warmth of the Sun dura un ${15 * t}% más.`,
              3,
            ),
            ic(sc("Amanecer", "warmth_sun", 0.06, 2), "mh_the_one_fighter_rises"),
          ],
          final: procTalents.long("warmth_sun.a", "warmth_sun", "Sol eterno", "mh_tinder_breaker"),
        },
        {
          name: "Sol ardiente",
          desc: "Warmth of the Sun quema más, deja ardiendo y deslumbra, hasta una corona de fuego.",
          steps: [
            ic(sd("Sol ardiente", "warmth_sun", 0.08, 3), "ske_rising_sun"),
            ic(
              sh(
                "Quemadura",
                "warmth_sun",
                (t) => ({ poison: 3 * t }),
                (t) =>
                  `Warmth of the Sun deja ardiendo: +${3 * Math.max(1, t)} de daño por segundo durante 3 s.`,
                3,
              ),
              "ske_noon_blast",
            ),
            talentEffects.blind("Destello", "warmth_sun", "mh_toxin_of_mandara", 2),
          ],
          final: procTalents.heavy("warmth_sun.b", "warmth_sun", "Corona solar", "mh_twister_cutter"),
        },
        {
          name: "Abanico solar",
          desc: "Solar Burst cubre más, sale más a menudo y deslumbra, hasta salir con tus golpes.",
          steps: [
            ic(sa("Abanico solar", "solar_burst", 0.1, 3), "ske_enchanting_sky"),
            ic(sc("Ráfaga solar", "solar_burst", 0.06, 3), "mh_volcanic_ash"),
            talentEffects.stun("Deslumbrar", "solar_burst", "ske_all_in_the_sky", 0.08, 2),
          ],
          final: procTalents.auto("solar_burst.a", "solar_burst", "Sol reflejo", "mh_xeno_slasher"),
        },
        {
          name: "Sol del mediodía",
          desc: "Solar Burst pega más, con críticos y marcando, hasta un sol abrasador.",
          steps: [
            ic(sd("Sol del mediodía", "solar_burst", 0.08, 3), "sj_purify"),
            talentEffects.crit("Mediodía", "solar_burst", "bo_acidified_zone_wind", 3),
            talentEffects.mark("Marca del sol", "solar_burst", "bo_advance_protection", 2),
          ],
          final: ic(capMod("Sol abrasador", "solar_burst", { dmg: 0.35, area: 0.2 }), "sj_staremperor"),
        },
      ],
      passives: [
        st("Bendición del sol", "sg_sun_bless", damageBonus(0.02), 5),
        st("Piel solar", "ske_dawn_break", damageReductionBonus(0.01), 5),
        st("Calor", "ske_sunset_blast", regenBonus(0.15), 5),
        st("Postura solar", "sj_prominencekick", critBonus(0.01), 5),
        st("Llamarada", "sj_novaexplosing", critDamageBonus(0.08), 5),
        st("Cénit", "ske_sky_mastery", ps(0.03), 5),
        st("Fuego interior", "bo_bionic_pharmacy", maxHpBonus(6), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    dp,
    {
      name: "Luna",
      icon: "sj_lunarstance",
      desc: "Full Moon Kick y New Moon Kick: patadas que barren y que caen del cielo.",
      skills: ["full_moon_kick", "new_moon_kick"],
      paths: [
        {
          name: "Órbita lunar",
          desc: "Full Moon Kick barre más, más a menudo y desmoraliza, hasta saltar de uno a otro.",
          steps: [
            ic(sa("Órbita lunar", "full_moon_kick", 0.1, 3), "ske_sky_moon"),
            ic(sc("Fases rápidas", "full_moon_kick", 0.08, 3), "sj_lightofmoon"),
            ic(
              sh(
                "Eclipse",
                "full_moon_kick",
                (t) => ({ weaken: 0.06 * t, weakenTime: 3 }),
                (t) =>
                  `Full Moon Kick desmoraliza: los enemigos hacen un ${6 * Math.max(1, t)}% menos de daño durante 3 s.`,
                2,
              ),
              "sj_flashkick",
            ),
          ],
          final: procTalents.chain("full_moon_kick.a", "full_moon_kick", "Luna en cadena", "bo_creeper"),
        },
        {
          name: "Luna llena",
          desc: "Full Moon Kick pega más, aturde y con críticos, hasta la luna nueva.",
          steps: [
            ic(sd("Luna llena", "full_moon_kick", 0.08, 3), "ske_rising_moon"),
            talentEffects.stun("Golpe de luna", "full_moon_kick", "bo_mayhemic_thorns", 0.06, 3),
            talentEffects.crit("Luz de luna", "full_moon_kick", "bo_the_whole_protection", 2),
          ],
          final: ic(
            capMod("Luna nueva", "full_moon_kick", { dmg: 0.3, count: 1 }),
            "soa_soul_of_heaven_and_earth",
          ),
        },
        {
          name: "Luna creciente",
          desc: "New Moon Kick sale más a menudo, aturde y frena, y si mata vuelve a estar lista.",
          steps: [
            ic(sc("Luna creciente", "new_moon_kick", 0.08, 3), "soa_talisman_of_red_phoenix"),
            talentEffects.stun("Impacto lunar", "new_moon_kick", "soa_talisman_of_four_bearing_god", 0.1, 3),
            talentEffects.slow("Gravedad lunar", "new_moon_kick", "star_armor_of_pow", 2),
          ],
          final: procTalents.refresh(
            "new_moon_kick.a",
            "new_moon_kick",
            "Caída sin fin",
            "star_armor_of_sta",
          ),
        },
        {
          name: "Caída lunar",
          desc: "New Moon Kick pega más, marca y cubre más, hasta caer como una luna negra.",
          steps: [
            ic(sd("Caída lunar", "new_moon_kick", 0.08, 3), "soa_talisman_of_blue_dragon"),
            talentEffects.mark("Cráter lunar", "new_moon_kick", "star_cluster_of_con", 3),
            ic(sa("Onda lunar", "new_moon_kick", 0.1, 2), "star_cluster_of_crt"),
          ],
          final: procTalents.heavy("new_moon_kick.b", "new_moon_kick", "Luna negra", "star_cluster_of_int"),
        },
      ],
      passives: [
        st("Bendición de la luna", "sg_moon_bless", fleeBonus(0.01), 5),
        st("Paso lunar", "ske_midnight_kick", moveSpeedBonus(0.015), 5),
        ic(sd("Patada de luna", BASIC, 0.05, 5), "ske_rsing_moon"),
        st("Marea", "soa_talisman_of_black_tortoise", maxHpBonus(6), 5),
        st("Noche cerrada", "soa_talisman_of_white_tiger", hasteBonus(0.02), 5),
        st("Guardia lunar", "soa_talisman_of_protection", armorBonus(0.4), 5),
        st("Luz nocturna", "star_cluster_of_luk", critDamageBonus(0.08), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    dp,
    {
      name: "Estrellas",
      icon: "sj_starstance",
      desc: "Falling Star y Union: estrellas que caen y el poder de los tres astros.",
      skills: ["falling_star", "union"],
      paths: [
        {
          name: "Más estrellas",
          desc: "Más estrellas, en más área y más a menudo, hasta que cae el cielo.",
          steps: [
            ic(sn("Más estrellas", "falling_star", 1, 2, "estrella"), "ske_twinkling_galaxy"),
            ic(sa("Cráter estelar", "falling_star", 0.1, 3), "ske_star_cannon"),
            ic(sc("Estrella fugaz", "falling_star", 0.08, 3), "ske_star_light_kick"),
          ],
          final: ic(capMod("Cielo que cae", "falling_star", { count: 2, dmg: 0.25 }), "soa_talisman_mastery"),
        },
        {
          name: "Estrellas pesadas",
          desc: "Falling Star pega más, aturde y brilla, hasta una supernova.",
          steps: [
            ic(sd("Estrellas pesadas", "falling_star", 0.08, 3), "ske_star_burst"),
            talentEffects.stun("Impacto estelar", "falling_star", "star_cluster_of_pow", 0.06, 3),
            talentEffects.crit("Brillo", "falling_star", "star_cluster_of_res", 2),
          ],
          final: procTalents.heavy("falling_star.b", "falling_star", "Supernova", "star_cluster_of_spl"),
        },
        {
          name: "Unión larga",
          desc: "Union dura más, se alinea antes y da más daño, hasta no romperse nunca.",
          steps: [
            sm(
              "Unión larga",
              "soa_totem_of_tutelary",
              "union",
              { duration: 0.15 },
              (t) => `Union dura un ${15 * t}% más.`,
              3,
            ),
            ic(sc("Alineación", "union", 0.06, 3), "soa_exorcism_of_malicious_soul"),
            scaledStatTalent(
              "Tres astros",
              "soa_talisman_of_five_elements",
              "unionPower",
              0.04,
              (t) => `Union da un ${pctComma(t)} más de daño`,
              2,
            ),
          ],
          final: procTalents.long("union.a", "union", "Unión eterna", "star_cluster_of_sta"),
        },
        {
          name: "Conjunción",
          desc: "Lanzar Union te da crítico, velocidad y daño, y lo lanzas sin parar.",
          steps: [
            talentEffects.castBuff("Conjunción", "union", "star_cluster_of_str", "crit", 0.02, 8, 3),
            talentEffects.castBuff("Paso celeste", "union", "star_cluster_of_wis", "speed", 0.04, 8, 3),
            talentEffects.castBuff("Fuerza astral", "union", "star_effect_j", "damage", 0.03, 8, 2),
          ],
          final: procTalents.quick("union.b", "union", "Unión constante", "star_force_ring_lt"),
        },
      ],
      passives: [
        st("Bendición de las estrellas", "sj_universestance", doubleCastBonus(0.02), 5),
        st("Polvo de estrellas", "sj_lightofstar", critDamageBonus(0.08), 5),
        st("Constelación", "soa_circle_of_directions_and_elementals", areaBonus(0.02), 5),
        st("Knowledge of the Stars", "soa_soul_mastery", Sn(0.03), 5),
        st("Cuerpo celeste", "soa_soul_gathering", Cs(0.02), 5),
        st("Cometa", "soa_talisman_of_magician", moveSpeedBonus(0.015), 5),
        st("Gravedad estelar", "star_force_ring_tw", damageReductionBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
