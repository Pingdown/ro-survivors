import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { Nb_2 as Nb } from "../motor/cena.js";

const pH = 120;
const Ld = 720;
const qp = 260;
function mH() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  radialGradient.addColorStop(0, "rgba(255,255,255,1)");
  radialGradient.addColorStop(0.35, "rgba(255,255,255,0.45)");
  radialGradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 32, 32);
  return PixiTexture.from(canvas);
}
function fH() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
  radialGradient.addColorStop(0, "rgba(60,30,8,0)");
  radialGradient.addColorStop(0.45, "rgba(60,30,8,0)");
  radialGradient.addColorStop(0.8, "rgba(50,24,6,0.4)");
  radialGradient.addColorStop(1, "rgba(36,16,4,0.65)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 512, 512);
  return PixiTexture.from(canvas);
}
class gH {
  constructor(e, t) {
    __publicField(this, "view", new Container());
    __publicField(this, "world");
    __publicField(this, "tone");
    __publicField(this, "time", 0);
    __publicField(this, "weight", 0);
    __publicField(this, "motes", []);
    __publicField(this, "vignette");
    __publicField(this, "center", null);
    this.world = e;
    this.tone = t;
    this.vignette = new Sprite(fH());
    this.vignette.anchor.set(0.5);
    this.view.addChild(this.vignette);
    const s = mH();
    for (let n = 0; n < pH; n++) {
      const sprite = new Sprite(s);
      sprite.anchor.set(0.5);
      sprite.blendMode = "add";
      sprite.tint = Math.random() < 0.5 ? 16769712 : 16773336;
      this.view.addChild(sprite);
      this.motes.push({
        s: sprite,
        x: 0,
        y: 0,
        h: 0,
        vx: 0,
        vy: 0,
        vh: 0,
        ph: Math.random() * 6.28,
        size: n % 8 ? 0.55 + Math.random() * 0.45 : 1.6 + Math.random() * 0.8,
      });
    }
  }
  inside(e, t) {
    const area = this.tone.area;
    return e >= area.x0 && e <= area.x1 && t >= area.y0 && t <= area.y1;
  }
  spawn(e, t, s, n) {
    e.x = t + (Math.random() * 2 - 1) * Ld;
    e.y = s + (Math.random() * 2 - 1) * Ld;
    e.h = n ? 10 + Math.random() * qp : 10;
    e.vx = (Math.random() * 2 - 1) * 9;
    e.vy = (Math.random() * 2 - 1) * 9;
    e.vh = 3 + Math.random() * 7;
  }
  update(e, t, s, n, o) {
    this.time += e;
    const time = this.time,
      r = this.inside(n, o) ? 1 : 0;
    this.weight += Math.sign(r - this.weight) * Math.min(Math.abs(r - this.weight), e * 2);
    const weight = this.weight,
      atmos = this.world.atmos,
      [u, h, m] = this.tone.tint,
      f = 1 + 0.025 * Math.sin(time * 0.5) + 0.012 * Math.sin(time * 2.3);
    atmos.envTint.value.set(
      (1 + (u - 1) * weight) * f,
      (1 + (h - 1) * weight) * f,
      (1 + (m - 1) * weight) * f,
    );
    atmos.atmosTime.value = time;
    const g = this.tone.lights
      .map((light, b) => ({ l: light, i: b, d: Math.hypot(light.x - n, light.y - o) }))
      .sort((p, b) => p.d - b.d)
      .slice(0, Nb);
    atmos.fireLights.value.forEach((p, b) => {
      const v = g[b];
      if (!v || weight <= 0) return p.setW(0);
      const x = v.i * 2.399,
        k = 0.9 + 0.06 * Math.sin(time * 6.1 + x) + 0.04 * Math.sin(time * 15.3 + x * 1.7);
      p.set(v.l.x, v.l.y, v.l.r * (0.97 + 0.03 * Math.sin(time * 4.2 + x)), v.l.k * k * weight);
    });
    this.vignette.alpha = weight;
    this.vignette.position.set(t / 2, s / 2);
    this.vignette.width = t * 1.5;
    this.vignette.height = s * 1.5;
    const y = !this.center || Math.hypot(this.center.x - n, this.center.y - o) > Ld * 1.5;
    this.center = { x: n, y: o };
    for (const mote of this.motes) {
      if (y) {
        this.spawn(mote, n, o, true);
      }
      mote.x += (mote.vx + 6 * Math.sin(time * 0.7 + mote.ph)) * e;
      mote.y += (mote.vy + 6 * Math.cos(time * 0.6 + mote.ph)) * e;
      mote.h += mote.vh * e;
      if (mote.h > qp || Math.abs(mote.x - n) > Ld || Math.abs(mote.y - o) > Ld) {
        this.spawn(mote, n, o, !(mote.h > qp));
      }
      const b = this.world.project(mote.x, mote.y, mote.h),
        v = 0.35 + 0.65 * Math.max(0, Math.sin(time * 0.9 + mote.ph * 3.1)) ** 3,
        x = Math.min(1, mote.h / 40, (qp - mote.h) / 60);
      mote.s.position.set(b.x, b.y);
      mote.s.scale.set(mote.size);
      mote.s.alpha = Math.min(1, weight * v * x) * (mote.size > 1.4 ? 0.2 : 0.9);
      mote.s.visible = mote.s.alpha > 0.01 && b.x > -20 && b.y > -20 && b.x < t + 20 && b.y < s + 20;
    }
  }
  destroy() {
    this.view.destroy({ children: true });
  }
}

export { gH };
