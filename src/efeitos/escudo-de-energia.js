import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Hy, Iy, Mesh, ShaderMaterial, SphereGeometry, Vp, ua } from "../../vendor/three/three.core.js";

const CH = 60;
const TH = 1.85;
const AH = `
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
const LH = `
  uniform float time;
  uniform float alpha;
  uniform float integrity;
  uniform float flash;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  // vector del punto al centro de su hexágono
  vec2 hexOffset(vec2 p) {
    vec2 r = vec2(1.0, 1.7320508);
    vec2 h = r * 0.5;
    vec2 a = mod(p, r) - h;
    vec2 b = mod(p - h, r) - h;
    return dot(a, a) < dot(b, b) ? a : b;
  }
  void main() {
    vec2 p = vec2(vUv.x * 14.0, vUv.y * 5.0);
    vec2 off = hexOffset(p);
    vec2 ao = abs(off);
    // distancia al borde del hexágono (0 en el borde)
    float d = 0.5 - max(dot(ao, normalize(vec2(1.0, 1.7320508))), ao.x);
    float line = 1.0 - smoothstep(0.04, 0.13, d);
    // celdas rotas: se apagan más cuanto menos aguanta la cúpula
    float id = hash(floor((p - off) * 10.0 + 0.5));
    float broken = step(id, (1.0 - integrity) * 0.85);
    float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vView))), 2.2);
    // barrido de luz que sube y un latido
    float sweep = 1.0 - smoothstep(0.0, 0.08, abs(fract(vUv.y * 0.8 - time * 0.5) - 0.5));
    float pulse = 0.85 + 0.15 * sin(time * 4.0);
    vec3 gold = vec3(1.0, 0.8, 0.36);
    vec3 col = gold * (0.35 + 0.65 * line) + vec3(1.0, 0.96, 0.8) * (fres * 0.6 + sweep * 0.25 * line);
    float a = (0.18 * (1.0 - broken) + line * (1.0 - broken * 0.75) + fres * 0.6) * pulse;
    // grietas rojizas en los bordes de las celdas rotas
    col = mix(col, vec3(1.0, 0.45, 0.2), broken * line * 0.7);
    col += vec3(1.0) * flash * 0.8;
    a = min(1.0, a + flash * 0.35);
    // la base se funde con el suelo
    a *= smoothstep(0.0, 0.12, vUv.y);
    gl_FragColor = vec4(col * a * alpha, a * alpha);
  }`;
class jH {
  constructor(e) {
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "g");
    __publicField(this, "flash", 0);
    this.g = e;
    const sphereGeometry = new SphereGeometry(CH, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2);
    this.mat = new ShaderMaterial({
      vertexShader: AH,
      fragmentShader: LH,
      uniforms: { time: { value: 0 }, alpha: { value: 0 }, integrity: { value: 1 }, flash: { value: 0 } },
      transparent: true,
      depthWrite: false,
      blending: Iy,
      blendSrc: Hy,
      blendDst: Vp,
      side: ua,
    });
    this.mesh = new Mesh(sphereGeometry, this.mat);
    this.mesh.scale.y = TH;
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
    e.world3d.scene.add(this.mesh);
  }
  hit() {
    this.flash = 1;
  }
  update(e, t, s, n, o) {
    this.flash = Math.max(0, this.flash - s * 5);
    const uniforms = this.mat.uniforms;
    uniforms.time.value += s;
    uniforms.alpha.value = n;
    uniforms.integrity.value = o;
    uniforms.flash.value = this.flash;
    this.mesh.position.set(e, this.g.world3d.heightAt(e, t), t);
  }
  dispose() {
    this.g.world3d.scene.remove(this.mesh);
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}

export { jH };
