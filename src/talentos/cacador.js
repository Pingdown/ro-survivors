import { audio } from "../motor/recursos.js";
import { groundRing, r1 } from "../efeitos/circulos-magicos.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import {
  Cs,
  areaBonus,
  bossUndeadBonus,
  critBonus,
  critDamageBonus,
  damageReductionBonus,
  doubleCastBonus,
  fleeBonus,
  hasteBonus,
  moveSpeedBonus,
  projSpeedBonus,
  ps_2 as ps,
  rc_2 as rc,
} from "../dados/itens.js";
import { nextRandom } from "../motor/sprite-de-personagem.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { ConfiguredSkill } from "../habilidades/base.js";
import { TriggeredSkill } from "../habilidades/tipo-zona.js";
import { fxSprite } from "../habilidades/tipo-zeny.js";
import { burstParticles, fxTexture, hitSpark } from "../dados/atributos.js";
import { I1 } from "../habilidades/registro.js";
import { HIT_SOUNDS, defineSkill, fc } from "../habilidades/vending-e-classes-extras.js";
import { BASIC } from "./arvores.js";
import { talentKit } from "./justiceiro.js";
import { learnSkillTalent, scaledStatTalent } from "./regras.js";
import { Jo_2 as Jo, Wo_2 as Wo, Wr, pctComma, scaledDmg } from "./cavaleiro.js";
import { M5, Vi, at, ic, onPath, sa, sc, sd, sh, sm, sn, sp, st, trees, wpn } from "./sabio.js";

