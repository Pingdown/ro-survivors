import { pw } from "../../vendor/pixi/text.js";
import { qN } from "../efeitos/sino.js";
import { Fs } from "../efeitos/petalas.js";
import { Pf, zT } from "../efeitos/onda.js";
import {
  Bh,
  HIT_SLOP,
  addFxIf,
  ei,
  f1,
  groundTelegraph,
  id,
  impactFx,
  ks,
  oO,
  oi,
  tO,
} from "../efeitos/brilhos.js";
import { Dh, KT, Na, VT, _f, _g, faceToward, g1, monsterHitPlayer, ph } from "../efeitos/golpes.js";
import { Bg } from "../_ordem/jogo.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { settings } from "../config/preferencias.js";
import { assets, audio } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { SheetSprite, yl } from "../motor/sprite-animado.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { UG, lightningStrike, mX } from "../efeitos/raios-desenho.js";
import { MONSTERS } from "../dados/monstros.js";
import { detAtan2, detCos, detSin, random } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { HJ, IJ, fxSprite } from "../habilidades/tipo-zeny.js";
import { effectAt } from "../dados/atributos.js";
import { dW } from "../efeitos/espinhos.js";

function WT(a, e, t, s, n, o = "water") {
  const i = o === "rose",
    r = o === "venom";
  return (game, c) => {
    const u = c.x,
      h = c.y,
      m = a * 1e3;
    c.setState("attack");
    groundTelegraph(
      game,
      c,
      { kind: "circle", x: u, y: h, r: s },
      m,
      () => monsterHitPlayer(game, c, n),
      () => {
        if (i) {
          Ig(game, u, h, 0, s, 0, Math.PI * 2);
        } else {
          if (r) {
            impactFx(game, "venom", u, h, s);
            VT(game, c, u, h, s * 0.85, 4, n * 0.12);
            game.shake(0.35, 5);
          } else {
            game.wave(u, h, { shape: "ring", inner: 0, outer: s, duration: 800, height: 60 });
            Bh(game, u, h, s * 0.6, 8);
            audio.play("waves", 0.5, 2);
          }
        }
        game.shake(0.35, 5);
      },
    );
    let f = 0,
      g = 0;
    game.addFx({
      view: new Container(),
      update(y) {
        if (((f += y), c.dead || f >= m)) return true;
        if (((g -= y), g <= 0)) {
          g = 140;
          const $ = random() * Math.PI * 2,
            C = e * (0.55 + random() * 0.4);
          if (i || r) {
            gO(game, u + detCos($) * C, h + detSin($) * C, u, h, 900, r ? fO : XT);
          } else {
            KT(game, u + detCos($) * C, h + detSin($) * C, u, h, 6 + random() * 8, 900);
          }
        }
        const player = game.player,
          b = u - player.x,
          v = h - player.y,
          x = vecLength(b, v);
        if (player.dead || x > e || x < 20) return false;
        const k = (t * (1.3 - (0.6 * x) / e) * y) / 1e3,
          M = player.x + (b / x) * k,
          E = player.y + (v / x) * k;
        [player.x, player.y] = game.walk ? game.walk.resolve(player.x, player.y, M, E) : [M, E];
        return false;
      },
    });
    return a + 0.3;
  };
}
const XT = [15217487, 16743052, 16761548];
const fO = [7331898, 10178512, 12124026];
function gO(game, e, t, s, n, o, i = XT) {
  if (!game.fxRoom(true)) return;
  const r = new Graphics().ellipse(0, 0, 7, 3.5).fill(i[Math.floor(random() * i.length)]),
    container = new Container();
  container.addChild(r);
  const c = { x: e, y: t },
    u = detAtan2(t - n, e - s),
    h = vecLength(e - s, t - n);
  let m = 0;
  game.addFx({
    view: container,
    upright: true,
    anchor: c,
    lift: 30,
    update(f) {
      m += f;
      const g = Math.min(1, m / o),
        y = u + g * 2.4,
        p = h * (1 - g);
      c.x = s + detCos(y) * p;
      c.y = n + detSin(y) * p;
      r.rotation += f * 0.01;
      container.alpha = g < 0.15 ? g / 0.15 : g > 0.85 ? (1 - g) / 0.15 : 1;
      return g >= 1;
    },
  });
}
function yO(a, e, t, s, n) {
  return (o, i, r) => {
    const { x: l, y: c } = r.aim();
    faceToward(i, l, c);
    groundTelegraph(
      o,
      i,
      { kind: "ring", x: l, y: c, r0: a, r: e },
      t,
      () => monsterHitPlayer(o, i, n),
      () => {
        i.setState("attack");
        const u = 10;
        for (let h = 0; h < u; h++) {
          const m = (h / u) * Math.PI * 2;
          _f(o, l + detCos(m) * (a + e) * 0.5, c + detSin(m) * (a + e) * 0.5, (e - a) * 0.6);
        }
        audio.play("water_spray", 0.45, 3);
        if (!i.dead) {
          groundTelegraph(
            o,
            i,
            { kind: "circle", x: l, y: c, r: a },
            s,
            () => monsterHitPlayer(o, i, n * 1.25),
            () => {
              _f(o, l, c, a);
              o.wave(l, c, { shape: "ring", inner: 0, outer: a, duration: 600, height: 45 });
              o.shake(0.3, 5);
            },
          );
        }
      },
    );
    return (t + s) / 1e3 + 0.3;
  };
}
function bO(a, e, t, s = 0.75) {
  return (game, o) => {
    const i = a * 1e3,
      r = o.x,
      l = o.y,
      c = new tO({
        r: o.def.radius * 1.9,
        duration: i,
        follow: () => (o.dead || o.guardUntil <= game.time ? null : o),
      });
    game.fx3d(r, l, c);
    o.guard = s;
    o.guardUntil = game.time + a;
    o.onGuardHit = () => c.hit();
    audio.play("ef_coin2", 0.5, 2);
    groundTelegraph(
      game,
      o,
      { kind: "circle", x: r, y: l, r: e },
      i,
      () => monsterHitPlayer(game, o, t),
      () => {
        o.guardUntil = 0;
        o.onGuardHit = null;
        o.setState("attack");
        impactFx(game, "gold", r, l, e);
        game.fx3d(r, l, new f1({ r: e * 0.6, shards: 70, duration: 1300 }));
        game.shake(0.35, 7);
      },
    );
    return a + 0.3;
  };
}
function vO(a, e, t, s, n, o = 3) {
  return (game, l, c) => {
    const { x: u, y: h } = c.aim(),
      m = (f) => {
        if (l.dead) return;
        let g = true;
        for (let y = 0; y < a; y++)
          for (let p = 0; p < a; p++) {
            if ((y + p) % 2 !== f % 2) continue;
            const b = u + (y - (a - 1) / 2) * e,
              v = h + (p - (a - 1) / 2) * e,
              x = g;
            g = false;
            game.schedule(Math.max(0, t - 520) / 1e3, () => {
              if (!l.dead) {
                game.fx3d(b, v, new oO({ size: e, duration: 520 }));
              }
            });
            groundTelegraph(
              game,
              l,
              { kind: "line", x: b - e / 2, y: v, ang: 0, len: e, w: e },
              t,
              () => monsterHitPlayer(game, l, n),
              () => {
                game.fx3d(b, v, new f1({ r: e * 0.5, shards: 6, duration: 700 }));
                if (x) {
                  audio.play("ef_coin", 0.5, 3);
                  game.shake(0.15, 3);
                }
              },
            );
          }
      };
    for (let f = 0; f < o; f++) game.schedule(f * s, () => m(f));
    l.setState("attack");
    return 1.2;
  };
}
function wO(a, e, t, s, n, o, i) {
  return (game, l, c) => {
    const { x: u, y: h } = c.aim(),
      m = c.rnd() * e,
      f = Math.ceil(s / e),
      g = s * 2;
    a.forEach((y, p) =>
      game.schedule(p * o, () => {
        if (l.dead) return;
        const b = y.dir === "v",
          v = b ? Math.PI / 2 : 0;
        for (let x = -f; x <= f; x++) {
          const k = (b ? u : h) + m + y.shift * e + x * e,
            M = b ? k : u - s,
            E = b ? h - s : k,
            $ = x === -f;
          groundTelegraph(
            game,
            l,
            { kind: "line", x: M, y: E, ang: v, len: g, w: t },
            n,
            () => monsterHitPlayer(game, l, i),
            () => {
              game.fx3d(M, E, new oi({ len: g, w: t, angle: v, reveal: 220, fade: 650, fire: true }));
              if ($) {
                l.setState("attack");
                audio.play("ef_firehit", 0.5, 3);
                game.shake(0.2, 4);
              }
            },
          );
        }
      }),
    );
    l.setState("attack");
    return 1.2;
  };
}
function YT(a, e, t, s, n, o, i, r = false) {
  return (game, c, u) => {
    const h = c.x,
      m = c.y,
      f = u.aim(),
      g = detAtan2(f.y - m, f.x - h);
    for (const y of n)
      game.schedule(y.at, () => {
        if (!c.dead)
          for (let p = 0; p < a; p++) {
            const b = g + y.rot + (p * Math.PI * 2) / a;
            game.schedule(p * o, () => {
              if (!c.dead) {
                groundTelegraph(
                  game,
                  c,
                  { kind: "line", x: h, y: m, ang: b, len: e, w: t },
                  s,
                  () => monsterHitPlayer(game, c, i),
                  () => {
                    game.fx3d(
                      h,
                      m,
                      new oi({ len: e, w: t, angle: b, reveal: 200, fade: 600, peach: !r, venom: r }),
                    );
                    if (p === 0) {
                      c.setState("attack");
                    }
                    if (r && p === 0) {
                      audio.play("ef_poisonattack", 0.35, 3);
                    }
                  },
                );
              }
            });
          }
      });
    c.setState("attack");
    return 1;
  };
}
function kO(a, e, t, s, n, o, i, r) {
  return (l, c, u) => {
    const h = c.x,
      m = c.y,
      f = u.rnd() * Math.PI * 2;
    for (let g = 0; g < e; g++)
      l.schedule(g * n, () => {
        if (!c.dead)
          for (let y = 0; y < a; y++) {
            const p = f + (y * Math.PI * 2) / a + g * i,
              b = 90 + g * o,
              v = h + detCos(p) * b,
              x = m + detSin(p) * b;
            groundTelegraph(
              l,
              c,
              { kind: "circle", x: v, y: x, r: t },
              s,
              () => monsterHitPlayer(l, c, r),
              () => impactFx(l, "peach", v, x, t, g > 0 || y > 0),
            );
          }
      });
    c.setState("attack");
    return 1;
  };
}
const xO = 7164;
function y1(game, e, t, s, n, o, i, r, l, c = xO) {
  const u = assets.itemTextures.get(c);
  if (!u) return;
  const container = new Container(),
    sprite = new Sprite(u);
  sprite.anchor.set(0.5);
  sprite.scale.set(2.4);
  container.addChild(sprite);
  const f = { x: e, y: t };
  let g = 0;
  const y = {
    view: container,
    upright: true,
    anchor: f,
    lift: o,
    update(p) {
      g += p;
      const b = Math.min(1, g / r);
      f.x = e + (s - e) * b;
      f.y = t + (n - t) * b;
      y.lift = o * (1 - b) + 4 * i * b * (1 - b);
      sprite.rotation += l * p;
      return b >= 1;
    },
  };
  game.addFx(y);
}
function SO(a, e, t, s, n, o) {
  return (i, r, l) => {
    const c = l.aim(),
      u = a + Math.floor(l.rnd() * (e - a + 1)),
      h = l.rnd() * Math.PI * 2,
      m = Math.max(2 * t + s, (2 * t + s) / (2 * detSin(Math.PI / (u - 1))));
    faceToward(r, c.x, c.y);
    r.setState("attack");
    const f = (r.sprite.height || 160) * 0.7;
    for (let g = 0; g < u; g++) {
      const y = h + ((g - 1) * Math.PI * 2) / (u - 1),
        p = g === 0 ? 0 : m + l.rnd() * 10;
      let b = c.x + detCos(y) * p,
        v = c.y + detSin(y) * p;
      if (i.walk && g > 0) {
        [b, v] = i.walk.nearestWalkable(b, v);
      }
      groundTelegraph(
        i,
        r,
        { kind: "circle", x: b, y: v, r: t },
        n,
        () => monsterHitPlayer(i, r, o),
        () => impactFx(i, "peach", b, v, t, g > 0),
      );
      y1(i, r.x, r.y, b, v, f, 320 + l.rnd() * 80, n, (l.rnd() < 0.5 ? -1 : 1) * (0.006 + l.rnd() * 0.006));
    }
    return 1;
  };
}
function MO(a, e, t, s, n) {
  return (game, i, r) => {
    const l = i.x,
      c = i.y,
      u = r.aim(),
      h = [],
      m = [];
    for (let g = 0; g < a; g++) {
      const y = r.rnd() * Math.PI * 2,
        [p, b, v] = g === 0 ? [u.x, u.y, 60 + r.rnd() * 120] : [l, c, 170 + r.rnd() * (t - 250)];
      let x = p + detCos(y) * v,
        k = b + detSin(y) * v;
      const M = vecLength(x - l, k - c) || 1;
      if (M > t - e) {
        x = l + ((x - l) / M) * (t - e);
        k = c + ((k - c) / M) * (t - e);
      }
      if (game.walk) {
        [x, k] = game.walk.nearestWalkable(x, k);
      }
      h.push(x);
      m.push(k);
    }
    const f = () => {
      for (let g = 0; g < a; g++)
        if (vecLength(game.player.x - h[g], game.player.y - m[g]) < e - HIT_SLOP) return true;
      return false;
    };
    groundTelegraph(
      game,
      i,
      { kind: "circle", x: l, y: c, r: t },
      s,
      () => {
        if (!f()) {
          monsterHitPlayer(game, i, n);
        }
      },
      () => {
        i.setState("attack");
        game.shake(0.3, 5);
        audio.play("hammerfall", 0.5, 2);
      },
    );
    for (let g = 0; g < a; g++) {
      const y = ei(game, { kind: "circle", x: h[g], y: m[g], r: e });
      y.setTint(0.35, 1, 0.5);
      y.alpha = 0;
      let p = 0;
      game.addFx({
        view: new Container(),
        update(b) {
          p += b;
          y.alpha = p < s ? Math.min(1, p / 200) : Math.max(0, 1 - (p - s) / ks);
          y.progress = Math.min(1, p / s);
          return p < s + ks && !i.dead ? false : (y.dispose(), true);
        },
      });
      addFxIf(game, HJ(h[g], m[g], e, 16761564, 500));
    }
    return 1;
  };
}
function b1(game, e, t, s, n, o, i) {
  game.fx3d(e, t, new oi({ len: n, w: o, angle: s, reveal: 140, fade: 520, ghost: true }));
  if (i) {
    audio.play("ef_bash", 0.4, 3);
    game.shake(0.15, 3);
  }
}
function $O(a, e, t, s, n, o, i) {
  return (r, l, c) => {
    const u = c.aim(),
      h = c.rnd() * Math.PI,
      m = c.rnd() < 0.5 ? 1 : -1;
    faceToward(l, u.x, u.y);
    for (let f = 0; f < a; f++) {
      const g = h + (m * f * Math.PI) / a,
        y = u.x - (detCos(g) * e) / 2,
        p = u.y - (detSin(g) * e) / 2;
      r.schedule(f * n, () => {
        if (!l.dead) {
          groundTelegraph(
            r,
            l,
            { kind: "line", x: y, y: p, ang: g, len: e, w: t },
            s + f * (o - n) * 1e3,
            () => monsterHitPlayer(r, l, i),
            () => {
              l.setState("attack");
              b1(r, y, p, g, e, t, true);
            },
          );
        }
      });
    }
    return s / 1e3 + a * o;
  };
}
function EO(game, e, t, s, n, o, i) {
  const sheetSprite = new SheetSprite(e.sprite.sheet, "idle");
  sheetSprite.dir = yl(n - t, o - s);
  sheetSprite.scale.set(e.def.scale ?? 1);
  sheetSprite.tint = 10467071;
  sheetSprite.alpha = 0;
  const container = new Container();
  container.addChild(sheetSprite);
  let c = 0;
  game.addFx({
    view: container,
    upright: true,
    anchor: { x: t, y: s },
    update(u) {
      c += u;
      sheetSprite.update(u);
      sheetSprite.alpha = c < 200 ? (c / 200) * 0.65 : Math.max(0, 0.65 * Math.min(1, (i - c) / 150));
      return c >= i || e.dead;
    },
  });
}
function CO(a, e, t, s, n, o, i) {
  return (game, h, m) => {
    const f = m.aim(),
      g = m.rnd() * Math.PI * 2;
    game.addFx(fxSprite("fx_smoke", h.x, h.y, { add: false, scale: 0.9 * (h.def.scale ?? 1) }));
    const y = 300 / 1e3 + n / 1e3 + (a - 1) * o;
    h.hiddenUntil = game.time + y;
    const p = [],
      b = [];
    for (let k = 0; k < a; k++) {
      const M = g + (k * Math.PI * 2) / a;
      let E = f.x + detCos(M) * e,
        $ = f.y + detSin(M) * e;
      if (game.walk) {
        [E, $] = game.walk.nearestWalkable(E, $);
      }
      const C = detAtan2(f.y - $, f.x - E);
      p.push(E);
      b.push($);
      game.schedule(300 / 1e3 + k * o * 0.35, () => {
        if (h.dead) return;
        const L = n + k * o * 650;
        EO(game, h, E, $, f.x, f.y, L);
        groundTelegraph(
          game,
          h,
          { kind: "cone", x: E, y: $, ang: C, r: t, half: s },
          L,
          () => monsterHitPlayer(game, h, i),
          () => {
            game.addFx(IJ(E, $, C, t, s, 13623551, 320));
            audio.play("ef_bash", 0.4, 3);
          },
        );
      });
    }
    let v = 0,
      x = -1;
    game.addFx({
      view: new Container(),
      update(k) {
        if (h.dead) {
          h.sprite.alpha = 1;
          return true;
        }
        if (((v += k), v < 300)) {
          h.sprite.alpha = Math.max(0, 1 - v / 300);
          return false;
        }
        let M = 0;
        for (; M < a - 1 && v > 300 + n + M * o * 1e3 + 280; ) M++;
        const E = 300 + n + M * o * 1e3;
        if (v < E - 150) {
          h.sprite.alpha = 0;
          return false;
        }
        if (x !== M) {
          x = M;
          h.x = p[M];
          h.y = b[M];
          faceToward(h, f.x, f.y);
          h.setState("attack");
        }
        const $ = M === a - 1;
        h.sprite.alpha = v < E ? Math.min(1, (v - (E - 150)) / 150) : $ ? 1 : Math.max(0, 1 - (v - E) / 280);
        return $ && v >= E;
      },
    });
    return y + 0.2;
  };
}
function TO(a, e, t, s) {
  return (game, o) => {
    const i = o.x,
      r = o.y;
    groundTelegraph(
      game,
      o,
      { kind: "ring", x: i, y: r, r0: a, r: e },
      t,
      () => monsterHitPlayer(game, o, s),
      () => {
        o.setState("attack");
        game.addFx(HJ(i, r, e, 14477567, 380));
        game.addFx(HJ(i, r, (e + a) / 2, 12374271, 300));
        audio.play("ef_bash", 0.5, 2);
        game.shake(0.25, 5);
      },
    );
    const l = ei(game, { kind: "circle", x: i, y: r, r: a });
    l.setTint(0.35, 1, 0.5);
    l.alpha = 0;
    let c = 0;
    game.addFx({
      view: new Container(),
      update(u) {
        c += u;
        l.alpha = c < t ? Math.min(1, c / 200) : Math.max(0, 1 - (c - t) / ks);
        l.progress = Math.min(1, c / t);
        return c < t + ks && !o.dead ? false : (l.dispose(), true);
      },
    });
    return t / 1e3 + 0.3;
  };
}
function AO(a, e, t, s, n) {
  return (o, i, r) => {
    const l = r.aim(),
      c = r.rnd() * Math.PI;
    faceToward(i, l.x, l.y);
    for (let u = 0; u < 2; u++)
      o.schedule(u * s, () => {
        if (!i.dead)
          for (let h = 0; h < 2; h++) {
            const m = c + (u * Math.PI) / 4 + (h * Math.PI) / 2,
              f = l.x - (detCos(m) * a) / 2,
              g = l.y - (detSin(m) * a) / 2;
            groundTelegraph(
              o,
              i,
              { kind: "line", x: f, y: g, ang: m, len: a, w: e },
              t,
              () => monsterHitPlayer(o, i, n),
              () => {
                i.setState("attack");
                b1(o, f, g, m, a, e, h === 0);
              },
            );
          }
      });
    return (t + s * 1e3) / 1e3 + 0.3;
  };
}
function JT(a, e, t, s, n, o, i, r = false) {
  return (l, c, u) => {
    const h = r && l.isThrone() ? l.world3d.heightAt(ARENA.x, ARENA.y) : undefined,
      { x: m, y: f } = u.aim(),
      g = u.rnd() * e,
      y = Math.ceil(s / e),
      p = s * 2;
    a.forEach((b, v) =>
      l.schedule(v * o, () => {
        if (c.dead) return;
        const x = -detSin(b),
          k = detCos(b);
        for (let M = -y; M <= y; M++) {
          const E = g + M * e,
            $ = m + x * E - (detCos(b) * p) / 2,
            C = f + k * E - (detSin(b) * p) / 2,
            L = M === -y;
          groundTelegraph(
            l,
            c,
            { kind: "line", x: $, y: C, ang: b, len: p, w: t, ...(h !== undefined ? { floor: h } : {}) },
            n,
            () => monsterHitPlayer(l, c, i),
            () => {
              if ((L && c.setState("attack"), r)) return Bg(l, $, C, b, p, t, L, h);
              b1(l, $, C, b, p, t, L);
            },
          );
        }
      }),
    );
    c.setState("attack");
    return 1.2;
  };
}
function LO(a, e, t, s, n) {
  return (o, i, r) => {
    for (let l = 0; l < a; l++)
      o.schedule(l * s, () => {
        if (i.dead) return;
        const { x: c, y: u } = r.aim();
        groundTelegraph(
          o,
          i,
          { kind: "circle", x: c, y: u, r: e },
          t,
          () => monsterHitPlayer(o, i, n),
          () => impactFx(o, "wood", c, u, e, l > 0),
        );
      });
    i.setState("attack");
    return 1;
  };
}
function jO(a, e, t, s, n) {
  return (o, i, r) => {
    const l = i.x,
      c = i.y,
      u = r.aim(),
      h = detAtan2(u.y - c, u.x - l),
      m = t / 1e3 + 2 * s + 0.35;
    for (let f = 0; f < a; f++) {
      const g = Math.floor(r.rnd() * 4),
        y = h + (f * Math.PI) / 4;
      o.schedule(f * m, () => {
        if (i.dead) return;
        let p = 0;
        for (let b = 0; b < 4; b++) {
          if (b === g) continue;
          const v = y + (b * Math.PI) / 2,
            x = p++;
          o.schedule(x * 0.15, () => {
            if (!i.dead) {
              groundTelegraph(
                o,
                i,
                { kind: "cone", x: l, y: c, ang: v, r: e, half: Math.PI / 4 },
                t + x * (s - 0.15) * 1e3,
                () => monsterHitPlayer(o, i, n),
                () => {
                  i.setState("attack");
                  impactFx(o, "wood", l + detCos(v) * e * 0.55, c + detSin(v) * e * 0.55, e * 0.35, x > 0);
                  o.shake(0.2, 4);
                },
              );
            }
          });
        }
      });
    }
    return a * m;
  };
}
function PO(a, e, t, s, n, o) {
  return (game, r, l) => {
    const c = l.aim(),
      u = detAtan2(c.y - r.y, c.x - r.x),
      [h, m] = [r.x, r.y],
      [f, g] = [h + detCos(u) * a, m + detSin(u) * a],
      y = u + Math.PI + (l.rnd() < 0.5 ? -n : n);
    faceToward(r, c.x, c.y);
    [
      [h, m, u],
      [f, g, y],
    ].forEach(([b, v, x], k) =>
      game.schedule(k * 0.25, () => {
        if (!r.dead) {
          groundTelegraph(
            game,
            r,
            { kind: "line", x: b, y: v, ang: x, len: a, w: e },
            t + k * s - k * 250,
            () => monsterHitPlayer(game, r, o),
            () => {
              if (k === 0) {
                r.setState("attack");
              }
              game.fx3d(b, v, new oi({ len: a, w: e, angle: x, reveal: s, fade: 700, bark: true }));
              game.schedule(s / 1e3, () =>
                impactFx(game, "wood", b + detCos(x) * a, v + detSin(x) * a, e * 0.7, k > 0),
              );
              audio.play("hammerfall", 0.35, 3);
            },
          );
        }
      }),
    );
    return (t + s * 2) / 1e3 + 0.2;
  };
}
function qO(a, e, t, s, n, o = 0.6) {
  return (game, r) => {
    r.guard = o;
    r.guardUntil = game.time + a;
    r.setState("attack");
    impactFx(game, "wood", r.x, r.y, r.def.radius * 1.6);
    const l = Math.floor(a / e);
    for (let c = 0; c < l; c++)
      game.schedule(0.3 + c * e, () => {
        if (r.dead || r.guardUntil <= game.time) return;
        const u = r.x,
          h = r.y;
        groundTelegraph(
          game,
          r,
          { kind: "ring", x: u, y: h, r0: r.def.radius * 0.8, r: t },
          s,
          () => monsterHitPlayer(game, r, n),
          () => {
            game.addFx(HJ(u, h, t, 10276714, 360));
            impactFx(game, "wood", u, h, t * 0.6, true);
          },
        );
      });
    return 0.6;
  };
}
function _O(a, e, t, s, n, o) {
  return (game, r, l) => {
    const c = l.aim(),
      u = l.rnd() * Math.PI * 2;
    for (let h = 0; h < a; h++) {
      const m = u + (h * Math.PI * 2) / a,
        f = (h % 2 === 0 ? 1 : -1) * (70 + l.rnd() * 110),
        g = c.x + detCos(m + Math.PI / 2) * f,
        y = c.y + detSin(m + Math.PI / 2) * f,
        p = g + detCos(m) * e * 0.6,
        b = y + detSin(m) * e * 0.6,
        v = m + Math.PI;
      game.schedule(h * 0.15, () => {
        if (!r.dead) {
          groundTelegraph(
            game,
            r,
            { kind: "line", x: p, y: b, ang: v, len: e, w: t },
            s + h * (n - 0.15) * 1e3,
            () => monsterHitPlayer(game, r, o),
            () => {
              r.setState("attack");
              game.fx3d(p, b, new oi({ len: e, w: t, angle: v, reveal: 260, fade: 900, bark: true }));
              game.schedule(0.26, () =>
                impactFx(game, "wood", p + detCos(v) * e * 0.75, b + detSin(v) * e * 0.75, t, h > 0),
              );
              game.shake(0.3, 6);
            },
          );
        }
      });
    }
    return 1.2;
  };
}
const QT = 554;
function IO(a, e, t, s, n, o) {
  return (i, r) => {
    const l = r.x,
      c = r.y;
    for (let u = 0; u < a; u++)
      i.schedule(u * n, () => {
        if (r.dead) return;
        const h =
          u % 2 === 0 ? { kind: "circle", x: l, y: c, r: e } : { kind: "ring", x: l, y: c, r0: e, r: t };
        groundTelegraph(
          i,
          r,
          h,
          s,
          () => monsterHitPlayer(i, r, o),
          () => {
            r.setState("attack");
            impactFx(i, "flour", l, c, u % 2 === 0 ? e : t * 0.8, u > 0);
            i.shake(0.2, 4);
          },
        );
      });
    return (a - 1) * n + s / 1e3 + 0.2;
  };
}
function RO(game, e, t, s, n, o, i) {
  const r = { kind: "circle", x: t, y: s, r: n },
    l = ei(game, r);
  l.setTint(0.98, 0.96, 0.9);
  l.progress = 1;
  let c = 0,
    u = 0;
  game.addFx({
    view: new Container(),
    update(h) {
      c += h;
      const m = c / (o * 1e3);
      l.alpha = e.dead ? 0 : Math.min(0.6, c / 200) * (m < 0.85 ? 1 : (1 - m) / 0.15);
      u -= h;
      if (u <= 0 && !e.dead) {
        u = 250;
        if (!game.player.dead && id(r, game.player.x, game.player.y) && game.buffValue("slow") <= i) {
          game.addBuff("slow", i, 0.4);
        }
      }
      return m < 1 && !e.dead ? false : (l.dispose(), true);
    },
  });
}
function BO(a, e, t, s, n, o, i, r) {
  return (l, c, u) => {
    const h = (c.sprite.height || 120) * 0.6;
    for (let m = 0; m < a; m++)
      l.schedule(m * s, () => {
        if (c.dead) return;
        const f = u.aim(),
          g = u.rnd() * Math.PI * 2,
          y = m === 0 ? 0 : 60 + u.rnd() * n;
        let p = f.x + detCos(g) * y,
          b = f.y + detSin(g) * y;
        if (l.walk) {
          [p, b] = l.walk.nearestWalkable(p, b);
        }
        y1(l, c.x, c.y, p, b, h, 220, t, 0.01, QT);
        groundTelegraph(
          l,
          c,
          { kind: "circle", x: p, y: b, r: e },
          t,
          () => monsterHitPlayer(l, c, r),
          () => {
            impactFx(l, "flour", p, b, e, m > 0);
            RO(l, c, p, b, e, o, i);
          },
        );
      });
    c.setState("attack");
    return 1;
  };
}
function DO(a, e, t, s, n) {
  return (game, i, r) => {
    const l = r.aim(),
      c = detAtan2(l.y - i.y, l.x - i.x),
      u = vecLength(l.x - i.x, l.y - i.y),
      h = Math.max(80, Math.min(170, (u * 1.15) / a)),
      m = r.rnd() < 0.5 ? -1 : 1,
      f = [i.x],
      g = [i.y];
    for (let b = 0; b < a; b++) {
      const v = c + m * (0.8 - (1.6 * b) / Math.max(1, a - 1));
      let x = f[b] + detCos(v) * h,
        k = g[b] + detSin(v) * h;
      if (game.walk) {
        [x, k] = game.walk.nearestWalkable(x, k);
      }
      f.push(x);
      g.push(k);
    }
    for (let b = 0; b < a; b++) {
      const [v, x] = [f[b + 1], g[b + 1]];
      game.schedule(b * 0.12, () => {
        if (!i.dead) {
          groundTelegraph(
            game,
            i,
            { kind: "circle", x: v, y: x, r: e },
            t + b * s * 1e3 - b * 120,
            () => monsterHitPlayer(game, i, n),
            () => impactFx(game, "dust", v, x, e, b > 0),
          );
        }
      });
    }
    let y = 0;
    const p = s * 1e3;
    game.addFx({
      view: new Container(),
      update(b) {
        if (i.dead) {
          i.sprite.y = 0;
          return true;
        }
        y += b;
        const v = t - p;
        if (y < v) return false;
        const x = Math.min(a - 1, Math.floor((y - v) / p)),
          k = Math.min(1, (y - v - x * p) / p);
        i.x = f[x] + (f[x + 1] - f[x]) * k;
        i.y = g[x] + (g[x + 1] - g[x]) * k;
        faceToward(i, f[x + 1], g[x + 1]);
        i.sprite.y = -detSin(k * Math.PI) * 70;
        return x === a - 1 && k >= 1 ? ((i.sprite.y = 0), i.setState("attack"), true) : false;
      },
    });
    return (t + (a - 1) * p) / 1e3 + 0.3;
  };
}
function NO(a, e, t, s, n) {
  return (o, i, r) => {
    const boss = o.bosses.find(
        (boss2) => boss2 !== i && !boss2.dead && boss2.def.group && boss2.def.group === i.def.group,
      ),
      c = r.aim(),
      u = boss
        ? () => ({ ax: i.x, ay: i.y, bx: boss.x, by: boss.y })
        : () => ({ ax: i.x, ay: i.y, bx: i.x + (c.x - i.x) * 1.6, by: i.y + (c.y - i.y) * 1.6 });
    for (let h = 0; h < a; h++)
      o.schedule(h * s, () => {
        if (i.dead) return;
        const { ax, ay, bx, by } = u(),
          [p, b, v, x] = h % 2 === 0 ? [ax, ay, bx, by] : [bx, by, ax, ay],
          k = Math.max(60, vecLength(v - p, x - b)),
          M = detAtan2(x - b, v - p);
        y1(o, p, b, v, x, 60, 90, t, 0.008, QT);
        groundTelegraph(
          o,
          i,
          { kind: "line", x: p, y: b, ang: M, len: k, w: e },
          t,
          () => monsterHitPlayer(o, i, n),
          () => {
            impactFx(o, "flour", v, x, e, h > 0);
            impactFx(o, "flour", (p + v) / 2, (b + x) / 2, e * 0.8, true);
          },
        );
      });
    i.setState("attack");
    return 1;
  };
}
const OO = 12580319;
function Ig(game, e, t, s, n, o, i) {
  const r = i - o,
    l = Math.max(1, Math.ceil(r / 1.3 - 0.001)),
    c = r / l / 2;
  for (let u = 0; u < l; u++)
    game.fx3d(
      e,
      t,
      new Fs("rose", {
        r: n,
        quiet: u > 0,
        cone: { angle: o + c * (2 * u + 1), half: c * 0.94 },
        inner: s / n,
      }),
    );
  audio.play("magnus", 0.25, 3);
}
function FO(a, e, t, s, n, o) {
  return (game, r, l) => {
    const c = r.x,
      u = r.y,
      h = l.aim(),
      m = detAtan2(h.y - u, h.x - c),
      f = l.rnd() < 0.5 ? 1 : -1;
    faceToward(r, h.x, h.y);
    for (let g = 0; g < a; g++) {
      const y = m + f * (g - (a - 1) / 2) * t * 2;
      game.schedule(g * 0.15, () => {
        if (!r.dead) {
          groundTelegraph(
            game,
            r,
            { kind: "cone", x: c, y: u, ang: y, r: e, half: t },
            s + g * (n - 0.15) * 1e3,
            () => monsterHitPlayer(game, r, o),
            () => {
              r.setState("attack");
              game.addFx(IJ(c, u, y, e, t, OO, 360));
              Ig(game, c, u, e * 0.3, e, y - t, y + t);
            },
          );
        }
      });
    }
    return (s + (a - 1) * n * 1e3) / 1e3 + 0.2;
  };
}
function zO(a, e, t, s, n, o, i) {
  return (game, l, c) => {
    const { x: u, y: h } = c.aim(),
      m = Math.ceil(s / e),
      f = s * 2;
    a.forEach((g, y) => {
      const p = c.rnd() * e;
      game.schedule(y * o, () => {
        if (l.dead) return;
        const b = -detSin(g),
          v = detCos(g);
        for (let x = -m; x <= m; x++) {
          const k = p + x * e,
            M = u + b * k - (detCos(g) * f) / 2,
            E = h + v * k - (detSin(g) * f) / 2,
            $ = x + m;
          game.schedule($ * 0.06, () => {
            if (!l.dead) {
              groundTelegraph(
                game,
                l,
                { kind: "line", x: M, y: E, ang: g, len: f, w: t },
                n,
                () => monsterHitPlayer(game, l, i),
                () => {
                  if ($ === 0) {
                    l.setState("attack");
                  }
                  game.fx3d(M, E, new oi({ len: f, w: t, angle: g, reveal: 420, fade: 600, jade: true }));
                  impactFx(game, "rose", M + (detCos(g) * f) / 2, E + (detSin(g) * f) / 2, t, $ > 0);
                },
              );
            }
          });
        }
      });
    });
    l.setState("attack");
    return 1.2;
  };
}
function HO(a, e, t, s) {
  return (n, o, i) => {
    const r = o.x,
      l = o.y,
      c = i.aim(),
      u = detAtan2(c.y - l, c.x - r);
    for (let h = 0; h < 2; h++) {
      const m = u + h * Math.PI;
      n.schedule(h * 0.3, () => {
        if (!o.dead) {
          groundTelegraph(
            n,
            o,
            { kind: "cone", x: r, y: l, ang: m, r: a, half: Math.PI / 2 },
            e + h * (t - 0.3) * 1e3,
            () => monsterHitPlayer(n, o, s),
            () => {
              o.setState("attack");
              Ig(n, r, l, a * 0.25, a, m - Math.PI / 2, m + Math.PI / 2);
              n.shake(0.2, 4);
            },
          );
        }
      });
    }
    return (e + t * 1e3) / 1e3 + 0.2;
  };
}
function GO(a, e, t, s, n) {
  return (o, i, r) => {
    const l = i.x,
      c = i.y,
      u = r.rnd() * Math.PI * 2;
    for (let h = 0; h < a; h++) {
      const m = 130 + h * 135,
        f = Math.max(4, Math.floor((Math.PI * 2 * m) / (2 * e + 70)));
      o.schedule(h * s, () => {
        if (!i.dead)
          for (let g = 0; g < f; g++) {
            const y = u + ((g + (h % 2) * 0.5) * Math.PI * 2) / f,
              p = l + detCos(y) * m,
              b = c + detSin(y) * m;
            groundTelegraph(
              o,
              i,
              { kind: "circle", x: p, y: b, r: e },
              t,
              () => monsterHitPlayer(o, i, n),
              () => {
                impactFx(o, "rose", p, b, e, g > 0);
                if (g === 0) {
                  i.setState("attack");
                  audio.play("water_spray", 0.35, 3);
                }
              },
            );
          }
      });
    }
    return (a - 1) * s + t / 1e3 + 0.2;
  };
}
function UO(a, e, t, s) {
  return (n, o) => {
    const i = o.x,
      r = o.y;
    n.events.onAnnounce(translate("¡El lago se desborda!"));
    audio.play("waves", 0.4, 2);
    for (let l = 0; l < a.length - 1; l++) {
      const [c, u] = [a[l], a[l + 1]];
      n.schedule(l * t, () => {
        if (!o.dead) {
          groundTelegraph(
            n,
            o,
            { kind: "ring", x: i, y: r, r0: u, r: c },
            e,
            () => monsterHitPlayer(n, o, s),
            () => {
              o.setState("attack");
              Ig(n, i, r, u, c, 0, Math.PI * 2);
              n.shake(0.25, 4);
            },
          );
        }
      });
    }
    return (a.length - 2) * t + e / 1e3 + 0.3;
  };
}
function ZT(a) {
  let e = 0;
  for (let t = 0; t + 3 < a.length; t += 2) e += vecLength(a[t + 2] - a[t], a[t + 3] - a[t + 1]);
  return e;
}
function uv(a, e, t, s = 0, n = 1 / 0) {
  let o = 1 / 0,
    i = 0;
  for (let r = 0; r + 3 < a.length; r += 2) {
    const [l, c, u, h] = [a[r], a[r + 1], a[r + 2], a[r + 3]],
      m = vecLength(u - l, h - c) || 1,
      f = Math.max(0, s - i),
      g = Math.min(m, n - i);
    if (((i += m), g > f)) {
      const y = (u - l) / m,
        p = (h - c) / m,
        b = Math.max(f, Math.min(g, (e - l) * y + (t - c) * p)),
        v = vecLength(e - (l + y * b), t - (c + p * b));
      if (v < o) {
        o = v;
      }
    }
    if (i >= n) break;
  }
  return o;
}
function v1(a, e, t, s, n, o, i) {
  const r = [];
  for (let l = 0; l <= i; l++) {
    const c = l / i,
      u = 1 - c;
    r.push(u * u * a + 2 * u * c * t + c * c * n, u * u * e + 2 * u * c * s + c * c * o);
  }
  return r;
}
function Nh(game, e, t, s, n, o, i, r, l, c = true) {
  const [u, h] = [t[0], t[1]],
    m = t.map((x, k) => x - (k % 2 === 0 ? u : h));
  game.fx3d(u, h, new Pf({ pts: m, w: s, sketch: n, paint: o, linger: i }));
  const f = ZT(t);
  let g = 0,
    y = 0,
    p = false,
    b = false,
    v = 0;
  game.addFx({
    view: new Container(),
    update(x) {
      if (((g += x), e.dead)) return true;
      const player = game.player;
      if (g < n) return false;
      if ((p || ((p = true), c && audio.play("ef_poisonattack", 0.35, 3)), y < f)) {
        const E = Math.min(f, ((g - n) / o) * f);
        if (
          r > 0 &&
          !b &&
          !player.dead &&
          uv(t, player.x, player.y, Math.max(0, y - s * 0.5), E) < s / 2 + HIT_SLOP
        ) {
          b = true;
          monsterHitPlayer(game, e, r);
        }
        y = E;
        return false;
      }
      const M = n + o + i;
      if (l > 0 && g < M) {
        v -= x;
        if (v <= 0) {
          v = 500;
          if (!player.dead && uv(t, player.x, player.y) < s / 2) {
            monsterHitPlayer(game, e, l);
          }
        }
      }
      return g >= M;
    },
  });
}
function KO(a, e, t, s, n, o, i, r, l, c) {
  return (u, h, m) => {
    for (let f = 0; f < a; f++)
      u.schedule(f * r, () => {
        if (h.dead) return;
        const g = m.aim(),
          y = m.rnd() * Math.PI * 2,
          p = m.rnd() < 0.5 ? -1 : 1,
          [b, v, x, k] = [detCos(y), detSin(y), -detSin(y) * p, detCos(y) * p];
        h.setState("attack");
        const M = v1(g.x + b * e, g.y + v * e, g.x + x * t, g.y + k * t, g.x - b * e, g.y - v * e, 16);
        Nh(u, h, M, s, n, o, i, l, c);
      });
    return 1;
  };
}
const If = [
  [-0.9, -0.5, -0.9, 0.1],
  [-0.9, -0.5, -0.3, -0.5, -0.3, 0.1],
  [-0.9, 0.1, -0.3, 0.1],
  [-0.6, -0.85, -0.6, 0.7],
  [-0.95, 0.78, -0.3, 0.55],
  [0.5, -0.98, 0.56, -0.78],
  [0.08, -0.4, 0.08, -0.62, 0.95, -0.62, 0.9, -0.42],
  [0.22, -0.12, 0.78, -0.3],
  [0.28, -0.36, 0.28, 0.72, 0.42, 0.86, 0.95, 0.86, 0.95, 0.62],
];
function VO(a, e, t, s, n, o, i) {
  return (r, l, c) => {
    const { x: u, y: h } = c.aim();
    faceToward(l, u, h);
    l.setState("attack");
    If.forEach((m, f) => {
      const g = m.map((y, p) => (p % 2 === 0 ? u : h) + y * a);
      Nh(r, l, g, e, t + f * n * 1e3, s, o, i, 0, f === 0);
      r.schedule((t + f * n * 1e3) / 1e3, () => {
        if (!l.dead) {
          l.setState("attack");
        }
      });
    });
    return (t + If.length * n * 1e3 + s) / 1e3;
  };
}
function WO(a, e, t, s, n, o, i, r, l, c, u, h) {
  return (m, f, g) => {
    const y = g.aim(),
      p = detAtan2(y.y - f.y, y.x - f.x),
      b = g.rnd() * Math.PI * 2,
      v = a + Math.floor(g.rnd() * (e - a + 1)),
      [x, k, M, E] = [detCos(p), detSin(p), -detSin(p), detCos(p)];
    faceToward(f, y.x, y.y);
    f.setState("attack");
    for (let $ = 0; $ < v; $++) {
      const C = ($ - (v - 1) / 2) * t,
        L = [];
      for (let T = 0; T <= s; T++) {
        const q = C + o * detSin(b + T * 0.8);
        L.push(f.x + x * T * n + M * q, f.y + k * T * n + E * q);
      }
      Nh(m, f, L, i, r, l, c, u, h, $ === 0);
    }
    return 1;
  };
}
function XO(a, e) {
  const t = (s, n, o) => {
    n.setState("attack");
    const i = o.rnd() * Math.PI * 2,
      r = 500,
      l = 450;
    for (let c = 0; c < a; c++) {
      const u = i + (c * Math.PI * 2) / a,
        [h, m] = [n.x + detCos(u) * 60, n.y + detSin(u) * 60];
      let [f, g] = [n.x + detCos(u) * e, n.y + detSin(u) * e];
      if (s.walk) {
        [f, g] = s.walk.nearestWalkable(f, g);
      }
      const [y, p] = [(h + f) / 2 + detCos(u + 1.57) * 50, (m + g) / 2 + detSin(u + 1.57) * 50];
      Nh(s, n, v1(h, m, y, p, f, g, 10), 55, r, l, 600, 0, 0, c === 0);
      s.schedule((r + l) / 1e3, () => {
        var b;
        if (!n.dead && !((b = s.coop) != null && b.replica)) {
          s.summon("ink_snake", f, g, 1, 0);
        }
      });
    }
    return 1.2;
  };
  ph.add(t);
  Dh.set(t, "ink_snake");
  return t;
}
function YO(a, e, t, s, n, o, i) {
  return (game, l, c) => {
    const u = c.aim(),
      h = c.rnd() * Math.PI * 2;
    l.setState("attack");
    game.events.onAnnounce(translate("¡Borra los sellos!"));
    audio.play("ef_poisonattack", 0.4, 2);
    const m = [];
    for (let p = 0; p < a; p++) {
      const b = h + (p * Math.PI * 2) / a;
      let [v, x] = [u.x + detCos(b) * e, u.y + detSin(b) * e];
      if (game.walk) {
        [v, x] = game.walk.nearestWalkable(v, x);
      }
      const k = ei(game, { kind: "circle", x: v, y: x, r: t });
      k.setTint(0.6, 0.2, 0.8);
      k.alpha = 0;
      m.push({ x: v, y: x, d: k, er: 0, done: false });
      game.fx3d(v, x, new Fs("ink", { r: t * 1.2, quiet: p > 0 }));
    }
    const f = s * 1e3,
      g = n * 1e3;
    let y = 0;
    game.addFx({
      view: new Container(),
      update(p) {
        var x;
        y += p;
        const player = game.player,
          dead = l.dead || y >= f;
        for (const k of m) {
          if (k.done) continue;
          if (dead) {
            if (((k.done = true), k.d.dispose(), l.dead)) continue;
            impactFx(game, "ink", k.x, k.y, t * 1.8, true);
            if (!player.dead && vecLength(player.x - k.x, player.y - k.y) < t * 1.8 + HIT_SLOP) {
              monsterHitPlayer(game, l, i);
            }
            if (!((x = game.coop) != null && x.replica)) {
              l.hp = Math.min(l.maxHp, l.hp + l.maxHp * o);
            }
            continue;
          }
          const M = !player.dead && vecLength(player.x - k.x, player.y - k.y) < t;
          k.er = M ? k.er + p : Math.max(0, k.er - p * 0.5);
          const E = Math.min(1, k.er / g);
          k.d.w = k.d.h = 2 * t * (1 - 0.65 * E);
          k.d.alpha = Math.min(1, y / 200);
          k.d.progress = y / f;
          if (E >= 1) {
            k.done = true;
            k.d.dispose();
            game.addFx(HJ(k.x, k.y, t, 16777215, 320));
            audio.play("magnus", 0.3, 2);
          }
        }
        return dead;
      },
    });
    return 0.8;
  };
}
function F2(a) {
  if (typeof document > "u") return;
  let inkVignetteEl = document.getElementById("ink-vignette");
  if (!inkVignetteEl) {
    inkVignetteEl = document.createElement("div");
    inkVignetteEl.id = "ink-vignette";
    inkVignetteEl.style.cssText =
      "position:fixed;inset:0;pointer-events:none;opacity:0;transition:opacity .45s;background:radial-gradient(ellipse at center, transparent 32%, rgba(20,6,30,.9) 80%)";
    const el = document.querySelector("canvas");
    if (el) {
      el.insertAdjacentElement("afterend", inkVignetteEl);
    } else {
      document.body.appendChild(inkVignetteEl);
    }
  }
  inkVignetteEl.style.opacity = a ? "1" : "0";
}
const zy = new WeakSet();
function JO(a, e, t, s) {
  return (game, o, i) => {
    const { x: r, y: l } = i.aim();
    faceToward(o, r, l);
    groundTelegraph(
      game,
      o,
      { kind: "circle", x: r, y: l, r: a },
      e,
      () => {
        if ((monsterHitPlayer(game, o, 0.8), zy.has(game))) return;
        zy.add(game);
        F2(true);
        const player = game.player,
          u = i.rnd() * Math.PI * 2;
        let [h, m] = [player.x + detCos(u) * 280, player.y + detSin(u) * 280];
        if (game.walk) {
          [h, m] = game.walk.nearestWalkable(h, m);
        }
        const f = ei(game, { kind: "circle", x: h, y: m, r: 80 });
        f.setTint(0.45, 0.8, 1);
        f.progress = 1;
        game.events.onAnnounce(translate("¡Lávate la tinta en el agua!"));
        let g = 0,
          y = 500;
        game.addFx({
          view: new Container(),
          update(p) {
            g += p;
            f.alpha = Math.min(0.85, g / 200);
            const b = !player.dead && vecLength(player.x - h, player.y - m) < 80;
            return b || g >= t * 1e3 || o.dead || player.dead
              ? (zy.delete(game),
                F2(false),
                f.dispose(),
                b && (game.addFx(HJ(h, m, 80, 14218495, 380)), audio.play("water_spray", 0.4, 2)),
                true)
              : ((y -= p), y <= 0 && ((y = 500), monsterHitPlayer(game, o, s)), false);
          },
        });
      },
      () => impactFx(game, "ink", r, l, a),
    );
    return e / 1e3 + 0.2;
  };
}
function QO(a, e, t, s) {
  return (game, o) => {
    const i = o.x,
      r = o.y,
      l = new zT({ size: 3200, clean: e });
    game.fx3d(i, r, l);
    game.events.onAnnounce(translate("¡El lienzo se cierra!"));
    audio.play("ef_poisonattack", 0.45, 2);
    let c = 0,
      u = 1e3;
    game.addFx({
      view: new Container(),
      update(h) {
        if (((c += h), o.dead || c >= a * 1e3)) {
          l.finish();
          return true;
        }
        const m = e + (t - e) * Math.min(1, c / (a * 1e3));
        if (((l.clean = m), (u -= h), u <= 0)) {
          u = 500;
          const player = game.player;
          if (!player.dead && vecLength(player.x - i, player.y - r) > m) {
            monsterHitPlayer(game, o, s);
          }
        }
        return false;
      },
    });
    o.setState("attack");
    return 0.8;
  };
}
function ZO(a) {
  const e = (t, s, n) => {
    s.setState("attack");
    const o = n.rnd() * Math.PI * 2;
    for (let i = 0; i < a; i++) {
      const r = o + (i * Math.PI * 2) / a;
      let [l, c] = [s.x + detCos(r) * 260, s.y + detSin(r) * 260];
      if (t.walk) {
        [l, c] = t.walk.nearestWalkable(l, c);
      }
      const [u, h] = [s.x + detCos(r) * 70, s.y + detSin(r) * 70];
      Nh(
        t,
        s,
        v1(u, h, (u + l) / 2 + detCos(r + 1.57) * 90, (h + c) / 2 + detSin(r + 1.57) * 90, l, c, 12),
        110,
        600,
        700,
        800,
        0,
        0,
        i === 0,
      );
      t.schedule(1.3, () => {
        var m;
        if (!s.dead && !((m = t.coop) != null && m.replica)) {
          t.summon("ink_serpent", l, c, 1, 0);
        }
      });
    }
    return 1.5;
  };
  Dh.set(e, "ink_serpent");
  return e;
}
function eF(a, e, t, s, n) {
  return (game, i, r) => {
    const { x: l, y: c } = r.aim(),
      u = 1300,
      h = new zT({ size: 3200, clean: 0 });
    game.fx3d(l, c, h);
    const m = 50,
      f = Math.ceil((t * a) / m) + 1,
      g = [l, c];
    let y = r.rnd() * Math.PI * 2;
    for (let k = 1; k <= f; k++) {
      y += (r.rnd() - 0.5) * 0.7;
      let [M, E] = [g[g.length - 2] + detCos(y) * m, g[g.length - 1] + detSin(y) * m];
      if (game.walk && !game.walk.walkable(M, E)) {
        y += Math.PI / 2;
        [M, E] = [g[g.length - 2] + detCos(y) * m, g[g.length - 1] + detSin(y) * m];
      }
      g.push(M, E);
    }
    const p = ZT(g),
      b = g.map((k, M) => k - (M % 2 === 0 ? l : c));
    game.fx3d(
      l,
      c,
      new Pf({ pts: b, w: e, sketch: u, paint: a * 1e3, linger: 200, clear: true, tail: s / p }),
    );
    game.events.onAnnounce(translate("¡Sigue el trazo limpio!"));
    audio.play("ef_poisonattack", 0.5, 2);
    let v = 0,
      x = 0;
    game.addFx({
      view: new Container(),
      update(k) {
        if (((v += k), i.dead || v >= u + a * 1e3)) {
          h.finish();
          return true;
        }
        if (v < u) return false;
        if (((x -= k), x <= 0)) {
          x = 500;
          const player = game.player,
            E = Math.min(p, ((v - u) / (a * 1e3)) * p);
          if (!player.dead && uv(g, player.x, player.y, Math.max(0, E - s), Math.max(E, 1)) > e / 2) {
            monsterHitPlayer(game, i, n);
          }
        }
        return false;
      },
    });
    i.setState("attack");
    return u / 1e3 + a;
  };
}
function tF(game, e, t, s) {
  const n = s * 1e3,
    o = 230,
    i = [];
  for (let c = 0; c <= 48; c++) {
    const u = (c / 48) * Math.PI * 2;
    i.push(detCos(u) * o, detSin(u) * o);
  }
  game.fx3d(e, t, new Pf({ pts: i, w: 46, sketch: 300, paint: 1500, linger: n - 1800 + 400 }));
  const r = 140,
    len = If.length;
  If.forEach((c, u) => {
    const h = c.map((p) => p * r),
      [m, f] = [h[0], h[1]],
      g = h.map((p, b) => p - (b % 2 === 0 ? m : f)),
      y = 1800 + (u * (n - 2600)) / len;
    game.fx3d(
      e + m,
      t + f,
      new Pf({ pts: g, w: 34, sketch: y, paint: 240, linger: Math.max(200, n - y - 240 + 400) }),
    );
  });
  audio.play("ef_poisonattack", 0.5, 2);
  for (const c of [0.15, 0.5, 0.85]) game.schedule(s * c, () => game.shake(0.4, 3 + c * 4));
  game.schedule(s - 0.05, () => {
    game.fx3d(e, t, new Fs("ink", { r: o * 1.3 }));
    game.shake(0.6, 9);
    audio.play("ef_thunderstorm", 0.55, 2);
    game.events.onAnnounce(translate("¡El Evil Snake Lord ha despertado!"));
  });
}
function es(a, e, t) {
  return (s, n, o) => {
    let i = t(s, n, o);
    for (let r = 1; r < a; r++)
      s.schedule(e * r, () => {
        if (!n.dead) {
          t(s, n, o);
        }
      });
    i = e * (a - 1) + i;
    return i;
  };
}
const Sp = 150;
const aF = 999;
function hv(a, e) {
  return (game, s, n) => {
    var b;
    const o = n.aim();
    let i = o.x,
      r = o.y;
    for (let v = 0; v < 60; v++) {
      const x = n.rnd() * Math.PI * 2,
        k = 380 + n.rnd() * 240,
        M = o.x + detCos(x) * k,
        E = o.y + detSin(x) * k,
        $ = Array.from({ length: 8 }, (C, L) => (L / 8) * Math.PI * 2).every(
          (C) => !game.walk || game.walk.walkable(M + detCos(C) * Sp * 0.7, E + detSin(C) * Sp * 0.7),
        );
      if (!game.walk || (game.walk.walkable(M, E) && game.walk.reachable(M, E) && $)) {
        i = M;
        r = E;
        break;
      }
    }
    const l = new qN({ safeR: Sp });
    l.sealed = !!e;
    game.fx3d(i, r, l);
    audio.play("bell_ding", 0.5, 2);
    const c = a + 1.6;
    s.hiddenUntil = game.time + c;
    game.addFx(fxSprite("fx_smoke", s.x, s.y, { add: false, scale: 0.9 * (s.def.scale ?? 1) }));
    game.events.onAnnounce(
      translate(e ? "¡La campana está sellada! Mata a {name} en {n} s" : "¡Ponte bajo la campana!", {
        name: e ? translate(sF(e.id)) : "",
        n: (e == null ? undefined : e.secs) ?? 0,
      }),
    );
    let u = null;
    if (e && !((b = game.coop) != null && b.replica)) {
      game.schedule(0.6, () => {
        const v = n.rnd() * Math.PI * 2;
        let [x, k] = [i + detCos(v) * 220, r + detSin(v) * 220];
        if (game.walk) {
          [x, k] = game.walk.nearestWalkable(x, k);
        }
        u = game.spawnBoss(e.id, x, k);
        if (u) {
          u.maxHp = u.hp = Math.round(u.maxHp * (e.hp / u.def.hp));
        }
      });
    }
    const h = new pw({
      text: "",
      style: {
        fontFamily: "Nunito, Segoe UI, sans-serif",
        fontSize: 30,
        fontWeight: "900",
        fill: 16773590,
        stroke: { color: 5904916, width: 5 },
      },
      resolution: 2,
    });
    h.anchor.set(0.5, 1);
    const container = new Container();
    container.addChild(h);
    let f = 0,
      g = Math.ceil(a),
      y = false,
      p = false;
    game.addFx(
      {
        view: container,
        upright: true,
        lift: 560,
        anchor: { x: i, y: r },
        update(v) {
          var k;
          if (((f += v / 1e3), s.dead)) {
            l.finish();
            return true;
          }
          s.sprite.alpha = y ? Math.min(1, s.sprite.alpha + v / 300) : Math.max(0, 1 - f / 0.3);
          const x = a - f;
          if (!y) {
            l.charge = Math.min(1, f / a);
            const M = Math.max(0, Math.ceil(x));
            h.text = String(M);
            h.style.fill = l.sealed ? 16747130 : 16773590;
            if (M < g) {
              g = M;
              if (M <= 3) {
                audio.play("bell_ding", 0.35, 3);
              }
            }
            if (e && !u && (k = game.coop) != null && k.replica) {
              u = game.enemies.find((enemy) => enemy.def.id === e.id && !enemy.dead) ?? null;
            }
            if (e && l.sealed && u && u.dead && f <= e.secs + 0.6) {
              l.sealed = false;
              game.events.onAnnounce(translate("¡La campana se ha abierto! Ponte debajo"));
              audio.play("bell_ding", 0.6, 2);
            }
            if (e && l.sealed && !p && f > e.secs + 0.6) {
              p = true;
              game.events.onAnnounce(translate("¡Demasiado tarde! La campana sigue sellada"));
            }
          }
          if (!y && x <= 0) {
            y = true;
            h.text = "";
            l.toll();
            audio.play("bell_toll", 0.9, 2);
            game.shake(0.7, 10);
            const M = vecLength(game.player.x - i, game.player.y - r) < Sp - 4;
            if (!game.player.dead && (l.sealed || !M)) {
              game.hurtPlayer(aF, s, true);
            }
            s.x = i;
            s.y = r + 30;
            s.hiddenUntil = 0;
            game.addFx(fxSprite("fx_smoke", s.x, s.y, { add: false, scale: 0.9 * (s.def.scale ?? 1) }));
            game.schedule(0.9, () => l.finish());
          }
          return y ? ((container.alpha = 0), f > a + 1.6) : false;
        },
      },
      true,
    );
    return c;
  };
}
function sF(a) {
  var e;
  return ((e = MONSTERS[a]) == null ? undefined : e.name) ?? a;
}
function nF(game, e, t, s) {
  const player = game.player;
  let o = 0,
    i = 0;
  game.addFx({
    view: new Container(),
    update(r) {
      o += r;
      const l = Math.min(1, o / s),
        c = 1 - (1 - l) * (1 - l),
        u = t * (c - i);
      i = c;
      const h = player.x + detCos(e) * u,
        m = player.y + detSin(e) * u;
      [player.x, player.y] = game.walk ? game.walk.resolve(player.x, player.y, h, m) : [h, m];
      return l >= 1 || player.dead;
    },
  });
}
function oF(a, e, t, s) {
  return (game, o, i) => {
    const r = a + e,
      l = i.aim(),
      c = game.zoneDecal("circle");
    c.setTint(0.42, 0.22, 0.55);
    c.w = c.h = 2 * t;
    let u = l.x,
      h = l.y,
      m = 0,
      f = 0,
      g = false;
    c.x = u;
    c.y = h;
    c.alpha = 0;
    o.hiddenUntil = game.time + r / 1e3;
    o.setState("attack");
    const y = 260;
    let p = 0,
      b = -1,
      v = false;
    game.addFx({
      view: new Container(),
      update(x) {
        if (b >= 0) {
          b += x;
          const E = Math.min(1, b / ks);
          c.flash = v ? 1 - E : 0;
          c.alpha = 1 - E * E;
          return E < 1 ? false : (c.dispose(), true);
        }
        if (o.dead || o.removed) {
          o.sprite.y = 0;
          o.sprite.alpha = 1;
          b = 0;
          return false;
        }
        if (((p += x), p < a)) {
          const E = i.aim(),
            $ = Math.min(1, x / 240);
          u += (E.x - u) * $;
          h += (E.y - h) * $;
          c.x = u;
          c.y = h;
        }
        c.alpha = Math.min(1, p / 160);
        c.progress = p < a ? 0 : Math.min(1, (p - a) / e);
        const k = Math.min(1, p / 350),
          M = Math.max(0, Math.min(1, (p - (r - y)) / y));
        if (M > 0 && !g) {
          g = true;
          [m, f] = game.walk ? game.walk.nearestWalkable(u, h) : [u, h];
        }
        if (g) {
          o.x = m;
          o.y = f;
        }
        o.sprite.y = -280 * k * (1 - M);
        o.sprite.alpha = 1 - 0.9 * k * (1 - M);
        if (!(p < r)) {
          o.sprite.y = 0;
          o.sprite.alpha = 1;
          o.hiddenUntil = 0;
          v = true;
          b = 0;
          impactFx(game, "dust", u, h, t);
          game.shake(0.3, 5);
          if (!game.player.dead && id({ kind: "circle", x: u, y: h, r: t }, game.player.x, game.player.y)) {
            monsterHitPlayer(game, o, s);
          }
        }
        return false;
      },
    });
    return r / 1e3 + 0.3;
  };
}
function iF(a, e, t, s, n) {
  return (game, i, r) => {
    const l = r.aim(),
      c = detAtan2(l.y - i.y, l.x - i.x),
      u = i.x,
      h = i.y;
    faceToward(i, l.x, l.y);
    groundTelegraph(
      game,
      i,
      { kind: "cone", x: u, y: h, ang: c, r: a, half: e },
      t,
      () => {
        monsterHitPlayer(game, i, n);
        nF(game, detAtan2(game.player.y - h, game.player.x - u), s, 320);
      },
      () => {
        i.setState("attack");
        game.addFx(IJ(u, h, c, a, e, 15267071, 380));
        audio.play("mc_loud", 0.3, 3);
      },
    );
    return t / 1e3 + 0.3;
  };
}
function rF(a, e) {
  return (game) => {
    const n = [];
    let o = 0,
      i = false;
    game.addFx({
      view: new Container(),
      update() {
        const r = game.bosses.filter((boss) => boss.def.group === "kobold" && !boss.dead && !boss.removed);
        if (r.length < 3) {
          if (!i) return false;
          for (const c of n) c.dispose();
          return true;
        }
        if (!i) {
          i = true;
          for (let c = 0; c < 3; c++) {
            const u = game.zoneDecal("rect");
            u.setTint(0.62, 0.4, 0.18);
            u.progress = 1;
            u.h = 12;
            n.push(u);
          }
        }
        const player = game.player;
        for (let c = 0; c < 3; c++) {
          const u = r[c],
            h = r[(c + 1) % 3],
            m = h.x - u.x,
            f = h.y - u.y,
            g = vecLength(m, f) || 1,
            y = n[c];
          if (
            ((y.x = (u.x + h.x) / 2),
            (y.y = (u.y + h.y) / 2),
            (y.w = g),
            (y.rotation = detAtan2(f, m)),
            player.dead || game.time < o)
          )
            continue;
          const p = Math.max(0, Math.min(1, ((player.x - u.x) * m + (player.y - u.y) * f) / (g * g))),
            b = u.x + m * p - player.x,
            v = u.y + f * p - player.y;
          if (b * b + v * v < (12 / 2 + HIT_SLOP) * (12 / 2 + HIT_SLOP)) {
            o = game.time + e;
            monsterHitPlayer(game, u, a);
            if (game.buffValue("slow") <= 0.45) {
              game.addBuff("slow", 0.45, 0.8);
            }
          }
        }
        return false;
      },
    });
  };
}
const lF = 0.86;
function pv(a = 1) {
  const e = assets.fxTextures.get("tex_kobold_sword"),
    container = new Container();
  for (const [s, n] of [
    [-0.55, 0.16],
    [-0.28, 0.34],
    [0, 1],
  ]) {
    const sprite = e ? new Sprite(e) : new Sprite();
    sprite.anchor.set(0.5);
    sprite.rotation = lF + s;
    sprite.alpha = n;
    sprite.scale.set(2.4);
    container.addChild(sprite);
  }
  container.scale.set(a);
  return container;
}
function cF(a, e, t, s, n, o, i, r, l, c) {
  return (game, f, g) => {
    const y = g.aim(),
      p = detAtan2(y.y - f.y, y.x - f.x),
      b = f.x,
      v = f.y,
      x = b + detCos(p) * a,
      k = v + detSin(p) * a;
    faceToward(f, y.x, y.y);
    const M = ei(game, { kind: "line", x: b, y: v, ang: p, len: a, w: e });
    M.alpha = 0;
    const E = pv(),
      container = new Container();
    container.addChild(E);
    container.visible = false;
    const C = { x: b, y: v },
      L = t + s,
      T = L + n + 280,
      q = T + r,
      j = q + l + 220 + l;
    let N = 0,
      D = false,
      R = false,
      B = null,
      U = x,
      z = k;
    game.addFx({
      view: container,
      upright: true,
      lift: 70,
      anchor: C,
      update(Y) {
        const G = () => {
          if ((M.dispose(), B)) for (const A of B) A.d.dispose();
          return true;
        };
        if (f.dead || f.removed) return G();
        N += Y;
        const player = game.player;
        if (N < L) {
          if (((M.alpha = Math.min(1, N / 140)), (M.progress = Math.min(1, N / t)), N < t)) return false;
          if (!container.visible) {
            container.visible = true;
            f.setState("attack");
            audio.play("hammerfall", 0.3, 3);
          }
          const A = Math.min(1, (N - t) / s);
          C.x = b + (x - b) * A;
          C.y = v + (k - v) * A;
          E.rotation += Y * 0.03;
          if (!D && !player.dead && vecLength(player.x - C.x, player.y - C.y) < e / 2 + HIT_SLOP) {
            D = true;
            monsterHitPlayer(game, f, c);
          }
          return false;
        }
        if (((E.rotation += Y * 0.02), !R)) {
          R = true;
          M.dispose();
          C.x = x;
          C.y = k;
          const A = detAtan2(k - f.y, x - f.x),
            _ = vecLength(x - f.x, k - f.y),
            F = f.x,
            V = f.y;
          faceToward(f, x, k);
          groundTelegraph(
            game,
            f,
            { kind: "line", x: F, y: V, ang: A, len: _, w: e + 20 },
            n,
            () => monsterHitPlayer(game, f, c),
            () => {
              f.setState("attack");
              dW(game, { x: F, y: V }, { x, y: k }, 280);
              let J = 0;
              game.addFx({
                view: new Container(),
                update(ne) {
                  if (f.dead) return true;
                  J += ne;
                  const oe = Math.min(1, J / 280),
                    Ie = F + (x - F) * oe,
                    rt = V + (k - V) * oe;
                  [f.x, f.y] = game.walk ? game.walk.resolve(f.x, f.y, Ie, rt) : [Ie, rt];
                  return oe >= 1;
                },
              });
            },
          );
          return false;
        }
        if (N < T) return false;
        if (!B) {
          U = f.x;
          z = f.y;
          container.visible = false;
          const A = g.rnd() * Math.PI;
          B = Array.from({ length: o }, (_, F) => {
            const V = A + (F / o) * Math.PI * 2,
              J = ei(game, { kind: "line", x: U, y: z, ang: V, len: i, w: e });
            J.alpha = 0;
            const ne = pv(0.85),
              container2 = new Container();
            container2.addChild(ne);
            container2.visible = false;
            return { d: J, ang: V, view: container2, blade: ne, out: false, back: false };
          });
          for (const _ of B) {
            const F = { x: U, y: z };
            game.addFx({
              view: _.view,
              upright: true,
              lift: 60,
              anchor: F,
              update() {
                if (f.dead || f.removed || N >= j) return true;
                if (N < q) return false;
                _.view.visible = true;
                const V = N - q,
                  J = V < l ? V / l : V < l + 220 ? 1 : Math.max(0, 1 - (V - l - 220) / l);
                F.x = U + detCos(_.ang) * i * J;
                F.y = z + detSin(_.ang) * i * J;
                _.blade.rotation += 0.35;
                const ne = V >= l + 220,
                  player2 = game.player;
                if (
                  !player2.dead &&
                  (ne ? !_.back : !_.out) &&
                  vecLength(player2.x - F.x, player2.y - F.y) < e / 2 + HIT_SLOP
                ) {
                  if (ne) {
                    _.back = true;
                  } else {
                    _.out = true;
                  }
                  monsterHitPlayer(game, f, c);
                }
                return false;
              },
            });
          }
          f.setState("attack");
          audio.play("hammerfall", 0.35, 3);
        }
        for (const A of B) {
          A.d.alpha = Math.min(1, (N - T) / 140) * (N > j - ks ? Math.max(0, (j - N) / ks) : 1);
          A.d.progress = Math.min(1, (N - T) / r);
        }
        return N < j ? false : G();
      },
    });
    return j / 1e3 + 0.2;
  };
}
const dF = new Set(["kobold", "kobold_2", "kobold_3", "kobold_archer", "kobold_runner"]);
function uF(a, e, t, s) {
  return _g((game, i, r) => {
    var b;
    if ((i.setState("attack"), (b = game.coop) != null && b.replica)) return 1;
    if (game.enemies.some((enemy) => enemy.def.id === "kobold_banner" && !enemy.dead && !enemy.removed))
      return 0.5;
    const l = r.aim(),
      c = detAtan2(i.y - l.y, i.x - l.x);
    let u = i.x + detCos(c) * 150,
      h = i.y + detSin(c) * 150;
    if (game.walk) {
      [u, h] = game.walk.nearestWalkable(u, h);
    }
    const m = game.spawnMinion("kobold_banner", u, h);
    if (!m) return 1;
    m.maxHp = m.hp = Math.max(1, Math.round(i.maxHp * a));
    game.addFx(fxSprite("fx_smoke", u, h, { add: false, scale: 1 }));
    game.events.onAnnounce(
      translate("¡Estandarte de la tribu! Rómpelo: da fuerza a los kobolds y cura a {name}", {
        name: translate(i.def.name),
      }),
    );
    const f = game.zoneDecal("circle");
    f.setTint(0.95, 0.75, 0.25);
    f.w = f.h = 2 * e;
    f.x = u;
    f.y = h;
    f.alpha = 0.55;
    const set = new Set(),
      y = (v) => {
        v.speedMult /= 1 + t;
        v.damage = Math.max(1, Math.round(v.damage / (1 + t)));
      };
    let time = game.time;
    game.addFx({
      view: new Container(),
      update() {
        if (m.dead || m.removed || i.dead || i.removed) {
          for (const k of set) {
            if (!k.dead) {
              y(k);
            }
          }
          f.dispose();
          return true;
        }
        const v = game.time - time;
        if (v < 0.5) return false;
        time = game.time;
        if (i.hp < i.maxHp) {
          i.hp = Math.min(i.maxHp, i.hp + i.maxHp * s * v);
        }
        const x = e * e;
        for (const enemy of game.enemies) {
          if (enemy.dead || enemy.def.boss || !dF.has(enemy.def.id)) continue;
          const M = enemy.x - u,
            E = enemy.y - h,
            $ = M * M + E * E < x;
          if ($ && !set.has(enemy)) {
            set.add(enemy);
            enemy.speedMult *= 1 + t;
            enemy.damage = Math.round(enemy.damage * (1 + t));
          } else {
            if (!$ && set.has(enemy)) {
              set.delete(enemy);
              y(enemy);
            }
          }
        }
        return false;
      },
    });
    return 1;
  }, "kobold_banner");
}
const z2 = new WeakMap();
function hF(a, e, t, s, n, o, i) {
  return _g((game, c, u) => {
    var p;
    c.setState("attack");
    game.events.onAnnounce(
      translate("¡Los kobolds acuden a {name}! Mátalos antes de que lleguen", {
        name: translate(c.def.name),
      }),
    );
    game.shake(0.4, 5);
    const h = [],
      m = !((p = game.coop) != null && p.replica);
    if (m) {
      const b = u.rnd() * Math.PI * 2;
      for (let v = 0; v < a; v++) {
        const x = b + (v * Math.PI * 2) / a;
        for (let k = 0; k < e; k++) {
          const M = (k - (e - 1) / 2) * 70;
          let E = c.x + detCos(x) * t + detCos(x + Math.PI / 2) * M,
            $ = c.y + detSin(x) * t + detSin(x + Math.PI / 2) * M;
          if (game.walk) {
            [E, $] = game.walk.nearestWalkable(E, $);
          }
          const C = game.spawnMinion("kobold_runner", E, $);
          if (C) {
            C.maxHp = C.hp = Math.max(1, Math.round(C.maxHp * n));
            C.busyUntil = 1e9;
            h.push(C);
          }
        }
      }
    }
    const weakSet = new WeakSet(),
      g = () => {
        const b = Math.min(i, (z2.get(c) ?? 0) + 1);
        z2.set(c, b);
        c.guard = b * o;
        c.guardUntil = 1e9;
        groundRing(game, c, c.def.radius * 1.4, 14197322, 360);
      };
    let y = 12;
    game.addFx({
      view: new Container(),
      update(b) {
        if (c.dead || c.removed) return true;
        y -= b / 1e3;
        const v = c.def.radius + 30;
        if (m) {
          let x = 0;
          for (const k of h) {
            if (k.dead || k.removed) continue;
            x++;
            const M = c.x - k.x,
              E = c.y - k.y,
              $ = vecLength(M, E) || 1;
            if ($ < v) {
              k.setState("dead");
              if (game.fxRoom(true)) {
                game.addFx(fxSprite("fx_smoke", k.x, k.y, { add: false, scale: 0.8 }));
              }
              g();
              continue;
            }
            const C = Math.min($, (s * b) / 1e3),
              L = k.x + (M / $) * C,
              T = k.y + (E / $) * C;
            [k.x, k.y] = game.walk ? game.walk.resolve(k.x, k.y, L, T) : [L, T];
            k.face(M, E);
          }
          return x === 0 || y <= 0;
        }
        for (const enemy of game.enemies) {
          if (!(enemy.def.id !== "kobold_runner" || weakSet.has(enemy) || enemy.dead)) {
            if (vecLength(c.x - enemy.x, c.y - enemy.y) < v) {
              weakSet.add(enemy);
              g();
            }
          }
        }
        return y <= 0;
      },
    });
    return 1.5;
  }, "kobold_runner");
}
function pF(a, e, t) {
  return (game, n, o) => {
    const { x: i, y: r } = o.aim(),
      l = 700,
      c = a * 1e3;
    game.events.onAnnounce(translate("¡Duelo! La empalizada no deja salir hasta que caiga"));
    const u = detAtan2(n.y - r, n.x - i);
    let [h, m] = [i + detCos(u) * e * 0.45, r + detSin(u) * e * 0.45];
    if (game.walk) {
      [h, m] = game.walk.nearestWalkable(h, m);
    }
    game.addFx(fxSprite("fx_smoke", n.x, n.y, { add: false, scale: 1.2 }));
    n.x = h;
    n.y = m;
    game.addFx(fxSprite("fx_smoke", h, m, { add: false, scale: 1.2 }));
    n.setState("attack");
    const f = game.zoneDecal("ring", (e - 16) / (e + 16));
    f.setTint(0.6, 0.38, 0.18);
    f.w = f.h = 2 * (e + 16);
    f.x = i;
    f.y = r;
    f.alpha = 0;
    const g = settings.fxQuality === "low" || isTouchDevice ? 16 : 28,
      y = [];
    let p = false;
    for (let E = 0; E < g; E++) {
      const $ = (E / g) * Math.PI * 2,
        C = new Graphics()
          .poly([-7, 0, 7, 0, 6, -40, 0, -54, -6, -40])
          .fill(9067058)
          .rect(-7, -20, 14, 4)
          .fill(5913122),
        container = new Container();
      container.addChild(C);
      container.scale.y = 0;
      y.push(container);
      game.addFx(
        {
          view: container,
          upright: true,
          anchor: { x: i + detCos($) * e, y: r + detSin($) * e },
          update: () => p,
        },
        true,
      );
    }
    const player = game.player;
    let v = null;
    const x = e - HIT_SLOP - 6;
    let k = 0,
      M = 0;
    game.addFx({
      view: new Container(),
      update(E) {
        var j;
        k += E;
        const $ = Math.min(1, k / l),
          C = Math.max(0, (k - c) / 500);
        f.alpha = Math.min(0.9, $) * (1 - Math.min(1, C));
        for (const N of y) {
          N.scale.y = $;
          N.alpha = 1 - Math.min(1, C);
        }
        if (C >= 1 || n.dead || n.removed) {
          f.dispose();
          p = true;
          return true;
        }
        if (k < l * 0.6 || C > 0) return false;
        const L = player.x - i,
          T = player.y - r,
          q = vecLength(L, T) || 1;
        if (
          (v ?? (v = q < e),
          player.dead ||
            (v && q > x
              ? ([player.x, player.y] = [i + (L / q) * x, r + (T / q) * x])
              : !v &&
                q < e + HIT_SLOP + 6 &&
                ([player.x, player.y] = [i + (L / q) * (e + HIT_SLOP + 6), r + (T / q) * (e + HIT_SLOP + 6)]),
            Math.abs(q - e) < HIT_SLOP + 18 &&
              game.time >= M &&
              ((M = game.time + 0.6), monsterHitPlayer(game, n, t))),
          !((j = game.coop) != null && j.replica))
        ) {
          const N = n.x - i,
            D = n.y - r,
            R = vecLength(N, D) || 1,
            B = e - n.def.radius;
          if (R > B) {
            [n.x, n.y] = [i + (N / R) * B, r + (D / R) * B];
          }
        }
        return false;
      },
    });
    return 1.2;
  };
}
function mF(a, e, t, s, n, o, i) {
  return (game, l, c) => {
    const u = c.aim(),
      h = u.x,
      m = u.y,
      f = detAtan2(l.y - m, l.x - h),
      g = c.rnd() < 0.5 ? -1 : 1,
      y = [],
      p = [];
    for (let $ = 0; $ <= e; $++) {
      const C = f + (g * $ * Math.PI * 2) / e;
      y.push(h + detCos(C) * a);
      p.push(m + detSin(C) * a);
    }
    const b = vecLength(y[1] - y[0], p[1] - p[0]),
      v = s / 1e3 / e;
    for (let $ = 0; $ < e; $++) {
      const [C, L] = [y[$], p[$]],
        T = detAtan2(p[$ + 1] - L, y[$ + 1] - C);
      game.schedule($ * v, () => {
        if (!l.dead) {
          groundTelegraph(
            game,
            l,
            { kind: "line", x: C, y: L, ang: T, len: b, w: t },
            s + ($ + 1) * n - $ * v * 1e3,
            () => monsterHitPlayer(game, l, i),
            () => {
              impactFx(game, "fire", y[$ + 1], p[$ + 1], t * 0.6, $ > 0);
              g1(game, l, y[$ + 1], p[$ + 1], t * 0.75, o, i * 0.15);
            },
          );
        }
      });
    }
    let x = -s,
      k = -1;
    const M = l.x,
      E = l.y;
    game.addFx({
      view: new Container(),
      update($) {
        if (l.dead) return true;
        if (((x += $), x < 0)) {
          const T = Math.min(1, (x + s) / s);
          l.x = M + (y[0] - M) * T;
          l.y = E + (p[0] - E) * T;
          return false;
        }
        const C = Math.min(e - 1, Math.floor(x / n));
        if (C !== k) {
          k = C;
          l.setState("attack");
          faceToward(l, y[C + 1], p[C + 1]);
        }
        const L = Math.min(1, (x - C * n) / n);
        l.x = y[C] + (y[C + 1] - y[C]) * L;
        l.y = p[C] + (p[C + 1] - p[C]) * L;
        return x >= e * n;
      },
    });
    return (s + e * n) / 1e3 + 0.3;
  };
}
function fF(a, e, t, s, n) {
  return (o, i, r) => {
    const l = r.aim(),
      c = l.x - a * 1.5,
      u = l.y - a * 1.5;
    i.setState("attack");
    for (let h = 0; h < s; h++)
      o.schedule(h * t, () => {
        if (!i.dead)
          for (let m = 0; m < 3; m++)
            for (let f = 0; f < 3; f++) {
              if ((f + m + h) % 2) continue;
              const g = u + (m + 0.5) * a,
                y = { kind: "line", x: c + f * a + 4, y: g, ang: 0, len: a - 8, w: a - 8 };
              groundTelegraph(
                o,
                i,
                y,
                e,
                () => monsterHitPlayer(o, i, n),
                () => impactFx(o, "water", c + (f + 0.5) * a, g, a * 0.45, f + m > 0),
              );
            }
      });
    return (s - 1) * t + e / 1e3 + 0.2;
  };
}
const H2 = [9416912, 15002610, 9148326];
function gF(a, e, t, s, n, o, i, r) {
  return (game, u, h) => {
    const m = h.aim(),
      f = detAtan2(m.y - u.y, m.x - u.x);
    faceToward(u, m.x, m.y);
    const g = u.x,
      y = u.y,
      p = { kind: "line", x: g, y, ang: f, len: a, w: e };
    groundTelegraph(
      game,
      u,
      p,
      t,
      () => monsterHitPlayer(game, u, i),
      () => {
        u.setState("attack");
        audio.play("hammerfall", 0.3, 3);
        const player = game.player;
        if (!player.dead && id(p, player.x, player.y)) {
          addFxIf(game, mX(game, u, player, s + 160, H2));
          game.schedule(0.11, () => {
            addFxIf(game, effectAt("str_dkhit", player.x, player.y, 0.8));
            addFxIf(
              game,
              UG(game, { x: player.x, y: player.y }, { x: player.x + 30, y: player.y - 20 }, 0.5),
            );
            game.shake(0.15, 3);
          });
          let E = 0;
          game.addFx({
            view: new Container(),
            update($) {
              if (u.dead || player.dead) return true;
              E += $;
              const C = u.x - player.x,
                L = u.y - player.y,
                T = vecLength(C, L) || 1,
                q = Math.min(T - 60, (T * $) / Math.max(1, s - E + $));
              if (q > 0) {
                const D = player.x + (C / T) * q,
                  R = player.y + (L / T) * q;
                [player.x, player.y] = game.walk ? game.walk.resolve(player.x, player.y, D, R) : [D, R];
              }
              if (E < s) return false;
              addFxIf(game, effectAt("str_windhit1", player.x, player.y, 0.7));
              for (let D = 0; D < 2; D++) {
                const R = h.rnd() * Math.PI * 2;
                addFxIf(
                  game,
                  UG(
                    game,
                    { x: player.x, y: player.y },
                    { x: player.x + detCos(R) * 35, y: player.y + detSin(R) * 35 },
                    0.45,
                  ),
                );
              }
              const j = u.x,
                N = u.y;
              groundTelegraph(
                game,
                u,
                { kind: "circle", x: j, y: N, r: n },
                o,
                () => {
                  monsterHitPlayer(game, u, r);
                  addFxIf(game, effectAt("str_dkhit", game.player.x, game.player.y, 0.9));
                },
                () => {
                  u.setState("attack");
                  addFxIf(game, lightningStrike(game, j, N, n));
                  addFxIf(game, fxSprite("fx_smoke", j, N, { add: false, scale: 1 }));
                  game.shake(0.22, 5);
                  audio.play("hammerfall", 0.4, 3);
                },
              );
              return true;
            },
          });
          return;
        }
        const v = { x: g + detCos(f) * a, y: y + detSin(f) * a },
          x = v.x,
          k = v.y;
        addFxIf(game, mX(game, u, v, 430, H2));
        game.schedule(0.11, () => addFxIf(game, fxSprite("fx_smoke", x, k, { add: false, scale: 0.4 })));
        let M = 0;
        game.addFx({
          view: new Container(),
          update(E) {
            M += E;
            const $ = Math.min(1, Math.max(0, (M - 110) / 260));
            v.x = x + (u.x - x) * $;
            v.y = k + (u.y - k) * $;
            return $ >= 1;
          },
        });
      },
    );
    return (t + s + o) / 1e3 + 0.3;
  };
}
function yF(a, e, t, s, n, o) {
  return (game, h, m) => {
    const f = m.aim(),
      g = f.x,
      y = f.y,
      p = h.x,
      b = h.y;
    faceToward(h, g, y);
    h.setState("attack");
    audio.play("hammerfall", 0.2, 3);
    const v = assets.fxTextures.get("tex_spiderweb"),
      container = new Container();
    for (let L = 0; L < 2; L++) {
      const sprite = v ? new Sprite(v) : new Sprite();
      sprite.anchor.set(0.5);
      sprite.tint = 15253640;
      sprite.rotation = L * 0.07;
      container.addChild(sprite);
    }
    game.fxLayer.addChild(container);
    const k = game.zoneDecal("circle", 0);
    k.setTint(0.1, 0.1, 0.14);
    k.progress = 1;
    k.alpha = 0;
    k.x = g;
    k.y = y;
    const M = (m.rnd() < 0.5 ? -1 : 1) * 7,
      E = m.rnd() * Math.PI * 2,
      width = v ? v.width : 64;
    let C = 0;
    game.addFx({
      view: new Container(),
      update(L) {
        if (((C += L), C >= e || h.removed)) {
          container.destroy({ children: true });
          k.dispose();
          return true;
        }
        const T = C / e,
          q = 50 * (1 - T) + detSin(T * Math.PI) * 120,
          j = game.screenPos(p + (g - p) * T, b + (y - b) * T, q);
        container.position.set(j.x, j.y);
        container.rotation = E + M * T;
        const N = ((0.25 + 0.75 * T * T) * 2 * a * game.pixelScale(g, y)) / width;
        container.scale.set(N, N * 0.6);
        container.alpha = Math.min(1, C / 120);
        k.w = k.h = 2 * a * (0.3 + 0.6 * T);
        k.alpha = 0.35 * T;
        return false;
      },
    });
    groundTelegraph(
      game,
      h,
      { kind: "circle", x: g, y, r: a },
      e,
      () => {
        monsterHitPlayer(game, h, n);
        addFxIf(game, effectAt("str_dkhit", game.player.x, game.player.y, 0.7));
        if (game.buffValue("slow") <= 0.85) {
          game.addBuff("slow", 0.85, t);
        }
      },
      () => {
        h.setState("attack");
        addFxIf(game, fxSprite("fx_smoke", g, y, { add: false, scale: 0.9 }));
        game.shake(0.1, 2);
        const L = v ? [game.groundSprite(v, false, false), game.groundSprite(v, false, false)] : [],
          T = t * 1e3,
          q = E + M;
        let j = 0,
          N = false;
        game.addFx({
          view: new Container(),
          update(D) {
            if (((j += D), j >= T + ks || h.removed)) {
              for (const B of L) B.dispose();
              return true;
            }
            if (!N && j >= T) {
              N = true;
              addFxIf(game, fxSprite("fx_smoke", g, y, { add: false, scale: 0.7 }));
            }
            const R = Math.min(1, j / 220);
            for (let B = 0; B < L.length; B++) {
              const U = L[B];
              U.x = g;
              U.y = y;
              U.tint = 15253640;
              U.rotation = q + (1 - R) * 0.4 + B * 0.07;
              U.size = 2.3 * a * (0.65 + 0.35 * (1 - (1 - R) * (1 - R)));
              U.alpha = j < T ? 1 : Math.max(0, 1 - (j - T) / ks);
            }
            return false;
          },
        });
        Na(s, T + 250, o, "slash")(game, h, { aim: () => ({ x: g, y }), rnd: m.rnd });
        game.schedule((T + 250) / 1e3, () => {
          if (!h.dead) {
            addFxIf(game, lightningStrike(game, g, y, s));
            addFxIf(game, fxSprite("fx_smoke", g, y, { add: false, scale: 1 }));
            game.shake(0.22, 5);
            audio.play("hammerfall", 0.4, 3);
          }
        });
      },
    );
    return e / 1e3 + t + 0.6;
  };
}
const bF = 18 / 34;
function G2(a, e, t, s, n, o, i, r) {
  return (game, m, f) => {
    const g = f.aim(),
      y = detAtan2(g.y - m.y, g.x - m.x),
      p = g.x - detCos(y) * 60,
      b = g.y - detSin(y) * 60,
      v = m.x,
      x = m.y;
    faceToward(m, p, b);
    m.setState("attack");
    audio.play("hammerfall", 0.3, 3);
    const k = f.rnd() < 0.5 ? -1 : 1;
    let M = f.rnd() * Math.PI * 2;
    const E = Array.from({ length: a }, () => {
        const F = game.zoneDecal("rect");
        F.h = t;
        F.w = e;
        F.alpha = 0;
        return F;
      }),
      $ = game.zoneDecal("circle", 0);
    $.setTint(0.1, 0.1, 0.14);
    $.progress = 1;
    $.alpha = 0;
    const C = assets.fxTextures.get("tex_goblin_trident"),
      sprite = C ? new Sprite(C) : new Sprite();
    sprite.anchor.set(bF, 1);
    sprite.scale.set(1.8);
    const T = assets.fxTextures.get("tex_lens1"),
      sprite2 = T ? new Sprite(T) : new Sprite();
    sprite2.anchor.set(0.5);
    sprite2.blendMode = "add";
    sprite2.tint = 10473727;
    sprite2.alpha = 0;
    sprite2.y = -sprite.height * 0.86;
    const container = new Container();
    container.addChild(sprite, sprite2);
    const N = { x: v, y: x };
    let D = 0,
      R = 0,
      B = 0,
      U = false,
      z = false;
    const Y = 520,
      G = 520 + s,
      O = G + n * 1e3,
      A = O + 480,
      _ = {
        view: container,
        upright: true,
        anchor: N,
        lift: 70,
        update(F) {
          if (m.dead || m.removed || D >= A) {
            for (const Me of E) Me.dispose();
            $.dispose();
            return true;
          }
          if (((D += F), D < Y)) {
            const Me = D / 520;
            N.x = v + (p - v) * Me;
            N.y = x + (b - x) * Me;
            _.lift = 70 * (1 - Me) + detSin(Me * Math.PI) * 90;
            sprite.rotation = k * (1 - Me) * 4.2;
            $.x = N.x;
            $.y = N.y;
            $.w = $.h = 24 + 26 * Me;
            $.alpha = 0.2 + 0.3 * Me;
            return false;
          }
          if (!U) {
            U = true;
            N.x = p;
            N.y = b;
            _.lift = 0;
            sprite.rotation = 0;
            $.dispose();
            impactFx(game, "thunder", p, b, 50);
            addFxIf(game, lightningStrike(game, p, b, 80));
            addFxIf(game, fxSprite("fx_smoke", p, b, { add: false, scale: 0.9 }));
            game.shake(0.2, 5);
            audio.play("ef_thunderstorm", 0.35, 3);
            for (let Me = 0; Me < 3; Me++) {
              const fe = f.rnd() * Math.PI * 2;
              addFxIf(
                game,
                UG(
                  game,
                  { x: p, y: b },
                  { x: p + detCos(fe) * (40 + f.rnd() * 40), y: b + detSin(fe) * (40 + f.rnd() * 40) },
                  0.6,
                ),
              );
            }
          }
          const V = D - Y,
            J = D >= G && D < O;
          if (J) {
            M += k * o * (F / 1e3);
          }
          const ne = 0.5 + 0.5 * detSin(D * 0.012),
            oe = D >= O ? Math.max(0, 1 - (D - O) / 480) : 1;
          sprite2.alpha = Math.min(1, V / 200) * (0.45 + 0.35 * ne) * oe;
          sprite2.scale.set(0.45 + 0.15 * ne + (D >= O ? 0.4 * (1 - oe) : 0));
          sprite.x = J ? detSin(D * 0.09) * 1.4 : 0;
          if (D >= O) {
            if (!z) {
              z = true;
              impactFx(game, "thunder", p, b, 40, true);
              addFxIf(game, fxSprite("fx_smoke", p, b, { add: false, scale: 0.7 }));
            }
            _.lift = (1 - oe) * 45;
            sprite.alpha = oe;
          }
          const player = game.player;
          let rt = false;
          const ht = D >= O ? oe : 1;
          for (let Me = 0; Me < a; Me++) {
            const fe = M + (Me * Math.PI * 2) / a,
              De = E[Me];
            De.x = p + detCos(fe) * e * 0.5;
            De.y = b + detSin(fe) * e * 0.5;
            De.rotation = fe;
            De.alpha = Math.min(1, V / 140) * ht;
            De.progress = Math.min(1, V / s);
            if (
              J &&
              !player.dead &&
              id({ kind: "line", x: p, y: b, ang: fe, len: e, w: t }, player.x, player.y)
            ) {
              rt = true;
            }
          }
          if (J && D - G >= B * 250) {
            const Me = M + ((B % a) * Math.PI * 2) / a;
            B++;
            addFxIf(game, UG(game, { x: p, y: b }, { x: p + detCos(Me) * e, y: b + detSin(Me) * e }, 0.9));
          }
          if (rt && game.time >= R) {
            R = game.time + i;
            monsterHitPlayer(game, m, r);
            impactFx(game, "thunder", player.x, player.y, 30, true);
            addFxIf(game, effectAt("str_dkhit", player.x, player.y, 0.8));
          }
          return false;
        },
      };
    game.addFx(_);
    m.castLockUntil = game.time + (520 + s) / 1e3 + n + 0.4;
    return 520 / 1e3 + 0.3;
  };
}
function U2(a, e, t, s, n, o, i, r) {
  return (l, c, u) => {
    const h = u.aim(),
      m = u.rnd() * Math.PI * 2,
      f = u.rnd() < 0.5 ? -1 : 1;
    c.setState("attack");
    audio.play("ef_coin", 0.4, 3);
    for (let g = 0; g < a; g++) {
      const y = g / (a - 1),
        p = m + f * y * e * Math.PI * 2,
        b = t + (s - t) * y,
        v = h.x + detCos(p) * b,
        x = h.y + detSin(p) * b;
      groundTelegraph(
        l,
        c,
        { kind: "circle", x: v, y: x, r: n },
        o + g * i * 1e3,
        () => monsterHitPlayer(l, c, r),
        () => impactFx(l, "gold", v, x, n, g % 3 !== 0),
      );
    }
    return o / 1e3 + 0.4;
  };
}
const Hy = new WeakMap();
function vF(a, e, t, s) {
  const n = Hy.get(a) ?? 0;
  if ((Hy.set(a, Math.max(n, a.time + s)), n > a.time)) return;
  const o = () => {
    if (!(e.removed || a.player.dead || a.time >= (Hy.get(a) ?? 0))) {
      monsterHitPlayer(a, e, t);
      impactFx(a, "venom", a.player.x, a.player.y, 22, true);
      a.schedule(0.5, o);
    }
  };
  a.schedule(0.5, o);
}
function wF(a, e, t, s, n, o, i) {
  const r = a.zoneDecal("circle", 0);
  r.setTint(0.45, 0.85, 0.3);
  r.progress = 1;
  r.alpha = 0.7;
  r.x = t;
  r.y = s;
  r.w = r.h = 2 * n;
  impactFx(a, "venom", t, s, n, true);
  for (let l = 1; l <= Math.floor(o / 0.5); l++)
    a.schedule(l * 0.5, () => {
      if (!e.dead && !a.player.dead && vecLength(a.player.x - t, a.player.y - s) < n + HIT_SLOP) {
        monsterHitPlayer(a, e, i);
      }
    });
  a.schedule(o, () => r.dispose());
}
function Rg(a) {
  return Math.max(0, Math.min(3, Math.floor((1 - a.hp / a.maxHp) * 4)));
}
function kF(a, e, t, s, n, o, i, r) {
  return (l, c, u) => {
    const h = u.aim(),
      m = detAtan2(h.y - c.y, h.x - c.x);
    faceToward(c, h.x, h.y);
    const f = u.rnd() < 0.5 ? -1 : 1,
      g = a + Rg(c),
      y = [];
    for (let b = 0, v = g - 1; b <= v; b++, v--) {
      y.push(b);
      if (v !== b) {
        y.push(v);
      }
    }
    const p = t * 0.8 * Math.max(1, (g - 1) / 1.5);
    for (let b = 0; b < g; b++) {
      const v = m + f * (g === 1 ? 0 : (y[b] / (g - 1) - 0.5) * 2 * p);
      l.schedule((b * n) / 1e3, () => {
        if (c.dead) return;
        const x = c.x,
          k = c.y;
        groundTelegraph(
          l,
          c,
          { kind: "cone", x, y: k, r: e, ang: v, half: t },
          s,
          () => {
            monsterHitPlayer(l, c, o);
            vF(l, c, i, r);
          },
          () => {
            c.setState("attack");
            impactFx(l, "venom", x + detCos(v) * e * 0.6, k + detSin(v) * e * 0.6, e * 0.4, b > 0);
          },
        );
      });
    }
    return (s + (g - 1) * n) / 1e3 + 0.3;
  };
}
function xF(a, e, t, s, n, o, i) {
  return (r, l, c) => {
    const u = c.aim(),
      h = detAtan2(u.y - l.y, u.x - l.x);
    faceToward(l, u.x, u.y);
    l.setState("attack");
    audio.play("ef_poisonattack", 0.4, 3);
    const m = a + Rg(l);
    for (let f = 0; f < m; f++) {
      const g = (f - (m - 1) / 2) * e,
        y = u.x - detSin(h) * g,
        p = u.y + detCos(h) * g;
      groundTelegraph(
        r,
        l,
        { kind: "circle", x: y, y: p, r: t },
        s + f * 120,
        () => monsterHitPlayer(r, l, o),
        () => wF(r, l, y, p, t, n, i),
      );
    }
    return s / 1e3 + 0.5;
  };
}
function SF(a, e, t, s, n, o) {
  return (game, r, l) => {
    const c = a + Rg(r),
      u = l.aim(),
      h = detAtan2(u.y - r.y, u.x - r.x),
      m = Math.min(520, vecLength(u.x - r.x, u.y - r.y) + 40);
    faceToward(r, u.x, u.y);
    r.setState("attack");
    for (let f = 0; f < c; f++) {
      const g = h + (f - (c - 1) / 2) * e,
        y = r.x + detCos(g) * m,
        p = r.y + detSin(g) * m;
      groundTelegraph(
        game,
        r,
        { kind: "circle", x: y, y: p, r: t },
        s,
        () => {},
        () => {
          const b = assets.fxTextures.get("tex_spiderweb"),
            v = b ? game.groundSprite(b, false, false) : null;
          if (v) {
            v.x = y;
            v.y = p;
            v.size = 2.3 * t;
            v.rotation = l.rnd() * Math.PI * 2;
          }
          let x = 0;
          game.addFx({
            view: new Container(),
            update(k) {
              if (((x += k), x >= n * 1e3 || r.removed)) {
                if (v != null) {
                  v.dispose();
                }
                return true;
              }
              if (v) {
                v.alpha = Math.min(1, x / 150) * (x > n * 1e3 - ks ? (n * 1e3 - x) / ks : 1);
              }
              const player = game.player;
              if (
                !player.dead &&
                vecLength(player.x - y, player.y - p) < t + HIT_SLOP &&
                game.buffValue("slow") <= o
              ) {
                game.addBuff("slow", o, 0.4);
              }
              return false;
            },
          });
        },
      );
    }
    return s / 1e3 + 0.3;
  };
}
function MF(a, e, t, s, n, o) {
  return _g((game, l, c) => {
    var m;
    if ((l.setState("attack"), (m = game.coop) != null && m.replica)) return 1;
    const u = a + Rg(l),
      h = c.rnd() * Math.PI * 2;
    for (let f = 0; f < u; f++) {
      const g = h + (f / u) * Math.PI * 2;
      let y = l.x + detCos(g) * 120,
        p = l.y + detSin(g) * 120;
      if (game.walk) {
        [y, p] = game.walk.nearestWalkable(y, p);
      }
      const b = game.spawnMinion("argiope_egg", y, p);
      if (!b) continue;
      b.maxHp = b.hp = Math.max(1, Math.round(l.maxHp * e));
      game.addFx(fxSprite("fx_smoke", y, p, { add: false, scale: 0.8 }));
      const v = game.zoneDecal("circle", 0);
      v.setTint(0.45, 0.85, 0.3);
      v.x = y;
      v.y = p;
      v.w = v.h = 2 * n;
      let x = 0;
      game.addFx({
        view: new Container(),
        update(k) {
          return b.dead || b.removed
            ? (v.dispose(), true)
            : ((x += k),
              (v.alpha = Math.min(0.8, x / 300)),
              (v.progress = Math.min(1, x / (t * 1e3))),
              x < t * 1e3
                ? false
                : (v.dispose(),
                  impactFx(game, "venom", b.x, b.y, n),
                  !game.player.dead &&
                    vecLength(game.player.x - b.x, game.player.y - b.y) < n + HIT_SLOP &&
                    monsterHitPlayer(game, l, o),
                  game.summon("argiope_spawn", b.x, b.y, s, 50),
                  b.setState("dead"),
                  true));
        },
      });
    }
    game.events.onAnnounce(translate("¡Saco de huevos! Rómpelos antes de que revienten"));
    return 1;
  }, "argiope_egg");
}
function $F(a, e, t, s, n, o, i) {
  return (r, l, c) => {
    const u = c.aim();
    let h = detAtan2(u.y - l.y, u.x - l.x),
      m = l.x,
      f = l.y;
    faceToward(l, u.x, u.y);
    l.setState("attack");
    for (let g = 0; g < a; g++)
      r.schedule((g * s) / 1e3, () => {
        if (l.dead) return;
        const y = c.aim();
        let p = detAtan2(y.y - f, y.x - m) - h;
        p = detAtan2(detSin(p), detCos(p));
        h += Math.max(-n, Math.min(n, p));
        const [b, v, x] = [m, f, h];
        m += detCos(x) * e;
        f += detSin(x) * e;
        const [k, M] = [m, f];
        groundTelegraph(
          r,
          l,
          { kind: "line", x: b, y: v, ang: x, len: e, w: t },
          o,
          () => monsterHitPlayer(r, l, i),
          () => impactFx(r, "dust", k, M, t * 0.8, g > 0),
        );
      });
    return (a * s + o) / 1e3 + 0.2;
  };
}
function EF(a, e, t, s, n) {
  return (game, i, r) => {
    const l = r.aim(),
      c = detAtan2(l.y - i.y, l.x - i.x),
      u = -detSin(c),
      h = detCos(c),
      f = game.bosses
        .filter((boss) => boss.def.group === i.def.group && !boss.dead && !boss.removed)
        .filter((boss) => boss !== i),
      g = [i, ...f],
      y = 320,
      p = Math.min(450, s * 0.5);
    g.forEach((b, v) => {
      const x = v === 0 ? 0 : (v % 2 ? 1 : -1) * Math.ceil(v / 2) * (e + t),
        k = i.x + u * x,
        M = i.y + h * x,
        E = b.x,
        $ = b.y;
      b.busyUntil = Math.max(b.busyUntil, game.time + (s + y) / 1e3 + 0.3);
      groundTelegraph(game, i, { kind: "line", x: k, y: M, ang: c, len: a, w: e }, s, () =>
        monsterHitPlayer(game, b, n),
      );
      let C = 0,
        L = false;
      game.addFx({
        view: new Container(),
        update(T) {
          if (b.dead || b.removed) return true;
          if (((C += T), C < p)) {
            const D = C / p;
            b.x = E + (k - E) * D;
            b.y = $ + (M - $) * D;
            faceToward(b, k + detCos(c), M + detSin(c));
            return false;
          }
          if (C < s) {
            b.x = k;
            b.y = M;
            return false;
          }
          const q = Math.min(1, (C - s) / y);
          if (!L) {
            L = true;
            b.setState("attack");
            dW(game, { x: k, y: M }, { x: k + detCos(c) * a, y: M + detSin(c) * a }, y);
            if (v === 0) {
              audio.play("hammerfall", 0.3, 3);
            }
          }
          const j = k + detCos(c) * a * q,
            N = M + detSin(c) * a * q;
          [b.x, b.y] = game.walk ? game.walk.resolve(b.x, b.y, j, N) : [j, N];
          return q >= 1;
        },
      });
    });
    return (s + y) / 1e3 + 0.3;
  };
}
function CF(a, e, t, s, n, o, i) {
  return (r, l, c) => {
    const u = l.x,
      h = l.y;
    l.setState("attack");
    let m = c.rnd() * Math.PI * 2;
    for (let f = 0; f < a; f++) {
      const g = 70 + e * (f + 1),
        y = g - t,
        p = m;
      m += (c.rnd() < 0.5 ? -1 : 1) * (1.6 + c.rnd() * 1.4);
      r.schedule(f * o, () => {
        if (l.dead) return;
        const b = r.zoneDecal("cone", s);
        b.setTint(0.45, 0.95, 0.5);
        b.progress = 1;
        b.alpha = 0.85;
        b.x = u;
        b.y = h;
        b.w = b.h = 2 * g;
        b.rotation = p;
        r.schedule(n / 1e3, () => b.dispose());
        groundTelegraph(
          r,
          l,
          { kind: "ring", x: u, y: h, r: g, r0: y },
          n,
          () => {
            let v = detAtan2(r.player.y - h, r.player.x - u) - p;
            v = detAtan2(detSin(v), detCos(v));
            if (Math.abs(v) > s) {
              monsterHitPlayer(r, l, i);
            }
          },
          () => {
            if (f === 0) {
              impactFx(r, "dust", u, h, 60);
            }
            groundRing(r, { x: u, y: h }, g, 14200960, 420);
          },
        );
      });
    }
    return ((a - 1) * o * 1e3 + n) / 1e3 + 0.3;
  };
}
function TF(a, e, t, s) {
  return (game, o) => {
    o.setState("attack");
    const i = o.hp,
      r = game.zoneDecal("ring", 0.78);
    r.setTint(0.45, 0.7, 1);
    r.progress = 1;
    r.w = r.h = 2 * ((o.def.radius ?? 28) + 22);
    let l = 0,
      c = 0;
    game.addFx({
      view: new Container(),
      update(u) {
        if (
          ((l += u),
          (r.x = o.x),
          (r.y = o.y),
          (r.alpha = 0.8 * Math.min(1, l / 150) * (l > a * 1e3 - ks ? Math.max(0, (a * 1e3 - l) / ks) : 1)),
          o.dead || o.removed || l >= a * 1e3)
        ) {
          r.dispose();
          return true;
        }
        if (o.hp < i && ((o.hp = i), game.time >= c)) {
          c = game.time + 1;
          const h = o.x,
            m = o.y;
          groundTelegraph(
            game,
            o,
            { kind: "circle", x: h, y: m, r: e },
            t,
            () => monsterHitPlayer(game, o, s),
            () => impactFx(game, "dust", h, m, e),
          );
        }
        return false;
      },
    });
    return a + 0.2;
  };
}
function AF(a, e, t, s, n, o) {
  return (i, r, l) => {
    for (let c = 0; c < a; c++)
      i.schedule(c * n, () => {
        if (r.dead) return;
        const u = l.aim(),
          h = r.x,
          m = r.y,
          f = detAtan2(u.y - m, u.x - h);
        faceToward(r, u.x, u.y);
        groundTelegraph(
          i,
          r,
          { kind: "cone", x: h, y: m, r: e, ang: f, half: t },
          s,
          () => monsterHitPlayer(i, r, o),
          () => {
            r.setState("attack");
            addFxIf(i, IJ(h, m, f, e, t, 16773576));
            audio.play("hammerfall", 0.25, 3);
          },
        );
      });
    return ((a - 1) * n * 1e3 + s) / 1e3 + 0.3;
  };
}
const LF = 0.022;
const jF = 2.5;
function PF(a, e, t, s, n, o) {
  return (game, r, l) => {
    const c = game.zoneDecal("circle", 0);
    c.w = c.h = 2 * t;
    c.alpha = 0;
    const u = [0, Math.PI].map((g) => {
      const y = pv(0.8),
        p = { x: r.x, y: r.y };
      return { view: y, at: p, a0: g };
    });
    let h = 0,
      m = 0,
      f = 0;
    for (const g of u) {
      g.view.visible = false;
      game.addFx({
        view: g.view,
        upright: true,
        lift: 40,
        anchor: g.at,
        update() {
          if (h >= s + a * 1e3 || r.dead || r.removed) return true;
          if (h < s) return false;
          const y = g.a0 + f;
          g.at.x = r.x + detCos(y) * t * 0.7;
          g.at.y = r.y + detSin(y) * t * 0.7;
          g.view.rotation = f * jF;
          g.view.visible = true;
          return false;
        },
      });
    }
    game.addFx({
      view: new Container(),
      update(g) {
        if (r.dead || r.removed || h >= s + a * 1e3) {
          c.dispose();
          return true;
        }
        if (
          ((h += g),
          (c.x = r.x),
          (c.y = r.y),
          (c.alpha = Math.min(1, h / 140)),
          (c.progress = Math.min(1, h / s)),
          h < s)
        )
          return false;
        const y = l.aim(),
          p = y.x - r.x,
          b = y.y - r.y,
          v = vecLength(p, b) || 1,
          x = Math.min(v, (e * g) / 1e3),
          k = r.x + (p / v) * x,
          M = r.y + (b / v) * x;
        if (
          (([r.x, r.y] = game.walk ? game.walk.resolve(r.x, r.y, k, M) : [k, M]),
          (f += g * LF),
          game.time >= m)
        ) {
          m = game.time + n;
          r.setState("attack");
          const player = game.player;
          if (!player.dead && vecLength(player.x - r.x, player.y - r.y) < t + HIT_SLOP) {
            monsterHitPlayer(game, r, o);
          }
        }
        return false;
      },
    });
    return s / 1e3 + a + 0.2;
  };
}
function qF(a, e, t, s, n, o) {
  return (i, r, l) => {
    const c = l.aim(),
      u = detAtan2(c.y - r.y, c.x - r.x),
      h = r.x,
      m = r.y;
    faceToward(r, c.x, c.y);
    for (let f = 0; f < a; f++) {
      const g = u + (f - (a - 1) / 2) * s;
      groundTelegraph(
        i,
        r,
        { kind: "line", x: h, y: m, ang: g, len: e, w: t },
        n,
        () => monsterHitPlayer(i, r, o),
        () => {
          if (f === 0) {
            r.setState("attack");
            audio.play("hammerfall", 0.3, 3);
          }
          addFxIf(i, IJ(h, m, g, e * 0.55, 0.12, 16773576));
        },
      );
    }
    return n / 1e3 + 0.4;
  };
}
function eA(a, e, t, s, n, o) {
  const i = n - t,
    r = o - s,
    l = i * i + r * r || 1,
    c = Math.max(0, Math.min(1, ((a - t) * i + (e - s) * r) / l)),
    u = t + i * c - a,
    h = s + r * c - e;
  return u * u + h * h;
}
const mv = 1.212;
const _F = 85.4;
const K2 = [1 / 40, 80 / 92];
function IF(a, e, t, s, n) {
  return (game, i, r) => {
    const l = r.aim(),
      c = detAtan2(l.y - i.y, l.x - i.x),
      u = r.rnd() < 0.5 ? -1 : 1,
      h = i.x,
      m = i.y,
      f = game.zoneDecal("ring", 0.94);
    f.x = h;
    f.y = m;
    f.w = f.h = 2 * a;
    f.progress = 1;
    f.alpha = 0;
    const g = game.zoneDecal("rect");
    g.h = e;
    g.w = a;
    g.alpha = 0;
    const y = game.zoneDecal("cone", 0.3);
    y.setTint(1, 0.97, 0.9);
    y.progress = 1;
    y.alpha = 0;
    y.x = h;
    y.y = m;
    y.w = y.h = 2 * a;
    const p = assets.fxTextures.get("tex_goblin_spear"),
      b = [
        [0.3, 0.16],
        [0.15, 0.34],
        [0, 1],
      ].map(([M, E]) => {
        const sprite = p ? new Sprite(p) : new Sprite();
        sprite.anchor.set(K2[0], K2[1]);
        sprite.alpha = E;
        sprite.visible = false;
        game.fxLayer.addChild(sprite);
        return { s: sprite, lag: M };
      });
    let v = 0,
      x = false,
      k = 0;
    i.setState("attack");
    game.addFx({
      view: new Container(),
      update(M) {
        const E = () => {
          f.dispose();
          g.dispose();
          y.dispose();
          for (const N of b) N.s.destroy();
          return true;
        };
        if (i.dead || i.removed) return E();
        v += M;
        const $ = v < t ? 0 : Math.min(1, (v - t) / s),
          C = c + u * $ * Math.PI * 2;
        if (
          ((g.x = h + detCos(C) * a * 0.5),
          (g.y = m + detSin(C) * a * 0.5),
          (g.rotation = C),
          (g.alpha = Math.min(1, v / 140) * (v < t ? 1 : 0.5)),
          (g.progress = Math.min(1, v / t)),
          (f.alpha = 0.35 * Math.min(1, v / 140)),
          v < t)
        )
          return false;
        const L = game.screenPos(h, m, 30);
        for (const N of b) {
          const D = C - u * N.lag,
            R = game.screenPos(h + detCos(D) * a, m + detSin(D) * a, 30),
            B = vecLength(R.x - L.x, R.y - L.y);
          N.s.visible = true;
          N.s.position.set(L.x, L.y);
          N.s.rotation = detAtan2(R.y - L.y, R.x - L.x) + mv;
          N.s.scale.set(B / _F);
        }
        y.rotation = C - u * 0.3;
        y.alpha = 0.4 * (1 - $ * 0.3);
        const T = h + detCos(C) * a,
          q = m + detSin(C) * a;
        for (; k < 12 && $ >= (k + 0.5) / 12; ) {
          k++;
          addFxIf(game, fxSprite("fx_smoke", T, q, { add: false, scale: 0.55 }));
        }
        const player = game.player;
        if (
          !x &&
          !player.dead &&
          eA(player.x, player.y, h, m, T, q) < (e / 2 + HIT_SLOP) * (e / 2 + HIT_SLOP)
        ) {
          x = true;
          monsterHitPlayer(game, i, n);
          addFxIf(game, effectAt("str_windhit2", player.x, player.y, 0.9));
          game.shake(0.2, 4);
          audio.play("hammerfall", 0.35, 3);
        }
        return $ < 1 ? false : E();
      },
    });
    return (t + s) / 1e3 + 0.3;
  };
}
function V2(a, e, t, s, n, o, i, r, l, c) {
  return (u, h, m) => {
    const f = m.aim(),
      g = detAtan2(f.y - h.y, f.x - h.x),
      y = h.x,
      p = h.y;
    faceToward(h, f.x, f.y);
    const b = y + detCos(g) * a,
      v = p + detSin(g) * a;
    groundTelegraph(
      u,
      h,
      { kind: "line", x: y, y: p, ang: g, len: a, w: e },
      t,
      () => {
        monsterHitPlayer(u, h, l);
        addFxIf(u, effectAt("str_dkhit", u.player.x, u.player.y, 0.9));
      },
      () => {
        h.setState("attack");
        impactFx(u, "thunder", b, v, 40, true);
        addFxIf(u, UG(u, { x: y, y: p }, { x: b, y: v }, 1.2));
        audio.play("ef_thunderstorm", 0.35, 3);
        let x = b,
          k = v;
        for (let M = 0; M < s; M++)
          u.schedule(M * r, () => {
            if (h.dead) return;
            const E = m.aim(),
              $ = E.x - x,
              C = E.y - k,
              L = vecLength($, C) || 1,
              T = Math.min(L, n),
              [q, j] = [x, k];
            x += ($ / L) * T;
            k += (C / L) * T;
            const [N, D] = [x, k];
            groundTelegraph(
              u,
              h,
              { kind: "circle", x: N, y: D, r: o },
              i,
              () => monsterHitPlayer(u, h, c),
              () => {
                impactFx(u, "thunder", N, D, o, M > 0);
                addFxIf(u, UG(u, { x: q, y: j }, { x: N, y: D }, 1));
                addFxIf(u, fxSprite("fx_smoke", N, D, { add: false, scale: 0.6 }));
              },
            );
          });
      },
    );
    h.castLockUntil = u.time + (t + (s - 1) * r * 1e3 + i) / 1e3 + 0.3;
    return t / 1e3 + 0.3;
  };
}
const RF = "goblin";
function W2(a, e, t, s, n, o) {
  return (game, u, h) => {
    const m = h.aim(),
      f = m.x,
      g = m.y,
      y = Math.floor(h.rnd() * 4),
      p = (h.rnd() - 0.5) * 0.8;
    u.setState("attack");
    faceToward(u, f, g);
    audio.play("mc_loud", 0.35, 2);
    const b = Array.from({ length: 5 }, () => {
        const T = game.zoneDecal("rect");
        T.h = e;
        T.alpha = 0;
        return T;
      }),
      v = settings.fxQuality === "low" || isTouchDevice ? 3 : 5,
      x = [];
    for (let T = 0; T < 4; T++)
      for (let q = 0; q < v; q++) {
        const sheetSprite = new SheetSprite(assets.sheet(RF), "idle"),
          container = new Container();
        container.addChild(sheetSprite);
        container.visible = false;
        container.alpha = 0;
        x.push({
          view: container,
          s: sheetSprite,
          at: { x: f, y: g },
          side: T,
          frac: (q + 0.5) / v,
          on: false,
        });
      }
    for (const T of x)
      game.addFx({
        view: T.view,
        upright: true,
        anchor: T.at,
        update(q) {
          T.s.update(q);
          return k >= s + n + 420 || u.dead || u.removed;
        },
      });
    let k = 0,
      M = false,
      E = 0,
      $ = false,
      C = false,
      L = false;
    game.addFx({
      view: new Container(),
      update(T) {
        const q = () => {
          for (const _ of b) _.dispose();
          return true;
        };
        if (u.dead || u.removed) return q();
        k += T;
        const j = k < s ? 0 : Math.min(1, (k - s) / n),
          N = a + (50 - a) * j,
          D = [
            [f - N, g - N],
            [f + N, g - N],
            [f + N, g + N],
            [f - N, g + N],
          ],
          R = 2 * N,
          B = 0.5 + p,
          U = Math.max(0, B - t / 2 / R),
          z = Math.min(1, B + t / 2 / R),
          Y = [];
        for (let _ = 0; _ < 4; _++) {
          const [F, V] = D[_],
            [J, ne] = D[(_ + 1) % 4];
          if (_ !== y) {
            Y.push([F, V, J, ne]);
          } else {
            if (U > 0.001) {
              Y.push([F, V, F + (J - F) * U, V + (ne - V) * U]);
            }
            if (z < 0.999) {
              Y.push([F + (J - F) * z, V + (ne - V) * z, J, ne]);
            }
          }
        }
        const G = k >= s && j < 1,
          O = k >= s + n ? Math.max(0, 1 - (k - s - n) / 420) : 1;
        b.forEach((_, F) => {
          const V = Y[F];
          if (!V) {
            _.alpha = 0;
            return;
          }
          _.x = (V[0] + V[2]) / 2;
          _.y = (V[1] + V[3]) / 2;
          _.w = vecLength(V[2] - V[0], V[3] - V[1]);
          _.rotation = detAtan2(V[3] - V[1], V[2] - V[0]);
          _.alpha = Math.min(1, k / 140) * O;
          _.progress = Math.min(1, k / s);
        });
        const A = Math.max(N, 105);
        for (const _ of x) {
          const F = f + (_.side === 1 || _.side === 2 ? A : -A),
            V = g + (_.side >= 2 ? A : -A),
            J = (_.side + 1) % 4,
            ne = f + (J === 1 || J === 2 ? A : -A),
            oe = g + (J >= 2 ? A : -A);
          _.at.x = F + (ne - F) * _.frac;
          _.at.y = V + (oe - V) * _.frac;
          const Ie = _.side === y && _.frac > U - 0.06 && _.frac < z + 0.06;
          if (!C) {
            if (!Ie && k >= (_.frac * 0.6 + _.side * 0.05) * s && !_.on) {
              _.on = true;
              _.view.visible = true;
              _.s.dir = yl(f - _.at.x || 0.01, g - _.at.y);
              addFxIf(game, fxSprite("fx_smoke", _.at.x, _.at.y, { add: false, scale: 0.5 }));
            }
          }
          if (_.on) {
            _.view.alpha = Math.min(1, _.view.alpha + T / 200) * (Ie ? 0 : 1) * O;
            _.view.visible = !Ie && O > 0;
          }
        }
        if (k >= s && !C) {
          C = true;
          for (const _ of x) _.s.play("walk");
        }
        if (C && !L && N <= 105) {
          L = true;
          for (const _ of x) _.s.play("idle");
        }
        if (G && k - s >= E * 300) {
          for (let _ = 0; _ < 4; _++) {
            const F = x[_ * v + (E % v)];
            if (F != null && F.view.visible) {
              addFxIf(game, fxSprite("fx_smoke", F.at.x, F.at.y, { add: false, scale: 0.35 }));
            }
          }
          E++;
        }
        if (!$ && j >= 1) {
          $ = true;
          for (const _ of x) {
            if (_.view.visible) {
              _.s.play("attack", false, true);
            }
          }
          addFxIf(game, lightningStrike(game, f, g, 150));
          addFxIf(game, fxSprite("fx_smoke", f, g, { add: false, scale: 1 }));
          game.shake(0.2, 4);
          audio.play("hammerfall", 0.4, 3);
          game.schedule((420 / 1e3) * 0.6, () => {
            for (const _ of x) {
              if (_.view.visible) {
                addFxIf(game, fxSprite("fx_smoke", _.at.x, _.at.y, { add: false, scale: 0.55 }));
              }
            }
          });
        }
        if (k >= s) {
          const player = game.player;
          if (
            !M &&
            !player.dead &&
            j < 1 &&
            Y.some(
              (F) => eA(player.x, player.y, F[0], F[1], F[2], F[3]) < (e / 2 + HIT_SLOP) * (e / 2 + HIT_SLOP),
            )
          ) {
            M = true;
            monsterHitPlayer(game, u, o);
            addFxIf(game, effectAt("str_dkhit", player.x, player.y, 0.9));
            game.shake(0.15, 3);
          }
        }
        return k < s + n + 420 ? false : q();
      },
    });
    u.castLockUntil = game.time + (s + n) / 1e3 + 0.3;
    return 0.8;
  };
}
function BF(a, e, t, s, n) {
  return (game, c, u) => {
    const h = assets.fxTextures.get("tex_goblin_spear");
    c.setState("attack");
    for (let m = 0; m < a; m++)
      game.schedule(m * s, () => {
        if (c.dead) return;
        const f = u.aim(),
          g = c.x,
          y = c.y,
          p = f.x,
          b = f.y;
        faceToward(c, p, b);
        c.setState("attack");
        audio.play("hammerfall", 0.25, 3);
        groundTelegraph(game, c, { kind: "circle", x: p, y: b, r: e }, t, () => {
          monsterHitPlayer(game, c, n);
          addFxIf(game, effectAt("str_dkhit", game.player.x, game.player.y, 0.8));
        });
        const v = game.zoneDecal("circle", 0);
        v.setTint(0.1, 0.1, 0.14);
        v.progress = 1;
        v.alpha = 0;
        const sprite = h ? new Sprite(h) : new Sprite();
        sprite.anchor.set(0.5);
        sprite.scale.set(1.6);
        game.fxLayer.addChild(sprite);
        let k = 0,
          M = false;
        game.addFx({
          view: new Container(),
          update(E) {
            if (((k += E), k >= t + 1500 + 350 || c.removed)) {
              sprite.destroy();
              v.dispose();
              return true;
            }
            if (k < t) {
              const L = k / t,
                T = g + (p - g) * L,
                q = y + (b - y) * L,
                j = 60 * (1 - L) + detSin(L * Math.PI) * 110,
                N = game.screenPos(T, q, j),
                D = Math.min(1, L + 0.04),
                R = game.screenPos(
                  g + (p - g) * D,
                  y + (b - y) * D,
                  60 * (1 - D) + detSin(D * Math.PI) * 110,
                );
              sprite.position.set(N.x, N.y);
              sprite.rotation = detAtan2(R.y - N.y, R.x - N.x || 0.01) + mv;
              v.x = T;
              v.y = q;
              v.w = v.h = 20 + 22 * L;
              v.alpha = 0.2 + 0.25 * L;
              return false;
            }
            if (!M) {
              M = true;
              v.alpha = 0;
              sprite.anchor.set(31 / 40, 0);
              const L = game.screenPos(p, b, 0);
              sprite.position.set(L.x, L.y + 4);
              const T = p - g >= 0 ? 1 : -1;
              sprite.rotation = Math.PI / 2 + mv - T * 0.35;
              addFxIf(game, fxSprite("fx_smoke", p, b, { add: false, scale: 0.6 }));
              addFxIf(game, lightningStrike(game, p, b, e * 0.8));
              game.shake(0.12, 3);
              audio.play("hammerfall", 0.3, 3);
            }
            const $ = game.screenPos(p, b, 0);
            sprite.position.set($.x, $.y + 4);
            const C = k - t - 1500;
            if (C > 0) {
              if (sprite.alpha === 1) {
                addFxIf(game, fxSprite("fx_smoke", p, b, { add: false, scale: 0.45 }));
              }
              sprite.alpha = Math.max(0, 1 - C / 350) * 0.999;
            }
            return false;
          },
        });
      });
    return ((a - 1) * s * 1e3 + t) / 1e3 + 0.3;
  };
}
const bossSkill = (a, e, t, s) => ({ name: a, cd: e, range: t, run: s });
const ARENA = { x: 2560, y: 2560, r: 768 };

export {
  $F,
  $O,
  AF,
  AO,
  ARENA,
  BF,
  BO,
  CF,
  CO,
  DO,
  EF,
  FO,
  G2,
  GO,
  HO,
  IF,
  IO,
  JO,
  JT,
  KO,
  LO,
  MF,
  MO,
  NO,
  PF,
  PO,
  QO,
  SF,
  SO,
  TF,
  TO,
  U2,
  UO,
  V2,
  VO,
  W2,
  WO,
  WT,
  XO,
  YO,
  YT,
  ZO,
  _O,
  bO,
  bossSkill,
  cF,
  eF,
  es,
  fF,
  gF,
  hF,
  hv,
  iF,
  jO,
  kF,
  kO,
  mF,
  oF,
  pF,
  qF,
  qO,
  rF,
  tF,
  uF,
  vO,
  wO,
  xF,
  yF,
  yO,
  zO,
};
