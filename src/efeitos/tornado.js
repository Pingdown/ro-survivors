import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  Group,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  Te,
  Vector3,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { GLSL_NOISE } from "./chamas.js";
import { bi_2 as bi } from "../motor/sprite-animado.js";
import { ParticleEmitter, oc } from "./particulas.js";
import { fxTexture } from "../dados/atributos.js";
import { Gf, W7, hT_2 as hT, mT, randomRange_2 as randomRange, tn_2 as tn, xi } from "./flechas.js";

class K7 {
  constructor(game, a, o, s) {
    __publicField(this, "view", new Container());
    __publicField(this, "twister");
    __publicField(this, "tMat");
    __publicField(this, "rings", []);
    __publicField(this, "ringGeo", new PlaneGeometry(1, 1));
    __publicField(this, "ps");
    __publicField(this, "dust");
    __publicField(this, "light");
    __publicField(this, "t", 0);
    __publicField(this, "life", 0.75);
    this.g = game;
    this.r = s;
    const world3d = game.world3d,
      r = world3d.heightAt(a, o),
      cylinderGeometry = new CylinderGeometry(s * 0.55, s * 0.18, s * 1.3, 36, 10, true);
    cylinderGeometry.translate(0, s * 0.65, 0);
    this.tMat = new ShaderMaterial({
      vertexShader: mT,
      fragmentShader: W7,
      uniforms: { time: { value: 0 }, alpha: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.twister = new Mesh(cylinderGeometry, this.tMat);
    this.twister.position.set(a, r, o);
    this.twister.renderOrder = 8;
    this.twister.frustumCulled = false;
    world3d.scene.add(this.twister);
    for (const d of [0, 0.08]) {
      const shaderMaterial = new ShaderMaterial({
          vertexShader: tn,
          fragmentShader: Gf,
          uniforms: { alpha: { value: 0 } },
          transparent: true,
          depthWrite: false,
          blending: qa,
          side: ua,
        }),
        mesh = new Mesh(this.ringGeo, shaderMaterial);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(a, r + 6, o);
      mesh.renderOrder = 8;
      mesh.frustumCulled = false;
      world3d.scene.add(mesh);
      this.rings.push({ mesh, mat: shaderMaterial, delay: d });
    }
    this.light = game.groundSprite(oc(), true);
    this.light.tint = 14217983;
    this.light.x = a;
    this.light.y = o;
    this.light.size = s * 2.4;
    this.ps = new ParticleEmitter(game, 200);
    this.dust = new ParticleEmitter(game, 80, false);
    game.addFx(this.ps);
    game.addFx(this.dust);
    const l = r + 30;
    this.ps.emit({
      x: a,
      y: l,
      z: o,
      life: 220,
      s0: s * 1.4,
      s1: s * 0.5,
      c0: [1, 1, 0.95],
      c1: [0.6, 0.85, 1],
      a0: 0.9,
    });
    for (let d = 0; d < 60; d++) {
      const c = Math.random() * Math.PI * 2,
        u = randomRange(s * 1.5, s * 3.2);
      this.ps.emit({
        x: a,
        y: l,
        z: o,
        vx: Math.cos(c) * u,
        vy: randomRange(-20, 160),
        vz: Math.sin(c) * u,
        life: randomRange(260, 480),
        s0: randomRange(5, 10),
        s1: 1,
        c0: [1, 1, 0.92],
        c1: [0.55, 0.8, 1],
        drag: 3.5,
        grav: -200,
      });
    }
    for (let d = 0; d < 26; d++) {
      const c = Math.random() * Math.PI * 2,
        u = randomRange(0.2, 0.9) * s,
        m = randomRange(90, 180),
        h = a + Math.cos(c) * u,
        p = o + Math.sin(c) * u;
      this.dust.emit({
        x: h,
        y: world3d.heightAt(h, p) + 6,
        z: p,
        vx: Math.cos(c) * m,
        vy: randomRange(30, 90),
        vz: Math.sin(c) * m,
        life: randomRange(500, 800),
        s0: randomRange(18, 26),
        s1: randomRange(40, 56),
        c0: [0.86, 0.8, 0.68],
        c1: [0.74, 0.68, 0.58],
        a0: 0.4,
        drag: 2,
      });
    }
    this.ps.stop();
    this.dust.stop();
  }
  update(e) {
    const a = e / 1e3;
    this.t += a;
    const o = this.t,
      s = o / this.life;
    this.tMat.uniforms.time.value = o;
    this.tMat.uniforms.alpha.value = Math.min(1, o / 0.06) * Math.max(0, 1 - Math.max(0, s - 0.35) / 0.65);
    const n = 1 - (1 - Math.min(1, o / 0.25)) ** 3;
    this.twister.scale.set(0.5 + 0.5 * n, 0.3 + 0.9 * n, 0.5 + 0.5 * n);
    this.twister.rotation.y -= a * 9;
    for (const ring of this.rings) {
      const l = Math.max(0, Math.min(1, (o - ring.delay) / 0.45)),
        d = 1 - (1 - l) ** 3;
      ring.mesh.scale.setScalar(2 * this.r * (0.2 + 0.95 * d));
      ring.mat.uniforms.alpha.value = l > 0 ? (1 - l) ** 1.4 : 0;
    }
    if (((this.light.alpha = 0.6 * Math.max(0, 1 - s)), s < 1)) return false;
    const scene = this.g.world3d.scene;
    scene.remove(this.twister);
    this.twister.geometry.dispose();
    this.tMat.dispose();
    for (const ring of this.rings) {
      scene.remove(ring.mesh);
      ring.mat.dispose();
    }
    this.ringGeo.dispose();
    this.light.dispose();
    return true;
  }
}
function bQ(game, e, a, o) {
  game.addFx(new K7(game, e, a, o));
}
const Ln = 18;
const $7 = `
  attribute float along;
  attribute float across;
  varying float vAlong;
  varying float vAcross;
  void main() {
    vAlong = along;
    vAcross = across;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const Y7 = `
  uniform float alpha;
  uniform vec3 tint;
  varying float vAlong;
  varying float vAcross;
  void main() {
    float edge = 1.0 - smoothstep(0.0, 1.0, abs(vAcross));
    float core = 1.0 - smoothstep(0.0, 0.35, abs(vAcross));
    float a = pow(vAlong, 1.4) * (edge * 0.75 + core * 0.6);
    vec3 col = mix(tint, vec3(1.0, 1.0, 0.96), clamp(core * vAlong * 1.2, 0.0, 1.0));
    gl_FragColor = vec4(col, a * alpha);
  }`;
class R1 {
  constructor(game, a, o, s, n, r = 7, i = {}) {
    __publicField(this, "view", new Container());
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "pos");
    __publicField(this, "pts", []);
    __publicField(this, "sparks");
    __publicField(this, "t", 0);
    __publicField(this, "p0");
    __publicField(this, "p1");
    __publicField(this, "p2");
    __publicField(this, "landed", false);
    __publicField(this, "fadeMs", 140);
    this.g = game;
    this.ms = n;
    this.width = r;
    this.look = i;
    const world3d = game.world3d,
      d = o.x - a.x,
      c = o.y - a.y,
      dist = Math.hypot(d, c) || 1,
      m = -c / dist,
      h = d / dist;
    this.p0 = new Vector3(a.x + (d / dist) * 12, world3d.heightAt(a.x, a.y) + 38, a.y + (c / dist) * 12);
    this.p2 = new Vector3(o.x, world3d.heightAt(o.x, o.y) + 26, o.y);
    const p = s * Math.min(85, 20 + dist * 0.18) * (0.8 + Math.random() * 0.4) * (i.bend ?? 1),
      f = a.x + d * 0.45 + m * p,
      v = a.y + c * 0.45 + h * p;
    this.p1 = new Vector3(f, (this.p0.y + this.p2.y) / 2 + (i.lift ?? 14) + Math.random() * 12, v);
    const g = Ln * 4,
      bufferGeometry = new BufferGeometry();
    this.pos = new BufferAttribute(new Float32Array(g * 3), 3);
    const arr = new Float32Array(g),
      arr2 = new Float32Array(g),
      M = [];
    for (let w = 0; w < 2; w++)
      for (let C = 0; C < Ln; C++) {
        const E = (w * Ln + C) * 2;
        arr[E] = arr[E + 1] = C / (Ln - 1);
        arr2[E] = -1;
        arr2[E + 1] = 1;
        if (C < Ln - 1) {
          M.push(E, E + 1, E + 2, E + 1, E + 3, E + 2);
        }
      }
    bufferGeometry.setAttribute("position", this.pos);
    bufferGeometry.setAttribute("along", new BufferAttribute(arr, 1));
    bufferGeometry.setAttribute("across", new BufferAttribute(arr2, 1));
    bufferGeometry.setIndex(M);
    this.mat = new ShaderMaterial({
      vertexShader: $7,
      fragmentShader: Y7,
      uniforms: { alpha: { value: 1 }, tint: { value: new Color(...(i.tint ?? [1, 0.72, 0.32])) } },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.mesh = new Mesh(bufferGeometry, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 8;
    world3d.scene.add(this.mesh);
    this.sparks = new ParticleEmitter(game, 90);
    game.addFx(this.sparks);
    if (i.muzzle !== false) {
      game.addFx(new Of(game, this.p0, this.p1.clone().sub(this.p0)));
    }
  }
  at(e, a = new Vector3()) {
    const o = 1 - e;
    return a.set(
      o * o * this.p0.x + 2 * o * e * this.p1.x + e * e * this.p2.x,
      o * o * this.p0.y + 2 * o * e * this.p1.y + e * e * this.p2.y,
      o * o * this.p0.z + 2 * o * e * this.p1.z + e * e * this.p2.z,
    );
  }
  update(e) {
    this.t += e;
    const a = Math.min(1, this.t / this.ms),
      o = this.at(a * (0.85 + 0.15 * a));
    if ((this.pts.push(o), this.pts.length > Ln && this.pts.shift(), a >= 1 && !this.landed)) {
      this.landed = true;
      const n = this.p2,
        [r, i] = this.look.spark ?? [
          [1, 1, 0.9],
          [1, 0.55, 0.15],
        ];
      this.sparks.emit({
        x: n.x,
        y: n.y,
        z: n.z,
        life: 130,
        s0: 46,
        s1: 14,
        c0: [1, 1, 0.95],
        c1: r,
        a0: 0.9,
      });
      for (let l = 0; l < 9; l++) {
        const d = Math.random() * Math.PI * 2,
          c = 90 + Math.random() * 180;
        this.sparks.emit({
          x: n.x,
          y: n.y,
          z: n.z,
          vx: Math.cos(d) * c,
          vy: 40 + Math.random() * 140,
          vz: Math.sin(d) * c,
          life: 180 + Math.random() * 160,
          s0: 4 + Math.random() * 4,
          s1: 1,
          c0: r,
          c1: i,
          grav: -500,
          drag: 2,
        });
      }
    }
    if ((a >= 1 && this.pts.shift(), a < 1 && Math.random() < 0.6)) {
      const [n, r] = this.look.spark ?? [
        [1, 0.9, 0.6],
        [1, 0.5, 0.15],
      ];
      this.sparks.emit({ x: o.x, y: o.y, z: o.z, life: 160, s0: 6, s1: 1, c0: n, c1: r, a0: 0.6 });
    }
    this.build();
    const s = Math.max(0, this.t - this.ms);
    this.mat.uniforms.alpha.value = Math.max(0, 1 - s / this.fadeMs);
    return a < 1 || (s < this.fadeMs && this.pts.length > 1)
      ? false
      : (this.g.world3d.scene.remove(this.mesh),
        this.mesh.geometry.dispose(),
        this.mat.dispose(),
        this.sparks.stop(),
        true);
  }
  build() {
    const array = this.pos.array,
      len = this.pts.length,
      position = this.g.world3d.perspective.position,
      vector3 = new Vector3(),
      vector32 = new Vector3(),
      vector33 = new Vector3();
    for (let i = 0; i < Ln; i++) {
      const l = this.pts[Math.max(0, Math.min(len - 1, len - Ln + i))] ?? this.p0,
        d = this.pts[Math.max(0, Math.min(len - 1, len - Ln + i + 1))] ?? l;
      vector3.subVectors(d, l);
      if (vector3.lengthSq() < 1e-6) {
        vector3.set(1, 0, 0);
      }
      vector3.normalize();
      vector32.subVectors(position, l).cross(vector3).normalize();
      vector33.crossVectors(vector3, vector32).normalize();
      const c = this.width * (0.25 + 0.75 * (i / (Ln - 1))),
        u = i * 2,
        m = (Ln + i) * 2;
      array.set(
        [
          l.x - vector32.x * c,
          l.y - vector32.y * c,
          l.z - vector32.z * c,
          l.x + vector32.x * c,
          l.y + vector32.y * c,
          l.z + vector32.z * c,
        ],
        u * 3,
      );
      array.set(
        [
          l.x - vector33.x * c,
          l.y - vector33.y * c,
          l.z - vector33.z * c,
          l.x + vector33.x * c,
          l.y + vector33.y * c,
          l.z + vector33.z * c,
        ],
        m * 3,
      );
    }
    this.pos.needsUpdate = true;
  }
}
const X7 = `
  uniform float alpha;
  uniform float seed;
  varying vec2 vUv;
  ${GLSL_NOISE}
  void main() {
    float along = 1.0 - vUv.x; // 0 en el arco, 1 en la punta de la llamarada (la geometría va girada)
    float across = abs(vUv.y - 0.5) * 2.0;
    // silueta de llama: ancha cerca del arco y en punta, con bordes dentados que cambian en cada disparo
    float jag = 0.75 + 0.5 * fNoise(vec2(along * 9.0 + seed, seed * 1.7));
    float w = (1.0 - along) * jag * (0.35 + 0.65 * smoothstep(0.0, 0.25, along));
    float body = 1.0 - smoothstep(w * 0.55, w, across);
    float core = 1.0 - smoothstep(0.0, w * 0.4, across);
    vec3 col = mix(vec3(1.0, 0.62, 0.22), vec3(1.0, 1.0, 0.94), clamp(core + (1.0 - along) * 0.4, 0.0, 1.0));
    gl_FragColor = vec4(col * (1.0 + core * 0.6), (body * 0.85 + core * 0.6) * alpha);
  }`;
class Of {
  constructor(game, a, o, s = 1.7) {
    __publicField(this, "view", new Container());
    __publicField(this, "group", new Group());
    __publicField(this, "mats", []);
    __publicField(this, "petals", []);
    __publicField(this, "flame");
    __publicField(this, "ring");
    __publicField(this, "ringMat");
    __publicField(this, "ps");
    __publicField(this, "t", 0);
    __publicField(this, "life", 0.13);
    this.g = game;
    this.size = s;
    const n = o.clone().normalize(),
      r = Math.random() * 30,
      i = () => {
        const shaderMaterial = new ShaderMaterial({
          vertexShader: tn,
          fragmentShader: X7,
          uniforms: { alpha: { value: 1 }, seed: { value: r + this.mats.length * 3.1 } },
          transparent: true,
          depthWrite: false,
          blending: qa,
          side: ua,
        });
        this.mats.push(shaderMaterial);
        return shaderMaterial;
      },
      l = xi().clone();
    l.scale(-1, 1, 1);
    this.flame = new Mesh(l, i());
    this.group.add(this.flame);
    for (const u of [0.9, -0.9, 2, -2]) {
      const mesh = new Mesh(l, i());
      mesh.rotation.set(Math.random() * Math.PI, u, 0);
      this.petals.push(mesh);
      this.group.add(mesh);
    }
    this.group.position.copy(a);
    this.group.quaternion.setFromUnitVectors(new Vector3(1, 0, 0), n);
    for (const child of this.group.children) {
      child.renderOrder = 9;
      child.frustumCulled = false;
    }
    game.world3d.scene.add(this.group);
    this.ringMat = new ShaderMaterial({
      vertexShader: tn,
      fragmentShader: Gf,
      uniforms: { alpha: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.ring = new Mesh(new PlaneGeometry(1, 1), this.ringMat);
    this.ring.position.copy(a).addScaledVector(n, 8 * s);
    this.ring.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), n);
    this.ring.renderOrder = 9;
    this.ring.frustumCulled = false;
    game.world3d.scene.add(this.ring);
    this.ps = new ParticleEmitter(game, 40);
    game.addFx(this.ps);
    this.ps.emit({
      x: a.x,
      y: a.y,
      z: a.z,
      life: 70,
      s0: 46 * s,
      s1: 20 * s,
      c0: [1, 1, 0.92],
      c1: [1, 0.7, 0.3],
      a0: 1,
    });
    const vector3 = new Vector3(-n.z, 0, n.x);
    for (let u = 0; u < 8; u++) {
      const m = 300 + Math.random() * 300,
        h = n
          .clone()
          .multiplyScalar(m)
          .addScaledVector(vector3, (Math.random() - 0.5) * m * 0.9)
          .add(new Vector3(0, (Math.random() - 0.3) * m * 0.5, 0));
      this.ps.emit({
        x: a.x,
        y: a.y,
        z: a.z,
        vx: h.x,
        vy: h.y,
        vz: h.z,
        life: 90 + Math.random() * 90,
        s0: 4 + Math.random() * 3,
        s1: 1,
        c0: [1, 1, 0.85],
        c1: [1, 0.5, 0.15],
        drag: 6,
      });
    }
    this.ps.stop();
    const particleEmitter = new ParticleEmitter(game, 4, false);
    game.addFx(particleEmitter);
    particleEmitter.emit({
      x: a.x + n.x * 10,
      y: a.y,
      z: a.z + n.z * 10,
      vx: n.x * 40,
      vy: 25,
      vz: n.z * 40,
      life: 380,
      s0: 12 * s,
      s1: 30 * s,
      c0: [0.92, 0.9, 0.85],
      c1: [0.8, 0.78, 0.74],
      a0: 0.3,
      drag: 2,
    });
    particleEmitter.stop();
  }
  update(e) {
    this.t += e / 1e3;
    const a = Math.min(1, this.t / this.life),
      size = this.size,
      n = (34 + 10 * Math.min(1, a / 0.25)) * (1 - a * 0.6) * size;
    this.flame.scale.set(n, 22 * size * (1 - a * 0.4), 22 * size * (1 - a * 0.4));
    for (const petal of this.petals) petal.scale.set(n * 0.55, 12 * size, 12 * size);
    for (const mat of this.mats) mat.uniforms.alpha.value = (1 - a) ** 1.2;
    if (
      (this.ring.scale.setScalar((10 + 34 * (1 - (1 - a) ** 2)) * size),
      (this.ringMat.uniforms.alpha.value = (1 - a) ** 1.5),
      a < 1)
    )
      return false;
    this.g.world3d.scene.remove(this.group, this.ring);
    for (const mat of this.mats) mat.dispose();
    this.ringMat.dispose();
    this.ring.geometry.dispose();
    this.flame.geometry.dispose();
    return true;
  }
}
const J7 = `
  uniform float alpha;
  varying vec2 vUv;
  void main() {
    float along = vUv.x; // 0 cola, 1 punta
    float across = abs(vUv.y - 0.5) * 2.0;
    float core = 1.0 - smoothstep(0.0, 0.22, across);
    float body = 1.0 - smoothstep(0.2, 1.0, across);
    float head = smoothstep(0.86, 1.0, along);
    vec3 edge = mix(vec3(1.0, 0.72, 0.3), vec3(0.6, 0.88, 1.0), across);
    vec3 col = mix(edge, vec3(1.0, 1.0, 0.97), clamp(core + head * 0.6, 0.0, 1.0));
    float a = (core * 1.1 + body * 0.55) * pow(along, 1.3) + head * (1.0 - smoothstep(0.0, 0.8, across));
    gl_FragColor = vec4(col * (1.0 + head), clamp(a, 0.0, 1.0) * alpha);
  }`;
class pT {
  constructor(game, a, o, s) {
    __publicField(this, "view", new Container());
    __publicField(this, "beam");
    __publicField(this, "mat");
    __publicField(this, "wake");
    __publicField(this, "t", 0);
    __publicField(this, "from");
    __publicField(this, "dir");
    __publicField(this, "len");
    __publicField(this, "lastRing", 0);
    __publicField(this, "ended", false);
    __publicField(this, "tailMs", 160);
    this.g = game;
    this.ms = s;
    const world3d = game.world3d,
      r = world3d.heightAt(a.x, a.y) + 36;
    this.from = new Vector3(a.x, r, a.y);
    const vector3 = new Vector3(o.x, r - 6, o.y);
    this.len = vector3.distanceTo(this.from);
    this.dir = vector3.sub(this.from).normalize();
    this.mat = new ShaderMaterial({
      vertexShader: tn,
      fragmentShader: J7,
      uniforms: { alpha: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.beam = new Mesh(xi(), this.mat);
    this.beam.quaternion.setFromUnitVectors(new Vector3(1, 0, 0), this.dir);
    this.beam.renderOrder = 9;
    this.beam.frustumCulled = false;
    world3d.scene.add(this.beam);
    this.wake = new hT(game);
    game.addFx(this.wake);
    game.addFx(new Of(game, this.from.clone().addScaledVector(this.dir, 12), this.dir, 3));
    this.wake.ring(this.from.clone().addScaledVector(this.dir, 24), this.dir, 8, 52, 0.3);
    game.shake(0.08, 2);
  }
  update(e) {
    this.t += e;
    const a = Math.min(1, this.t / this.ms),
      o = this.len * a,
      s = Math.max(0, this.t - this.ms) / this.tailMs,
      n = Math.min(o, 260) * (1 - Math.min(1, s)),
      r = this.from.clone().addScaledVector(this.dir, o);
    this.beam.position.copy(r);
    this.beam.scale.set(Math.max(0.01, n), 16, 16);
    this.mat.uniforms.alpha.value = 1 - Math.min(1, s) * 0.6;
    const wake = this.wake;
    if (a < 1) {
      wake.sparks.emit({
        x: r.x,
        y: r.y,
        z: r.z,
        life: 60,
        s0: 48,
        s1: 30,
        c0: [1, 1, 0.95],
        c1: [0.7, 0.9, 1],
        a0: 0.9,
      });
      for (let l = 0; l < 3; l++) {
        const d = r.clone().addScaledVector(this.dir, -Math.random() * 60);
        wake.sparks.emit({
          x: d.x,
          y: d.y + (Math.random() - 0.5) * 8,
          z: d.z,
          life: 200 + Math.random() * 160,
          s0: 7,
          s1: 1,
          c0: [1, 0.95, 0.75],
          c1: [0.6, 0.8, 1],
          a0: 0.7,
        });
      }
      if (o - this.lastRing > 46) {
        this.lastRing = o;
        wake.ring(r.clone(), this.dir, 10, 30, 0.28, 0.8);
      }
    } else if (!this.ended) {
      this.ended = true;
      wake.sparks.emit({
        x: r.x,
        y: r.y,
        z: r.z,
        life: 160,
        s0: 70,
        s1: 20,
        c0: [1, 1, 0.95],
        c1: [1, 0.75, 0.3],
        a0: 1,
      });
      for (let l = 0; l < 14; l++) {
        const d = Math.random() * Math.PI * 2,
          c = 140 + Math.random() * 220;
        wake.sparks.emit({
          x: r.x,
          y: r.y,
          z: r.z,
          vx: this.dir.x * 160 + Math.cos(d) * c,
          vy: 40 + Math.random() * 140,
          vz: this.dir.z * 160 + Math.sin(d) * c,
          life: 200 + Math.random() * 200,
          s0: 5,
          s1: 1,
          c0: [1, 1, 0.9],
          c1: [1, 0.55, 0.15],
          grav: -400,
          drag: 2,
        });
      }
    }
    return s < 1
      ? false
      : (this.g.world3d.scene.remove(this.beam), this.mat.dispose(), (wake.done = true), true);
  }
}
const q1 = `
  uniform float alpha;
  varying vec2 vUv;
  void main() {
    float along = vUv.x; // 0 cola, 1 punta
    float across = abs(vUv.y - 0.5) * 2.0;
    float width = mix(0.9, 0.3, along);
    float shaft = 1.0 - smoothstep(0.0, width, across);
    float body = pow(along, 1.5) * shaft;
    float head = smoothstep(0.8, 1.0, along) * (1.0 - smoothstep(0.0, 0.7, across));
    vec3 col = mix(vec3(1.0, 0.76, 0.34), vec3(1.0, 1.0, 0.95), clamp(along * along + head, 0.0, 1.0));
    gl_FragColor = vec4(col * (1.0 + head), (body * 0.95 + head * 1.2) * alpha);
  }`;
const Q7 = new Vector3();
class L1 {
  constructor(game, a, o, s, n, r, i, l = true) {
    __publicField(this, "view", new Container());
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "dir");
    __publicField(this, "ps");
    __publicField(this, "t", 0);
    __publicField(this, "landed", false);
    __publicField(this, "fadeMs", 120);
    this.g = game;
    this.a = a;
    this.b = o;
    this.ms = s;
    this.len = n;
    this.width = r;
    this.impact = i;
    this.dir = o.clone().sub(a).normalize();
    this.mat = new ShaderMaterial({
      vertexShader: tn,
      fragmentShader: q1,
      uniforms: { alpha: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.mesh = new Mesh(xi(), this.mat);
    this.mesh.quaternion.setFromUnitVectors(new Vector3(1, 0, 0), this.dir);
    this.mesh.renderOrder = 8;
    this.mesh.frustumCulled = false;
    this.mesh.scale.set(0.01, r, r);
    game.world3d.scene.add(this.mesh);
    this.ps = l ? new ParticleEmitter(game, 40) : null;
    if (this.ps) {
      game.addFx(this.ps);
    }
  }
  update(e) {
    this.t += e;
    const a = Math.min(1, this.t / this.ms),
      o = Q7.copy(this.a).lerp(this.b, a),
      s = Math.max(0, this.t - this.ms) / this.fadeMs,
      n = this.a.distanceTo(o);
    this.mesh.position.copy(o);
    this.mesh.scale.set(Math.max(0.01, Math.min(this.len, n) * (1 - Math.min(1, s))), this.width, this.width);
    this.mat.uniforms.alpha.value = 1 - Math.min(1, s);
    const r = this.ps;
    if (
      (r &&
        a < 1 &&
        Math.random() < 0.5 &&
        r.emit({
          x: o.x,
          y: o.y,
          z: o.z,
          life: 140,
          s0: 6,
          s1: 1,
          c0: [1, 0.92, 0.65],
          c1: [1, 0.55, 0.15],
          a0: 0.6,
        }),
      a >= 1 && !this.landed && ((this.landed = true), this.impact && r))
    ) {
      const i = this.b;
      r.emit({
        x: i.x,
        y: i.y + 4,
        z: i.z,
        life: 120,
        s0: 40,
        s1: 14,
        c0: [1, 1, 0.95],
        c1: [1, 0.72, 0.3],
        a0: 0.9,
      });
      for (let l = 0; l < 6; l++) {
        const d = Math.random() * Math.PI * 2,
          c = 70 + Math.random() * 130;
        r.emit({
          x: i.x,
          y: i.y + 3,
          z: i.z,
          vx: Math.cos(d) * c,
          vy: 60 + Math.random() * 120,
          vz: Math.sin(d) * c,
          life: 180 + Math.random() * 160,
          s0: 4 + Math.random() * 3,
          s1: 1,
          c0: [1, 1, 0.88],
          c1: [1, 0.55, 0.15],
          grav: -500,
          drag: 2,
        });
      }
      r.emit({
        x: i.x,
        y: i.y + 6,
        z: i.z,
        vy: 20,
        life: 450,
        s0: 12,
        s1: 30,
        c0: [0.86, 0.8, 0.68],
        c1: [0.74, 0.68, 0.58],
        a0: 0.25,
      });
    }
    return s < 1
      ? false
      : (this.g.world3d.scene.remove(this.mesh), this.mat.dispose(), r == null || r.stop(), true);
  }
}
const D1 = 110;
class Z7 {
  constructor(game, a, o, s, n) {
    __publicField(this, "view", new Container());
    __publicField(this, "s");
    __publicField(this, "t", 0);
    this.r = s;
    this.secs = n;
    const r = fxTexture("tex_magic_target");
    this.s = r ? game.groundSprite(r) : null;
    if (this.s) {
      this.s.x = a;
      this.s.y = o;
    }
  }
  update(e) {
    this.t += e;
    const a = this.s;
    if (!a) return true;
    a.rotation += e * 0.0012;
    const o = Math.min(1, this.t / 200);
    a.size = this.r * 2 * (0.6 + 0.4 * o);
    const s = this.secs * 1e3 - this.t;
    a.alpha = o * Math.max(0, Math.min(1, s / 250)) * 0.9;
    return s > 0 ? false : (a.dispose(), true);
  }
}
function eW(game, e, a, o, s, n, r, i) {
  const world3d = game.world3d;
  game.addFx(new Z7(game, o, s, n, i));
  const angle = Math.atan2(s - a, o - e),
    vector3 = new Vector3(e + Math.cos(angle) * 10, world3d.heightAt(e, a) + 40, a + Math.sin(angle) * 10),
    u = bi() < 0.5,
    m = u ? 2 : 6;
  for (let f = 0; f < m; f++)
    game.schedule(f * 0.045, () => {
      const v = angle + (f - (m - 1) / 2) * 0.18,
        g = new Vector3(Math.cos(v) * 0.35, 1, Math.sin(v) * 0.35).normalize(),
        b = vector3.clone().addScaledVector(g, 460);
      game.addFx(new L1(game, vector3.clone(), b, 230, 80, 10, false, !u));
      game.addFx(new Of(game, vector3.clone(), g, 1.4));
    });
  const h = Math.max(8, Math.min(150, 50 * (n / D1) ** 2) * bi()),
    p = Math.round((i - r - 0.35) * h);
  for (let f = 0; f < p; f++)
    game.schedule(r + f / h + Math.random() * 0.02, () => {
      const v = Math.random() * Math.PI * 2,
        g = Math.sqrt(Math.random()) * n * 0.95;
      game.addFx(fT(game, o + Math.cos(v) * g, s + Math.sin(v) * g * 0.85, Math.random() < 0.35));
    });
}
function fT(t, e, a, o) {
  const s = t.world3d.heightAt(e, a),
    n = Math.random() * Math.PI * 2,
    vector3 = new Vector3(e + Math.cos(n) * 40, s + 240, a + Math.sin(n) * 40);
  return new L1(
    t,
    vector3,
    new Vector3(e, s + 4, a),
    120 + Math.random() * 40,
    150 + Math.random() * 40,
    11 + Math.random() * 3,
    o,
    bi() >= 0.5,
  );
}
function aW(t, e, a) {
  return fT(t, e, a, true);
}
const tW = `
  varying vec2 vP;
  void main() {
    vP = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const oW = `
  uniform float time;
  uniform float alpha;
  uniform float seed;
  uniform float grow;
  varying vec2 vP;
  ${GLSL_NOISE}
  void main() {
    float r = length(vP);
    // se extiende desde el centro al aparecer
    float reach = smoothstep(grow, grow - 0.25, r);
    float edge = 1.0 - smoothstep(0.75, 1.0, r);
    vec2 q = vP * 5.0 + seed;
    float n = fbm(q);
    // vetas: líneas finas donde el ruido cruza un valor
    float vein = 1.0 - smoothstep(0.0, 0.06, abs(fbm(q * 1.7 + 3.0) - 0.5));
    // destellos que parpadean
    float sp = fHash(floor(vP * 40.0) + seed);
    float glint = step(0.965, sp) * (0.5 + 0.5 * sin(time * 7.0 + sp * 60.0));
    vec3 gold = mix(vec3(0.72, 0.5, 0.16), vec3(1.0, 0.86, 0.45), n);
    vec3 col = mix(gold, vec3(1.0, 0.97, 0.8), clamp(vein * 0.7 + glint, 0.0, 1.0));
    float a = (0.32 + 0.25 * n + vein * 0.35 + glint * 0.6) * edge * reach * alpha;
    gl_FragColor = vec4(col, a);
  }`;
function hc(t, e, a, o) {
  const r = [e, t.world3d.heightAt(e, a) + 2, a],
    i = [0.5, 0.5],
    l = [];
  for (let u = 1; u <= 12; u++) {
    const m = (u / 12) * o;
    for (let h = 0; h < 36; h++) {
      const p = (h / 36) * Math.PI * 2,
        f = e + Math.cos(p) * m,
        v = a + Math.sin(p) * m;
      r.push(f, t.world3d.heightAt(f, v) + 2, v);
      i.push(0.5 + (Math.cos(p) * m) / (2 * o), 0.5 + (Math.sin(p) * m) / (2 * o));
    }
  }
  const d = (u, m) => (u === 0 ? 0 : 1 + (u - 1) * 36 + (m % 36));
  for (let u = 0; u < 36; u++) l.push(0, d(1, u), d(1, u + 1));
  for (let u = 1; u < 12; u++)
    for (let m = 0; m < 36; m++)
      l.push(d(u, m), d(u + 1, m), d(u, m + 1), d(u + 1, m), d(u + 1, m + 1), d(u, m + 1));
  const bufferGeometry = new BufferGeometry();
  bufferGeometry.setAttribute("position", new Te(r, 3));
  bufferGeometry.setAttribute("uv", new Te(i, 2));
  bufferGeometry.setIndex(l);
  return bufferGeometry;
}

export { D1 as D1_2, L1, Of, R1 as R1_2, aW, bQ, eW, hc, oW, pT, q1 as q1_2, tW };
