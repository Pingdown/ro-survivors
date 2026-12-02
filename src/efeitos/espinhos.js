import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import {
  ConeGeometry,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  Mesh,
  PlaneGeometry,
  Quaternion,
  ShaderMaterial,
  Vector3,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { GLSL_NOISE } from "./chamas.js";
import { ParticleEmitter, oc } from "./particulas.js";
import { Gf, cT, dT, lT, tn_2 as tn, xi } from "./flechas.js";
import { D1_2 as D1, L1, R1_2 as R1, hc, oW, tW } from "./tornado.js";

const sW = `
  varying float vH;
  varying vec3 vN;
  void main() {
    vH = uv.y;
    vN = normalize(normalMatrix * mat3(instanceMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }`;
const nW = `
  uniform float alpha;
  varying float vH;
  varying vec3 vN;
  void main() {
    float lit = 0.55 + 0.45 * max(0.0, dot(normalize(vN), normalize(vec3(0.3, 1.0, 0.4))));
    vec3 col = mix(vec3(0.62, 0.42, 0.12), vec3(1.0, 0.92, 0.6), vH) * lit + vec3(1.0, 0.95, 0.75) * smoothstep(0.75, 1.0, vH) * 0.6;
    gl_FragColor = vec4(col, alpha);
  }`;
class rW {
  constructor(e, a, o, s) {
    __publicField(this, "disc");
    __publicField(this, "discMat");
    __publicField(this, "spikes");
    __publicField(this, "spikeMat");
    __publicField(this, "base", []);
    __publicField(this, "m", new Matrix4());
    __publicField(this, "s", new Vector3());
    this.g = e;
    const world3d = e.world3d;
    this.discMat = new ShaderMaterial({
      vertexShader: tW,
      fragmentShader: oW,
      uniforms: {
        time: { value: 0 },
        alpha: { value: 0 },
        seed: { value: Math.random() * 30 },
        grow: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      side: ua,
    });
    this.disc = new Mesh(hc(e, a, o, s), this.discMat);
    this.disc.renderOrder = 5;
    this.disc.frustumCulled = false;
    world3d.scene.add(this.disc);
    const r = Math.round(Math.min(600, Math.max(90, 160 * (s / D1) ** 2))),
      coneGeometry = new ConeGeometry(2.6, 1, 5, 1);
    coneGeometry.translate(0, 0.5, 0);
    this.spikeMat = new ShaderMaterial({
      vertexShader: sW,
      fragmentShader: nW,
      uniforms: { alpha: { value: 1 } },
      transparent: true,
    });
    this.spikes = new InstancedMesh(coneGeometry, this.spikeMat, r);
    const vector3 = new Vector3(0, 1, 0);
    for (let d = 0; d < r; d++) {
      const c = Math.random() * Math.PI * 2,
        u = Math.sqrt(Math.random()) * s * 0.92,
        m = a + Math.cos(c) * u,
        h = o + Math.sin(c) * u,
        p = new Vector3(
          Math.cos(c) * 0.35 + (Math.random() - 0.5) * 0.3,
          1,
          Math.sin(c) * 0.35 + (Math.random() - 0.5) * 0.3,
        ).normalize();
      this.base.push({
        pos: new Vector3(m, world3d.heightAt(m, h), h),
        q: new Quaternion().setFromUnitVectors(vector3, p),
        h: 6 + Math.random() * 9,
        delay: (u / s) * 0.25 + Math.random() * 0.08,
      });
    }
    this.spikes.frustumCulled = false;
    this.spikes.renderOrder = 6;
    world3d.scene.add(this.spikes);
    this.update(0, 0, 1);
  }
  update(e, a, o) {
    this.discMat.uniforms.time.value = e;
    this.discMat.uniforms.alpha.value = a;
    this.discMat.uniforms.grow.value = Math.min(1.25, (e / 0.3) * 1.25);
    this.base.forEach((s, n) => {
      const r = Math.max(0, Math.min(1, (e - s.delay) / 0.18)),
        i = r < 1 ? r * (1 + 0.25 * Math.sin(r * Math.PI)) : 1;
      this.s.set(1, Math.max(0.001, s.h * i * o), 1);
      this.m.compose(s.pos, s.q, this.s);
      this.spikes.setMatrixAt(n, this.m);
    });
    this.spikes.instanceMatrix.needsUpdate = true;
  }
  dispose() {
    this.g.world3d.scene.remove(this.disc, this.spikes);
    this.disc.geometry.dispose();
    this.discMat.dispose();
    this.spikes.geometry.dispose();
    this.spikeMat.dispose();
  }
}
class iW {
  constructor(game, a, o, s, n) {
    __publicField(this, "view", new Container());
    __publicField(this, "inst");
    __publicField(this, "mat");
    __publicField(this, "fade");
    __publicField(this, "phase", []);
    __publicField(this, "tips", []);
    __publicField(this, "ps");
    __publicField(this, "light");
    __publicField(this, "gilded");
    __publicField(this, "t", 0);
    this.g = game;
    this.secs = n;
    const world3d = game.world3d;
    this.gilded = new rW(game, a, o, s);
    const i = Math.round(Math.min(180, Math.max(26, 45 * (s / D1) ** 2)));
    this.mat = new ShaderMaterial({
      vertexShader: dT,
      fragmentShader: cT,
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    const el = xi().clone();
    this.fade = new InstancedBufferAttribute(new Float32Array(i), 1);
    el.setAttribute("aFade", this.fade);
    this.inst = new InstancedMesh(el, this.mat, i);
    const matrix4 = new Matrix4(),
      quaternion = new Quaternion();
    for (let u = 0; u < i; u++) {
      const m = Math.random() * Math.PI * 2,
        h = Math.sqrt(Math.random()) * s * 0.95,
        p = a + Math.cos(m) * h,
        f = o + Math.sin(m) * h,
        vector3 = new Vector3(p, world3d.heightAt(p, f) + 2, f),
        g = 0.9 + Math.random() * 0.45,
        b = new Vector3(
          Math.cos(m + (Math.random() - 0.5)) * Math.cos(g),
          -Math.sin(g),
          Math.sin(m + (Math.random() - 0.5)) * Math.cos(g),
        ).normalize();
      quaternion.setFromUnitVectors(new Vector3(1, 0, 0), b);
      matrix4.compose(vector3, quaternion, new Vector3(30 + Math.random() * 12, 7, 7));
      this.inst.setMatrixAt(u, matrix4);
      this.phase.push(Math.random() * Math.PI * 2);
      this.tips.push(vector3.clone().addScaledVector(b, -24));
    }
    this.inst.instanceMatrix.needsUpdate = true;
    this.inst.frustumCulled = false;
    this.inst.renderOrder = 7;
    world3d.scene.add(this.inst);
    this.ps = new ParticleEmitter(game, 120);
    game.addFx(this.ps);
    this.light = game.groundSprite(oc(), true);
    this.light.tint = 16767120;
    this.light.x = a;
    this.light.y = o;
    this.light.size = s * 2.2;
    this.light.alpha = 0;
  }
  update(e) {
    this.t += e / 1e3;
    const a = this.t,
      o = Math.min(1, a / 0.15, Math.max(0, (this.secs - a) / 0.6));
    for (let s = 0; s < this.phase.length; s++)
      this.fade.setX(s, o * (0.55 + 0.45 * Math.sin(a * 6 + this.phase[s])));
    if (
      ((this.fade.needsUpdate = true),
      (this.light.alpha = 0.22 * o),
      this.gilded.update(a, o, Math.max(0, Math.min(1, (this.secs - a) / 0.45))),
      o > 0.3 && Math.random() < 0.5)
    ) {
      const s = this.tips[Math.floor(Math.random() * this.tips.length)];
      this.ps.emit({
        x: s.x,
        y: s.y,
        z: s.z,
        vy: 40 + Math.random() * 50,
        life: 400 + Math.random() * 300,
        s0: 5,
        s1: 1,
        c0: [1, 0.95, 0.7],
        c1: [1, 0.55, 0.15],
        a0: 0.8,
        twinkle: 0.02,
      });
    }
    return a < this.secs
      ? false
      : (this.g.world3d.scene.remove(this.inst),
        this.inst.geometry.dispose(),
        this.mat.dispose(),
        this.light.dispose(),
        this.gilded.dispose(),
        this.ps.stop(),
        true);
  }
}
class lW {
  constructor(game, a, o) {
    __publicField(this, "view", new Container());
    __publicField(this, "ring");
    __publicField(this, "mat");
    __publicField(this, "ps");
    __publicField(this, "t", 0);
    this.g = game;
    this.who = a;
    this.secs = o;
    const planeGeometry = new PlaneGeometry(1, 1);
    planeGeometry.rotateX(-Math.PI / 2);
    this.mat = new ShaderMaterial({
      vertexShader: tn,
      fragmentShader: Gf,
      uniforms: { alpha: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.ring = new Mesh(planeGeometry, this.mat);
    this.ring.renderOrder = 6;
    this.ring.frustumCulled = false;
    game.world3d.scene.add(this.ring);
    this.ps = new ParticleEmitter(game, 140);
    game.addFx(this.ps);
    const n = game.world3d.heightAt(a.x, a.y);
    this.ps.emit({
      x: a.x,
      y: n + 40,
      z: a.y,
      life: 260,
      s0: 90,
      s1: 30,
      c0: [1, 1, 0.9],
      c1: [1, 0.8, 0.4],
      a0: 0.9,
    });
    for (let r = 0; r < 20; r++) {
      const i = (r / 20) * Math.PI * 2;
      this.ps.emit({
        x: a.x,
        y: n + 10,
        z: a.y,
        vx: Math.cos(i) * 200,
        vy: 60,
        vz: Math.sin(i) * 200,
        life: 350,
        s0: 6,
        s1: 1,
        c0: [1, 0.95, 0.7],
        c1: [1, 0.6, 0.2],
        drag: 4,
      });
    }
  }
  update(e) {
    this.t += e / 1e3;
    const a = this.t,
      { x: o, y: s } = this.who,
      world3d = this.g.world3d,
      r = world3d.heightAt(o, s),
      i = Math.min(1, a / 0.2, Math.max(0, (this.secs - a) / 0.5));
    if (
      (this.ring.position.set(o, r + 3, s),
      (this.ring.rotation.y += e * 8e-4),
      this.ring.scale.setScalar(78 * (1 + 0.5 * Math.max(0, 1 - a / 0.3)) * (1 + 0.04 * Math.sin(a * 5))),
      (this.mat.uniforms.alpha.value = 0.75 * i),
      i > 0.2 && Math.random() < 0.45)
    ) {
      const l = Math.random() * Math.PI * 2;
      this.ps.emit({
        x: o + Math.cos(l) * 26,
        y: r + 6,
        z: s + Math.sin(l) * 26,
        vx: -Math.sin(l) * 30,
        vy: 70 + Math.random() * 50,
        vz: Math.cos(l) * 30,
        life: 500,
        s0: 5,
        s1: 1,
        c0: [1, 0.95, 0.75],
        c1: [1, 0.65, 0.2],
        a0: 0.85,
        twinkle: 0.02,
      });
    }
    return a < this.secs
      ? false
      : (world3d.scene.remove(this.ring),
        this.ring.geometry.dispose(),
        this.mat.dispose(),
        this.ps.stop(),
        true);
  }
}
function dW(game, e, a, o) {
  const world3d = game.world3d,
    n = world3d.heightAt(e.x, e.y),
    r = world3d.heightAt(a.x, a.y),
    dist = Math.hypot(a.x - e.x, a.y - e.y) || 1,
    l = -(a.y - e.y) / dist,
    d = (a.x - e.x) / dist;
  for (const [h, p] of [
    [-12, 14],
    [0, 30],
    [12, 20],
  ]) {
    const vector3 = new Vector3(e.x + l * h, n + p, e.y + d * h),
      vector32 = new Vector3(a.x + l * h, r + p, a.y + d * h);
    game.addFx(new L1(game, vector3, vector32, o, dist * 0.9, 10, false));
  }
  const particleEmitter = new ParticleEmitter(game, 70, false),
    u = (h, p, f) => {
      for (let v = 0; v < 9; v++) {
        const g = Math.random() * Math.PI * 2,
          b = 50 + Math.random() * 90;
        particleEmitter.emit({
          x: h,
          y: f + 4,
          z: p,
          vx: Math.cos(g) * b,
          vy: 20 + Math.random() * 40,
          vz: Math.sin(g) * b,
          life: 450 + Math.random() * 250,
          s0: 12,
          s1: 30,
          c0: [0.86, 0.8, 0.68],
          c1: [0.74, 0.68, 0.58],
          a0: 0.35,
          drag: 2.5,
        });
      }
    };
  u(e.x, e.y, n);
  game.schedule(o / 1e3, () => u(a.x, a.y, r));
  particleEmitter.stop();
  game.addFx(particleEmitter);
  const particleEmitter2 = new ParticleEmitter(game, 40);
  for (let h = 0; h < 16; h++) {
    const p = Math.random(),
      f = e.x + (a.x - e.x) * p,
      v = e.y + (a.y - e.y) * p;
    particleEmitter2.emit({
      x: f,
      y: world3d.heightAt(f, v) + 10 + Math.random() * 25,
      z: v,
      vy: 30 + Math.random() * 40,
      life: 300 + Math.random() * 200,
      s0: 5,
      s1: 1,
      c0: [1, 0.95, 0.7],
      c1: [1, 0.6, 0.2],
      a0: 0.8,
    });
  }
  particleEmitter2.stop();
  game.addFx(particleEmitter2);
}
class cW {
  constructor(game, a, o) {
    __publicField(this, "view", new Container());
    __publicField(this, "ps");
    __publicField(this, "t", 0);
    __publicField(this, "shown");
    this.g = game;
    this.who = a;
    this.charges = o;
    this.ps = new ParticleEmitter(game, 260);
    game.addFx(this.ps);
    this.shown = Math.round(o());
  }
  update(e) {
    this.t += e / 1e3;
    const a = Math.round(this.charges()),
      { x: o, y: s } = this.who,
      n = this.g.world3d.heightAt(o, s) + 30,
      r = (i, l) => {
        const d = this.t * 3 + (i / l) * Math.PI * 2;
        return { ox: o + Math.cos(d) * 30, oy: n + Math.sin(this.t * 4 + i) * 6, oz: s + Math.sin(d) * 22 };
      };
    if (a < this.shown) {
      const i = r(this.shown - 1, Math.max(1, this.shown));
      for (let l = 0; l < 10; l++) {
        const d = Math.random() * Math.PI * 2;
        this.ps.emit({
          x: i.ox,
          y: i.oy,
          z: i.oz,
          vx: Math.cos(d) * 120,
          vy: 40 + Math.random() * 80,
          vz: Math.sin(d) * 120,
          life: 260,
          s0: 6,
          s1: 1,
          c0: [1, 1, 0.9],
          c1: [0.6, 0.85, 1],
          drag: 3,
        });
      }
      this.shown = a;
    }
    for (let i = 0; i < a; i++) {
      const l = r(i, a);
      this.ps.emit({
        x: l.ox,
        y: l.oy,
        z: l.oz,
        life: 60,
        s0: 16,
        s1: 12,
        c0: [1, 1, 0.95],
        c1: [0.75, 0.92, 1],
        a0: 0.9,
      });
      this.ps.emit({
        x: l.ox,
        y: l.oy,
        z: l.oz,
        life: 220,
        s0: 8,
        s1: 1,
        c0: [0.85, 0.95, 1],
        c1: [1, 0.8, 0.4],
        a0: 0.5,
      });
    }
    return a > 0 ? false : (this.ps.stop(), true);
  }
}
function uW(game, e, a, o) {
  const player = game.player;
  game.addFx(
    new R1(game, { x: player.x, y: player.y }, { x: e, y: a }, Math.random() < 0.5 ? 1 : -1, o, 13, {
      tint: [0.68, 0.4, 1],
      spark: [
        [0.85, 0.7, 1],
        [0.5, 0.25, 1],
      ],
      bend: 0.25,
    }),
  );
}
const gT = 150;
let hM = -1e9;
function mW(game, e, a, o, s, n = o) {
  const player = game.player,
    now = performance.now(),
    l = now - hM > 150;
  if (l) {
    hM = now;
  }
  game.addFx(
    new R1(game, { x: player.x, y: player.y }, { x: e, y: a }, 0, s, 14, {
      tint: [0.92, 0.38, 0.07],
      spark: [
        [1, 0.75, 0.3],
        [0.8, 0.18, 0.02],
      ],
      lift: gT,
      muzzle: l,
    }),
  );
  game.addFx(new hW(game, { x: player.x, y: player.y }, { x: e, y: a }, s));
  game.schedule(s / 1e3, () => pW(game, e, a, o, n));
}
class hW {
  constructor(game, a, o, s) {
    __publicField(this, "view", new Container());
    __publicField(this, "fire");
    __publicField(this, "smoke");
    __publicField(this, "t", 0);
    __publicField(this, "p0");
    __publicField(this, "p1");
    __publicField(this, "p2");
    __publicField(this, "last");
    this.ms = s;
    const world3d = game.world3d,
      r = o.x - a.x,
      i = o.y - a.y,
      dist = Math.hypot(r, i) || 1;
    this.p0 = new Vector3(a.x + (r / dist) * 12, world3d.heightAt(a.x, a.y) + lT, a.y + (i / dist) * 12);
    this.p2 = new Vector3(o.x, world3d.heightAt(o.x, o.y) + 26, o.y);
    this.p1 = new Vector3(a.x + r * 0.45, (this.p0.y + this.p2.y) / 2 + gT + 6, a.y + i * 0.45);
    this.last = this.p0.clone();
    this.fire = new ParticleEmitter(game, 220);
    this.smoke = new ParticleEmitter(game, 80, false);
    game.addFx(this.fire);
    game.addFx(this.smoke);
  }
  update(e) {
    this.t += e;
    const a = Math.min(1, this.t / this.ms),
      o = a * (0.85 + 0.15 * a),
      s = 1 - o,
      vector3 = new Vector3(
        s * s * this.p0.x + 2 * s * o * this.p1.x + o * o * this.p2.x,
        s * s * this.p0.y + 2 * s * o * this.p1.y + o * o * this.p2.y,
        s * s * this.p0.z + 2 * s * o * this.p1.z + o * o * this.p2.z,
      ),
      r = Math.max(1, Math.ceil(vector3.distanceTo(this.last) / 9));
    for (let i = 1; i <= r; i++) {
      const l = this.last.clone().lerp(vector3, i / r),
        d = () => (Math.random() - 0.5) * 8;
      this.fire.emit({
        x: l.x + d(),
        y: l.y + d(),
        z: l.z + d(),
        vy: 30 + Math.random() * 30,
        life: 220 + Math.random() * 120,
        s0: 20,
        s1: 5,
        c0: [1, 0.7, 0.28],
        c1: [0.85, 0.16, 0.02],
        a0: 0.6,
        drag: 2,
      });
      if (Math.random() < 0.35) {
        this.fire.emit({
          x: l.x,
          y: l.y,
          z: l.z,
          vx: (Math.random() - 0.5) * 90,
          vy: 20 + Math.random() * 60,
          vz: (Math.random() - 0.5) * 90,
          life: 500,
          s0: 6,
          s1: 1,
          c0: [1, 0.9, 0.5],
          c1: [1, 0.35, 0.05],
          a0: 1,
          grav: 160,
          twinkle: 0.03,
        });
      }
      if (Math.random() < 0.25) {
        this.smoke.emit({
          x: l.x,
          y: l.y + 6,
          z: l.z,
          vy: 40,
          life: 600,
          s0: 14,
          s1: 34,
          c0: [0.32, 0.26, 0.22],
          c1: [0.2, 0.18, 0.17],
          a0: 0.3,
          drag: 1.5,
        });
      }
    }
    this.fire.emit({
      x: vector3.x,
      y: vector3.y,
      z: vector3.z,
      life: 50,
      s0: 30 + Math.sin(this.t * 0.05) * 4,
      s1: 24,
      c0: [1, 0.88, 0.6],
      c1: [1, 0.6, 0.25],
      a0: 0.85,
    });
    this.last = vector3;
    return a < 1 ? false : (this.fire.stop(), this.smoke.stop(), true);
  }
}
const Nc = [];
function pW(game, e, a, o, s) {
  const now = performance.now();
  for (; Nc.length && now - Nc[0] > 1100; ) Nc.shift();
  const len = Nc.length;
  if ((Nc.push(now), game.addFx(new uy(game, e, a, o, s)), len > 6 && Math.random() > 4 / len)) return;
  const i = len > 2,
    l = game.world3d.heightAt(e, a),
    particleEmitter = new ParticleEmitter(game, 40);
  particleEmitter.emit({
    x: e,
    y: l + 18,
    z: a,
    life: 140,
    s0: 44,
    s1: 80,
    c0: [1, 0.85, 0.5],
    c1: [1, 0.4, 0.08],
    a0: i ? 0.5 : 0.8,
  });
  for (let u = 0, m = i ? 8 : 18; u < m; u++) {
    const h = Math.random() * Math.PI * 2,
      p = 30 + Math.random() * o * 0.9;
    particleEmitter.emit({
      x: e,
      y: l + 10,
      z: a,
      vx: Math.cos(h) * p,
      vy: 120 + Math.random() * 180,
      vz: Math.sin(h) * p,
      life: 500 + Math.random() * 300,
      s0: 5,
      s1: 1,
      c0: [1, 0.8, 0.4],
      c1: [0.9, 0.25, 0.04],
      a0: 0.9,
      grav: 300,
      twinkle: 0.03,
    });
  }
  if ((particleEmitter.stop(), game.addFx(particleEmitter), i)) return;
  const particleEmitter2 = new ParticleEmitter(game, 12, false);
  for (let u = 0; u < 6; u++) {
    const m = Math.random() * Math.PI * 2,
      h = Math.random() * o * 0.5;
    particleEmitter2.emit({
      x: e + Math.cos(m) * h,
      y: l + 16,
      z: a + Math.sin(m) * h,
      vy: 40 + Math.random() * 30,
      life: 800 + Math.random() * 300,
      s0: 22,
      s1: 56,
      c0: [0.28, 0.22, 0.19],
      c1: [0.17, 0.15, 0.14],
      a0: 0.3,
      drag: 1.2,
    });
  }
  particleEmitter2.stop();
  game.addFx(particleEmitter2);
}
const pM = `
  uniform float prog;   // 0..1: el aro de fuego va del centro al borde
  uniform float alpha;
  uniform float inner;  // radio del impacto respecto al de la salpicadura
  uniform float seed;
  uniform float glow;   // 1 = capa que suma luz encima de la quemadura
  varying vec2 vUv;
  ${GLSL_NOISE}
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float edge = 1.0 - smoothstep(0.9, 1.0, r);
    float n = fbm(p * 3.2 + vec2(seed));
    // suelo chamuscado: oscuro y moteado, más fuerte dentro del impacto, por donde ya pasó el aro
    float burnt = smoothstep(prog + 0.05, prog - 0.1, r) * (0.55 + 0.45 * smoothstep(inner + 0.15, inner - 0.1, r));
    float soot = burnt * (0.18 + 0.22 * n);
    // grietas de brasa dentro del impacto, que se apagan
    float crack = smoothstep(0.035, 0.0, abs(fbm(p * 5.0 + vec2(seed * 1.7)) - 0.5)) * smoothstep(inner + 0.05, inner - 0.2, r);
    float ember = crack * (1.0 - prog * 0.5);
    // aro fino que se abre, roto por el ruido para que no sea un círculo perfecto
    float d = r - prog;
    float ring = exp(-d * d * 900.0) * (0.55 + 0.45 * n) * (1.0 - prog * 0.6);
    if (glow > 0.5) {
      // brillo: calor dentro del impacto, halo ancho alrededor del aro y las brasas encendidas
      float heat = smoothstep(inner + 0.1, 0.0, r) * (1.0 - prog * 0.55) * (0.6 + 0.4 * n) * 0.45;
      float halo = exp(-d * d * 90.0) * (1.0 - prog * 0.5) * 0.5;
      float g = (ring * 1.4 + halo + ember * 1.3 + heat) * edge * alpha;
      gl_FragColor = vec4(mix(vec3(1.0, 0.42, 0.08), vec3(1.0, 0.82, 0.45), clamp(ring + ember * 0.6, 0.0, 1.0)), g);
      return;
    }
    vec3 col = mix(vec3(0.16, 0.07, 0.03), vec3(1.0, 0.58, 0.18), clamp(ring * 1.5 + ember, 0.0, 1.0));
    float a = max(soot, max(ring, ember * 0.9)) * edge * alpha;
    gl_FragColor = vec4(col, a);
  }`;
const Sr = class Sr {
  constructor(e, a, o, s, n) {
    __publicField(this, "view", new Container());
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "glowMesh");
    __publicField(this, "glowMat");
    __publicField(this, "t", 0);
    this.g = e;
    const r = Math.max(s, n);
    this.mat = new ShaderMaterial({
      vertexShader: tn,
      fragmentShader: pM,
      uniforms: {
        prog: { value: 0 },
        alpha: { value: 1 },
        inner: { value: s / r },
        seed: { value: Math.random() * 50 },
        glow: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      side: ua,
    });
    this.mesh = new Mesh(hc(e, a, o, r), this.mat);
    this.mesh.renderOrder = 4;
    this.mesh.frustumCulled = false;
    e.world3d.scene.add(this.mesh);
    this.glowMat = new ShaderMaterial({
      vertexShader: tn,
      fragmentShader: pM,
      uniforms: { ...this.mat.uniforms, glow: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.glowMesh = new Mesh(this.mesh.geometry, this.glowMat);
    this.glowMesh.renderOrder = 5;
    this.glowMesh.frustumCulled = false;
    e.world3d.scene.add(this.glowMesh);
  }
  update(e) {
    this.t += e;
    const a = Math.min(1, this.t / Sr.OPEN);
    this.mat.uniforms.prog.value = 1 - (1 - a) * (1 - a);
    const o = Math.max(0, this.t - Sr.OPEN) / (Sr.LIFE - Sr.OPEN);
    this.mat.uniforms.alpha.value = 1 - o * o;
    return this.t < Sr.LIFE
      ? false
      : (this.g.world3d.scene.remove(this.mesh, this.glowMesh),
        this.mesh.geometry.dispose(),
        this.mat.dispose(),
        this.glowMat.dispose(),
        true);
  }
};
__publicField(Sr, "OPEN", 260);
__publicField(Sr, "LIFE", 1100);
let uy = Sr;

export { cW, dW, iW, lW, mW, uW };
