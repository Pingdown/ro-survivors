import { audio } from "../motor/recursos.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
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
  maxHpBonus,
  moveSpeedBonus,
  ps_2 as ps,
  regenBonus,
} from "../dados/itens.js";
import { detCos, detSin, nextRandom } from "../motor/sprite-de-personagem.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { Cn_2 as Cn, ProjectileSkill } from "../habilidades/tipo-projetil.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { Es_2 as Es, Hu, Nf_2 as Nf, anchorTo, effectAt, fxTexture, hm } from "../dados/atributos.js";
import { kT } from "../habilidades/registro.js";
import { HIT_SOUNDS, defineSkill, fc } from "../habilidades/vending-e-classes-extras.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Wo_2 as Wo, Wr, pctComma, scaledDmg } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const {
  trees: trees_2,
  sd: sd_2,
  sc: sc_2,
  sn: sn_2,
  sa: sa_2,
  sh: sh_2,
  st: st_2,
  sm: sm_2,
  capMod,
  ic: ic_3,
  wpn: wpn_2,
  dec,
} = talentKit;
const Kh = "sage";
function S5(t, e, a, o, s) {
  const n = e.mod(t),
    r = a * t.stats.areaMult * (1 + n.area),
    i = o * (1 + n.duration),
    player = t.player;
  s(player.x, player.y, r, i);
  for (let d = 0; d < n.count; d++) {
    const c = nextRandom() * Math.PI * 2;
    s(player.x + detCos(c) * r * 1.6, player.y + detSin(c) * r * 1.6, r, i);
  }
}
const IC = 0.1;
defineSkill(
  "volcano",
  "Volcano",
  "sa_volcano",
  { cd: 18, type: "zone", tags: ["ground", "area", "persistent", "magic", "fire"], cast: ["area", "fire"] },
  (t) =>
    t === 1
      ? `Levantas un campo de fuego a tus pies durante 8 s: quema a los enemigos que hay dentro y, mientras estés en él, haces +${IC * 100}% de daño.`
      : "+15% daño y +8% área.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(18),
      (e, a, o) => {
        if (!e.nearestEnemy(300)) return false;
        e.player.cast();
        audio.play("ef_firewall", 0.5);
        const s = scaledDmg(e, o, 9),
          n = Wo(e, o, HIT_SOUNDS.FIREHIT);
        S5(e, o, 140, 8, (r, i, l, d) =>
          Wr(e, r, i, l, d, 0.5, [16742960, 16756800, 13122074], (c, u) => {
            for (const m of c) e.damageEnemy(m, s, n);
            if (u) {
              e.addBuff("damage", IC + extStat(e, "volcanoBuff"), 0.6, o.id);
            }
          }),
        );
        return true;
      },
      ["dmg", "cd", "count", "area", "duration"],
    ),
);
defineSkill(
  "deluge",
  "Deluge",
  "sa_deluge",
  { cd: 20, type: "zone", tags: ["ground", "area", "persistent", "magic", "water"], cast: ["area", "water"] },
  (t) =>
    t === 1
      ? "Inundas el suelo a tus pies durante 8 s: mientras estés dentro te curas un 2% de la vida por segundo, y los enemigos que lo pisan se empapan (van más lentos y reciben algo de daño)."
      : "+15% daño y +8% área.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(20),
      (e, a, o) => {
        if (!e.nearestEnemy(300) && e.hp >= e.stats.maxHp) return false;
        e.player.cast();
        audio.play("water_spray", 0.5);
        const s = scaledDmg(e, o, 5),
          n = Wo(e, o, { slow: 0.6 });
        S5(e, o, 140, 8, (r, i, l, d) =>
          Wr(e, r, i, l, d, 0.5, [6994175, 10147071, 3832536], (c, u) => {
            for (const m of c) e.damageEnemy(m, s, n);
            if (u) {
              e.healPlayer(e.stats.maxHp * (0.01 + extStat(e, "delugeHeal") / 2));
            }
          }),
        );
        return true;
      },
      ["dmg", "cd", "count", "area", "duration"],
    ),
);
defineSkill(
  "earth_spike",
  "Earth Spike",
  "wz_earthspike",
  {
    cd: 6,
    type: "multi",
    tags: ["ranged_strike", "multi", "burst", "magic", "earth"],
    cast: ["single", "earth"],
  },
  (t) =>
    t === 1
      ? "Púas de roca brotan bajo el enemigo más cercano y lo lanzan por los aires. Cada nivel añade una púa."
      : t % 2 === 1
        ? "+1 púa."
        : "+25% daño.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(6),
      dmg: (e) => 22 * (1 + 0.25 * Math.floor(e / 2)),
      count: constant(1),
      target: "nearest",
      range: 420,
      delay: 0.2,
      burst: (e) => e,
      burstGap: 0.12,
      sound: "ef_hit4",
      hit: () => ({ knock: 40, ...HIT_SOUNDS.LENS }),
      fx: (e, a, o) => effectAt("str_dust", a, o, 0.8, 0),
    }),
);
defineSkill(
  "heavens_drive",
  "Heaven's Drive",
  "wz_heavendrive",
  { cd: 11, type: "aoe", tags: ["ground", "area", "magic", "earth"], cast: ["area", "earth"] },
  (t) =>
    t === 1
      ? "La tierra estalla en púas sobre un grupo de enemigos: cinco pulsos que los apartan."
      : "+1 pulso y +15% daño.",
  (t) =>
    new Cn(t, {
      cd: constant(11),
      dmg: scaleByLevel(24, 0.15),
      ticks: (e) => 5 + Math.floor(e / 2),
      interval: 0.12,
      area: scaleByLevel(110, 0.06),
      tickRadius: 55,
      sound: "ef_hit4",
      hit: () => ({ knock: 110, ...HIT_SOUNDS.LENS_ONLY }),
      fxTick: (e, a, o, s) => effectAt("str_dust", a, o, s / 55, 0),
    }),
);
const w5 = 0.3;
const b$ = 24;
defineSkill(
  "hindsight",
  "Hindsight",
  "sa_autospell",
  {
    cd: 22,
    type: "buff",
    tags: ["buff"],
    effects: [{ key: "time", label: "Duración", base: 10, step: 1.5, fmt: "s" }],
  },
  () =>
    `Durante 10 s, cada ataque básico tiene un ${w5 * 100}% de lanzar un Fire Bolt, Cold Bolt o Lightning Bolt sobre su objetivo (escala con el MATK).`,
  (t) =>
    new TriggeredSkill(t, constant(22), (game, a, o) => {
      if (!game.nearestEnemy(400)) return false;
      const player = game.player;
      player.cast();
      audio.play("ef_beginspell", 0.5);
      game.addFx(anchorTo(Es(player.x, player.y), player));
      game.addBuff("hindsight", 1, o.eff("time") * o.dur(game), o.id);
      return true;
    }),
);
function y$(t, e) {
  const a = Math.floor(nextRandom() * 3);
  return a === 0
    ? (audio.play("ef_firearrow", 0.3, 3), { fx: Hu(t, e, kT(), 400, 0.5), hit: HIT_SOUNDS.FIREHIT })
    : a === 1
      ? (audio.play("ef_icearrow1", 0.3, 3),
        { fx: Hu(t, e, [fxTexture("tex_icearrow")], 400, 0.5), hit: { slow: 1, sounds: ["hit_fist3"] } })
      : (audio.play("ef_lightbolt", 0.3, 3),
        { fx: effectAt("str_lightning", t, e, 0.55, 0), hit: HIT_SOUNDS.WINDHIT });
}
hooks.hit.push((game, e, a, o) => {
  if (
    !o.src ||
    !fc(o.src) ||
    o.part ||
    (game.buffValue("hindsight") <= 0 && !extStat(game, "hindAlways")) ||
    nextRandom() >= w5 + extStat(game, "hindChance")
  )
    return;
  const weapon = game.weapons.find((weapon2) => weapon2.id === "hindsight"),
    n = b$ * (1 + extStat(game, "hindDmg")) * (weapon ? 1 + weapon.mod(game).dmg : game.stats.powerMagic),
    r = extStat(game, "hindTwice") ? 2 : 1;
  for (let i = 0; i < r; i++)
    game.schedule(0.15 + i * 0.15, () => {
      if (e.dead) return;
      const l = y$(e.x, e.y);
      if (l.fx) {
        game.addFx(l.fx);
      }
      game.damageEnemy(e, n, { src: "hindsight", part: "Bolt", power: game.stats.powerMagic, ...l.hit });
    });
});
defineSkill(
  "abracadabra",
  "Abracadabra",
  "sa_abracadabra",
  { cd: 14, type: "aoe", tags: ["aura", "area", "magic", "neutral"] },
  () =>
    "Un conjuro al azar: lluvia de meteoros, estallido de hielo, rayos sobre la horda, curación, gravedad que junta y aturde a los enemigos o un golpe de suerte (+30% de daño 6 s).",
  (t) =>
    new TriggeredSkill(
      t,
      constant(14),
      (game, a, o) => {
        const player = game.player,
          n = game.enemiesInRadius(player.x, player.y, 420).filter((m) => !m.dead);
        if (!n.length) return false;
        player.cast();
        audio.play("ef_beginspell", 0.5);
        const r = (m) => scaledDmg(game, o, m),
          i = Wo(game, o),
          l = extStat(game, "abraLuck"),
          d = [0, 1, 2, 3, 4, 5, ...Array.from({ length: Math.round(l * 4) }, (m, h) => (h % 2 ? 3 : 5))],
          c = d[Math.floor(nextRandom() * d.length)],
          u = n[Math.floor(nextRandom() * n.length)];
        if (c === 0)
          for (let m = 0; m < 4; m++)
            game.schedule(0.2 + m * 0.25, () => {
              const h = u.x + (nextRandom() - 0.5) * 160,
                p = u.y + (nextRandom() - 0.5) * 110,
                f = Nf(["str_meteor1", "str_meteor2", "str_meteor3"], h, p, 0.9, 0);
              if (f) {
                game.addFx(f);
              }
              for (const v of game.enemiesInRadius(h, p, 65))
                game.damageEnemy(v, r(36), { ...i, part: "Meteoros", knock: 90, fromX: h, fromY: p });
            });
        else if (c === 1) {
          hm(game, player.x, player.y);
          groundRing(game, player, 180, 12576511);
          for (const m of game.enemiesInRadius(player.x, player.y, 180))
            game.damageEnemy(m, r(22), { ...i, part: "Hielo", freeze: 2.5, freezeChance: 1 });
        } else if (c === 2)
          for (const m of game.randomVisibleEnemies(6, true)) {
            game.addFx(effectAt("str_lightning", m.x, m.y, 0.7, 0));
            game.damageEnemy(m, r(48), { ...i, part: "Rayos", ...HIT_SOUNDS.WINDHIT });
          }
        else if (c === 3) {
          game.healPlayer(game.stats.maxHp * 0.25);
          groundRing(game, player, 90, 10354589);
        } else if (c === 4) {
          groundRing(game, u, 160, 12166120);
          for (const m of game.enemiesInRadius(u.x, u.y, 220)) {
            if (!m.def.boss) {
              game.applyStatus(m, { knock: -140, fromX: u.x, fromY: u.y, stun: 1, stunChance: 1 });
            }
          }
        } else {
          game.addBuff("damage", 0.3, 6, o.id);
          groundRing(game, player, 90, 16765802);
        }
        return true;
      },
      ["dmg", "cd"],
    ),
);
trees_2(Kh, [
  buildClassTree(
    Kh,
    {
      name: "Campos",
      icon: "so_warmer",
      desc: "Volcano y Deluge: campos en el suelo que te refuerzan mientras estás dentro.",
      skills: ["volcano", "deluge"],
      paths: [
        {
          name: "Volcán",
          desc: "Volcano más grande, que dura más y te da más daño, hasta no apagarse.",
          steps: [
            ic_3(sa_2("Campo amplio", "volcano", 0.08, 3), "pf_fogwall"),
            sm_2(
              "Erupción larga",
              "em_spell_enchanting",
              "volcano",
              { duration: 0.15 },
              (t) => `Volcano dura un ${15 * t}% más.`,
              3,
            ),
            scaledStatTalent(
              "Corazón del volcán",
              "em_venom_swamp",
              "volcanoBuff",
              0.03,
              (t) => `Dentro de Volcano haces un ${pctComma(t)} más de daño`,
              2,
            ),
          ],
          final: procTalents.long("volcano.a", "volcano", "Volcán eterno", "so_arrullo"),
        },
        {
          name: "Lava",
          desc: "Volcano pega más, te enciende al lanzarlo y sale más a menudo, hasta abrir dos a la vez.",
          steps: [
            ic_3(sd_2("Lava", "volcano", 0.08, 3), "ag_floral_flare_road"),
            talentEffects.castBuff("Calor de la lava", "volcano", "so_cloud_kill", "damage", 0.03, 6, 3),
            ic_3(sc_2("Erupción rápida", "volcano", 0.06, 2), "so_el_action"),
          ],
          final: ic_3(capMod("Fusión de campos", "volcano", { count: 1, dmg: 0.2 }), "so_el_control"),
        },
        {
          name: "Diluvio",
          desc: "Deluge cura más, cubre más y sale más a menudo, hasta no secarse.",
          steps: [
            scaledStatTalent(
              "Aguas sanadoras",
              "so_el_cure",
              "delugeHeal",
              0.004,
              (t) => `Deluge te cura un ${pctComma(t / 2)} más de tu vida por segundo`,
              3,
            ),
            ic_3(sa_2("Marea", "deluge", 0.1, 3), "em_summon_elemental_serpens"),
            ic_3(sc_2("Lluvia constante", "deluge", 0.06, 2), "so_el_analysis"),
          ],
          final: procTalents.long("deluge.a", "deluge", "Diluvio eterno", "so_el_sympathy"),
        },
        {
          name: "Lodazal",
          desc: "Deluge frena, debilita y te acelera, hasta atrapar a todos en el barro.",
          steps: [
            ic_3(
              sh_2(
                "Lodazal",
                "deluge",
                (t) => ({ slow: 0.4 * t }),
                (t) => `Deluge ralentiza ${dec(0.4 * Math.max(1, t))} s más.`,
                3,
              ),
              "pf_spiderweb",
            ),
            talentEffects.weaken("Agua pesada", "deluge", "so_electricwalk", 3),
            talentEffects.castBuff("Corriente", "deluge", "so_psychic_wave", "speed", 0.04, 6, 2),
          ],
          final: procTalents.control("deluge.b", "deluge", "Arenas movedizas", "so_striking", "stun", 1),
        },
      ],
      passives: [
        wpn_2(st_2("Advanced Book", "sa_advancedbook", damageBonus(0.03), 5), ["책"]),
        st_2("Tierra firme", "sa_elementground", armorBonus(0.4), 5),
        st_2("Sabiduría", "sa_castcancel", an(0.03), 5),
        st_2("Estudioso", "sj_document", hasteBonus(0.02), 5),
        st_2("Dragonology", "sa_dragonology", bossUndeadBonus(0.03), 5),
        st_2("Elementalista", "sa_elementwind", areaBonus(0.02), 5),
        st_2("Bibliotecario", "so_summon_aqua", maxHpBonus(6), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Kh,
    {
      name: "Tierra",
      icon: "sa_seismicweapon",
      desc: "Earth Spike y Heaven's Drive: la tierra se levanta contra la horda.",
      skills: ["earth_spike", "heavens_drive"],
      paths: [
        {
          name: "Campo de púas",
          desc: "Earth Spike alcanza a más, más a menudo y agrieta, hasta salir con tus golpes.",
          steps: [
            ic_3(sn_2("Campo de púas", "earth_spike", 1, 2, "objetivo"), "em_terra_drive"),
            ic_3(sc_2("Púas rápidas", "earth_spike", 0.08, 3), "ag_violent_quake"),
            talentEffects.mark("Grietas", "earth_spike", "wl_earthstrain", 3),
          ],
          final: procTalents.auto("earth_spike.a", "earth_spike", "Púas reflejas", "so_summon_ventus"),
        },
        {
          name: "Púa gigante",
          desc: "Earth Spike pega más, aturde y con críticos, hasta ser un pico enorme.",
          steps: [
            ic_3(sd_2("Púas afiladas", "earth_spike", 0.08, 3), "so_earthgrave"),
            talentEffects.stun("Sacudida", "earth_spike", "ag_rock_down", 0.06, 3),
            talentEffects.crit("Roca afilada", "earth_spike", "so_vacuum_extreme", 2),
          ],
          final: procTalents.heavy("earth_spike.b", "earth_spike", "Pico de la montaña", "wl_drainlife"),
        },
        {
          name: "Falla",
          desc: "Heaven's Drive cubre más, frena y se repite, hasta dejar el suelo roto.",
          steps: [
            ic_3(sa_2("Falla", "heavens_drive", 0.1, 3), "so_summon_tera"),
            ic_3(
              sh_2(
                "Gravedad",
                "heavens_drive",
                (t) => ({ slow: 0.5 * t }),
                (t) => `Heaven's Drive ralentiza ${dec(0.5 * Math.max(1, t))} s.`,
                3,
              ),
              "hn_ground_gravitation",
            ),
            ic_3(sn_2("Réplicas", "heavens_drive", 1, 2), "wl_summonstone"),
          ],
          final: procTalents.field("heavens_drive.a", "heavens_drive", "Suelo roto", "wl_eathstrain"),
        },
        {
          name: "Terremoto",
          desc: "Heaven's Drive pega más, más a menudo y derrumba, hasta un terremoto.",
          steps: [
            ic_3(sd_2("Tierra furiosa", "heavens_drive", 0.08, 3), "hn_hells_drive"),
            ic_3(sc_2("Temblor rápido", "heavens_drive", 0.06, 3), "wl_marshofabyss"),
            talentEffects.weaken("Derrumbe", "heavens_drive", "wl_radius", 2),
          ],
          final: ic_3(capMod("Terremoto", "heavens_drive", { dmg: 0.3, area: 0.2 }), "kr_earth_drill"),
        },
      ],
      passives: [
        st_2("Tierra madre", "so_earth_insignia", maxHpBonus(6), 5),
        st_2("Piel de piedra", "kr_earth_stamp", damageReductionBonus(0.01), 5),
        st_2("Fuerza tectónica", "ag_strantum_tremor", critDamageBonus(0.08), 5),
        st_2("Roca viva", "em_summon_elemental_terremotus", regenBonus(0.12), 5),
        st_2("Geología", "wl_recognizespell", critBonus(0.01), 5),
        st_2("Paciencia de piedra", "wl_siennaexecrate", ps(0.03), 5),
        st_2("Corteza", "wl_summon_atk_fire", armorBonus(0.4), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Kh,
    {
      name: "Erudito",
      icon: "sa_autospell",
      desc: "Hindsight y Abracadabra: conjuros que salen solos y magia caprichosa.",
      skills: ["hindsight", "abracadabra"],
      paths: [
        {
          name: "Autoconjuro",
          desc: "Hindsight lanza bolts más a menudo y durante más tiempo, hasta estar siempre activo.",
          steps: [
            scaledStatTalent(
              "Memoria de conjuros",
              "wl_recognizedspell",
              "hindChance",
              0.03,
              (t) => `Hindsight lanza bolts con un ${pctComma(t)} más de probabilidad`,
              3,
            ),
            sm_2(
              "Lectura atenta",
              "wl_reading_sb",
              "hindsight",
              { duration: 0.15 },
              (t) => `Hindsight dura un ${15 * t}% más.`,
              3,
            ),
            scaledStatTalent(
              "Doble conjuro",
              "pf_soulchange",
              "hindTwice",
              1,
              () => "Cada vez que Hindsight se activa lanza dos bolts",
              1,
            ),
          ],
          final: scaledStatTalent(
            "Gran grimorio",
            "em_magic_book_m",
            "hindAlways",
            1,
            () =>
              "Hindsight está siempre activo: tus ataques básicos lanzan bolts sin tener que usar la skill",
            1,
          ),
        },
        {
          name: "Bolts potenciados",
          desc: "Los bolts de Hindsight pegan más y lo lanzas más a menudo, hasta no dejar de lanzarlo.",
          steps: [
            scaledStatTalent(
              "Bolts potenciados",
              "wl_summon_atk_ground",
              "hindDmg",
              0.1,
              (t) => `Los bolts de Hindsight hacen un ${pctComma(t)} más de daño`,
              3,
            ),
            ic_3(sc_2("Releer", "hindsight", 0.06, 3), "wl_summon_atk_water"),
            talentEffects.castBuff(
              "Mente brillante",
              "hindsight",
              "wl_summon_atk_wind",
              "damage",
              0.03,
              6,
              2,
            ),
          ],
          final: procTalents.quick("hindsight.b", "hindsight", "Conjuro incesante", "wl_telekinesis_intense"),
        },
        {
          name: "Truco aprendido",
          desc: "Abracadabra sale más a menudo, con más suerte y críticos, hasta salir dos veces.",
          steps: [
            ic_3(sc_2("Truco aprendido", "abracadabra", 0.08, 3), "wm_randomizespell"),
            scaledStatTalent(
              "Buena suerte",
              "sj_bookofdimension",
              "abraLuck",
              0.5,
              () => "Abracadabra cura y da suerte más a menudo",
              2,
            ),
            talentEffects.castBuff("Golpe de suerte", "abracadabra", "wl_tetravortex", "crit", 0.02, 6, 3),
          ],
          final: procTalents.echo("abracadabra.a", "abracadabra", "Doble truco", "wl_tetravortex_fire"),
        },
        {
          name: "Magia caprichosa",
          desc: "Abracadabra pega más y te acelera, hasta salir sola con tus golpes.",
          steps: [
            ic_3(sd_2("Magia caprichosa", "abracadabra", 0.1, 3), "sj_bookofcreatingstar"),
            talentEffects.castBuff(
              "Truco veloz",
              "abracadabra",
              "wl_tetravortex_ground",
              "speed",
              0.04,
              6,
              3,
            ),
            talentEffects.castBuff(
              "Arcano desatado",
              "abracadabra",
              "wl_tetravortex_water",
              "damage",
              0.03,
              6,
              2,
            ),
          ],
          final: procTalents.auto("abracadabra.b", "abracadabra", "Magia refleja", "wl_tetravortex_wind"),
        },
      ],
      passives: [
        st_2("Paso del erudito", "sa_createcon", moveSpeedBonus(0.02), 5),
        st_2("Spell Breaker", "sa_spellbreaker", critBonus(0.01), 5),
        st_2("Soul Burn", "pf_soulburn", critDamageBonus(0.08), 5),
        st_2("Mente abierta", "pf_hpconversion", hasteBonus(0.02), 5),
        st_2("Concentración arcana", "em_elemental_spirit_m", doubleCastBonus(0.02), 5),
        st_2("Erudición", "ske_war_book_mastery", ps(0.03), 5),
        st_2("Sabio", "su_basic_skill", maxHpBonus(6), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
const { at, onPath, trees, sd, sc, sn, sa, sp, sh, st, sm, ic, wpn } = talentKit;
const Vi = "hunter";
const M5 = (t, e) => t.weapons.find((weapon) => weapon.id === e);

export { M5, Vi, at, ic, onPath, sa, sc, sd, sh, sm, sn, sp, st, trees, wpn };
