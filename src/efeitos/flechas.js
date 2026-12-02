import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import {
  BufferGeometry,
  CylinderGeometry,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  Mesh,
  PlaneGeometry,
  Quaternion,
  ShaderMaterial,
  Te,
  Vector3,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { dr } from "../motor/camera.js";
import { GLSL_NOISE } from "./chamas.js";
import { ParticleEmitter, oc } from "./particulas.js";

const lT = 38;
const mM = 14;
const tn = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const D7 = `
  uniform float time;
  uniform float prog;
  uniform float alpha;
  uniform float seed;
  varying vec2 vUv;
  ${GLSL_NOISE}
  void main() {
    float u = vUv.x; // 0..1 de un lado del cono al otro
    float v = vUv.y; // 0 en el arco, 1 en el borde del cono
    // bordes laterales y final suaves
    float side = 1.0 - smoothstep(0.36, 0.5, abs(u - 0.5));
    float tip = 1.0 - smoothstep(0.86, 1.0, v);
    // frente de la onda: una banda brillante que avanza hacia fuera
    float d = v - prog;
    float front = exp(-d * d * 260.0);
    // detrás del frente, estelas de viento: rayas a lo largo del cono que corren hacia fuera
    float behind = smoothstep(0.02, -0.08, d) * smoothstep(-0.75, -0.1, d);
    float streak = fbm(vec2(u * 34.0 + seed, v * 3.0 - time * 9.0));
    streak = smoothstep(0.45, 0.85, streak);
    float lines = pow(0.5 + 0.5 * sin(u * 120.0 + seed * 3.0 + fbm(vec2(u * 8.0, seed)) * 6.0), 6.0);
    float wind = behind * (streak * 0.75 + lines * 0.35) * (0.4 + 0.6 * v);
    float core = front * (0.6 + 0.4 * fbm(vec2(u * 18.0 + time * 3.0, seed)));
    // un velo cálido rellena el cono por donde ya pasó la onda
    float veil = behind * 0.4 * (1.0 - v * 0.5);
    float a = (core * 2.6 + wind * 1.6 + veil) * side * tip;
    vec3 warm = vec3(1.0, 0.86, 0.5);
    vec3 white = vec3(1.0, 0.98, 0.9);
    vec3 col = mix(warm, white, clamp(core * 1.4, 0.0, 1.0));
    gl_FragColor = vec4(col * (0.8 + core), a * alpha);
  }`;
const dT = `
  attribute float aFade;
  varying vec2 vUv;
  varying float vFade;
  void main() {
    vUv = uv;
    vFade = aFade;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }`;
const cT = `
  varying vec2 vUv;
  varying float vFade;
  void main() {
    float along = vUv.x; // 0 cola, 1 punta
    float across = abs(vUv.y - 0.5) * 2.0;
    // trazo: muy fino y brillante en el eje, con un halo que se abre hacia la cola
    float width = mix(0.9, 0.25, along);
    float shaft = 1.0 - smoothstep(0.0, width, across);
    float body = pow(along, 1.6) * shaft;
    // punta: un destello blanco
    float head = smoothstep(0.82, 1.0, along) * (1.0 - smoothstep(0.0, 0.7, across));
    vec3 col = mix(vec3(1.0, 0.78, 0.38), vec3(1.0, 1.0, 0.95), clamp(along * along + head, 0.0, 1.0));
    float a = (body * 0.9 + head * 1.2) * vFade;
    gl_FragColor = vec4(col * (1.0 + head), a);
  }`;
const randomRange = (t, e) => t + Math.random() * (e - t);
function uT(t, e, a, o, s, n) {
  const l = [],
    d = [],
    c = [];
  for (let m = 0; m <= 14; m++) {
    const h = m / 14,
      p = mM + (s - mM) * h;
    for (let f = 0; f <= 28; f++) {
      const v = f / 28,
        g = o + (v * 2 - 1) * n * 1.12,
        b = e + Math.cos(g) * p,
        x = a + Math.sin(g) * p;
      l.push(b, t.world3d.heightAt(b, x) + 3, x);
      d.push(v, h);
    }
  }
  for (let m = 0; m < 14; m++)
    for (let h = 0; h < 28; h++) {
      const p = m * 29 + h,
        f = p + 28 + 1;
      c.push(p, f, p + 1, f, f + 1, p + 1);
    }
  const bufferGeometry = new BufferGeometry();
  bufferGeometry.setAttribute("position", new Te(l, 3));
  bufferGeometry.setAttribute("uv", new Te(d, 2));
  bufferGeometry.setIndex(c);
  return bufferGeometry;
}
let j0 = null;
function xi() {
  if (j0) return j0;
  const t = 0.5,
    e = [-1, 0, -t, 0, 0, -t, 0, 0, t, -1, 0, t, -1, -t, 0, 0, -t, 0, 0, t, 0, -1, t, 0],
    a = [0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1],
    o = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7],
    bufferGeometry = new BufferGeometry();
  bufferGeometry.setAttribute("position", new Te(e, 3));
  bufferGeometry.setAttribute("uv", new Te(a, 2));
  bufferGeometry.setIndex(o);
  j0 = dr(bufferGeometry);
  return bufferGeometry;
}
class F7 {
  constructor(game, a, o, s, n, r, i = 1) {
    __publicField(this, "view", new Container());
    __publicField(this, "fan");
    __publicField(this, "fanMat");
    __publicField(this, "arrows", []);
    __publicField(this, "inst");
    __publicField(this, "instMat");
    __publicField(this, "fade");
    __publicField(this, "sparks");
    __publicField(this, "t", 0);
    __publicField(this, "life");
    __publicField(this, "m", new Matrix4());
    __publicField(this, "q", new Quaternion());
    __publicField(this, "v", new Vector3());
    __publicField(this, "s", new Vector3());
    __publicField(this, "dir", new Vector3());
    __publicField(this, "bow");
    this.g = game;
    this.x = a;
    this.y = o;
    const world3d = game.world3d;
    this.bow = new Vector3(a + Math.cos(s) * 10, world3d.heightAt(a, o) + lT, o + Math.sin(s) * 10);
    this.fanMat = new ShaderMaterial({
      vertexShader: tn,
      fragmentShader: D7,
      uniforms: {
        time: { value: 0 },
        prog: { value: 0 },
        alpha: { value: 1 },
        seed: { value: Math.random() * 50 },
      },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.fan = new Mesh(uT(game, a, o, s, n, r), this.fanMat);
    this.fan.frustumCulled = false;
    this.fan.renderOrder = 6;
    world3d.scene.add(this.fan);
    const d = Math.round(16 * Math.min(2, i));
    for (let u = 0; u < d; u++) {
      const m = (Math.random() + Math.random() - 1) * r;
      this.arrows.push({
        a: s + m,
        d: n * randomRange(0.55, 1.02),
        delay: randomRange(0, 0.07),
        dur: randomRange(0.16, 0.24),
        arc: randomRange(6, 22),
        len: randomRange(34, 52),
        landed: false,
      });
    }
    this.instMat = new ShaderMaterial({
      vertexShader: dT,
      fragmentShader: cT,
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.inst = new InstancedMesh(xi(), this.instMat, d);
    this.fade = new InstancedBufferAttribute(new Float32Array(d), 1);
    this.inst.geometry = xi().clone();
    this.inst.geometry.setAttribute("aFade", this.fade);
    this.inst.frustumCulled = false;
    this.inst.renderOrder = 8;
    world3d.scene.add(this.inst);
    this.sparks = new ParticleEmitter(game, 420 + d * 14);
    game.addFx(this.sparks);
    const bow = this.bow;
    this.sparks.emit({
      x: bow.x,
      y: bow.y,
      z: bow.z,
      life: 160,
      s0: 70 * Math.min(1.5, i),
      s1: 20,
      c0: [1, 0.95, 0.8],
      c1: [1, 0.7, 0.3],
      a0: 0.9,
    });
    this.sparks.emit({
      x: bow.x,
      y: bow.y,
      z: bow.z,
      life: 260,
      s0: 30,
      s1: 90,
      c0: [1, 0.85, 0.5],
      c1: [0.9, 0.5, 0.2],
      a0: 0.35,
    });
    for (let u = 0; u < 18; u++) {
      const m = s + randomRange(-r, r) * 0.8,
        h = randomRange(160, 420);
      this.sparks.emit({
        x: bow.x,
        y: bow.y,
        z: bow.z,
        vx: Math.cos(m) * h,
        vy: randomRange(-30, 50),
        vz: Math.sin(m) * h,
        life: randomRange(140, 260),
        s0: randomRange(5, 9),
        s1: 1.5,
        c0: [1, 1, 0.9],
        c1: [1, 0.6, 0.2],
        drag: 6,
      });
    }
    this.life = 0.75;
  }
  at(e, a, o) {
    const s = 10 + (e.d - 10) * a,
      n = this.x + Math.cos(e.a) * s,
      r = this.y + Math.sin(e.a) * s,
      i = this.g.world3d.heightAt(n, r),
      l = this.bow.y + (i + 4 - this.bow.y) * a * a + e.arc * Math.sin(Math.PI * a);
    return o.set(n, l, r);
  }
  update(e) {
    const a = e / 1e3;
    this.t += a;
    const o = this.t;
    this.fanMat.uniforms.time.value = o;
    this.fanMat.uniforms.prog.value = Math.min(1.15, o / 0.24);
    this.fanMat.uniforms.alpha.value = Math.min(1, o / 0.04) * Math.max(0, 1 - Math.max(0, o - 0.25) / 0.4);
    const vector3 = new Vector3();
    this.arrows.forEach((arrow, r) => {
      const i = (o - arrow.delay) / arrow.dur;
      if (i <= 0) {
        this.fade.setX(r, 0);
        this.m.makeScale(0, 0, 0);
        this.inst.setMatrixAt(r, this.m);
        return;
      }
      const l = Math.min(1, i),
        d = this.at(arrow, l, this.v);
      this.at(arrow, Math.max(0, l - 0.06), vector3);
      this.dir.subVectors(d, vector3);
      if (this.dir.lengthSq() < 1e-4) {
        this.dir.set(Math.cos(arrow.a), 0, Math.sin(arrow.a));
      }
      this.dir.normalize();
      this.q.setFromUnitVectors(new Vector3(1, 0, 0), this.dir);
      const c = Math.max(0, i - 1) / 0.6,
        u = arrow.len * (i < 1 ? Math.min(1, i * 3) : Math.max(0, 1 - c));
      if (
        (this.s.set(Math.max(0.01, u), 9, 9),
        this.m.compose(d, this.q, this.s),
        this.inst.setMatrixAt(r, this.m),
        this.fade.setX(r, i < 1 ? 1 : Math.max(0, 1 - c)),
        i < 1 &&
          (this.sparks.emit({
            x: d.x,
            y: d.y,
            z: d.z,
            life: 60,
            s0: 16,
            s1: 10,
            c0: [1, 1, 0.92],
            c1: [1, 0.8, 0.5],
            a0: 0.8,
          }),
          Math.random() < 0.8 &&
            this.sparks.emit({
              x: d.x,
              y: d.y,
              z: d.z,
              life: randomRange(140, 240),
              s0: randomRange(7, 11),
              s1: 1,
              c0: [1, 0.85, 0.55],
              c1: [0.8, 0.45, 0.15],
              a0: 0.6,
            })),
        i >= 1 && !arrow.landed)
      ) {
        arrow.landed = true;
        for (let m = 0; m < 5; m++) {
          const h = Math.random() * Math.PI * 2,
            p = randomRange(60, 160);
          this.sparks.emit({
            x: d.x,
            y: d.y + 2,
            z: d.z,
            vx: Math.cos(h) * p,
            vy: randomRange(60, 160),
            vz: Math.sin(h) * p,
            life: randomRange(180, 320),
            s0: randomRange(4, 7),
            s1: 1,
            c0: [1, 0.95, 0.75],
            c1: [1, 0.55, 0.15],
            grav: -520,
            drag: 2,
          });
        }
        this.sparks.emit({
          x: d.x,
          y: d.y + 4,
          z: d.z,
          vx: Math.cos(arrow.a) * 30,
          vy: 18,
          vz: Math.sin(arrow.a) * 30,
          life: randomRange(420, 620),
          s0: 14,
          s1: 34,
          c0: [0.85, 0.75, 0.6],
          c1: [0.6, 0.52, 0.42],
          a0: 0.3,
          drag: 1.5,
        });
      }
    });
    this.inst.instanceMatrix.needsUpdate = true;
    this.fade.needsUpdate = true;
    return o < this.life ? false : (this.dispose(), true);
  }
  dispose() {
    this.g.world3d.scene.remove(this.fan, this.inst);
    this.fan.geometry.dispose();
    this.fanMat.dispose();
    this.inst.geometry.dispose();
    this.instMat.dispose();
    this.sparks.stop();
  }
}
const B7 = `
  uniform float time;
  uniform float alpha;
  uniform float seed;
  varying vec2 vUv;
  ${GLSL_NOISE}
  void main() {
    float u = vUv.x;
    float v = vUv.y;
    float side = 1.0 - smoothstep(0.34, 0.5, abs(u - 0.5));
    float tip = 1.0 - smoothstep(0.8, 1.0, v);
    float root = smoothstep(0.0, 0.12, v);
    // el viento se ondula al avanzar: las rayas no son rectas
    float bend = 0.06 * sin(v * 9.0 - time * 4.0 + seed) + 0.04 * sin(v * 17.0 + time * 2.5);
    float uu = u + bend;
    // rachas: rayas largas que corren hacia fuera a distinta velocidad
    float fast = fbm(vec2(uu * 26.0 + seed, v * 2.2 - time * 3.4));
    float slow = fbm(vec2(uu * 11.0 - seed, v * 1.4 - time * 1.6));
    float streak = smoothstep(0.55, 0.85, fast) + 0.6 * smoothstep(0.6, 0.9, slow);
    // bruma de aire que se arremolina
    float haze = fbm(vec2(uu * 4.0 + time * 0.4, v * 3.0 - time * 1.2)) * 0.35;
    float a = (streak * 0.9 + haze) * side * tip * root;
    vec3 col = mix(vec3(0.78, 0.95, 1.0), vec3(1.0, 1.0, 0.94), clamp(streak, 0.0, 1.0));
    gl_FragColor = vec4(col, a * alpha);
  }`;
class j7 {
  constructor(game, a, o, s, n, r, i) {
    __publicField(this, "view", new Container());
    __publicField(this, "fan");
    __publicField(this, "mat");
    __publicField(this, "motes");
    __publicField(this, "t", 0);
    this.g = game;
    this.x = a;
    this.y = o;
    this.ang = s;
    this.r = n;
    this.half = r;
    this.secs = i;
    this.mat = new ShaderMaterial({
      vertexShader: tn,
      fragmentShader: B7,
      uniforms: { time: { value: 0 }, alpha: { value: 0 }, seed: { value: Math.random() * 50 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.fan = new Mesh(uT(game, a, o, s, n, r), this.mat);
    this.fan.frustumCulled = false;
    this.fan.renderOrder = 6;
    game.world3d.scene.add(this.fan);
    this.motes = new ParticleEmitter(game, 260, false);
    game.addFx(this.motes);
  }
  update(e) {
    const a = e / 1e3;
    this.t += a;
    const o = this.t,
      s = Math.min(1, o / 0.25, (this.secs - o) / 0.5);
    if (
      ((this.mat.uniforms.time.value = o), (this.mat.uniforms.alpha.value = Math.max(0, s) * 0.85), s > 0.2)
    ) {
      const n = Math.floor(45 * a + Math.random());
      for (let r = 0; r < n; r++) {
        const i = this.ang + (Math.random() * 2 - 1) * this.half * 0.85,
          l = this.r * Math.random() * 0.5,
          d = this.x + Math.cos(i) * l,
          c = this.y + Math.sin(i) * l,
          u = randomRange(150, 260),
          m = Math.random() < 0.45;
        this.motes.emit({
          x: d,
          y: this.g.world3d.heightAt(d, c) + randomRange(6, 26),
          z: c,
          vx: Math.cos(i) * u,
          vy: randomRange(-10, 25),
          vz: Math.sin(i) * u,
          life: randomRange(500, 850),
          s0: m ? randomRange(6, 9) : randomRange(9, 15),
          s1: m ? randomRange(5, 8) : randomRange(16, 24),
          c0: m ? [0.55, 0.78, 0.35] : [0.9, 0.86, 0.74],
          c1: m ? [0.42, 0.6, 0.25] : [0.8, 0.76, 0.66],
          a0: m ? 0.9 : 0.3,
          twinkle: m ? 0.02 : 0,
        });
      }
    }
    return o < this.secs
      ? false
      : (this.g.world3d.scene.remove(this.fan),
        this.fan.geometry.dispose(),
        this.mat.dispose(),
        this.motes.stop(),
        true);
  }
}
const I7 = 32;
const mT = `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vN = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const H7 = `
  uniform float time;
  uniform float alpha;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  ${GLSL_NOISE}
  void main() {
    float back = 1.0 - vUv.y; // 0 en la punta, 1 al final
    float ang = vUv.x * 6.2831;
    float n = fbm(vec2(cos(ang) * 2.0 + sin(ang) * 1.3, back * 3.0 - time * 9.0));
    float streak = smoothstep(0.45, 0.85, n);
    float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vView))), 3.0);
    float a = (streak * 0.6 + rim * 0.2 * n) * smoothstep(0.0, 0.08, back) * (1.0 - smoothstep(0.15, 0.85, back));
    vec3 col = mix(vec3(1.0, 0.97, 0.88), vec3(0.72, 0.92, 1.0), back);
    gl_FragColor = vec4(col, a * alpha);
  }`;
const N7 = `
  uniform float time;
  uniform float alpha;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    float back = 1.0 - vUv.y;
    float h = fract(vUv.x + back * 1.8 - time * 4.5);
    float band = exp(-pow((h - 0.5) * 7.0, 2.0));
    float a = band * 0.55 * smoothstep(0.0, 0.1, back) * (1.0 - smoothstep(0.2, 0.9, back));
    gl_FragColor = vec4(vec3(0.85, 0.97, 1.0), a * alpha);
  }`;
const G7 = `
  uniform float time;
  uniform float alpha;
  varying vec2 vUv;
  void main() {
    float along = vUv.x;
    float across = abs(vUv.y - 0.5) * 2.0;
    float w = mix(0.15, 1.0, smoothstep(0.0, 0.75, along)) * (1.0 - smoothstep(0.88, 1.0, along) * 0.7);
    float core = 1.0 - smoothstep(0.0, w * (0.55 + 0.1 * sin(time * 60.0 + along * 20.0)), across);
    float glow = (1.0 - smoothstep(0.0, w, across)) * 0.6;
    float head = exp(-pow((along - 0.9) * 9.0, 2.0));
    vec3 col = mix(vec3(1.0, 0.75, 0.3), vec3(1.0, 1.0, 0.96), clamp(core + head, 0.0, 1.0));
    float a = (core + glow * along + head) * smoothstep(0.0, 0.25, along);
    gl_FragColor = vec4(col * (1.0 + head * 0.8), clamp(a, 0.0, 1.0) * alpha);
  }`;
const Gf = `
  uniform float alpha;
  varying vec2 vUv;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float ring = exp(-pow((r - 0.85) * 9.0, 2.0)) + exp(-pow((r - 0.6) * 14.0, 2.0)) * 0.35;
    gl_FragColor = vec4(vec3(0.88, 0.97, 1.0), ring * alpha);
  }`;
class hT {
  constructor(game) {
    __publicField(this, "view", new Container());
    __publicField(this, "rings", []);
    __publicField(this, "dust");
    __publicField(this, "sparks");
    __publicField(this, "done", false);
    __publicField(this, "ringGeo", new PlaneGeometry(1, 1));
    this.g = game;
    this.dust = new ParticleEmitter(game, 320, false);
    this.sparks = new ParticleEmitter(game, 520);
    game.addFx(this.dust);
    game.addFx(this.sparks);
  }
  ring(e, a, o, s, n, r = 1) {
    const shaderMaterial = new ShaderMaterial({
        vertexShader: tn,
        fragmentShader: Gf,
        uniforms: { alpha: { value: r } },
        transparent: true,
        depthWrite: false,
        blending: qa,
        side: ua,
      }),
      mesh = new Mesh(this.ringGeo, shaderMaterial);
    mesh.position.copy(e);
    mesh.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), a);
    mesh.scale.setScalar(2 * o);
    mesh.renderOrder = 8;
    mesh.frustumCulled = false;
    this.g.world3d.scene.add(mesh);
    this.rings.push({ mesh, mat: shaderMaterial, t: 0, life: n, r0: o, r1: s, a0: r });
  }
  update(e) {
    const a = e / 1e3;
    this.rings = this.rings.filter((ring) => {
      ring.t += a;
      const s = Math.min(1, ring.t / ring.life),
        n = 1 - (1 - s) ** 3;
      ring.mesh.scale.setScalar(2 * (ring.r0 + (ring.r1 - ring.r0) * n));
      ring.mat.uniforms.alpha.value = ring.a0 * (1 - s) ** 1.5;
      return s < 1 ? true : (this.g.world3d.scene.remove(ring.mesh), ring.mat.dispose(), false);
    });
    return !this.done || this.rings.length
      ? false
      : (this.ringGeo.dispose(), this.dust.stop(), this.sparks.stop(), true);
  }
}
const O7 = 0.6;
class V7 {
  constructor(game, a = 1) {
    __publicField(this, "group", new Group());
    __publicField(this, "geos", []);
    __publicField(this, "mats", []);
    __publicField(this, "spirals", []);
    __publicField(this, "wake");
    __publicField(this, "light");
    __publicField(this, "t", 0);
    __publicField(this, "lastRing", 0);
    __publicField(this, "started", false);
    __publicField(this, "last", null);
    __publicField(this, "dir", new Vector3(1, 0, 0));
    __publicField(this, "side", new Vector3(0, 0, 1));
    __publicField(this, "size");
    this.g = game;
    this.size = a * O7;
    const o = (r) => {
        const shaderMaterial = new ShaderMaterial({
          vertexShader: mT,
          fragmentShader: r,
          uniforms: { time: { value: 0 }, alpha: { value: 0 } },
          transparent: true,
          depthWrite: false,
          blending: qa,
          side: ua,
        });
        this.mats.push(shaderMaterial);
        return shaderMaterial;
      },
      s = (r, i, l, d) => {
        const cylinderGeometry = new CylinderGeometry(r, i, l, 32, 1, true);
        cylinderGeometry.translate(0, -l / 2, 0);
        cylinderGeometry.rotateZ(Math.PI / 2);
        cylinderGeometry.translate(d, 0, 0);
        this.geos.push(cylinderGeometry);
        return cylinderGeometry;
      };
    this.group.add(new Mesh(s(3, 30, 120, 26), o(H7)));
    for (const [r, i] of [[13, 110]]) {
      const mesh2 = new Mesh(s(r * 0.4, r, i, 20), o(N7));
      this.spirals.push(mesh2);
      this.group.add(mesh2);
    }
    const mesh = new Mesh(xi(), o(G7));
    mesh.scale.set(84, 13, 13);
    mesh.position.x = 40;
    this.group.add(mesh);
    for (const child of this.group.children) {
      child.renderOrder = 8;
      child.frustumCulled = false;
    }
    this.group.scale.setScalar(this.size);
    game.world3d.scene.add(this.group);
    this.wake = new hT(game);
    game.addFx(this.wake);
    this.light = game.groundSprite(oc(), true);
    this.light.tint = 13627391;
    this.light.size = 150 * this.size;
    this.light.alpha = 0;
  }
  update(e, a, o, s, n) {
    this.t += s;
    const world3d = this.g.world3d,
      vector3 = new Vector3(e, world3d.heightAt(e, a) + I7, a);
    this.group.position.copy(vector3);
    this.group.rotation.set(0, -o, 0);
    this.dir.set(Math.cos(o), 0, Math.sin(o));
    this.side.set(-this.dir.z, 0, this.dir.x);
    this.spirals[0].rotation.x += s * 14;
    for (const mat of this.mats) {
      mat.uniforms.time.value = this.t;
      mat.uniforms.alpha.value = n;
    }
    this.light.x = e + Math.cos(o) * 30;
    this.light.y = a + Math.sin(o) * 30;
    this.light.alpha = 0.35 * n;
    const size = this.size,
      wake = this.wake;
    if (!this.started) {
      this.started = true;
      wake.ring(vector3.clone().addScaledVector(this.dir, 20), this.dir, 10 * size, 70 * size, 0.45);
      wake.ring(vector3.clone().addScaledVector(this.dir, 40), this.dir, 6 * size, 46 * size, 0.35);
      wake.sparks.emit({
        x: vector3.x,
        y: vector3.y,
        z: vector3.z,
        life: 180,
        s0: 80 * size,
        s1: 24,
        c0: [1, 1, 0.92],
        c1: [0.7, 0.9, 1],
        a0: 0.6,
      });
      for (let m = 0; m < 16; m++) {
        const h = Math.random() * Math.PI * 2,
          p = randomRange(120, 320),
          f = this.side
            .clone()
            .multiplyScalar(Math.cos(h) * p)
            .add(new Vector3(0, Math.sin(h) * p, 0))
            .addScaledVector(this.dir, randomRange(-60, 120));
        wake.sparks.emit({
          x: vector3.x,
          y: vector3.y,
          z: vector3.z,
          vx: f.x,
          vy: f.y,
          vz: f.z,
          life: randomRange(200, 380),
          s0: randomRange(5, 9),
          s1: 1,
          c0: [1, 1, 0.95],
          c1: [0.6, 0.85, 1],
          drag: 5,
        });
      }
    }
    if (n > 0.3 && this.t - this.lastRing > 0.035) {
      this.lastRing = this.t;
      wake.ring(
        vector3.clone().addScaledVector(this.dir, -6 * size),
        this.dir,
        14 * size,
        46 * size,
        0.4,
        0.9,
      );
    }
    const c = vector3.clone().addScaledVector(this.dir, 40 * size);
    if (n > 0.2) {
      wake.sparks.emit({
        x: c.x,
        y: c.y,
        z: c.z,
        life: 70,
        s0: 75 * size,
        s1: 55 * size,
        c0: [1, 1, 0.95],
        c1: [0.8, 0.95, 1],
        a0: 0.7 * n,
      });
      wake.sparks.emit({
        x: c.x,
        y: c.y,
        z: c.z,
        life: 90,
        s0: 150 * size,
        s1: 110 * size,
        c0: [0.55, 0.85, 1],
        c1: [0.4, 0.7, 1],
        a0: 0.22 * n,
      });
    }
    const last = this.last ?? vector3;
    if (n > 0.2) {
      const m = Math.floor(120 * s + Math.random());
      for (let f = 0; f < m; f++) {
        const v = last
          .clone()
          .lerp(vector3, Math.random())
          .addScaledVector(this.dir, 20 * size);
        wake.sparks.emit({
          x: v.x,
          y: v.y,
          z: v.z,
          life: randomRange(320, 480),
          s0: randomRange(40, 56) * size,
          s1: 8,
          c0: [0.8, 0.94, 1],
          c1: [0.3, 0.55, 1],
          a0: 0.4,
        });
      }
      const h = Math.floor(160 * s + Math.random());
      for (let f = 0; f < h; f++) {
        const v = last.clone().lerp(vector3, Math.random());
        wake.sparks.emit({
          x: v.x + randomRange(-8, 8) * size,
          y: v.y + randomRange(-8, 8) * size,
          z: v.z + randomRange(-8, 8) * size,
          vx: -this.dir.x * 40,
          vy: randomRange(-10, 10),
          vz: -this.dir.z * 40,
          life: randomRange(160, 320),
          s0: randomRange(7, 12) * size,
          s1: 1,
          c0: [0.95, 0.98, 1],
          c1: [0.55, 0.8, 1],
          a0: 0.7,
        });
      }
      const p = Math.floor(40 * s + Math.random());
      for (let f = 0; f < p; f++) {
        const v = last.clone().lerp(vector3, Math.random()),
          g = Math.random() < 0.5 ? -1 : 1,
          b = v.x + this.side.x * 10 * g,
          x = v.z + this.side.z * 10 * g,
          y = randomRange(90, 200) * g;
        wake.dust.emit({
          x: b,
          y: world3d.heightAt(b, x) + 4,
          z: x,
          vx: this.side.x * y,
          vy: randomRange(20, 60),
          vz: this.side.z * y,
          life: randomRange(450, 750),
          s0: randomRange(12, 18) * size,
          s1: randomRange(28, 40) * size,
          c0: [0.86, 0.8, 0.68],
          c1: [0.74, 0.68, 0.58],
          a0: 0.35,
          drag: 2.5,
        });
      }
    }
    this.last = vector3;
  }
  dispose() {
    this.g.world3d.scene.remove(this.group);
    for (const geo of this.geos) geo.dispose();
    for (const mat of this.mats) mat.dispose();
    this.light.dispose();
    this.wake.done = true;
  }
}
function U7(game, e, a, o, s) {
  const particleEmitter = new ParticleEmitter(game, 60),
    r = game.world3d.heightAt(e, a) + 26,
    angle = Math.atan2(a - s, e - o);
  particleEmitter.emit({
    x: e,
    y: r,
    z: a,
    life: 140,
    s0: 38,
    s1: 14,
    c0: [1, 1, 0.95],
    c1: [0.6, 0.85, 1],
    a0: 0.7,
  });
  for (let l = 0; l < 14; l++) {
    const d = angle + randomRange(-0.9, 0.9),
      c = randomRange(160, 380);
    particleEmitter.emit({
      x: e,
      y: r,
      z: a,
      vx: Math.cos(d) * c,
      vy: randomRange(-40, 120),
      vz: Math.sin(d) * c,
      life: randomRange(180, 340),
      s0: randomRange(4, 8),
      s1: 1,
      c0: [1, 1, 0.9],
      c1: [0.55, 0.8, 1],
      drag: 4,
      grav: -300,
    });
  }
  particleEmitter.stop();
  game.addFx(particleEmitter);
}
const W7 = `
  uniform float time;
  uniform float alpha;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  ${GLSL_NOISE}
  void main() {
    float v = vUv.y; // 0 abajo, 1 arriba
    float h = fract(vUv.x * 3.0 + v * 1.4 - time * 3.2);
    float band = exp(-pow((h - 0.5) * 5.0, 2.0));
    float n = fbm(vec2(vUv.x * 9.0 + time, v * 4.0 - time * 4.0));
    float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vView))), 2.0);
    float a = (band * 0.8 + n * 0.3) * (0.4 + 0.6 * rim) * smoothstep(0.0, 0.12, v) * (1.0 - smoothstep(0.55, 1.0, v));
    vec3 col = mix(vec3(1.0, 1.0, 0.95), vec3(0.6, 0.85, 1.0), v);
    gl_FragColor = vec4(col, a * alpha);
  }`;

export { F7, Gf, U7, V7, W7, cT, dT, hT as hT_2, j7, lT, mT, randomRange as randomRange_2, tn as tn_2, xi };
