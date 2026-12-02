import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { DN, lu } from "./lascas.js";
import {
  BufferGeometry,
  Group,
  Mesh,
  PlaneGeometry,
  Points,
  PointsMaterial,
  ShaderMaterial,
  Te,
  Vector3,
  ua,
} from "../../vendor/three/three.core.js";
import { GLSL_NOISE } from "./chamas.js";
import { bi_2 as bi } from "../motor/sprite-animado.js";

const FN = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const zN = `
  ${GLSL_NOISE}
  uniform float age;
  uniform float seed;
  uniform vec3 ringColor;
  uniform vec3 stainColor;
  uniform float stain;
  uniform float cracks;
  uniform float coneAng;
  uniform float coneHalf;
  uniform float inner;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv - 0.5;
    float d = length(p) * 2.0;
    if (d > 1.0 || d < inner) discard;
    // en abanico: solo dentro de ±coneHalf alrededor de coneAng (ángulo del juego: el plano tumbado invierte la y)
    float wa = atan(-p.y, p.x);
    float da = abs(atan(sin(wa - coneAng), cos(wa - coneAng)));
    if (da > coneHalf) discard;
    // onda: 0,28 s en llegar al borde
    float rk = clamp(age / 0.28, 0.0, 1.0);
    float rr = 1.0 - pow(1.0 - rk, 3.0);
    float ring = exp(-abs(d - rr) * 16.0) * (1.0 - rk) * smoothstep(0.0, 0.05, age);
    // marca: se apaga del segundo 0,5 al 1,3
    float fade = 1.0 - smoothstep(0.5, 1.3, age);
    float edge = fNoise(p * 7.0 + seed) * 0.25;
    float blot = smoothstep(0.62 + edge, 0.2, d) * 0.45;
    float a = atan(p.y, p.x);
    float line = abs(sin(a * 5.0 + fNoise(p * 5.0 + seed) * 4.0 + seed));
    float crack = smoothstep(0.9, 1.0, line) * smoothstep(0.9, 0.15, d) * cracks;
    float m = (blot + crack * 0.8) * stain * fade;
    float alpha = max(ring * 0.85, m);
    vec3 col = mix(stainColor, ringColor, ring / (ring + m + 0.001));
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;
function rv(a, e, t) {
  const bufferGeometry = new BufferGeometry();
  bufferGeometry.setAttribute("position", new Te(new Float32Array(a * 3), 3));
  bufferGeometry.setAttribute("color", new Te(new Float32Array(a * 4), 4));
  const points = new Points(
    bufferGeometry,
    new PointsMaterial({
      size: e,
      map: t,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      alphaTest: 0.02,
      sizeAttenuation: true,
    }),
  );
  points.renderOrder = 6;
  points.frustumCulled = false;
  return points;
}
const lv = (a) => a[Math.floor(Math.random() * a.length)];
const HN = 1.3;
class Fs {
  constructor(e, t) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "reach");
    __publicField(this, "mat");
    __publicField(this, "bits", []);
    __publicField(this, "motes", []);
    __publicField(this, "bitPts");
    __publicField(this, "motePts", null);
    __publicField(this, "fall");
    __publicField(this, "rise");
    __publicField(this, "age", 0);
    var m, f;
    const s = DN[e];
    this.reach = t.r;
    const n = bi() * (t.quiet ? 0.5 : 1) * (t.cone ? Math.max(0.3, (t.cone.half / Math.PI) * 1.6) : 1),
      o = () => (t.cone ? t.cone.angle + (Math.random() * 2 - 1) * t.cone.half : Math.random() * Math.PI * 2),
      i = Math.max(0.15, t.inner ?? 0);
    this.mat = new ShaderMaterial({
      vertexShader: FN,
      fragmentShader: zN,
      uniforms: {
        age: { value: 0 },
        seed: { value: Math.random() * 50 },
        ringColor: { value: new Vector3(...s.ring) },
        stainColor: { value: new Vector3(...(s.stain ?? [0, 0, 0])) },
        stain: { value: s.stain ? 1 : 0 },
        cracks: { value: s.cracks ? 1 : 0 },
        coneAng: { value: ((m = t.cone) == null ? undefined : m.angle) ?? 0 },
        coneHalf: { value: ((f = t.cone) == null ? undefined : f.half) ?? 4 },
        inner: { value: t.inner ?? 0 },
      },
      transparent: true,
      depthWrite: false,
      side: ua,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });
    const planeGeometry = new PlaneGeometry(t.r * 2.3, t.r * 2.3);
    planeGeometry.rotateX(-Math.PI / 2);
    const mesh = new Mesh(planeGeometry, this.mat);
    mesh.renderOrder = 2;
    mesh.frustumCulled = false;
    this.mesh.add(mesh);
    const bits = s.bits,
      u = Math.max(3, Math.round(Math.max(bits.min, t.r * bits.perR) * n));
    for (let g = 0; g < u; g++) {
      const y = o(),
        p = (0.35 + Math.random() * 0.65) * t.r * bits.out * (1 - i * 0.6),
        [b, v, x] = lv(bits.colors);
      this.bits.push({
        x: Math.cos(y) * t.r * i,
        y: 4,
        z: Math.sin(y) * t.r * i,
        vx: Math.cos(y) * p,
        vz: Math.sin(y) * p,
        vy: bits.up * (0.6 + Math.random() * 0.6),
        life: 0.7 + Math.random() * 0.5,
        r: b,
        g: v,
        b: x,
      });
    }
    this.bitPts = rv(u, bits.size, bits.tex());
    this.mesh.add(this.bitPts);
    const motes = s.motes;
    if (
      ((this.fall = !!(motes != null && motes.fall)),
      (this.rise = (motes == null ? undefined : motes.rise) ?? 0),
      motes)
    ) {
      const g = Math.max(2, Math.round(motes.n * n));
      for (let y = 0; y < g; y++) {
        const p = o(),
          b = t.r * (i + Math.random() * (0.85 - i * 0.85)),
          [v, x, k] = lv(motes.colors),
          M = 20 + Math.random() * 50;
        this.motes.push({
          x: Math.cos(p) * b,
          y: 6 + Math.random() * 10,
          z: Math.sin(p) * b,
          vx: Math.cos(p) * M,
          vz: Math.sin(p) * M,
          vy: motes.rise * (0.6 + Math.random() * 0.8),
          life: 0.9 + Math.random() * 0.4,
          r: v,
          g: x,
          b: k,
        });
      }
      this.motePts = rv(g, motes.size, motes.tex());
      this.mesh.add(this.motePts);
    }
  }
  update(e) {
    this.age += e;
    this.mat.uniforms.age.value = this.age;
    R2(this.bits, this.bitPts, e, this.age, 1400, true);
    if (this.motePts) {
      R2(this.motes, this.motePts, e, this.age, this.fall ? 260 : -this.rise * 0.2, false, this.fall);
    }
    return this.age >= HN;
  }
  dispose() {
    this.mesh.children[0].geometry.dispose();
    this.mat.dispose();
    for (const e of [this.bitPts, this.motePts]) {
      if (e) {
        e.geometry.dispose();
        e.material.dispose();
      }
    }
  }
}
class GN {
  constructor(e) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "pts");
    __publicField(this, "petals", []);
    __publicField(this, "age", 0);
    this.o = e;
    const t = Math.max(4, Math.round(16 * bi()));
    for (let s = 0; s < t; s++)
      this.petals.push(
        this.spawn({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, r: 0, g: 0, b: 0 }, true),
      );
    this.pts = rv(t, 100, lu());
    this.mesh.add(this.pts);
  }
  spawn(e, t) {
    const s = Math.random() * Math.PI * 2,
      n = Math.random() * this.o.r,
      [o, i, r] = lv(UN);
    e.x = Math.cos(s) * n;
    e.z = Math.sin(s) * n;
    e.y = t ? 10 + Math.random() * 200 : 190 + Math.random() * 40;
    e.vx = (Math.random() - 0.5) * 30;
    e.vz = (Math.random() - 0.5) * 30;
    e.vy = -(25 + Math.random() * 25);
    e.r = o;
    e.g = i;
    e.b = r;
    return e;
  }
  update(e, t) {
    const s = this.o.follow();
    if (!s) return true;
    this.mesh.position.copy(t(s.x, s.y));
    this.age += e;
    const attribute = this.pts.geometry.getAttribute("position"),
      attribute2 = this.pts.geometry.getAttribute("color");
    for (let i = 0; i < this.petals.length; i++) {
      const r = this.petals[i];
      r.x += (r.vx + Math.sin(this.age * 2 + i) * 22) * e;
      r.z += r.vz * e;
      r.y += r.vy * e;
      if (r.y < 4) {
        this.spawn(r, false);
      }
      attribute.setXYZ(i, r.x, r.y, r.z);
      attribute2.setXYZW(i, r.r, r.g, r.b, Math.min(1, r.y / 30, (230 - r.y) / 30));
    }
    attribute.needsUpdate = true;
    attribute2.needsUpdate = true;
    return false;
  }
  dispose() {
    this.pts.geometry.dispose();
    this.pts.material.dispose();
  }
}
const UN = [
  [0.92, 0.2, 0.32],
  [1, 0.5, 0.6],
  [1, 0.78, 0.84],
];
function R2(a, e, t, s, n, o, i = false) {
  const attribute = e.geometry.getAttribute("position"),
    attribute2 = e.geometry.getAttribute("color");
  for (let c = 0; c < a.length; c++) {
    const u = a[c];
    u.vy -= n * t;
    const h = i ? 1 - 2.2 * t : 1 - 0.6 * t;
    u.vx *= h;
    u.vz *= h;
    if (i && u.vy < -45) {
      u.vy = -45;
    }
    u.x += u.vx * t + (i ? Math.sin(s * 6 + c) * 18 * t : 0);
    u.z += u.vz * t;
    u.y += u.vy * t;
    if (u.y < 2) {
      u.y = 2;
      if (o) {
        u.vy = Math.abs(u.vy) * 0.25;
        u.vx *= 0.4;
        u.vz *= 0.4;
      } else {
        u.vy = 0;
      }
    }
    attribute.setXYZ(c, u.x, u.y, u.z);
    const m = Math.max(0, Math.min(1, (u.life - s) / 0.3));
    attribute2.setXYZW(c, u.r, u.g, u.b, m);
  }
  attribute.needsUpdate = true;
  attribute2.needsUpdate = true;
}

export { Fs, GN };
