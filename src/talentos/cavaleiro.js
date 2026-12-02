import { Container } from "../../vendor/pixi/pixi-n177.js";
import { assets } from "../motor/recursos.js";
import { SheetSprite, yl } from "../motor/sprite-animado.js";
import { r1 } from "../efeitos/circulos-magicos.js";
import { Zu } from "../efeitos/sombra.js";
import { extStat, hooks } from "../efeitos/escudos-e-faiscas.js";
import { vecLength } from "../entidades/atores.js";
import { burstParticles, fxTexture, hitSpark } from "../dados/atributos.js";
import { YT_2 as YT, fc } from "../habilidades/vending-e-classes-extras.js";

const pctComma = (t) => `${String(Math.round(t * 1e3) / 10).replace(".", ",")}%`;
const Jo = (t) => String(Math.round(t * 10) / 10).replace(".", ",");
function scaledDmg(t, e, a) {
  return a * (1 + e.mod(t).dmg);
}
function Wo(t, e, a = {}) {
  const hit = e.mod(t).hit,
    s = { ...hit, ...a, src: e.id, power: e.power(t), poisonX: e.poisonX(t) };
  for (const [key, value] of Object.entries(hit)) {
    if (typeof value == "number" && typeof a[key] == "number") {
      s[key] = value + a[key];
    }
  }
  return s;
}
function JK(t, e) {
  const player = t.player;
  return (
    t
      .enemiesInRadius(player.x, player.y, e)
      .filter((o) => !o.dead)
      .sort((o, s) => +!!s.def.boss - +!!o.def.boss || +!!s.elite - +!!o.elite || s.hp - o.hp)[0] ?? null
  );
}
function Wr(game, e, a, o, s, n, r, i, l = 0.3) {
  const d = s * 1e3;
  game.addFx(Zu(game, e, a, o, d, r, l));
  r1(game, { x: e, y: a }, o, 0.92, r[0], d, 0.5);
  for (let c = 1; c * n <= s + 1e-6; c++)
    game.schedule(c * n, () => {
      const player = game.player;
      i(game.enemiesInRadius(e, a, o), vecLength(player.x - e, player.y - a) <= o);
    });
}
function i5(game, e) {
  const sheetSprite = new SheetSprite(assets.sheet(e.sheet), "idle");
  sheetSprite.anchor.set(0.5, 1);
  sheetSprite.scale.set(e.scale ?? 1);
  const container = new Container();
  container.addChild(sheetSprite);
  const s = { x: e.x, y: e.y, alive: true };
  let n = 0,
    r = 0.4,
    i = 0,
    l = null;
  const d = {
    view: container,
    anchor: s,
    upright: true,
    update(c) {
      const u = c / 1e3;
      n += u;
      sheetSprite.update(c);
      const player = game.player;
      if (l && (i -= u) > 0) {
        s.x += (l.x - s.x) * Math.min(1, u * 14);
        s.y += (l.y - s.y) * Math.min(1, u * 14);
      } else if (e.follow) {
        l = null;
        const h = player.x - 40,
          p = player.y + 18;
        if (vecLength(h - s.x, p - s.y) > 4) {
          s.x += (h - s.x) * Math.min(1, u * 4);
          s.y += (p - s.y) * Math.min(1, u * 4);
          sheetSprite.play("walk");
          sheetSprite.dir = yl(h - s.x, p - s.y);
        } else {
          sheetSprite.play("idle");
        }
      }
      if ((r -= u) <= 0 && !player.dead) {
        const h = game
          .enemiesInRadius(s.x, s.y, e.range)
          .filter((p) => !p.dead)
          .sort((p, f) => vecLength(p.x - s.x, p.y - s.y) - vecLength(f.x - s.x, f.y - s.y))[0];
        if (h) {
          r = e.every;
          sheetSprite.dir = yl(h.x - s.x, h.y - s.y);
          sheetSprite.play("attack", false, true);
          if (e.dash) {
            l = { x: h.x, y: h.y };
            i = 0.25;
          }
          game.schedule(e.dash ? 0.12 : 0.2, () => !h.dead && e.hit(h, s));
        } else {
          r = 0.2;
        }
      }
      if (sheetSprite.finished) {
        sheetSprite.play("idle");
      }
      if (n > e.life - 0.4) {
        sheetSprite.alpha = Math.max(0, (e.life - n) / 0.4);
      }
      return n < e.life ? false : ((s.alive = false), true);
    },
  };
  game.addFx(d);
  game.addFx(burstParticles(e.x, e.y, fxTexture("tex_pok3"), 8, 14221264, 600, 64, 0.4));
  return s;
}
const SC = 0.35;
const QK = 46;
const l5 = 1.2;
const us = {
  ride: "pecoRide",
  trample: "pecoTrample",
  trampleKnock: "pecoTrampleKnock",
  trampleMark: "pecoTrampleMark",
  gallop: "pecoGallop",
  war: "pecoWar",
  riposte: "riposte",
};
const wC = 0.3;
function d5(t, e) {
  return {
    name: t,
    icon: e,
    maxRank: 1,
    stat: (a) => {
      a.ext[us.ride] = 1;
      a.speedMult += wC;
    },
    desc: () =>
      `Montas tu Peco Peco: vas un ${pctComma(wC)} más rápido y se activan los talentos de tu montura (pisotón, galope...).`,
  };
}
YT("peco", "Peco Peco", "kn_riding", "Tu montura: pisotea a los enemigos al cabalgar entre ellos.");
const c5 = (t) =>
  `Al cabalgar, tu Peco pisotea a los enemigos que tienes debajo: ${Jo(t)} de daño por segundo (crece con el ATK cuerpo a cuerpo)`;
