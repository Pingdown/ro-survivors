import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import {
  BufferAttribute,
  BufferGeometry,
  Hy,
  Iy,
  Mesh,
  Points,
  ShaderMaterial,
  Vp,
  ua,
} from "../../vendor/three/three.core.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { bi_2 as bi } from "../motor/sprite-animado.js";

const yH = 14;
const cu = 64;
const jd = 70;
const bH = 1;
const vH = isTouchDevice ? 2 : 4;
const Xy = 30;
const wH = 46;
const fS = 22;
const gS = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const kH = `
  uniform float len;
  uniform float halfW;
  uniform float time;
  uniform float alpha;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    // recta: sin borde marcado ni puntas redondeadas; se difumina un poco a los lados y en seco en los extremos
    float along = vUv.x * len;
    float across = (vUv.y - 0.5) * 2.0 * halfW;
    float inside = smoothstep(halfW, halfW - 10.0, abs(across)) * smoothstep(0.0, 3.0, along) * smoothstep(0.0, 3.0, len - along);
    // ondas de luz que corren a lo largo y un latido suave
    float wave = 0.5 + 0.5 * sin(along / 16.0 - time * 5.0 + across / 22.0);
    float pulse = 0.85 + 0.15 * sin(time * 6.0);
    // destellos que aparecen y se apagan
    vec2 q = vec2(along, across) / 9.0;
    float tw = step(0.93, hash(floor(q) + floor(time * 4.0))) * (1.0 - smoothstep(0.12, 0.42, length(fract(q) - 0.5)));
    vec3 gold = vec3(1.0, 0.8, 0.38);
    vec3 white = vec3(1.0, 0.98, 0.9);
    vec3 col = mix(gold, white, wave * 0.6 + tw * 0.8);
    float a = inside * (0.38 + 0.3 * wave) * pulse + tw * inside * 0.5;
    gl_FragColor = vec4(col * a * alpha, a * alpha);
  }`;
const xH = `
  uniform float len;
  uniform float time;
  uniform float alpha;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    float along = vUv.x * len;
    float y = vUv.y;
    // altura de cada lengua: ruido a lo largo que cambia con el tiempo
    float tongue = 0.35 + 0.65 * noise(vec2(along * 0.06, time * 1.3));
    // turbulencia que sube
    float turb = noise(vec2(along * 0.18, y * 3.0 - time * 4.0));
    float body = smoothstep(tongue, tongue - 0.45, y + (turb - 0.5) * 0.35);
    // se apaga en los extremos del rastro
    float ends = smoothstep(0.0, 18.0, along) * smoothstep(0.0, 18.0, len - along);
    float a = min(1.0, body * 1.5) * ends * alpha;
    vec3 col = mix(vec3(1.0, 0.95, 0.7), vec3(1.0, 0.45, 0.1), smoothstep(0.0, 0.8, y));
    gl_FragColor = vec4(col * a, a);
  }`;
