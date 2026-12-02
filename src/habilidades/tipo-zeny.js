import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { assets, audio } from "../motor/recursos.js";
import { cameraRig } from "../motor/camera.js";
import { SheetSprite } from "../motor/sprite-animado.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { detCos, detSin, random } from "../motor/sprite-de-personagem.js";
import { Mi, fs } from "../itens/qualidades.js";
import { Skill, Zo_2 as Zo } from "./base.js";

class nk extends Skill {
  constructor(a, o) {
    super(a);
    __publicField(this, "cfg");
    this.cfg = o;
  }
  aspects() {
    return ["dmg", "cd", "area"];
  }
  targetInfo() {
    return "area";
  }
  cooldown() {
    return this.cfg.cd(this.level);
  }
  fire() {
    return false;
  }
  update(a) {
    this.timer -= a;
    if (this.timer <= 0) {
      this.waiting = true;
    }
  }
  onPlayerHit(game, o) {
    var l, d;
    if (this.timer > 0) return;
    this.startCooldown(game);
    const s = this.mod(game),
      player = game.player;
    Zo(game, o.x, o.y);
    player.cast();
    if (this.cfg.sound) {
      audio.play(this.cfg.sound, 0.5);
    }
    const r = this.cfg.radius(this.level) * game.stats.areaMult * (1 + s.area);
    groundRing(game, player, r, 16765562);
    if (this.cfg.fx) {
      this.cfg.fx(game, player.x, player.y, r);
    } else {
      game.addFx(Mi(E1(player.x, player.y - 25, r, 16765562), 25));
    }
    const i = this.cfg.dmg(this.level) * (1 + s.dmg);
    game.damageEnemy(o, i * 1.5, {
      knock: 260,
      fromX: player.x,
      fromY: player.y,
      src: this.id,
      ...((d = (l = this.cfg).hit) == null ? undefined : d.call(l, this.level, this)),
    });
    for (const c of game.enemiesInRadius(player.x, player.y, r)) {
      if (c !== o) {
        game.damageEnemy(c, i, { knock: 180, fromX: player.x, fromY: player.y, src: this.id });
      }
    }
  }
}
function fxSprite(t, e, a, o = {}) {
  const sheetSprite = new SheetSprite(assets.sheet(t), o.action ?? "a0");
  sheetSprite.loop = (o.loops ?? 1) > 1;
  if (o.scale) {
    sheetSprite.scale.set(o.scale);
  }
  if (o.tint !== undefined) {
    sheetSprite.tint = o.tint;
  }
  if (o.add !== false) {
    sheetSprite.blendMode = "add";
  }
  const container = new Container();
  container.position.set(e, a);
  container.addChild(sheetSprite);
  const speed = o.speed ?? 1,
    i = o.ms ?? (sheetSprite.duration * (o.loops ?? 1)) / speed,
    l = new fs(container, i, (d) => {
      sheetSprite.update(16 * speed);
      if (d > 0.8) {
        sheetSprite.alpha = (1 - d) / 0.2;
      }
    });
  l.upright = !o.ground;
  return l;
}
function A1(t, e = 1, a = true, o = "a0") {
  const sheetSprite = new SheetSprite(assets.sheet(t), o);
  sheetSprite.scale.set(e);
  if (a) {
    sheetSprite.blendMode = "add";
  }
  return sheetSprite;
}
function IJ(t, e, a, o, s, n, r = 300) {
  const gfx = new Graphics();
  gfx.position.set(t, e - 20);
  a += cameraRig.yaw;
  const l = Array.from({ length: 26 }, () => ({
    a: a + (random() * 2 - 1) * s,
    d: 0.3 + random() * 0.7,
    s: 1.5 + random() * 2,
  }));
  return Mi(
    new fs(gfx, r, (d, c) => {
      const u = c;
      u.clear();
      for (const m of l)
        u.circle(detCos(m.a) * o * m.d * (0.3 + 0.7 * d), detSin(m.a) * o * m.d * (0.3 + 0.7 * d), m.s).fill({
          color: n,
          alpha: 1 - d,
        });
    }),
    20,
  );
}
function HJ(t, e, a, o, s) {
  const gfx = new Graphics();
  gfx.position.set(t, e);
  gfx.blendMode = "add";
  return new fs(gfx, s, (r, i) => {
    const l = i;
    l.clear();
    const d = a * (0.3 + 0.7 * Math.sqrt(r));
    l.circle(0, 0, d).fill({ color: o, alpha: 0.25 * (1 - r) });
    l.circle(0, 0, d).stroke({ width: 6, color: o, alpha: 0.9 * (1 - r) });
  });
}
function E1(t, e, a, o = 15135999) {
  const gfx = new Graphics();
  gfx.position.set(t, e);
  gfx.blendMode = "add";
  return new fs(gfx, 320, (n, r) => {
    const i = r;
    i.clear();
    for (let l = 0; l < 3; l++) {
      const d = n * Math.PI * 4 + (l * Math.PI * 2) / 3;
      i.arc(0, 0, a * (0.6 + 0.4 * n), d, d + 1.4).stroke({
        width: 6 * (1 - n) + 1,
        color: o,
        alpha: 1 - n,
      });
    }
  });
}
function NJ(t, e, a = 16773808) {
  const gfx = new Graphics();
  gfx.position.set(t, e);
  gfx.blendMode = "add";
  const s = random() * Math.PI;
  return new fs(gfx, 140, (n, r) => {
    const i = r;
    i.clear();
    const l = 6 + 14 * n;
    for (let d = 0; d < 4; d++) {
      const c = s + (d * Math.PI) / 2;
      i.moveTo(0, 0).lineTo(detCos(c) * l, detSin(c) * l);
    }
    i.stroke({ width: 3, color: a, alpha: 1 - n });
  });
}
function If(t, e) {
  const container = new Container();
  container.position.set(t, e);
  const o = Array.from({ length: 7 }, () => {
    const sheetSprite = new SheetSprite(assets.sheet("fx_coin"), "a0");
    sheetSprite.scale.set(1.6);
    container.addChild(sheetSprite);
    return { s: sheetSprite, vx: (random() - 0.5) * 160, vy: -120 - random() * 120 };
  });
  return new fs(container, 650, (s) => {
    for (const n of o) {
      n.s.update(16);
      n.s.position.set(n.vx * s, n.vy * s + 380 * s * s);
      n.s.alpha = 1 - s * s;
    }
  });
}
function rk(t, e, a, o, s, n) {
  const container = new Container();
  container.addChild(t);
  const i = { x: e, y: a },
    l = new fs(container, n, (d) => {
      i.x = e + (o - e) * d;
      i.y = a + (s - a) * d;
      t.position.set(0, -35 + 5 * d - detSin(d * Math.PI) * 90);
      t.rotation = d * 10;
    });
  l.anchor = i;
  return l;
}
function P1(t) {
  const gfx = new Graphics();
  gfx.moveTo(-10, 0).lineTo(4, 0).stroke({ width: 2, color: 16769674, alpha: 0.6 });
  gfx.circle(4, 0, 2).fill(16774856);
  gfx.blendMode = "add";
  gfx.rotation = t;
  return gfx;
}
function Hf(t, e = 16777215, a = 9) {
  const gfx = new Graphics();
  gfx
    .circle(0, 0, a)
    .fill({ color: t, alpha: 0.5 })
    .circle(0, 0, a * 0.55)
    .fill({ color: e, alpha: 0.95 });
  gfx.blendMode = "add";
  return gfx;
}

export { A1, E1 as E1_2, HJ, Hf as Hf_2, IJ, If, NJ, P1, fxSprite, nk, rk };
