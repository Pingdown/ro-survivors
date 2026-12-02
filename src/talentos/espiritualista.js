import { audio } from "../motor/recursos.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  Cs,
  an,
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
  projSpeedBonus,
  rc_2 as rc,
  regenBonus,
} from "../dados/itens.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ProjectileSkill } from "../habilidades/tipo-projetil.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { Es_2 as Es, anchorTo, burstParticles, effectAt, fxTexture } from "../dados/atributos.js";
import { HIT_SOUNDS, defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { pctComma } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, sh, st, sm, capMod, capStat, ic } = talentKit;
const cp = "soul_linker";
const Jf = (t, e, a = 13150463) => burstParticles(t, e, fxTexture("tex_pok3"), 8, a, 700, 64, 0.4);
defineSkill(
  "esma",
  "Esma",
  "sl_sma",
  {
    cd: 5,
    type: "multi",
    tags: ["ranged_strike", "multi", "burst", "magic", "ghost"],
    cast: ["single", "ghost"],
  },
  (t) =>
    t === 1
      ? "Rayos de espíritu sobre el enemigo más cercano. Cada nivel añade un rayo más."
      : t % 2 === 1
        ? "+1 rayo."
        : "+25% daño.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(5),
      dmg: (e) => 18 * (1 + 0.25 * Math.floor(e / 2)),
      count: constant(1),
      target: "nearest",
      range: 420,
      delay: 0.25,
      burst: (e) => e,
      burstGap: 0.12,
      sound: "ef_soulstrike",
      hit: () => HIT_SOUNDS.LENS,
      fx: (e, a, o) => Jf(a, o),
    }),
);
defineSkill(
  "estin",
  "Estin",
  "sl_stin",
  { cd: 6, type: "aoe", tags: ["ranged_strike", "area", "magic", "wind"], cast: ["single", "wind"] },
  (t) =>
    t === 1
      ? "Ráfaga de viento espiritual sobre el enemigo más cercano: daña y aparta a los que tiene alrededor."
      : "+20% daño y +8% área.",
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(6),
      dmg: scaleByLevel(26, 0.2),
      count: constant(1),
      target: "nearest",
      range: 380,
      splash: scaleByLevel(75, 0.08),
      splashPct: 1,
      sound: "ef_thunderstorm",
      hit: () => ({ knock: 260, ...HIT_SOUNDS.WINDHIT }),
      fx: (e, a, o) => effectAt("str_windhit1", a, o, 0.9, 0),
    }),
);
defineSkill(
  "estun",
  "Estun",
  "sl_stun",
  {
    cd: 6,
    type: "single",
    tags: ["ranged_strike", "single", "magic", "neutral"],
    cast: ["single", "neutral"],
    effects: [{ key: "stun", label: "Aturdimiento", base: 1.4, step: 0.2, fmt: "s" }],
  },
  (t) => (t === 1 ? "Golpe de espíritu al enemigo más fuerte a la vista: lo aturde." : "+20% daño."),
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(6),
      dmg: scaleByLevel(28, 0.2),
      count: constant(1),
      target: "strongest",
      sound: "ef_soulstrike",
      hit: (e, a) => ({ stun: a.eff("stun"), stunChance: 1, ...HIT_SOUNDS.LENS }),
      fx: (e, a, o) => Jf(a, o, 16769184),
    }),
);
defineSkill(
  "kaizel",
  "Kaizel",
  "sl_kaizel",
  { cd: 60, type: "buff", tags: ["buff"] },
  () => "Durante 30 s, si un golpe fuese a matarte, te levantas con la mitad de la vida (una vez).",
  (t) =>
    new TriggeredSkill(t, constant(60), (game, a, o) => {
      if (!game.nearestEnemy(400)) return false;
      const player = game.player;
      audio.play("ef_angelus", 0.4);
      player.cast();
      game.addFx(anchorTo(effectAt("str_angelus", player.x, player.y, 0.8, 0), player));
      game.addBuff("kaizel", 1, 30 * o.dur(game), o.id);
      return true;
    }),
);
defineSkill(
  "kaahi",
  "Kaahi",
  "sl_kaahi",
  { cd: 24, type: "buff", tags: ["buff"] },
  () => "Durante 15 s, cada golpe que recibes te cura un 2% de tu vida máxima.",
  (t) =>
    new TriggeredSkill(t, constant(24), (game, a, o) => {
      if (!game.enemiesInRadius(game.player.x, game.player.y, 300).length) return false;
      const player = game.player;
      audio.play("heal", 0.4);
      player.cast();
      game.addFx(anchorTo(Es(player.x, player.y), player));
      game.addBuff("kaahi", 1, 15 * o.dur(game), o.id);
      game.ext.kaahiUntil = game.time + 15 * o.dur(game);
      return true;
    }),
);
defineSkill(
  "kaupe",
  "Kaupe",
  "sl_kaupe",
  { cd: 20, type: "buff", tags: ["buff"] },
  () => "Un espíritu te aparta de los 3 próximos golpes que recibas (no te hacen nada).",
  (t) =>
    new TriggeredSkill(t, constant(20), (game, a, o) => {
      if (!game.enemiesInRadius(game.player.x, game.player.y, 220).length) return false;
      const player = game.player;
      audio.play("ef_hiding", 0.4);
      player.cast();
      game.addFx(anchorTo(Jf(player.x, player.y, 11067647), player));
      game.addChargeBuff("kaupe", 3 + extStat(game, "kaupeCharges"), o.id);
      return true;
    }),
);
hooks.hurt.push((game, e, a) => {
  const player = game.player;
  if (game.buffValue("kaupe") > 0 && game.spendBuff("kaupe")) {
    game.addFx(Jf(player.x, player.y - 30, 11067647));
    const s = extStat(game, "kaupeCounter");
    if (s && a && !a.dead) {
      game.damageEnemy(a, s * game.stats.powerMagic, {
        src: "kaupe",
        part: "Contraataque",
        knock: 160,
        fromX: player.x,
        fromY: player.y,
        ...HIT_SOUNDS.LENS,
      });
    }
    return 0;
  }
  if (game.buffValue("kaahi") > 0) {
    game.healPlayer(game.stats.maxHp * (0.02 + extStat(game, "kaahiHeal")));
    const s = extStat(game, "kaahiThorn");
    if (s && a && !a.dead) {
      game.damageEnemy(a, s * game.stats.powerMagic, { src: "kaahi", part: "Espinas", numColor: 13150463 });
    }
  }
  return e >= game.hp && game.buffValue("kaizel") > 0
    ? (game.addBuff("kaizel", 0, 0),
      (game.hp = game.stats.maxHp * (0.5 + extStat(game, "kaizelHeal"))),
      groundRing(game, player, 140, 16773808, 600),
      game.addFx(effectAt("str_angelus", player.x, player.y, 1, 0)),
      audio.play("ef_angelus", 0.6),
      0)
    : e;
});
hooks.damageMult.push((t) =>
  extStat(t, "kaFull") && t.buffValue("kaahi") > 0 && t.buffValue("kaupe") > 0 ? 1.1 : 1,
);
trees(cp, [
  buildClassTree(
    cp,
    {
      name: "Conjuro",
      icon: "sl_sma",
      desc: "Esma y Estin: el espíritu como arma.",
      skills: ["esma", "estin"],
      paths: [
        {
          name: "Esma doble",
          desc: "Esma alcanza a más, fluye más rápido y marca, hasta salir con tus golpes.",
          steps: [
            ic(sn("Esma doble", "esma", 1, 2, "objetivo"), "sl_high"),
            ic(sc("Conjuro fluido", "esma", 0.08, 3), "soa_talisman_of_warrior"),
            ic(
              sh(
                "Alma marcada",
                "esma",
                (t) => ({ mark: 0.04 * t, markTime: 4 }),
                (t) =>
                  `Los enemigos que alcanza Esma reciben un +${4 * Math.max(1, t)}% de daño durante 4 s.`,
                3,
              ),
              "sp_soulfalcon",
            ),
          ],
          final: procTalents.auto("esma.a", "esma", "Esma refleja", "su_bite"),
        },
        {
          name: "Esma potenciada",
          desc: "Esma pega más, con críticos y aturdiendo, hasta la Esma definitiva.",
          steps: [
            ic(sd("Esma potenciada", "esma", 0.08, 3), "sl_ske"),
            talentEffects.crit("Alma afilada", "esma", "su_bunchofshrimp", 3),
            talentEffects.stun("Golpe espiritual", "esma", "su_chattering", 0.06, 2),
          ],
          final: ic(capMod("Esma definitiva", "esma", { dmg: 0.35, count: 1 }), "sp_cor_core"),
        },
        {
          name: "Espiral de viento",
          desc: "Estin cubre más, frena y sale más a menudo, y deja un remolino.",
          steps: [
            ic(sa("Espiral de viento", "estin", 0.1, 3), "sp_curseexplosion"),
            ic(
              sh(
                "Viento pesado",
                "estin",
                (t) => ({ slow: 0.6 * t }),
                (t) => `Estin ralentiza ${String(0.6 * Math.max(1, t)).replace(".", ",")} s.`,
                3,
              ),
              "sp_amethyst_fragment",
            ),
            ic(sc("Viento rápido", "estin", 0.06, 2), "su_cn_meteor"),
          ],
          final: procTalents.field("estin.a", "estin", "Remolino del alma", "su_cn_powdering"),
        },
        {
          name: "Viento cortante",
          desc: "Estin pega más, corta y hiela, y salta de enemigo en enemigo.",
          steps: [
            ic(sd("Viento cortante", "estin", 0.08, 3), "sp_swhoo"),
            talentEffects.bleed("Corte del viento", "estin", "su_freshshrimp", 3),
            talentEffects.weaken("Viento helador", "estin", "su_grooming", 2),
          ],
          final: procTalents.chain("estin.b", "estin", "Viento en cadena", "su_lunaticcarrotbeat"),
        },
      ],
      passives: [
        st("Alma enfocada", "sl_ska", an(0.03), 5),
        st("Mente clara", "sp_soulfairy", hasteBonus(0.02), 5),
        st("Resonancia", "sp_soulgolem", critDamageBonus(0.08), 5),
        st("Vínculo", "sp_kaute", damageBonus(0.02), 5),
        st("Canalizar", "sp_sha", critBonus(0.01), 5),
        st("Eco del alma", "soa_talisman_of_soul_stealing", doubleCastBonus(0.02), 5),
        st("Alma serena", "su_meowmeow", maxHpBonus(6), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    cp,
    {
      name: "Espíritus",
      icon: "sl_soullinker",
      desc: "Estun, Kaizel y el espíritu de cada job: un poco de todos.",
      skills: ["estun", "kaizel"],
      paths: [
        {
          name: "Estun prolongado",
          desc: "Estun aturde más, a más enemigos y más a menudo, hasta paralizar el alma.",
          steps: [
            ic(
              sh(
                "Estun prolongado",
                "estun",
                (t) => ({ stun: 0.3 * t }),
                (t) => `Estun aturde ${String(0.3 * Math.max(1, t)).replace(".", ",")} s más.`,
                3,
              ),
              "sl_supernovice",
            ),
            ic(sn("Spirit of the Star", "estun", 1, 2, "objetivo"), "sl_star"),
            ic(sc("Estun rápido", "estun", 0.06, 3), "su_nyanggrass"),
          ],
          final: procTalents.control("estun.a", "estun", "Parálisis del alma", "su_pickypeck", "stun", 2),
        },
        {
          name: "Spirit of the Priest",
          desc: "Estun pega más, deja vulnerable y con críticos, hasta un golpe de los espíritus.",
          steps: [
            ic(sd("Spirit of the Priest", "estun", 0.08, 3), "sl_priest"),
            talentEffects.mark("Alma vulnerable", "estun", "su_powerofflock", 3),
            talentEffects.crit("Golpe del alma", "estun", "su_powerofland", 2),
          ],
          final: procTalents.heavy("estun.b", "estun", "Golpe de los espíritus", "su_poweroflife"),
        },
        {
          name: "Spirit of the Sage",
          desc: "Kaizel te levanta con más vida, se recarga antes y te acelera, hasta estar siempre listo.",
          steps: [
            scaledStatTalent(
              "Spirit of the Sage",
              "sl_sage",
              "kaizelHeal",
              0.1,
              (t) => `Kaizel te levanta con un ${pctComma(t)} más de vida`,
              3,
            ),
            ic(sc("Spirit of the Alchemist", "kaizel", 0.06, 3), "sl_alchemist"),
            talentEffects.castBuff("Espíritu protector", "kaizel", "su_powerofsea", "speed", 0.04, 6, 2),
          ],
          final: procTalents.quick("kaizel.a", "kaizel", "Kaizel constante", "su_purring"),
        },
        {
          name: "Spirit of the Soul Linker",
          desc: "Lanzar Kaizel te da daño y crítico, hasta tener el espíritu del propio Soul Linker.",
          steps: [
            talentEffects.castBuff("Espíritu guerrero", "kaizel", "su_scaroftarou", "damage", 0.03, 8, 3),
            talentEffects.castBuff("Espíritu cazador", "kaizel", "su_shrimparty", "crit", 0.02, 8, 3),
            talentEffects.castBuff("Espíritu veloz", "kaizel", "su_soulattack", "speed", 0.03, 8, 2),
          ],
          final: capStat("Spirit of the Soul Linker", "sl_rogue", [
            damageBonus(0.05),
            maxHpBonus(20),
            hasteBonus(0.05),
          ]),
        },
      ],
      passives: [
        st("Spirit of the Knight", "sl_knight", armorBonus(0.4), 5),
        st("Spirit of the Wizard", "sl_wizard", areaBonus(0.02), 5),
        st("Spirit of the Hunter", "sl_hunter", projSpeedBonus(0.04), 5),
        st("Spirit of the Monk", "sl_monk", critBonus(0.01), 5),
        st("Spirit of the Crusader", "sl_crusader", maxHpBonus(8), 5),
        st("Spirit of the Assassin", "sl_assasin", critDamageBonus(0.08), 5),
        st("Spirit of the Blacksmith", "sl_blacksmith", damageBonus(0.02), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    cp,
    {
      name: "Ka",
      icon: "sl_kaahi",
      desc: "Kaahi y Kaupe: curarte con cada golpe y esquivar los que importan.",
      skills: ["kaahi", "kaupe"],
      paths: [
        {
          name: "Kaahi profundo",
          desc: "Kaahi cura más, dura más y se renueva antes, hasta no apagarse.",
          steps: [
            scaledStatTalent(
              "Kaahi profundo",
              "soa_charm",
              "kaahiHeal",
              0.005,
              (t) => `Kaahi te cura un ${pctComma(t)} más de tu vida con cada golpe`,
              3,
            ),
            sm(
              "Kaahi largo",
              "soa_charm_bundle",
              "kaahi",
              { duration: 0.15 },
              (t) => `Kaahi dura un ${15 * t}% más.`,
              3,
            ),
            ic(sc("Espíritu atento", "kaahi", 0.08, 2), "sp_soulrevolve"),
          ],
          final: procTalents.long("kaahi.a", "kaahi", "Kaahi eterno", "su_spiritofland"),
        },
        {
          name: "Espinas del alma",
          desc: "Con Kaahi el que te golpea sufre, y lanzarlo te da daño y velocidad; con Kaupe, más daño.",
          steps: [
            scaledStatTalent(
              "Espinas del alma",
              "sp_souldivision",
              "kaahiThorn",
              12,
              (t) => `Con Kaahi activo, el que te golpea recibe ${Math.round(t)} de daño (crece con el MATK)`,
              3,
            ),
            talentEffects.castBuff("Alma hiriente", "kaahi", "su_spiritoflife", "damage", 0.03, 8, 3),
            talentEffects.castBuff("Alma ligera", "kaahi", "su_spiritofsea", "speed", 0.04, 8, 2),
          ],
          final: scaledStatTalent(
            "Ka completo",
            "sp_soulenergy",
            "kaFull",
            1,
            () => "Con Kaahi activo y cargas de Kaupe haces +10% de daño",
            1,
          ),
        },
        {
          name: "Kaupe triple",
          desc: "Kaupe esquiva más golpes, se recarga antes y te acelera, hasta estar siempre listo.",
          steps: [
            scaledStatTalent(
              "Kaupe triple",
              "sp_soulreaper",
              "kaupeCharges",
              1,
              (t) => `Kaupe esquiva ${Math.round(t)} golpe${t > 1 ? "s" : ""} más`,
              3,
            ),
            ic(sc("Espíritu ágil", "kaupe", 0.08, 3), "sp_soulcurse"),
            talentEffects.castBuff("Esquiva veloz", "kaupe", "su_spritemable", "speed", 0.04, 6, 2),
          ],
          final: procTalents.quick("kaupe.a", "kaupe", "Kaupe constante", "su_sv_roottwist"),
        },
        {
          name: "Contraataque del alma",
          desc: "Al esquivar con Kaupe el atacante sufre, y lanzarlo te da crítico, daño y velocidad.",
          steps: [
            scaledStatTalent(
              "Contraataque del alma",
              "sp_soulunity",
              "kaupeCounter",
              20,
              (t) =>
                `Cuando Kaupe esquiva un golpe, el atacante recibe ${Math.round(t)} de daño (crece con el MATK)`,
              3,
            ),
            talentEffects.castBuff("Alma certera", "kaupe", "su_sv_stemspear", "crit", 0.02, 6, 3),
            talentEffects.castBuff("Alma vengativa", "kaupe", "su_svg_spirit", "damage", 0.03, 6, 2),
          ],
          final: procTalents.empower("kaupe.b", "kaupe", "Danza del alma", "su_tunabelly", "speed", 0.15, 6),
        },
      ],
      passives: [
        st("Kaina", "soa_talisman_of_protection", regenBonus(0.15), 5),
        st("Kaite", "soa_talisman_of_five_elements", damageReductionBonus(0.01), 5),
        st("Cuerpo Ka", "sp_soulcollect", Cs(0.02), 5),
        st("Paso espiritual", "sp_soulexplosion", fleeBonus(0.01), 5),
        st("Espíritu firme", "sp_soulshadow", rc(0.3), 5),
        st("Armadura Ka", "sp_spa", armorBonus(0.4), 5),
        st("Alma vigilante", "su_tunaparty", hasteBonus(0.02), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
