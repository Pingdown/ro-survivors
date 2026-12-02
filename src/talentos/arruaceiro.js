import { audio } from "../motor/recursos.js";
import { kf } from "../efeitos/raios-desenho.js";
import { rP } from "../efeitos/kunai.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  armorBonus,
  bossUndeadBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  doubleCastBonus,
  fleeBonus,
  hasteBonus,
  maxHpBonus,
  moveSpeedBonus,
  nc,
  nm,
  ps_2 as ps,
  wn,
} from "../dados/itens.js";
import { vecLength } from "../entidades/atores.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { StrikeSkill, Zo_2 as Zo } from "../habilidades/base.js";
import { ProjectileSkill } from "../habilidades/tipo-projetil.js";
import { PulseSkill } from "../habilidades/tipo-pulso.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { If } from "../habilidades/tipo-zeny.js";
import { effectAt } from "../dados/atributos.js";
import { HIT_SOUNDS, defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { talentKit } from "./justiceiro.js";
import { gc, learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Jo_2 as Jo, Wo_2 as Wo, Wr, pctComma, scaledDmg } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, sh, st, sm, capMod, ic, wpn } = talentKit;
const tp = "rogue";
const Z$ = gc(
  (t, e) => (t.chestDiscount += e),
  (t) => `Los cofres cuestan un ${pctComma(t)} menos`,
);
defineSkill(
  "back_stab",
  "Back Stab",
  "rg_backstap",
  { cd: 6, type: "single", tags: ["melee", "single", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Apareces a la espalda del enemigo más cercano y le das una puñalada muy fuerte."
      : "+20% daño.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(6),
      (game, a, o) => {
        const player = game.player,
          n = game.nearestEnemy(300);
        if (!n) return false;
        const r = vecLength(n.x - player.x, n.y - player.y) || 1;
        let [i, l] = [n.x + ((n.x - player.x) / r) * 30, n.y + ((n.y - player.y) / r) * 30];
        if (game.walk) {
          [i, l] = game.walk.nearestWalkable(i, l);
        }
        game.addFx(rP(game, { x: player.x, y: player.y }, { x: i, y: l }));
        [player.x, player.y] = [i, l];
        Zo(game, n.x, n.y);
        player.attack();
        audio.play("attack_dagger", 0.6);
        game.damageEnemy(
          n,
          scaledDmg(game, o, 62),
          Wo(game, o, { knock: 60, fromX: i, fromY: l, ...HIT_SOUNDS.LENS }),
        );
        return true;
      },
      ["dmg", "cd"],
    ),
);
defineSkill(
  "raid",
  "Raid",
  "rg_raid",
  { cd: 9, type: "aoe", tags: ["aura", "area", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Tajos a tu alrededor: dañan a los enemigos cercanos, los ciegan 1,5 s y reciben un 10% más de daño durante 4 s."
      : "+20% daño y +8% área.",
  (t) =>
    new PulseSkill(t, {
      halo: 14207231,
      cd: constant(9),
      dmg: scaleByLevel(34, 0.2),
      radius: scaleByLevel(130, 0.08),
      sound: "hit_sword",
      hit: () => ({ blind: 1.5, mark: 0.1, markTime: 4, knock: 60, ...HIT_SOUNDS.LENS_ONLY }),
      fx: (e, a, o, s) => effectAt("str_dkb1", a, o, s / 110, 0),
    }),
);
const QC = 0.35;
const ZC = 8;
defineSkill(
  "divest_weapon",
  "Divest Weapon",
  "rg_stripweapon",
  { cd: 13, type: "control", tags: ["aura", "single", "neutral"] },
  () =>
    `Desarmas a los 2 enemigos más fuertes a tu alcance: hacen un ${QC * 100}% menos de daño durante ${ZC} s.`,
  (t) =>
    new TriggeredSkill(
      t,
      constant(13),
      (game, a, o) => {
        const player = game.player,
          n = game
            .enemiesInRadius(player.x, player.y, 260)
            .filter((r) => !r.dead)
            .sort((r, i) => +!!i.def.boss - +!!r.def.boss || i.hp - r.hp)
            .slice(0, 2 + o.mod(game).count);
        if (!n.length) return false;
        audio.play("ef_steal", 0.5);
        player.cast();
        for (const r of n) {
          game.addFx(kf(r.x, r.y));
          game.applyStatus(r, {
            weaken: QC + extStat(game, "divestWeak"),
            weakenTime: ZC + extStat(game, "divestTime"),
          });
        }
        return true;
      },
      ["cd", "count"],
    ),
);
defineSkill(
  "intimidate",
  "Intimidate",
  "rg_intimidate",
  { cd: 8, type: "single", tags: ["melee", "single", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Agarras al enemigo más cercano y lo lanzas muy lejos: daño y aturdimiento de 1 s."
      : "+20% daño.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(8),
      dmg: scaleByLevel(38, 0.2),
      count: constant(1),
      target: "nearest",
      range: 120,
      melee: true,
      sound: "ef_bash",
      hit: () => ({ knock: 600, stun: 1, stunChance: 1, ...HIT_SOUNDS.LENS }),
      fx: () => null,
    }),
);
const e2 = 3;
defineSkill(
  "steal_coin",
  "Steal Coin",
  "rg_stealcoin",
  { cd: 5, type: "single", tags: ["melee", "single", "physical", "neutral"] },
  (t) =>
    t === 1
      ? `Golpe rápido al enemigo más cercano que le roba zeny (${e2} o más según el monstruo).`
      : "+20% daño.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(5),
      dmg: scaleByLevel(30, 0.2),
      range: constant(95),
      sound: "ef_steal",
      hit: () => ({
        ...HIT_SOUNDS.LENS_ONLY,
        afterHit: (game, a) => {
          game.zeny += Math.round(
            (e2 + a.def.exp / 4) * (1 + extStat(game, "coinZeny")) * game.stats.zenyMult,
          );
          game.addFx(If(a.x, a.y));
          audio.play("ef_coin", 0.35, 3);
        },
      }),
    }),
);
defineSkill(
  "graffiti",
  "Graffiti",
  "rg_graffiti",
  { cd: 14, type: "zone", tags: ["ground", "area", "persistent", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Pintas el suelo bajo un grupo de enemigos durante 7 s: los que lo pisan van más lentos, reciben algo de daño y un 10% más de todo."
      : "+15% daño y +8% área.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(14),
      (e, a, o) => {
        const s = e.clusterTarget(true);
        if (!s) return false;
        const n = o.mod(e),
          r = 110 * e.stats.areaMult * (1 + n.area);
        audio.play("water_spray", 0.4);
        e.player.cast();
        const i = scaledDmg(e, o, 6),
          l = Wo(e, o, { slow: 0.6, mark: 0.1, markTime: 1 });
        Wr(
          e,
          s.x,
          s.y,
          r,
          7 * (1 + n.duration),
          0.5,
          [16738992, 7002367, 16769130],
          (d) => {
            for (const c of d) e.damageEnemy(c, i, l);
          },
          0.35,
        );
        return true;
      },
      ["dmg", "cd", "area", "duration"],
    ),
);
hooks.damageMult.push((t, e) => {
  const a = extStat(t, "divestVuln");
  return a && e.weakUntil > t.time ? 1 + a : 1;
});
trees(tp, [
  buildClassTree(
    tp,
    {
      name: "Asalto",
      icon: "rg_backstap",
      desc: "Back Stab y Raid: siempre por la espalda.",
      skills: ["back_stab", "raid"],
      paths: [
        {
          name: "Siempre detrás",
          desc: "Back Stab sale más a menudo, hace sangrar y aturde, y si mata vuelve a estar lista.",
          steps: [
            ic(sc("Siempre detrás", "back_stab", 0.08, 3), "abc_chasing_break"),
            ic(
              sh(
                "Herida traicionera",
                "back_stab",
                (t) => ({ bleed: 0.15 * t }),
                (t) => `Back Stab hace sangrar un ${15 * Math.max(1, t)}% de su daño en 3 s.`,
                3,
              ),
              "abc_abyss_slayer",
            ),
            talentEffects.stun("Golpe en la nuca", "back_stab", "abc_unlucky_rush", 0.08, 2),
          ],
          final: procTalents.refresh(
            "back_stab.a",
            "back_stab",
            "Puñalada sin fin",
            "nw_auto_firing_launcher",
          ),
        },
        {
          name: "Puñalada certera",
          desc: "Back Stab pega más, con críticos y por el punto ciego, hasta una puñalada mortal.",
          steps: [
            ic(sd("Puñalada certera", "back_stab", 0.08, 3), "abc_deft_stab"),
            talentEffects.crit("Traición", "back_stab", "nw_basic_grenade", 3),
            talentEffects.mark("Punto ciego", "back_stab", "nw_grenade", 2),
          ],
          final: procTalents.heavy("back_stab.b", "back_stab", "Puñalada mortal", "nw_grenade_box"),
        },
        {
          name: "Asalto amplio",
          desc: "Raid cubre más, ciega y sale más a menudo, hasta el asalto final.",
          steps: [
            ic(sa("Asalto amplio", "raid", 0.1, 3), "abc_from_the_abyss"),
            ic(
              sh(
                "Arena en los ojos",
                "raid",
                (t) => ({ blind: 0.5 * t }),
                (t) => `Raid ciega ${Jo(0.5 * Math.max(1, t))} s más.`,
                3,
              ),
              "sc_ignorance",
            ),
            ic(sc("Asalto rápido", "raid", 0.06, 2), "nw_grenade_fragment"),
          ],
          final: ic(capMod("Asalto final", "raid", { dmg: 0.35, area: 0.15 }), "sc_bloodylust"),
        },
        {
          name: "Saqueo",
          desc: "Raid pega más, amedrenta y hace sangrar, y te cura con lo que saquea.",
          steps: [
            ic(sd("Saqueo", "raid", 0.08, 3), "abc_abyss_square"),
            talentEffects.weaken("Amedrentar", "raid", "nw_grenade_mastery", 3),
            talentEffects.bleed("Asalto sangriento", "raid", "nw_grenades_dropping", 2),
          ],
          final: procTalents.leech("raid.b", "raid", "Botín de sangre", "nw_hasty_fire_in_the_hole"),
        },
      ],
      passives: [
        wpn(st("Filo de pícaro", "abc_abyss_dagger", damageBonus(0.03), 5), ["단검", "검"]),
        st("Pies ligeros", "abc_hit_and_sliding", moveSpeedBonus(0.015), 5),
        st("Traicionero", "sc_fatalmenace", critDamageBonus(0.08), 5),
        st("Gangster", "abc_abyss_strike", critBonus(0.01), 5),
        st("Snatcher", "rg_snatcher", nc(0.06), 5),
        st("Saqueador", "abc_abyss_flame", ps(0.03), 5),
        st("Callejero", "nw_intensive_aim", maxHpBonus(6), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    tp,
    {
      name: "Despojo",
      icon: "rg_stripweapon",
      desc: "Divest Weapon e Intimidate: deja a la horda sin armas ni ganas de pelear.",
      skills: ["divest_weapon", "intimidate"],
      paths: [
        {
          name: "Manos largas",
          desc: "Divest Weapon alcanza a más, dura más y sale más a menudo, hasta el Full Strip.",
          steps: [
            ic(sn("Manos largas", "divest_weapon", 1, 2, "objetivo"), "rg_stripshield"),
            scaledStatTalent(
              "Bien escondido",
              "st_fullstrip",
              "divestTime",
              1,
              (t) => `Divest Weapon dura ${Jo(t)} s más`,
              3,
            ),
            ic(sc("Ladrón profesional", "divest_weapon", 0.08, 3), "abc_strip_shadow"),
          ],
          final: ic(capMod("Full Strip", "divest_weapon", { count: 2 }), "st_stealbackpack"),
        },
        {
          name: "Despojo total",
          desc: "Los desarmados hacen menos daño y reciben más, y desarmar te da daño, hasta hacerlo con tus golpes.",
          steps: [
            scaledStatTalent(
              "Despojo total",
              "rg_striphelm",
              "divestWeak",
              0.05,
              (t) => `Divest Weapon quita un ${pctComma(t)} más de daño`,
              3,
            ),
            scaledStatTalent(
              "Indefensos",
              "sc_weakness",
              "divestVuln",
              0.06,
              (t) => `Los enemigos desarmados o desmoralizados reciben un ${pctComma(t)} más de daño`,
              3,
            ),
            talentEffects.castBuff("Botín", "divest_weapon", "nw_magazine_for_one", "damage", 0.03, 6, 2),
          ],
          final: procTalents.auto(
            "divest_weapon.b",
            "divest_weapon",
            "Despojo reflejo",
            "nw_mission_bombard",
          ),
        },
        {
          name: "Dos a la vez",
          desc: "Intimidate alcanza a más, más a menudo y aturde, hasta lanzarlos unos contra otros.",
          steps: [
            ic(sn("Dos a la vez", "intimidate", 1, 2, "objetivo"), "sc_groomy"),
            ic(sc("Amenaza rápida", "intimidate", 0.06, 3), "nw_only_one_bullet"),
            talentEffects.stun("Golpe bajo", "intimidate", "ss_shinkirou", 0.08, 3),
          ],
          final: procTalents.chain("intimidate.a", "intimidate", "Lanzamiento en cadena", "ss_tokedasu"),
        },
        {
          name: "Humillación",
          desc: "Intimidate pega más, humilla y se burla, y remata a los caídos.",
          steps: [
            ic(sd("Lanzamiento brutal", "intimidate", 0.08, 3), "sc_laziness"),
            ic(
              sh(
                "Humillación",
                "intimidate",
                (t) => ({ mark: 0.08 * t, markTime: 5 }),
                (t) =>
                  `Los enemigos que lanza Intimidate reciben un +${8 * Math.max(1, t)}% de daño durante 5 s.`,
                3,
              ),
              "sc_unlucky",
            ),
            talentEffects.weaken("Burla", "intimidate", "kr_typhoon_wing", 2),
          ],
          final: procTalents.execute("intimidate.b", "intimidate", "Rematar al caído", "kr_wind_veil"),
        },
      ],
      passives: [
        st("Uñas largas", "rg_cleaner", hasteBonus(0.02), 5),
        st("Armadura robada", "sc_stripaccessary", armorBonus(0.4), 5),
        st("Plagiarism", "rg_plagiarism", doubleCastBonus(0.02), 5),
        st("Amenaza", "sc_enervation", damageReductionBonus(0.01), 5),
        st("Duro de pelar", "sc_reproduce", maxHpBonus(6), 5),
        st("Ladrón ágil", "kr_wolf_instinct", fleeBonus(0.01), 5),
        st("Vista de ladrón", "mh_pyroclastic", critBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    tp,
    {
      name: "Picardía",
      icon: "rg_stealcoin",
      desc: "Steal Coin y Graffiti: zeny ajeno y trucos sucios.",
      skills: ["steal_coin", "graffiti"],
      paths: [
        {
          name: "Carterista",
          desc: "Steal Coin alcanza a más, más a menudo y roba más, hasta robar con tus golpes.",
          steps: [
            ic(sn("Carterista", "steal_coin", 1, 2, "objetivo"), "abc_chasing_shot"),
            ic(sc("Dedos ágiles", "steal_coin", 0.08, 3), "sc_deadlyinfect"),
            scaledStatTalent(
              "Mano de oro",
              "sc_manhole",
              "coinZeny",
              0.5,
              (t) => `Steal Coin roba un ${pctComma(t)} más de zeny`,
              3,
            ),
          ],
          final: procTalents.auto("steal_coin.a", "steal_coin", "Robo reflejo", "mh_silent_breeze"),
        },
        {
          name: "Golpe interesado",
          desc: "Steal Coin pega más, con críticos y aturdiendo, hasta un gran golpe.",
          steps: [
            ic(sd("Golpe interesado", "steal_coin", 0.08, 3), "abc_frenzy_shot"),
            talentEffects.crit("Golpe sucio", "steal_coin", "mh_silvervein_rush", 3),
            talentEffects.stun("Moneda en la cara", "steal_coin", "mh_sonic_claw", 0.06, 2),
          ],
          final: procTalents.heavy("steal_coin.b", "steal_coin", "Gran golpe", "mh_sonic_craw"),
        },
        {
          name: "Mural",
          desc: "Graffiti más grande, más duradero y pegajoso, hasta una obra maestra.",
          steps: [
            ic(sa("Mural", "graffiti", 0.1, 3), "nw_spiral_shooting"),
            sm(
              "Pintura duradera",
              "mh_stahl_horn",
              "graffiti",
              { duration: 0.15 },
              (t) => `Graffiti dura un ${15 * t}% más.`,
              3,
            ),
            talentEffects.slow("Pintura pegajosa", "graffiti", "mh_steinwand", 2),
          ],
          final: ic(capMod("Obra maestra", "graffiti", { duration: 0.4, dmg: 0.25 }), "nw_wild_fire"),
        },
        {
          name: "Pintura corrosiva",
          desc: "Graffiti pega más, firma y debilita, y lo pintas sin parar.",
          steps: [
            ic(sd("Pintura corrosiva", "graffiti", 0.08, 3), "nw_p_f_i"),
            ic(
              sh(
                "Firma",
                "graffiti",
                (t) => ({ mark: 0.05 * t, markTime: 1 }),
                (t) => `Graffiti hace que los enemigos reciban un ${5 * Math.max(1, t)}% más de daño.`,
                3,
              ),
              "nw_the_vigilante_at_night",
            ),
            talentEffects.weaken("Pintura tóxica", "graffiti", "mh_style_change", 2),
          ],
          final: procTalents.quick("graffiti.b", "graffiti", "Pinta y repinta", "mh_summon_legion"),
        },
      ],
      passives: [
        st("Bolsillos hondos", "abc_dagger_and_bow_m", wn(0.05), 5),
        st("Suerte del pícaro", "sc_invisibility", fleeBonus(0.01), 5),
        st("Regateo", "rl_richs_coin", Z$(0.03), 5),
        st("Tunnel Drive", "nw_hidden_card", moveSpeedBonus(0.015), 5),
        st("Pinta y corre", "nw_wild_shot", nm(0.25), 5),
        st("Rufián", "nw_midnight_fallen", bossUndeadBonus(0.03), 5),
        st("Truco sucio", "mh_tempering", critDamageBonus(0.08), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
