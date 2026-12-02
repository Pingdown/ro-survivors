import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { BufferGeometry, Color, Mesh, ShaderMaterial, Te, qa, ua } from "../../vendor/three/three.core.js";
import { GLSL_NOISE } from "./chamas.js";
import { Lr, rr } from "../motor/sprite-animado.js";
import { em, uP } from "./particulas.js";

const F6 = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const B6 = `
  uniform float prog;   // 0..1: por dónde va el borde de delante
  uniform float alpha;
  uniform float time;
  uniform vec3 colA;    // interior
  uniform vec3 colB;    // medio
  uniform vec3 colC;    // filo
  varying vec2 vUv;
  ${GLSL_NOISE}
  void main() {
    float u = vUv.x; // a lo largo del barrido
    float v = vUv.y; // 0 dentro, 1 en el filo
    float head = prog * 1.08;
    float d = head - u;
    // solo detrás del borde; la estela se apaga hacia atrás
    float trail = smoothstep(-0.015, 0.02, d) * (1.0 - smoothstep(0.0, 0.7, d));
    // forma de media luna: más ancha en el centro del barrido, afilada en las puntas
    float width = 0.35 + 0.65 * sin(clamp(u, 0.0, 1.0) * 3.14159);
    float inner = 1.0 - width;
    float band = smoothstep(inner - 0.02, inner + 0.25, v) * (1.0 - smoothstep(0.9, 1.0, v));
    float edge = exp(-pow((v - 0.9) * 14.0, 2.0));
    float front = exp(-d * d * 900.0);
    float n = fbm(vec2(u * 10.0 - time * 7.0, v * 4.0));
    vec3 c = v < 0.5 ? mix(colA, colB, v * 2.0) : mix(colB, colC, (v - 0.5) * 2.0);
    c = mix(c, vec3(1.0), clamp(edge * 0.55 + front * 0.8, 0.0, 1.0));
    float a = trail * band * (0.45 + 0.55 * n) + trail * edge * 0.9 + front * band * 0.8;
    gl_FragColor = vec4(c, a * alpha);
  }`;
