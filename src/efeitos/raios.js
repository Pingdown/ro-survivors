import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { Group, Mesh, ShaderMaterial, Vector3, ua } from "../../vendor/three/three.core.js";
import { groundRing } from "./circulos-magicos.js";
import { UG } from "./raios-desenho.js";
import { ParticleEmitter, Vb, cP, dP } from "./particulas.js";
import { d1_2 as d1 } from "./fragmentos.js";
import { effectAt, hm } from "../dados/atributos.js";
import { Ow_2 as Ow } from "./brasas.js";

const dl = (t, e) => t + Math.random() * (e - t);
function _i(game, e, a, o, s, n, r, i, l, d, c = 0.85, u = 0) {
  const particleEmitter = new ParticleEmitter(game, s + 4),
    h = game.world3d.heightAt(e, a) + o;
  for (let p = 0; p < s; p++) {
    const f = Math.random() * Math.PI * 2,
      v = Math.random() * Math.PI - Math.PI / 2,
      g = dl(n[0], n[1]);
    particleEmitter.emit({
      x: e,
      y: h,
      z: a,
      vx: Math.cos(f) * Math.cos(v) * g,
      vy: Math.sin(v) * g * 0.6 + 20,
      vz: Math.sin(f) * Math.cos(v) * g,
      life: dl(r[0], r[1]),
      s0: i[0],
      s1: i[1],
      c0: l,
      c1: d,
      a0: c,
      grav: u,
      drag: 3,
    });
  }
  particleEmitter.stop();
  game.addFx(particleEmitter);
}
function rT(game, e, a, o) {
  groundRing(game, { x: e, y: a }, o, 16742954, 320);
  _i(game, e, a, 14, 26, [o * 1.2, o * 2.4], [220, 380], [20, 8], [1, 0.82, 0.4], [0.7, 0.1, 0.02], 0.85);
  _i(game, e, a, 14, 12, [80, 200], [450, 750], [4, 1.5], [1, 0.85, 0.5], [0.9, 0.25, 0.05], 1, -150);
  const s = effectAt("str_firehit1", e, a, 0.9, 0);
  if (s) {
    game.addFx(s);
  }
}
function pQ(t, e, a, o) {
  groundRing(t, { x: e, y: a }, o, 16742954, 260);
}
function fQ(game, e, a, o) {
  if (o) {
    hm(game, e, a);
    game.addFx(new d1(game, e, a, 1.4));
    groundRing(game, { x: e, y: a }, 50, 10477823, 360);
    return;
  }
  _i(game, e, a, 24, 6, [30, 70], [260, 420], [5, 1.5], [1, 1, 1], [0.55, 0.8, 1], 1, -60);
}
function iT(t, e, a, o) {
  groundRing(t, { x: e, y: a }, Math.max(30, o), 13150463, 300);
  _i(t, e, a, 20, 10, [o * 0.8, o * 1.6], [240, 380], [14, 4], [0.9, 0.8, 1], [0.45, 0.25, 0.8], 0.75);
}
function gQ(t, e, a) {
  groundRing(t, { x: e, y: a }, 46, 11832575, 260);
  _i(t, e, a, 22, 14, [60, 140], [260, 420], [16, 4], [0.85, 0.7, 1], [0.35, 0.15, 0.7], 0.7);
}
let B0 = -1 / 0;
const z7 = 120;
function vQ(game, e, a, o, s) {
  groundRing(game, { x: e, y: a }, o, 12577535, 420);
  const n = game.time * 1e3;
  if (!(!s || (n - B0 < z7 && n >= B0))) {
    B0 = n;
    hm(game, e, a);
    game.addFx(new d1(game, e, a, 2.4));
    _i(game, e, a, 20, 30, [o * 0.5, o], [380, 620], [7, 2], [1, 1, 1], [0.5, 0.78, 1], 1, -360);
    _i(game, e, a, 10, 10, [30, 70], [500, 800], [22, 46], [0.8, 0.92, 1], [0.5, 0.75, 1], 0.35);
    game.shake(0.15, 3);
  }
}
function R7(game, e, a, o, s) {
  if ((game.shake(0.3, 5), s)) {
    Ow(game, e, a, o * 0.6);
    for (let r = 0; r < 5; r++) {
      const i = (r / 5) * Math.PI * 2 + Math.random(),
        l = o * dl(0.4, 0.8);
      Ow(game, e + Math.cos(i) * l, a + Math.sin(i) * l * 0.7, o * 0.35);
    }
    rT(game, e, a, o);
    return;
  }
  groundRing(game, { x: e, y: a }, o, 14214399, 480);
  const n = effectAt("str_lightning", e, a, 1.8, 0);
  if (n) {
    game.addFx(n);
  }
  for (let r = 0; r < 8; r++) {
    const i = Math.random() * Math.PI * 2,
      l = o * Math.sqrt(Math.random()),
      d = e + Math.cos(i) * l,
      c = a + Math.sin(i) * l * 0.7;
    game.schedule(r * 0.04, () => {
      const u = effectAt("str_lightning", d, c, 0.9, 0);
      if (u) {
        game.addFx(u);
      }
      game.addFx(UG(game, { x: e, y: a }, { x: d, y: c }, 0.8));
    });
  }
  _i(game, e, a, 30, 34, [o * 1.5, o * 3], [180, 340], [4, 1], [1, 1, 0.9], [0.45, 0.6, 1], 1, -260);
  game.addFx(new q7(game, e, a, o));
}
class q7 {
  constructor(e, a, o, s) {
    __publicField(this, "view", new Container());
    __publicField(this, "gr", new Graphics());
    __publicField(this, "t", 0);
    this.g = e;
    this.x = a;
    this.y = o;
    this.r = s;
    this.gr.blendMode = "add";
    e.fxLayer.addChild(this.gr);
  }
  update(e) {
    this.t += e / 1e3;
    const a = this.t / 0.25;
    if ((this.gr.clear(), a >= 1)) {
      this.gr.destroy();
      return true;
    }
    const o = this.g.screenPos(this.x, this.y, 20),
      s = this.g.pixelScale(this.x, this.y);
    this.gr
      .ellipse(o.x, o.y, this.r * s * (0.6 + 0.6 * a), this.r * s * 0.5 * (0.6 + 0.6 * a))
      .fill({ color: 15660287, alpha: 0.55 * (1 - a) });
    return false;
  }
}
class L7 {
  constructor(e, a, o, s, n, r) {
    __publicField(this, "view", new Container());
    __publicField(this, "group", new Group());
    __publicField(this, "mats", []);
    __publicField(this, "crystals", []);
    __publicField(this, "t", 0);
    __publicField(this, "STAY", 520);
    __publicField(this, "SINK", 260);
    this.g = e;
    const dist = Math.hypot(s - a, n - o),
      l = Math.max(4, Math.round(dist / 15)),
      angle = Math.atan2(n - o, s - a);
    for (let c = 0; c < l; c++) {
      const u = (c + 1) / l,
        m = 1 + Math.floor(Math.random() * 3);
      for (let h = 0; h < m; h++) {
        const p = (Math.random() - 0.5) * 22,
          f = a + (s - a) * u - Math.sin(angle) * p,
          v = o + (n - o) * u + Math.cos(angle) * p,
          g = dl(24, 40) * (0.75 + 0.5 * u) * (h ? 0.65 : 1),
          b = g,
          shaderMaterial = new ShaderMaterial({
            vertexShader: dP,
            fragmentShader: cP,
            uniforms: {
              time: { value: Math.random() * 10 },
              alpha: { value: 1 },
              len: { value: b * 1.6 },
              deep: { value: new Vector3(0.1, 0.38, 0.85) },
              pale: { value: new Vector3(0.85, 0.97, 1) },
            },
            transparent: true,
            depthWrite: false,
            side: ua,
          });
        this.mats.push(shaderMaterial);
        const mesh = new Mesh(Vb(b, b * 0.25, dl(6, 9.5) * (0.75 + 0.4 * u)), shaderMaterial);
        mesh.rotation.set(dl(-0.35, 0.35), Math.random() * Math.PI * 2, Math.PI / 2 + dl(-0.3, 0.3), "YXZ");
        mesh.position.set(f, e.world3d.heightAt(f, v), v);
        mesh.scale.setScalar(0.01);
        mesh.frustumCulled = false;
        mesh.renderOrder = 6;
        this.group.add(mesh);
        this.crystals.push({ m: mesh, born: u * r, h: g });
      }
    }
    e.world3d.scene.add(this.group);
  }
  update(e) {
    this.t += e;
    let a = false;
    for (const crystal of this.crystals) {
      const s = this.t - crystal.born;
      if (s < 0) {
        a = true;
        continue;
      }
      const n = Math.min(1, s / 110),
        r = Math.max(0, (s - this.STAY) / this.SINK);
      if (r < 1) {
        a = true;
      }
      const i = n < 1 ? n * (1.15 - 0.15 * n) : 1;
      crystal.m.scale.setScalar(Math.max(0.01, i * (1 - r)));
      crystal.m.material.uniforms.alpha.value = 1 - r * 0.6;
    }
    for (const mat of this.mats) mat.uniforms.time.value += e / 1e3;
    if (a) return false;
    this.g.world3d.scene.remove(this.group);
    for (const crystal of this.crystals) crystal.m.geometry.dispose();
    for (const mat of this.mats) mat.dispose();
    return true;
  }
}

export { L7, R7, fQ, gQ, iT as iT_2, pQ, rT, vQ };
