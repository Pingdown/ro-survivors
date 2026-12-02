import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import {
  BufferAttribute,
  BufferGeometry,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  ua,
} from "../../vendor/three/three.core.js";
import { GLSL_NOISE } from "./chamas.js";

const KN = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const VN = `
  ${GLSL_NOISE}
  uniform float sketch;
  uniform float reveal;
  uniform float fade;
  uniform float seed;
  uniform float clear;
  uniform float tail;
  uniform float len;
  varying vec2 vUv;
  void main() {
    float u = vUv.x;
    float v = (vUv.y - 0.5) * 2.0;
    // el pincel: más grueso al empezar y afinándose al final, con algo de temblor
    float wv = mix(1.0, 0.6, smoothstep(0.75, 1.0, u)) * (0.85 + 0.15 * fNoise(vec2(u * 7.0 + seed, 1.0)));
    float edge = abs(v) / wv;
    // pelos del pincel seco: vetas a lo largo y huecos hacia los bordes
    float bristle = fNoise(vec2(u * len * 0.06 + seed, v * 9.0));
    float body = 1.0 - smoothstep(0.7, 1.0, edge + (bristle - 0.5) * 0.45);
    body *= 1.0 - smoothstep(0.55, 1.0, edge) * step(bristle, 0.42);
    float painted = 1.0 - smoothstep(reveal - 0.012, reveal, u);
    // con cola: solo se ve lo último pintado
    if (tail > 0.0) painted *= smoothstep(reveal - tail, reveal - tail + 0.04, u);
    // boceto: un relleno muy tenue con el contorno marcado
    float outline = exp(-abs(edge - 0.92) * 22.0);
    float sk = (0.12 + outline * 0.45) * step(edge, 1.05) * sketch;
    vec3 ink = mix(vec3(0.07, 0.03, 0.1), vec3(0.3, 0.11, 0.4), bristle * 0.7);
    // brillo verde de veneno en el centro de la pincelada
    ink = mix(ink, vec3(0.3, 0.6, 0.18), (1.0 - edge) * 0.25 * fNoise(vec2(u * 20.0 + seed, v * 3.0)));
    vec3 paper = vec3(0.96, 0.93, 0.84);
    vec3 col = mix(ink, paper, clear);
    vec3 skCol = mix(vec3(0.35, 0.2, 0.45), vec3(1.0), clear);
    float a = body * painted * fade * (clear > 0.5 ? 0.85 : 0.94);
    float alpha = max(a, sk * (1.0 - painted));
    gl_FragColor = vec4(mix(skCol, col, a / max(alpha, 0.001)), clamp(alpha, 0.0, 1.0));
  }
`;
function FT(a, e) {
  return new ShaderMaterial({
    vertexShader: KN,
    fragmentShader: a,
    uniforms: e,
    transparent: true,
    depthWrite: false,
    side: ua,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });
}
function WN(a, e) {
  const t = a.length / 2,
    arr = new Float32Array(t * 2 * 3),
    arr2 = new Float32Array(t * 2 * 2),
    o = [0];
  for (let u = 1; u < t; u++)
    o.push(o[u - 1] + Math.hypot(a[u * 2] - a[u * 2 - 2], a[u * 2 + 1] - a[u * 2 - 1]));
  const i = o[t - 1] || 1,
    r = e * 0.65;
  for (let u = 0; u < t; u++) {
    const h = Math.max(0, u - 1),
      m = Math.min(t - 1, u + 1);
    let f = a[m * 2] - a[h * 2],
      g = a[m * 2 + 1] - a[h * 2 + 1];
    const dist = Math.hypot(f, g) || 1;
    f /= dist;
    g /= dist;
    const [p, b] = [a[u * 2], a[u * 2 + 1]];
    arr.set([p - g * r, 0, b + f * r, p + g * r, 0, b - f * r], u * 6);
    arr2.set([o[u] / i, 0, o[u] / i, 1], u * 4);
  }
  const l = [];
  for (let u = 0; u < t - 1; u++) {
    const h = u * 2;
    l.push(h, h + 1, h + 2, h + 1, h + 3, h + 2);
  }
  const bufferGeometry = new BufferGeometry();
  bufferGeometry.setAttribute("position", new BufferAttribute(arr, 3));
  bufferGeometry.setAttribute("uv", new BufferAttribute(arr2, 2));
  bufferGeometry.setIndex(l);
  return { geo: bufferGeometry, len: i };
}
const jf = 600;
class Pf {
  constructor(e) {
    __publicField(this, "mesh");
    __publicField(this, "reach", 0);
    __publicField(this, "mat");
    __publicField(this, "age", 0);
    this.o = e;
    const { geo, len } = WN(e.pts, e.w);
    this.mat = FT(VN, {
      sketch: { value: 0 },
      reveal: { value: 0 },
      fade: { value: 1 },
      seed: { value: Math.random() * 50 },
      clear: { value: e.clear ? 1 : 0 },
      tail: { value: e.tail ?? 0 },
      len: { value: len },
    });
    this.mesh = new Mesh(geo, this.mat);
    this.mesh.position.y = 1;
    this.mesh.renderOrder = e.clear ? 4 : 3;
    this.mesh.frustumCulled = false;
  }
  update(e) {
    this.age += e * 1e3;
    const t = this.o,
      uniforms = this.mat.uniforms,
      age = this.age;
    uniforms.sketch.value = Math.min(1, age / 200);
    uniforms.reveal.value = Math.min(1.02, Math.max(0, (age - t.sketch) / t.paint));
    const o = t.sketch + t.paint + t.linger;
    uniforms.fade.value = age < o ? 1 : Math.max(0, 1 - (age - o) / jf);
    if (age >= o) {
      uniforms.sketch.value = 0;
    }
    return age >= o + jf;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}
const XN = `
  ${GLSL_NOISE}
  uniform float clean;
  uniform float size;
  uniform float fade;
  uniform float seed;
  uniform float time;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * size;
    float d = length(p);
    if (d > size * 0.5) discard;
    float a = atan(p.y, p.x);
    float rough = (fNoise(vec2(a * 9.0 + seed, time * 0.6)) - 0.5) * 40.0;
    float inkA = smoothstep(clean + rough - 8.0, clean + rough + 18.0, d);
    // se apaga hacia el borde de fuera para no cortar en seco
    inkA *= 1.0 - smoothstep(size * 0.42, size * 0.5, d);
    float br = fNoise(p * 0.02 + seed);
    vec3 ink = mix(vec3(0.07, 0.03, 0.1), vec3(0.26, 0.1, 0.34), br);
    gl_FragColor = vec4(ink, inkA * 0.82 * fade);
  }
`;
class zT {
  constructor(e) {
    __publicField(this, "mesh");
    __publicField(this, "reach", 0);
    __publicField(this, "mat");
    __publicField(this, "done", false);
    __publicField(this, "out", 0);
    this.mat = FT(XN, {
      clean: { value: e.clean },
      size: { value: e.size },
      fade: { value: 0 },
      seed: { value: Math.random() * 50 },
      time: { value: 0 },
    });
    const planeGeometry = new PlaneGeometry(e.size, e.size);
    planeGeometry.rotateX(-Math.PI / 2);
    this.mesh = new Mesh(planeGeometry, this.mat);
    this.mesh.position.y = 1;
    this.mesh.renderOrder = 2;
    this.mesh.frustumCulled = false;
  }
  set clean(e) {
    this.mat.uniforms.clean.value = e;
  }
  finish() {
    this.done = true;
  }
  update(e) {
    const uniforms = this.mat.uniforms;
    uniforms.time.value += e;
    return this.done
      ? ((this.out += e * 1e3), (uniforms.fade.value = Math.max(0, 1 - this.out / jf)), this.out >= jf)
      : ((uniforms.fade.value = Math.min(1, uniforms.fade.value + e * 2.5)), false);
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}

export { Pf, zT };