const XS = {
  fire: [
    [0.9, 0.15, 0.02],
    [1, 0.5, 0.1],
    [1, 0.9, 0.5],
  ],
  water: [
    [0.15, 0.4, 1],
    [0.45, 0.78, 1],
    [0.9, 0.98, 1],
  ],
  wind: [
    [0.3, 0.3, 1],
    [0.5, 0.65, 1],
    [0.92, 0.95, 1],
  ],
  "fire+water": [
    [0.95, 0.3, 0.05],
    [1, 0.75, 0.55],
    [0.6, 0.88, 1],
  ],
  "fire+wind": [
    [0.45, 0.05, 0.85],
    [0.9, 0.35, 0.95],
    [1, 0.75, 1],
  ],
  "water+wind": [
    [0.1, 0.45, 1],
    [0.3, 0.85, 1],
    [0.92, 1, 1],
  ],
  "fire+water+wind": [
    [1, 0.4, 0.08],
    [0.55, 0.45, 1],
    [0.6, 0.92, 1],
  ],
};
function j6(t, e, a, o, s, n, r) {
  const d = [],
    c = [],
    u = [];
  for (let h = 0; h <= 36; h++) {
    const p = h / 36,
      f = a - o + 2 * o * p,
      v = r - 14 + 34 * p;
    for (let g = 0; g <= 6; g++) {
      const b = g / 6,
        x = s + (n - s) * b;
      d.push(t + Math.cos(f) * x, v + b * 6, e + Math.sin(f) * x);
      c.push(p, b);
    }
  }
  for (let h = 0; h < 36; h++)
    for (let p = 0; p < 6; p++) {
      const f = h * 7 + p;
      u.push(f, f + 6 + 1, f + 1, f + 1, f + 6 + 1, f + 6 + 2);
    }
  const bufferGeometry = new BufferGeometry();
  bufferGeometry.setAttribute("position", new Te(d, 3));
  bufferGeometry.setAttribute("uv", new Te(c, 2));
  bufferGeometry.setIndex(u);
  return bufferGeometry;
}
class I6 {
  constructor(e, a, o, s, n, r, i) {
    __publicField(this, "view", new Container());
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "ps");
    __publicField(this, "t", 0);
    __publicField(this, "lastK", 0);
    __publicField(this, "h");
    __publicField(this, "plasma");
    this.g = e;
    this.els = a;
    this.x = o;
    this.y = s;
    this.ang = n;
    this.r = r;
    this.half = i;
    this.h = e.world3d.heightAt(o, s) + 30;
    const l = rr.v,
      [d, c, u] = XS[uP(a)] ?? XS.fire,
      m = Lr(d, l),
      h = Lr(c, l),
      p = Lr(u, l - 1);
    this.mat = new ShaderMaterial({
      vertexShader: F6,
      fragmentShader: B6,
      uniforms: {
        prog: { value: 0 },
        alpha: { value: 1 },
        time: { value: Math.random() * 10 },
        colA: { value: new Color(...m) },
        colB: { value: new Color(...h) },
        colC: { value: new Color(...p) },
      },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    this.mesh = new Mesh(j6(o, s, n, i, r * 0.2, r, this.h), this.mat);
    this.mesh.renderOrder = 8;
    this.mesh.frustumCulled = false;
    e.world3d.scene.add(this.mesh);
    this.ps = em(e);
    this.plasma = a.includes("fire") && a.includes("wind") && !a.includes("water");
  }
  at(e, a) {
    const o = this.ang - this.half + 2 * this.half * e,
      s = this.r * (0.2 + 0.8 * a);
    return {
      x: this.x + Math.cos(o) * s,
      y: this.h - 14 + 34 * e + a * 6,
      z: this.y + Math.sin(o) * s,
      a: o,
    };
  }
  details(e, a) {
    const o = this.ps;
    for (let s = e; s < a; s += 0.035) {
      const n = Math.min(1, s);
      if (this.els.includes("fire")) {
        const r = this.at(n, 0.75 + Math.random() * 0.25),
          [i, l] = this.plasma
            ? [
                [1, 0.7, 1],
                [0.5, 0.1, 0.8],
              ]
            : [
                [1, 0.85, 0.45],
                [0.85, 0.15, 0.02],
              ];
        o.emit({
          x: r.x,
          y: r.y,
          z: r.z,
          vx: Math.cos(r.a) * 30,
          vy: 70 + Math.random() * 60,
          vz: Math.sin(r.a) * 30,
          life: 260 + Math.random() * 160,
          s0: 18,
          s1: 5,
          c0: i,
          c1: l,
          a0: 0.75,
          drag: 2,
        });
      }
      if (this.els.includes("water")) {
        const r = this.at(n, 0.6 + Math.random() * 0.4);
        o.emit({
          x: r.x,
          y: r.y,
          z: r.z,
          vx: Math.cos(r.a) * 60,
          vy: 40 + Math.random() * 60,
          vz: Math.sin(r.a) * 60,
          life: 450,
          s0: 6,
          s1: 3,
          c0: [0.95, 1, 1],
          c1: [0.4, 0.75, 1],
          a0: 1,
          grav: -600,
          twinkle: 0.03,
        });
      }
    }
    if (this.els.includes("wind") && a > 0.15)
      for (let s = 0; s < 2; s++) {
        const n = 0.45 + 0.4 * Math.random();
        let r = this.at(Math.max(0, a - 0.3), n);
        for (let i = 1; i <= 7; i++) {
          const l = Math.max(0, a - 0.3) + (0.3 * i) / 7,
            d = this.at(Math.min(1, l), Math.min(1, Math.max(0.2, n + (Math.random() - 0.5) * 0.35)));
          for (let c = 0; c < 4; c++) {
            const u = c / 4;
            o.emit({
              x: r.x + (d.x - r.x) * u,
              y: r.y + (d.y - r.y) * u,
              z: r.z + (d.z - r.z) * u,
              life: 70,
              s0: 5,
              s1: 3,
              c0: [1, 1, 1],
              c1: this.plasma ? [1, 0.6, 1] : [0.6, 0.75, 1],
              a0: 1,
            });
          }
          r = d;
        }
      }
  }
  update(e) {
    this.t += e;
    const s = Math.min(1, this.t / 130);
    this.mat.uniforms.prog.value = s;
    this.mat.uniforms.time.value += e / 1e3;
    this.mat.uniforms.alpha.value = this.t < 130 ? 1 : Math.max(0, 1 - (this.t - 130) / 140);
    if (s > this.lastK) {
      this.details(this.lastK, s);
    }
    this.lastK = s;
    return this.t < 270
      ? false
      : (this.g.world3d.scene.remove(this.mesh), this.mesh.geometry.dispose(), this.mat.dispose(), true);
  }
}
function H6(t, e, a, o, s, n, r) {
  return new I6(t, e, a, o, s, n, r);
}
function N6(t, e, a, o) {
  const s = em(t),
    n = t.world3d.heightAt(a, o) + 28,
    i = e.includes("fire") && e.includes("wind") && !e.includes("water") ? [O6] : e.map((l) => G6[l]);
  s.emit({ x: a, y: n, z: o, life: 110, s0: 26, s1: 34, c0: [1, 1, 1], c1: i[0], a0: 0.55 });
  for (let l = 0; l < 5; l++) {
    const d = Math.random() * Math.PI * 2,
      c = i[l % i.length];
    s.emit({
      x: a,
      y: n,
      z: o,
      vx: Math.cos(d) * 90,
      vy: 30 + Math.random() * 60,
      vz: Math.sin(d) * 90,
      life: 220,
      s0: 5,
      s1: 1,
      c0: [1, 1, 1],
      c1: c,
      a0: 0.9,
      drag: 4,
    });
  }
}
const G6 = { fire: [1, 0.45, 0.1], water: [0.45, 0.78, 1], wind: [0.55, 0.65, 1] };
const O6 = [0.8, 0.35, 1];
const JS = new WeakMap();
function V6(t) {
  const e = JS.get(t.world3d);
  return e && t.time - e.t < 0.15 ? ++e.n : (JS.set(t.world3d, { t: t.time, n: 0 }), 0);
}

export { H6, N6, V6 as V6_2 };
