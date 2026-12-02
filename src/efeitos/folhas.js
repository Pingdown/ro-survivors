import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import {
  BufferAttribute,
  BufferGeometry,
  Group,
  Hy,
  Iy,
  Mesh,
  Points,
  ShaderMaterial,
  Te,
  Vp,
  ua,
} from "../../vendor/three/three.core.js";

const jl = 5;
const _p = 56;
const Qy = 90;
const PH = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const qH = `
  uniform float time;
  uniform float alpha;
  uniform float radius;
  varying vec2 vUv;
  float hash(float n) { return fract(sin(n) * 43758.5453); }
  void main() {
    float r = vUv.y;
    float a = vUv.x * 6.2831853;
    float px = r * radius;
    // aros: el de fuera (doble), uno de runas y uno interior
    float ring = 1.0 - smoothstep(0.0, 2.2, abs(px - radius * 0.97));
    ring += 1.0 - smoothstep(0.0, 1.4, abs(px - radius * 0.9));
    ring += 1.0 - smoothstep(0.0, 1.4, abs(px - radius * 0.55));
    // runas: trazos cortos a lo largo de la franja entre 0,62 y 0,85 que giran despacio
    float ra = a + time * 0.35;
    float slot = floor(ra / 6.2831853 * 28.0);
    float local = fract(ra / 6.2831853 * 28.0);
    float h = hash(slot * 7.13);
    float band = step(0.64, r) * step(r, 0.84);
    float rv = (r - 0.64) / 0.2;
    float glyph = band * step(0.25, local) * step(local, 0.75) * step(abs(rv - 0.5), 0.35 + 0.15 * h)
      * (step(h, 0.5) * step(abs(local - 0.5), 0.07) + step(0.3, h) * step(abs(rv - (0.3 + 0.4 * h)), 0.08));
    // ondas de vida que salen del centro cada 2 s
    float wave = fract(time * 0.5);
    float pulse = (1.0 - smoothstep(0.0, 0.05, abs(r - wave))) * (1.0 - wave);
    // luz suave de dentro
    float inner = (1.0 - r) * 0.18;
    float k = min(1.0, ring * 0.9 + glyph + pulse * 0.8 + inner);
    vec3 green = vec3(0.45, 1.0, 0.55);
    vec3 gold = vec3(1.0, 0.92, 0.55);
    vec3 col = mix(green, gold, glyph * 0.8 + pulse * 0.5);
    float fadeEdge = 1.0 - smoothstep(0.98, 1.0, r);
    float A = k * fadeEdge;
    gl_FragColor = vec4(col * A * alpha, A * alpha);
  }`;
