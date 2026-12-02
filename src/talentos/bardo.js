import { audio } from "../motor/recursos.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { kf } from "../efeitos/raios-desenho.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  Sn_2 as Sn,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  doubleCastBonus,
  fleeBonus,
  hasteBonus,
  maxHpBonus,
  moveSpeedBonus,
  nn_2 as nn,
  projSpeedBonus,
  regenBonus,
} from "../dados/itens.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill } from "../habilidades/base.js";
import { PulseSkill } from "../habilidades/tipo-pulso.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { Es_2 as Es, anchorTo, burstParticles, fxTexture, hitSpark } from "../dados/atributos.js";
import { I1 } from "../habilidades/registro.js";
import { defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Jo_2 as Jo, Wr, pctComma } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, sp, sh, st, sm, capMod, ic, wpn } = talentKit;
const Yh = "bard";
const Xf = (t, e, a = 16769696) => burstParticles(t, e, fxTexture("tex_pok1"), 8, a, 900, 96, 0.35);
defineSkill(
  "arrow_vulcan",
  "Arrow Vulcan",
  "cg_arrowvulcan",
  { cd: 6, type: "projectile", tags: ["projectile", "single", "physical", "neutral"] },
  (t) => (t === 1 ? "Ráfaga de cinco flechas muy rápidas al enemigo más cercano." : "+20% daño."),
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(6),
      dmg: scaleByLevel(11, 0.2),
      count: constant(5),
      speed: 760,
      aim: "spread",
      spread: 0.05,
      stagger: 0.06,
      radius: 10,
      life: 1.1,
      view: () => I1(),
      orient: Math.PI,
      hit: () => ({ hitFx: (e, a) => hitSpark(e, a) }),
      hitSound: "hit_arrow",
    }),
);
defineSkill(
  "dissonance",
  "Dissonance",
  "ba_dissonance",
  { cd: 9, type: "aoe", tags: ["aura", "area", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Tocas (o bailas) algo horrible: cuatro pulsos de notas disonantes dañan a los enemigos cercanos."
      : "+20% daño y +8% área.",
  (t) =>
    new PulseSkill(t, {
      halo: 16769696,
      cd: constant(9),
      dmg: scaleByLevel(13, 0.2),
      radius: scaleByLevel(150, 0.08),
      ticks: constant(4),
      interval: 0.45,
      sound: "ef_hit4",
      hit: () => ({ knock: 25, sounds: ["hit_fist1", "hit_fist2"] }),
      fx: (e, a, o) => Xf(a, o),
    }),
);
const OC = 2.5;
defineSkill(
  "lullaby",
  "Lullaby",
  "bd_lullaby",
  { cd: 16, type: "control", tags: ["aura", "area", "neutral"] },
  () => `Una nana que duerme ${Jo(OC)} s a los enemigos cercanos (los jefes, la mitad).`,
  (t) =>
    new TriggeredSkill(
      t,
      constant(16),
      (game, a, o) => {
        const player = game.player,
          n = 160 * game.stats.areaMult * (1 + o.mod(game).area),
          r = game.enemiesInRadius(player.x, player.y, n);
        if (!r.length) return false;
        audio.play("sandman", 0.4);
        player.cast();
        groundRing(game, player, n, 13154559);
        game.addFx(Xf(player.x, player.y, 14207231));
        const i = OC + extStat(game, "lullabyTime");
        for (const l of r) l.stunUntil = Math.max(l.stunUntil, game.time + i * (l.def.boss ? 0.5 : 1));
        return true;
      },
      ["cd", "area"],
    ),
);
defineSkill(
  "lokis_veil",
  "Loki's Veil",
  "bd_rokisweil",
  { cd: 22, type: "control", tags: ["ground", "area", "persistent", "neutral"] },
  () =>
    "Extiendes un velo de 8 s a tus pies: los enemigos que están dentro van ciegos y hacen la mitad de daño.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(22),
      (e, a, o) => {
        const player = e.player;
        if (!e.enemiesInRadius(player.x, player.y, 260).length) return false;
        const n = o.mod(e),
          r = 150 * e.stats.areaMult * (1 + n.area);
        audio.play("ef_hiding", 0.5);
        player.cast();
        const i = extStat(e, "veilDmg");
        Wr(e, player.x, player.y, r, 8 * (1 + n.duration), 0.5, [10123992, 6965936, 13150463], (l) => {
          for (const d of l) {
            e.applyStatus(d, { blind: 0.7, weaken: 0.5, weakenTime: 0.7 });
            if (i) {
              e.damageEnemy(d, i * 0.5 * e.stats.powerRanged, {
                src: o.id,
                part: "Velo",
                hitFx: (c, u) => kf(c, u),
              });
            }
          }
        });
        return true;
      },
      ["cd", "area"],
    ),
);
defineSkill(
  "drum_battlefield",
  "A Drum on the Battlefield",
  "bd_drumbattlefield",
  { cd: 24, type: "buff", tags: ["buff"] },
  () => "Durante 12 s: +12% de daño y +1 de armadura.",
  (t) =>
    new TriggeredSkill(t, constant(24), (game, a, o) => {
      if (!game.nearestEnemy(450)) return false;
      const player = game.player,
        n = 12 * o.dur(game);
      audio.play("ef_rageburst", 0.4);
      player.cast();
      game.addFx(anchorTo(Es(player.x, player.y), player));
      game.addFx(Xf(player.x, player.y, 16756848));
      game.addBuff("damage", 0.12 + extStat(game, "drumPower"), n, o.id);
      game.addBuff("armor", 1 + extStat(game, "drumArmor"), n, o.id);
      game.ext.drumUntil = game.time + n;
      return true;
    }),
);
defineSkill(
  "siegfried",
  "Invulnerable Siegfried",
  "bd_siegfried",
  { cd: 26, type: "buff", tags: ["buff"] },
  () => "Durante 10 s recibes un 15% menos de daño.",
  (t) =>
    new TriggeredSkill(t, constant(26), (game, a, o) => {
      if (!game.enemiesInRadius(game.player.x, game.player.y, 300).length) return false;
      const player = game.player,
        n = 10 * o.dur(game);
      audio.play("ef_angelus", 0.4);
      player.cast();
      game.addFx(Xf(player.x, player.y, 11067647));
      game.addBuff("reduction", 0.15 + extStat(game, "siegPower"), n, o.id);
      const r = extStat(game, "siegHeal");
      if (r) {
        game.healPlayer(game.stats.maxHp * r);
      }
      game.ext.siegUntil = game.time + n;
      return true;
    }),
);
hooks.tick.push((t, e) => {
  const a = extStat(t, "dontForget");
  if (a && ((t.ext.dfmT = (t.ext.dfmT ?? 0) - e), !(t.ext.dfmT > 0))) {
    t.ext.dfmT = 1;
    for (const o of t.enemiesInRadius(t.player.x, t.player.y, 150)) t.applyStatus(o, { slow: a });
  }
});
hooks.damageMult.push((t) =>
  extStat(t, "encore") && (t.ext.drumUntil ?? 0) > t.time && (t.ext.siegUntil ?? 0) > t.time ? 1.15 : 1,
);
trees(Yh, [
  buildClassTree(
    Yh,
    {
      name: "Actuación",
      icon: "tr_rhythmshooting",
      desc: "Arrow Vulcan y Dissonance: flechas y notas contra la horda.",
      skills: ["arrow_vulcan", "dissonance"],
      paths: [
        {
          name: "Lluvia de notas",
          desc: "Más flechas, que atraviesan y salen más a menudo, hasta sonar con tus golpes.",
          steps: [
            ic(sn("Estribillo", "arrow_vulcan", 1, 2, "flecha"), "tr_metalic_fury"),
            ic(sp("Notas que atraviesan", "arrow_vulcan", 3), "mi_rush_windmill"),
            ic(sc("Compás rápido", "arrow_vulcan", 0.08, 3), "tr_soundblend"),
          ],
          final: procTalents.auto("arrow_vulcan.a", "arrow_vulcan", "Arpegio", "wm_dance_with_wug"),
        },
        {
          name: "Flecha solista",
          desc: "Arrow Vulcan pega más, con críticos y marcando, hasta un gran final.",
          steps: [
            ic(sd("Flechas cantoras", "arrow_vulcan", 0.08, 3), "tr_kvasir_sonata"),
            talentEffects.crit("Nota alta", "arrow_vulcan", "wm_lesson", 3),
            talentEffects.mark("Nota marcada", "arrow_vulcan", "wm_melodyofsink", 2),
          ],
          final: procTalents.heavy("arrow_vulcan.b", "arrow_vulcan", "Gran final", "wm_poemofnetherworld"),
        },
        {
          name: "Eco",
          desc: "Dissonance llega más lejos, desafina y suena más a menudo, hasta llenar el escenario.",
          steps: [
            ic(sa("Eco", "dissonance", 0.1, 3), "wm_reverberation"),
            ic(
              sh(
                "Desafinar",
                "dissonance",
                (t) => ({ weaken: 0.06 * t, weakenTime: 3 }),
                (t) =>
                  `Dissonance desmoraliza: los enemigos hacen un ${6 * Math.max(1, t)}% menos de daño durante 3 s.`,
                3,
              ),
              "wm_gloomyday",
            ),
            ic(sc("Ruido constante", "dissonance", 0.06, 2), "wm_saturday_night_fever"),
          ],
          final: procTalents.field("dissonance.a", "dissonance", "Gran escenario", "wm_severe_rainstorm"),
        },
        {
          name: "Sinfonía",
          desc: "Dissonance pega más, aturde y con críticos, hasta una sinfonía completa.",
          steps: [
            ic(sd("Ruido atronador", "dissonance", 0.08, 3), "wm_sound_of_destruction"),
            talentEffects.stun("Golpe de platillo", "dissonance", "wm_sircleofnature", 0.06, 3),
            talentEffects.crit("Clímax", "dissonance", "wm_unlimited_humming_voice", 2),
          ],
          final: ic(capMod("Sinfonía", "dissonance", { dmg: 0.3, count: 2 }), "tr_mystic_symphony"),
        },
      ],
      passives: [
        wpn(st("Musical Lesson", "ba_musicallesson", damageBonus(0.03), 5), ["악기", "채찍"]),
        st("Ritmo", "tr_rhythmical_wave", hasteBonus(0.02), 5),
        st("Nota aguda", "tr_ain_rhapsody", critBonus(0.01), 5),
        st("Ensayo", "tr_stage_manner", projSpeedBonus(0.04), 5),
        st("Público entregado", "tr_retrospection", critDamageBonus(0.08), 5),
        st("Bis", "bd_encore", doubleCastBonus(0.02), 5),
        st("Escenario firme", "tr_jawaii_serenade", damageReductionBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Yh,
    {
      name: "Conjunto",
      icon: "bd_adaptation",
      desc: "Lullaby y Loki's Veil: la horda duerme o no acierta.",
      skills: ["lullaby", "lokis_veil"],
      paths: [
        {
          name: "Nana",
          desc: "Lullaby duerme más, llega más lejos y suena más a menudo, hasta el Ragnarok.",
          steps: [
            scaledStatTalent(
              "Nana larga",
              "wm_lullaby_deepsleep",
              "lullabyTime",
              0.3,
              (t) => `Lullaby duerme ${Jo(t)} s más`,
              3,
            ),
            ic(sa("Voz que llega lejos", "lullaby", 0.1, 3), "tr_gef_nocturn"),
            ic(sc("Canto de sirena", "lullaby", 0.08, 2), "tr_musical_interlude"),
          ],
          final: ic(capMod("Ragnarok", "lullaby", { area: 0.3, cd: 0.15 }), "bd_ragnarok"),
        },
        {
          name: "Sueño profundo",
          desc: "Los dormidos reciben más daño, los cercanos van lentos y Lullaby no deja de sonar.",
          steps: [
            scaledStatTalent(
              "Sueño profundo",
              "wm_deadhillhere",
              "sleepVuln",
              0.06,
              (t) => `Los enemigos aturdidos o dormidos reciben un ${pctComma(t)} más de daño`,
              3,
            ),
            scaledStatTalent(
              "Please Don't Forget Me",
              "tr_roseblossom",
              "dontForget",
              0.25,
              (t) =>
                `Los enemigos a menos de 2,5 m de ti van siempre más lentos (${Jo(t)} s de ralentización cada segundo)`,
              3,
            ),
            talentEffects.castBuff("Dulces sueños", "lullaby", "cg_hermode", "damage", 0.03, 6, 2),
          ],
          final: procTalents.quick("lullaby.b", "lullaby", "Nana incesante", "cg_longingfreedom"),
        },
        {
          name: "Velo amplio",
          desc: "Loki's Veil dura más, cubre más y sale más a menudo, hasta no levantarse nunca.",
          steps: [
            sm(
              "Capricho de Loki",
              "tr_roki_capriccio",
              "lokis_veil",
              { duration: 0.15 },
              (t) => `Loki's Veil dura un ${15 * t}% más.`,
              3,
            ),
            ic(sa("Velo amplio", "lokis_veil", 0.1, 3), "bd_intoabyss"),
            ic(sc("Velo rápido", "lokis_veil", 0.06, 2), "cg_marionette"),
          ],
          final: procTalents.long("lokis_veil.a", "lokis_veil", "Velo eterno", "cg_moonlit"),
        },
        {
          name: "Velo cortante",
          desc: "Loki's Veil daña a los de dentro y te da crítico y velocidad, hasta volverte una danza mortal.",
          steps: [
            scaledStatTalent(
              "Velo cortante",
              "tr_nipelheim_requiem",
              "veilDmg",
              10,
              (t) =>
                `Loki's Veil hace ${Math.round(t)} de daño por segundo (crece con el ATK a distancia) a los que están dentro`,
              3,
            ),
            talentEffects.castBuff("Engaño", "lokis_veil", "cg_tarotcard", "crit", 0.02, 6, 3),
            talentEffects.castBuff("Paso de baile", "lokis_veil", "dc_fortunekiss2", "speed", 0.04, 6, 2),
          ],
          final: procTalents.empower(
            "lokis_veil.b",
            "lokis_veil",
            "Danza de Loki",
            "dc_uglydance",
            "damage",
            0.15,
            6,
          ),
        },
      ],
      passives: [
        st("Dancing Lesson", "dc_dancinglesson", fleeBonus(0.01), 5),
        st("Wink of Charm", "dc_winkcharm", damageReductionBonus(0.01), 5),
        st("Fortune's Kiss", "dc_fortunekiss", critBonus(0.01), 5),
        st("Service for You", "dc_serviceforyou", hasteBonus(0.02), 5),
        st("Eternal Chaos", "bd_eternalchaos", regenBonus(0.15), 5),
        st("Gracia escénica", "at_aero_crash", moveSpeedBonus(0.015), 5),
        st("Aplauso", "at_aero_sync", critDamageBonus(0.08), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Yh,
    {
      name: "Himnos",
      icon: "ba_poembragi",
      desc: "A Drum on the Battlefield e Invulnerable Siegfried: canciones que te hacen más fuerte.",
      skills: ["drum_battlefield", "siegfried"],
      paths: [
        {
          name: "Marcha",
          desc: "A Drum on the Battlefield dura más, suena más a menudo y te acoraza, hasta no parar.",
          steps: [
            sm(
              "Marcha larga",
              "wm_beyond_of_warcry",
              "drum_battlefield",
              { duration: 0.15 },
              (t) => `A Drum on the Battlefield dura un ${15 * t}% más.`,
              3,
            ),
            ic(sc("Marcha de Prontera", "drum_battlefield", 0.08, 3), "tr_pron_march"),
            scaledStatTalent(
              "Tambor de guerra",
              "at_alpha_claw",
              "drumArmor",
              0.5,
              (t) => `A Drum on the Battlefield da ${Jo(t)} más de armadura`,
              2,
            ),
          ],
          final: procTalents.long(
            "drum_battlefield.a",
            "drum_battlefield",
            "Marcha eterna",
            "at_alpha_phase",
          ),
        },
        {
          name: "Redoble",
          desc: "A Drum on the Battlefield da más daño, crítico y velocidad, hasta un toque de guerra.",
          steps: [
            scaledStatTalent(
              "Redoble",
              "bd_ringnibelungen",
              "drumPower",
              0.03,
              (t) => `A Drum on the Battlefield da un ${pctComma(t)} más de daño`,
              3,
            ),
            talentEffects.castBuff("Tambor afilado", "drum_battlefield", "at_apex_phase", "crit", 0.02, 8, 3),
            talentEffects.castBuff(
              "Paso marcial",
              "drum_battlefield",
              "at_chilling_blast",
              "speed",
              0.04,
              8,
              2,
            ),
          ],
          final: procTalents.empower(
            "drum_battlefield.b",
            "drum_battlefield",
            "Toque de guerra",
            "at_feral_claw",
            "damage",
            0.15,
            8,
          ),
        },
        {
          name: "Coraza",
          desc: "Invulnerable Siegfried dura más, protege más y suena más a menudo, hasta hacerte invulnerable.",
          steps: [
            sm(
              "Canto largo",
              "wm_frigg_song",
              "siegfried",
              { duration: 0.15 },
              (t) => `Invulnerable Siegfried dura un ${15 * t}% más.`,
              3,
            ),
            scaledStatTalent(
              "Coraza de Siegfried",
              "at_flip_flap",
              "siegPower",
              0.03,
              (t) => `Invulnerable Siegfried quita un ${pctComma(t)} más de daño`,
              3,
            ),
            ic(sc("Canto rápido", "siegfried", 0.06, 2), "at_frenzy_fang"),
          ],
          final: procTalents.long("siegfried.a", "siegfried", "Invulnerable", "at_furios_storm"),
        },
        {
          name: "Canción de maná",
          desc: "Invulnerable Siegfried te cura, te da daño y velocidad, y con el tambor activo haces más daño.",
          steps: [
            scaledStatTalent(
              "Canción de maná",
              "at_glacier_monolith",
              "siegHeal",
              0.08,
              (t) => `Al cantar Invulnerable Siegfried te curas un ${pctComma(t)} de tu vida máxima`,
              3,
            ),
            talentEffects.castBuff("Himno de batalla", "siegfried", "at_glacier_nova", "damage", 0.03, 8, 3),
            talentEffects.castBuff("Himno ligero", "siegfried", "at_glacier_shard", "speed", 0.04, 8, 2),
          ],
          final: scaledStatTalent(
            "Encore",
            "cg_specialsinger",
            "encore",
            1,
            () =>
              "Con A Drum on the Battlefield e Invulnerable Siegfried activos a la vez haces +15% de daño",
            1,
          ),
        },
      ],
      passives: [
        st("A Poem of Bragi", "ba_poembragi2", hasteBonus(0.02), 5),
        st("Apple of Idun", "ba_appleidun", regenBonus(0.15), 5),
        st("Assassin Cross of Sunset", "ba_assassincross", moveSpeedBonus(0.015), 5),
        st("A Whistle", "wa_swing_dance", maxHpBonus(6), 5),
        st("Mr. Kim A Rich Man", "bd_richmankim", Sn(0.03), 5),
        st("Frost Joke", "ba_frostjoke", nn(0.02), 5),
        st("Coro", "at_glacier_stomp", damageReductionBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