const w$ = 3;
const M$ = 480;
const C$ = 50;
const C5 = 4.5;
const A$ = 2;
const A5 = 0.15;
function yy(game, e, a, o, s, n, r) {
  if (!a.dead) {
    game.addFx(
      burstParticles(a.x, a.y - 20, fxTexture("tex_pok2"), n ? 14 : 6, 16773840, 500, 64, n ? 0.6 : 0.3),
    );
    audio.play("hit_arrow", n ? 0.6 : 0.35);
    for (const i of game.enemiesInRadius(a.x, a.y, s)) {
      const l = Wo(game, e, {
        part: r,
        knock: n ? 140 : 30,
        fromX: a.x,
        fromY: a.y,
        ...(n ? { stun: 0.6, stunChance: 1 } : {}),
        ...HIT_SOUNDS.LENS,
      });
      game.damageEnemy(i, i === a ? o : o * 0.7, l);
    }
  }
}
const E5 = (t, e) => C$ * t.stats.areaMult * (1 + e.mod(t).area);
defineSkill(
  "blitz_beat",
  "Blitz Beat",
  "ht_blitzbeat",
  { cd: 6, type: "multi", tags: ["ranged_strike", "multi", "burst", "physical", "neutral"] },
  (t) =>
    t === 1
      ? "Tu halcón cae en picado tres veces sobre un enemigo al azar y daña también a los que tiene alrededor."
      : "+20% daño.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(6),
      (e, a, o) => {
        const player = e.player,
          n = extStat(e, "deadlyDive") > 0,
          r = E5(e, o) * (n ? A$ : 1),
          i = scaledDmg(e, o, 15);
        if (n) {
          const d = e.clusterTarget(true);
          return d ? (e.schedule(0.2, () => yy(e, o, d, i * C5, r, true, "Picado mortal")), true) : false;
        }
        const l = e.enemiesInRadius(player.x, player.y, M$).filter((d) => !d.dead);
        if (!l.length) return false;
        for (let d = 0; d < 1 + o.mod(e).count; d++) {
          const c = l[Math.floor(nextRandom() * l.length)];
          for (let u = 0; u < w$; u++) e.schedule(0.15 + d * 0.05 + u * 0.14, () => yy(e, o, c, i, r, false));
        }
        return true;
      },
      ["dmg", "cd", "count", "area"],
    ),
);
const Fd = 6;
defineSkill(
  "detecting",
  "Detecting",
  "ht_detecting",
  {
    cd: 15,
    type: "control",
    tags: ["aura", "area", "physical", "neutral"],
    effects: [{ key: "mark", label: "Daño extra que reciben", base: 0.2, step: 0.04, max: 0.5, fmt: "pct" }],
  },
  () =>
    `Tu halcón señala a los 3 enemigos más fuertes a la vista: reciben un 20% más de daño durante ${Fd} s.`,
  (t) =>
    new TriggeredSkill(
      t,
      constant(15),
      (e, a, o) => {
        const s = e.strongestVisibleEnemies(3 + o.mod(e).count);
        if (!s.length) return false;
        audio.play("ef_beginspell", 0.4);
        e.player.cast();
        for (const n of s) {
          groundRing(e, n, 36, 16765562, 500);
          e.applyStatus(n, {
            mark: o.eff("mark") + extStat(e, "detectMark"),
            markTime: Fd,
            src: "detecting",
          });
        }
        for (const [n, r] of [
          ["detectDamage", "damage"],
          ["detectCrit", "crit"],
          ["detectSpeed", "speed"],
        ]) {
          const i = extStat(e, n);
          if (i) {
            e.addBuff(r, i, Fd, "detecting");
          }
        }
        return true;
      },
      ["cd", "count"],
    ),
);
const HC = 12;
const E$ = 32;
const P$ = 42;
const P5 = 3;
const k5 = 1.6;
defineSkill(
  "claymore_trap",
  "Claymore Trap",
  "ht_claymoretrap",
  { cd: 10, type: "zone", tags: ["ground", "area", "persistent", "physical", "neutral"] },
  (t) =>
    t === 1
      ? `Dejas 2 trampas cerca de los enemigos: la primera que pisan revienta y daña a todos los de alrededor. Duran ${HC} s.`
      : "+20% daño y +8% área.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(10),
      (game, a, o) => {
        const s = game.nearestEnemies(6, 380);
        if (!s.length) return false;
        const n = o.mod(game),
          r = extStat(game, "bigCharge") > 0,
          i = 85 * game.stats.areaMult * (1 + n.area) * (r ? k5 : 1),
          l = HC * (1 + n.duration),
          d = r ? 1 : 2 + n.count,
          c = !r && extStat(game, "trapRearm") ? 2 : 1;
        audio.play("ef_trapon", 0.5);
        game.player.cast();
        for (let u = 0; u < d; u++) {
          const m = s[u % s.length],
            player = game.player,
            p = player.x + (m.x - player.x) * 0.55 + (nextRandom() - 0.5) * 40,
            f = player.y + (m.y - player.y) * 0.55 + (nextRandom() - 0.5) * 30;
          r1(game, { x: p, y: f }, r ? 26 : 16, 0.45, 16756832, l * 1e3, 0.9);
          let v = c,
            g = 0;
          for (let b = 0.2; b <= l; b += 0.2)
            game.schedule(b, () => {
              if (v <= 0 || game.time < g || !game.enemiesInRadius(p, f, E$).length) return;
              v--;
              g = game.time + 0.8;
              game.addFx(fxSprite("fx_blast", p, f, { scale: i / 80 }));
              audio.play("ef_firehit", 0.5, 3);
              const x = scaledDmg(game, o, P$) * (r ? P5 : 1);
              for (const y of game.enemiesInRadius(p, f, i))
                game.damageEnemy(y, x, Wo(game, o, { knock: r ? 260 : 160, fromX: p, fromY: f }));
            });
        }
        return true;
      },
      ["dmg", "cd", "count", "area", "duration"],
    ),
);
const T5 = 5;
defineSkill(
  "sandman",
  "Sandman",
  "ht_sandman",
  {
    cd: 14,
    type: "control",
    tags: ["ground", "area", "physical", "neutral"],
    effects: [{ key: "sleep", label: "Sueño", base: 2.5, step: 0.3, fmt: "s" }],
  },
  () => "Lanzas arena mágica sobre un grupo de enemigos: se quedan dormidos 2,5 s (los jefes, la mitad).",
  (t) =>
    new TriggeredSkill(
      t,
      constant(14),
      (game, a, o) => {
        const s = game.clusterTarget(true);
        if (!s) return false;
        const n = 110 * game.stats.areaMult * (1 + o.mod(game).area),
          r = o.eff("sleep") + extStat(game, "sleepExtra"),
          i = extStat(game, "sandWeaken"),
          l = extStat(game, "sandSlow");
        audio.play("sandman", 0.5);
        game.player.cast();
        game.addFx(burstParticles(s.x, s.y, fxTexture("tex_pok1"), 18, 15786160, 1e3, 64, 0.5));
        groundRing(game, s, n, 15259824);
        const [d, c] = [s.x, s.y];
        for (const u of game.enemiesInRadius(d, c, n)) {
          const m = r * (u.def.boss ? 0.5 : 1);
          u.stunUntil = Math.max(u.stunUntil, game.time + m);
          if (i || l) {
            game.applyStatus(u, {
              ...(i ? { weaken: i, weakenTime: m + 4 } : {}),
              ...(l ? { slow: m + l } : {}),
            });
          }
        }
        if (extStat(game, "sandField")) {
          Wr(game, d, c, n, T5, 1, [15259824, 16181968], (u) => {
            for (const m of u) game.applyStatus(m, { slow: 1.2, weaken: Math.max(0.1, i), weakenTime: 1.5 });
          });
        }
        return true;
      },
      ["cd", "area"],
    ),
);
const hf = 0.5;
defineSkill(
  "beast_strafing",
  "Beast Strafing",
  "ht_beastbane",
  { cd: 5, type: "projectile", tags: ["projectile", "single", "physical", "neutral"] },
  (t) =>
    t === 1
      ? `Dos flechas pesadas al enemigo más fuerte a tu alcance: +${hf * 100}% de daño a jefes y élites.`
      : "+20% daño.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(5),
      dmg: scaleByLevel(30, 0.2),
      count: constant(2),
      speed: 700,
      aim: "spread",
      spread: 0.05,
      stagger: 0.1,
      radius: 12,
      life: 1.2,
      view: () => I1(1.25),
      orient: Math.PI,
      hit: () => ({ hitFx: (e, a) => hitSpark(e, a) }),
      hitSound: "hit_arrow",
    }),
);
defineSkill(
  "phantasmic_arrow",
  "Phantasmic Arrow",
  "ht_phantasmic",
  { cd: 9, type: "projectile", tags: ["projectile", "pierce", "physical", "ghost"] },
  (t) =>
    t === 1 ? "Flecha fantasma enorme: atraviesa a todos los enemigos y los manda muy lejos." : "+20% daño.",
  (t) =>
    new ConfiguredSkill(t, {
      cd: constant(9),
      dmg: scaleByLevel(46, 0.2),
      count: constant(1),
      speed: 620,
      aim: "spread",
      pierce: constant(99),
      radius: 22,
      life: 1.3,
      view: () => {
        const e = I1(2.3);
        e.tint = 13152511;
        e.alpha = 0.85;
        return e;
      },
      orient: Math.PI,
      hit: () => ({ knock: 450, hitFx: (e, a) => hitSpark(e, a) }),
      hitSound: "hit_arrow",
    }),
);
const z5 = 0.3;
const R5 = 1;
const q5 = 0.5;
const L5 = 2;
const D5 = 0.25;
const F5 = 1.5;
const k$ = 90;
hooks.damageMult.push((t, e, a) => {
  let o = 1;
  if (a.src === "beast_strafing" && (e.elite || e.def.boss)) {
    o *= 1 + hf + (extStat(t, "heavyShot") ? R5 : 0);
  }
  const s = extStat(t, "sleepVuln");
  if (s && e.stunUntil > t.time) {
    o *= 1 + s;
  }
  const n = extStat(t, "executeLow");
  if (n && e.hp < e.maxHp * z5) {
    o *= 1 + n;
  }
  return o;
});
hooks.hit.push((t, e, a, o) => {
  if (extStat(t, "autoBlitz") && o.src && fc(o.src) && !o.part && nextRandom() < A5) {
    const s = M5(t, "blitz_beat");
    if (s) {
      t.schedule(0.12, () => yy(t, s, e, scaledDmg(t, s, 15), E5(t, s), false, "Halcón libre"));
    }
  }
  if (!(o.src !== "phantasmic_arrow" || o.part)) {
    if (extStat(t, "ghostTrail"))
      for (let s = 1; s <= 4; s++)
        t.schedule(
          (s * L5) / 4,
          () =>
            !e.dead &&
            t.damageEnemy(e, (a * q5) / 4, { src: "phantasmic_arrow", part: "Estela fantasma", final: true }),
        );
    if (extStat(t, "coupDeGrace") && !e.dead && !e.def.boss && e.hp < e.maxHp * D5) {
      t.damageEnemy(e, e.maxHp * 3, { src: "phantasmic_arrow", part: "Disparo de gracia" });
    }
  }
});
hooks.kill.push((t, e) => {
  const a = e.markUntil > t.time,
    o = a && extStat(t, "preyChain") ? e.markOf("detecting", t.time) : 0;
  if (o) {
    const s = t.enemiesInRadius(e.x, e.y, 300).find((n) => !n.dead && n !== e);
    if (s) {
      groundRing(t, s, 36, 16765562, 400);
      const idx = e.markSrcs.indexOf("detecting");
      t.applyStatus(s, { mark: o, markTime: Math.max(1, e.markEnds[idx] - t.time), src: "detecting" });
    }
  }
  if (a && extStat(t, "killOrder")) {
    const s = M5(t, "detecting");
    if (s) {
      s.timer = Math.min(s.timer, 0.3);
    }
  }
  if (extStat(t, "sleepSpread") && e.stunUntil > t.time)
    for (const s of t.enemiesInRadius(e.x, e.y, k$)) {
      if (s !== e && !s.dead) {
        s.stunUntil = Math.max(s.stunUntil, t.time + F5 * (s.def.boss ? 0.5 : 1));
      }
    }
});
const Fn = (t, e, a, o, s) =>
  onPath(
    t,
    scaledStatTalent(e, a, o, 1, () => s, 1),
  );
