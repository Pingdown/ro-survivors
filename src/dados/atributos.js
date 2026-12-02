import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { TILE, assets, audio } from "../motor/recursos.js";
import { SheetSprite, rr, tu } from "../motor/sprite-animado.js";
import { f6_2 as f6 } from "../efeitos/poses.js";
import { MP, g1_2 as g1, im, lc, rm, v1 } from "./itens.js";
import { Mi, fs } from "../itens/qualidades.js";

const HALF_TILE = TILE / 2;
function fxTexture(t) {
  return assets.fxTextures.get(t);
}
function ik(t, e = 0.4, a = 3) {
  audio.play(t[Math.floor(Math.random() * t.length)], e, a);
}
const m8 = ["hit_fist1", "hit_fist2", "hit_fist3", "hit_fist4"];
function effectAt(t, e, a, o = 1, s = 0, n = 0) {
  const r = f6(t, e, a, o, n);
  if (r) {
    r.lift = s;
  }
  return r;
}
function anchorTo(t, e) {
  if (t) {
    t.anchor = {
      get x() {
        return e.x;
      },
      get y() {
        return e.y;
      },
    };
  }
  return t;
}
function Nf(t, e, a, o = 1, s = 0) {
  return effectAt(t[Math.floor(Math.random() * t.length)], e, a, o, s);
}
function ir(t, e = true) {
  const sprite = new Sprite(t);
  sprite.anchor.set(0.5);
  if (e) {
    sprite.blendMode = "add";
  }
  return sprite;
}
function GJ(t = 1) {
  const e = Array.from({ length: 13 }, (r, i) => fxTexture(`tex_torch${i + 1}`)).filter((r) => !!r);
  if (!e.length) return null;
  const container = new Container(),
    o = [0, 6].map((r, i) => {
      const l = ir(e[r]);
      l.anchor.set(0.5, 0.84);
      l.scale.set(t * (i ? 0.8 : 1), t * (i ? 0.9 : 1));
      l.alpha = i ? 0.7 : 1;
      container.addChild(l);
      return { s: l, k: r };
    });
  let s = Math.random() * 2e3;
  const n = {
    view: container,
    upright: true,
    off: false,
    update(r) {
      if (n.off) return true;
      s += r;
      for (const i of o) i.s.texture = e[(Math.floor(s / 65) + i.k) % e.length];
      o[0].s.alpha = 0.88 + 0.12 * Math.sin(s / 95);
      return false;
    },
  };
  return n;
}
const h8 = [1, 1.25, 1.5, 1.85];
function hitSpark(t, e, a = 30, o = 1) {
  const container = new Container();
  container.position.set(t, e - a);
  const n = rr.v,
    r = tu(16777215, n);
  if (n > 0) {
    o *= h8[n];
  }
  const i = [];
  [
    [0, 35],
    [50, 85],
    [100, 135],
    [150, 185],
    [200, 235],
    [255, 290],
    [300, 335],
    [340, 360],
  ].forEach(([c, u], m) => {
    const h = ir(fxTexture(m % 2 ? "tex_lens2" : "tex_lens1"));
    h.tint = r;
    h.anchor.set(0.5, 1);
    const p = ((c + Math.random() * (u - c)) * Math.PI) / 180;
    h.rotation = p;
    container.addChild(h);
    i.push({ s: h, a: p, len: (250 + Math.random() * 50) / 300, dur: 200 + Math.random() * 150 });
  });
  container.scale.set(o);
  const d = new fs(container, 350, (c) => {
    const u = c * 350;
    for (const m of i) {
      const h = Math.min(1, u / m.dur);
      m.s.width = 30 * (1 - h) + 2;
      m.s.height = 10 + 60 * m.len * h;
      const p = 6 + 10 * h;
      m.s.position.set(Math.sin(m.a) * p, -Math.cos(m.a) * p);
      m.s.alpha = 1 - h;
    }
  });
  d.upright = true;
  return Mi(d, a);
}
function Es(t, e, a = 40) {
  const container = new Container();
  container.position.set(t, e - a);
  const s = ir(fxTexture("tex_alpha_down"));
  container.addChild(s);
  const n = [];
  for (let i = 0; i < 18; i++) {
    const l = ir(fxTexture("tex_alpha_center"));
    l.anchor.set(0.5, 1);
    l.rotation = Math.random() * Math.PI * 2;
    container.addChild(l);
    n.push({ s: l, max: i < 10 ? 2.5 : 4 });
  }
  const r = new fs(container, 600, (i) => {
    const l = 0.6 * (i < 0.2 ? i / 0.2 : 1 - (i - 0.2) / 0.8),
      d = (0.1 + 1.9 * Math.min(1, i * 1.6)) * HALF_TILE;
    s.width = s.height = d * 2;
    s.alpha = l;
    for (const c of n) {
      c.s.width = 10;
      c.s.height = c.max * HALF_TILE * Math.min(1, i * 1.6);
      c.s.alpha = l;
    }
  });
  r.upright = true;
  return Mi(r, a);
}
function Hu(t, e, a, o = 500, s = 1) {
  const container = new Container();
  container.position.set(t, e);
  const r = ir(a[0]);
  container.addChild(r);
  const i = 2.2 * HALF_TILE * (Math.random() < 0.5 ? -1 : 1),
    l = new fs(container, o, (d) => {
      const c = d * d;
      r.position.set(i * (1 - c), -640 * (1 - c) - 30);
      r.rotation = Math.atan2(20 * HALF_TILE, -i);
      const u = a[Math.floor((d * o) / 30) % a.length];
      if (u && r.texture !== u) {
        r.texture = u;
      }
      r.scale.set(s);
      r.alpha = d > 0.92 ? (1 - d) / 0.08 : 1;
    });
  l.upright = true;
  return l;
}
function burstParticles(t, e, a, o = 10, s = 16777215, n = 1e3, r = 5 * HALF_TILE, i = 0.35) {
  const container = new Container();
  container.position.set(t, e);
  const d = Array.from({ length: o }, () => {
      const u = ir(a);
      u.tint = s;
      container.addChild(u);
      return {
        s: u,
        x: (Math.random() - 0.5) * 2 * HALF_TILE,
        z: Math.random() * HALF_TILE,
        v: 0.5 + Math.random() * 0.8,
        d: Math.random() * 0.4,
        sz: i * (0.7 + Math.random() * 0.6),
      };
    }),
    c = new fs(container, n, (u) => {
      for (const m of d) {
        const h = Math.max(0, Math.min(1, (u - m.d) / (1 - m.d)));
        m.s.position.set(m.x, -m.z - r * m.v * h);
        m.s.scale.set(m.sz);
        m.s.alpha = h <= 0 ? 0 : h < 0.2 ? h / 0.2 : 1 - (h - 0.2) / 0.8;
      }
    });
  c.upright = true;
  return c;
}
function p8(t, e, a) {
  const container = new Container();
  container.position.set(t, e);
  const s = ir(fxTexture(a ? "tex_agi_up" : "tex_slow"));
  container.addChild(s);
  const n = Array.from({ length: a ? 12 : 16 }, () => {
      const i = ir(fxTexture("tex_ac_center2"));
      i.width = 2.5 * 2;
      container.addChild(i);
      return {
        s: i,
        x: (Math.random() - 0.5) * 3 * HALF_TILE,
        h: 15 + Math.random() * 45,
        d: Math.random() * 0.5,
      };
    }),
    r = new fs(container, 1e3, (i) => {
      const l = i < 0.15 ? i / 0.15 : 1 - (i - 0.15) / 0.85,
        d = a ? 0.4 + 2.6 * i : 2.8 - 2.4 * i;
      s.position.set(0, -d * HALF_TILE * 1.6);
      s.alpha = l;
      for (const c of n) {
        const u = Math.max(0, Math.min(1, (i - c.d) / (1 - c.d))),
          m = a ? u * 6 : 6 - u * 6;
        c.s.position.set(c.x, -m * HALF_TILE * 0.6);
        c.s.height = c.h;
        c.s.alpha = u <= 0 ? 0 : 1 - u;
      }
    });
  r.upright = true;
  return r;
}
function uc(t, e, a, o = {}) {
  const sheetSprite = new SheetSprite(assets.sheet(t), "a0");
  if (o.scale) {
    sheetSprite.scale.set(o.scale);
  }
  if (o.add) {
    sheetSprite.blendMode = "add";
  }
  const container = new Container();
  container.position.set(e, a - (o.lift ?? 0));
  container.addChild(sheetSprite);
  const r = new fs(container, o.ms ?? sheetSprite.duration, () => sheetSprite.update(16));
  r.upright = true;
  return Mi(r, o.lift ?? 0);
}
function f8(t, e, a, o, s = 900) {
  const sheetSprite = new SheetSprite(assets.sheet("fx_emotion"), "a" + t);
  sheetSprite.loop = false;
  const container = new Container();
  container.position.set(e, a - o);
  container.addChild(sheetSprite);
  const i = new fs(container, s, (l) => {
    sheetSprite.update(16);
    container.alpha = l < 0.75 ? 1 : (1 - l) / 0.25;
  });
  i.upright = true;
  return Mi(i, o);
}
function mm(game, e, a, o) {
  const s = fxTexture("tex_ring_white");
  if (s) {
    game.cylinder(e, a, {
      texture: s,
      bottom: 0.95 * HALF_TILE,
      top: 0.95 * HALF_TILE,
      height: 8 * HALF_TILE,
      duration: 1500,
      alpha: 0.35,
      color: [0.7, 1, 0.7],
      animation: 1,
      rotate: true,
      fade: true,
      follow: o,
    });
    game.cylinder(e, a, {
      texture: s,
      bottom: 1 * HALF_TILE,
      top: 1 * HALF_TILE,
      height: 8 * HALF_TILE,
      duration: 1500,
      alpha: 0.35,
      color: [0.7, 1, 0.7],
      animation: 1,
      rotate: true,
      fade: true,
      follow: o,
    });
  }
  const n = burstParticles(e, a, fxTexture("tex_pok3"), 15, 16777215, 1300, 6 * HALF_TILE, 0.3);
  game.addFx(o ? anchorTo(n, o()) : n);
}
function g8(t, e, a) {
  const o = fxTexture("tex_ring_yellow"),
    s = fxTexture("tex_bigbang");
  if (o) {
    t.cylinder(e, a, {
      texture: o,
      bottom: 4 * HALF_TILE,
      top: 6 * HALF_TILE,
      height: 1 * HALF_TILE,
      duration: 300,
      alpha: 0.7,
      animation: 4,
      rotate: true,
      fade: true,
    });
  }
  if (s) {
    t.cylinder(e, a, {
      texture: s,
      bottom: 4 * HALF_TILE,
      top: 1 * HALF_TILE,
      height: 4 * HALF_TILE,
      duration: 300,
      alpha: 0.6,
      animation: 4,
      rotate: true,
      fade: true,
    });
  }
  t.shake(0.3, 6);
}
function hm(t, e, a) {
  const o = fxTexture("tex_ring_blue");
  if (o) {
    t.cylinder(e, a, {
      texture: o,
      bottom: 2 * HALF_TILE,
      top: 3.2 * HALF_TILE,
      height: 0.1 * HALF_TILE,
      duration: 1e3,
      delay: 500,
      alpha: 0.7,
      animation: 4,
      rotate: true,
      fade: true,
    });
  }
}
function v8(t, e, a, o) {
  const s = fxTexture("tex_stormkick");
  if (s) {
    t.cylinder(e, a, {
      texture: s,
      bottom: o * 0.9,
      top: o,
      height: 1.2 * HALF_TILE,
      duration: 450,
      alpha: 0.8,
      animation: 2,
      rotate: true,
      fade: true,
    });
  }
}
const T0 = 250;
const b8 = 5;
const y8 = 20;
const _8 = 0.3;
let Bw = -1 / 0;
function x8(game, e, a, o, s = 1, n = true) {
  const r = e.x,
    i = e.y,
    l = a.x - r,
    d = a.y - i,
    dist = Math.hypot(l, d) || 1,
    u = l / dist,
    m = d / dist,
    h = ((o % 5) * 72 * Math.PI) / 180,
    p = 4 * HALF_TILE * (1 + (o % 5) * 0.1),
    f = 3 * HALF_TILE,
    v = (y) => {
      const M = Math.sin(Math.PI * y),
        w = p * M * Math.cos(h);
      return {
        x: r + l * y - u * f * M - m * w,
        y: i + d * y - m * f * M + u * w,
        h: 45 * (1 - y) + 30 * y + Math.max(-30, p * M * Math.sin(h) * 0.8),
      };
    },
    g = ir(fxTexture("tex_pok3")),
    container = new Container();
  container.addChild(g);
  const x = new fs(container, 450, (y) => {
    const M = Math.max(0, (y * 450 - 250) / 200);
    g.width = g.height = 50;
    g.position.set(0, -(5.5 - 4.5 * M) * HALF_TILE);
    g.alpha = M <= 0 ? 0 : Math.sin(Math.PI * M);
  });
  x.upright = true;
  if (n && Math.abs(game.time - Bw) >= _8) {
    Bw = game.time;
    game.addFx(anchorTo(x, game.player));
  }
  for (let y = 0; y < b8; y++) {
    const M = ir(assets.sheet("fx_particle1").action("a0").dirs[0][0]);
    M.tint = 14674431;
    if (y === 0) {
      M.blendMode = "normal";
    }
    const container2 = new Container();
    container2.addChild(M);
    const C = { x: r, y: i },
      E = y * y8;
    let A = null;
    const S = new fs(container2, T0 + E, (k) => {
      const q = Math.max(0, Math.min(1, (k * (T0 + E) - E) / T0)),
        R = v(q);
      C.x = R.x;
      C.y = R.y;
      if (A) {
        A.lift = R.h;
      }
      M.width = M.height = 64 * (1 + 3 * q) * (1 - y * 0.12) * s;
      M.alpha = (q <= 0 ? 0 : 1) * (1 - y * 0.17);
    });
    A = S;
    S.lift = v(0).h;
    S.anchor = C;
    S.upright = true;
    game.addFx(S);
  }
}
const PRIMARY_STATS = {
  str: { bonus: lc, suffix: "of Strength" },
  agi: { bonus: rm, suffix: "of Agility" },
  vit: { bonus: g1, suffix: "of Vitality" },
  int: { bonus: im, suffix: "of Intelligence" },
  dex: { bonus: v1, suffix: "of Dexterity" },
  luk: { bonus: MP, suffix: "of Luck" },
};
const PRIMARY_STAT_STEP = 1;

export {
  Es as Es_2,
  GJ,
  Hu,
  Nf as Nf_2,
  PRIMARY_STATS,
  PRIMARY_STAT_STEP,
  T0 as T0_2,
  anchorTo,
  burstParticles,
  effectAt,
  f8 as f8_2,
  fxTexture,
  g8 as g8_2,
  hitSpark,
  hm,
  ik,
  m8 as m8_2,
  mm,
  p8,
  uc as uc_2,
  v8 as v8_2,
  x8 as x8_2,
};
