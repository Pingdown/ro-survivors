import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import {
  CylinderGeometry,
  Group,
  LatheGeometry,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { GLSL_NOISE } from "./chamas.js";

const hn = 78;
const $r = 200;
const Cd = 170;
const Dy = 2600;
const EN = `
  varying vec3 vN;
  varying vec3 vView;
  varying vec3 vP;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    vP = position;
    gl_Position = projectionMatrix * mv;
  }
`;
const CN = `
  ${GLSL_NOISE}
  uniform float time;
  uniform float charge;
  uniform float sealed;
  uniform float flash;
  uniform float fade;
  uniform float height;
  uniform float radius;
  varying vec3 vN;
  varying vec3 vView;
  varying vec3 vP;
  void main() {
    float h = vP.y / height;
    float ang = atan(vP.z, vP.x);
    vec2 q = vec2(ang * 3.0, h * 6.0);
    float grain = fbm(q * 2.5) * 0.6 + fNoise(q * 14.0) * 0.4;
    vec3 bronze = mix(vec3(0.42, 0.26, 0.11), vec3(0.86, 0.6, 0.3), grain);
    // bandas en relieve: la de la boca, la del hombro y la de arriba
    float band = 0.0;
    band += smoothstep(0.035, 0.0, abs(h - 0.1));
    band += smoothstep(0.03, 0.0, abs(h - 0.8));
    band += smoothstep(0.025, 0.0, abs(h - 0.9));
    float groove = smoothstep(0.012, 0.0, abs(h - 0.135)) + smoothstep(0.01, 0.0, abs(h - 0.765));
    // cuatro cuadrículas de 3×3 tetillas (yudu) bajo el hombro
    float sector = mod(ang + 3.14159, 1.5708) - 0.7854;
    float inPanel = step(abs(sector), 0.42) * step(0.56, h) * step(h, 0.76);
    vec2 cell = vec2(sector / 0.28, (h - 0.56) / 0.0667);
    vec2 f = fract(cell) - 0.5;
    float stud = inPanel * smoothstep(0.32, 0.18, length(f));
    float frame = step(abs(sector), 0.45) * step(0.545, h) * step(h, 0.775) * (1.0 - inPanel);
    // loto donde se golpea, a los dos lados
    float lotus = 0.0;
    for (int i = 0; i < 2; i++) {
      float a = float(i) * 3.14159 + 1.5708;
      float da = atan(sin(ang - a), cos(ang - a));
      vec2 lp = vec2(da * radius, (h - 0.3) * height);
      float r = length(lp);
      float petals = 0.5 + 0.5 * cos(atan(lp.y, lp.x) * 8.0);
      lotus += smoothstep(17.0, 13.0, r) * (0.5 + 0.5 * petals) + smoothstep(5.0, 3.0, r);
    }
    float relief = band * 0.55 + stud * 0.7 + frame * 0.25 + lotus * 0.45;
    // pátina: verdete en las zonas bajas de cada relieve y a chorretones
    float drip = fbm(vec2(ang * 5.0, h * 2.0 - fNoise(vec2(ang * 9.0, 0.0)) * 0.6));
    float patina = smoothstep(0.55, 0.85, drip + (1.0 - h) * 0.15) * (1.0 - relief * 0.8);
    vec3 col = mix(bronze, vec3(0.24, 0.5, 0.4), patina * 0.55);
    col = mix(col, vec3(1.0, 0.8, 0.42), relief * 0.75);
    col *= 1.0 - groove * 0.55;
    vec3 n = normalize(vN);
    vec3 v = normalize(vView);
    vec3 l = normalize(vec3(-0.3, 0.8, 0.6));
    float dif = 0.55 + 0.6 * max(0.0, dot(n, l));
    float spec = pow(max(0.0, dot(reflect(-l, n), v)), 28.0) * (0.6 + relief) * (1.0 - patina * 0.7);
    vec3 lit = col * dif + vec3(1.0, 0.9, 0.65) * spec * 1.3;
    // resplandor: dorado al cargar; rojo si está sellada
    float fres = pow(1.0 - abs(dot(n, v)), 2.5);
    vec3 glowCol = mix(vec3(1.0, 0.8, 0.4), vec3(1.0, 0.18, 0.12), sealed);
    float pulse = 0.7 + 0.3 * sin(time * (4.0 + charge * 10.0));
    lit += glowCol * (fres * (0.45 + charge * 1.1) * pulse + relief * (0.15 + charge * 0.45) * pulse);
    lit += vec3(1.0, 0.95, 0.8) * flash * (0.6 + fres);
    gl_FragColor = vec4(lit, fade);
  }
`;
const TN = `
  varying vec2 vP;
  void main() {
    vP = position.xz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const AN = `
  ${GLSL_NOISE}
  uniform float time;
  uniform float charge;
  uniform float sealed;
  uniform float fade;
  uniform float wave;
  uniform float safeR;
  uniform float dangerR;
  varying vec2 vP;
  void main() {
    float d = length(vP);
    float a = atan(vP.y, vP.x);
    vec4 outc = vec4(0.0);
    // zona segura
    if (d < safeR * 1.12) {
      float k = d / safeR;
      float rim = exp(-abs(k - 1.0) * 30.0);
      float runes = step(0.5, fract(a * 6.0 / 3.14159 + time * 0.25)) * smoothstep(0.03, 0.0, abs(k - 0.86)) ;
      float ticks = step(0.8, fract(a * 24.0 / 3.14159 - time * 0.4)) * smoothstep(0.025, 0.0, abs(k - 0.94));
      float fill = smoothstep(1.0, 0.0, k) * (0.18 + 0.08 * sin(time * 3.0 - k * 9.0));
      vec3 gold = vec3(1.0, 0.82, 0.45);
      vec3 red = vec3(1.0, 0.16, 0.1);
      // sellada: aspas cruzadas y el borde a trozos
      float hatch = step(0.85, fract((vP.x + vP.y) / 26.0)) + step(0.85, fract((vP.x - vP.y) / 26.0));
      vec3 c = mix(gold, red, sealed);
      float alpha = rim * 1.1 + runes * 0.8 + ticks * 0.6 + fill + sealed * hatch * 0.25 * smoothstep(1.0, 0.6, k);
      alpha *= step(d, safeR * 1.12);
      outc = vec4(c, clamp(alpha, 0.0, 1.0) * (0.55 + 0.45 * charge));
    }
    // peligro en el resto del mapa: rellena desde fuera hacia la zona segura
    if (d > safeR * 1.05) {
      float front = mix(dangerR, safeR * 1.05, charge);
      float filled = smoothstep(front + 60.0, front, d);
      float n = fNoise(vP / 90.0 + time * 0.3);
      float ripples = 0.5 + 0.5 * sin(d / 38.0 + time * 6.0);
      float edge = exp(-abs(d - front) / 18.0);
      float alpha = filled * (0.16 + 0.1 * ripples + 0.06 * n) + edge * 0.6;
      alpha *= smoothstep(dangerR, dangerR * 0.85, d);
      outc.rgb = mix(outc.rgb, vec3(0.9, 0.08, 0.12), step(outc.a, 0.01));
      outc.a = max(outc.a, alpha);
    }
    // la campanada: onda que sale de la campana
    if (wave > 0.0) {
      float r = wave * dangerR;
      float w = exp(-abs(d - r) / 26.0) * (1.0 - wave);
      outc.rgb = mix(outc.rgb, vec3(1.0, 0.9, 0.85), clamp(w * 2.0, 0.0, 1.0));
      outc.a = max(outc.a, w * 1.4);
    }
    gl_FragColor = vec4(outc.rgb, outc.a * fade);
  }
`;
const LN = `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const jN = `
  ${GLSL_NOISE}
  uniform float time;
  uniform float charge;
  uniform float sealed;
  uniform float fade;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vView))), 1.5);
    float streak = fNoise(vec2(vUv.x * 40.0, vUv.y * 3.0 + time * 1.6));
    float fall = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
    float runes = sealed * step(0.7, fract(vUv.x * 18.0)) * step(0.5, fract(vUv.y * 6.0 - time * 0.8));
    vec3 c = mix(vec3(1.0, 0.85, 0.5), vec3(1.0, 0.2, 0.14), sealed);
    float a = (0.14 + fres * 0.45 + streak * 0.22) * fall * (0.5 + 0.5 * charge) + runes * 0.4;
    gl_FragColor = vec4(c, clamp(a, 0.0, 1.0) * fade);
  }
`;
function PN() {
  return [
    [0.86, 0],
    [1, 0.02],
    [1, 0.08],
    [0.95, 0.12],
    [0.9, 0.25],
    [0.86, 0.45],
    [0.84, 0.65],
    [0.84, 0.78],
    [0.86, 0.8],
    [0.82, 0.84],
    [0.8, 0.9],
    [0.74, 0.96],
    [0.55, 1],
    [0, 1.01],
  ].map(([e, t]) => new Vector2(e * hn, t * $r));
}
class qN {
  constructor(e) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "warn", true);
    __publicField(this, "bell", new Group());
    __publicField(this, "bellMat");
    __publicField(this, "groundMat");
    __publicField(this, "beamMat");
    __publicField(this, "geos", []);
    __publicField(this, "age", 0);
    __publicField(this, "sealedNow", 0);
    __publicField(this, "swing", 0);
    __publicField(this, "swingV", 0);
    __publicField(this, "waveAge", -1);
    __publicField(this, "out", -1);
    __publicField(this, "charge", 0);
    __publicField(this, "sealed", false);
    const t = { time: { value: 0 }, charge: { value: 0 }, sealed: { value: 0 }, fade: { value: 0 } };
    this.bellMat = new ShaderMaterial({
      vertexShader: EN,
      fragmentShader: CN,
      uniforms: { ...t, flash: { value: 0 }, height: { value: $r }, radius: { value: hn } },
      transparent: true,
      side: ua,
    });
    const latheGeometry = new LatheGeometry(PN(), 48),
      torusGeometry = new TorusGeometry(hn * 0.34, hn * 0.11, 10, 24);
    torusGeometry.translate(0, $r * 1.01 + hn * 0.3, 0);
    const cylinderGeometry = new CylinderGeometry(hn * 0.09, hn * 0.12, hn * 0.55, 12);
    cylinderGeometry.translate(hn * 0.42, $r * 1.01 + hn * 0.27, 0);
    for (const u of [latheGeometry, torusGeometry, cylinderGeometry]) {
      this.geos.push(u);
      const mesh3 = new Mesh(u, this.bellMat);
      mesh3.renderOrder = 4;
      mesh3.frustumCulled = false;
      this.bell.add(mesh3);
    }
    this.bell.position.y = Cd;
    this.bell.children.forEach((child) => (child.position.y = -$r * 1.25));
    this.bell.position.y = Cd + $r * 1.25;
    const planeGeometry = new PlaneGeometry(Dy * 2, Dy * 2);
    planeGeometry.rotateX(-Math.PI / 2);
    this.geos.push(planeGeometry);
    this.groundMat = new ShaderMaterial({
      vertexShader: TN,
      fragmentShader: AN,
      uniforms: { ...t, wave: { value: 0 }, safeR: { value: e.safeR }, dangerR: { value: Dy } },
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: ua,
    });
    const mesh = new Mesh(planeGeometry, this.groundMat);
    mesh.position.y = 3;
    mesh.renderOrder = 2;
    mesh.frustumCulled = false;
    const cylinderGeometry2 = new CylinderGeometry(hn * 0.86, e.safeR, Cd, 40, 1, true);
    cylinderGeometry2.translate(0, Cd / 2, 0);
    this.geos.push(cylinderGeometry2);
    this.beamMat = new ShaderMaterial({
      vertexShader: LN,
      fragmentShader: jN,
      uniforms: { ...t },
      transparent: true,
      depthWrite: false,
      blending: qa,
      side: ua,
    });
    const mesh2 = new Mesh(cylinderGeometry2, this.beamMat);
    mesh2.renderOrder = 5;
    mesh2.frustumCulled = false;
    this.mesh.add(mesh, mesh2, this.bell);
  }
  toll() {
    this.waveAge = 0;
    this.bellMat.uniforms.flash.value = 1;
    this.swingV += 2.6;
  }
  finish() {
    if (this.out < 0) {
      this.out = 0;
    }
  }
  update(e, t) {
    this.age += e;
    const s = e * 1e3,
      n = Math.min(1, this.age / 0.9);
    let o = n;
    if (this.out >= 0) {
      this.out += s;
      o = Math.max(0, 1 - this.out / 1200);
    }
    this.sealedNow += ((this.sealed ? 1 : 0) - this.sealedNow) * Math.min(1, e * 5);
    this.swingV += -this.swing * 22 * e;
    this.swingV *= Math.exp(-e * 1.6);
    this.swing += this.swingV * e;
    this.bell.rotation.z = this.swing * 0.35 + Math.sin(this.age * 1.3) * 0.03;
    this.bell.rotation.y = this.age * 0.15;
    const i = (1 - n) * 260 + (this.out >= 0 ? (this.out / 1200) * 200 : 0);
    this.bell.position.y = Cd + $r * 1.25 + i + Math.sin(this.age * 1.7) * 6;
    if (this.waveAge >= 0) {
      this.waveAge += s;
    }
    const r = this.waveAge >= 0 ? Math.min(1, this.waveAge / 1300) : 0;
    for (const l of [this.bellMat, this.groundMat, this.beamMat]) {
      const uniforms = l.uniforms;
      uniforms.time.value += e;
      uniforms.charge.value = this.charge;
      uniforms.sealed.value = this.sealedNow;
      uniforms.fade.value = o;
    }
    this.groundMat.uniforms.wave.value = r;
    if (this.waveAge >= 0) {
      this.groundMat.uniforms.charge.value = this.charge * (1 - Math.min(1, this.waveAge / 300));
    }
    this.bellMat.uniforms.flash.value = Math.max(0, this.bellMat.uniforms.flash.value - e * 2.5);
    return this.out >= 1200;
  }
  dispose() {
    for (const geo of this.geos) geo.dispose();
    this.bellMat.dispose();
    this.groundMat.dispose();
    this.beamMat.dispose();
  }
}
const _N = `
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`;
const IN = `
  uniform float opacity;
  uniform float time;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vec3 n = normalize(vN);
    vec3 v = normalize(vV);
    float f = 1.0 - abs(dot(n, v));
    float rim = pow(f, 2.2);
    vec3 base = vec3(0.25, 0.55, 1.0);
    vec3 iri = 0.5 + 0.5 * cos(6.2831 * (f * 1.3 + time * 0.25 + vec3(0.0, 0.33, 0.67)));
    vec3 col = mix(base, mix(base, iri, 0.35), rim) + vec3(0.8, 0.9, 1.0) * pow(f, 6.0) * 0.6;
    vec3 L = normalize(vec3(-0.4, 0.85, 0.45));
    float spec = pow(max(dot(reflect(-L, n), v), 0.0), 36.0);
    float a = (0.24 + rim * 0.75 + spec) * opacity;
    gl_FragColor = vec4(col + spec, clamp(a, 0.0, 1.0));
  }`;
