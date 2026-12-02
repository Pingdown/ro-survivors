import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import {
  Color,
  CylinderGeometry,
  Mesh,
  ShaderMaterial,
  Vector3,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { dr } from "../motor/camera.js";
import { GLSL_NOISE } from "./chamas.js";
import { bi_2 as bi } from "../motor/sprite-animado.js";
import { ParticleEmitter } from "./particulas.js";
import { anchorTo, burstParticles, fxTexture, uc_2 as uc } from "../dados/atributos.js";
import { hc } from "./tornado.js";

const xW = (t) => [((t >> 16) & 255) / 255, ((t >> 8) & 255) / 255, (t & 255) / 255];
const F1 = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const vM = new WeakMap();
function Ml(game) {
  let e = vM.get(game);
  if (!e) {
    e = new ParticleEmitter(game, 2400);
    vM.set(game, e);
    game.addFx(e);
  }
  return e;
}
function Vf(t, e, a, o) {
  const mesh = new Mesh(e, a);
  mesh.renderOrder = o;
  mesh.frustumCulled = false;
  t.world3d.scene.add(mesh);
  return mesh;
}
function Ou(t, e, a = false) {
  t.world3d.scene.remove(e);
  if (!a) {
    e.geometry.dispose();
  }
  e.material.dispose();
}
let I0 = null;
function SW() {
  if (I0) return I0;
  const cylinderGeometry = new CylinderGeometry(1, 1.15, 1, 28, 1, true);
  cylinderGeometry.translate(0, 0.5, 0);
  I0 = dr(cylinderGeometry);
  return cylinderGeometry;
}
const wW = `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const MW = `
  uniform float alpha;
  uniform float time;
  uniform vec3 col;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    // el centro (lo que mira a la cámara) brilla blanco; los bordes, del color
    float f = abs(dot(normalize(vN), normalize(vV)));
    float core = pow(f, 2.2);
    float h = vUv.y;
    float fade = (1.0 - smoothstep(0.45, 1.0, h)) * smoothstep(0.0, 0.04, h);
    float stripes = 0.72 + 0.28 * sin(h * 38.0 - time * 14.0 + vUv.x * 6.2831 * 3.0);
    vec3 c = mix(col, vec3(1.0), core);
    gl_FragColor = vec4(c, (0.2 + core) * fade * stripes * alpha);
  }`;
class CW {
  constructor(game, a, o, s) {
    __publicField(this, "view", new Container());
    __publicField(this, "inner");
    __publicField(this, "outer");
    __publicField(this, "t", 0);
    __publicField(this, "ms");
    __publicField(this, "h");
    this.g = game;
    this.x = a;
    this.y = o;
    this.look = s;
    this.ms = s.ms ?? 520;
    const n = (this.h = s.h ?? 260),
      r = game.world3d.heightAt(a, o),
      color = new Color(s.color ?? 16767351),
      l = (m, h) => {
        const shaderMaterial = new ShaderMaterial({
            vertexShader: wW,
            fragmentShader: MW,
            uniforms: { alpha: { value: h }, time: { value: 0 }, col: { value: color } },
            transparent: true,
            depthWrite: false,
            blending: qa,
            side: ua,
          }),
          f = Vf(game, SW(), shaderMaterial, 8);
        f.position.set(a, r, o);
        f.userData.r = m;
        return f;
      };
    this.inner = l(s.r * 0.45, 1);
    this.outer = l(s.r, 0.55);
    const d = bi(),
      c = Math.round((s.sparks ?? 24) * d),
      u = Math.round(16 * d);
    if ((s.sparks ?? 24) > 0) {
      const [m, h, p] = xW(s.color ?? 16767351),
        particleEmitter = new ParticleEmitter(game, c + u + 1);
      particleEmitter.emit({
        x: a,
        y: r + 14,
        z: o,
        life: 220,
        s0: s.r * 3,
        s1: s.r * 4.5,
        c0: [1, 1, 0.95],
        c1: [m, h, p],
        a0: 0.9,
      });
      for (let v = 0; v < c; v++) {
        const g = Math.random() * Math.PI * 2,
          b = s.r * (2.5 + Math.random() * 4);
        particleEmitter.emit({
          x: a,
          y: r + 8,
          z: o,
          vx: Math.cos(g) * b,
          vy: 60 + Math.random() * 220,
          vz: Math.sin(g) * b,
          life: 450 + Math.random() * 400,
          s0: 6,
          s1: 1,
          c0: [1, 0.98, 0.85],
          c1: [m, h, p],
          a0: 1,
          grav: -40,
          drag: 2.5,
          twinkle: 0.03,
        });
      }
      for (let v = 0; v < u; v++) {
        const g = Math.random() * Math.PI * 2,
          b = Math.random() * s.r * 0.8;
        particleEmitter.emit({
          x: a + Math.cos(g) * b,
          y: r + n * (0.3 + Math.random() * 0.6),
          z: o + Math.sin(g) * b,
          vy: -320 - Math.random() * 200,
          life: 400,
          s0: 5,
          s1: 2,
          c0: [1, 1, 0.95],
          c1: [m, h, p],
          a0: 0.9,
        });
      }
      particleEmitter.stop();
      game.addFx(particleEmitter);
    }
  }
  update(e) {
    this.t += e;
    const a = Math.min(1, this.t / this.ms),
      o = Math.min(1, a / 0.12),
      s = this.look.hold ? 0.8 : 0.55,
      n = o * (a < s ? 1 + 0.08 * Math.sin(this.t * (this.look.hold ? 0.008 : 0.04)) : 1 - (a - s) / (1 - s)),
      r = Math.min(1, a / 0.1),
      i = this.g.world3d.heightAt(this.x, this.y);
    for (let l = 0; l < 2; l++) {
      const outer = l ? this.outer : this.inner,
        c = outer.userData.r;
      outer.scale.set(c * Math.max(0.001, n), this.h * r, c * Math.max(0.001, n));
      outer.position.y = i + (1 - r) * this.h;
      outer.material.uniforms.time.value = this.t / 1e3;
    }
    return a < 1 ? false : (Ou(this.g, this.inner, true), Ou(this.g, this.outer, true), true);
  }
}
function Ns(t, e, a, o) {
  return new CW(t, e, a, o);
}
const AW = `
  uniform float prog;
  uniform float alpha;
  uniform vec3 col;
  uniform vec3 col2;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float ring = exp(-pow((r - prog) * 13.0, 2.0));
    float fill = (1.0 - smoothstep(0.0, max(0.01, prog), r)) * 0.3 * (1.0 - prog);
    float edge = 1.0 - smoothstep(0.96, 1.0, r);
    vec3 c = mix(col2, col, clamp(ring, 0.0, 1.0));
    gl_FragColor = vec4(c, (ring * 1.3 + fill) * edge * alpha);
  }`;
class EW {
  constructor(e, a, o, s, n, r, i) {
    __publicField(this, "view", new Container());
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "t", 0);
    this.g = e;
    this.ms = i;
    this.mat = new ShaderMaterial({
      vertexShader: F1,
      fragmentShader: AW,
      uniforms: {
        prog: { value: 0 },
        alpha: { value: 1 },
        col: { value: new Color(n) },
        col2: { value: new Color(r) },
      },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.mesh = Vf(e, hc(e, a, o, s), this.mat, 6);
  }
  update(e) {
    this.t += e;
    const a = Math.min(1, this.t / this.ms);
    this.mat.uniforms.prog.value = 1 - (1 - a) * (1 - a);
    this.mat.uniforms.alpha.value = a < 0.7 ? 1 : 1 - (a - 0.7) / 0.3;
    return a < 1 ? false : (Ou(this.g, this.mesh), true);
  }
}
function on(t, e, a, o, s = 16773816, n = 16765802, r = 420) {
  return new EW(t, e, a, o, s, n, r);
}
function bM(game, e, a, o) {
  game.addFx(on(game, e, a, o, 15925232, 10354608, 460));
  game.addFx(Ns(game, e, a, { r: 26, h: 170, color: 11075516, ms: 520, sparks: 0 }));
  const s = game.world3d.heightAt(e, a),
    particleEmitter = new ParticleEmitter(game, 80);
  for (let r = 0; r < 60; r++) {
    const i = Math.random() * Math.PI * 2,
      l = Math.random() * 45;
    particleEmitter.emit({
      x: e + Math.cos(i) * l,
      y: s + 6,
      z: a + Math.sin(i) * l,
      vx: Math.cos(i) * 20,
      vy: 90 + Math.random() * 120,
      vz: Math.sin(i) * 20,
      life: 700 + Math.random() * 300,
      s0: 7,
      s1: 2,
      c0: [0.9, 1, 0.92],
      c1: [0.6, 1, 0.7],
      a0: 0.9,
      twinkle: 0.025,
    });
  }
  particleEmitter.stop();
  game.addFx(particleEmitter);
}
function PW(game, e, a, o) {
  game.addFx(Ns(game, e, a, { r: 34, h: 300, color: 16764762, ms: 560, sparks: 30 }));
  game.addFx(on(game, e, a, o, 16774856, 16758842, 520));
}
const kW = `
  uniform float alpha;
  uniform float grow;
  uniform float time;
  varying vec2 vUv;
  const float TAU = 6.2831853;
  // aro de ancho w centrado en c
  float band(float r, float c, float w) { return 1.0 - smoothstep(w * 0.55, w, abs(r - c)); }
  // n tramos por vuelta girados rot (vueltas), con un hueco de gap (fracción de cada tramo) entre ellos
  float arcs(float a, float n, float rot, float gap) {
    float f = fract(a / TAU * n + rot * n);
    return smoothstep(0.0, 0.03, f) * (1.0 - smoothstep(1.0 - gap - 0.03, 1.0 - gap, f));
  }
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    float t = time;
    // aro exterior doble y fino
    float rim = band(r, 0.975, 0.007) + band(r, 0.945, 0.005) * 0.6;
    // aro de tres tramos, en el sentido del reloj
    float outer = band(r, 0.885, 0.01) * arcs(a, 3.0, t * 0.08, 0.1);
    // marcas finas entre los aros, al revés
    float ticks = band(r, 0.83, 0.014) * arcs(a, 48.0, -t * 0.05, 0.8);
    // aro de cuatro tramos, al revés
    float inner = band(r, 0.66, 0.007) * arcs(a, 4.0, -t * 0.12, 0.16);
    // cruz patada de brazos iguales (simétrica en los dos ejes): los brazos se abren hacia las puntas y acaban en
    // el aro de tres tramos. Se pliega el plano para dibujar un solo brazo: a lo largo y de través
    vec2 q = abs(p);
    vec2 arm = q.x > q.y ? q : q.yx;
    float half_ = 0.035 + 0.2 * pow(arm.x / 0.86, 2.0);
    float f = max(arm.y - half_, r - 0.86);
    float crossLine = 1.0 - smoothstep(0.003, 0.008, abs(f));
    float crossFill = (1.0 - smoothstep(-0.01, 0.0, f)) * (0.34 + 0.16 * smoothstep(0.1, 0.86, r));
    // eje de luz por el centro de cada brazo
    float spine = (1.0 - smoothstep(0.002, 0.005, arm.y)) * (1.0 - smoothstep(0.8, 0.86, r)) * 0.55;
    // centro: aro pequeño y punto que brilla
    float core = band(r, 0.13, 0.005) + exp(-r * r * 160.0) * 0.8;
    float glow = (1.0 - smoothstep(0.0, 1.0, r)) * 0.08;
    float lines = rim + outer + ticks * 0.7 + inner + crossLine + crossFill + spine + core;
    // se abre desde el centro: el borde que avanza va más brillante
    float show = 1.0 - smoothstep(grow - 0.04, grow, r);
    float edge = exp(-pow((r - grow) * 30.0, 2.0)) * step(grow, 1.02) * 0.8;
    float hot = clamp(rim + crossLine + spine + core + edge, 0.0, 1.0);
    vec3 c = mix(vec3(1.0, 0.76, 0.3), vec3(1.0, 0.98, 0.88), hot);
    gl_FragColor = vec4(c, ((lines + glow) * show + edge) * alpha);
  }`;
const H0 = 380;
class TW {
  constructor(game, a, o, s, n) {
    __publicField(this, "view", new Container());
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "ps");
    __publicField(this, "t", 0);
    __publicField(this, "h");
    this.g = game;
    this.x = a;
    this.y = o;
    this.r = s;
    this.ms = n;
    this.mat = new ShaderMaterial({
      vertexShader: F1,
      fragmentShader: kW,
      uniforms: { alpha: { value: 1 }, grow: { value: 0 }, time: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.mesh = Vf(game, hc(game, a, o, s), this.mat, 6);
    this.h = game.world3d.heightAt(a, o);
    this.ps = new ParticleEmitter(game, 160);
    game.addFx(this.ps);
  }
  spark(e, a = [0.66, 0.885, 0.975][Math.floor(Math.random() * 3)]) {
    const o = Math.random() * Math.PI * 2;
    this.ps.emit({
      x: this.x + Math.cos(o) * this.r * a,
      y: this.h + 4,
      z: this.y + Math.sin(o) * this.r * a,
      vy: 70 + Math.random() * 120,
      life: 600 + Math.random() * 400,
      s0: 6,
      s1: 1,
      c0: [1, 0.97, 0.8],
      c1: [1, 0.7, 0.2],
      a0: 0.95 * e,
      twinkle: 0.03,
      drag: 1,
    });
  }
  update(e) {
    const a = this.t;
    this.t += e;
    const o = this.t,
      s = Math.min(1, o / H0),
      n = 1 - (1 - s) ** 3;
    if (((this.mat.uniforms.grow.value = s >= 1 ? 1.1 : n), (this.mat.uniforms.time.value = o / 1e3), a < H0))
      for (let l = 0; l < 6; l++) this.spark(1, n);
    const r = o < H0 + 200 ? 1 : 0.78 + 0.12 * Math.sin(o * 0.006),
      i = Math.min(1, Math.max(0, (this.ms - o) / 400));
    this.mat.uniforms.alpha.value = r * i;
    if (i > 0.3 && Math.random() < 0.35) {
      this.spark(0.7);
    }
    return o < this.ms ? false : (this.ps.stop(), Ou(this.g, this.mesh), true);
  }
}
function zW(t, e, a, o, s = 900) {
  return new TW(t, e, a, o, s);
}
function RW(t, e, a) {
  const o = Ml(t),
    s = t.world3d.heightAt(e, a);
  o.emit({
    x: e,
    y: s + 30,
    z: a,
    life: 150,
    s0: 26,
    s1: 34,
    c0: [1, 0.95, 0.75],
    c1: [1, 0.7, 0.2],
    a0: 0.6,
  });
  for (let n = 0; n < 4; n++)
    o.emit({
      x: e + (Math.random() - 0.5) * 20,
      y: s + 6,
      z: a + (Math.random() - 0.5) * 20,
      vy: 90 + Math.random() * 80,
      life: 500,
      s0: 5,
      s1: 1,
      c0: [1, 0.97, 0.8],
      c1: [1, 0.7, 0.2],
      a0: 0.95,
      twinkle: 0.03,
    });
}
function qW(t, e, a) {
  const o = Ml(t),
    s = t.world3d.heightAt(e, a);
  o.emit({ x: e, y: s + 12, z: a, life: 160, s0: 24, s1: 34, c0: [1, 1, 0.92], c1: [1, 0.75, 0.3], a0: 0.6 });
  for (let n = 0; n < 5; n++) {
    const r = Math.random() * Math.PI * 2;
    o.emit({
      x: e,
      y: s + 6,
      z: a,
      vx: Math.cos(r) * 60,
      vy: 120 + Math.random() * 80,
      vz: Math.sin(r) * 60,
      life: 450,
      s0: 5,
      s1: 2,
      c0: [1, 0.97, 0.85],
      c1: [1, 0.7, 0.25],
      a0: 0.9,
      grav: -500,
    });
  }
}
function LW(t, e, a, o = 1) {
  const s = Ml(t),
    n = t.world3d.heightAt(e, a) + 28;
  s.emit({ x: e, y: n, z: a, life: 34, s0: 40 * o, s1: 38 * o, c0: [1, 1, 1], c1: [0.9, 0.95, 1], a0: 1 });
  s.emit({
    x: e,
    y: n,
    z: a,
    life: 34,
    s0: 100 * o,
    s1: 96 * o,
    c0: [0.6, 0.8, 1],
    c1: [0.5, 0.7, 1],
    a0: 0.5,
  });
  s.emit({
    x: e,
    y: n,
    z: a,
    life: 380,
    s0: 26 * o,
    s1: 3,
    c0: [0.88, 0.95, 1],
    c1: [0.45, 0.65, 1],
    a0: 0.6,
  });
  if (Math.random() < 0.3) {
    s.emit({
      x: e,
      y: n,
      z: a,
      vx: (Math.random() - 0.5) * 60,
      vy: 30 + Math.random() * 40,
      vz: (Math.random() - 0.5) * 60,
      life: 450,
      s0: 4,
      s1: 1,
      c0: [1, 0.97, 0.85],
      c1: [1, 0.8, 0.4],
      a0: 0.9,
      twinkle: 0.03,
    });
  }
}
function DW(game, e, a, o) {
  game.addFx(on(game, e, a, o, 14216447, 6990079, 520));
  const s = game.world3d.heightAt(e, a),
    particleEmitter = new ParticleEmitter(game, 50);
  for (let r = 0; r < 40; r++) {
    const i = Math.random() * Math.PI * 2,
      l = Math.sqrt(Math.random()) * o;
    particleEmitter.emit({
      x: e + Math.cos(i) * l,
      y: s + 60 + Math.random() * 40,
      z: a + Math.sin(i) * l,
      vy: -60,
      life: 700,
      s0: 6,
      s1: 2,
      c0: [0.85, 0.93, 1],
      c1: [0.4, 0.6, 1],
      a0: 0.8,
      grav: -200,
    });
  }
  particleEmitter.stop();
  game.addFx(particleEmitter);
}
const FW = `
  uniform float time;
  uniform float alpha;
  uniform float grow;
  varying vec2 vUv;
  ${GLSL_NOISE}
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    // charco redondo: se extiende al caer y el borde es un círculo limpio
    float bound = 0.94 * grow;
    float inside = 1.0 - smoothstep(bound - 0.025, bound, r);
    float k = clamp(r / max(bound, 0.001), 0.0, 1.0);
    // más claro en el centro y más hondo hacia el borde, con reflejos suaves que se mueven despacio
    vec3 deep = vec3(1.0, 0.8, 0.38);
    vec3 light = vec3(1.0, 0.99, 0.94);
    float caust = fbm(p * 3.0 + vec2(time * 0.12, -time * 0.09));
    vec3 c = mix(light, deep, smoothstep(0.25, 1.0, k) * 0.8) + vec3(0.1, 0.09, 0.05) * (caust - 0.5);
    // brillo del cielo en la superficie, arriba a la izquierda
    float spec = exp(-pow(length(p - vec2(-0.32, 0.3) * bound) / (0.28 * bound + 0.001), 2.0));
    // filo blanco dorado
    float rim = exp(-pow((r - bound + 0.03) * 34.0, 2.0));
    c += vec3(1.0) * spec * 0.3 + vec3(1.0, 0.9, 0.55) * rim * 0.6;
    // agua fina y transparente: casi se ve el suelo en el centro, algo más tupida hacia el borde, y los reflejos
    // la mueven un poco
    float body = mix(0.18, 0.34, smoothstep(0.3, 1.0, k)) + (caust - 0.5) * 0.12;
    gl_FragColor = vec4(c, (body + spec * 0.12 + rim * 0.45) * inside * alpha);
  }`;
class BW {
  constructor(game, a, o, s, n) {
    __publicField(this, "view", new Container());
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "ps");
    __publicField(this, "t", 0);
    __publicField(this, "h");
    this.g = game;
    this.x = a;
    this.y = o;
    this.r = s;
    this.ms = n;
    this.mat = new ShaderMaterial({
      vertexShader: F1,
      fragmentShader: FW,
      uniforms: { time: { value: Math.random() * 10 }, alpha: { value: 1 }, grow: { value: 0 } },
      transparent: true,
      depthWrite: false,
      side: ua,
    });
    this.mesh = Vf(game, hc(game, a, o, s), this.mat, 5);
    this.h = game.world3d.heightAt(a, o);
    this.ps = new ParticleEmitter(game, 140);
    game.addFx(this.ps);
    for (let r = 0; r < 30; r++) {
      const i = Math.random() * Math.PI * 2,
        l = 60 + Math.random() * 140;
      this.ps.emit({
        x: a,
        y: this.h + 10,
        z: o,
        vx: Math.cos(i) * l,
        vy: 120 + Math.random() * 160,
        vz: Math.sin(i) * l,
        life: 500,
        s0: 6,
        s1: 2,
        c0: [1, 1, 0.95],
        c1: [1, 0.78, 0.3],
        grav: -500,
        a0: 0.9,
      });
    }
  }
  update(e) {
    this.t += e;
    const a = Math.min(1, this.t / this.ms);
    if (
      ((this.mat.uniforms.time.value += e / 1e3),
      (this.mat.uniforms.grow.value = Math.min(1, this.t / 250)),
      (this.mat.uniforms.alpha.value = Math.min(1, (this.ms - this.t) / 400)),
      a < 1 && Math.random() < 0.25)
    ) {
      const o = Math.random() * Math.PI * 2,
        s = Math.sqrt(Math.random()) * this.r * 0.8,
        n = Math.random() < 0.3;
      this.ps.emit({
        x: this.x + Math.cos(o) * s,
        y: this.h + 4,
        z: this.y + Math.sin(o) * s,
        vy: 50 + Math.random() * 60,
        life: 700,
        s0: 5,
        s1: 1,
        c0: n ? [1, 0.95, 0.75] : [1, 1, 0.96],
        c1: n ? [1, 0.7, 0.25] : [1, 0.85, 0.5],
        a0: 0.9,
        twinkle: 0.03,
      });
    }
    return a < 1 ? false : (this.ps.stop(), Ou(this.g, this.mesh), true);
  }
}
function jW(t, e, a, o, s) {
  return new BW(t, e, a, o, s);
}
function bT(game, e, a) {
  game.addFx(anchorTo(uc("fx_blessing", e, a, { lift: 110 }), game.player));
  game.addFx(anchorTo(burstParticles(e, a, fxTexture("tex_pok2"), 10, 1753087, 1200, 128, 0.2), game.player));
  game.addFx(Ns(game, e, a, { r: 44, h: 400, color: 16769162, ms: 800, sparks: 0 }));
  game.addFx(on(game, e, a, 110, 16774864, 16764762, 520));
  game.addFx(on(game, e, a, 60, 16777215, 16769162, 320));
  const o = game.world3d.heightAt(e, a),
    particleEmitter = new ParticleEmitter(game, 120);
  for (let n = 0; n < 36; n++) {
    const r = (n / 36) * Math.PI * 6,
      i = 34;
    particleEmitter.emit({
      x: e + Math.cos(r) * i,
      y: o + 4 + n * 3,
      z: a + Math.sin(r) * i,
      vx: -Math.sin(r) * 50,
      vy: 150,
      vz: Math.cos(r) * 50,
      life: 650,
      s0: 9,
      s1: 2,
      c0: [1, 1, 0.92],
      c1: [1, 0.78, 0.3],
      a0: 1,
      drag: 0.5,
    });
  }
  particleEmitter.emit({
    x: e,
    y: o + 90,
    z: a,
    life: 400,
    s0: 120,
    s1: 60,
    c0: [1, 1, 0.92],
    c1: [1, 0.8, 0.4],
    a0: 0.6,
  });
  for (let n = 0; n < 40; n++) {
    const r = Math.random() * Math.PI * 2,
      i = 20 + Math.random() * 50;
    particleEmitter.emit({
      x: e + Math.cos(r) * i,
      y: o + 120 + Math.random() * 100,
      z: a + Math.sin(r) * i,
      vx: (Math.random() - 0.5) * 30,
      vy: -60 - Math.random() * 40,
      vz: (Math.random() - 0.5) * 30,
      life: 1300 + Math.random() * 500,
      s0: 9,
      s1: 4,
      c0: [1, 1, 0.95],
      c1: [1, 0.85, 0.45],
      a0: 0.95,
      twinkle: 0.02,
    });
  }
  particleEmitter.stop();
  game.addFx(particleEmitter);
}
function IW(game, e, a) {
  game.addFx(Ns(game, e, a, { r: 34, h: 260, color: 16763210, ms: 420, sparks: 40 }));
  game.addFx(on(game, e, a, 60, 16777215, 16765802, 200));
  game.addFx(on(game, e, a, 120, 16773824, 16754730, 420));
  game.shake(0.15, 4);
  const o = game.world3d.heightAt(e, a),
    particleEmitter = new ParticleEmitter(game, 120);
  particleEmitter.emit({
    x: e,
    y: o + 30,
    z: a,
    life: 140,
    s0: 110,
    s1: 160,
    c0: [1, 1, 0.95],
    c1: [1, 0.75, 0.3],
    a0: 1,
  });
  for (let r = 0; r < 30; r++) {
    const i = Math.random() * Math.PI * 2,
      l = 160 + Math.random() * 220;
    particleEmitter.emit({
      x: e,
      y: o + 10,
      z: a,
      vx: Math.cos(i) * l,
      vy: 80 + Math.random() * 160,
      vz: Math.sin(i) * l,
      life: 420 + Math.random() * 200,
      s0: 6,
      s1: 1,
      c0: [1, 0.95, 0.7],
      c1: [1, 0.55, 0.1],
      a0: 1,
      grav: -700,
      drag: 1.5,
    });
  }
  particleEmitter.stop();
  game.addFx(particleEmitter);
  const particleEmitter2 = new ParticleEmitter(game, 20, false);
  for (let r = 0; r < 14; r++) {
    const i = (r / 14) * Math.PI * 2;
    particleEmitter2.emit({
      x: e + Math.cos(i) * 14,
      y: o + 4,
      z: a + Math.sin(i) * 14,
      vx: Math.cos(i) * 140,
      vy: 20,
      vz: Math.sin(i) * 140,
      life: 600,
      s0: 14,
      s1: 34,
      c0: [0.82, 0.76, 0.64],
      c1: [0.7, 0.64, 0.55],
      a0: 0.4,
      drag: 3,
    });
  }
  particleEmitter2.stop();
  game.addFx(particleEmitter2);
}
function HW(game, e, a) {
  game.addFx(Ns(game, e, a, { r: 16, h: 120, color: 16763210, ms: 260, sparks: 0 }));
  const o = Ml(game),
    s = game.world3d.heightAt(e, a);
  o.emit({
    x: e,
    y: s + 30,
    z: a,
    life: 180,
    s0: 70,
    s1: 100,
    c0: [1, 0.97, 0.8],
    c1: [1, 0.7, 0.2],
    a0: 0.9,
  });
  for (let n = 0; n < 16; n++) {
    const r = Math.random() * Math.PI * 2,
      i = 120 + Math.random() * 120;
    o.emit({
      x: e,
      y: s + 30,
      z: a,
      vx: Math.cos(r) * i,
      vy: 60 + Math.random() * 120,
      vz: Math.sin(r) * i,
      life: 350,
      s0: 6,
      s1: 1,
      c0: [1, 0.95, 0.7],
      c1: [1, 0.6, 0.15],
      drag: 3,
    });
  }
}
function NW(game, e, a, o, s) {
  game.addFx(
    Ns(game, e, a, { r: Math.max(30, o * 0.6), h: 360, color: 16767351, ms: s, sparks: 0, hold: true }),
  );
}
function GW(game, e, a, o) {
  game.addFx(on(game, e, a, o, 16774344, 16760906, 300));
  const s = Ml(game),
    n = game.world3d.heightAt(e, a);
  for (let r = 0; r < 8; r++) {
    const i = Math.random() * Math.PI * 2,
      l = Math.random() * o * 0.8;
    s.emit({
      x: e + Math.cos(i) * l,
      y: n + 4,
      z: a + Math.sin(i) * l,
      vy: 120 + Math.random() * 120,
      life: 500,
      s0: 6,
      s1: 1,
      c0: [1, 0.97, 0.8],
      c1: [1, 0.7, 0.2],
      a0: 0.95,
      twinkle: 0.03,
    });
  }
}
function OW(game, e, a, o) {
  game.addFx(on(game, e, a, o, 16774856, 16758842, 320));
  game.addFx(Ns(game, e, a, { r: 16, h: 140, color: 16764762, ms: 300, sparks: 12 }));
}
function B1(t, e, a) {
  const o = Ml(t),
    s = t.world3d.heightAt(e, a);
  for (let n = 0; n < 5; n++) {
    const r = Math.random() * Math.PI * 2;
    o.emit({
      x: e + Math.cos(r) * 18,
      y: s + 10,
      z: a + Math.sin(r) * 18,
      vy: 90 + Math.random() * 60,
      life: 600,
      s0: 6,
      s1: 2,
      c0: [0.9, 1, 0.92],
      c1: [0.55, 1, 0.65],
      a0: 0.9,
      twinkle: 0.03,
    });
  }
}
function VW(game, e, a) {
  game.addFx(Ns(game, e, a, { r: 20, h: 220, color: 16773296, ms: 320, sparks: 14 }));
}
class UW {
  constructor(game, a, o, s, n) {
    __publicField(this, "view", new Container());
    __publicField(this, "ps");
    __publicField(this, "t", 0);
    __publicField(this, "h");
    this.x = a;
    this.y = o;
    this.ms = n;
    this.h = game.world3d.heightAt(a, o);
    game.addFx(Ns(game, a, o, { r: 30, h: Gc + 40, color: 13172656, ms: n, sparks: 24, hold: true }));
    game.addFx(on(game, a, o, s, 15794144, 12124058, 500));
    this.ps = new ParticleEmitter(game, 260);
    game.addFx(this.ps);
  }
  top() {
    return new Vector3(this.x, this.h + Gc, this.y);
  }
  update(e) {
    this.t += e;
    const a = this.t < this.ms,
      { x: o, y: s, h: n, ps } = this;
    if (a) {
      for (let i = 0; i < 5; i++) {
        const l = Math.random() * Math.PI * 2,
          d = Math.random() * 70;
        ps.emit({
          x: o + Math.cos(l) * d,
          y: n + Gc + (Math.random() - 0.3) * 50,
          z: s + Math.sin(l) * d,
          life: 140,
          s0: 110,
          s1: 90,
          c0: [1, 1, 0.85],
          c1: [0.75, 1, 0.6],
          a0: 0.3 + 0.1 * Math.sin(this.t * 0.006),
        });
      }
      if (Math.random() < 0.6) {
        const i = Math.random() * Math.PI * 2,
          l = Math.random() * 60;
        ps.emit({
          x: o + Math.cos(i) * l,
          y: n + Gc,
          z: s + Math.sin(i) * l,
          vx: (Math.random() - 0.5) * 30,
          vy: -50 - Math.random() * 30,
          vz: (Math.random() - 0.5) * 30,
          life: 2200,
          s0: 7,
          s1: 4,
          c0: [1, 0.95, 0.6],
          c1: [0.7, 1, 0.5],
          a0: 0.95,
          twinkle: 0.015,
        });
      }
      return false;
    }
    for (let i = 0; i < 40; i++) {
      const l = Math.random() * Math.PI * 2;
      ps.emit({
        x: o + Math.cos(l) * 20,
        y: n + Math.random() * Gc,
        z: s + Math.sin(l) * 20,
        vx: Math.cos(l) * 80,
        vy: 60 + Math.random() * 80,
        vz: Math.sin(l) * 80,
        life: 700,
        s0: 6,
        s1: 1,
        c0: [1, 1, 0.85],
        c1: [0.6, 1, 0.5],
        drag: 2,
      });
    }
    ps.stop();
    return true;
  }
}
const Gc = 230;
function WW(game, e, a, o, s) {
  const n = new UW(game, e, a, o, s);
  game.addFx(n);
  return n;
}
function KW(t, e, a, o, s = 160) {
  const n = Ml(t),
    vector3 = new Vector3(a, t.world3d.heightAt(a, o) + 24, o),
    i = 14;
  for (let l = 0; l <= i; l++) {
    const d = e.clone().lerp(vector3, l / i);
    n.emit({
      x: d.x,
      y: d.y,
      z: d.z,
      life: 140 + (l / i) * s,
      s0: 24,
      s1: 6,
      c0: [1, 1, 0.9],
      c1: [0.7, 1, 0.55],
      a0: 0.9,
    });
  }
  t.schedule(s / 1e3, () =>
    n.emit({
      x: vector3.x,
      y: vector3.y,
      z: vector3.z,
      life: 180,
      s0: 40,
      s1: 60,
      c0: [1, 1, 0.9],
      c1: [0.7, 1, 0.5],
      a0: 0.9,
    }),
  );
}
const Vu = new WeakMap();
function yT(t, e, a, o, s = 0) {
  const n = Vu.get(e),
    r = n && n.until > t.time ? n : null;
  Vu.set(e, {
    value: Math.max((r == null ? undefined : r.value) ?? 0, a),
    until: t.time + o,
    burst: Math.max((r == null ? undefined : r.burst) ?? 0, s),
  });
}
const _T = 0.3;
const $W = ["holy_light", "ruwach"];
const yM = 1;
const xT = 0.5;
const _M = { m: 1.5, pct: 0.9 };
const YW = [];

export {
  $W,
  B1 as B1_2,
  DW,
  GW,
  HW,
  IW,
  KW,
  LW,
  NW,
  Ns,
  OW,
  PW,
  RW,
  VW,
  Vu as Vu_2,
  WW,
  YW,
  _M,
  _T as _T_2,
  bM,
  bT as bT_2,
  jW,
  on,
  qW,
  xT as xT_2,
  yM,
  yT,
  zW,
};
