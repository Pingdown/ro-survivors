import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Vq } from "../../vendor/pixi/TilingSprite.js";
import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { Nb_2 as Nb } from "../motor/cena.js";

const rH = {
  tint: [0.2, 0.245, 0.265],
  fog: [0.075, 0.1, 0.1],
  void: 131843,
  wisp: 5596767,
  wispAlpha: 1,
  fogAmount: 0.92,
  lightRadius: 400,
  lightBoost: 5,
};
const hS = {
  tint: [0.4, 0.47, 0.68],
  fog: [0.03, 0.055, 0.13],
  void: 66314,
  wisp: 3691658,
  wispAlpha: 0.75,
  fogAmount: 0.8,
  lightRadius: 360,
  lightBoost: 2.4,
};
const pS = {
  tint: [0.62, 0.6, 0.8],
  fog: [0, 0.06, 0.26],
  void: 1820,
  wisp: 2310298,
  wispAlpha: 0.55,
  fogAmount: 0.5,
  lightRadius: 360,
  lightBoost: 2.2,
  fireRadius: 200,
  fireBoost: 0.9,
};
const mS = {
  tint: [1, 1, 1],
  fog: [0, 0.05, 0.6],
  void: 2640,
  wisp: 2779872,
  wispAlpha: 0.45,
  fogAmount: 0.7,
  lightRadius: 380,
  lightBoost: 0,
  noVignette: true,
};
const lH = 480;
const cH = 1.6;
function dH(a) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d");
  let n = a;
  const o = () => (n = (n * 1103515245 + 12345) & 2147483647) / 2147483647;
  for (let i = 0; i < 46; i++) {
    const r = o() * 512,
      l = o() * 512,
      c = 50 + o() * 170,
      u = 0.06 + o() * 0.12;
    for (const h of [-512, 0, 512])
      for (const m of [-512, 0, 512]) {
        const radialGradient = ctx.createRadialGradient(r + h, l + m, 0, r + h, l + m, c);
        radialGradient.addColorStop(0, `rgba(255,255,255,${u})`);
        radialGradient.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = radialGradient;
        ctx.fillRect(r + h - c, l + m - c, c * 2, c * 2);
      }
  }
  return PixiTexture.from(canvas);
}
function uH() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
  radialGradient.addColorStop(0, "rgba(0,0,0,0)");
  radialGradient.addColorStop(0.2, "rgba(0,0,0,0)");
  radialGradient.addColorStop(0.45, "rgba(0,0,0,0.5)");
  radialGradient.addColorStop(0.72, "rgba(0,0,0,0.86)");
  radialGradient.addColorStop(1, "rgba(0,0,0,0.94)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 512, 512);
  return PixiTexture.from(canvas);
}
class Pp {
  constructor(e, t = rH, s = []) {
    __publicField(this, "view", new Container());
    __publicField(this, "world");
    __publicField(this, "time", 0);
    __publicField(this, "layers", []);
    __publicField(this, "vignette");
    __publicField(this, "tone");
    __publicField(this, "fires");
    __publicField(this, "off", false);
    this.world = e;
    this.tone = t;
    this.fires = s.map((n, o) => ({ ...n, phase: o * 2.399 }));
    for (const [n, o, i, r, l] of [
      [7, 0.32, 1.6, [9, 4], 0.9],
      [31, 0.24, 1, [-14, 7], 1.15],
    ]) {
      const c = new Vq({ texture: dH(n), width: 16, height: 16 });
      c.tint = t.wisp;
      c.alpha = o * t.wispAlpha;
      c.tileScale.set(i);
      this.layers.push({ sprite: c, speed: r, parallax: l });
      this.view.addChild(c);
    }
    this.vignette = new Sprite(uH());
    this.vignette.anchor.set(0.5);
    this.vignette.visible = !t.noVignette;
    this.view.addChild(this.vignette);
    e.renderer.setClearColor(t.void);
  }
  setOff(e) {
    if (e === this.off) return;
    this.off = e;
    this.view.visible = !e;
    const atmos = this.world.atmos;
    if (e) {
      atmos.envTint.value.set(1, 1, 1);
      atmos.fogAmount.value = 0;
      atmos.playerLight.value = 0;
      atmos.fireLights.value.forEach((s) => s.setW(0));
    }
    this.world.renderer.setClearColor(e ? 727603 : this.tone.void);
  }
  update(e, t, s, n, o) {
    if (this.off) return;
    this.time += e;
    const time = this.time,
      atmos = this.world.atmos,
      { tint, fog } = this.tone,
      u = 1 + 0.06 * Math.sin(time * 0.35) + 0.03 * Math.sin(time * 1.7);
    atmos.envTint.value.set(tint[0] * u, tint[1] * u, tint[2] * u);
    atmos.fogColor.value.set(fog[0], fog[1], fog[2]);
    atmos.fogAmount.value = this.tone.fogAmount + 0.05 * Math.sin(time * 0.21);
    const h = 0.88 + 0.07 * Math.sin(time * 9.1) + 0.05 * Math.sin(time * 23.7 + 1.3);
    atmos.playerLight.value = h;
    atmos.lightRadius.value = this.tone.lightRadius * (0.97 + 0.03 * Math.sin(time * 6.3));
    atmos.lightBoost.value = this.tone.lightBoost;
    atmos.atmosTime.value = time;
    const m = this.fires
      .map((fire) => ({ f: fire, d: Math.hypot(fire.x - n, fire.y - o) }))
      .sort((y, p) => y.d - p.d)
      .slice(0, Nb);
    atmos.fireLights.value.forEach((y, p) => {
      const b = m[p];
      if (!b) return y.setW(0);
      const phase = b.f.phase,
        x = 0.86 + 0.08 * Math.sin(time * 7.3 + phase) + 0.06 * Math.sin(time * 17.9 + phase * 1.7);
      y.set(
        b.f.x,
        b.f.y,
        (this.tone.fireRadius ?? lH) * (0.96 + 0.04 * Math.sin(time * 5.1 + phase)),
        (this.tone.fireBoost ?? cH) * x,
      );
    });
    const f = this.world.project(0, 0);
    for (const layer of this.layers) {
      layer.sprite.width = t;
      layer.sprite.height = s;
      layer.sprite.tilePosition.set(
        f.x * layer.parallax + time * layer.speed[0],
        f.y * layer.parallax + time * layer.speed[1],
      );
    }
    const g = this.world.project(n, o);
    this.vignette.position.set(g.x, g.y);
    this.vignette.width = this.vignette.height = Math.max(t, s) * 1.7;
  }
  destroy() {
    this.view.destroy({ children: true });
  }
}
const Bs = (a, e) => ({ x: a * 32, y: e * 32 });
const hH = {
  tint: [1.1, 0.93, 0.72],
  lights: [
    { ...Bs(70, 30), r: 460, k: 0.8 },
    { ...Bs(55.7, 37.7), r: 420, k: 0.8 },
    { ...Bs(84.3, 37.7), r: 420, k: 0.8 },
    { ...Bs(55.7, 56.1), r: 420, k: 0.8 },
    { ...Bs(84.3, 56.1), r: 420, k: 0.8 },
    { ...Bs(66.3, 42), r: 320, k: 0.45 },
    { ...Bs(73.7, 42), r: 320, k: 0.45 },
    { ...Bs(66.4, 56.4), r: 320, k: 0.45 },
    { ...Bs(73.6, 56.4), r: 320, k: 0.45 },
    { ...Bs(61.3, 24.9), r: 340, k: 0.55 },
    { ...Bs(78.7, 24.9), r: 340, k: 0.55 },
    { ...Bs(70, 78), r: 380, k: 0.5 },
  ],
  area: { x0: 1280, y0: 0, x1: 3200, y1: 3200 },
};

export { Pp, hH, hS, mS, pS };
