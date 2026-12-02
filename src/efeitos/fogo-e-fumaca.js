import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Gn, Mesh, ShaderMaterial, Vector3, qa, ua } from "../../vendor/three/three.core.js";
import { Lr, RG_2 as RG, rr } from "../motor/sprite-animado.js";
import { ParticleEmitter } from "./particulas.js";
import { tn_2 as tn, xi } from "./flechas.js";
import { Of, hc, q1_2 as q1 } from "./tornado.js";

const fW = `
  uniform float prog;  // 0 = el aro está en el borde, 1 = ha llegado al centro
  uniform float time;
  uniform float alpha;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    float at = 1.0 - prog;
    // aro que se cierra, con estela hacia fuera (por donde ya ha pasado)
    float ring = exp(-pow((r - at) * 18.0, 2.0));
    float wake = smoothstep(at, at + 0.35, r) * (1.0 - smoothstep(at + 0.35, at + 0.6, r)) * 0.35;
    float runes = step(0.55, fract(a * 10.0 / 6.2831 + time * 2.0)) * exp(-pow((r - at - 0.08) * 26.0, 2.0)) * 0.8;
    float edge = 1.0 - smoothstep(0.92, 1.0, r);
    float al = (ring * 1.2 + wake + runes) * edge * alpha;
    vec3 col = mix(vec3(0.55, 0.28, 1.0), vec3(0.97, 0.9, 1.0), clamp(ring, 0.0, 1.0));
    gl_FragColor = vec4(col, al);
  }`;