const ZK = (t) => `Los enemigos pisoteados reciben un ${pctComma(t)} más de daño durante 3 s`;
const u5 = (t) => `Tras ${Jo(l5)} s cabalgando sin parar, +${pctComma(t)} de daño`;
const e$ = (t) => `Al recibir un golpe, tus ataques básicos hacen +${pctComma(t)} de daño durante 3 s`;
hooks.tick.push((t, e) => {
  const player = t.player;
  t.ext.rideT = player.moving ? (t.ext.rideT ?? 0) + e : 0;
  const o = extStat(t, us.trample);
  if (
    !o ||
    !player.moving ||
    !extStat(t, us.ride) ||
    ((t.ext.trampleT = (t.ext.trampleT ?? 0) - e), t.ext.trampleT > 0)
  )
    return;
  t.ext.trampleT = SC;
  const s = o * SC * (1 + extStat(t, us.war)) * t.stats.powerMelee,
    n = extStat(t, us.trampleKnock),
    r = extStat(t, us.trampleMark);
  for (const i of t.enemiesInRadius(player.x, player.y, QK))
    t.damageEnemy(i, s, {
      src: "peco",
      part: "Pisotón",
      knock: n,
      fromX: player.x,
      fromY: player.y,
      ...(r ? { mark: r, markTime: 3 } : {}),
      hitFx: (l, d) => hitSpark(l, d, 10, 0.6),
      sounds: ["hit_fist1", "hit_fist2"],
    });
});
hooks.damageMult.push((t, e, a) => {
  let o = 1;
  const s = extStat(t, us.gallop);
  if (s && extStat(t, us.ride) && (t.ext.rideT ?? 0) >= l5) {
    o *= 1 + s;
  }
  const n = extStat(t, us.riposte);
  if (n && a.src && fc(a.src) && (t.ext.riposteUntil ?? 0) > t.time) {
    o *= 1 + n;
  }
  return o;
});
hooks.hurt.push((t, e) => (extStat(t, us.riposte) && (t.ext.riposteUntil = t.time + 3), e));

export { JK, Jo as Jo_2, Wo as Wo_2, Wr, ZK as ZK_2, c5, d5, e$, i5, pctComma, scaledDmg, u5 as u5_2, us };
