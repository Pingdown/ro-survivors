import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { CylinderGeometry, Group, Mesh, ShaderMaterial, qa, ua } from "../../vendor/three/three.core.js";
import { GLSL_NOISE } from "./chamas.js";
import { ParticleEmitter, oc } from "./particulas.js";

const dk = `
  uniform float time;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vN = normalize(normalMatrix * normal);
    // el embudo se ondula al girar: la silueta no queda como un cono recto
    vec3 p = position;
    float wob = 1.0 + 0.2 * sin(atan(p.z, p.x) * 3.0 + p.y * 0.09 - time * 7.0) + 0.1 * sin(p.y * 0.21 + time * 5.0);
    p.xz *= wob;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const ck = `
  uniform float time;
  uniform float alpha;
  uniform float seed;
  uniform float hot;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  ${GLSL_NOISE}
  void main() {
    float v = vUv.y; // 0 abajo, 1 arriba
    // espiral: las llamas giran alrededor del embudo y suben
    // (en ángulo, para que el ruido dé la vuelta sin costura donde se cierra el embudo)
    float ang = 6.2831 * (vUv.x + v * 1.6 - time * 1.8);
    float n = fbm(vec2(cos(ang) * 1.8 + seed, sin(ang) * 1.8 + v * 4.0 - time * 5.0));
    float bands = 0.5 + 0.5 * sin(ang * 3.0);
    // los bordes de la silueta (vistos de lado) pesan más que lo que mira de frente
    float rim = 1.0 - abs(dot(normalize(vN), normalize(vView)));
    float heat = (n * 0.85 + bands * 0.3) * mix(1.05, 0.5, v) * (0.55 + 0.55 * rim) + hot;
    vec3 col = fireRamp(clamp(heat, 0.0, 1.0));
    // los bordes de la silueta se difuminan (si no, el cono deja una línea dura)
    float a = smoothstep(0.32, 0.7, heat) * smoothstep(0.0, 0.1, v) * (1.0 - smoothstep(0.7, 1.0, v)) * (1.0 - smoothstep(0.8, 1.0, rim));
    gl_FragColor = vec4(col, a * alpha);
  }`;
const zs = (t, e) => t + Math.random() * (e - t);
class j8 {
  constructor(game, a, o, s, n, r, i) {
    __publicField(this, "view", new Container());
    __publicField(this, "group", new Group());
    __publicField(this, "mats", []);
    __publicField(this, "layers", []);
    __publicField(this, "embers");
    __publicField(this, "glow");
    __publicField(this, "t", 0);
    this.g = game;
    this.cx = a;
    this.cy = o;
    this.area = s;
    this.life = n;
    this.phase = r;
    this.size = i;
    const l = (d, c, u, m) => {
      const cylinderGeometry = new CylinderGeometry(d, c, u, 28, 14, true);
      cylinderGeometry.translate(0, u / 2, 0);
      const shaderMaterial = new ShaderMaterial({
          vertexShader: dk,
          fragmentShader: ck,
          uniforms: {
            time: { value: Math.random() * 10 },
            alpha: { value: 0 },
            seed: { value: Math.random() * 40 },
            hot: { value: m },
          },
          transparent: true,
          depthWrite: false,
          blending: qa,
          side: ua,
        }),
        mesh = new Mesh(cylinderGeometry, shaderMaterial);
      mesh.frustumCulled = false;
      mesh.renderOrder = 7;
      this.mats.push(shaderMaterial);
      this.layers.push(mesh);
      this.group.add(mesh);
    };
    l(38 * i, 9 * i, 150 * i, 0);
    l(22 * i, 5 * i, 130 * i, 0.12);
    game.world3d.scene.add(this.group);
    this.embers = new ParticleEmitter(game, 160);
    game.addFx(this.embers);
    this.glow = game.groundSprite(oc(), true);
    this.glow.tint = 16738842;
    this.glow.size = 90 * i;
    this.glow.alpha = 0;
  }
  update(e) {
    const a = e / 1e3;
    if (((this.t += a), this.t / this.life >= 1)) {
      this.dispose();
      return true;
    }
    const s = Math.min(1, this.t / 0.18, (this.life - this.t) / 0.4),
      n = this.phase + this.t * 1.6,
      r = this.area * (0.6 + 0.2 * Math.sin(this.t * 3 + this.phase)),
      i = this.cx + Math.cos(n) * r,
      l = this.cy + Math.sin(n) * r * 0.7,
      d = this.g.world3d.heightAt(i, l);
    this.group.position.set(i, d, l);
    this.group.rotation.z = Math.sin(this.t * 4 + this.phase) * 0.08;
    this.layers[0].rotation.y += a * 7;
    this.layers[1].rotation.y -= a * 11;
    for (const mat of this.mats) {
      mat.uniforms.time.value += a;
      mat.uniforms.alpha.value = s;
    }
    if (((this.glow.x = i), (this.glow.y = l), (this.glow.alpha = 0.45 * s), s > 0.3)) {
      const c = Math.floor(90 * a + Math.random());
      for (let u = 0; u < c; u++) {
        const m = Math.random() * Math.PI * 2,
          h = zs(0, 40) * this.size,
          p = (9 + h * 0.25) * this.size,
          f = zs(60, 130);
        this.embers.emit({
          x: i + Math.cos(m) * p,
          y: d + h,
          z: l + Math.sin(m) * p,
          vx: -Math.sin(m) * f + Math.cos(m) * 20,
          vy: zs(80, 150),
          vz: Math.cos(m) * f + Math.sin(m) * 20,
          life: zs(500, 850),
          s0: zs(3.5, 5.5),
          s1: 1.5,
          c0: [1, 0.85, 0.45],
          c1: [0.85, 0.2, 0.03],
          a0: 1,
          drag: 1.2,
        });
      }
      if (Math.random() < 0.5) {
        const u = Math.random() * Math.PI * 2;
        this.embers.emit({
          x: i + Math.cos(u) * 12,
          y: d + 4,
          z: l + Math.sin(u) * 12,
          vx: Math.cos(u) * 40,
          vy: zs(20, 50),
          vz: Math.sin(u) * 40,
          life: zs(220, 340),
          s0: zs(18, 24) * this.size,
          s1: 8,
          c0: [1, 0.75, 0.3],
          c1: [0.7, 0.12, 0.02],
          a0: 0.7,
          drag: 3,
        });
      }
    }
    return false;
  }
  dispose() {
    this.embers.stop();
    this.glow.dispose();
    this.g.world3d.scene.remove(this.group);
    for (const layer of this.layers) layer.geometry.dispose();
    for (const mat of this.mats) mat.dispose();
  }
}
function I8(game, e, a, o, s) {
  const r = Math.random() * Math.PI * 2,
    i = 1.9 * Math.max(0.8, Math.min(1.4, o / 110));
  for (let l = 0; l < 3; l++)
    game.addFx(new j8(game, e, a, o, s + 0.5 + l * 0.08, r + (l / 3) * Math.PI * 2, i));
  return null;
}
class H8 {
  constructor(game, a, o, s) {
    __publicField(this, "view", new Container());
    __publicField(this, "group", new Group());
    __publicField(this, "mats", []);
    __publicField(this, "meshes", []);
    __publicField(this, "embers");
    __publicField(this, "glow");
    __publicField(this, "t", 0);
    __publicField(this, "LIFE", 0.75);
    this.g = game;
    const n = s * 2.6;
    for (const [i, l] of [
      [s * 0.55, 0],
      [s * 0.32, 0.15],
    ]) {
      const cylinderGeometry = new CylinderGeometry(i, i * 0.8, n, 24, 10, true);
      cylinderGeometry.translate(0, n / 2, 0);
      const shaderMaterial = new ShaderMaterial({
          vertexShader: dk,
          fragmentShader: ck,
          uniforms: {
            time: { value: Math.random() * 10 },
            alpha: { value: 0 },
            seed: { value: Math.random() * 40 },
            hot: { value: l },
          },
          transparent: true,
          depthWrite: false,
          blending: qa,
          side: ua,
        }),
        mesh = new Mesh(cylinderGeometry, shaderMaterial);
      mesh.frustumCulled = false;
      mesh.renderOrder = 7;
      this.mats.push(shaderMaterial);
      this.meshes.push(mesh);
      this.group.add(mesh);
    }
    this.group.position.set(a, game.world3d.heightAt(a, o), o);
    this.group.scale.y = 0.01;
    game.world3d.scene.add(this.group);
    this.embers = new ParticleEmitter(game, 70);
    game.addFx(this.embers);
    const r = game.world3d.heightAt(a, o);
    for (let i = 0; i < 40; i++) {
      const l = Math.random() * Math.PI * 2,
        d = Math.random() * s * 0.5;
      this.embers.emit({
        x: a + Math.cos(l) * d,
        y: r + zs(0, n * 0.6),
        z: o + Math.sin(l) * d,
        vx: Math.cos(l) * zs(20, 70),
        vy: zs(120, 260),
        vz: Math.sin(l) * zs(20, 70),
        life: zs(500, 900),
        s0: zs(3.5, 5.5),
        s1: 1.5,
        c0: [1, 0.85, 0.45],
        c1: [0.85, 0.2, 0.03],
        a0: 1,
        drag: 1.5,
      });
    }
    this.embers.stop();
    this.glow = game.groundSprite(oc(), true);
    this.glow.tint = 16738842;
    this.glow.size = s * 2.6;
    this.glow.x = a;
    this.glow.y = o;
  }
  update(e) {
    const a = e / 1e3;
    this.t += a;
    const o = this.t / this.LIFE;
    if (o >= 1) {
      this.glow.dispose();
      this.g.world3d.scene.remove(this.group);
      for (const mesh of this.meshes) mesh.geometry.dispose();
      for (const mat of this.mats) mat.dispose();
      return true;
    }
    this.group.scale.y = Math.min(1, this.t / 0.12);
    const s = Math.min(1, (1 - o) / 0.5);
    this.meshes[0].rotation.y += a * 6;
    this.meshes[1].rotation.y -= a * 9;
    for (const mat of this.mats) {
      mat.uniforms.time.value += a;
      mat.uniforms.alpha.value = s;
    }
    this.glow.alpha = 0.55 * s;
    return false;
  }
}
function Ow(game, e, a, o) {
  game.addFx(new H8(game, e, a, o));
}

export { I8 as I8_2, Ow as Ow_2 };
