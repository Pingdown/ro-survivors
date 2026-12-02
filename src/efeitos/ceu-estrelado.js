import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { settings } from "../config/preferencias.js";
import {
  BufferGeometry,
  Ls_2 as Ls,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  Te,
  WebGLRenderTarget,
  pl,
  qa,
} from "../../vendor/three/three.core.js";

const Xp = 8;
const PS = 1024;
const _N = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;
const xN = `
varying vec2 vUv;
uniform float seed;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7)) + seed) * 43758.5453); }
float noise(vec2 p, float period) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 i1 = mod(i + 1.0, period);
  i = mod(i, period);
  return mix(mix(hash(i), hash(vec2(i1.x, i.y)), u.x), mix(hash(vec2(i.x, i1.y)), hash(i1), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5, period = ${Xp.toFixed(1)};
  for (int k = 0; k < 5; k++) { v += a * noise(p, period); p *= 2.0; period *= 2.0; a *= 0.5; }
  return v;
}
void main() {
  vec2 p = vUv * ${Xp.toFixed(1)};
  gl_FragColor = vec4(fbm(p), fbm(p + 3.7), 0.0, 1.0);
}
`;
const SN = `
varying vec2 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;
const wN = `
uniform float time;
uniform sampler2D nebula;
varying vec2 vWorld;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float stars(vec2 p, float density, float t) {
  vec2 c = floor(p);
  float h = hash(c);
  if (h < density) return 0.0;
  vec2 o = vec2(hash(c + 3.1), hash(c + 7.7)) * 0.8 + 0.1;
  float d = length(fract(p) - o);
  float tw = 0.6 + 0.4 * sin(t * (1.0 + h * 3.0) + h * 60.0);
  return smoothstep(0.09, 0.0, d) * tw * (h - density) / (1.0 - density);
}
void main() {
  vec2 p = vWorld * 0.00022;
  float t = time;
  // nebulosas: la misma textura a dos escalas, derivando en sentidos distintos
  float n1 = texture2D(nebula, p * 1.3 / ${Xp.toFixed(1)} + vec2(t * 0.0008, t * 0.0003)).r;
  float n2 = texture2D(nebula, p * 2.4 / ${Xp.toFixed(1)} - vec2(t * 0.0005, -t * 0.0006)).g;
  vec3 col = vec3(0.035, 0.03, 0.09);
  col += vec3(0.48, 0.34, 0.82) * smoothstep(0.45, 0.85, n1) * 0.55;
  col += vec3(0.22, 0.36, 0.85) * smoothstep(0.5, 0.9, n2) * 0.45;
  col += vec3(0.85, 0.42, 0.72) * smoothstep(0.7, 0.95, n1 * n2 * 1.6) * 0.35;
  // estrellas a dos escalas
  float s = stars(vWorld * 0.012, 0.965, t) + stars(vWorld * 0.0045 + 11.0, 0.985, t * 0.7) * 1.4;
  col += vec3(1.0, 0.97, 0.92) * s;
  gl_FragColor = vec4(col, 1.0);
}
`;
const MN = `
uniform float time;
attribute float seed;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vA = 0.55 + 0.45 * sin(time * (0.8 + seed * 2.0) + seed * 40.0);
  gl_PointSize = (2.0 + seed * 3.5) * (1400.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;
const CN = `
varying float vA;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.0, length(d)) * vA;
  gl_FragColor = vec4(vec3(0.85, 0.85, 1.0) * a, a);
}
`;
const kS = 5200;
const h0 = 900;
function TS(t) {
  const webGLRenderTarget = new WebGLRenderTarget(PS, PS, { depthBuffer: false });
  webGLRenderTarget.texture.wrapS = pl;
  webGLRenderTarget.texture.wrapT = pl;
  webGLRenderTarget.texture.generateMipmaps = false;
  webGLRenderTarget.texture.minFilter = Ls;
  webGLRenderTarget.texture.magFilter = Ls;
  const shaderMaterial = new ShaderMaterial({
      vertexShader: _N,
      fragmentShader: xN,
      uniforms: { seed: { value: 0 } },
      depthTest: false,
      depthWrite: false,
    }),
    mesh = new Mesh(new PlaneGeometry(2, 2), shaderMaterial),
    scene = new Scene();
  scene.add(mesh);
  const orthographicCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1),
    renderTarget = t.getRenderTarget();
  t.setRenderTarget(webGLRenderTarget);
  t.render(scene, orthographicCamera);
  t.setRenderTarget(renderTarget);
  mesh.geometry.dispose();
  shaderMaterial.dispose();
  return webGLRenderTarget;
}
class AN {
  constructor(e, a, o, s, n) {
    __publicField(this, "sky");
    __publicField(this, "dust", null);
    __publicField(this, "skyMat");
    __publicField(this, "dustMat", null);
    __publicField(this, "nebula");
    __publicField(this, "born", performance.now());
    this.nebula = TS(a);
    this.skyMat = new ShaderMaterial({
      vertexShader: SN,
      fragmentShader: wN,
      uniforms: { time: { value: 0 }, nebula: { value: this.nebula.texture } },
      depthWrite: false,
    });
    const planeGeometry = new PlaneGeometry(n * 40, n * 40);
    planeGeometry.rotateX(-Math.PI / 2);
    this.sky = new Mesh(planeGeometry, this.skyMat);
    this.sky.position.set(o, -kS, s);
    this.sky.renderOrder = -10;
    this.sky.frustumCulled = false;
    e.add(this.sky);
    if (settings.fxQuality !== "low") {
      this.addDust(e, o, s, n);
    }
  }
  addDust(e, a, o, s) {
    const arr = new Float32Array(h0 * 3),
      arr2 = new Float32Array(h0),
      i = s * 3;
    for (let d = 0; d < h0; d++) {
      let c = 0,
        u = 0;
      do {
        c = (Math.random() * 2 - 1) * i;
        u = (Math.random() * 2 - 1) * i;
      } while (Math.abs(c) < s * 0.55 && Math.abs(u) < s * 0.55 && Math.random() < 0.85);
      arr[d * 3] = a + c;
      arr[d * 3 + 1] = -300 - Math.random() * (kS - 800);
      arr[d * 3 + 2] = o + u;
      arr2[d] = Math.random();
    }
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Te(arr, 3));
    bufferGeometry.setAttribute("seed", new Te(arr2, 1));
    this.dustMat = new ShaderMaterial({
      vertexShader: MN,
      fragmentShader: CN,
      uniforms: { time: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: qa,
    });
    this.dust = new Points(bufferGeometry, this.dustMat);
    this.dust.renderOrder = -9;
    this.dust.frustumCulled = false;
    e.add(this.dust);
  }
  rebake(e) {
    this.nebula.dispose();
    this.nebula = TS(e);
    this.skyMat.uniforms.nebula.value = this.nebula.texture;
  }
  update() {
    const e = (performance.now() - this.born) / 1e3;
    this.skyMat.uniforms.time.value = e;
    if (this.dustMat) {
      this.dustMat.uniforms.time.value = e;
    }
  }
  destroy() {
    var e, a, o;
    this.sky.removeFromParent();
    this.sky.geometry.dispose();
    this.skyMat.dispose();
    this.nebula.dispose();
    if ((e = this.dust) != null) {
      e.removeFromParent();
    }
    if ((a = this.dust) != null) {
      a.geometry.dispose();
    }
    if ((o = this.dustMat) != null) {
      o.dispose();
    }
  }
}

export { AN };
