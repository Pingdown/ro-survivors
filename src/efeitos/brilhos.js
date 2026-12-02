import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Fs } from "./petalas.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { assets, audio } from "../motor/recursos.js";
import {
  BufferGeometry,
  CanvasTexture,
  Gn,
  Group,
  Mesh,
  PlaneGeometry,
  Points,
  PointsMaterial,
  ShaderMaterial,
  SphereGeometry,
  Te,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { dr } from "../motor/camera.js";
import { GLSL_NOISE } from "./chamas.js";
import { groundRing } from "./circulos-magicos.js";
import { detAtan2, detCos, detSin, random } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { HJ, fxSprite } from "../habilidades/tipo-zeny.js";
import { effectAt } from "../dados/atributos.js";

const Rh = `
  // de bronce oscuro a oro y a un brillo casi blanco
  vec3 goldRamp(float t) {
    vec3 c = mix(vec3(0.45, 0.26, 0.04), vec3(1.0, 0.74, 0.22), smoothstep(0.0, 0.55, t));
    return mix(c, vec3(1.0, 0.97, 0.82), smoothstep(0.7, 1.0, t));
  }
`;
const YN = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
function m1(a, e, t = e) {
  const planeGeometry = new PlaneGeometry(e, t);
  planeGeometry.rotateX(-Math.PI / 2);
  const mesh = new Mesh(planeGeometry, a);
  mesh.renderOrder = 2;
  mesh.frustumCulled = false;
  return mesh;
}
function qg(a, e, t = true) {
  return new ShaderMaterial({
    vertexShader: YN,
    fragmentShader: a,
    uniforms: e,
    transparent: true,
    depthWrite: false,
    blending: t ? qa : Gn,
    side: ua,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });
}
let bp = null;
function HT() {
  if (bp) return bp;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 18);
  radialGradient.addColorStop(0, "rgba(255,255,240,1)");
  radialGradient.addColorStop(0.4, "rgba(255,215,110,0.7)");
  radialGradient.addColorStop(1, "rgba(255,170,40,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 64, 64);
  ctx.globalCompositeOperation = "lighter";
  for (const [s, n] of [
    [30, 2.2],
    [2.2, 30],
  ]) {
    const radialGradient2 = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    radialGradient2.addColorStop(0, "rgba(255,250,220,0.95)");
    radialGradient2.addColorStop(1, "rgba(255,190,60,0)");
    ctx.fillStyle = radialGradient2;
    ctx.beginPath();
    ctx.ellipse(32, 32, s, n, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  bp = dr(new CanvasTexture(canvas));
  return bp;
}
let vp = null;
function JN() {
  if (vp) return vp;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(12, 11, 1, 16, 16, 14);
  radialGradient.addColorStop(0, "#fff8d0");
  radialGradient.addColorStop(0.45, "#ffd257");
  radialGradient.addColorStop(1, "#a8701a");
  ctx.fillStyle = radialGradient;
  ctx.beginPath();
  ctx.arc(16, 16, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(120,70,10,0.9)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,240,180,0.8)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(16, 16, 8, 0, Math.PI * 2);
  ctx.stroke();
  vp = dr(new CanvasTexture(canvas));
  return vp;
}
function cv(a, e, t, s) {
  const bufferGeometry = new BufferGeometry();
  bufferGeometry.setAttribute("position", new Te(new Float32Array(a * 3), 3));
  bufferGeometry.setAttribute("color", new Te(new Float32Array(a * 3), 3));
  const points = new Points(
    bufferGeometry,
    new PointsMaterial({
      size: e,
      map: t,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      alphaTest: s ? 0 : 0.3,
      blending: s ? qa : Gn,
      sizeAttenuation: true,
    }),
  );
  points.renderOrder = 6;
  points.frustumCulled = false;
  return points;
}
function dv(a) {
  a.geometry.dispose();
  a.material.dispose();
}
const QN = `
  uniform float radius;
  varying vec3 vN;
  varying vec3 vView;
  varying vec2 vUv;
  varying float vH;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    vUv = uv;
    vH = position.y / radius;
    gl_Position = projectionMatrix * mv;
  }
`;
const ZN = `
  ${GLSL_NOISE}
  ${Rh}
  uniform float time;
  uniform float fade;
  uniform float hit;
  uniform float crack;
  varying vec3 vN;
  varying vec3 vView;
  varying vec2 vUv;
  varying float vH;
  float hexDist(vec2 p) {
    p = abs(p);
    return max(dot(p, normalize(vec2(1.0, 1.7320508))), p.x);
  }
  void main() {
    vec2 hv = vec2(vUv.x * 30.0, vH * 7.0);
    vec2 r = vec2(1.0, 1.7320508);
    vec2 a = mod(hv, r) - r * 0.5;
    vec2 b = mod(hv - r * 0.5, r) - r * 0.5;
    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
    vec2 id = hv - gv;
    float edge = 1.0 - smoothstep(0.02, 0.07, 0.5 - hexDist(gv));
    // cada celda late a su ritmo
    float cell = 0.5 + 0.5 * sin(time * 3.0 + fHash(id) * 6.28);
    float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vView))), 2.0);
    float sweep = exp(-abs(vH - fract(time * 0.55)) * 14.0);
    float flick = crack > 0.0 ? step(0.35, fNoise(vec2(time * 30.0, 0.0))) * (1.0 - crack * 0.5) + (1.0 - crack) * 0.3 : 1.0;
    float k = 0.06 + fres * 0.7 + edge * (0.25 + 0.45 * fres) * (0.5 + 0.5 * cell) + sweep * 0.35 + hit * 0.5;
    vec3 col = goldRamp(clamp(0.45 + fres * 0.5 + edge * 0.3 + hit * 0.4, 0.0, 1.0));
    float base = smoothstep(0.0, 0.08, vH);
    gl_FragColor = vec4(col, clamp(k, 0.0, 1.0) * fade * flick * base);
  }
`;
const eO = `
  ${Rh}
  uniform float fade;
  uniform float time;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float ring = exp(-abs(d - 0.92) * 40.0) + 0.25 * smoothstep(0.95, 0.3, d) * (0.6 + 0.4 * sin(time * 4.0 - d * 12.0));
    if (d > 1.0) discard;
    gl_FragColor = vec4(goldRamp(0.6 + ring * 0.3), clamp(ring, 0.0, 1.0) * fade * 0.8);
  }
`;
class tO {
  constructor(e) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "mat");
    __publicField(this, "ringMat");
    __publicField(this, "age", 0);
    this.o = e;
    const sphereGeometry = new SphereGeometry(e.r, 48, 18, 0, Math.PI * 2, 0, Math.PI / 2);
    this.mat = new ShaderMaterial({
      vertexShader: QN,
      fragmentShader: ZN,
      uniforms: {
        radius: { value: e.r },
        time: { value: 0 },
        fade: { value: 0 },
        hit: { value: 0 },
        crack: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    const mesh = new Mesh(sphereGeometry, this.mat);
    mesh.renderOrder = 5;
    mesh.frustumCulled = false;
    this.ringMat = qg(eO, { fade: { value: 0 }, time: { value: 0 } });
    this.mesh.add(m1(this.ringMat, e.r * 2.1), mesh);
  }
  hit() {
    this.mat.uniforms.hit.value = 1;
  }
  update(e, t) {
    this.age += e * 1e3;
    const s = this.o.follow();
    if (!s) return true;
    this.mesh.position.copy(t(s.x, s.y));
    const uniforms = this.mat.uniforms;
    uniforms.time.value += e;
    uniforms.hit.value = Math.max(0, uniforms.hit.value - e * 5);
    const o = this.o.duration - this.age;
    uniforms.crack.value = o < 700 ? 1 - Math.max(0, o) / 700 : 0;
    uniforms.fade.value = Math.min(1, this.age / 250) * (o > 0 ? 1 : 0);
    const i = Math.min(1, this.age / 300);
    this.mesh.children[1].scale.set(0.6 + 0.4 * i, i, 0.6 + 0.4 * i);
    this.ringMat.uniforms.fade.value = uniforms.fade.value;
    this.ringMat.uniforms.time.value += e;
    return o <= 0;
  }
  dispose() {
    for (const child of this.mesh.children) child.geometry.dispose();
    this.mat.dispose();
    this.ringMat.dispose();
  }
}
const aO = `
  ${GLSL_NOISE}
  ${Rh}
  uniform float progress;
  uniform float seed;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv - 0.5;
    float d = length(p) * 2.0;
    if (d > 1.0) discard;
    float k = 1.0 - pow(1.0 - progress, 3.0);
    float ring = exp(-abs(d - k) * 22.0);
    float inner = smoothstep(k, 0.0, d) * (1.0 - progress) * 0.5;
    float sp = step(0.82, fNoise(p * 40.0 + seed)) * smoothstep(k, k - 0.3, d);
    float a = (ring * 1.2 + inner + sp * 0.8) * (1.0 - progress);
    gl_FragColor = vec4(goldRamp(0.55 + ring * 0.45), clamp(a, 0.0, 1.0));
  }
`;
class f1 {
  constructor(e) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "mat");
    __publicField(this, "points");
    __publicField(this, "shards", []);
    __publicField(this, "age", 0);
    __publicField(this, "duration");
    __publicField(this, "reach");
    this.reach = e.r;
    this.duration = e.duration ?? 1e3;
    this.mat = qg(aO, { progress: { value: 0 }, seed: { value: Math.random() * 50 } });
    const shards = e.shards ?? Math.round(30 + e.r * 0.5);
    for (let s = 0; s < shards; s++) {
      const n = Math.random() * Math.PI * 2,
        o = Math.random() * e.r * 0.35,
        i = 60 + Math.random() * e.r * 1.6;
      this.shards.push({
        x: Math.cos(n) * o,
        y: 4,
        z: Math.sin(n) * o,
        vx: Math.cos(n) * i,
        vz: Math.sin(n) * i,
        vy: 220 + Math.random() * 360,
        life: 600 + Math.random() * (this.duration - 600),
        phase: Math.random() * 6,
      });
    }
    this.points = cv(shards, 70, HT(), true);
    this.mesh.add(m1(this.mat, e.r * 2.2), this.points);
  }
  update(e) {
    this.age += e * 1e3;
    this.mat.uniforms.progress.value = Math.min(1, this.age / (this.duration * 0.6));
    const attribute = this.points.geometry.getAttribute("position"),
      attribute2 = this.points.geometry.getAttribute("color");
    this.shards.forEach((shard, o) => {
      shard.vy -= 1100 * e;
      shard.x += shard.vx * e;
      shard.z += shard.vz * e;
      shard.y = Math.max(2, shard.y + shard.vy * e);
      if (shard.y <= 2) {
        shard.vy = Math.abs(shard.vy) * 0.3;
        shard.vx *= 0.5;
        shard.vz *= 0.5;
      }
      attribute.setXYZ(o, shard.x, shard.y, shard.z);
      const i = Math.max(0, 1 - this.age / shard.life),
        r = 0.55 + 0.45 * Math.abs(Math.sin(this.age * 0.02 + shard.phase));
      attribute2.setXYZ(o, i * r, i * r * 0.85, i * r * 0.5);
    });
    attribute.needsUpdate = true;
    attribute2.needsUpdate = true;
    return this.age >= this.duration;
  }
  dispose() {
    this.mesh.children[0].geometry.dispose();
    this.mat.dispose();
    dv(this.points);
  }
}
const sO = `
  ${GLSL_NOISE}
  ${Rh}
  uniform float grow;
  uniform float fade;
  uniform float time;
  uniform float seed;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv - 0.5;
    float rr = length(p) * 2.0;
    if (rr > 1.0) discard;
    float ang = atan(p.y, p.x) / 6.2831853;
    float a = ang * 9.0 + (fbm(vec2(rr * 3.0, seed)) - 0.5) * 1.6;
    float d = abs(fract(a) - 0.5);
    float w = 0.1 * (1.0 - rr * 0.55);
    float crack = 1.0 - smoothstep(w * 0.3, w, d);
    float a2 = ang * 19.0 + (fbm(vec2(rr * 6.0, seed + 7.0)) - 0.5) * 3.0;
    float br = (1.0 - smoothstep(0.015, 0.05, abs(fract(a2) - 0.5))) * smoothstep(0.35, 0.55, rr);
    crack = max(crack, br * 0.75);
    // solo hasta donde han llegado
    crack *= 1.0 - smoothstep(grow - 0.08, grow, rr);
    float pulse = 0.65 + 0.35 * sin(time * 10.0 - rr * 8.0);
    float core = smoothstep(0.5, 0.0, rr) * grow * 0.7;
    // resplandor alrededor de cada grieta
    float halo = (1.0 - smoothstep(w, w * 4.0, d)) * 0.35 * (1.0 - smoothstep(grow - 0.08, grow, rr));
    float a3 = (crack * pulse + core + halo) * fade * smoothstep(1.0, 0.85, rr);
    gl_FragColor = vec4(goldRamp(0.5 + crack * 0.5), clamp(a3, 0.0, 1.0));
  }
`;
class nO {
  constructor(e) {
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "age", 0);
    __publicField(this, "reach");
    this.o = e;
    this.reach = e.r;
    this.mat = qg(sO, {
      grow: { value: 0 },
      fade: { value: 1 },
      time: { value: 0 },
      seed: { value: Math.random() * 50 },
    });
    this.mesh = m1(this.mat, e.r * 2);
  }
  update(e) {
    this.age += e * 1e3;
    const uniforms = this.mat.uniforms;
    uniforms.time.value += e;
    uniforms.grow.value = Math.min(1, 0.15 + (this.age / this.o.duration) * 0.95);
    uniforms.fade.value =
      this.age < this.o.duration
        ? Math.min(1, this.age / 150)
        : Math.max(0, 1 - (this.age - this.o.duration) / 400);
    return this.age >= this.o.duration + 400;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}
class oO {
  constructor(e) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "points");
    __publicField(this, "glints");
    __publicField(this, "coins", []);
    __publicField(this, "age", 0);
    this.o = e;
    const count = e.count ?? Math.round(12 + e.size * 0.15);
    for (let s = 0; s < count; s++) {
      const n = e.duration * (0.35 + Math.random() * 0.15);
      this.coins.push({
        x: (Math.random() - 0.5) * e.size * 0.9,
        z: (Math.random() - 0.5) * e.size * 0.9,
        y0: 260 + Math.random() * 160,
        t0: Math.random() * (e.duration - n),
        fall: n,
        phase: Math.random() * 6,
      });
    }
    this.points = cv(count, 95, JN(), false);
    this.glints = cv(count, 120, HT(), true);
    this.mesh.add(this.points, this.glints);
  }
  update(e) {
    this.age += e * 1e3;
    const attribute = this.points.geometry.getAttribute("position"),
      attribute2 = this.points.geometry.getAttribute("color"),
      attribute3 = this.glints.geometry.getAttribute("position"),
      attribute4 = this.glints.geometry.getAttribute("color");
    this.coins.forEach((coin, r) => {
      const l = (this.age - coin.t0) / coin.fall;
      if (l < 0 || l > 1.15) {
        attribute2.setXYZ(r, 0, 0, 0);
        attribute4.setXYZ(r, 0, 0, 0);
        attribute.setXYZ(r, 0, -9999, 0);
        return;
      }
      const c = Math.max(3, coin.y0 * (1 - Math.min(1, l) ** 2));
      attribute.setXYZ(r, coin.x, c, coin.z);
      attribute3.setXYZ(r, coin.x, c + 2, coin.z);
      const u = Math.abs(Math.sin(this.age * 0.018 + coin.phase)),
        h = 0.55 + 0.6 * u;
      attribute2.setXYZ(r, h, h, h);
      const m = u > 0.9 || l > 1 ? (l > 1 ? 1.2 - l : 0.8) : 0;
      attribute4.setXYZ(r, m, m * 0.9, m * 0.6);
    });
    for (const i of [attribute, attribute2, attribute3, attribute4]) i.needsUpdate = true;
    return this.age >= this.o.duration + 150;
  }
  dispose() {
    dv(this.points);
    dv(this.glints);
  }
}
const iO = `
  ${GLSL_NOISE}
  ${Rh}
  uniform float reveal;
  uniform float fade;
  uniform float time;
  uniform float seed;
  uniform float fire;
  uniform float peach;
  uniform float ghost;
  uniform float bark;
  uniform float jade;
  uniform float venom;
  uniform float shaman;
  varying vec2 vUv;
  void main() {
    float u = vUv.x;
    float v = (vUv.y - 0.5) * 2.0;
    float shown = 1.0 - smoothstep(reveal - 0.05, reveal, u);
    float core = exp(-abs(v) * 6.0);
    float glow = exp(-abs(v) * 2.2) * 0.4;
    float sp = step(0.86, fNoise(vec2(u * 60.0 + seed, v * 6.0 + time * 3.0))) * exp(-abs(v) * 2.0);
    float tail = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.92, u);
    float a = (core + glow + sp) * shown * tail * fade;
    float t = 0.5 + core * 0.5;
    // fuego: de rojo a naranja y a un blanco amarillento, con lenguas que parpadean a lo largo
    vec3 hot = mix(vec3(0.85, 0.1, 0.02), vec3(1.0, 0.5, 0.08), smoothstep(0.45, 0.8, t + fNoise(vec2(u * 18.0 + seed, time * 4.0)) * 0.25));
    hot = mix(hot, vec3(1.0, 0.9, 0.55), smoothstep(0.85, 1.0, t));
    // pétalos: rosa con el centro casi blanco
    vec3 pink = mix(vec3(0.85, 0.3, 0.55), vec3(1.0, 0.72, 0.84), smoothstep(0.5, 0.85, t));
    pink = mix(pink, vec3(1.0, 0.95, 0.97), smoothstep(0.9, 1.0, t));
    // fantasma: azul pálido con el filo blanco
    vec3 cold = mix(vec3(0.45, 0.6, 1.0), vec3(0.85, 0.92, 1.0), smoothstep(0.5, 0.85, t));
    cold = mix(cold, vec3(1.0), smoothstep(0.9, 1.0, t));
    // madera: marrón con vetas y algo de verde de hojas por los bordes
    vec3 wood = mix(vec3(0.42, 0.28, 0.14), vec3(0.72, 0.52, 0.3), smoothstep(0.5, 0.9, t) + fNoise(vec2(u * 30.0 + seed, v * 3.0)) * 0.2);
    wood = mix(vec3(0.45, 0.72, 0.3), wood, smoothstep(0.0, 0.6, core));
    // jade: verde agua con el centro blanco (White Lady)
    vec3 jd = mix(vec3(0.3, 0.75, 0.6), vec3(0.75, 1.0, 0.9), smoothstep(0.5, 0.85, t));
    jd = mix(jd, vec3(1.0), smoothstep(0.9, 1.0, t));
    // veneno: verde ácido con el filo morado (Evil Snake Lord)
    vec3 vn = mix(vec3(0.45, 0.15, 0.6), vec3(0.45, 0.95, 0.2), smoothstep(0.0, 0.7, core));
    vn = mix(vn, vec3(0.85, 1.0, 0.6), smoothstep(0.9, 1.0, t));
    // chamán: morado claro con el filo blanco (Shamanistic Caster, checks de tier 3)
    vec3 sh = mix(vec3(0.62, 0.36, 0.98), vec3(0.88, 0.78, 1.0), smoothstep(0.5, 0.85, t));
    sh = mix(sh, vec3(1.0), smoothstep(0.9, 1.0, t));
    gl_FragColor = vec4(mix(mix(mix(mix(mix(mix(mix(goldRamp(t), hot, fire), pink, peach), cold, ghost), wood, bark), jd, jade), vn, venom), sh, shaman), clamp(a, 0.0, 1.0));
  }
`;
class oi {
  constructor(e) {
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "age", 0);
    __publicField(this, "reach");
    this.o = e;
    this.reach = e.len / 2;
    this.mat = qg(iO, {
      reveal: { value: 0 },
      fade: { value: 1 },
      time: { value: 0 },
      seed: { value: Math.random() * 50 },
      fire: { value: e.fire ? 1 : 0 },
      peach: { value: e.peach ? 1 : 0 },
      ghost: { value: e.ghost ? 1 : 0 },
      bark: { value: e.bark ? 1 : 0 },
      jade: { value: e.jade ? 1 : 0 },
      venom: { value: e.venom ? 1 : 0 },
      shaman: { value: e.shaman ? 1 : 0 },
    });
    const planeGeometry = new PlaneGeometry(e.len, e.w * 1.6);
    planeGeometry.translate(e.len / 2, 0, 0);
    planeGeometry.rotateX(-Math.PI / 2);
    this.mesh = new Mesh(planeGeometry, this.mat);
    this.mesh.rotation.y = -e.angle;
    this.mesh.renderOrder = 2;
    this.mesh.frustumCulled = false;
  }
  update(e) {
    this.age += e * 1e3;
    const uniforms = this.mat.uniforms;
    uniforms.time.value += e;
    uniforms.reveal.value = Math.min(1.05, this.age / this.o.reveal);
    uniforms.fade.value =
      this.age < this.o.reveal ? 1 : Math.max(0, 1 - (this.age - this.o.reveal) / this.o.fade);
    return this.age >= this.o.reveal + this.o.fade;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}