trees(Vi, [
  {
    name: "Halcón",
    icon: "ht_falcon",
    desc: "Blitz Beat y Detecting: tu halcón caza contigo y señala a las presas.",
    paths: {
      "blitz_beat.a": {
        name: "Halcón libre",
        desc: "Picados más a menudo y sobre más enemigos, hasta que el halcón ataca solo con tus disparos.",
      },
      "blitz_beat.b": {
        name: "Picado mortal",
        desc: "Menos picados, pero uno solo que revienta un grupo entero y lo aturde.",
      },
      "detecting.a": {
        name: "Ojo del cazador",
        desc: "Más presas señaladas, que reciben más daño, y la señal salta de una a otra.",
      },
      "detecting.b": {
        name: "Señal de caza",
        desc: "Detecting también te refuerza a ti: daño, crítico y velocidad, y matar a un señalado lo recarga.",
      },
    },
    talents: [
      at(0, 0, "blitz", learnSkillTalent(Vi, "blitz_beat")),
      at(
        1,
        0,
        "blitz_cd",
        onPath("blitz_beat.a", ic(sc("Vuelo rápido", "blitz_beat", 0.06, 3), "dr_shooting_feather")),
        "blitz",
      ),
      at(
        3,
        0,
        "blitz_count",
        onPath("blitz_beat.a", ic(sn("Bandada", "blitz_beat", 1, 2, "objetivo"), "wh_hawkrush")),
      ),
      at(
        6,
        0,
        "steel_crow",
        onPath(
          "blitz_beat.a",
          ic(
            sh(
              "Garras de acero",
              "blitz_beat",
              (t) => ({ bleed: 0.15 * t }),
              (t) => `Blitz Beat hace sangrar un ${15 * Math.max(1, t)}% de su daño en 3 s.`,
              3,
            ),
            "wh_hawkboomerang",
          ),
        ),
      ),
      at(
        9,
        0,
        "auto_blitz",
        Fn(
          "blitz_beat.a",
          "Halcón libre",
          "wh_calamitygale",
          "autoBlitz",
          `Cada ataque básico tiene un ${pctComma(A5)} de probabilidad de que tu halcón haga un picado gratis sobre su objetivo`,
        ),
      ),
      at(
        1,
        1,
        "blitz_dmg",
        onPath("blitz_beat.b", ic(sd("Picado potente", "blitz_beat", 0.08, 3), "wh_hawk_m")),
        "blitz",
      ),
      at(
        3,
        1,
        "blitz_area",
        onPath("blitz_beat.b", ic(sa("Picado amplio", "blitz_beat", 0.1, 3), "ht_blizbeat")),
      ),
      at(
        6,
        1,
        "dive",
        onPath(
          "blitz_beat.b",
          ic(
            sh(
              "Picado",
              "blitz_beat",
              talentKit.stunHit(0.06),
              (t) => `Blitz Beat aturde con un ${6 * Math.max(1, t)}% de probabilidad.`,
              2,
            ),
            "dr_low_flight",
          ),
        ),
      ),
      at(
        9,
        1,
        "deadly_dive",
        Fn(
          "blitz_beat.b",
          "Picado mortal",
          "wh_galestorm",
          "deadlyDive",
          `Blitz Beat es un solo picado sobre el grupo más grande: hace ${Jo(C5)} veces el daño de un picado, en el doble de área, y aturde a todos 0,6 s`,
        ),
      ),
      at(0, 2, "hawk_eye", st("Ojo de halcón", "ra_aimedbolt", critBonus(0.01), 5)),
      at(1, 2, "plumage", st("Plumaje", "dr_preening", fleeBonus(0.01), 5)),
      at(2, 2, "keen_eye", st("Vista aguda", "ra_sensitivekeen", projSpeedBonus(0.04), 5)),
      at(4, 2, "raptor", st("Instinto rapaz", "dr_enrage_raptor", critDamageBonus(0.08), 5)),
      at(5, 2, "patient", st("Cazador paciente", "wh_naturefriendly", ps(0.03), 5)),
      at(7, 2, "wind_sign", st("Señal del viento", "wh_wind_sign", hasteBonus(0.02), 5)),
      at(8, 2, "wingbeat", st("Aleteo", "dr_truth_of_wind", doubleCastBonus(0.02), 5)),
      at(3, 3, "detecting", learnSkillTalent(Vi, "detecting")),
      at(
        4,
        3,
        "detect_count",
        onPath("detecting.a", ic(sn("Ojo de águila", "detecting", 1, 2, "objetivo"), "dr_beasty_nose")),
        "detecting",
      ),
      at(
        6,
        3,
        "detect_mark",
        onPath(
          "detecting.a",
          scaledStatTalent(
            "Presa señalada",
            "dr_sharpe_eyes",
            "detectMark",
            0.04,
            (t) => `Los señalados por Detecting reciben un ${pctComma(t)} más de daño`,
            3,
          ),
        ),
      ),
      at(7, 3, "detect_cd", onPath("detecting.a", ic(sc("Vigía", "detecting", 0.06, 3), "ra_fearbreeze"))),
      at(
        9,
        3,
        "prey_chain",
        Fn(
          "detecting.a",
          "Cacería en cadena",
          "ra_rangermain",
          "preyChain",
          "Al morir un enemigo señalado, su señal salta al enemigo más cercano con el tiempo que le quedaba",
        ),
      ),
      at(
        4,
        4,
        "hunt_focus",
        onPath(
          "detecting.b",
          scaledStatTalent(
            "Concentración de caza",
            "su_stoop",
            "detectDamage",
            0.04,
            (t) => `Detecting te da un ${pctComma(t)} más de daño durante ${Fd} s`,
            3,
          ),
        ),
        "detecting",
      ),
      at(
        6,
        4,
        "hunt_crit",
        onPath(
          "detecting.b",
          scaledStatTalent(
            "Instinto de caza",
            "su_hiss",
            "detectCrit",
            0.03,
            (t) => `Detecting te da un ${pctComma(t)} más de crítico durante ${Fd} s`,
            2,
          ),
        ),
      ),
      at(
        7,
        4,
        "hunt_speed",
        onPath(
          "detecting.b",
          scaledStatTalent(
            "Paso de caza",
            "su_lope",
            "detectSpeed",
            0.05,
            (t) => `Detecting te hace un ${pctComma(t)} más rápido durante ${Fd} s`,
            3,
          ),
        ),
      ),
      at(
        9,
        4,
        "kill_order",
        Fn(
          "detecting.b",
          "Orden de caza",
          "su_arclousedash",
          "killOrder",
          "Matar a un enemigo señalado deja Detecting listo para lanzarse otra vez",
        ),
      ),
    ],
  },
  {
    name: "Trampas",
    icon: "ht_claymoretrap",
    desc: "Claymore Trap y Sandman: el suelo que pisan es tuyo.",
    paths: {
      "claymore_trap.a": { name: "Campo minado", desc: "Muchas trampas que duran más y se rearman." },
      "claymore_trap.b": { name: "Gran carga", desc: "Una sola trampa enorme que lo revienta todo." },
      "sandman.a": {
        name: "Sueño profundo",
        desc: "Duermen más, reciben más daño dormidos y el sueño se contagia.",
      },
      "sandman.b": {
        name: "Arena cegadora",
        desc: "Al despertar están débiles y lentos, y la arena se queda en el suelo.",
      },
    },
    talents: [
      at(0, 0, "claymore", learnSkillTalent(Vi, "claymore_trap")),
      at(
        1,
        0,
        "trap_count",
        onPath("claymore_trap.a", ic(sn("Más trampas", "claymore_trap", 1, 2, "trampa"), "ma_landmine")),
        "claymore",
      ),
      at(
        3,
        0,
        "trap_dur",
        onPath(
          "claymore_trap.a",
          sm(
            "Trampas duraderas",
            "wh_solidtrap",
            "claymore_trap",
            { duration: 0.1 },
            (t) => `Las trampas de Claymore Trap duran un ${10 * t}% más.`,
            3,
          ),
        ),
      ),
      at(
        6,
        0,
        "trap_cd",
        onPath("claymore_trap.a", ic(sc("Detonador", "claymore_trap", 0.06, 3), "wh_swifttrap")),
      ),
      at(
        9,
        0,
        "rearm",
        Fn(
          "claymore_trap.a",
          "Rearme",
          "ht_skidtrap",
          "trapRearm",
          "Cada trampa de Claymore Trap se vuelve a armar después de reventar: explota dos veces",
        ),
      ),
      at(
        1,
        1,
        "trap_research",
        onPath("claymore_trap.b", ic(sd("Trap Research", "claymore_trap", 0.08, 3), "wh_advanced_trap")),
        "claymore",
      ),
      at(
        3,
        1,
        "trap_area",
        onPath("claymore_trap.b", ic(sa("Carga explosiva", "claymore_trap", 0.1, 3), "ht_blastmine")),
      ),
      at(
        6,
        1,
        "fire_trap",
        onPath(
          "claymore_trap.b",
          ic(
            sh(
              "Trampa de fuego",
              "claymore_trap",
              (t) => ({ poison: 3 * t }),
              (t) => `Claymore Trap deja ardiendo: +${3 * Math.max(1, t)} de daño por segundo durante 3 s.`,
              2,
            ),
            "wh_flametrap",
          ),
        ),
      ),
      at(
        9,
        1,
        "big_charge",
        Fn(
          "claymore_trap.b",
          "Blast Mine",
          "ht_landmine",
          "bigCharge",
          `Claymore Trap deja una sola trampa: hace ${P5} veces el daño, en un ${pctComma(k5 - 1)} más de área, y lanza lejos a todos`,
        ),
      ),
      at(0, 2, "camouflage", st("Mimetismo", "ra_maizetrap", damageReductionBonus(0.01), 5)),
      at(1, 2, "silent_step", st("Paso silencioso", "wh_wild_walk", moveSpeedBonus(0.015), 5)),
      at(2, 2, "trapper", st("Maestro trampero", "ra_cobalttrap", areaBonus(0.02), 5)),
      at(4, 2, "ambush", st("Al acecho", "ht_talkiebox", rc(0.5), 5)),
      at(5, 2, "survival", st("Instinto de supervivencia", "dr_nature_shield", Cs(0.02), 5)),
      at(7, 2, "ambusher", st("Emboscada", "su_hide", critDamageBonus(0.06), 5)),
      at(8, 2, "steady_hand", st("Mano firme", "dr_nature_logic", critBonus(0.01), 5)),
      at(3, 3, "sandman", learnSkillTalent(Vi, "sandman")),
      at(
        4,
        3,
        "sleep_extra",
        onPath(
          "sandman.a",
          scaledStatTalent(
            "Sueño pesado",
            "ht_removetrap",
            "sleepExtra",
            0.3,
            (t) => `Sandman duerme ${Jo(t)} s más`,
            3,
          ),
        ),
        "sandman",
      ),
      at(
        6,
        3,
        "nightmare",
        onPath(
          "sandman.a",
          scaledStatTalent(
            "Pesadilla",
            "ht_poisonslow",
            "sleepVuln",
            0.05,
            (t) => `Los enemigos aturdidos o dormidos reciben un ${pctComma(t)} más de daño`,
            3,
          ),
        ),
      ),
      at(
        7,
        3,
        "sand_cd",
        onPath("sandman.a", ic(sc("Arena rápida", "sandman", 0.06, 2), "wh_deepblindtrap")),
      ),
      at(
        9,
        3,
        "sleep_spread",
        Fn(
          "sandman.a",
          "Sueño contagioso",
          "dr_truth_of_ice",
          "sleepSpread",
          `Al matar a un enemigo dormido, los de alrededor se duermen ${Jo(F5)} s`,
        ),
      ),
      at(
        4,
        4,
        "sand_area",
        onPath("sandman.b", ic(sa("Tormenta de arena", "sandman", 0.1, 3), "ma_sandman")),
        "sandman",
      ),
      at(
        6,
        4,
        "sand_weaken",
        onPath(
          "sandman.b",
          scaledStatTalent(
            "Arena en los ojos",
            "dr_earth_flower",
            "sandWeaken",
            0.06,
            (t) => `Los que duerme Sandman hacen un ${pctComma(t)} menos de daño durante 4 s al despertar`,
            3,
          ),
        ),
      ),
      at(
        7,
        4,
        "sand_slow",
        onPath(
          "sandman.b",
          scaledStatTalent(
            "Arena pesada",
            "dr_around_flower",
            "sandSlow",
            0.6,
            (t) => `Los que duerme Sandman van lentos ${Jo(t)} s al despertar`,
            3,
          ),
        ),
      ),
      at(
        9,
        4,
        "sand_field",
        Fn(
          "sandman.b",
          "Arena en el suelo",
          "dr_truth_of_earth",
          "sandField",
          `Sandman deja la arena en el suelo ${T5} s: los que la pisan van lentos y hacen menos daño`,
        ),
      ),
    ],
  },
  {
    name: "Caza mayor",
    icon: "ra_wugmastery",
    desc: "Beast Strafing y Phantasmic Arrow: flechas para las presas grandes.",
    paths: {
      "beast_strafing.a": {
        name: "Ráfaga",
        desc: "Más flechas, más a menudo, hasta que cada disparo sale dos veces.",
      },
      "beast_strafing.b": {
        name: "Disparo pesado",
        desc: "Flechas que lo atraviesan todo y hacen mucho más a jefes y élites.",
      },
      "phantasmic_arrow.a": {
        name: "Lanza espectral",
        desc: "Una flecha más grande que aturde y deja una estela que sigue haciendo daño.",
      },
      "phantasmic_arrow.b": {
        name: "Tiro de gracia",
        desc: "Más daño y críticos, y remata a los que deja con poca vida.",
      },
    },
    talents: [
      at(0, 0, "beast_strafing", learnSkillTalent(Vi, "beast_strafing")),
      at(
        1,
        0,
        "strafe_count",
        onPath("beast_strafing.a", ic(sn("Tercera flecha", "beast_strafing", 1, 2, "flecha"), "ma_shower")),
        "beast_strafing",
      ),
      at(
        3,
        0,
        "strafe_cd",
        onPath("beast_strafing.a", ic(sc("Recarga de cazador", "beast_strafing", 0.06, 3), "dr_wind_bomb")),
      ),
      at(
        6,
        0,
        "blood_trail",
        onPath(
          "beast_strafing.a",
          ic(
            sh(
              "Rastro de sangre",
              "beast_strafing",
              (t) => ({ bleed: 0.15 * t }),
              (t) => `Beast Strafing hace sangrar un ${15 * Math.max(1, t)}% de su daño en 3 s.`,
              3,
            ),
            "dr_cruel_bite",
          ),
        ),
      ),
      at(
        9,
        0,
        "double_volley",
        onPath(
          "beast_strafing.a",
          sm(
            "Dos andanadas",
            "su_scratch",
            "beast_strafing",
            { double: 1 },
            () => "Beast Strafing sale siempre dos veces seguidas.",
            1,
          ),
        ),
      ),
      at(
        1,
        1,
        "strafe_dmg",
        onPath("beast_strafing.b", ic(sd("Flechas de caza", "beast_strafing", 0.08, 3), "ma_sharpshooting")),
        "beast_strafing",
      ),
      at(
        3,
        1,
        "strafe_pierce",
        onPath("beast_strafing.b", ic(sp("Puntas perforantes", "beast_strafing", 2), "wh_crescive_bolt")),
      ),
      at(
        6,
        1,
        "steel_tip",
        onPath(
          "beast_strafing.b",
          ic(
            sh(
              "Punta de acero",
              "beast_strafing",
              (t) => ({ mark: 0.04 * t, markTime: 4 }),
              (t) => `Los que alcanza Beast Strafing reciben un +${4 * Math.max(1, t)}% de daño durante 4 s.`,
              3,
            ),
            "dr_nomercy_claw",
          ),
        ),
      ),
      at(
        9,
        1,
        "heavy_shot",
        Fn(
          "beast_strafing.b",
          "Flecha de caza mayor",
          "dr_enrage_wolf",
          "heavyShot",
          `El daño extra de Beast Strafing a jefes y élites pasa de ${pctComma(hf)} a ${pctComma(hf + R5)}`,
        ),
      ),
      at(0, 2, "beast_bane", st("Beast Bane", "ra_wugstrike", bossUndeadBonus(0.03), 5)),
      at(1, 2, "bite", st("Mordisco", "ra_wugbite", critDamageBonus(0.08), 5)),
      at(2, 2, "longbow", wpn(ic(sd("Arco largo", BASIC, 0.05, 5), "rs_b_bow"), ["활"])),
      at(4, 2, "tailwind", st("Viento a favor", "dr_cutting_wind", projSpeedBonus(0.04), 5)),
      at(5, 2, "tension", st("Tensión", "dr_hunger", hasteBonus(0.02), 5)),
      at(7, 2, "instinct", st("Instinto", "dr_wereraptor", critBonus(0.01), 5)),
      at(8, 2, "beast_hunter", st("Cazador de bestias", "ra_magentatrap", doubleCastBonus(0.02), 5)),
      at(3, 3, "phantasmic", learnSkillTalent(Vi, "phantasmic_arrow")),
      at(
        4,
        3,
        "phantasm_size",
        onPath(
          "phantasmic_arrow.a",
          sm(
            "Flecha gigante",
            "ra_iceboundtrap",
            "phantasmic_arrow",
            { area: 0.12 },
            (t) => `Phantasmic Arrow es un ${12 * t}% más grande.`,
            3,
          ),
        ),
        "phantasmic",
      ),
      at(
        6,
        3,
        "phantasm_stun",
        onPath(
          "phantasmic_arrow.a",
          ic(
            sh(
              "Impacto fantasma",
              "phantasmic_arrow",
              talentKit.stunHit(0.08),
              (t) => `Phantasmic Arrow aturde con un ${8 * Math.max(1, t)}% de probabilidad.`,
              3,
            ),
            "ra_erectricshork",
          ),
        ),
      ),
      at(
        7,
        3,
        "phantasm_cd",
        onPath(
          "phantasmic_arrow.a",
          ic(sc("Recarga espectral", "phantasmic_arrow", 0.06, 2), "dr_ice_cloud"),
        ),
      ),
      at(
        9,
        3,
        "ghost_trail",
        Fn(
          "phantasmic_arrow.a",
          "Estela fantasma",
          "dr_ice_totem",
          "ghostTrail",
          `Los que atraviesa Phantasmic Arrow vuelven a recibir un ${pctComma(q5)} del golpe en ${L5} s`,
        ),
      ),
      at(
        4,
        4,
        "phantasm_dmg",
        onPath(
          "phantasmic_arrow.b",
          ic(sd("Flecha espectral", "phantasmic_arrow", 0.08, 3), "dr_flicking_tonado"),
        ),
        "phantasmic",
      ),
      at(
        6,
        4,
        "execute",
        onPath(
          "phantasmic_arrow.b",
          scaledStatTalent(
            "Remate",
            "dr_blood_howling",
            "executeLow",
            0.05,
            (t) =>
              `Haces un ${pctComma(t)} más de daño a los enemigos por debajo del ${pctComma(z5)} de vida`,
            3,
          ),
        ),
      ),
      at(
        7,
        4,
        "mortal_aim",
        onPath(
          "phantasmic_arrow.b",
          ic(
            sh(
              "Puntería mortal",
              "phantasmic_arrow",
              (t) => ({ critDmg: 0.1 * t }),
              (t) => `Los críticos de Phantasmic Arrow hacen un +${10 * Math.max(1, t)}% de daño.`,
              3,
            ),
            "ma_skidtrap",
          ),
        ),
      ),
      at(
        9,
        4,
        "coup_de_grace",
        Fn(
          "phantasmic_arrow.b",
          "Disparo de gracia",
          "ra_wugdash",
          "coupDeGrace",
          `Phantasmic Arrow remata a los enemigos que no son jefes y se quedan por debajo del ${pctComma(D5)} de vida`,
        ),
      ),
    ],
  },
]);
