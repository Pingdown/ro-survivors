import { audio } from "../motor/recursos.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  Cs,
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
  ps_2 as ps,
  rc_2 as rc,
  regenBonus,
  yi_2 as yi,
} from "../dados/itens.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill } from "../habilidades/base.js";
import { ProjectileSkill } from "../habilidades/tipo-projetil.js";
import { M1_2 as M1 } from "../habilidades/tipo-orbes.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { Hf_2 as Hf } from "../habilidades/tipo-zeny.js";
import { Es_2 as Es, anchorTo, effectAt, hitSpark } from "../dados/atributos.js";
import { HIT_SOUNDS, defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { BASIC } from "./arvores.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Jo_2 as Jo, pctComma } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, sp, ssp, st, sm, capMod, ic, wpn } = talentKit;
const Qh = "monk";
defineSkill(
  "call_spirits",
  "Call Spirits",
  "mo_callspirits",
  { cd: 14, type: "orbit", tags: ["orbit", "melee", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Invocas esferas espirituales que giran a tu alrededor 8 s y golpean a los enemigos que tocan."
      : "+1 esfera y +15% daño.",
  (t) =>
    new M1(t, {
      uptime: 8,
      count: (e) => 2 + Math.ceil(e / 2),
      radius: 72,
      speed: 3.4,
      dmg: scaleByLevel(12, 0.15),
      hitCd: 0.5,
      view: () => Hf(11065599, 16777215, 8),
      hit: () => ({ knock: 40, ...HIT_SOUNDS.FIST }),
      sound: "ef_ruwach",
    }),
  6,
);
defineSkill(
  "finger_offensive",
  "Finger Offensive",
  "mo_fingeroffensive",
  { cd: 6, type: "projectile", tags: ["melee", "projectile", "single", "physical", "neutral"] },
  (t) =>
    t === 1 ? "Disparas tres esferas espirituales seguidas contra el enemigo más cercano." : "+20% daño.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(6),
      dmg: scaleByLevel(22, 0.2),
      count: constant(3),
      speed: 640,
      aim: "spread",
      spread: 0.04,
      stagger: 0.08,
      radius: 12,
      life: 1,
      view: () => Hf(11065599, 16777215, 7),
      orient: null,
      hit: () => ({ knock: 60, hitFx: (e, a) => hitSpark(e, a) }),
      sound: "ef_ruwach",
    }),
);
defineSkill(
  "chain_combo",
  "Chain Combo",
  "mo_chaincombo",
  { cd: 5, type: "single", tags: ["melee", "single", "burst", "physical", "neutral"] },
  (t) => (t === 1 ? "Cuatro golpes seguidísimos al enemigo más cercano." : "+20% daño."),
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(5),
      dmg: scaleByLevel(12, 0.2),
      count: constant(1),
      target: "nearest",
      range: 110,
      melee: true,
      burst: () => 4,
      burstGap: 0.07,
      hit: () => ({ knock: 15, ...HIT_SOUNDS.FIST }),
      fx: () => null,
    }),
);
defineSkill(
  "combo_finish",
  "Combo Finish",
  "mo_combofinish",
  { cd: 9, type: "aoe", tags: ["melee", "area", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Golpe final devastador al enemigo más cercano: revienta y daña a todos los de alrededor."
      : "+20% daño y +8% área.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(9),
      dmg: scaleByLevel(46, 0.2),
      count: constant(1),
      target: "nearest",
      range: 120,
      melee: true,
      splash: scaleByLevel(85, 0.08),
      splashPct: 1,
      hit: () => ({ knock: 180, ...HIT_SOUNDS.LENS }),
      fx: (e, a, o) => (e.shake(0.15, 4), Es(a, o, 20)),
      sound: "ef_bash",
    }),
);
defineSkill(
  "fury",
  "Fury",
  "mo_explosionspirits",
  { cd: 24, type: "buff", tags: ["buff"] },
  () => "Liberas tu espíritu: durante 12 s, +10% de crítico y +10 de Celeridad.",
  (t) =>
    new TriggeredSkill(t, constant(24), (game, a, o) => {
      if (!game.nearestEnemy(400)) return false;
      const player = game.player,
        n = 12 * o.dur(game);
      audio.play("ef_rageburst", 0.5);
      player.cast();
      game.addFx(anchorTo(Es(player.x, player.y), player));
      game.addBuff("crit", 0.1 + extStat(game, "furyCrit"), n, o.id);
      game.addBuff("haste", 10 + extStat(game, "furyHaste"), n, o.id);
      return true;
    }),
);
defineSkill(
  "asura_strike",
  "Asura Strike",
  "mo_extremityfist",
  { cd: 22, type: "single", tags: ["melee", "single", "physical", "neutral"], cast: ["single", "neutral"] },
  (t) =>
    t === 1
      ? "Concentras todo tu ki en un solo puñetazo brutal contra el enemigo más fuerte a tu alcance."
      : "+20% daño.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(22),
      dmg: scaleByLevel(170, 0.2),
      count: constant(1),
      target: "strongest",
      range: 170,
      melee: true,
      sound: "ef_bash",
      hit: () => ({ knock: 320, ...HIT_SOUNDS.LENS }),
      fx: (e, a, o) => (
        e.shake(0.3, 8),
        audio.play("ef_rageburst", 0.6),
        effectAt("str_maemor", a, o, 1.2, 0)
      ),
    }),
);
hooks.cast.push((t, e) => {
  const a = extStat(t, "comboLink");
  if (!a || e.id !== "chain_combo") return;
  const weapon = t.weapons.find((weapon2) => weapon2.id === "combo_finish");
  if (weapon && weapon.timer > 0) {
    weapon.timer *= 1 - a;
  }
});
trees(Qh, [
  buildClassTree(
    Qh,
    {
      name: "Esferas",
      icon: "mo_callspirits",
      desc: "Call Spirits y Finger Offensive: tu ki, en esferas que giran y que disparas.",
      skills: ["call_spirits", "finger_offensive"],
      paths: [
        {
          name: "Órbita",
          desc: "Más esferas, que giran más rápido y más tiempo, hasta no apagarse nunca.",
          steps: [
            ic(sn("Más esferas", "call_spirits", 1, 2, "esfera"), "ch_soulcollect"),
            sm(
              "Órbita veloz",
              "sr_lightningwalk",
              "call_spirits",
              { speed: 0.12, area: 0.08 },
              (t) => `Call Spirits gira un ${12 * t}% más rápido y un ${8 * t}% más lejos.`,
              3,
            ),
            sm(
              "Ki sostenido",
              "mo_absorbspirits",
              "call_spirits",
              { duration: 0.15 },
              (t) => `Call Spirits dura un ${15 * t}% más.`,
              3,
            ),
          ],
          final: ic(capMod("Esferas eternas", "call_spirits", { count: 2, dmg: 0.2 }), "ch_tigerfist"),
        },
        {
          name: "Esferas densas",
          desc: "Esferas que pegan más, aturden y pesan, hasta curarte con cada golpe.",
          steps: [
            ic(sd("Esferas densas", "call_spirits", 0.08, 3), "mo_spiritsrecovery"),
            talentEffects.stun("Esfera aturdidora", "call_spirits", "at_gravity_hole", 0.05, 3),
            talentEffects.weaken("Esfera pesada", "call_spirits", "at_nature_aid", 2),
          ],
          final: procTalents.leech("call_spirits.b", "call_spirits", "Ki vital", "at_nature_harmony"),
        },
        {
          name: "Ráfaga",
          desc: "Más esferas, que atraviesan y salen más a menudo, hasta dispararlas con tus golpes.",
          steps: [
            ic(sn("Ráfaga de esferas", "finger_offensive", 1, 2, "esfera"), "sr_rampageblaster"),
            ic(sp("Esferas perforantes", "finger_offensive", 3), "sr_tigercannon"),
            ic(sc("Dedo rápido", "finger_offensive", 0.06, 3), "at_pinion_shot"),
          ],
          final: procTalents.auto("finger_offensive.a", "finger_offensive", "Dedo reflejo", "at_primal_claw"),
        },
        {
          name: "Dedo del ki",
          desc: "Finger Offensive pega más, con críticos y marcando, hasta un dedo de la muerte.",
          steps: [
            ic(sd("Dedo del ki", "finger_offensive", 0.08, 3), "sr_knucklearrow"),
            talentEffects.crit("Punto vital", "finger_offensive", "at_pulse_of_madness", 3),
            talentEffects.mark("Marca del ki", "finger_offensive", "at_quill_spear", 2),
          ],
          final: procTalents.heavy(
            "finger_offensive.b",
            "finger_offensive",
            "Dedo de la muerte",
            "at_roaring_charge",
          ),
        },
      ],
      passives: [
        wpn(st("Puño de hierro", "sr_rideinlightning", damageBonus(0.03), 5), ["너클"]),
        st("Mente serena", "sr_gentletouch_revitalize", regenBonus(0.15), 5),
        st("Ki", "sr_gentletouch_energygain", critBonus(0.01), 5),
        st("Dodge", "mo_dodge", fleeBonus(0.01), 5),
        st("Concentración del ki", "sr_assimilatepower", critDamageBonus(0.08), 5),
        st("Absorción", "sr_gentletouch_cure", maxHpBonus(6), 5),
        st("Paso ligero", "at_roaring_piercer", moveSpeedBonus(0.015), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Qh,
    {
      name: "Combo",
      icon: "ch_chaincrush",
      desc: "Chain Combo y Combo Finish: golpes encadenados que acaban en un remate.",
      skills: ["chain_combo", "combo_finish"],
      paths: [
        {
          name: "Combo doble",
          desc: "Chain Combo alcanza a más, aturde y sale más a menudo, hasta saltar de enemigo en enemigo.",
          steps: [
            ic(sn("Combo doble", "chain_combo", 1, 2, "objetivo"), "sr_windmill"),
            talentEffects.stun("Codazo", "chain_combo", "sr_crescentelbow", 0.05, 3),
            ic(sc("Combo rápido", "chain_combo", 0.06, 3), "at_savage_lunge"),
          ],
          final: procTalents.chain("chain_combo.a", "chain_combo", "Cadena de golpes", "at_six_sense"),
        },
        {
          name: "Golpes encadenados",
          desc: "Chain Combo pega más, acerca el remate y hace sangrar, hasta salir dos veces.",
          steps: [
            ic(sd("Golpes encadenados", "chain_combo", 0.08, 3), "sr_flashcombo"),
            scaledStatTalent(
              "Enlace",
              "sr_skynetblow",
              "comboLink",
              0.25,
              (t) =>
                `Lanzar Chain Combo quita un ${pctComma(t)} del enfriamiento que le quede a Combo Finish`,
              3,
            ),
            talentEffects.bleed("Golpe interno", "chain_combo", "at_sixth_sense", 2),
          ],
          final: procTalents.echo("chain_combo.b", "chain_combo", "Combo infinito", "at_solid_stomp"),
        },
        {
          name: "Onda de choque",
          desc: "Combo Finish cubre más, rompe y frena, hasta abrir las puertas del infierno.",
          steps: [
            ic(sa("Onda de choque", "combo_finish", 0.1, 3), "sr_fallenempire"),
            talentEffects.mark("Rompehuesos", "combo_finish", "sr_cursedcircle", 3),
            talentEffects.slow("Onda pesada", "combo_finish", "at_tempest_flap", 2),
          ],
          final: ic(capMod("Gate of Hell", "combo_finish", { dmg: 0.4, area: 0.15 }), "sr_gateofhell"),
        },
        {
          name: "Remate",
          desc: "Combo Finish pega más, más a menudo y con críticos, y remata a los heridos.",
          steps: [
            ic(sd("Remate", "combo_finish", 0.08, 3), "sr_earthshaker"),
            ic(sc("Remate rápido", "combo_finish", 0.06, 3), "at_terra_harvest"),
            talentEffects.crit("Golpe certero del monje", "combo_finish", "at_terra_wave", 2),
          ],
          final: procTalents.execute("combo_finish.b", "combo_finish", "Último golpe", "kr_feather_sprinkle"),
        },
      ],
      passives: [
        st("Golpe triple", "sr_dragoncombo", doubleCastBonus(0.02), 5),
        st("Steel Body", "mo_steelbody", damageReductionBonus(0.01), 5),
        st("Body Relocation", "mo_bodyrelocation", moveSpeedBonus(0.015), 5),
        st("Blade Stop", "mo_bladestop", armorBonus(0.4), 5),
        ic(sd("Puño implacable", BASIC, 0.05, 5), "sr_raisingdragon"),
        st("Ki Translation", "mo_kitranslation", hasteBonus(0.02), 5),
        st("Guardia del monje", "kr_ground_bloom", Cs(0.02), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Qh,
    {
      name: "Asura",
      icon: "mo_extremityfist",
      desc: "Fury y Asura Strike: todo tu ki en un solo golpe.",
      skills: ["fury", "asura_strike"],
      paths: [
        {
          name: "Furia larga",
          desc: "Fury dura más, se recarga antes y da más Celeridad, hasta no apagarse.",
          steps: [
            sm(
              "Furia larga",
              "sr_gentletouch_change",
              "fury",
              { duration: 0.15 },
              (t) => `Fury dura un ${15 * t}% más.`,
              3,
            ),
            ic(sc("Despertar", "fury", 0.08, 3), "sp_soulcollect"),
            scaledStatTalent(
              "Ki veloz",
              "sr_gentletouch_quiet",
              "furyHaste",
              5,
              (t) => `Fury da ${Jo(t)} más de Celeridad`,
              2,
            ),
          ],
          final: procTalents.long("fury.a", "fury", "Furia eterna", "kr_ice_pillar"),
        },
        {
          name: "Espíritu desatado",
          desc: "Fury da más crítico, daño y velocidad al lanzarla, y la lanzas sin parar.",
          steps: [
            scaledStatTalent(
              "Espíritu desatado",
              "sr_powervelocity",
              "furyCrit",
              0.02,
              (t) => `Fury da un ${pctComma(t)} más de crítico`,
              3,
            ),
            talentEffects.castBuff("Rabia", "fury", "kr_ice_splash", "damage", 0.03, 8, 3),
            talentEffects.castBuff("Pies del asura", "fury", "kr_iron_howling", "speed", 0.04, 8, 2),
          ],
          final: procTalents.quick("fury.b", "fury", "Furia constante", "kr_nasty_slash"),
        },
        {
          name: "Onda del asura",
          desc: "Asura Strike salpica, aturde y se recupera antes, y deja un cráter.",
          steps: [
            ic(ssp("Onda del asura", "asura_strike", 0.5, 2, 2), "sp_soulrevolve"),
            talentEffects.stun("Golpe aturdidor del asura", "asura_strike", "kr_nature_protection", 0.08, 3),
            ic(sc("Ki recuperado", "asura_strike", 0.06, 3), "sp_souldivision"),
          ],
          final: procTalents.field("asura_strike.a", "asura_strike", "Cráter del asura", "kr_nature_vigour"),
        },
        {
          name: "Asura definitivo",
          desc: "Asura Strike pega más, con críticos y marcando, hasta el golpe definitivo.",
          steps: [
            ic(sd("Golpe del asura", "asura_strike", 0.1, 3), "sp_soulexplosion"),
            talentEffects.crit("Punto de presión", "asura_strike", "kr_raptorial_instinct", 3),
            talentEffects.mark("Ki destructor", "asura_strike", "kr_sharpen_gust", 2),
          ],
          final: ic(capMod("Asura definitivo", "asura_strike", { dmg: 0.5 }), "sp_soulunity"),
        },
      ],
      passives: [
        st("Furia contenida", "sr_howlingoflion", yi(0.05), 5),
        st("Cuerpo de hierro", "sp_soulenergy", Cs(0.02), 5),
        st("Golpe oculto", "sp_soulshadow", bossUndeadBonus(0.03), 5),
        st("Respiración", "sp_spa", rc(0.3), 5),
        st("Instinto asesino", "sp_soulreaper", ps(0.03), 5),
        st("Umbral", "sp_soulcurse", critDamageBonus(0.08), 5),
        st("Calma", "kr_sharpen_hail", fleeBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
