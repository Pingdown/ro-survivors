import { GT, HIT_SLOP, addFxIf, groundTelegraph, impactFx } from "./brilhos.js";
import { Na, faceToward, monsterHitPlayer, qf } from "./golpes.js";
import { ARENA } from "../fases/mecanicas.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { settings } from "../config/preferencias.js";
import { assets, audio } from "../motor/recursos.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { SheetSprite, yl } from "../motor/sprite-animado.js";
import { UG, lightningStrike } from "./raios-desenho.js";
import { xX } from "../dados/fases-e-save.js";
import { detAtan2, detCos, detSin, random } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { IJ, fxSprite } from "../habilidades/tipo-zeny.js";
import { effectAt } from "../dados/atributos.js";
import { dW } from "./espinhos.js";

const Gy = { x: 2560, y: 1728 };
const Tl = [
  { at: 180, secs: 60, hp: 0.75, skills: 6 },
  { at: 360, secs: 60, hp: 0.5, skills: 7 },
  { at: 540, secs: 0, hp: 0, skills: 9 },
];
const DF = 7;
const Mp = 1700;
const Tu = 192;
const NF = 80;
const OF = (a, e = 40) => {
  const t = detCos(a),
    s = detSin(a),
    n = (ARENA.r + e) / Math.max(Math.abs(t), Math.abs(s));
  return { x: ARENA.x + t * n, y: ARENA.y + s * n };
};
const w1 = () => settings.fxQuality === "low" || isTouchDevice;
function tA(game, e, t = 900) {
  for (const s of e) {
    if (!game.fxRoom(true)) return;
    const sheetSprite = new SheetSprite(assets.sheet("fx_arrow"), "a2");
    sheetSprite.scale.set(0.9);
    sheetSprite.rotation = Math.PI * 1.5 + (random() - 0.5) * 0.7;
    const container = new Container();
    container.addChild(sheetSprite);
    let i = 0;
    const r = {
      view: container,
      upright: true,
      lift: 160,
      anchor: { x: s.x, y: s.y },
      update(l) {
        i += l;
        r.lift = i < 150 ? 160 - (i / 150) * 150 : 10;
        if (i > t - 300) {
          container.alpha = Math.max(0, (t - i) / 300);
        }
        return i >= t;
      },
    };
    game.addFx(r);
  }
}
function fv(game, e, t, s, n, o, i = 0, r) {
  if (!game.fxRoom(true)) return;
  const l = o === "arrow",
    sheetSprite = new SheetSprite(assets.sheet(l ? "fx_arrow" : "goblin"), l ? "a2" : "walk");
  if (r !== undefined) {
    sheetSprite.tint = r;
  }
  sheetSprite.scale.set(l ? 1.1 : 1);
  const u = detCos(s),
    h = detSin(s);
  if (l) {
    const b = game.world3d.project(e, t),
      v = game.world3d.project(e + u * 40, t + h * 40);
    sheetSprite.rotation = detAtan2(v.y - b.y, v.x - b.x) + Math.PI;
  } else sheetSprite.dir = yl(u, h);
  const container = new Container();
  container.addChild(sheetSprite);
  const f = l ? 2600 : 1e3,
    g = { x: e, y: t };
  let y = 0,
    p = i;
  sheetSprite.visible = false;
  game.addFx({
    view: container,
    upright: true,
    lift: l ? 40 : 0,
    anchor: g,
    update(b) {
      return p > 0
        ? ((p -= b), (sheetSprite.visible = false), false)
        : ((y += (f * b) / 1e3),
          (g.x = e + u * y),
          (g.y = t + h * y),
          (sheetSprite.visible =
            Math.abs(g.x - ARENA.x) <= ARENA.r && g.y >= ARENA.y - ARENA.r && g.y <= ARENA.y + ARENA.r - NF),
          l || sheetSprite.update(b),
          y >= n);
    },
  });
}
function gv(a, e, t, s, n, o, i, r, l, c) {
  const u = detCos(n),
    h = detSin(n);
  if (Math.abs(-h * (ARENA.x - t) + u * (ARENA.y - s)) > (ARENA.r + i / 2) * 1.42) return;
  const m = ARENA.r + Tu;
  let f = 0,
    g = o;
  for (const [v, x] of [
    [-u, t - (ARENA.x - m)],
    [u, ARENA.x + m - t],
    [-h, s - (ARENA.y - m)],
    [h, ARENA.y + m - s],
  ]) {
    if (Math.abs(v) < 1e-9) {
      if (x < 0) return;
      continue;
    }
    const k = x / v;
    if (v < 0) {
      f = Math.max(f, k);
    } else {
      g = Math.min(g, k);
    }
  }
  if (g - f < i) return;
  const y = t + u * f,
    p = s + h * f,
    b = g - f;
  groundTelegraph(
    a,
    e,
    { kind: "line", x: y, y: p, ang: n, len: b, w: i, floor: a.world3d.heightAt(ARENA.x, ARENA.y) },
    r,
    () => monsterHitPlayer(a, e, l),
    () => {
      const v = w1(),
        x = -h,
        k = u;
      for (let E = 0, $ = v ? 2 : 4; E < $; E++) {
        const C = (random() - 0.5) * i * 0.7;
        fv(a, y + x * C, p + k * C, n, b, "arrow", E * 70);
      }
      const M = [];
      for (let E = v ? 2 : 5; E > 0; E--) {
        const $ = Tu + random() * Math.max(1, b - 2 * Tu),
          C = (random() - 0.5) * i * 0.8;
        M.push({ x: y + u * $ + x * C, y: p + h * $ + k * C });
      }
      a.schedule(0.12, () => tA(a, M));
    },
  );
}
function X2(a, e, t, s, n, o, i, r, l) {
  const c = ARENA.r * 1.42 + 80,
    u = c * 2,
    h = -detSin(t),
    m = detCos(t),
    f = ARENA.r * (Math.abs(h) + Math.abs(m)) + o / 2;
  for (let g = -c + n; g <= c; g += s) {
    if (Math.abs(g) > f) continue;
    const y = ARENA.x - detCos(t) * c + h * g,
      p = ARENA.y - detSin(t) * c + m * g;
    gv(a, e, y, p, t, u, o, i, r);
  }
}
function FF(a, e, t, s, n, o, i, r, l) {
  for (let c = 0; c < t; c++)
    a.schedule(c * o, () => {
      if (e.dead) return;
      const u = l() * Math.PI * 2,
        h = c ? 60 + l() * i : 0,
        m = Math.max(ARENA.x - ARENA.r + s, Math.min(ARENA.x + ARENA.r - s, a.player.x + detCos(u) * h)),
        f = Math.max(ARENA.y - ARENA.r + s, Math.min(ARENA.y + ARENA.r - s, a.player.y + detSin(u) * h));
      groundTelegraph(
        a,
        e,
        { kind: "circle", x: m, y: f, r: s },
        n,
        () => monsterHitPlayer(a, e, r),
        () => {
          const g = [];
          for (let y = w1() ? 3 : 7; y > 0; y--) {
            const p = random() * Math.PI * 2,
              b = Math.sqrt(random()) * s * 0.85;
            g.push({ x: m + detCos(p) * b, y: f + detSin(p) * b });
          }
          tA(a, g);
        },
      );
    });
}
function zF(a, e, t, s) {
  const player = a.player,
    o = s() * Math.PI * 2,
    i = ARENA.r * 3 + 400;
  switch (t % 4) {
    case 0: {
      X2(a, e, o, 300, 0, 130, Mp, 1.4);
      a.schedule(1.6, () => !e.dead && X2(a, e, o, 300, 150, 130, Mp, 1.4));
      break;
    }
    case 1: {
      for (const [r, l] of [
        [0, o],
        [1, o + Math.PI / 2],
      ])
        a.schedule(r * 1.3, () => {
          if (!e.dead)
            for (const c of [-260, 0, 260]) {
              const u = player.x - detCos(l) * (ARENA.r + 200) - detSin(l) * c,
                h = player.y - detSin(l) * (ARENA.r + 200) + detCos(l) * c;
              gv(a, e, u, h, l, i + 400, 120, Mp, 1.4);
            }
        });
      break;
    }
    case 2: {
      for (const [r, l] of [
        [0, o],
        [1, o + Math.PI],
      ])
        a.schedule(r * 1.6, () => {
          if (e.dead) return;
          const c = OF(l),
            u = detAtan2(ARENA.y - c.y, ARENA.x - c.x);
          for (let h = -2; h <= 2; h++) gv(a, e, c.x, c.y, u + h * 0.22, i, 110, Mp, 1.4);
        });
      break;
    }
    default:
      FF(a, e, 6, 85, 1500, 0.6, 220, 1.4, s);
  }
}
function Y2(a, e) {
  let t = (a - e) % (Math.PI * 2);
  if (t > Math.PI) {
    t -= Math.PI * 2;
  }
  if (t < -Math.PI) {
    t += Math.PI * 2;
  }
  return t;
}
function HF(a, e, t = 50) {
  const s = ARENA.r - t;
  return {
    x: Math.max(ARENA.x - s, Math.min(ARENA.x + s, a)),
    y: Math.max(ARENA.y - s, Math.min(ARENA.y + s, e)),
  };
}
function k1(a, e, t, s, n, o, i) {
  const r = Na(n, o, i, "slash")(a, e, { aim: () => s, rnd: t.rnd });
  a.schedule(o / 1e3, () => {
    if (!e.dead) {
      addFxIf(a, lightningStrike(a, s.x, s.y, n));
      addFxIf(a, fxSprite("fx_smoke", s.x, s.y, { add: false, scale: 1 }));
      a.shake(0.22, 5);
      audio.play("hammerfall", 0.4, 3);
    }
  });
  return r;
}
function x1(game, e, t) {
  const s = assets.fxTextures.get("tex_lens1"),
    sprite = s ? new Sprite(s) : new Sprite();
  sprite.anchor.set(0.5);
  sprite.blendMode = "add";
  sprite.tint = 10473727;
  sprite.alpha = 0;
  const container = new Container();
  container.addChild(sprite);
  let i = 0;
  game.addFx({
    view: container,
    upright: true,
    anchor: e,
    lift: 72,
    update(r) {
      if (((i += r), i >= t || e.dead || e.removed)) return true;
      const l = 0.5 + 0.5 * detSin(i * 0.012);
      sprite.alpha = Math.min(1, i / 250, (t - i) / 300) * (0.5 + 0.35 * l);
      sprite.scale.set(0.55 + 0.2 * l);
      return false;
    },
  });
}
function J2(a, e, t, s) {
  return (game, o, i) => {
    const r = o.x,
      l = o.y,
      c = i.aim(),
      u = detAtan2(c.y - l, c.x - r);
    faceToward(o, c.x, c.y);
    groundTelegraph(
      game,
      o,
      { kind: "cone", x: r, y: l, ang: u, r: a, half: e },
      t,
      () => {
        monsterHitPlayer(game, o, s);
        impactFx(game, "thunder", game.player.x, game.player.y, 30, true);
      },
      () => {
        if (!o.dead) {
          o.setState("attack");
          game.addFx(IJ(r, l, u, a, e, 16770768, 320));
          for (let h = -1; h <= 1; h++) {
            const m = u + h * e * 0.7;
            addFxIf(
              game,
              UG(
                game,
                { x: r + detCos(m) * a * 0.45, y: l + detSin(m) * a * 0.45 },
                { x: r + detCos(m) * a * 0.95, y: l + detSin(m) * a * 0.95 },
                0.6,
              ),
            );
          }
          audio.play("ef_thunderstorm", 0.2, 3);
        }
      },
    );
    return t / 1e3 + 0.35;
  };
}
function GF(a, e, t, s, n, o) {
  const l = s / 1e3 + 0.22 + n;
  return (game, u, h) => {
    const m = () => {
      if (u.dead) return;
      const f = h.aim(),
        g = detAtan2(f.y - u.y, f.x - u.x),
        y = u.x,
        p = u.y,
        b = HF(y + detCos(g) * e, p + detSin(g) * e),
        v = Math.max(60, vecLength(b.x - y, b.y - p));
      faceToward(u, f.x, f.y);
      u.setState("attack");
      groundTelegraph(
        game,
        u,
        { kind: "line", x: y, y: p, ang: g, len: v, w: t },
        s,
        () => {
          monsterHitPlayer(game, u, o);
          impactFx(game, "thunder", game.player.x, game.player.y, 34, true);
          addFxIf(game, effectAt("str_dkhit", game.player.x, game.player.y, 0.9));
        },
        () => {
          if (u.dead) return;
          u.setState("attack");
          const x = y + detCos(g) * v,
            k = p + detSin(g) * v;
          dW(game, { x: y, y: p }, { x, y: k }, 220);
          addFxIf(game, UG(game, { x: y, y: p }, { x, y: k }, 1.1));
          audio.play("ef_thunderstorm", 0.3, 3);
          const M = game.zoneDecal("rect");
          M.setTint(0.62, 0.86, 1);
          M.progress = 1;
          M.h = t * 0.45;
          M.rotation = g;
          M.alpha = 0;
          let E = 0,
            $ = 0;
          game.addFx({
            view: new Container(),
            update(C) {
              E += C;
              const L = Math.min(1, E / 220);
              if (E - C < 220 && !u.dead) {
                const T = y + detCos(g) * v * L,
                  q = p + detSin(g) * v * L;
                [u.x, u.y] = game.walk ? game.walk.resolve(u.x, u.y, T, q) : [T, q];
                if (L >= 1) {
                  addFxIf(game, fxSprite("fx_smoke", u.x, u.y, { add: false, scale: 0.6 }));
                }
              }
              if (
                ((M.w = v * L),
                (M.x = y + detCos(g) * v * L * 0.5),
                (M.y = p + detSin(g) * v * L * 0.5),
                (M.alpha = E < 220 ? 0.85 : Math.max(0, 0.85 * (1 - (E - 220) / 650))),
                E >= 220 && $ < 2 && E >= 220 + $ * 220)
              ) {
                const T = 0.3 + 0.4 * $,
                  q = y + detCos(g) * v * T,
                  j = p + detSin(g) * v * T;
                addFxIf(
                  game,
                  UG(game, { x: q, y: j }, { x: q - detSin(g) * 30, y: j + detCos(g) * 30 }, 0.5),
                );
                $++;
              }
              return E < 870 ? false : (M.dispose(), true);
            },
          });
        },
      );
    };
    for (let f = 0; f < a; f++) game.schedule(f * l, m);
    return a * l + 0.1;
  };
}
function UF(a, e, t, s) {
  return (o, i, r) => {
    const l = ARENA.x,
      c = ARENA.y,
      u = ARENA.r;
    k1(o, i, r, { x: l, y: c }, 140, 1e3, s);
    const h = 1e3 / 1e3 + 0.25,
      m = h + (a - 1) * t + e / 1e3;
    o.schedule(1e3 / 1e3, () => !i.dead && x1(o, i, (m - 1e3 / 1e3) * 1e3 + 300));
    for (let f = 0; f < a; f++)
      o.schedule(h + f * t, () => {
        if (i.dead) return;
        i.setState("attack");
        (f % 2
          ? [
              [1, -1],
              [-1, 1],
            ]
          : [
              [-1, -1],
              [1, 1],
            ]
        ).forEach(([y, p], b) => {
          const v = l + (y * u) / 2,
            x = c + (p * u) / 2;
          addFxIf(o, UG(o, { x: l, y: c }, { x: v, y: x }, 1));
          groundTelegraph(
            o,
            i,
            { kind: "line", x: y > 0 ? l : l - u, y: x, ang: 0, len: u, w: u },
            e,
            () => {
              monsterHitPlayer(o, i, s);
              addFxIf(o, effectAt("str_dkhit", o.player.x, o.player.y, 0.9));
            },
            () => {
              for (let k = 0; k < 3; k++) {
                const M = v + (r.rnd() - 0.5) * u * 0.7,
                  E = x + (r.rnd() - 0.5) * u * 0.7;
                impactFx(o, "thunder", M, E, u * 0.3, b > 0 || k > 0);
              }
              addFxIf(o, UG(o, { x: v - u * 0.35, y: x - u * 0.2 }, { x: v + u * 0.35, y: x + u * 0.2 }, 1));
              if (b === 0) {
                o.shake(0.15, 3);
              }
            },
          );
        });
      });
    o.schedule(m + 0.15, () => {
      if (!i.dead) {
        i.setState("attack");
        impactFx(o, "thunder", l, c, 70);
        addFxIf(o, lightningStrike(o, l, c, 170));
        addFxIf(o, fxSprite("fx_smoke", l, c, { add: false, scale: 0.9 }));
      }
    });
    i.castLockUntil = o.time + m + 0.5;
    return h + e / 1e3;
  };
}
function KF(a, e, t, s, n) {
  return (o, i, r) => {
    const l = r.aim();
    faceToward(i, l.x, l.y);
    i.setState("attack");
    audio.play("ef_thunderstorm", 0.3, 3);
    const c = 300 + (a - 1) * e * 1e3 + s;
    x1(o, i, c + 250);
    for (let u = 0; u < a; u++)
      o.schedule(0.3 + u * e, () => {
        if (i.dead) return;
        const h = r.aim(),
          m = h.x + (r.rnd() - 0.5) * 30,
          f = h.y + (r.rnd() - 0.5) * 30;
        groundTelegraph(
          o,
          i,
          { kind: "circle", x: m, y: f, r: t },
          s,
          () => {
            monsterHitPlayer(o, i, n);
            addFxIf(o, effectAt("str_dkhit", o.player.x, o.player.y, 0.8));
          },
          () => {
            if (!i.dead) {
              i.setState("attack");
              impactFx(o, "thunder", m, f, t, u > 0);
              addFxIf(o, fxSprite("fx_smoke", m, f, { add: false, scale: 0.5 }));
              if (u % 2 === 0) {
                addFxIf(o, UG(o, { x: i.x, y: i.y }, { x: m, y: f }, 0.7));
              }
            }
          },
        );
      });
    return c / 1e3 + 0.3;
  };
}
const VF = () => (settings.fxQuality === "low" || isTouchDevice ? 16 : 24);
function WF(game, e, t, s, n, o, i, r, l, c) {
  const u = VF(),
    h = [];
  for (let b = 0; b < u; b++) {
    const v = ((b + 0.5) / u) * Math.PI * 2;
    if (Math.abs(Y2(v, n)) < o / 2) continue;
    const x = game.zoneDecal("rect");
    x.progress = 1;
    x.h = i;
    x.alpha = 0;
    h.push({ d: x, a: v });
  }
  const m = 60,
    f = ARENA.r + 10;
  let g = 0,
    y = false,
    p = 0;
  game.addFx({
    view: new Container(),
    update(b) {
      g += b;
      const v = l - (r * g) / 1e3;
      if (v < m || e.removed) {
        for (const E of h) E.d.dispose();
        return true;
      }
      const x = 2 * v * detSin(Math.PI / u) + 2,
        k = Math.min(1, g / 200, (v - m) / 80);
      for (const E of h) {
        const $ = t + detCos(E.a) * v,
          C = s + detSin(E.a) * v;
        E.d.x = $;
        E.d.y = C;
        E.d.w = x;
        E.d.rotation = E.a + Math.PI / 2;
        E.d.alpha = Math.abs($ - ARENA.x) < f && Math.abs(C - ARENA.y) < f ? k : 0;
      }
      if (g >= p * 180) {
        const E = n + Math.PI + ((p * 2.1) % 3.6) - 1.8;
        p++;
        const $ = t + detCos(E) * v,
          C = s + detSin(E) * v;
        if (Math.abs($ - ARENA.x) < f && Math.abs(C - ARENA.y) < f) {
          addFxIf(
            game,
            UG(game, { x: $, y: C }, { x: t + detCos(E + 0.3) * v, y: s + detSin(E + 0.3) * v }, 0.6),
          );
        }
      }
      const player = game.player;
      if (
        !y &&
        !player.dead &&
        Math.abs(vecLength(player.x - t, player.y - s) - v) < i / 2 + HIT_SLOP &&
        Math.abs(Y2(detAtan2(player.y - s, player.x - t), n)) > o / 2
      ) {
        y = true;
        monsterHitPlayer(game, e, c);
        impactFx(game, "thunder", player.x, player.y, 34, true);
        addFxIf(game, effectAt("str_dkhit", player.x, player.y, 0.9));
        game.shake(0.15, 3);
      }
      return false;
    },
  });
}
function XF(a, e, t, s, n, o) {
  const l = ARENA.r * 1.45;
  return (c, u, h) => {
    const m = ARENA.x,
      f = ARENA.y;
    k1(c, u, h, { x: m, y: f }, 140, 1e3, o);
    const g = 1700 / 1e3,
      y = h.rnd() * Math.PI * 2,
      p = h.rnd() < 0.5 ? -1 : 1;
    c.schedule(1e3 / 1e3, () => !u.dead && x1(c, u, 700 + (a - 1) * e * 1e3 + 400));
    for (let b = 0; b < a; b++)
      c.schedule(g + b * e, () => {
        if (!u.dead) {
          u.setState("attack");
          impactFx(c, "thunder", m, f, 50, b > 0);
          addFxIf(c, lightningStrike(c, m, f, 90));
          if (b === 0) {
            c.shake(0.2, 4);
          }
          WF(c, u, m, f, y + p * b * 0.75, n, s, t, l, o);
        }
      });
    u.castLockUntil = c.time + g + (a - 1) * e + (l - 60) / t + 0.3;
    return g + 0.4;
  };
}
function YF() {
  return (game, e) => {
    const t = GT(7331);
    let s = "up",
      time = game.time,
      o = 0,
      i = 0;
    const r = game.scriptSecs();
    for (; i < Tl.length - 1; ) {
      const y = Tl[i];
      if (r < y.at || (r < y.at + y.secs && e.hp > e.maxHp * y.hp)) break;
      i++;
    }
    let l = 0,
      c = game.time + 6,
      u = 0;
    e.skillCap = 0;
    const h = [],
      m = (w1() ? 5 : 2.5) * 64,
      f = ARENA.r + 64;
    for (const [y, p] of [
      [0, -1],
      [0, 1],
      [-1, 0],
      [1, 0],
    ])
      for (let b = -768 + m / 2; b <= ARENA.r - m / 4; b += m) {
        if (p === -1 && Math.abs(b) < 3.5 * 64) continue;
        const v = { x: ARENA.x + y * f + (p ? b : 0), y: ARENA.y + p * f + (y ? b : 0) },
          sheetSprite = new SheetSprite(assets.sheet("goblin_archer"), "idle");
        sheetSprite.dir = yl(-y, -p);
        const container = new Container();
        container.addChild(sheetSprite);
        container.position.set(v.x, v.y);
        container.zIndex = v.y;
        game.entityLayer.addChild(container);
        h.push({ s: sheetSprite, back: 0 });
      }
    game.addFx({
      view: new Container(),
      update: (y) => {
        for (const p of h) {
          p.s.update(y);
          if (p.back > 0 && (p.back -= y) <= 0) {
            p.s.play("idle");
          }
        }
        return false;
      },
    });
    const g = (y, p) => {
      const b = k1(game, e, { rnd: t }, y, 140, 1300, p);
      e.busyUntil = game.time + b;
      e.hiddenUntil = game.time + b;
      o = game.time + b;
      s = "jump";
    };
    game.addFx({
      view: new Container(),
      update() {
        if (e.dead || e.removed) {
          game.spawnHold = false;
          return true;
        }
        const time2 = game.time;
        if (s === "jump") {
          if (!(time2 < o)) {
            if (e.skillCap > 0) {
              s = "down";
            } else {
              s = "up";
              c = time2 + 3;
              game.spawnHold = false;
            }
            time = time2;
          }
          return false;
        }
        if (s === "up") {
          if (
            ((e.x = Gy.x),
            (e.y = Gy.y),
            (e.hiddenUntil = time2 + 0.5),
            (e.busyUntil = time2 + 0.5),
            time2 >= c)
          ) {
            c = time2 + DF;
            for (const x of h) {
              x.s.play("attack", false, true);
              x.back = 700;
            }
            zF(game, e, u++, t);
          }
          const b = Tl[i],
            v = game.scriptSecs();
          if (b && v >= b.at - (i === Tl.length - 1 ? 0.25 : 0)) {
            i++;
            l = v - b.at > 1 ? v - b.at : 0;
            e.skillCap = b.skills;
            game.spawnHold = true;
            const x = i === Tl.length;
            if (x && game.mvpUntil < 0) {
              game.mvpUntil = game.time + xX;
            }
            qf(game, e, x ? "Se acabó el juego" : "Ahora me toca a mí");
            const player = game.player,
              M = Math.min(
                1,
                (ARENA.r - 160) / Math.max(1, vecLength(player.x - ARENA.x, player.y - ARENA.y)),
              );
            g({ x: ARENA.x + (player.x - ARENA.x) * M, y: ARENA.y + (player.y - ARENA.y) * M }, 2.4);
          }
          return false;
        }
        const p = Tl[i - 1];
        if (
          p &&
          p.secs > 0 &&
          e.busyUntil <= time2 &&
          (e.hp <= e.maxHp * p.hp || time2 - time >= p.secs - l)
        ) {
          e.skillCap = 0;
          qf(game, e, "Arqueros, disparad");
          g(Gy, 0);
        }
        return false;
      },
    });
  };
}

export { GF, J2, KF, Tu, UF, XF, YF, fv };
