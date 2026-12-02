import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import {
  BufferGeometry,
  CanvasTexture,
  Group,
  Material,
  Mesh,
  PlaneGeometry,
  Points,
  PointsMaterial,
  ShaderMaterial,
  Te,
  Vector2,
  dt,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { dr } from "../motor/camera.js";

const GLSL_NOISE = `
  float fHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float fNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(fHash(i), fHash(i + vec2(1.0, 0.0)), u.x), mix(fHash(i + vec2(0.0, 1.0)), fHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * fNoise(p);
      p = p * 2.03 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }
  // de rojo oscuro a naranja, amarillo y casi blanco (lo más caliente)
  vec3 fireRamp(float t) {
    vec3 c = mix(vec3(0.32, 0.03, 0.0), vec3(1.0, 0.28, 0.02), smoothstep(0.0, 0.4, t));
    c = mix(c, vec3(1.0, 0.7, 0.16), smoothstep(0.35, 0.72, t));
    return mix(c, vec3(1.0, 0.96, 0.78), smoothstep(0.78, 1.0, t));
  }
`;
const DN = `
  ${GLSL_NOISE}
  uniform float time;
  uniform float fade;
  uniform float arc;
  uniform float seed;
  uniform float stretch;
  varying float vAng;
  varying float vH;
  varying float vAlong;
  void main() {
    vec2 q = vec2(vAng * stretch + seed, vH * 2.2 - time * 3.4);
    float n = fbm(q);
    float n2 = fNoise(vec2(vAng * stretch * 3.0 + seed, vH * 6.0 - time * 7.0));
    float f = clamp((1.0 - vH) * 1.45 + (n - 0.5) * 1.25 + (n2 - 0.5) * 0.4 - 0.18, 0.0, 1.0);
    float ends = arc > 0.5 ? smoothstep(0.0, 0.12, vAlong) * smoothstep(1.0, 0.88, vAlong) : 1.0;
    float a = smoothstep(0.03, 0.4, f) * fade * ends;
    if (a < 0.004) discard;
    gl_FragColor = vec4(fireRamp(f), a);
  }
`;
const FN = `
  attribute float ang;
  attribute float along;
  attribute float hgt;
  uniform float crest;
  uniform float height;
  uniform float time;
  varying float vAng;
  varying float vH;
  varying float vAlong;
  void main() {
    float flick = 0.78 + 0.22 * sin(ang * 11.0 + time * 9.0) + 0.14 * sin(ang * 23.0 - time * 13.0);
    // las puntas se inclinan hacia fuera y ondean
    float r = crest + hgt * hgt * 14.0 + sin(ang * 17.0 + time * 6.0) * 4.0 * hgt;
    vAng = ang;
    vH = hgt;
    vAlong = along;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(cos(ang) * r, hgt * height * flick, sin(ang) * r, 1.0);
  }
`;
const BN = `
  attribute vec3 tongue; // centro x, z y semilla
  attribute vec2 size;   // radio y altura
  attribute float ang;
  attribute float hgt;
  uniform float time;
  uniform float grow;
  varying float vAng;
  varying float vH;
  varying float vAlong;
  void main() {
    float flick = 0.7 + 0.3 * sin(time * (7.0 + tongue.z) + tongue.z * 5.0) + 0.12 * sin(time * 17.0 + tongue.z * 11.0);
    float rr = size.x * (1.0 - hgt * 0.75);
    float sway = sin(time * 3.0 + tongue.z * 3.0) * 5.0 * hgt * hgt;
    vec3 p = vec3(tongue.x + cos(ang) * rr + sway, hgt * size.y * flick * grow, tongue.y + sin(ang) * rr);
    vAng = ang + tongue.z * 13.0;
    vH = hgt;
    vAlong = 0.5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;
const jN = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const IN = `
  ${GLSL_NOISE}
  uniform int shape;
  uniform vec2 quad;
  uniform float outer;
  uniform float inner;
  uniform float halfAngle;
  uniform float crest;
  uniform float whole;
  uniform float heat;
  uniform float fade;
  uniform float time;
  uniform float seed;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * quad;
    float r = length(p);
    float ang = atan(p.y, p.x);
    float a = abs(ang);
    // borde irregular, como una mancha quemada
    float wob = (fNoise(vec2(ang * 3.0 + seed, seed)) - 0.5) * outer * 0.18;
    float edge = smoothstep(inner - 6.0, inner + 2.0, r) * (1.0 - smoothstep(outer + wob - 10.0, outer + wob + 4.0, r));
    if (shape == 1) edge *= 1.0 - smoothstep(halfAngle - 0.05, halfAngle + 0.02, a);
    if (edge <= 0.0) discard;
    // solo lo que ya ha alcanzado el frente
    float reached = whole > 0.5 ? 1.0 : 1.0 - smoothstep(crest - 4.0, crest + 6.0, r);
    float hot = whole > 0.5 ? 1.0 : exp(-max(0.0, crest - r) / (0.4 * (outer - inner) + 30.0));
    hot *= heat;
    float n = fbm(p * 0.03 + vec2(seed));
    float cracks = 1.0 - smoothstep(0.0, 0.07, abs(n - 0.5));
    float glow = fbm(p * 0.07 + vec2(seed, -time * 0.7));
    float t = clamp(hot * (cracks * 0.95 + glow * 0.35), 0.0, 1.0);
    vec3 col = mix(vec3(0.07, 0.03, 0.02), fireRamp(t), smoothstep(0.05, 0.3, t));
    float alpha = edge * reached * clamp(0.5 + t * 0.7, 0.0, 1.0) * fade;
    gl_FragColor = vec4(col, alpha);
  }