function GT(a) {
  let e = a >>> 0;
  return () => {
    e = (e + 1831565813) >>> 0;
    let t = e;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const HIT_SLOP = 10;
function id(a, e, t) {
  const s = e - a.x,
    n = t - a.y;
  if (a.kind === "circle") return s * s + n * n < (a.r + HIT_SLOP) * (a.r + HIT_SLOP);
  if (a.kind === "ring") {
    const r = vecLength(s, n);
    return r < a.r + HIT_SLOP && r > a.r0 - HIT_SLOP;
  }
  if (a.kind === "cone") {
    const r = vecLength(s, n);
    if (r > a.r + HIT_SLOP) return false;
    if (r < HIT_SLOP * 2) return true;
    let l = detAtan2(n, s) - a.ang;
    l = detAtan2(detSin(l), detCos(l));
    return Math.abs(l) < a.half + HIT_SLOP / r;
  }
  const o = s * detCos(a.ang) + n * detSin(a.ang),
    i = -s * detSin(a.ang) + n * detCos(a.ang);
  return o > -HIT_SLOP && o < a.len + HIT_SLOP && Math.abs(i) < a.w / 2 + HIT_SLOP;
}
function ei(a, e) {
  const t = a.zoneDecal(
    e.kind === "line" ? "rect" : e.kind,
    e.kind === "cone" ? e.half : e.kind === "ring" ? e.r0 / e.r : 0,
  );
  if (e.kind === "line") {
    t.x = e.x + detCos(e.ang) * e.len * 0.5;
    t.y = e.y + detSin(e.ang) * e.len * 0.5;
    t.w = e.len;
    t.h = e.w;
    t.rotation = e.ang;
    if (e.floor !== undefined) {
      t.floor = e.floor;
    }
  } else {
    t.x = e.x;
    t.y = e.y;
    t.w = t.h = 2 * e.r;
    if (e.kind === "cone") {
      t.rotation = e.ang;
    }
  }
  return t;
}
const ks = 260;
function groundTelegraph(game, e, t, s, n, o) {
  const i = ei(game, t),
    r = !!e.def.t3 || !!t.purple;
  if (r) {
    i.setTint(0.68, 0.38, 1);
  }
  i.alpha = 0;
  let l = 0,
    c = -1,
    u = false;
  game.addFx({
    view: new Container(),
    update(h) {
      if ((c < 0 && (e.dead || e.removed) && (c = 0), c >= 0)) {
        c += h;
        const f = Math.min(1, c / ks);
        i.flash = u ? 1 - f : 0;
        i.alpha = 1 - f * f;
        return f < 1 ? false : (i.dispose(), true);
      }
      l += h;
      const m = Math.min(1, l / s);
      i.alpha = Math.min(1, l / 140);
      i.progress = m;
      if (!(m < 1)) {
        c = 0;
        u = true;
        if (t.kind === "circle") {
          groundRing(game, t, t.r, r ? 14203135 : 16760992, 300);
        }
        if (o != null) {
          o();
        }
        if (!game.player.dead && id(t, game.player.x, game.player.y)) {
          n();
        }
      }
      return false;
    },
  });
}
const rO = {
  str_dust: 280,
  str_firehit1: 128,
  str_firehit2: 128,
  str_firehit3: 128,
  str_holyhit: 96,
  str_lightning: 88,
};
function addFxIf(game, e) {
  if (e) {
    game.addFx(e);
  }
}
function Oy(a, e, t, s, n, o = 1, i = false) {
  const r = effectAt(e, t, s, Math.max(0.25, Math.min(2.5, (n * o) / (rO[e] ?? 128))));
  if (r && i) {
    r.upright = false;
  }
  addFxIf(a, r);
}
function impactFx(game, e, t, s, n, o = false) {
  const i = (r, l, c) => {
    if (!o) {
      audio.play(r, l, c);
    }
  };
  switch (e) {
    case "dust":
      game.fx3d(t, s, new Fs("stone", { r: n, quiet: o }));
      if (!o) {
        game.shake(0.2, Math.min(7, 2 + n / 40));
      }
      i("hammerfall", 0.4, 3);
      break;
    case "wood":
      game.fx3d(t, s, new Fs("wood", { r: n, quiet: o }));
      if (!o) {
        game.shake(0.2, Math.min(6, 2 + n / 45));
      }
      i("hammerfall", 0.35, 3);
      break;
    case "ink":
      game.fx3d(t, s, new Fs("ink", { r: n, quiet: o }));
      i("ef_poisonattack", 0.3, 3);
      break;
    case "venom":
      game.fx3d(t, s, new Fs("venom", { r: n, quiet: o }));
      i("ef_poisonattack", 0.35, 3);
      break;
    case "rose":
      game.fx3d(t, s, new Fs("rose", { r: n, quiet: o }));
      i("magnus", 0.25, 3);
      break;
    case "peach":
      game.fx3d(t, s, new Fs("peach", { r: n, quiet: o }));
      i("water_spray", 0.3, 3);
      break;
    case "flour":
      game.fx3d(t, s, new Fs("flour", { r: n, quiet: o }));
      i("hammerfall", 0.25, 3);
      break;
    case "jelly":
      game.fx3d(t, s, new Fs("jelly", { r: n, quiet: o }));
      i("water_spray", 0.3, 3);
      break;
    case "fire":
      Oy(game, `str_firehit${1 + Math.floor(random() * 3)}`, t, s, n, 0.9);
      i("ef_firehit", 0.35, 4);
      break;
    case "blaze":
      game.fireWave(t, s, {
        shape: "ring",
        outer: n,
        duration: 480,
        height: Math.min(130, 50 + n * 0.35),
        linger: 900,
      });
      if (!o) {
        game.shake(0.25, Math.min(6, 2 + n / 50));
      }
      i("ef_firehit", 0.45, 4);
      break;
    case "gold":
      game.fx3d(t, s, new f1({ r: n, shards: o ? Math.round(8 + n * 0.15) : undefined }));
      if (!o) {
        game.shake(0.2, Math.min(6, 2 + n / 50));
      }
      i("ef_coin", 0.4, 4);
      break;
    case "holy":
      Oy(game, "str_holyhit", t, s, n, 0.9);
      i("magnus", 0.3, 3);
      break;
    case "dark": {
      const r = assets.sheet("fx_smoke").action("a0").dirs[0][0],
        l = Math.max(
          0.3,
          Math.min(3, (n * 0.9) / Math.max(8, ((r == null ? undefined : r.width) ?? 80) / 2)),
        );
      addFxIf(game, fxSprite("fx_smoke", t, s, { tint: 10116304, add: false, scale: l }));
      i("ef_soulstrike", 0.35, 3);
      break;
    }
    case "shaman": {
      const r = assets.sheet("fx_smoke").action("a0").dirs[0][0],
        l = Math.max(
          0.3,
          Math.min(3.5, (n * 1.1) / Math.max(8, ((r == null ? undefined : r.width) ?? 80) / 2)),
        );
      addFxIf(game, fxSprite("fx_smoke", t, s, { tint: 13213951, add: false, scale: l }));
      addFxIf(game, HJ(t, s, n, 14203135, 420));
      if (!o) {
        game.shake(0.2, Math.min(6, 2 + n / 50));
      }
      i("ef_soulstrike", 0.4, 3);
      break;
    }
    case "sound":
      addFxIf(game, HJ(t, s, n, 16773576, 420));
      i("mc_loud", 0.4, 2);
      break;
    case "thunder":
      Oy(game, "str_lightning", t, s, n, 0.8);
      i("ef_thunderstorm", 0.3, 4);
      break;
    case "slash":
      break;
    case "water":
      game.wave(t, s, { shape: "ring", outer: n, duration: 700 });
      Bh(game, t, s, n * 0.5, Math.max(1, Math.round(n / 45)));
      i("water_spray", 0.4, 3);
      break;
  }
}
function Bh(a, e, t, s, n, o = 0, i = Math.PI * 2) {
  for (let r = 0; r < n; r++) {
    const l = o - i / 2 + (i * (r + 0.5)) / n,
      c = n === 1 ? 0 : s;
    addFxIf(a, effectAt("str_waterhit", e + detCos(l) * c, t + detSin(l) * c, 0.6 + random() * 0.25));
  }
}

export { Bh, GT, HIT_SLOP, addFxIf, ei, f1, groundTelegraph, id, impactFx, ks, nO, oO, oi, tO };
