import { audio } from "../motor/recursos.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  Cs,
  an,
  armorBonus,
  bossUndeadBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  doubleCastBonus,
  fleeBonus,
  maxHpBonus,
  moveSpeedBonus,
  nn_2 as nn,
  regenBonus,
  wl,
} from "../dados/itens.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { Cn_2 as Cn } from "../habilidades/tipo-projetil.js";
import { PulseSkill } from "../habilidades/tipo-pulso.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { Es_2 as Es, anchorTo, burstParticles, effectAt, fxTexture, mm } from "../dados/atributos.js";
import { HIT_SOUNDS, defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { BASIC } from "./arvores.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Wo_2 as Wo, Wr, pctComma, scaledDmg } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, sh, st, sm, capMod, ic, wpn } = talentKit;
const Jh = "priest";
const WC = 0.015;
defineSkill(
  "sanctuary",
  "Sanctuary",
  "pr_sanctuary",
  { cd: 20, type: "zone", tags: ["ground", "area", "persistent", "magic", "holy"] },
  (t) =>
    t === 1
      ? `Consagras el suelo a tus pies durante 8 s: mientras estés dentro te curas un ${String(Math.round(WC * 1e3) / 10).replace(".", ",")}% de la vida por segundo, y los enemigos que lo pisan se queman (eficaz contra no-muertos y sombra).`
      : "+15% daño y +8% área.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(20),
      (e, a, o) => {
        const player = e.player;
        if (!e.enemiesInRadius(player.x, player.y, 300).length && e.hp >= e.stats.maxHp) return false;
        const n = o.mod(e),
          r = 130 * e.stats.areaMult * (1 + n.area);
        audio.play("heal", 0.5);
        player.cast();
        const i = scaledDmg(e, o, 8),
          l = Wo(e, o, {});
        Wr(
          e,
          player.x,
          player.y,
          r,
          8 * (1 + n.duration),
          0.5,
          [16773808, 16777215, 14221264],
          (d, c) => {
            for (const u of d) e.damageEnemy(u, i, l);
            if (c) {
              e.healPlayer(e.stats.maxHp * (WC + extStat(e, "sanctHeal")) * 0.5);
            }
          },
          0.25,
        );
        return true;
      },
      ["dmg", "cd", "area", "duration"],
    ),
);
defineSkill(
  "safety_wall",
  "Safety Wall",
  "pr_safetywall",
  { cd: 18, type: "buff", tags: ["buff"] },
  () => "Una barrera de luz te rodea y se come los 3 próximos golpes que recibas.",
  (t) =>
    new TriggeredSkill(t, constant(18), (game, a, o) => {
      if (!game.enemiesInRadius(game.player.x, game.player.y, 220).length) return false;
      const player = game.player;
      audio.play("ef_angelus", 0.5);
      player.cast();
      game.addFx(anchorTo(effectAt("str_angelus", player.x, player.y, 0.8, 0), player));
      game.addChargeBuff("safetywall", 3 + extStat(game, "wallHits"), o.id);
      return true;
    }),
);
defineSkill(
  "benedictio",
  "Benedictio",
  "pr_benedictio",
  { cd: 8, type: "aoe", tags: ["aura", "area", "magic", "holy"], cast: ["single", "holy"] },
  (t) =>
    t === 1
      ? "Bendices el suelo a tu alrededor: daña a los enemigos cercanos (eficaz contra no-muertos y sombra) y les hace recibir un 15% más de daño durante 5 s."
      : "+20% daño y +8% área.",
  (t) =>
    new PulseSkill(t, {
      halo: 16770442,
      cd: constant(8),
      dmg: scaleByLevel(28, 0.2),
      radius: scaleByLevel(140, 0.08),
      sound: "ef_signum",
      hit: () => ({ mark: 0.15, markTime: 5 }),
      fx: (e, a, o, s) => effectAt("str_cross", a, o, s / 140, 0),
    }),
);
defineSkill(
  "magnus_exorcismus",
  "Magnus Exorcismus",
  "pr_magnus",
  { cd: 16, type: "aoe", tags: ["ground", "area", "magic", "holy"], cast: ["area", "holy"] },
  (t) =>
    t === 1
      ? "Cruces sagradas caen seis veces sobre una zona: mucho daño a todo lo que hay dentro (eficaz contra no-muertos y sombra)."
      : "+1 cruz y +15% daño.",
  (t) =>
    new Cn(t, {
      cd: constant(16),
      dmg: scaleByLevel(20, 0.15),
      ticks: (e) => 6 + Math.floor(e / 2),
      interval: 0.42,
      area: constant(0),
      tickRadius: 120,
      scatter: false,
      sound: "magnus",
      hit: () => ({ ...HIT_SOUNDS.LENS_ONLY }),
      fxTick: (e, a, o, s) => effectAt("str_cross", a, o, s / 120, 0),
    }),
);
defineSkill(
  "impositio",
  "Impositio Manus",
  "pr_impositio",
  { cd: 24, type: "buff", tags: ["buff"] },
  () => "Durante 15 s haces un 10% más de daño.",
  (t) =>
    new TriggeredSkill(t, constant(24), (game, a, o) => {
      if (!game.nearestEnemy(450)) return false;
      const player = game.player,
        n = 15 * o.dur(game);
      audio.play("ef_blessing", 0.5);
      player.cast();
      game.addFx(anchorTo(Es(player.x, player.y), player));
      game.addBuff("damage", 0.1 + extStat(game, "impoPower"), n, o.id);
      game.ext.impoUntil = game.time + n;
      return true;
    }),
);
defineSkill(
  "magnificat",
  "Magnificat",
  "pr_magnificat",
  {
    cd: 28,
    type: "buff",
    tags: ["buff"],
    effects: [{ key: "haste", label: "Celeridad", base: 30, step: 4, max: 70, fmt: "n" }],
  },
  (t) => `Durante 12 s: +${26 + 4 * t} de Celeridad.`,
  (t) =>
    new TriggeredSkill(t, constant(28), (e, a, o) => {
      if (!e.nearestEnemy(450)) return false;
      const player = e.player,
        n = 12 * o.dur(e);
      audio.play("ef_angelus", 0.5);
      player.cast();
      mm(e, player.x, player.y, () => e.player);
      e.addBuff("haste", o.eff("haste") + extStat(e, "magniPower"), n, o.id);
      const r = extStat(e, "magniRegen");
      if (r) {
        e.addBuff("regen", e.stats.maxHp * r, n, o.id);
      }
      e.ext.magniUntil = e.time + n;
      return true;
    }),
);
hooks.hurt.push((game, e) => {
  if (game.buffValue("safetywall") <= 0 || !game.spendBuff("safetywall")) return e;
  const player = game.player;
  game.addFx(burstParticles(player.x, player.y - 30, fxTexture("tex_pok3"), 6, 16773808, 500, 32, 0.3));
  const o = extStat(game, "wallHeal");
  if (o) {
    game.healPlayer(game.stats.maxHp * o);
  }
  return 0;
});
hooks.damageMult.push((t) =>
  extStat(t, "liturgy") && (t.ext.impoUntil ?? 0) > t.time && (t.ext.magniUntil ?? 0) > t.time ? 1.12 : 1,
);
trees(Jh, [
  buildClassTree(
    Jh,
    {
      name: "Santuario",
      icon: "pr_sanctuary",
      desc: "Sanctuary y Safety Wall: suelo sagrado y barreras para no caer.",
      skills: ["sanctuary", "safety_wall"],
      paths: [
        {
          name: "Tierra santa",
          desc: "Sanctuary más grande, que dura más y cura más, hasta ser tierra santa.",
          steps: [
            ic(sa("Santuario amplio", "sanctuary", 0.1, 3), "ab_epiclesis"),
            sm(
              "Consagración",
              "ab_renovatio",
              "sanctuary",
              { duration: 0.15 },
              (t) => `Sanctuary dura un ${15 * t}% más.`,
              3,
            ),
            scaledStatTalent(
              "Suelo bendito",
              "ab_cheal",
              "sanctHeal",
              0.003,
              (t) => `Sanctuary te cura un ${pctComma(t)} más de la vida por segundo`,
              2,
            ),
          ],
          final: {
            ...ic(capMod("Tierra santa", "sanctuary", { duration: 0.3, area: 0.15 }), "ab_laudaramus"),
            stat: (t) => (t.ext.sanctHeal = (t.ext.sanctHeal ?? 0) + 0.01),
            desc: () =>
              "Sanctuary dura un 30% más, es un 15% más grande y te cura un 1% más de la vida por segundo.",
          },
        },
        {
          name: "Suelo ardiente",
          desc: "Sanctuary quema más a la horda, la frena y la marca, hasta no dejar de arder.",
          steps: [
            ic(sd("Suelo ardiente", "sanctuary", 0.08, 3), "ab_judex"),
            talentEffects.slow("Suelo pesado", "sanctuary", "sh_blessing_of_mystical_creatures", 3),
            talentEffects.mark("Juicio del suelo", "sanctuary", "sh_chul_ho_battering", 2),
          ],
          final: procTalents.quick(
            "sanctuary.b",
            "sanctuary",
            "Santuario incesante",
            "sh_chul_ho_sonic_claw",
          ),
        },
        {
          name: "Muro reforzado",
          desc: "Safety Wall aguanta más golpes, se recarga antes y te deja correr, hasta no caer nunca.",
          steps: [
            scaledStatTalent(
              "Muro reforzado",
              "ab_ancilla",
              "wallHits",
              1,
              (t) => `Safety Wall aguanta ${Math.round(t)} golpe${t > 1 ? "s" : ""} más`,
              3,
            ),
            ic(sc("Barrera rápida", "safety_wall", 0.08, 3), "sh_colors_of_hyun_rok"),
            talentEffects.castBuff("Refugio", "safety_wall", "sh_commune_with_chul_ho", "speed", 0.04, 6, 2),
          ],
          final: procTalents.long("safety_wall.a", "safety_wall", "Muro eterno", "sh_commune_with_hyun_rok"),
        },
        {
          name: "Muro sanador",
          desc: "Cada golpe que para Safety Wall te cura, y levantarlo te da daño y crítico.",
          steps: [
            scaledStatTalent(
              "Muro sanador",
              "ab_secrament",
              "wallHeal",
              0.02,
              (t) => `Cada golpe que se come Safety Wall te cura un ${pctComma(t)} de tu vida máxima`,
              3,
            ),
            talentEffects.castBuff(
              "Contraataque divino",
              "safety_wall",
              "sh_commune_with_ki_sul",
              "damage",
              0.03,
              6,
              3,
            ),
            talentEffects.castBuff("Fe cortante", "safety_wall", "sh_hogogong_strike", "crit", 0.02, 6, 2),
          ],
          final: procTalents.quick("safety_wall.b", "safety_wall", "Muro constante", "sh_howling_of_chul_ho"),
        },
      ],
      passives: [
        st("Gracia divina", "ab_highnessheal", Cs(0.02), 5),
        st("Oratio", "ab_oratio", damageReductionBonus(0.01), 5),
        st("Eucharistica", "ab_eucharistica", armorBonus(0.4), 5),
        st("Canto", "ab_canto", regenBonus(0.15), 5),
        st("Clementia", "ab_clementia", wl(0.1), 5),
        st("Silentium", "ab_silentium", fleeBonus(0.01), 5),
        st("Devoción", "sh_hyun_rok_cannon", maxHpBonus(6), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Jh,
    {
      name: "Exorcismo",
      icon: "pr_magnus",
      desc: "Benedictio y Magnus Exorcismus: la luz que purga a la horda.",
      skills: ["benedictio", "magnus_exorcismus"],
      paths: [
        {
          name: "Bendición amplia",
          desc: "Benedictio cubre más, marca más y se recarga antes, hasta salir con tus golpes.",
          steps: [
            ic(sa("Bendición amplia", "benedictio", 0.1, 3), "lmn_sh_f_foxtail"),
            ic(
              sh(
                "Anatema",
                "benedictio",
                (t) => ({ mark: 0.04 * t }),
                (t) => `Benedictio marca un ${4 * Math.max(1, t)}% más.`,
                3,
              ),
              "lmn_sh_foxtail",
            ),
            ic(sc("Liturgia rápida", "benedictio", 0.08, 2), "lmn_shc_cakram"),
          ],
          final: procTalents.auto(
            "benedictio.a",
            "benedictio",
            "Bendición refleja",
            "sh_hyun_rok_spirit_power",
          ),
        },
        {
          name: "Bendición ardiente",
          desc: "Benedictio pega más, con críticos y aturdiendo, hasta un juicio enorme.",
          steps: [
            ic(sd("Bendición ardiente", "benedictio", 0.08, 3), "lmn_shc_katar"),
            talentEffects.crit("Fuego sagrado", "benedictio", "sh_hyun_roks_breeze", 3),
            talentEffects.stun("Golpe divino", "benedictio", "sh_ki_sul_rampage", 0.06, 2),
          ],
          final: procTalents.heavy(
            "benedictio.b",
            "benedictio",
            "Juicio ardiente",
            "sh_ki_sul_water_spraying",
          ),
        },
        {
          name: "Más cruces",
          desc: "Magnus Exorcismus con más cruces, más grandes y que ciegan, hasta el Judex.",
          steps: [
            ic(sn("Más cruces", "magnus_exorcismus", 1, 2, "cruz"), "ab_expiatio"),
            ic(sa("Cruz inmensa", "magnus_exorcismus", 0.1, 3), "ab_laudaagnus"),
            talentEffects.blind("Luz purgadora", "magnus_exorcismus", "sh_marine_festival_of_ki_sul", 3),
          ],
          final: ic(capMod("Judex", "magnus_exorcismus", { dmg: 0.3, count: 2 }), "ab_vituperatum"),
        },
        {
          name: "Exorcismo mayor",
          desc: "Magnus Exorcismus pega más, más a menudo y debilita, y purifica el suelo.",
          steps: [
            ic(sd("Exorcismo mayor", "magnus_exorcismus", 0.08, 3), "ab_adoramus"),
            ic(sc("Exorcismo rápido", "magnus_exorcismus", 0.06, 3), "sh_mystical_creature_mastery"),
            talentEffects.weaken("Expiación", "magnus_exorcismus", "sh_sandy_festival_of_ki_sul", 2),
          ],
          final: procTalents.field(
            "magnus_exorcismus.b",
            "magnus_exorcismus",
            "Tierra purificada",
            "sh_temporary_communion",
          ),
        },
      ],
      passives: [
        st("Purgador", "lmn_soa_stick", bossUndeadBonus(0.03), 5),
        st("Sello sagrado", "cd_petitio", critBonus(0.01), 5),
        wpn(ic(sd("Maza bendita", BASIC, 0.05, 5), "lmn_soa_wand"), ["클럽"]),
        st("Plegaria veloz", "lmn_ss_m_humma", an(0.03), 5),
        st("Sentencia", "ab_duplelight", critDamageBonus(0.08), 5),
        st("Fervor sagrado", "ab_offertorium", doubleCastBonus(0.02), 5),
        st("Coraza santa", "ag_all_bloom", damageReductionBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    Jh,
    {
      name: "Liturgia",
      icon: "pr_impositio",
      desc: "Impositio Manus y Magnificat: bendiciones que te hacen más fuerte y más rápido.",
      skills: ["impositio", "magnificat"],
      paths: [
        {
          name: "Manos sagradas",
          desc: "Impositio Manus da más daño, dura más y se renueva antes, hasta no apagarse.",
          steps: [
            scaledStatTalent(
              "Manos sagradas",
              "lmn_ss_p_humma",
              "impoPower",
              0.03,
              (t) => `Impositio Manus da un ${pctComma(t)} más de daño`,
              3,
            ),
            sm(
              "Imposición larga",
              "lmn_tr_harp",
              "impositio",
              { duration: 0.15 },
              (t) => `Impositio Manus dura un ${15 * t}% más.`,
              3,
            ),
            ic(sc("Bendición constante", "impositio", 0.08, 2), "lmn_tr_ribbon"),
          ],
          final: procTalents.long("impositio.a", "impositio", "Imposición eterna", "ag_astral_strike"),
        },
        {
          name: "Gloria",
          desc: "Impositio Manus te da crítico, velocidad y daño al lanzarlo, y lo lanzas sin parar.",
          steps: [
            talentEffects.castBuff("Gloria afilada", "impositio", "ag_deadly_projection", "crit", 0.02, 8, 3),
            talentEffects.castBuff("Paso bendito", "impositio", "ag_energy_conversion", "speed", 0.04, 8, 3),
            talentEffects.castBuff(
              "Favor de Gloria",
              "impositio",
              "ag_mystery_illusion",
              "damage",
              0.03,
              8,
              2,
            ),
          ],
          final: procTalents.quick("impositio.b", "impositio", "Imposición rápida", "ag_soul_vc_strike"),
        },
        {
          name: "Magnificencia",
          desc: "Magnificat da más Celeridad, dura más y se recarga antes, hasta no apagarse.",
          steps: [
            scaledStatTalent(
              "Magnificencia",
              "lmn_tr_rope",
              "magniPower",
              5,
              (t) => `Magnificat da ${Math.round(t)} más de Celeridad`,
              3,
            ),
            sm(
              "Canto eterno",
              "lmn_tr_violin",
              "magnificat",
              { duration: 0.15 },
              (t) => `Magnificat dura un ${15 * t}% más.`,
              3,
            ),
            ic(sc("Magnificat rápido", "magnificat", 0.06, 2), "ag_twohandstaff"),
          ],
          final: procTalents.long("magnificat.a", "magnificat", "Magnificat eterno", "kr_thundering_call"),
        },
        {
          name: "Gracia renovada",
          desc: "Magnificat te cura y te da daño y crítico, y con Impositio activo haces más daño.",
          steps: [
            scaledStatTalent(
              "Gracia renovada",
              "lmn_wh_bow",
              "magniRegen",
              0.005,
              (t) => `Mientras dura Magnificat te curas un ${pctComma(t)} de tu vida máxima por segundo`,
              3,
            ),
            talentEffects.castBuff(
              "Himno sagrado",
              "magnificat",
              "kr_thundering_focus",
              "damage",
              0.03,
              8,
              3,
            ),
            talentEffects.castBuff("Kyrie", "magnificat", "kr_thundering_orb", "crit", 0.02, 8, 2),
          ],
          final: scaledStatTalent(
            "Liturgia perfecta",
            "lmn_wh_c_bow",
            "liturgy",
            1,
            () => "Con Impositio Manus y Magnificat activos a la vez haces +12% de daño",
            1,
          ),
        },
      ],
      passives: [
        st("Gloria", "pty_bless", damageBonus(0.02), 5),
        st("Increase AGI+", "pty_inc_agi", moveSpeedBonus(0.015), 5),
        st("Súplica", "iq_second_faith", an(0.03), 5),
        ic(
          sh(
            "Aspersio",
            BASIC,
            (t) => ({ undeadMult: 1 + 0.15 * t }),
            (t) => `Tus ataques básicos hacen un +${15 * Math.max(1, t)}% de daño a no-muertos.`,
            5,
          ),
          "pty_assumptio",
        ),
        st("Silencio sagrado", "sins_axe", nn(0.02), 5),
        st("Escudo de fe", "pty_blessbox", damageReductionBonus(0.01), 5),
        st("Fe firme", "sins_blade_one", maxHpBonus(6), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