class gW {
  constructor(game, a, o, s, n) {
    __publicField(this, "view", new Container());
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "ps");
    __publicField(this, "t", 0);
    __publicField(this, "snapped", false);
    __publicField(this, "cy");
    this.g = game;
    this.x = a;
    this.y = o;
    this.ms = n;
    const world3d = game.world3d;
    this.cy = world3d.heightAt(a, o);
    this.mat = new ShaderMaterial({
      vertexShader: tn,
      fragmentShader: fW,
      uniforms: { prog: { value: 0 }, time: { value: 0 }, alpha: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.mesh = new Mesh(hc(game, a, o, s), this.mat);
    this.mesh.renderOrder = 7;
    this.mesh.frustumCulled = false;
    world3d.scene.add(this.mesh);
    this.ps = new ParticleEmitter(game, 160);
    game.addFx(this.ps);
    this.ps.emit({
      x: a,
      y: this.cy + 28,
      z: o,
      life: 160,
      s0: 70,
      s1: 20,
      c0: [1, 0.95, 1],
      c1: [0.6, 0.35, 1],
      a0: 0.95,
    });
    for (let i = 0; i < 40; i++) {
      const l = Math.random() * Math.PI * 2,
        d = s * (0.85 + Math.random() * 0.2),
        c = n * (0.8 + Math.random() * 0.3),
        u = (d / c) * 1e3;
      this.ps.emit({
        x: a + Math.cos(l) * d,
        y: this.cy + 8 + Math.random() * 30,
        z: o + Math.sin(l) * d,
        vx: -Math.cos(l) * u,
        vy: 0,
        vz: -Math.sin(l) * u,
        life: c,
        s0: 4,
        s1: 8,
        c0: [0.7, 0.5, 1],
        c1: [1, 0.95, 1],
        a0: 0.85,
      });
    }
  }
  update(e) {
    this.t += e;
    const a = Math.min(1, this.t / this.ms);
    if (
      ((this.mat.uniforms.prog.value = a * a),
      (this.mat.uniforms.time.value = this.t / 1e3),
      a >= 1 && !this.snapped)
    ) {
      this.snapped = true;
      this.ps.emit({
        x: this.x,
        y: this.cy + 26,
        z: this.y,
        life: 200,
        s0: 20,
        s1: 90,
        c0: [1, 0.95, 1],
        c1: [0.5, 0.25, 1],
        a0: 0.9,
      });
      for (let s = 0; s < 18; s++) {
        const n = Math.random() * Math.PI * 2,
          r = 120 + Math.random() * 160;
        this.ps.emit({
          x: this.x,
          y: this.cy + 22,
          z: this.y,
          vx: Math.cos(n) * r,
          vy: 40 + Math.random() * 120,
          vz: Math.sin(n) * r,
          life: 260 + Math.random() * 200,
          s0: 5,
          s1: 1,
          c0: [0.95, 0.85, 1],
          c1: [0.5, 0.25, 1],
          drag: 3,
        });
      }
      this.ps.stop();
    }
    const o = Math.max(0, this.t - this.ms) / 150;
    this.mat.uniforms.alpha.value = 1 - Math.min(1, o);
    return o < 1
      ? false
      : (this.g.world3d.scene.remove(this.mesh), this.mesh.geometry.dispose(), this.mat.dispose(), true);
  }
}
const vW = q1
  .replace(
    "uniform float alpha;",
    `uniform float alpha;
  uniform float hot;`,
  )
  .replace(
    "gl_FragColor",
    `col = mix(col, vec3(1.0, 0.13, 0.07), hot * (1.0 - 0.35 * head));
    gl_FragColor`,
  );
const fM = [[1, 0.92, 0.65], Lr([1, 0.92, 0.65], 1), Lr([1, 0.92, 0.65], 2), Lr([1, 0.92, 0.65], 3)];
const gM = [[1, 0.55, 0.15], Lr([1, 0.55, 0.15], 1), Lr([1, 0.55, 0.15], 2), Lr([1, 0.55, 0.15], 3)];
const bW = q1.replace(
  "mix(vec3(1.0, 0.76, 0.34), vec3(1.0, 1.0, 0.95)",
  "mix(vec3(0.45, 0.1, 0.75), vec3(0.8, 0.5, 1.0)",
);
const yW = [0.85, 0.55, 1];
const _W = [0.5, 0.15, 0.8];
class vT {
  constructor(game, a = 1, o = false) {
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "ps");
    __publicField(this, "started", false);
    __publicField(this, "last", null);
    __publicField(this, "dir", new Vector3());
    __publicField(this, "c0");
    __publicField(this, "c1");
    this.g = game;
    this.size = a;
    const s = o ? 0 : rr.v;
    this.c0 = o ? yW : (fM[s] ?? fM[0]);
    this.c1 = o ? _W : (gM[s] ?? gM[0]);
    this.mat = new ShaderMaterial({
      vertexShader: tn,
      fragmentShader: o ? bW : vW,
      uniforms: { alpha: { value: 0 }, hot: { value: RG(s) } },
      transparent: true,
      depthWrite: false,
      blending: o ? Gn : qa,
      side: ua,
    });
    this.mesh = new Mesh(xi(), this.mat);
    const n = o ? 1.4 : 1,
      r = o ? 2.2 : 1;
    this.mesh.scale.set(46 * a * n, 9 * a * r, 9 * a * r);
    this.mesh.renderOrder = 8;
    this.mesh.frustumCulled = false;
    game.world3d.scene.add(this.mesh);
    this.ps = new ParticleEmitter(game, 80);
    game.addFx(this.ps);
  }
  update(e, a, o, s, n) {
    const vector3 = new Vector3(e, this.g.world3d.heightAt(e, a) + 32, a);
    if (
      (this.dir.set(Math.cos(o), 0, Math.sin(o)),
      this.mesh.position.copy(vector3).addScaledVector(this.dir, 20 * this.size),
      this.mesh.quaternion.setFromUnitVectors(new Vector3(1, 0, 0), this.dir),
      (this.mat.uniforms.alpha.value = n),
      this.started ||
        ((this.started = true), this.g.addFx(new Of(this.g, vector3.clone(), this.dir.clone(), 0.9))),
      this.last && n > 0.3)
    )
      for (let i = 0; i < 2; i++) {
        const l = this.last.clone().lerp(vector3, Math.random());
        this.ps.emit({
          x: l.x,
          y: l.y + (Math.random() - 0.5) * 4,
          z: l.z,
          life: 140 + Math.random() * 80,
          s0: 6,
          s1: 1,
          c0: this.c0,
          c1: this.c1,
          a0: 0.6,
        });
      }
    this.last = vector3;
  }
  dispose() {
    this.g.world3d.scene.remove(this.mesh);
    this.mat.dispose();
    this.ps.stop();
  }
}

export { gW as gW_2, vT as vT_2 };
