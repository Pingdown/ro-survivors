import { PX_PER_METER } from "../motor/camera.js";
import { extStat, hooks } from "./escudos-e-faiscas.js";
import { $k, C7, Yk, eT } from "../habilidades/parametros.js";
import { $W, HW, OW, VW, Vu_2 as Vu, YW, _M, _T_2 as _T, on, xT_2 as xT, yT } from "./sagrado.js";

let my = null;
hooks.damageMult.push((t, e, a) => {
  var i;
  let o = 1;
  const src = a.src;
  if (!src) return o;
  const n = Vu.get(e),
    r = !!n && n.until > t.time;
  if (r && ((i = t.weapons.find((weapon) => weapon.id === src)) == null ? undefined : i.element) === "holy") {
    o *= 1 + n.value;
  }
  if (r && src === "holy_light") {
    o *= 1 + extStat(t, "lexAeterna");
  }
  if ($W.includes(src) && e.slowUntil > t.time) {
    o *= 1 + _T + extStat(t, "purify");
  } else {
    if (src === t.basicAttack && e.slowUntil > t.time && extStat(t, "purify") > 0) {
      o *= 1 + extStat(t, "purify");
    }
  }
  if (src === t.basicAttack && !a.part && t.buffValue("fervor") > 0 && t.spendBuff("fervor")) {
    o *= 1 + xT;
    my = e;
    HW(t, e.x, e.y);
  }
  return o;
});
hooks.hit.push((game, e, a) => {
  if (my !== e) return;
  my = null;
  const o = _M.m * PX_PER_METER * game.stats.areaMult;
  game.addFx(on(game, e.x, e.y, o, 16773824, 16758858, 300));
  for (const i of game.enemiesInRadius(e.x, e.y, o)) {
    if (i !== e) {
      game.damageEnemy(i, a * _M.pct, {
        src: game.basicAttack,
        part: "Onda sagrada",
        knock: 60,
        fromX: e.x,
        fromY: e.y,
        final: true,
      });
    }
  }
  for (const i of YW) i(game, e, a);
  const s = game.runItems.deityLevel("holy_smite");
  if (!s) return;
  const n = e.x,
    r = e.y;
  game.schedule(0.08, () => {
    VW(game, n, r);
    if (!e.dead) {
      game.damageEnemy(e, a * eT(s), {
        src: "holy_smite",
        part: "Duple Light",
        fromX: n,
        fromY: r,
        final: true,
        bossTaken: true,
      });
    }
  });
});
hooks.kill.push((t, e) => {
  const a = Vu.get(e);
  if (!a || a.until <= t.time || a.burst <= 0) return;
  Vu.delete(e);
  const o = C7 * t.stats.areaMult,
    s = e.x,
    n = e.y;
  t.schedule(0.12, () => {
    OW(t, s, n, o);
    let r = 0;
    for (const i of t.enemiesInRadius(s, n, o))
      if (
        !(i === e || i.dead || i.hp <= 0) &&
        (yT(t, i, a.value, 2, a.burst * Yk),
        t.damageEnemy(i, a.burst, {
          src: "signum_crucis",
          part: "Oratio",
          fromX: s,
          fromY: n,
          knock: 60,
          final: true,
        }),
        ++r >= $k)
      )
        break;
  });
});
const Qi = { pct: 0.01, below: 0.8, secs: 10 };
const ST = 3.5;
const wT = 40;
const MT = 0.5;
const CT = {
  provoke: [
    { key: "mark", label: "Daño extra que reciben", base: 0.2, step: 0.05, fmt: "pct" },
    { key: "markTime", label: "Duración de la provocación", base: 5, step: 1, max: 15, fmt: "s" },
  ],
  demoralizing_shout: [
    { key: "weaken", label: "Daño que pierden", base: 0.2, step: 0.02, max: 0.4, fmt: "pct" },
  ],
  endure: [
    { key: "reduction", label: "Reducción de daño del buff", base: 0.24, step: 0.04, max: MT, fmt: "pct" },
  ],
  hp_recovery: [
    {
      key: "heal",
      label: "Vida máxima por segundo",
      base: Qi.pct,
      step: 0.001,
      byRarity: [1, 2, 3, 4, 5],
      fmt: "pct",
    },
  ],
  frost_diver: [{ key: "freeze", label: "Congelación", base: 2.25, step: 0.3, fmt: "s" }],
  double_strafe: [
    {
      key: "stormChance",
      label: "Probabilidad extra de salva",
      base: 0,
      step: 0.001,
      byRarity: [4, 9, 15, 20, 20],
      max: 0.4,
      fmt: "pct",
      when: (t) => t.stats.strafeOnCrit > 0,
    },
    {
      key: "stormDmg",
      label: "Daño extra de la salva",
      base: 0,
      step: 1 / 300,
      byRarity: [30, 40, 50, 60, 60],
      fmt: "pct",
      when: (t) => t.stats.strafeOnCrit > 0,
    },
  ],
  mammonite: [
    {
      key: "maxSplash",
      label: "Daño de la salpicadura",
      base: 0.15,
      step: 1 / 600,
      byRarity: [30, 40, 50, 60, 60],
      fmt: "pct",
      when: (t) => {
        var e;
        return (((e = t.skillMod("mammonite").hit) == null ? undefined : e.zenyCost) ?? 0) > 0;
      },
    },
  ],
  concentration: [
    {
      key: "agiDex",
      label: "AGI y DEX del buff",
      base: 0.12,
      step: 0.02,
      byRarity: [1, 2, 3, 4, 5],
      fmt: "pct",
    },
  ],
  heal: [{ key: "heal", label: "Curación", base: 13, step: 4, fmt: "n" }],
  decrease_agi: [{ key: "slow", label: "Ralentización", base: 2.4, step: 0.4, fmt: "s" }],
  signum_crucis: [
    { key: "holy", label: "Daño sagrado extra que reciben", base: 0.2, step: 0.04, fmt: "pct" },
  ],
  aqua_benedicta: [{ key: "heal", label: "Curación por segundo", base: 6, step: 1.5, fmt: "n" }],
  blessing: [
    { key: "dmg", label: "Daño del buff", base: 0.12, step: 0.02, fmt: "pct" },
    { key: "cast", label: "Rapidez de casteo del buff", base: 0.2, step: 0.04, fmt: "pct" },
  ],
  holy_smite: [
    { key: "fervor", label: "Ataques básicos bendecidos", base: 8, step: 1, max: 15, fmt: "n", int: true },
  ],
  envenom: [{ key: "poison", label: "Daño del veneno", base: 1, step: 0.2, fmt: "pct" }],
  sand_attack: [{ key: "blind", label: "Ceguera", base: 2.3, step: 0.3, fmt: "s" }],
  poison_bomb: [{ key: "poison", label: "Daño del veneno", base: 1, step: 0.2, fmt: "pct" }],
  shadowstep: [
    { key: "stun", label: "Aturdimiento", base: 1.5, step: 0.2, fmt: "s" },
    {
      key: "flee",
      label: "Flee del buff",
      base: 0.15,
      step: 0.01,
      byRarity: [1, 2, 3, 4, 5],
      max: 0.6,
      fmt: "pct",
    },
  ],
  throw_stone: [{ key: "stun", label: "Aturdimiento", base: 1.15, step: 0.2, fmt: "s" }],
  hiding: [{ key: "dmg", label: "Daño al salir", base: 0.1, step: 0.02, fmt: "pct" }],
  heel_drop: [{ key: "stun", label: "Aturdimiento", base: 1.15, step: 0.2, fmt: "s" }],
  sprint: [{ key: "speed", label: "Velocidad del buff", base: 0.35, step: 0.05, fmt: "pct" }],
  vending: [
    { key: "secs", label: "Tiempo plantada", base: ST, step: 0.05, byRarity: [2, 3, 4, 5, 6], fmt: "s" },
    { key: "lure", label: "Monstruos atraídos", base: wT, step: 1, byRarity: [5, 7, 10, 12, 15], fmt: "n" },
  ],
};

export { CT, MT, Qi, ST, wT };
