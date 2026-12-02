import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { em, l1, randomRange } from "./particulas.js";

class d1 {
  constructor(e, a, o, s = 1) {
    __publicField(this, "view", new Container());
    __publicField(this, "gr", new Graphics());
    __publicField(this, "t", 0);
    __publicField(this, "bits");
    this.g = e;
    this.x = a;
    this.y = o;
    this.size = s;
    this.bits = Array.from({ length: Math.round(11 * s) }, () => {
      const n = Math.random() * Math.PI * 2,
        r = randomRange(70, 170) * Math.sqrt(s);
      return {
        vx: Math.cos(n) * r,
        vy: Math.sin(n) * r * 0.6 - randomRange(40, 110),
        rot: Math.random() * 6,
        vr: randomRange(-14, 14),
        len: randomRange(5, 10) * Math.sqrt(s),
        w: randomRange(1.6, 3) * Math.sqrt(s),
        pale: Math.random() < 0.5,
      };
    });
    this.gr.blendMode = "add";
    e.fxLayer.addChild(this.gr);
  }
  update(e) {
    this.t += e / 1e3;
    const o = this.t / 0.5;
    if ((this.gr.clear(), o >= 1)) {
      this.gr.destroy();
      return true;
    }
    const s = this.g.pixelScale(this.x, this.y),
      n = this.g.screenPos(this.x, this.y, l1 * 0.8);
    if (this.t < 0.12) {
      this.gr
        .circle(n.x, n.y, (10 + 90 * this.t) * s * this.size)
        .fill({ color: 14677247, alpha: 0.75 * (1 - this.t / 0.12) });
    }
    for (const bit of this.bits) {
      const i = n.x + bit.vx * this.t * s,
        l = n.y + (bit.vy * this.t + 260 * this.t * this.t) * s,
        d = bit.rot + bit.vr * this.t,
        c = Math.cos(d) * bit.len * s,
        u = Math.sin(d) * bit.len * s,
        m = -u * (bit.w / bit.len),
        h = c * (bit.w / bit.len);
      this.gr
        .poly([i + c, l + u, i + m, l + h, i - c * 0.6, l - u * 0.6, i - m, l - h])
        .fill({ color: bit.pale ? 15924223 : 9425663, alpha: 0.95 * (1 - o) });
    }
    return false;
  }
}
function D6(game, e, a, o) {
  const s = em(game),
    n = game.world3d.heightAt(a, o) + l1 * 0.8,
    r = 1 / Math.sqrt(e.length),
    i = (d, c) => {
      for (let u = 0; u < Math.round(d * r); u++)
        s.emit(c(Math.random() * Math.PI * 2, Math.random() * Math.PI - Math.PI / 2));
    },
    l = e.includes("fire") && e.includes("wind") && e.length === 2;
  if (e.includes("fire")) {
    const [d, c] = l
      ? [
          [1, 0.7, 1],
          [0.5, 0.1, 0.8],
        ]
      : [
          [1, 0.85, 0.45],
          [0.7, 0.1, 0.02],
        ];
    i(22, (u, m) => {
      const h = randomRange(60, 160);
      return {
        x: a,
        y: n,
        z: o,
        vx: Math.cos(u) * Math.cos(m) * h,
        vy: Math.sin(m) * h * 0.7 + 30,
        vz: Math.sin(u) * Math.cos(m) * h,
        life: randomRange(200, 340),
        s0: randomRange(16, 22),
        s1: randomRange(6, 10),
        c0: d,
        c1: c,
        a0: 0.8,
        drag: 4,
      };
    });
    i(16, (u) => ({
      x: a,
      y: n,
      z: o,
      vx: Math.cos(u) * randomRange(60, 180),
      vy: randomRange(60, 160),
      vz: Math.sin(u) * randomRange(60, 180),
      life: randomRange(450, 800),
      s0: 4,
      s1: 1.5,
      c0: [1, 0.85, 0.5],
      c1: [0.9, 0.25, 0.05],
      a0: 1,
      grav: -120,
      drag: 1.5,
    }));
  }
  if (e.includes("water")) {
    game.addFx(new d1(game, a, o));
    const d = e.includes("fire");
    s.emit({
      x: a,
      y: n,
      z: o,
      life: 160,
      s0: 40,
      s1: 64,
      c0: [0.85, 0.95, 1],
      c1: [0.5, 0.75, 1],
      a0: 0.9,
    });
    i(26, (c, u) => {
      const m = randomRange(90, 220);
      return {
        x: a,
        y: n,
        z: o,
        vx: Math.cos(c) * Math.cos(u) * m,
        vy: Math.sin(u) * m * 0.6 + 50,
        vz: Math.sin(c) * Math.cos(u) * m,
        life: randomRange(350, 600),
        s0: randomRange(5, 8),
        s1: 2,
        c0: [1, 1, 1],
        c1: [0.55, 0.8, 1],
        a0: 1,
        grav: -380,
        drag: 1.2,
        twinkle: randomRange(0.03, 0.05),
      };
    });
    i(d ? 18 : 12, (c) => ({
      x: a,
      y: n,
      z: o,
      vx: Math.cos(c) * randomRange(30, 70),
      vy: d ? randomRange(40, 90) : randomRange(-5, 15),
      vz: Math.sin(c) * randomRange(30, 70),
      life: randomRange(500, 750) * (d ? 1.4 : 1),
      s0: 12,
      s1: randomRange(30, 40) * (d ? 1.5 : 1),
      c0: d ? [1, 1, 1] : [0.75, 0.9, 1],
      c1: [0.5, 0.75, 1],
      a0: d ? 0.45 : 0.35,
      drag: 2.5,
    }));
  }
  if (e.includes("wind")) {
    const [d, c] = l
      ? [
          [1, 0.9, 0.7],
          [1, 0.4, 0.2],
        ]
      : e.includes("water")
        ? [
            [0.9, 1, 1],
            [0.3, 0.8, 1],
          ]
        : [
            [1, 1, 0.9],
            [0.45, 0.6, 1],
          ];
    i(28, (u, m) => {
      const h = randomRange(140, 320);
      return {
        x: a,
        y: n,
        z: o,
        vx: Math.cos(u) * Math.cos(m) * h,
        vy: Math.sin(m) * h * 0.6 + 40,
        vz: Math.sin(u) * Math.cos(m) * h,
        life: randomRange(150, 300),
        s0: randomRange(3, 5),
        s1: 1,
        c0: d,
        c1: c,
        a0: 1,
        grav: -300,
        drag: 3,
      };
    });
    s.emit({
      x: a,
      y: n,
      z: o,
      life: 140,
      s0: 46,
      s1: 70,
      c0: l ? [1, 0.75, 1] : [0.85, 0.9, 1],
      c1: [0.5, 0.6, 1],
      a0: 0.9,
    });
  }
  return { view: new Container(), update: () => true };
}

export { D6, d1 as d1_2 };
