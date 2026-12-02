import { audio } from "../motor/recursos.js";
import { PX_PER_METER } from "../motor/camera.js";
import { lightningStrike } from "../efeitos/raios-desenho.js";
import { YG, oP } from "../efeitos/moedas-e-sombras.js";
import { nextRandom } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { constant, scaleByLevel } from "../itens/qualidades.js";
import { TriggeredSkill } from "./tipo-zona.js";
import { effectAt } from "../dados/atributos.js";
import { Zw_2 as Zw, fk, gk } from "../regras/melhorias.js";
import { SKILLS, defineWeaponSkill } from "./registro.js";
import { skillState } from "./novico.js";

const un = {
  dmg: 60,
  dist: 280,
  ms: 260,
  width: 75,
  knock: 300,
  range: 260,
  stunR: 3 * PX_PER_METER,
  stun: 1,
};
const UT = 1;
function V9(t) {
  var o;
  let weapon = t.weapons.find((weapon2) => weapon2.id === "cart_revolution");
  if (!weapon) {
    if (((o = skillState().spareCart) == null ? undefined : o.g) !== t) {
      skillState().spareCart = { g: t, w: SKILLS.cart_revolution.create() };
    }
    weapon = skillState().spareCart.w;
  }
  const a = weapon.aim(t);
  if (a) {
    weapon.fireBoosted(t, a, UT);
  }
}
defineWeaponSkill(
  "cart_rush",
  "Cart Rush",
  "mc_cartrush",
  (t) =>
    t === 1
      ? `Cargas con el carro hacia donde vas, inmune al daño: arrollas a los que pillas y los apartas a los lados para abrirte paso. Al frenar aturdes ${un.stun} s a los que tienes a 3 m.`
      : "+20% daño.",
  (t) =>
    new TriggeredSkill(
      t,
      constant(7),
      (game, a, o) => {
        const player = game.player;
        if (!game.nearestEnemy(un.range)) return false;
        const n = vecLength(player.facingX, player.facingY) || 1,
          r = { x: player.facingX / n, y: player.facingY / n },
          i = o.mod(game),
          l = scaleByLevel(un.dmg, 0.2)(a) * (1 + i.dmg),
          d = un.dist * (1 + i.reach),
          bounds = game.bounds,
          set = new Set();
        let m = 0;
        const h = game.runItems.deityLevel("cart_rush") > 0,
          p = [];
        player.rush(un.ms);
        game.addBuff("immune", 1, un.ms / 1e3 + 0.1, o.id);
        let f = false;
        audio.play("ef_magnumbreak", 0.35, 2);
        game.addFx(
          YG(
            game,
            r,
            un.ms,
            (v) => {
              const g = d * (1 - (1 - v) * (1 - v)),
                b = g - m;
              m = g;
              const x = Math.min(bounds.x1, Math.max(bounds.x0, player.x + r.x * b)),
                y = Math.min(bounds.y1, Math.max(bounds.y0, player.y + r.y * b));
              [player.x, player.y] = game.walk ? game.walk.resolve(player.x, player.y, x, y) : [x, y];
              player.facingX = r.x;
              player.facingY = r.y;
              const M = [];
              for (const w of game.enemiesInRadius(player.x + r.x * 20, player.y + r.y * 20, un.width)) {
                if (set.has(w)) continue;
                set.add(w);
                const C =
                    Math.sign(r.x * (w.y - player.y) - r.y * (w.x - player.x)) ||
                    (nextRandom() < 0.5 ? -1 : 1),
                  E = -r.y * C,
                  A = r.x * C;
                game.damageEnemy(w, l, {
                  ...i.hit,
                  knock: un.knock + (i.hit.knock ?? 0),
                  fromX: w.x - E * 10,
                  fromY: w.y - A * 10,
                });
                M.push({ e: w, ux: E, uy: A });
              }
              if ((M.length && audio.play("ef_hit2", 0.4, 3), h)) {
                const w = p[p.length - 1];
                if (!w || vecLength(w.x - player.x, w.y - player.y) > 22) {
                  p.push({ x: player.x, y: player.y });
                }
                if (v >= 1) {
                  U9(game, l, r, p);
                }
              }
              if (v >= 1 && !f) {
                f = true;
                for (const C of game.enemiesInRadius(player.x, player.y, un.stunR))
                  game.applyStatus(C, { stun: un.stun });
                game.addFx(lightningStrike(game, player.x, player.y, un.stunR));
                const rushCart = game.stats.ext.rushCart ?? 0;
                if (rushCart > 0 && nextRandom() < rushCart) {
                  V9(game);
                }
              }
              return M;
            },
            h,
          ),
        );
        return true;
      },
      ["dmg", "cd", "reach"],
    ),
);
function U9(game, e, a, o) {
  const player = game.player,
    n = player.x + a.x * 34,
    r = player.y + a.y * 34;
  for (const d of game.enemiesInRadius(n, r, Zw))
    game.damageEnemy(d, e * fk, { src: "cart_rush", part: "Estampida", knock: 280, fromX: n, fromY: r });
  const i = effectAt("str_cartrevolution", n, r, 0.9, 0);
  if (i) {
    game.addFx(i);
  }
  game.addFx(lightningStrike(game, n, r, Zw));
  game.shake(0.16, 5);
  audio.play("ef_magnumbreak", 0.45, 2);
  const l = [...o];
  game.addFx(
    oP(game, l, gk * 1e3, () => {
      for (const d of l)
        for (const c of game.enemiesInRadius(d.x, d.y, 34)) {
          if (!c.def.boss) {
            c.slowUntil = Math.max(c.slowUntil, game.time + 0.25);
          }
        }
    }),
  );
}

export { UT as UT_2 };
