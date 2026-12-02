import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { assets } from "../motor/recursos.js";
import { Er, s1 } from "../motor/cena.js";
import { SheetSprite } from "../motor/sprite-animado.js";
import { Ir, Xu_2 as Xu } from "./circulos-magicos.js";
import { lightningStrike } from "./raios-desenho.js";

function aP(t, e, a, o, s, n, r, i) {
  for (const { e: l, ux, uy } of o) {
    let u = s.get(l);
    if (
      (u || s.set(l, (u = [])),
      i && !l.dead && r < 0.75 && u.push({ x: l.x, y: l.y, t: n, s: 0.7 + Math.random() * 0.6 }),
      r < 0.7 && !l.dead)
    ) {
      const m = 1 - r / 0.7,
        h = t.pixelScale(l.x, l.y);
      for (const p of [-12, 0, 12]) {
        const f = l.x - uy * p,
          v = l.y + ux * p,
          g = t.screenPos(f - ux * 16, v - uy * 16, 22),
          b = t.screenPos(f - ux * (50 + Math.abs(p)), v - uy * (50 + Math.abs(p)), 22);
        e.moveTo(g.x, g.y)
          .lineTo(b.x, b.y)
          .stroke({ color: 15398143, width: 2.5 * h, alpha: 0.85 * m, cap: "round" });
      }
    }
    tP(t, a, u, n, 380);
  }
}
function tP(t, e, a, o, s) {
  for (const n of a) {
    const r = Math.min(1, (o - n.t) / s);
    if (r >= 1) continue;
    const i = t.screenPos(n.x, n.y, 4),
      l = t.pixelScale(n.x, n.y);
    e.circle(i.x, i.y, (6 + 10 * r) * n.s * l).fill({ color: 12887162, alpha: 0.5 * (1 - r) });
  }
}
function $G(game, e, a, o) {
  const s = e.x,
    n = e.y;
  game.addFx(lightningStrike(game, s, n, a));
  const gfx = new Graphics();
  gfx.blendMode = "add";
  const gfx2 = new Graphics();
  game.fxLayer.addChild(gfx2);
  game.fxLayer.addChild(gfx);
  const l = Array.from({ length: 18 }, (p, f) => ({
      a: (f / 18) * Math.PI * 2 + Math.random() * 0.2,
      len: 0.25 + Math.random() * 0.2,
    })),
    d = o.map((p) => {
      const dist = Math.hypot(p.x - s, p.y - n) || 1;
      return { e: p, ux: (p.x - s) / dist, uy: (p.y - n) / dist };
    }),
    map = new Map(),
    u = 650;
  let m = 0,
    h = 0;
  return {
    view: new Container(),
    update(p) {
      m += p;
      const f = Math.min(1, m / u);
      gfx.clear();
      gfx2.clear();
      const v = game.pixelScale(s, n),
        g = Math.min(1, m / 300);
      if (g < 1) {
        const x = 1 - (1 - g) ** 2;
        for (const M of l) {
          const w = a * (0.25 + 0.95 * x),
            C = w - a * M.len,
            E = game.screenPos(s + Math.cos(M.a) * C, n + Math.sin(M.a) * C, 14),
            A = game.screenPos(s + Math.cos(M.a) * w, n + Math.sin(M.a) * w, 14);
          gfx
            .moveTo(E.x, E.y)
            .lineTo(A.x, A.y)
            .stroke({ color: 16186111, width: 3 * v * (1 - g), alpha: 0.9 * (1 - g), cap: "round" });
        }
        const y = game.screenPos(s, n, 0);
        gfx.ellipse(y.x, y.y, a * x * v, a * x * v * 0.5).stroke({
          color: 16777215,
          width: 6 * v * (1 - g),
          alpha: 0.7 * (1 - g),
        });
      }
      const b = m - h > 45;
      if (b) {
        h = m;
      }
      aP(game, gfx, gfx2, d, map, m, f, b);
      return f < 1 ? false : (gfx.destroy(), gfx2.destroy(), true);
    },
  };
}
function YG(t, e, a, o, s = false) {
  const player = t.player,
    gfx = new Graphics();
  gfx.blendMode = "add";
  const gfx2 = new Graphics();
  t.fxLayer.addChild(gfx2);
  t.fxLayer.addChild(gfx);
  const l = [],
    map = new Map(),
    c = [],
    u = [],
    m = 500,
    h = 28,
    p = 340;
  let f = 0,
    v = 0,
    g = -h,
    b = false;
  const x = () => {
    const container = new Container();
    for (const child of player.sprite.children) {
      if (!child.visible || !(child instanceof Sprite)) continue;
      const w = s1(new Sprite(child.texture));
      w.anchor.copyFrom(child.anchor);
      w.position.copyFrom(child.position);
      container.addChild(w);
    }
    container.scale.copyFrom(player.sprite.scale);
    container.position.set(player.x, player.y);
    container.zIndex = player.y - 1;
    t.entityLayer.addChild(container);
    u.push({ view: container, t: f });
  };
  return {
    view: new Container(),
    update(y) {
      f += y;
      const M = Math.min(1, f / a);
      if (!b) {
        for (const C of o(M)) l.push({ ...C, at: f });
        if (f - g >= h) {
          g = f;
          x();
        }
        if (M >= 1) {
          b = true;
        }
      }
      for (const C of u) {
        const E = Math.min(1, (f - C.t) / p);
        C.view.alpha = 0.75 * (1 - E) * (1 - E);
        for (const child of C.view.children)
          child.tint = s ? (E < 0.35 ? 16760960 : 16734762) : E < 0.35 ? 16773296 : 16758858;
      }
      for (const C of u.filter((E) => f - E.t >= p)) C.view.destroy({ children: true });
      u.splice(0, u.length, ...u.filter((C) => f - C.t < p));
      gfx.clear();
      gfx2.clear();
      const w = f - v > 35;
      if (w) {
        v = f;
      }
      if (M < 1 && w) {
        c.push({ x: player.x + e.x * 30, y: player.y + e.y * 30, t: f, s: 0.9 + Math.random() * 0.6 });
      }
      tP(t, gfx2, c, f, 420);
      for (const C of l) aP(t, gfx, gfx2, [C], map, f, Math.min(1, (f - C.at) / m), w);
      return !b || f < a + m || u.length ? false : (gfx.destroy(), gfx2.destroy(), true);
    },
  };
}
function XG(t, e, a, o, s, n) {
  for (const i of e) {
    if (i.dead) {
      e.delete(i);
    }
  }
  if (e.size >= n) return;
  const r = t.enemiesInRadius(a, o, s).filter((i) => !i.def.boss && !e.has(i));
  if (r.length > n - e.size) {
    r.sort(
      (i, l) =>
        (i.x - a) * (i.x - a) + (i.y - o) * (i.y - o) - ((l.x - a) * (l.x - a) + (l.y - o) * (l.y - o)),
    );
  }
  for (let i = 0; i < r.length && e.size < n; i++) e.add(r[i]);
}
const JG = 250;
function QG(game, e, a, o, s, n, r = {}) {
  const i = !!r.deity,
    container = new Container(),
    d = Er(new Graphics().ellipse(0, 0, 18, 7).fill({ color: 0, alpha: 0.35 }), "shadow", 0, 0.4),
    sheetSprite = new SheetSprite(assets.sheet("npc_vending"), "idle");
  sheetSprite.loop = true;
  container.addChild(d, sheetSprite);
  container.position.set(e, a);
  container.zIndex = a;
  game.entityLayer.addChild(container);
  const u = game.groundSprite(Ir(0.94));
  u.tint = i ? 16747224 : 16765802;
  u.x = e;
  u.y = a;
  u.size = o * 2;
  const m = r.blastR && r.blastR < o - 1 ? game.groundSprite(Ir(0.94)) : null;
  if (m) {
    m.tint = 16765802;
    m.x = e;
    m.y = a;
    m.size = r.blastR * 2;
    m.alpha = 0;
  }
  const h = i ? s1(new SheetSprite(assets.sheet("npc_vending"), "idle")) : null;
  if (h) {
    h.tint = 16751328;
    h.scale.set(1.12, 1.05);
    container.addChild(h);
  }
  u.alpha = 0;
  const p = 260,
    f = 1e3,
    v = { x: e, y: a, r: o, onHit: r.onHit, speed: r.speed };
  let g = 0,
    b = false,
    x = 0,
    y = 0;
  return {
    view: new Container(),
    update(M) {
      g += M;
      sheetSprite.update(M);
      const w = Math.min(1, g / p);
      if (
        ((sheetSprite.y = -220 * (1 - w * w)),
        h &&
          ((h.texture = sheetSprite.texture),
          h.anchor.copyFrom(sheetSprite.anchor),
          h.position.copyFrom(sheetSprite.position),
          (h.alpha = b ? 0.35 + 0.25 * Math.sin(g / 120) : 0)),
        d.scale.set(0.4 + 0.6 * w),
        !b &&
          w >= 1 &&
          ((b = true),
          r.max && (v.only = new Set()),
          (game.lure = v),
          game.addFx(lightningStrike(game, e, a, 70)),
          game.shake(0.12, 3)),
        b)
      ) {
        if (v.only && g >= x) {
          x = g + JG;
          XG(game, v.only, e, a, o, r.max);
        }
        if (r.onBoss && g >= y) {
          y = g + (r.bossEvery ?? 500);
          r.onBoss();
        }
        u.alpha = 0.35 + 0.15 * Math.sin(g / 140);
        if (m) {
          m.alpha = 0.5 + 0.15 * Math.sin(g / 140);
        }
        const C = s - g;
        if (C < f) {
          const E = 1 - C / f;
          sheetSprite.x = Math.sin(g / 18) * 3 * E;
          sheetSprite.tint = Math.sin(g / (90 - 60 * E)) > 0 ? 16752784 : 16777215;
        }
      }
      return g < s
        ? false
        : (game.lure === v && (game.lure = null),
          n(),
          u.dispose(),
          m == null || m.dispose(),
          container.destroy({ children: true }),
          true);
    },
  };
}
function ZG(game, e, a, o, s = 10) {
  const n = game.groundSprite(Xu());
  n.tint = 16765802;
  n.x = e;
  n.y = a;
  n.alpha = 0;
  const r = game.groundSprite(Ir(0.86));
  r.tint = 16773296;
  r.x = e;
  r.y = a;
  r.alpha = 0;
  const container = new Container();
  game.fxLayer.addChild(container);
  const l = Array.from({ length: s }, (u, m) => {
      const sheetSprite = new SheetSprite(assets.sheet("fx_coin"), "a0");
      sheetSprite.loop = true;
      sheetSprite.time = Math.random() * 600;
      container.addChild(sheetSprite);
      const p = (m / s) * Math.PI * 2 + Math.random() * 0.4;
      return { s: sheetSprite, a: p, d: o * (0.5 + Math.random() * 0.6), up: 50 + Math.random() * 50 };
    }),
    d = 620;
  let c = 0;
  return {
    view: new Container(),
    update(u) {
      c += u;
      const m = Math.min(1, c / d),
        h = 1 - (1 - m) ** 2;
      n.size = o * 2.4 * (0.4 + 0.6 * h);
      n.alpha = 0.9 * (1 - m);
      r.size = o * 2 * (0.2 + 0.8 * h);
      r.alpha = 0.95 * (1 - m * m);
      for (const p of l) {
        p.s.update(u);
        const f = e + Math.cos(p.a) * p.d * h,
          v = a + Math.sin(p.a) * p.d * h,
          g = game.screenPos(f, v, p.up * 4 * m * (1 - m) + 10),
          b = game.pixelScale(f, v);
        p.s.position.set(g.x, g.y);
        p.s.scale.set(2.2 * b);
        p.s.alpha = m < 0.8 ? 1 : (1 - m) / 0.2;
      }
      return m < 1 ? false : (n.dispose(), r.dispose(), container.destroy({ children: true }), true);
    },
  };
}
function pX(t, e) {
  const player = t.player,
    sheetSprite = new SheetSprite(assets.sheet("fx_coin"), "a0");
  sheetSprite.loop = true;
  const gfx = new Graphics();
  gfx.blendMode = "add";
  t.fxLayer.addChild(gfx, sheetSprite);
  const n = [],
    r = 520,
    i = e.x,
    l = e.y;
  let d = 0;
  return {
    view: new Container(),
    update(c) {
      d += c;
      const u = Math.min(1, d / r),
        m = u * u,
        h = i + (player.x - i) * m,
        p = l + (player.y - l) * m,
        f = t.screenPos(h, p, 40 + 60 * Math.sin(Math.PI * u)),
        v = t.pixelScale(h, p);
      sheetSprite.update(c);
      sheetSprite.position.set(f.x, f.y);
      sheetSprite.scale.set(2.2 * v);
      n.unshift({ x: f.x, y: f.y });
      if (n.length > 9) {
        n.pop();
      }
      gfx.clear();
      for (let g = 1; g < n.length; g++) {
        const b = g / n.length;
        gfx
          .moveTo(n[g - 1].x, n[g - 1].y)
          .lineTo(n[g].x, n[g].y)
          .stroke({ color: 16765802, width: 6 * v * (1 - b), alpha: 0.8 * (1 - b), cap: "round" });
      }
      return u < 1 ? false : (gfx.destroy(), sheetSprite.destroy(), true);
    },
  };
}
function oP(t, e, a, o) {
  const gfx = new Graphics();
  t.fxLayer.addChildAt(gfx, 0);
  const n = e.flatMap((i) =>
    Array.from({ length: 2 }, () => ({
      x: i.x + (Math.random() - 0.5) * 30,
      y: i.y + (Math.random() - 0.5) * 22,
      s: 0.8 + Math.random() * 0.6,
      ph: Math.random() * 6,
    })),
  );
  let r = 0;
  return {
    view: new Container(),
    update(i) {
      r += i;
      o();
      const l = Math.min(1, r / 200) * Math.min(1, (a - r) / 500);
      gfx.clear();
      for (const d of n) {
        const c = t.screenPos(d.x, d.y, 6 + 3 * Math.sin(r / 300 + d.ph)),
          u = t.pixelScale(d.x, d.y);
        gfx.circle(c.x, c.y, (14 + 3 * Math.sin(r / 250 + d.ph)) * d.s * u).fill({
          color: 11043418,
          alpha: 0.5 * l,
        });
      }
      return r < a ? false : (gfx.destroy(), true);
    },
  };
}
const VS = [16743096, 7260415, 16767050, 9367690];
function e6(t, e, a, o, s) {
  const n = VS[Math.floor(Math.random() * VS.length)],
    gfx = new Graphics(),
    gfx2 = new Graphics(),
    gfx3 = new Graphics();
  t.fxLayer.addChildAt(gfx, 0);
  t.fxLayer.addChild(gfx2, gfx3);
  const d = Array.from({ length: 14 }, () => ({
      a: Math.random() * Math.PI * 2,
      d: 30 + Math.random() * 40,
      up: 30 + Math.random() * 40,
      c: Math.random() < 0.5 ? n : 16777215,
    })),
    c = [
      { end: 0.42, peak: 70 },
      { end: 0.76, peak: 34 },
      { end: 1, peak: 14 },
    ],
    u = 64,
    m = 720,
    h = 380,
    p = (Math.random() < 0.5 ? -1 : 1) / 60;
  let f = 0,
    v = 0,
    g = false;
  return {
    view: new Container(),
    update(b) {
      v += b;
      const x = Math.min(1, v / m);
      if ((gfx2.clear(), gfx3.clear(), gfx.clear(), x < 1)) {
        let y = 0;
        for (; x > c[y].end; ) y++;
        if (y > f) {
          f = y;
          if (s != null) {
            s();
          }
        }
        const end = y ? c[y - 1].end : 0,
          w = (x - end) / (c[y].end - end),
          E = (y ? 0 : u) * (1 - w) + c[y].peak * 4 * w * (1 - w),
          A = e.x + (a.x - e.x) * x,
          S = e.y + (a.y - e.y) * x,
          k = t.pixelScale(A, S),
          q = t.screenPos(A, S, 0);
        gfx.ellipse(q.x, q.y, 9 * k * (1 - E / 200), 4 * k * (1 - E / 200)).fill({ color: 0, alpha: 0.25 });
        const R = t.screenPos(A, S, E + 10),
          I = E < 6 ? 0.8 : 1,
          H = 10 * k,
          j = v * p;
        gfx2.ellipse(R.x, R.y, (H + 1.5 * k) / I, (H + 1.5 * k) * I).fill(3878751);
        gfx2.ellipse(R.x, R.y, H / I, H * I).fill(16777215);
        gfx2
          .moveTo(R.x, R.y)
          .arc(R.x, R.y, H, j, j + Math.PI)
          .closePath()
          .fill(n);
        gfx2
          .moveTo(R.x + Math.cos(j) * H, R.y + Math.sin(j) * H)
          .lineTo(R.x - Math.cos(j) * H, R.y - Math.sin(j) * H)
          .stroke({ color: 3878751, width: 1.5 * k });
        gfx2.circle(R.x - H * 0.35, R.y - H * 0.4, H * 0.25).fill({ color: 16777215, alpha: 0.9 });
      } else {
        if (!g) {
          g = true;
          o();
        }
        const y = Math.min(1, (v - m) / h),
          M = t.pixelScale(a.x, a.y),
          w = t.screenPos(a.x, a.y, 10 + 20 * y),
          C = 10 * M,
          E = 14 * M * y;
        gfx2
          .moveTo(w.x, w.y - E)
          .arc(w.x, w.y - E, C, Math.PI, Math.PI * 2)
          .closePath()
          .fill({ color: n, alpha: 1 - y });
        gfx2
          .moveTo(w.x, w.y + E)
          .arc(w.x, w.y + E, C, 0, Math.PI)
          .closePath()
          .fill({ color: 16777215, alpha: 1 - y });
        for (const A of d) {
          const S = a.x + Math.cos(A.a) * A.d * y,
            k = a.y + Math.sin(A.a) * A.d * y * 0.6,
            q = t.screenPos(S, k, 10 + A.up * 4 * y * (1 - y)),
            R = t.pixelScale(S, k);
          gfx3.rect(q.x - 2 * R, q.y - 2 * R, 4 * R, 4 * R).fill({ color: A.c, alpha: 1 - y });
        }
        if (y >= 1) {
          gfx.destroy();
          gfx2.destroy();
          gfx3.destroy();
          return true;
        }
      }
      return false;
    },
  };
}
function sP(t, e, a, o = () => true) {
  const player = t.player,
    container = new Container();
  t.entityLayer.addChild(container);
  let r = 0;
  return {
    view: new Container(),
    update(i) {
      if (((r += i), container.removeChildren().forEach((l) => l.destroy()), r < a && !player.dead && o())) {
        for (const child of player.sprite.children) {
          if (!child.visible || !(child instanceof Sprite)) continue;
          const u = s1(new Sprite(child.texture));
          u.anchor.copyFrom(child.anchor);
          u.position.copyFrom(child.position);
          u.tint = e;
          container.addChild(u);
        }
        const l = 0.5 + 0.5 * Math.sin(r / 110),
          d = Math.min(1, r / 150) * Math.min(1, (a - r) / 300);
        container.scale.set(
          player.sprite.scale.x * (1.08 + 0.04 * l),
          player.sprite.scale.y * (1.05 + 0.03 * l),
        );
        container.position.set(player.x, player.y + 2);
        container.zIndex = player.y - 1;
        container.alpha = (0.35 + 0.3 * l) * d;
        return false;
      }
      container.destroy({ children: true });
      return true;
    },
  };
}

export { $G as $G_2, QG as QG_2, YG, ZG, e6, oP, pX, sP };