const _H = `
  attribute float size;
  attribute float bright;
  attribute float spin;
  uniform float viewH;
  varying float vBright;
  varying float vSpin;
  void main() {
    vBright = bright;
    vSpin = spin;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * projectionMatrix[1][1] * viewH * 0.5 / max(1.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;
const IH = `
  uniform float alpha;
  varying float vBright;
  varying float vSpin;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float c = cos(vSpin);
    float s = sin(vSpin);
    p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
    float d = length(vec2(p.x * 2.4, p.y));
    float leaf = 1.0 - smoothstep(0.32, 0.46, d);
    float core = 1.0 - smoothstep(0.0, 0.25, d);
    float a = leaf * vBright * alpha;
    vec3 col = mix(vec3(0.4, 0.95, 0.45), vec3(1.0, 1.0, 0.75), core);
    gl_FragColor = vec4(col * a, a);
  }`;
const yS = { transparent: true, depthWrite: false, blending: Iy, blendSrc: Hy, blendDst: Vp };
class RH {
  constructor(e, t, s, n) {
    __publicField(this, "group", new Group());
    __publicField(this, "mat");
    __publicField(this, "leafGeo");
    __publicField(this, "leafMat");
    __publicField(this, "leaves", []);
    __publicField(this, "acc", 0);
    __publicField(this, "g");
    __publicField(this, "x");
    __publicField(this, "y");
    __publicField(this, "r");
    this.g = e;
    this.x = t;
    this.y = s;
    this.r = n;
    const o = [],
      i = [],
      r = [];
    for (let h = 0; h <= _p; h++) {
      const m = (h / _p) * Math.PI * 2;
      for (let f = 0; f <= jl; f++) {
        const g = (f / jl) * n,
          y = t + Math.cos(m) * g,
          p = s + Math.sin(m) * g;
        if ((o.push(y, e.world3d.heightAt(y, p) + 1.5, p), i.push(h / _p, f / jl), h < _p && f < jl)) {
          const b = h * (jl + 1) + f,
            v = b + jl + 1;
          r.push(b, b + 1, v, b + 1, v + 1, v);
        }
      }
    }
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Te(o, 3));
    bufferGeometry.setAttribute("uv", new Te(i, 2));
    bufferGeometry.setIndex(r);
    this.mat = new ShaderMaterial({
      vertexShader: PH,
      fragmentShader: qH,
      uniforms: { time: { value: 0 }, alpha: { value: 0 }, radius: { value: n } },
      ...yS,
      side: ua,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const mesh = new Mesh(bufferGeometry, this.mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = 1;
    this.leafGeo = new BufferGeometry();
    this.leafGeo.setAttribute("position", new BufferAttribute(new Float32Array(Qy * 3), 3));
    for (const h of ["size", "bright", "spin"])
      this.leafGeo.setAttribute(h, new BufferAttribute(new Float32Array(Qy), 1));
    this.leafMat = new ShaderMaterial({
      vertexShader: _H,
      fragmentShader: IH,
      uniforms: { viewH: { value: window.innerHeight }, alpha: { value: 0 } },
      ...yS,
    });
    const points = new Points(this.leafGeo, this.leafMat);
    points.frustumCulled = false;
    points.renderOrder = 7;
    this.group.add(mesh, points);
    e.world3d.scene.add(this.group);
  }
  contains(e, t) {
    return Math.hypot(e - this.x, t - this.y) <= this.r;
  }
  update(e, t) {
    if (
      ((this.mat.uniforms.time.value += e),
      (this.mat.uniforms.alpha.value = t),
      (this.leafMat.uniforms.alpha.value = t),
      (this.leafMat.uniforms.viewH.value = window.innerHeight),
      t > 0.2)
    ) {
      for (this.acc += e * 26; this.acc >= 1 && this.leaves.length < Qy; ) {
        this.acc -= 1;
        this.leaves.push({
          a: Math.random() * Math.PI * 2,
          r: Math.sqrt(Math.random()) * this.r * 0.95,
          h: 3,
          vh: 22 + Math.random() * 30,
          swirl: 0.6 + Math.random() * 0.8,
          spin: Math.random() * 6.28,
          vs: (Math.random() - 0.5) * 6,
          life: 0,
          max: 1.4 + Math.random() * 1.2,
          size: 9 + Math.random() * 7,
        });
      }
      if (this.acc > 1) {
        this.acc = 1;
      }
    }
    const position = this.leafGeo.attributes.position,
      size = this.leafGeo.attributes.size,
      bright = this.leafGeo.attributes.bright,
      spin = this.leafGeo.attributes.spin;
    for (let r = this.leaves.length - 1; r >= 0; r--) {
      const l = this.leaves[r];
      if (((l.life += e), l.life >= l.max)) {
        this.leaves.splice(r, 1);
        continue;
      }
      l.h += l.vh * e;
      l.a += l.swirl * e;
      l.spin += l.vs * e;
    }
    this.leaves.forEach((leave, l) => {
      const c = leave.life / leave.max,
        u = this.x + Math.cos(leave.a) * leave.r,
        h = this.y + Math.sin(leave.a) * leave.r;
      position.setXYZ(l, u, this.g.world3d.heightAt(u, h) + leave.h, h);
      size.setX(l, leave.size);
      bright.setX(l, Math.min(1, c * 5) * (1 - c));
      spin.setX(l, leave.spin);
    });
    for (const r of [position, size, bright, spin]) r.needsUpdate = true;
    this.leafGeo.setDrawRange(0, this.leaves.length);
  }
  dispose() {
    this.g.world3d.scene.remove(this.group);
    this.group.traverse((e) => {
      if (e instanceof Mesh || e instanceof Points) {
        e.geometry.dispose();
      }
    });
    this.mat.dispose();
    this.leafMat.dispose();
  }
}

export { RH };