`;
let ih = null;
function jb() {
  if (ih) return ih;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  radialGradient.addColorStop(0, "rgba(255,255,235,1)");
  radialGradient.addColorStop(0.3, "rgba(255,190,80,0.9)");
  radialGradient.addColorStop(0.65, "rgba(255,90,20,0.35)");
  radialGradient.addColorStop(1, "rgba(255,40,0,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 32, 32);
  ih = dr(new CanvasTexture(canvas));
  return ih;
}
let lh = null;
function Ib() {
  if (lh) return lh;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  radialGradient.addColorStop(0, "rgba(255,255,255,1)");
  radialGradient.addColorStop(0.3, "rgba(255,255,255,0.9)");
  radialGradient.addColorStop(0.65, "rgba(255,255,255,0.35)");
  radialGradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 32, 32);
  lh = dr(new CanvasTexture(canvas));
  return lh;
}
class o1 {
  constructor(e, a, o, s = false) {
    __publicField(this, "points");
    __publicField(this, "list", []);
    this.spawn = o;
    this.purple = s;
    for (let r = 0; r < e; r++)
      this.list.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, life: -1, phase: Math.random() * 6 });
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Te(new Float32Array(e * 3), 3));
    bufferGeometry.setAttribute("color", new Te(new Float32Array(e * 3), 3));
    this.points = new Points(
      bufferGeometry,
      new PointsMaterial({
        size: a,
        map: s ? Ib() : jb(),
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: qa,
        sizeAttenuation: true,
      }),
    );
    this.points.renderOrder = 6;
    this.points.frustumCulled = false;
  }
  update(e, a) {
    const o = e * 1e3;
    let s = a * e + Math.random();
    const attribute = this.points.geometry.getAttribute("position"),
      attribute2 = this.points.geometry.getAttribute("color");
    this.list.forEach((i, l) => {
      if (i.life < 0 || i.age >= i.life)
        if (s >= 1) {
          s -= 1;
          i.age = 0;
          this.spawn(i);
        } else {
          i.life = -1;
          attribute2.setXYZ(l, 0, 0, 0);
          return;
        }
      i.age += o;
      i.vy += 40 * e;
      i.vx *= 1 - 1.4 * e;
      i.vz *= 1 - 1.4 * e;
      i.x += (i.vx + Math.sin(i.phase + i.age * 0.006) * 18) * e;
      i.z += (i.vz + Math.cos(i.phase + i.age * 0.005) * 18) * e;
      i.y += i.vy * e;
      attribute.setXYZ(l, i.x, i.y, i.z);
      const d = Math.max(0, 1 - i.age / i.life),
        c = 0.75 + 0.25 * Math.sin(i.age * 0.04 + i.phase);
      if (this.purple) {
        attribute2.setXYZ(l, d * 0.8 * c, d * d * 0.55 * c, d * c);
      } else {
        attribute2.setXYZ(l, d * c, d * d * 0.75 * c, d * d * d * 0.3 * c);
      }
    });
    attribute.needsUpdate = true;
    attribute2.needsUpdate = true;
  }
  dispose() {
    this.points.geometry.dispose();
    this.points.material.dispose();
  }
}
function HE(t, e) {
  return new ShaderMaterial({
    vertexShader: t,
    fragmentShader: DN,
    uniforms: {
      time: { value: Math.random() * 10 },
      fade: { value: 0 },
      arc: { value: 0 },
      seed: { value: Math.random() * 50 },
      stretch: { value: 14 },
      ...e,
    },
    transparent: true,
    depthWrite: false,
    blending: qa,
    side: ua,
  });
}
function NE(t) {
  const e = 2 * t.outer + 40;
  return new ShaderMaterial({
    vertexShader: jN,
    fragmentShader: IN,
    uniforms: {
      shape: { value: t.shape === "cone" ? 1 : 0 },
      quad: { value: new Vector2(e, e) },
      outer: { value: t.outer },
      inner: { value: t.inner ?? 0 },
      halfAngle: { value: t.half ?? Math.PI },
      crest: { value: t.patch ? t.outer : 0 },
      whole: { value: t.patch ? 1 : 0 },
      heat: { value: 1 },
      fade: { value: 0 },
      time: { value: Math.random() * 10 },
      seed: { value: Math.random() * 50 },
    },
    transparent: true,
    depthWrite: false,
    side: ua,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });
}
function GE(t, e, a = 0) {
  const o = 2 * e + 40,
    planeGeometry = new PlaneGeometry(o, o);
  planeGeometry.rotateX(-Math.PI / 2);
  const mesh = new Mesh(planeGeometry, t);
  mesh.rotation.y = -a;
  mesh.renderOrder = 2;
  mesh.frustumCulled = false;
  return mesh;
}
const Lc = 7;
class HN {
  constructor(e) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "wall");
    __publicField(this, "wallMat");
    __publicField(this, "groundMat");
    __publicField(this, "embers");
    __publicField(this, "emberRate");
    __publicField(this, "age", 0);
    __publicField(this, "reach");
    this.o = e;
    this.reach = e.outer;
    const a = e.shape === "cone",
      o = a ? (e.angle ?? 0) - (e.half ?? 0) : 0,
      s = a ? 2 * (e.half ?? 0) : Math.PI * 2,
      n = Math.max(12, Math.ceil(s / (Math.PI / 56))),
      r = [],
      i = [],
      l = [],
      d = [];
    for (let p = 0; p <= n; p++)
      for (let f = 0; f < Lc; f++) {
        r.push(o + (s * p) / n);
        i.push(p / n);
        l.push(f / (Lc - 1));
        d.push(0, 0, 0);
      }
    const c = [];
    for (let p = 0; p < n; p++)
      for (let f = 0; f < Lc - 1; f++) {
        const v = p * Lc + f,
          g = (p + 1) * Lc + f;
        c.push(v, g, v + 1, v + 1, g, g + 1);
      }
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Te(d, 3));
    bufferGeometry.setAttribute("ang", new Te(r, 1));
    bufferGeometry.setAttribute("along", new Te(i, 1));
    bufferGeometry.setAttribute("hgt", new Te(l, 1));
    bufferGeometry.setIndex(c);
    this.wallMat = HE(FN, { crest: { value: 0 }, height: { value: 0 } });
    this.wallMat.uniforms.arc.value = a ? 1 : 0;
    this.wall = new Mesh(bufferGeometry, this.wallMat);
    this.wall.renderOrder = 5;
    this.wall.frustumCulled = false;
    this.groundMat = NE({ shape: e.shape, outer: e.outer, inner: e.inner, half: e.half, patch: false });
    const m = GE(this.groundMat, e.outer, e.angle ?? 0),
      h = Math.round(Math.max(60, (260 * s) / (Math.PI * 2)));
    this.emberRate = h * 1.3;
    this.embers = new o1(h, 60, (p) => {
      const f = o + Math.random() * s,
        v = this.wallMat.uniforms.crest.value + (Math.random() - 0.5) * 16;
      p.x = Math.cos(f) * v;
      p.z = Math.sin(f) * v;
      p.y = Math.random() * (this.wallMat.uniforms.height.value * 0.7);
      const g = 30 + Math.random() * 90;
      p.vx = Math.cos(f) * g;
      p.vz = Math.sin(f) * g;
      p.vy = 70 + Math.random() * 150;
      p.life = 500 + Math.random() * 700;
    });
    this.mesh.add(m, this.wall, this.embers.points);
  }
  update(e) {
    const a = this.o;
    this.age += e * 1e3;
    const linger = a.linger ?? 900,
      s = Math.min(1, this.age / a.duration),
      inner = a.inner ?? 0,
      r = 1 - Math.pow(1 - s, 2),
      i = inner + 10 + (a.outer - inner - 10) * r,
      uniforms = this.wallMat.uniforms;
    uniforms.crest.value = i;
    uniforms.height.value =
      (a.height ?? 90) * Math.min(1, s / 0.15) * (1 - 0.5 * Math.max(0, (s - 0.7) / 0.3));
    uniforms.fade.value = s < 1 ? Math.min(1, s / 0.1) * (1 - Math.max(0, (s - 0.8) / 0.2)) : 0;
    uniforms.time.value += e;
    const uniforms2 = this.groundMat.uniforms;
    uniforms2.crest.value = i;
    uniforms2.time.value += e;
    const c = Math.max(0, this.age - a.duration);
    uniforms2.fade.value = Math.min(1, this.age / 120) * (1 - Math.min(1, c / linger));
    uniforms2.heat.value = 1 - 0.7 * Math.min(1, c / linger);
    this.embers.update(e, s < 0.9 ? this.emberRate : 0);
    return this.age >= a.duration + linger;
  }
  dispose() {
    for (const child of this.mesh.children) child.geometry.dispose();
    this.wallMat.dispose();
    this.groundMat.dispose();
    this.embers.dispose();
  }
}
const dh = 8;
const Kl = 6;
const wu = class wu {
  constructor(e) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "flameMat");
    __publicField(this, "groundMat");
    __publicField(this, "embers");
    __publicField(this, "age", 0);
    __publicField(this, "reach");
    __publicField(this, "warn");
    this.o = e;
    this.reach = e.r;
    this.warn = !!e.warn;
    const a = Math.max(3, Math.round((e.r * e.r) / 700)),
      o = [],
      s = [],
      n = [],
      r = [],
      i = [],
      l = [];
    for (let m = 0; m < a; m++) {
      const h = Math.random() * Math.PI * 2,
        p = Math.sqrt(Math.random()) * e.r * 0.8,
        f = Math.cos(h) * p,
        v = Math.sin(h) * p,
        g = Math.random() * 10,
        b = 8 + Math.random() * 8,
        x = (0.45 + Math.random() * 0.55) * Math.min(90, 28 + e.r * 0.6),
        y = m * (dh + 1) * Kl;
      for (let M = 0; M <= dh; M++)
        for (let w = 0; w < Kl; w++) {
          o.push(f, v, g);
          s.push(b, x);
          n.push((Math.PI * 2 * M) / dh);
          r.push(w / (Kl - 1));
          i.push(0, 0, 0);
        }
      for (let M = 0; M < dh; M++)
        for (let w = 0; w < Kl - 1; w++) {
          const C = y + M * Kl + w,
            E = y + (M + 1) * Kl + w;
          l.push(C, E, C + 1, C + 1, E, E + 1);
        }
    }
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Te(i, 3));
    bufferGeometry.setAttribute("tongue", new Te(o, 3));
    bufferGeometry.setAttribute("size", new Te(s, 2));
    bufferGeometry.setAttribute("ang", new Te(n, 1));
    bufferGeometry.setAttribute("hgt", new Te(r, 1));
    bufferGeometry.setIndex(l);
    this.flameMat = HE(BN, { grow: { value: 0 } });
    this.flameMat.uniforms.stretch.value = 1.2;
    const mesh = new Mesh(bufferGeometry, this.flameMat);
    mesh.renderOrder = 5;
    mesh.frustumCulled = false;
    this.groundMat = NE({ shape: "ring", outer: e.r, patch: true });
    const u = GE(this.groundMat, e.r);
    this.embers = new o1(Math.round(20 + e.r * 0.6), 55, (m) => {
      const h = Math.random() * Math.PI * 2,
        p = Math.sqrt(Math.random()) * e.r;
      m.x = Math.cos(h) * p;
      m.z = Math.sin(h) * p;
      m.y = 4 + Math.random() * 20;
      m.vx = (Math.random() - 0.5) * 30;
      m.vz = (Math.random() - 0.5) * 30;
      m.vy = 50 + Math.random() * 110;
      m.life = 600 + Math.random() * 900;
    });
    this.mesh.add(u, mesh, this.embers.points);
  }
  update(e) {
    this.age += e * 1e3;
    const { IN: IN2, OUT } = wu,
      s = IN2 + this.o.duration,
      n = this.age < IN2 ? this.age / IN2 : this.age < s ? 1 : Math.max(0, 1 - (this.age - s) / OUT),
      uniforms = this.flameMat.uniforms;
    uniforms.fade.value = n;
    uniforms.grow.value = this.age < IN2 ? n : this.age < s ? 1 : 0.4 + 0.6 * n;
    uniforms.time.value += e;
    const uniforms2 = this.groundMat.uniforms;
    uniforms2.fade.value =
      Math.min(1, this.age / IN2) * (this.age < s ? 1 : Math.max(0, 1 - (this.age - s) / (OUT * 1.6)));
    uniforms2.heat.value = this.age < s ? 1 : n;
    uniforms2.time.value += e;
    this.embers.update(e, this.age < s ? 10 + this.o.r * 0.35 : 0);
    return this.age >= s + OUT * 1.6;
  }
  dispose() {
    for (const child of this.mesh.children) child.geometry.dispose();
    this.flameMat.dispose();
    this.groundMat.dispose();
    this.embers.dispose();
  }
};
__publicField(wu, "IN", 220);
__publicField(wu, "OUT", 500);
let Hb = wu;
class NN {
  constructor(e) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "head");
    __publicField(this, "core");
    __publicField(this, "trail");
    __publicField(this, "age", 0);
    __publicField(this, "sx");
    __publicField(this, "sy");
    __publicField(this, "sz");
    this.o = e;
    this.sx = e.dx ?? -160;
    this.sz = e.dz ?? -60;
    this.sy = e.height ?? 520;
    const size = e.size ?? 800,
      o = () => {
        const bufferGeometry = new BufferGeometry();
        bufferGeometry.setAttribute("position", new Te([0, 0, 0], 3));
        return bufferGeometry;
      };
    this.head = new Points(
      o(),
      new PointsMaterial({
        size,
        map: e.purple ? Ib() : jb(),
        color: e.purple ? 9059839 : 16742944,
        transparent: true,
        depthWrite: false,
        blending: qa,
        sizeAttenuation: true,
      }),
    );
    this.core = new Points(
      o(),
      new PointsMaterial({
        size: size * 0.45,
        map: e.purple ? Ib() : jb(),
        color: e.purple ? 12620031 : 16773824,
        transparent: true,
        depthWrite: false,
        blending: qa,
        sizeAttenuation: true,
      }),
    );
    for (const s of [this.head, this.core]) {
      s.renderOrder = 7;
      s.frustumCulled = false;
    }
    this.trail = new o1(
      80,
      size * 0.09,
      (s) => {
        s.x = this.head.position.x + (Math.random() - 0.5) * 20;
        s.y = this.head.position.y + (Math.random() - 0.5) * 20;
        s.z = this.head.position.z + (Math.random() - 0.5) * 20;
        s.vx = (Math.random() - 0.5) * 40;
        s.vz = (Math.random() - 0.5) * 40;
        s.vy = 20 + Math.random() * 40;
        s.life = 260 + Math.random() * 300;
      },
      !!e.purple,
    );
    this.mesh.add(this.trail.points, this.head, this.core);
    this.place(0);
  }
  place(e) {
    const a = e * e;
    for (const o of [this.head, this.core])
      o.position.set(this.sx * (1 - a), this.sy * (1 - a) + 10, this.sz * (1 - a));
  }
  update(e) {
    this.age += e * 1e3;
    const a = Math.min(1, this.age / this.o.duration);
    this.place(a);
    const o = 0.85 + 0.15 * Math.sin(this.age * 0.05);
    this.head.material.opacity = o;
    this.trail.update(e, a < 1 ? 220 : 0);
    return a >= 1;
  }
  dispose() {
    for (const e of [this.head, this.core]) {
      e.geometry.dispose();
      e.material.dispose();
    }
    this.trail.dispose();
  }
}
dt.enabled = false;
const GN = 28;
const ON = Material.prototype.dispose;
const VN = 400;

export { GLSL_NOISE, GN as GN_2, HN, Hb, NN, ON, VN };