const SH = `
  attribute float size;
  attribute float bright;
  uniform float viewH;
  varying float vBright;
  void main() {
    vBright = bright;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * projectionMatrix[1][1] * viewH * 0.5 / max(1.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;
const MH = `
  uniform float alpha;
  varying float vBright;
  void main() {
    // núcleo blanco nítido y halo dorado alrededor
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float core = 1.0 - smoothstep(0.0, 0.32, r);
    float halo = 1.0 - smoothstep(0.15, 1.0, r);
    float a = min(1.0, core + halo * 0.65) * vBright * alpha;
    vec3 col = mix(vec3(1.0, 0.74, 0.28), vec3(1.0, 1.0, 0.95), core);
    gl_FragColor = vec4(col * a, a);
  }`;
const Yy = { transparent: true, depthWrite: false, blending: Iy, blendSrc: Hy, blendDst: Vp };
const bv = new WeakMap();
function $H(a, e) {
  let t = bv.get(a.world3d);
  if (!t || a.time - t.t >= 0.6) {
    t = { t: a.time, leaders: [] };
    bv.set(a.world3d, t);
  }
  for (const leader of t.leaders)
    if (Math.abs(Math.atan2(Math.sin(e - leader.ang), Math.cos(e - leader.ang))) < bH) return leader;
  return t.leaders.length < vH ? "lead" : null;
}
class EH {
  constructor(e, t, s, n, o = 0) {
    __publicField(this, "v", null);
    __publicField(this, "sparks", []);
    __publicField(this, "spawnAcc", 0);
    __publicField(this, "maxSparks", jd);
    __publicField(this, "g");
    __publicField(this, "x0");
    __publicField(this, "y0");
    __publicField(this, "x1");
    __publicField(this, "y1");
    __publicField(this, "halfW");
    __publicField(this, "ang");
    __publicField(this, "leader", null);
    __publicField(this, "members", [this]);
    __publicField(this, "dirty", false);
    this.g = e;
    this.x0 = this.x1 = t;
    this.y0 = this.y1 = s;
    this.halfW = n;
    this.ang = o;
    const i = $H(e, o);
    if (i !== "lead") {
      if (i) {
        this.leader = i;
        i.members.push(this);
      }
      return;
    }
    bv.get(e.world3d).leaders.push(this);
    const r = cu + 1,
      bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new BufferAttribute(new Float32Array(r * 2 * 3), 3));
    bufferGeometry.setAttribute("uv", new BufferAttribute(new Float32Array(r * 2 * 2), 2));
    bufferGeometry.setIndex(Jy(0));
    const shaderMaterial = new ShaderMaterial({
        vertexShader: gS,
        fragmentShader: kH,
        uniforms: {
          len: { value: 1 },
          halfW: { value: Xy },
          time: { value: Math.random() * 5 },
          alpha: { value: 0 },
        },
        ...Yy,
        side: ua,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3,
      }),
      mesh = new Mesh(bufferGeometry, shaderMaterial);
    mesh.frustumCulled = false;
    mesh.renderOrder = 1;
    const bufferGeometry2 = new BufferGeometry();
    bufferGeometry2.setAttribute("position", new BufferAttribute(new Float32Array(r * 4 * 3), 3));
    bufferGeometry2.setAttribute("uv", new BufferAttribute(new Float32Array(r * 4 * 2), 2));
    const shaderMaterial2 = new ShaderMaterial({
        vertexShader: gS,
        fragmentShader: xH,
        uniforms: { len: { value: 1 }, time: { value: Math.random() * 5 }, alpha: { value: 0 } },
        ...Yy,
        side: ua,
      }),
      mesh2 = new Mesh(bufferGeometry2, shaderMaterial2);
    mesh2.frustumCulled = false;
    mesh2.renderOrder = 6;
    const bufferGeometry3 = new BufferGeometry();
    bufferGeometry3.setAttribute("position", new BufferAttribute(new Float32Array(jd * 3), 3));
    bufferGeometry3.setAttribute("size", new BufferAttribute(new Float32Array(jd), 1));
    bufferGeometry3.setAttribute("bright", new BufferAttribute(new Float32Array(jd), 1));
    const shaderMaterial3 = new ShaderMaterial({
        vertexShader: SH,
        fragmentShader: MH,
        uniforms: { viewH: { value: window.innerHeight }, alpha: { value: 0 } },
        ...Yy,
      }),
      points = new Points(bufferGeometry3, shaderMaterial3);
    points.frustumCulled = false;
    points.renderOrder = 7;
    const b = bi();
    this.maxSparks = Math.round(jd * b);
    mesh2.visible = b >= 0.5;
    e.world3d.scene.add(mesh, mesh2, points);
    this.v = {
      mesh,
      geo: bufferGeometry,
      mat: shaderMaterial,
      flame: mesh2,
      flameGeo: bufferGeometry2,
      flameMat: shaderMaterial2,
      points,
      sparkGeo: bufferGeometry3,
      sparkMat: shaderMaterial3,
    };
    this.build();
  }
  get length() {
    return Math.hypot(this.x1 - this.x0, this.y1 - this.y0);
  }
  extend(e, t) {
    this.x1 = e;
    this.y1 = t;
    (this.leader ?? this).dirty = true;
  }
  shape() {
    const members = this.members;
    let t = 0,
      s = 0,
      n = 0,
      o = 0;
    for (const h of members) {
      t += h.x0;
      s += h.y0;
      n += h.x1;
      o += h.y1;
    }
    t /= members.length;
    s /= members.length;
    n /= members.length;
    o /= members.length;
    const dist = Math.hypot(n - t, o - s) || 1,
      r = -(o - s) / dist,
      l = (n - t) / dist;
    let c = 0,
      u = 0;
    for (const h of members) {
      c = Math.max(c, Math.abs((h.x0 - t) * r + (h.y0 - s) * l));
      u = Math.max(u, Math.abs((h.x1 - n) * r + (h.y1 - o) * l));
    }
    return { sx: t, sy: s, ex: n, ey: o, h0: Xy + c, h1: Xy + u };
  }
  distance(e, t) {
    const s = this.x1 - this.x0,
      n = this.y1 - this.y0,
      o = s * s + n * n || 1,
      i = Math.max(0, Math.min(1, ((e - this.x0) * s + (t - this.y0) * n) / o));
    return Math.hypot(e - (this.x0 + s * i), t - (this.y0 + n * i));
  }
  build() {
    const e = this.v;
    if (!e) return;
    const t = this.shape(),
      s = Math.max(1, Math.hypot(t.ex - t.sx, t.ey - t.sy)),
      n = 0,
      o = (t.ex - t.sx) / s,
      i = (t.ey - t.sy) / s,
      r = s + n * 2,
      l = Math.min(cu, Math.max(1, Math.ceil(r / yH))),
      position = e.geo.attributes.position,
      u = e.geo.attributes.uv,
      position2 = e.flameGeo.attributes.position,
      m = e.flameGeo.attributes.uv,
      f = cu + 1;
    for (let g = 0; g <= cu; g++) {
      const y = Math.min(g, l) / l,
        p = t.sx + o * y * s,
        b = t.sy + i * y * s,
        v = t.h0 + (t.h1 - t.h0) * y;
      for (let $ = 0; $ < 2; $++) {
        const C = $ ? 1 : -1,
          L = p - i * v * C * 0.92,
          T = b + o * v * C * 0.92,
          q = this.g.world3d.heightAt(L, T),
          j = $ * f * 2 + g * 2;
        position2.setXYZ(j, L, q, T);
        position2.setXYZ(j + 1, L - i * fS * C, q + wH, T + o * fS * C);
        m.setXY(j, y, 0);
        m.setXY(j + 1, y, 1);
      }
      const x = Math.min(g, l) / l,
        k = t.sx + o * (x * r - n),
        M = t.sy + i * (x * r - n),
        E = t.h0 + (t.h1 - t.h0) * x;
      for (let $ = 0; $ < 2; $++) {
        const C = $ ? 1 : -1,
          L = k - i * E * C,
          T = M + o * E * C;
        position.setXYZ(g * 2 + $, L, this.g.world3d.heightAt(L, T) + 1.5, T);
        u.setXY(g * 2 + $, x, $);
      }
    }
    position.needsUpdate = true;
    u.needsUpdate = true;
    position2.needsUpdate = true;
    m.needsUpdate = true;
    e.geo.setDrawRange(0, l * 6);
    e.mat.uniforms.len.value = r;
    if (e.flameGeo.userData.segs !== l) {
      e.flameGeo.setIndex([...Jy(0, l), ...Jy(f * 2, l)]);
      e.flameGeo.userData.segs = l;
    }
    e.flameMat.uniforms.len.value = s;
  }
  update(e, t) {
    const s = this.v;
    if (s) {
      if (this.dirty) {
        this.dirty = false;
        this.build();
      }
      s.mat.uniforms.time.value += e;
      s.mat.uniforms.alpha.value = t;
      s.flameMat.uniforms.time.value += e;
      s.flameMat.uniforms.alpha.value = t;
      s.sparkMat.uniforms.alpha.value = t;
      s.sparkMat.uniforms.viewH.value = window.innerHeight;
      this.updateSparks(s, e, t);
    }
  }
  updateSparks(e, t, s) {
    const n = this.shape(),
      dist = Math.hypot(n.ex - n.sx, n.ey - n.sy);
    if (s > 0.2) {
      this.spawnAcc += t * Math.min(50, dist / 12);
      const u = (n.ex - n.sx) / (dist || 1),
        h = (n.ey - n.sy) / (dist || 1);
      for (; this.spawnAcc >= 1 && this.sparks.length < this.maxSparks; ) {
        this.spawnAcc -= 1;
        const m = Math.random() * dist,
          f = (Math.random() * 2 - 1) * (n.h0 + ((n.h1 - n.h0) * m) / (dist || 1));
        this.sparks.push({
          x: n.sx + u * m - h * f,
          y: n.sy + h * m + u * f,
          h: 2,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6,
          vh: 24 + Math.random() * 34,
          life: 0,
          max: 0.6 + Math.random() * 0.6,
          size: 7 + Math.random() * 6,
        });
      }
      if (this.spawnAcc > 1) {
        this.spawnAcc = 1;
      }
    }
    const position = e.sparkGeo.attributes.position,
      size = e.sparkGeo.attributes.size,
      bright = e.sparkGeo.attributes.bright;
    let c = 0;
    for (let u = 0; u < this.sparks.length; u++) {
      const h = this.sparks[u];
      if (((h.life += t), h.life >= h.max)) continue;
      h.x += h.vx * t;
      h.y += h.vy * t;
      h.h += h.vh * t;
      this.sparks[c] = h;
      const m = h.life / h.max;
      position.setXYZ(c, h.x, this.g.world3d.heightAt(h.x, h.y) + h.h, h.y);
      size.setX(c, h.size * (1 - m * 0.5));
      bright.setX(c, Math.min(1, m * 6) * (1 - m));
      c++;
    }
    this.sparks.length = c;
    position.needsUpdate = true;
    size.needsUpdate = true;
    bright.needsUpdate = true;
    e.sparkGeo.setDrawRange(0, c);
  }
  dispose() {
    const e = this.v;
    if (e) {
      this.g.world3d.scene.remove(e.mesh, e.flame, e.points);
      e.geo.dispose();
      e.mat.dispose();
      e.flameGeo.dispose();
      e.flameMat.dispose();
      e.sparkGeo.dispose();
      e.sparkMat.dispose();
      this.v = null;
    }
  }
}
function Jy(a, e = cu) {
  const t = [];
  for (let s = 0; s < e; s++) {
    const n = a + s * 2;
    t.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
  }
  return t;
}

export { EH };
