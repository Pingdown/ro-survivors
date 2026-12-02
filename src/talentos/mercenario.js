import { audio } from "../motor/recursos.js";
import { Qu } from "../efeitos/arco-de-golpe.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  bossUndeadBonus,
  critBonus,
  critDamageBonus,
  damageBonus,
  damageReductionBonus,
  fleeBonus,
  hasteBonus,
  maxHpBonus,
  moveSpeedBonus,
  nm,
  projSpeedBonus,
  ps_2 as ps,
} from "../dados/itens.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill, StrikeSkill } from "../habilidades/base.js";
import { ProjectileSkill } from "../habilidades/tipo-projetil.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { anchorTo, burstParticles, fxTexture, hitSpark } from "../dados/atributos.js";
import { Ur } from "../habilidades/registro.js";
import { HIT_SOUNDS, defineSkill } from "../habilidades/vending-e-classes-extras.js";
import { BASIC } from "./arvores.js";
import { talentKit } from "./justiceiro.js";
import { gc, learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Jo_2 as Jo, Wr, pctComma, scaledDmg } from "./cavaleiro.js";
import { buildClassTree, procTalents, talentEffects } from "./textos.js";

const { trees, sd, sc, sn, sa, sh, st, sm, capMod, ic, wpn } = talentKit;
const ep = "assassin";
const W$ = gc(
  (t, e) => (t.poisonDmg += e),
  (t) => `+${pctComma(t)} de daño de todos tus venenos`,
);
const K$ = gc(
  (t, e) => (t.poisonVuln += e),
  (t) => `Los enemigos envenenados reciben un ${pctComma(t)} más de daño de todo`,
);
const $$ = gc(
  (t, e) => (t.poisonSlow += e),
  (t) => `Los enemigos envenenados van un ${pctComma(t)} más lentos`,
);
const Y$ = gc(
  (t, e) => (t.poisonTime += e),
  (t) => `Tus venenos duran ${Jo(t)} s más`,
);
const B5 = (t, e) => burstParticles(t, e, fxTexture("tex_pok1"), 8, 13147376, 800, 96, 0.4);
defineSkill(
  "sonic_blow",
  "Sonic Blow",
  "as_sonicblow",
  { cd: 7, type: "single", tags: ["melee", "single", "burst", "physical", "neutral"] },
  (t) => (t === 1 ? "Ocho cuchilladas en un instante al enemigo más cercano." : "+20% daño."),
  (t) =>
    new ProjectileSkill(t, {
      cd: constant(7),
      dmg: scaleByLevel(9, 0.2),
      count: constant(1),
      target: "nearest",
      range: 100,
      melee: true,
      burst: () => 8,
      burstGap: 0.045,
      sound: "sonicblow",
      hit: () => ({ knock: 8, sound: "attack_dagger", hitFx: (e, a) => hitSpark(e, a, 30, 0.7) }),
      fx: () => null,
    }),
);
defineSkill(
  "grimtooth",
  "Grimtooth",
  "as_grimtooth",
  { cd: 6, type: "aoe", tags: ["melee", "area", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Cuchillas de sombra brotan del suelo en línea recta delante de ti: dañan a toda la fila de enemigos."
      : "+20% daño y +8% de alcance.",
  (t) =>
    new StrikeSkill(t, {
      cd: constant(6),
      dmg: scaleByLevel(32, 0.2),
      range: scaleByLevel(250, 0.08),
      sound: "attack_dagger",
      hit: () => ({ knock: 60, ...HIT_SOUNDS.LENS_ONLY }),
      cone: { pct: 1, angle: 20, fx: (e, a, o, s, n) => Qu(e, a, o, s, n, 0.17, 9071288) },
    }),
);
const j5 = 5.5;
defineSkill(
  "enchant_poison",
  "Enchant Poison",
  "as_enchantpoison",
  { cd: 20, type: "buff", tags: ["buff"] },
  () =>
    `Durante 12 s todos tus golpes físicos envenenan (${Jo(j5)} de daño por segundo durante 3 s, crece con el ATK).`,
  (t) =>
    new TriggeredSkill(t, constant(20), (game, a, o) => {
      if (!game.nearestEnemy(400)) return false;
      const player = game.player;
      audio.play("ef_poisonattack", 0.5);
      player.cast();
      game.addFx(anchorTo(B5(player.x, player.y), player));
      game.addBuff("enchant_poison", 1, 12 * o.dur(game), o.id);
      return true;
    }),
);
defineSkill(
  "venom_dust",
  "Venom Dust",
  "as_venomdust",
  { cd: 12, type: "zone", tags: ["ground", "area", "persistent", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Esparces polvo venenoso sobre un grupo de enemigos: la nube dura 6 s y envenena con fuerza a todos los que pasan por ella."
      : "+15% daño y +8% área.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(12),
      (e, a, o) => {
        const s = e.clusterTarget(true);
        if (!s) return false;
        const n = o.mod(e),
          r = 100 * e.stats.areaMult * (1 + n.area);
        audio.play("ef_venomsplasher", 0.5);
        e.player.cast();
        const i = scaledDmg(e, o, 7.7) / e.stats.powerMelee;
        Wr(e, s.x, s.y, r, 6 * (1 + n.duration), 0.5, [13147376, 10514648, 8015024], (l) => {
          for (const d of l)
            e.applyStatus(d, {
              src: o.id,
              poison: i,
              power: e.stats.powerMelee,
              tags: { poison: "Venom Dust" },
            });
        });
        return true;
      },
      ["dmg", "cd", "area", "duration"],
    ),
);
const YC = 4;
const XC = 0.2;
defineSkill(
  "cloaking",
  "Cloaking",
  "as_cloaking",
  { cd: 18, type: "buff", tags: ["buff"] },
  () =>
    `Te vuelves invisible ${YC} s: los enemigos no te tocan, vas un 20% más rápido y haces un ${XC * 100}% más de daño.`,
  (t) =>
    new TriggeredSkill(t, constant(18), (e, a, o) => {
      if (!e.enemiesInRadius(e.player.x, e.player.y, 160).length) return false;
      const s = YC * o.dur(e);
      audio.play("cloaking", 0.5);
      e.hidePlayer(s);
      e.addBuff("speed", 0.2, s, o.id);
      e.addBuff("damage", XC + extStat(e, "cloakDmg"), s, o.id);
      const n = extStat(e, "cloakCrit");
      if (n) {
        e.schedule(s, () => e.addBuff("crit", n, 2, o.id));
      }
      return true;
    }),
);
defineSkill(
  "venom_knife",
  "Venom Knife",
  "as_venomknife",
  { cd: 5, type: "projectile", tags: ["melee", "projectile", "single", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Lanzas un cuchillo envenenado al enemigo más cercano: atraviesa a uno y envenena con fuerza."
      : "+20% daño.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(5),
      dmg: scaleByLevel(24, 0.2),
      count: constant(1),
      speed: 640,
      aim: "spread",
      pierce: constant(1),
      radius: 11,
      life: 1,
      view: () => Ur("tex_kunai", 1),
      orient: 0,
      sound: "nj_throw",
      hit: () => ({ poison: 8.8, tags: { poison: "Venom Knife" }, hitFx: (e, a) => B5(e, a) }),
    }),
);
hooks.hit.push((t, e, a, o) => {
  if (t.buffValue("enchant_poison") <= 0 || !o.src || o.part || e.dead) return;
  const weapon = t.weapons.find((weapon2) => weapon2.id === o.src);
  if (!(!weapon || !weapon.has("physical"))) {
    t.applyStatus(e, {
      src: "enchant_poison",
      poison: j5 * (1 + extStat(t, "epPoison")),
      power: t.stats.powerMelee,
      tags: { poison: "Enchant Poison" },
    });
  }
});
trees(ep, [
  buildClassTree(
    ep,
    {
      name: "Katar",
      icon: "as_katar",
      desc: "Sonic Blow y Grimtooth: cuchilladas que no se ven venir.",
      skills: ["sonic_blow", "grimtooth"],
      paths: [
        {
          name: "Sonic Acceleration",
          desc: "Sonic Blow alcanza a más, sale más a menudo y desgarra, hasta salir con tus golpes.",
          steps: [
            ic(sn("Doble Sonic Blow", "sonic_blow", 1, 2, "objetivo"), "shc_cross_slash"),
            ic(sc("Sonic Acceleration", "sonic_blow", 0.08, 3), "shc_fatal_shadow_crow"),
            talentEffects.bleed("Cuchillada", "sonic_blow", "ko_bakuretsu", 3),
          ],
          final: procTalents.auto("sonic_blow.a", "sonic_blow", "Sonic reflejo", "ko_dohu_koukai"),
        },
        {
          name: "Filo sónico",
          desc: "Sonic Blow pega más, aturde y con críticos, y remata a los heridos.",
          steps: [
            ic(sd("Filo sónico", "sonic_blow", 0.08, 3), "shc_eternal_slash"),
            talentEffects.stun("Aturdimiento sónico", "sonic_blow", "shc_savage_impact", 0.06, 3),
            talentEffects.crit("Punto débil", "sonic_blow", "ko_hyouhu_hubuki", 2),
          ],
          final: procTalents.execute("sonic_blow.b", "sonic_blow", "Golpe letal", "ko_kahu_enten"),
        },
        {
          name: "Fila larga",
          desc: "Grimtooth llega más lejos, desgarra y sale más a menudo, hasta saltar de uno a otro.",
          steps: [
            sm(
              "Fila larga",
              "gc_crossripperslasher",
              "grimtooth",
              { reach: 0.15 },
              (t) => `Grimtooth llega un ${15 * t}% más lejos.`,
              3,
            ),
            ic(
              sh(
                "Desgarro",
                "grimtooth",
                (t) => ({ bleed: 0.2 * t }),
                (t) => `Grimtooth hace sangrar un ${20 * Math.max(1, t)}% de su daño en 3 s.`,
                3,
              ),
              "gc_darkcrow",
            ),
            ic(sc("Colmillo rápido", "grimtooth", 0.06, 2), "ko_kazehu_seiran"),
          ],
          final: procTalents.chain("grimtooth.a", "grimtooth", "Colmillos en cadena", "ko_kyougaku"),
        },
        {
          name: "Meteor Assault",
          desc: "Grimtooth pega más, marca y debilita, hasta un asalto de meteoros.",
          steps: [
            ic(sd("Colmillos de sombra", "grimtooth", 0.08, 3), "shc_impact_crater"),
            talentEffects.mark("Marca de sombra", "grimtooth", "ko_meikyousisui", 3),
            talentEffects.weaken("Herida debilitante", "grimtooth", "ss_akumukesu", 2),
          ],
          final: ic(capMod("Meteor Assault", "grimtooth", { dmg: 0.3, count: 1 }), "asc_meteorassault"),
        },
      ],
      passives: [
        wpn(st("Katar Mastery", "asc_katar", damageBonus(0.03), 5), ["카타르"]),
        st("Mano izquierda", "as_left", critBonus(0.01), 5),
        ic(sd("Doble filo", BASIC, 0.05, 5), "shc_shadow_stab"),
        st("Agilidad felina", "shc_shadow_sense", fleeBonus(0.01), 5),
        st("Golpe mortal", "asc_breaker", critDamageBonus(0.08), 5),
        st("Asesino", "gc_weaponcrush", ps(0.03), 5),
        st("Sangre fría del asesino", "ss_antenpou", maxHpBonus(6), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    ep,
    {
      name: "Venenos",
      icon: "as_venomdust",
      desc: "Enchant Poison y Venom Dust: todo lo que tocas se envenena.",
      skills: ["enchant_poison", "venom_dust"],
      paths: [
        {
          name: "Hoja impregnada",
          desc: "Enchant Poison dura más, envenena más y se renueva antes, hasta no secarse.",
          steps: [
            sm(
              "Hoja impregnada",
              "gc_createnewpoison",
              "enchant_poison",
              { duration: 0.15 },
              (t) => `Enchant Poison dura un ${15 * t}% más.`,
              3,
            ),
            scaledStatTalent(
              "Veneno destilado",
              "asc_enchantpoison",
              "epPoison",
              0.2,
              (t) => `El veneno de Enchant Poison hace un ${pctComma(t)} más de daño`,
              3,
            ),
            ic(sc("Impregnar rápido", "enchant_poison", 0.06, 2), "ss_b_book"),
          ],
          final: procTalents.long("enchant_poison.a", "enchant_poison", "Veneno eterno", "ss_charm"),
        },
        {
          name: "Veneno ágil",
          desc: "Impregnar la hoja te da velocidad, crítico y daño, y lo haces sin parar.",
          steps: [
            talentEffects.castBuff("Paso tóxico", "enchant_poison", "ss_charm_box", "speed", 0.04, 8, 3),
            talentEffects.castBuff("Filo envenenado", "enchant_poison", "ss_charm_f", "crit", 0.02, 8, 3),
            talentEffects.castBuff("Toxina", "enchant_poison", "ss_charm_f_box", "damage", 0.03, 8, 2),
          ],
          final: procTalents.quick(
            "enchant_poison.b",
            "enchant_poison",
            "Impregnación constante",
            "ss_charm_g",
          ),
        },
        {
          name: "Nube extensa",
          desc: "Venom Dust más grande, más duradero y que frena, hasta no disiparse.",
          steps: [
            ic(sa("Nube extensa", "venom_dust", 0.1, 3), "ob_oborogensou"),
            sm(
              "Nube persistente",
              "ob_akaitsuki",
              "venom_dust",
              { duration: 0.2 },
              (t) => `Venom Dust dura un ${20 * t}% más.`,
              3,
            ),
            talentEffects.slow("Nube pesada", "venom_dust", "ss_charm_g_box", 2),
          ],
          final: procTalents.long("venom_dust.a", "venom_dust", "Niebla eterna", "ss_charm_l"),
        },
        {
          name: "Polvo letal",
          desc: "Venom Dust pega más, debilita y sale más a menudo, hasta una nube letal.",
          steps: [
            ic(sd("Polvo letal", "venom_dust", 0.08, 3), "as_poisonzone"),
            talentEffects.weaken("Polvo debilitante", "venom_dust", "ss_charm_l_box", 3),
            ic(sc("Polvo rápido", "venom_dust", 0.06, 2), "ss_charm_w"),
          ],
          final: ic(capMod("Nube letal", "venom_dust", { dmg: 0.4, area: 0.2 }), "kg_kagehumi"),
        },
      ],
      passives: [
        st("Toxinas", "shc_potent_venom", W$(0.04), 5),
        st("Poison React", "as_refpoison", K$(0.03), 5),
        st("Antídoto", "gc_antidote", damageReductionBonus(0.01), 5),
        st("Parálisis", "gc_poisonsmoke", $$(0.05), 5),
        st("Veneno duradero", "shc_enchanting_shadow", Y$(0.5), 5),
        st("Inmunidad", "kg_kyomu", maxHpBonus(6), 5),
        st("Golpe tóxico", "ob_zangetsu", hasteBonus(0.02), 5),
      ],
    },
    learnSkillTalent,
  ),
  buildClassTree(
    ep,
    {
      name: "Sombras",
      icon: "as_cloaking",
      desc: "Cloaking y Venom Knife: desapareces y atacas desde donde no te ven.",
      skills: ["cloaking", "venom_knife"],
      paths: [
        {
          name: "Sombra larga",
          desc: "Cloaking dura más, se recarga antes y sales con críticos, hasta no dejarte ver nunca.",
          steps: [
            sm(
              "Sombra larga",
              "gc_darkillusion",
              "cloaking",
              { duration: 0.15 },
              (t) => `Cloaking dura un ${15 * t}% más.`,
              3,
            ),
            ic(sc("Fundirse", "cloaking", 0.08, 3), "shc_dancing_knife"),
            scaledStatTalent(
              "Emboscada letal",
              "ss_kagenomai",
              "cloakCrit",
              0.3,
              (t) => `Al salir de Cloaking, +${pctComma(t)} de crítico durante 2 s`,
              1,
            ),
          ],
          final: procTalents.long("cloaking.a", "cloaking", "Sombra eterna", "ss_charm_w_box"),
        },
        {
          name: "Golpe invisible",
          desc: "Desde Cloaking pegas más, y esconderte te da velocidad, crítico y daño.",
          steps: [
            scaledStatTalent(
              "Golpe invisible",
              "asc_hallucination",
              "cloakDmg",
              0.05,
              (t) => `Durante Cloaking haces un ${pctComma(t)} más de daño`,
              3,
            ),
            talentEffects.castBuff("Paso en la sombra", "cloaking", "ss_four_charm", "speed", 0.04, 6, 3),
            talentEffects.castBuff("Ojo oculto", "cloaking", "ss_fuumakouchiku", "crit", 0.02, 6, 2),
          ],
          final: procTalents.empower(
            "cloaking.b",
            "cloaking",
            "Asalto desde la sombra",
            "ss_fuumashouaku",
            "damage",
            0.2,
            6,
          ),
        },
        {
          name: "Abanico",
          desc: "Más cuchillos, más a menudo y más venenosos, hasta lanzarlos con tus golpes.",
          steps: [
            ic(sn("Lluvia de cuchillos", "venom_knife", 1, 2, "cuchillo"), "ss_kunaikussetsu"),
            ic(sc("Cuchillo rápido", "venom_knife", 0.06, 3), "ss_kinryuuhou"),
            ic(
              sh(
                "Veneno de la hoja",
                "venom_knife",
                (t) => ({ poison: 4 * t }),
                (t) => `Venom Knife envenena ${4 * Math.max(1, t)} de daño por segundo más.`,
                3,
              ),
              "ss_hitouakumu",
            ),
          ],
          final: procTalents.auto("venom_knife.a", "venom_knife", "Cuchillo reflejo", "ss_raidenpou"),
        },
        {
          name: "Soul Destroyer",
          desc: "Venom Knife pega más, con críticos y marcando, hasta destrozar almas.",
          steps: [
            ic(sd("Cuchillo afilado", "venom_knife", 0.08, 3), "ss_kunaiwaikyoku"),
            talentEffects.crit("Corte preciso", "venom_knife", "ss_reiketsuhou", 3),
            talentEffects.mark("Marca del cazador", "venom_knife", "ss_scroll_tw", 2),
          ],
          final: ic(capMod("Soul Destroyer", "venom_knife", { dmg: 0.4, pierce: 0.2 }), "ss_ankokuryuuakumu"),
        },
      ],
      passives: [
        st("Paso de sombra", "shc_shadow_exceed", moveSpeedBonus(0.015), 5),
        st("Sombra reparadora", "ss_kagegari", nm(0.25), 5),
        st("Ojo en la sombra", "ss_kageakumu", critDamageBonus(0.08), 5),
        st("Silencio", "ss_shimiru", damageReductionBonus(0.01), 5),
        st("Cuchillas finas", "ss_kunaikaiten", projSpeedBonus(0.04), 5),
        st("Depredador", "ss_kagegissen", bossUndeadBonus(0.03), 5),
        st("Acecho", "ss_sekienhou", fleeBonus(0.01), 5),
      ],
    },
    learnSkillTalent,
  ),
]);