const RN = 180;
class BN {
  constructor(e) {
    __publicField(this, "mesh", new Group());
    __publicField(this, "sphere");
    __publicField(this, "mat");
    __publicField(this, "age", 0);
    __publicField(this, "popped", false);
    __publicField(this, "phase", Math.random() * 6);
    this.o = e;
    this.mat = new ShaderMaterial({
      vertexShader: _N,
      fragmentShader: IN,
      uniforms: { opacity: { value: 1 }, time: { value: 0 } },
      transparent: true,
      depthWrite: false,
    });
    this.sphere = new Mesh(new SphereGeometry(e.r, 24, 16), this.mat);
    this.sphere.renderOrder = 3;
    this.mesh.add(this.sphere);
  }
  update(e) {
    var i;
    this.age += e * 1e3;
    const t = this.o,
      s = Math.min(1, this.age / t.fly);
    this.mat.uniforms.time.value = this.age / 1e3;
    const n = Math.sin(this.age / 40 + this.phase);
    if ((this.sphere.position.set(t.dx * s, t.height + Math.sin(s * Math.PI) * t.r * 0.8, t.dz * s), s < 1)) {
      this.sphere.scale.set(1 + 0.07 * n, 1 - 0.07 * n, 1 + 0.07 * n);
      return false;
    }
    if (!this.popped) {
      this.popped = true;
      if ((i = t.onPop) != null) {
        i.call(t);
      }
    }
    const o = Math.min(1, (this.age - t.fly) / RN);
    this.sphere.scale.setScalar(1 + o * 0.7);
    this.mat.uniforms.opacity.value = 1 - o;
    return o >= 1;
  }
  dispose() {
    this.sphere.geometry.dispose();
    this.mat.dispose();
  }
}

export { BN, qN };
