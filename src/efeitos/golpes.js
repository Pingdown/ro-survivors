import { pw } from "../../vendor/pixi/text.js";
import { BN } from "./sino.js";
import { Bh, HIT_SLOP, addFxIf, ei, groundTelegraph, id, impactFx, nO, oi } from "./brilhos.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { audio } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { detAtan2, detCos, detSin } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { IJ, fxSprite } from "../habilidades/tipo-zeny.js";
import { effectAt } from "../dados/atributos.js";

function g1(a, e, t, s, n, o, i) {
  a.firePatch(t, s, { r: n, duration: o * 1e3, warn: true });
  for (let r = 1; r <= Math.floor(o / 0.5); r++)
    a.schedule(0.15 + r * 0.5, () => {
      if (!e.dead && !a.player.dead && vecLength(a.player.x - t, a.player.y - s) < n + HIT_SLOP) {
        monsterHitPlayer(a, e, i);
      }
    });
}
function qf(game, e, t) {
  const s = new pw({
    text: `${translate(e.def.name)}: ${translate(t)}!!`,
    style: {
      fontFamily: "Nunito, Segoe UI, sans-serif",
      fontSize: 13,
      fontWeight: "800",
      fill: 16777215,
      stroke: { color: 4860450, width: 3 },
    },
    resolution: 2,
  });
  s.anchor.set(0.5, 1);
  const container = new Container();
  container.addChild(s);
  let o = 0;
  game.addFx(
    {
      view: container,
      upright: true,
      lift: (e.sprite.height || 100) + 28,
      anchor: {
        get x() {
          return e.x;
        },
        get y() {
          return e.y;
        },
      },
      update(r) {
        o += r;
        container.alpha = o < 1400 ? 1 : Math.max(0, 1 - (o - 1400) / 300);
        return o >= 1700 || e.dead;
      },
    },
    true,
  );
  const i = Object.values(e.sprite.sheet.action("attack").sounds)[0];
  if (i) {
    audio.play(i, 0.45, 2);
  }
}
const lO = {
  dancing_dragon: 1.5,
  live_peach_tree: 1.5,
  wanderer: 1.5,
  wooden_golem: 1.5,
  rice_cake_boy: 1.5,
  spring_rabbit: 1.5,
  bacsojin: 1.5,
  dark_snake_lord: 1.5,
};
function monsterHitPlayer(game, e, t) {
  if (e.def.t3) return ti(game, e, t);
  game.hurtPlayer(e.damage * t * (lO[e.def.id] ?? 1), e);
}
function ti(game, e, t) {
  if (!((B2.get(e) ?? -1) > game.time)) {
    B2.set(e, game.time + cO);
    game.hurtPlayer(game.stats.maxHp * t, e, true);
  }
}
const B2 = new WeakMap();
const cO = 3;
function faceToward(a, e, t) {
  a.face(e - a.x || 0.01, t - a.y);
}
function Na(a, e, t, s = "dust") {
  return (game, o, i) => {
    const { x: r, y: l } = i.aim(),
      c = o.x,
      u = o.y,
      h = Math.min(420, e * 0.45);
    faceToward(o, r, l);
    groundTelegraph(
      game,
      o,
      { kind: "circle", x: r, y: l, r: a },
      e,
      () => monsterHitPlayer(game, o, t),
      () => impactFx(game, s, r, l, a),
    );
    let m = 0;
    game.addFx({
      view: new Container(),
      update(f) {
        if (o.dead) {
          o.sprite.y = 0;
          return true;
        }
        m += f;
        const g = (m - (e - h)) / h;
        if (g <= 0) return false;
        const y = Math.min(1, g);
        o.x = c + (r - c) * y;
        o.y = u + (l - u) * y;
        o.sprite.y = -detSin(y * Math.PI) * 110;
        return y < 1 ? false : ((o.sprite.y = 0), o.setState("attack"), true);
      },
    });
    return e / 1e3 + 0.3;
  };
}
function Qa(a, e, t, s, n = "dust", o = {}) {
  const { trailFire } = o;
  return (game, l, c) => {
    const u = c.aim(),
      h = detAtan2(u.y - l.y, u.x - l.x),
      m = l.x,
      f = l.y;
    faceToward(l, u.x, u.y);
    const g = 280;
    groundTelegraph(
      game,
      l,
      { kind: "line", x: m, y: f, ang: h, len: a, w: e },
      t,
      () => monsterHitPlayer(game, l, s),
      () => {
        let y = 0,
          p = 0;
        const b = Math.max(2, Math.round(a / (e * 1.6)));
        l.setState("attack");
        if (o.streak) {
          game.fx3d(m, f, new oi({ len: a, w: e, angle: h, reveal: g, fade: 900 }));
        }
        game.addFx({
          view: new Container(),
          update(v) {
            if (l.dead) return true;
            y += v;
            const x = Math.min(1, y / g),
              k = m + detCos(h) * a * x,
              M = f + detSin(h) * a * x;
            for (
              [l.x, l.y] = game.walk ? game.walk.resolve(l.x, l.y, k, M) : [k, M];
              p < b && x >= (p + 0.5) / b;
            ) {
              p++;
              impactFx(game, n, l.x, l.y, e * 0.5, p > 1);
              if (trailFire) {
                g1(game, l, l.x, l.y, e * 0.55, trailFire.secs, trailFire.mult);
              }
            }
            return !(x < 1);
          },
        });
      },
    );
    return (t + g) / 1e3 + 0.2;
  };
}
function dO(a, e, t, s, n, o, i) {
  return (game, l, c) => {
    let u = a;
    const h = c.aim(),
      m = detAtan2(h.y - l.y, h.x - l.x),
      f = c.rnd() < 0.5 ? -1 : 1,
      g = [l.x],
      y = [l.y],
      p = [];
    for (let k = 0; k < u * 2; k++) {
      const M = k >= u,
        E = M ? k - u : k,
        $ = m + (M ? Math.PI : 0) + t * (E % 2 === 0 ? f : -f);
      p.push($);
      g.push(g[k] + detCos($) * e);
      y.push(y[k] + detSin($) * e);
    }
    u *= 2;
    faceToward(l, g[1], y[1]);
    const b = n / 1e3 / u;
    for (let k = 0; k < u; k++) {
      const [M, E, $] = [g[k], y[k], p[k]];
      game.schedule(k * b, () => {
        if (!l.dead) {
          groundTelegraph(
            game,
            l,
            { kind: "line", x: M, y: E, ang: $, len: e, w: s },
            n + (k + 1) * o - k * b * 1e3,
            () => monsterHitPlayer(game, l, i),
            () => {
              game.fx3d(M, E, new oi({ len: e, w: s, angle: $, reveal: o, fade: 700, fire: true }));
              impactFx(game, "fire", g[k + 1], y[k + 1], s * 0.7, k > 0);
            },
          );
        }
      });
    }
    let v = -n,
      x = -1;
    game.addFx({
      view: new Container(),
      update(k) {
        if (l.dead) return true;
        if (((v += k), v < 0)) return false;
        const M = Math.min(u - 1, Math.floor(v / o));
        if (M !== x) {
          x = M;
          l.setState("attack");
          faceToward(l, g[M + 1], y[M + 1]);
        }
        const E = Math.min(1, (v - M * o) / o),
          $ = g[M] + (g[M + 1] - g[M]) * E,
          C = y[M] + (y[M + 1] - y[M]) * E;
        [l.x, l.y] = game.walk ? game.walk.resolve(l.x, l.y, $, C) : [$, C];
        return v >= u * o;
      },
    });
    return (n + u * o) / 1e3 + 0.3;
  };
}
function circleAttack(a, e, t, s = "dust") {
  return (n, o) => {
    const i = o.x,
      r = o.y;
    groundTelegraph(
      n,
      o,
      { kind: "circle", x: i, y: r, r: a },
      e,
      () => monsterHitPlayer(n, o, t),
      () => {
        o.setState("attack");
        impactFx(n, s, i, r, a);
      },
    );
    return e / 1e3 + 0.2;
  };
}
function wp(a, e, t, s = "dark") {
  return (game, i, r) => {
    game.addFx(fxSprite("fx_smoke", i.x, i.y, { add: false, scale: 0.9 * (i.def.scale ?? 1) }));
    let l = 0,
      c = false;
    game.addFx({
      view: new Container(),
      update(u) {
        if (i.dead) {
          i.sprite.alpha = 1;
          return true;
        }
        if (((l += u), !c)) {
          if (((i.sprite.alpha = Math.max(0, 1 - l / 320)), l < 320)) return false;
          const h = r.aim();
          let [m, f] = [h.x, h.y];
          for (let g = 0; g < 12; g++) {
            const y = r.rnd() * Math.PI * 2,
              p = 55 + r.rnd() * 30,
              b = h.x + detCos(y) * p,
              v = h.y + detSin(y) * p;
            if (!game.walk || (game.walk.walkable(b, v) && game.walk.reachable(b, v))) {
              [m, f] = [b, v];
              break;
            }
          }
          i.x = m;
          i.y = f;
          faceToward(i, h.x, h.y);
          c = true;
          l = 0;
          game.addFx(fxSprite("fx_smoke", m, f, { add: false, scale: 0.9 * (i.def.scale ?? 1) }));
          groundTelegraph(
            game,
            i,
            { kind: "circle", x: m, y: f, r: a },
            e,
            () => monsterHitPlayer(game, i, t),
            () => {
              i.setState("attack");
              impactFx(game, s, m, f, a);
            },
          );
          return false;
        }
        i.sprite.alpha = Math.min(1, l / 150);
        return l >= 150;
      },
    });
    return (320 + e) / 1e3 + 0.2;
  };
}
function Fy(a, e, t, s) {
  return (n, o) => {
    const i = o.x,
      r = o.y;
    a.forEach((l, c) => {
      const u = c === 0 ? 0 : a[c - 1];
      n.schedule(e * c, () => {
        if (!o.dead) {
          groundTelegraph(
            n,
            o,
            { kind: "ring", x: i, y: r, r0: u, r: l },
            t,
            () => monsterHitPlayer(n, o, s),
            () => {
              o.setState("attack");
              n.wave(i, r, { shape: "ring", inner: u, outer: l, duration: 800 });
              Bh(n, i, r, (u + l) / 2, Math.max(4, Math.round(l / 40)));
              audio.play("waves", 0.45, 2);
              n.shake(0.25, 4);
            },
          );
        }
      });
    });
    return (e * (a.length - 1) * 1e3 + t) / 1e3 + 0.3;
  };
}
function D2(a, e, t, s, n) {
  return (o, i, r) => {
    const l = i.x,
      c = i.y,
      u = (Math.PI * 2) / a,
      h = u / 4,
      m = r.aim(),
      f = detAtan2(m.y - c, m.x - l);
    faceToward(i, m.x, m.y);
    const g = (y) => {
      if (y >= t || i.dead) return;
      const p = f + (y % 2) * (u / 2);
      for (let b = 0; b < a; b++) {
        const v = p + b * u;
        groundTelegraph(
          o,
          i,
          { kind: "cone", x: l, y: c, ang: v, r: e, half: h },
          s,
          () => monsterHitPlayer(o, i, n),
          () => {
            o.wave(l, c, { shape: "cone", outer: e, half: h, angle: v, duration: 700 });
            Bh(o, l, c, e * 0.65, 2, v, h * 1.2);
            if (b === 0) {
              i.setState("attack");
              audio.play("waves", 0.45, 2);
              o.shake(0.2, 3);
              g(y + 1);
            }
          },
        );
      }
    };
    g(0);
    return (s * t) / 1e3 + 0.3;
  };
}
function summonAttack(a, e) {
  const t = (s, n) => {
    var o;
    n.setState("attack");
    if (!((o = s.coop) != null && o.replica)) {
      s.summon(a, n.x, n.y, e);
    }
    return 0.8;
  };
  ph.add(t);
  Dh.set(t, a);
  return t;
}
const ph = new WeakSet();
const UT = new WeakSet();
function hr(a) {
  UT.add(a);
  return a;
}
const Dh = new Map();
function _g(a, e) {
  Dh.set(a, e);
  return a;
}
function coneAttack(a, e, t, s, n = "slash") {
  return (game, i, r) => {
    const l = i.x,
      c = i.y,
      u = r.aim(),
      h = detAtan2(u.y - c, u.x - l);
    faceToward(i, u.x, u.y);
    groundTelegraph(
      game,
      i,
      { kind: "cone", x: l, y: c, ang: h, r: a, half: e },
      t,
      () => monsterHitPlayer(game, i, s),
      () => {
        if (
          (i.setState("attack"),
          n === "slash" && game.addFx(IJ(l, c, h, a, e, 16770768, 320)),
          n === "gold" && game.addFx(IJ(l, c, h, a, e, 16766314, 360)),
          n === "blaze")
        ) {
          game.fireWave(l, c, {
            shape: "cone",
            outer: a,
            half: e,
            angle: h,
            duration: 420,
            height: 85,
            linger: 800,
          });
          audio.play("ef_firehit", 0.45, 4);
          game.shake(0.2, 3);
          return;
        }
        if (n === "water") {
          game.wave(l, c, { shape: "cone", outer: a, half: e, angle: h, duration: 600, height: 55 });
          Bh(game, l + detCos(h) * a * 0.75, c + detSin(h) * a * 0.75, a * detSin(e) * 0.6, 2);
          audio.play("water_spray", 0.4, 3);
          return;
        }
        if (n === "sound") {
          game.addFx(IJ(l, c, h, a, e, 16773576, 420));
          audio.play("mc_loud", 0.4, 2);
          return;
        }
        const m = a * 0.6;
        impactFx(
          game,
          n,
          l + detCos(h) * m,
          c + detSin(h) * m,
          Math.max(a * 0.2, Math.min(a * 0.4, m * detSin(e))),
        );
      },
    );
    return t / 1e3 + 0.2;
  };
}
function uO(a, e, t, s, n = 26, o = 750) {
  return (i, r, l) => {
    const c = l.aim(),
      u = r.x,
      h = r.y,
      m = detAtan2(c.y - h, c.x - u);
    faceToward(r, c.x, c.y);
    groundTelegraph(
      i,
      r,
      { kind: "cone", x: u, y: h, ang: m, r: a, half: e },
      t,
      () => monsterHitPlayer(i, r, s),
      () => {
        r.setState("attack");
        audio.play("water_spray", 0.4, 3);
        for (let f = 0; f < n; f++)
          i.schedule(((f / n) * o) / 1e3, () => {
            if (r.dead) return;
            const g = m + (l.rnd() * 2 - 1) * e * 0.85,
              y = a * (0.45 + l.rnd() * 0.55),
              p = 9 + l.rnd() * 16;
            KT(
              i,
              u + detCos(g) * 24,
              h + detSin(g) * 24,
              u + detCos(g) * y,
              h + detSin(g) * y,
              p,
              240 + l.rnd() * 300,
            );
          });
      },
    );
    return (t + o) / 1e3 + 0.2;
  };
}
function KT(game, e, t, s, n, o, i) {
  const r = o > 18 ? () => addFxIf(game, effectAt("str_waterhit", s, n, o / 45)) : undefined;
  game.fx3d(e, t, new BN({ r: o, dx: s - e, dz: n - t, fly: i, height: o + 14, onPop: r }));
}
function Za(a, e, t, s, n, o, i) {
  return (r, l, c) => {
    for (let u = 0; u < a; u++)
      r.schedule(u * s, () => {
        if (l.dead) return;
        const h = c.rnd() * Math.PI * 2,
          m = u === 0 ? 0 : c.rnd() * n,
          f = c.aim(),
          g = f.x + detCos(h) * m,
          y = f.y + detSin(h) * m;
        groundTelegraph(
          r,
          l,
          { kind: "circle", x: g, y, r: e },
          t,
          () => monsterHitPlayer(r, l, o),
          () => impactFx(r, i, g, y, e),
        );
      });
    l.setState("attack");
    return 0.9;
  };
}
const hO = Math.PI * (3 - Math.sqrt(5));
function kp(a, e, t, s, n, o, i, r = 800, l = false) {
  return (u, h, m) => {
    const f = m.rnd() * Math.PI * 2;
    let g = null;
    for (let y = 0; y < a; y++)
      u.schedule(y * s, () => {
        if (h.dead) return;
        const p = l ? f + y * hO : m.rnd() * Math.PI * 2,
          b = y === 0 ? 0 : l ? n * Math.sqrt(y / (a - 1)) : m.rnd() * n,
          v = l ? (g ?? (g = m.aim())) : m.aim(),
          x = v.x + detCos(p) * b,
          k = v.y + detSin(p) * b,
          M = m.rnd() < 0.5 ? -1 : 1,
          [E, $, C] = [M * (90 + m.rnd() * 60), -30 - m.rnd() * 40, 280 + m.rnd() * 80];
        u.schedule(Math.max(0, t - 520) / 1e3, () => {
          if (!h.dead) {
            u.fireball(x, k, { duration: 520, dx: E, dz: $, height: C, size: r, purple: l });
          }
        });
        groundTelegraph(
          u,
          h,
          { kind: "circle", x, y: k, r: e },
          t,
          () => monsterHitPlayer(u, h, o),
          () => {
            if (l) return impactFx(u, "shaman", x, k, e, y > 0);
            impactFx(u, "blaze", x, k, e, y > 0);
            g1(u, h, x, k, e * 0.8, i, o * 0.2);
          },
        );
      });
    h.setState("attack");
    return 0.9;
  };
}
function N2(game, e, t) {
  impactFx(game, "dust", e.x, e.y, 70, true);
  let s = 0;
  game.addFx({
    view: new Container(),
    update(n) {
      s += n;
      const o = Math.min(1, s / t);
      return e.dead
        ? ((e.view.alpha = 1), (e.sprite.y = 0), true)
        : ((e.sprite.y = 34 * o), (e.view.alpha = 1 - o), o >= 1);
    },
  });
}
function xp(a, e, t, s, n = true) {
  return (game, l, c) => {
    const u = 450 + a * (t + 250);
    l.hiddenUntil = game.time + u / 1e3;
    N2(game, l, 450);
    audio.play("hammerfall", 0.35, 2);
    for (let h = 0; h < a; h++)
      game.schedule((450 + h * (t + 250)) / 1e3, () => {
        if (l.dead) return;
        const { x: m, y: f } = c.aim();
        if (n) {
          game.fx3d(m, f, new nO({ r: e, duration: t }));
        }
        groundTelegraph(
          game,
          l,
          { kind: "circle", x: m, y: f, r: e },
          t,
          () => monsterHitPlayer(game, l, s),
          () => {
            l.x = m;
            l.y = f;
            l.view.alpha = 1;
            l.sprite.y = 0;
            l.setState("attack");
            if (n) {
              impactFx(game, "gold", m, f, e);
            }
            impactFx(game, "dust", m, f, e * 0.8, n);
            if (h < a - 1) {
              N2(game, l, 250);
            } else {
              l.hiddenUntil = 0;
            }
          },
        );
      });
    return u / 1e3 + 0.3;
  };
}
function O2(a, e, t, s, n, o, i, r, l = false) {
  return (c, u, h) => {
    for (let m = 0; m < a; m++)
      c.schedule(m * s, () => {
        if (u.dead) return;
        const f = h.rnd() * Math.PI * 2,
          g = m === 0 ? 0 : h.rnd() * n,
          y = h.aim(),
          p = y.x + detCos(f) * g,
          b = y.y + detSin(f) * g;
        groundTelegraph(
          c,
          u,
          { kind: "circle", x: p, y: b, r: e },
          t,
          () => monsterHitPlayer(c, u, o),
          () => {
            impactFx(c, "water", p, b, e, m > 0);
            if (l) {
              addFxIf(
                c,
                fxSprite("fx_smoke", p, b, { tint: 2758720, add: false, scale: Math.max(0.6, e / 50) }),
              );
            } else {
              addFxIf(c, fxSprite("fx_poison", p, b, { scale: Math.max(0.6, e / 50) }));
            }
            VT(c, u, p, b, e, i, r, l ? [0.32, 0.18, 0.55] : undefined);
          },
        );
      });
    u.setState("attack");
    return 0.9;
  };
}
function VT(game, e, t, s, n, o, i, r = [0.35, 0.9, 0.2]) {
  const l = { kind: "circle", x: t, y: s, r: n },
    c = ei(game, l);
  c.setTint(...r);
  c.progress = 1;
  let u = 0;
  game.addFx({
    view: new Container(),
    update(h) {
      u += h;
      const m = u / (o * 1e3);
      c.alpha = e.dead ? 0 : Math.min(0.55, u / 200) * (m < 0.85 ? 1 : (1 - m) / 0.15);
      return m < 1 && !e.dead ? false : (c.dispose(), true);
    },
  });
  for (let h = 1; h <= Math.floor(o / 0.5); h++)
    game.schedule(h * 0.5, () => {
      if (!e.dead && !game.player.dead && id(l, game.player.x, game.player.y)) {
        monsterHitPlayer(game, e, i);
      }
    });
}
function _f(a, e, t, s) {
  addFxIf(a, fxSprite("fx_hydra_atk", e, t + 2, { add: false, scale: Math.max(0.8, s / 40), speed: 2.2 }));
  addFxIf(a, effectAt("str_waterhit", e, t, Math.max(0.5, s / 70)));
}
function pO(a, e, t, s, n, o, i, r) {
  return (l, c, u) => {
    const h = c.x,
      m = c.y,
      f = u.aim(),
      g = detAtan2(f.y - m, f.x - h);
    faceToward(c, f.x, f.y);
    c.setState("attack");
    let y = false;
    const p = () => {
      if (!y) {
        y = true;
        monsterHitPlayer(l, c, r);
      }
    };
    for (let b = 0; b < a; b++) {
      const v = g + (b - (a - 1) / 2) * e;
      for (let x = 0; x < t; x++) {
        const k = s * (x + 1),
          M = h + detCos(v) * k,
          E = m + detSin(v) * k;
        l.schedule(x * o, () => {
          if (!(c.dead || (l.walk && !l.walk.walkable(M, E)))) {
            groundTelegraph(l, c, { kind: "circle", x: M, y: E, r: n }, i, p, () => {
              _f(l, M, E, n);
              if (b === 0) {
                audio.play("water_spray", 0.3, 3);
              }
            });
          }
        });
      }
    }
    return ((t - 1) * o * 1e3 + i) / 1e3 + 0.3;
  };
}
function mO(a, e, t, s, n) {
  return (o, i, r) => {
    const l = r.aim(),
      c = r.rnd() * Math.PI;
    faceToward(i, l.x, l.y);
    for (let u = 0; u < 2; u++) {
      const h = c + (u * Math.PI) / 2;
      o.schedule(u * s, () => {
        if (i.dead) return;
        const m = l.x - (detCos(h) * a) / 2,
          f = l.y - (detSin(h) * a) / 2;
        groundTelegraph(
          o,
          i,
          { kind: "line", x: m, y: f, ang: h, len: a, w: e },
          t,
          () => monsterHitPlayer(o, i, n),
          () => {
            i.setState("attack");
            for (let g = 0; g <= 4; g++) {
              const y = (a * g) / 4;
              _f(o, m + detCos(h) * y, f + detSin(h) * y, e * 0.6);
            }
            audio.play("waves", 0.4, 2);
            o.shake(0.25, 4);
          },
        );
      });
    }
    return (s * 1e3 + t) / 1e3 + 0.3;
  };
}

export {
  D2,
  Dh,
  Fy,
  KT,
  Na,
  O2,
  Qa,
  UT,
  VT,
  Za,
  _f,
  _g,
  circleAttack,
  coneAttack,
  dO,
  faceToward,
  g1,
  hr,
  kp,
  mO,
  monsterHitPlayer,
  pO,
  ph,
  qf,
  summonAttack,
  ti,
  uO,
  wp,
  xp,
};
