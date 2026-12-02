import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { settings } from "../config/preferencias.js";
import {
  BufferGeometry,
  CanvasTexture,
  Gn,
  Group,
  Mesh,
  Points,
  ShaderMaterial,
  SphereGeometry,
  Te,
  Vector3,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { dr } from "../motor/camera.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { GLSL_NOISE } from "./chamas.js";
import { DG_2 as DG, FG, rr } from "../motor/sprite-animado.js";

function iP() {
  const t = settings.fxQuality === "high" ? 1 : settings.fxQuality === "mid" ? 0.5 : 0.25;
  return isTouchDevice ? t * 0.5 : t;
}
const l1 = 32;
let bh = null;
function oc() {
  if (bh) return bh;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  radialGradient.addColorStop(0, "rgba(255,255,255,0.9)");
  radialGradient.addColorStop(0.35, "rgba(255,255,255,0.4)");
  radialGradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 128, 128);
  bh = PixiTexture.from(canvas);
  return bh;
}
let yh = null;
function g6() {
  if (yh) return yh;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  radialGradient.addColorStop(0, "rgba(255,255,255,1)");
  radialGradient.addColorStop(0.25, "rgba(255,255,255,0.75)");
  radialGradient.addColorStop(0.6, "rgba(255,255,255,0.22)");
  radialGradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 64, 64);
  yh = dr(new CanvasTexture(canvas));
  return yh;
}
const v6 = `
  attribute float size;
  attribute vec4 pcolor;
  uniform float scale;
  varying vec4 vC;
  void main() {
    vC = pcolor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * scale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;
const b6 = `
  uniform sampler2D map;
  varying vec4 vC;
  void main() {
    vec4 t = texture2D(map, gl_PointCoord);
    gl_FragColor = vec4(vC.rgb * t.rgb, vC.a * t.a);
  }`;
class ParticleEmitter {
  constructor(e, a, o = true, s) {
    __publicField(this, "view", new Container());
    __publicField(this, "list", []);
    __publicField(this, "spare", []);
    __publicField(this, "lights", []);
    __publicField(this, "points");
    __publicField(this, "mat");
    __publicField(this, "stopped", false);
    this.g = e;
    this.cap = a;
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Te(new Float32Array(a * 3), 3));
    bufferGeometry.setAttribute("pcolor", new Te(new Float32Array(a * 4), 4));
    bufferGeometry.setAttribute("size", new Te(new Float32Array(a), 1));
    bufferGeometry.setDrawRange(0, 0);
    this.mat = new ShaderMaterial({
      vertexShader: v6,
      fragmentShader: b6,
      uniforms: { map: { value: s ?? g6() }, scale: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: o ? qa : Gn,
    });
    this.points = new Points(bufferGeometry, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 7;
    e.world3d.scene.add(this.points);
  }
  emit(e) {
    if (this.list.length + this.lights.length >= this.cap || !DG(this.g)) return;
    const a = this.spare.pop() ?? {};
    a.vx = a.vy = a.vz = a.age = a.grav = a.drag = a.twinkle = 0;
    a.life = 300;
    a.s0 = a.s1 = 6;
    a.c0 = a.c1 = y6;
    a.a0 = 1;
    Object.assign(a, e);
    this.list.push(a);
  }
  light() {
    if (this.list.length + this.lights.length >= this.cap) return null;
    const lights = this.lights,
      a = {
        x: 0,
        y: 0,
        z: 0,
        size: 0,
        r: 1,
        g: 1,
        b: 1,
        a: 0,
        off() {
          const idx = lights.indexOf(a);
          if (idx >= 0) {
            lights.splice(idx, 1);
          }
        },
      };
    lights.push(a);
    return a;
  }
  stop() {
    this.stopped = true;
  }
  update(e) {
    const a = e / 1e3,
      world3d = this.g.world3d;
    this.mat.uniforms.scale.value =
      world3d.renderer.domElement.height / (2 * Math.tan((world3d.perspective.fov * Math.PI) / 360));
    const geometry = this.points.geometry,
      attribute = geometry.getAttribute("position"),
      attribute2 = geometry.getAttribute("pcolor"),
      attribute3 = geometry.getAttribute("size"),
      array = attribute.array,
      array2 = attribute2.array,
      array3 = attribute3.array,
      list = this.list;
    let m = 0;
    const len = list.length;
    for (let p = 0; p < list.length; p++) {
      const f = list[p];
      if ((f.age += e) >= f.life) {
        this.spare.push(f);
        continue;
      }
      const v = Math.max(0, 1 - f.drag * a);
      f.vx *= v;
      f.vz *= v;
      f.vy = f.vy * v + f.grav * a;
      f.x += f.vx * a;
      f.y += f.vy * a;
      f.z += f.vz * a;
      const g = f.age / f.life,
        b = f.twinkle > 0 ? 0.35 + 0.65 * Math.abs(Math.sin(f.age * f.twinkle)) : 1;
      array[m * 3] = f.x;
      array[m * 3 + 1] = f.y;
      array[m * 3 + 2] = f.z;
      array2[m * 4] = f.c0[0] + (f.c1[0] - f.c0[0]) * g;
      array2[m * 4 + 1] = f.c0[1] + (f.c1[1] - f.c0[1]) * g;
      array2[m * 4 + 2] = f.c0[2] + (f.c1[2] - f.c0[2]) * g;
      array2[m * 4 + 3] = f.a0 * (1 - g) * b;
      array3[m] = f.s0 + (f.s1 - f.s0) * g;
      list[m++] = f;
    }
    list.length = m;
    FG(this.g, len - m);
    for (const light of this.lights) {
      array[m * 3] = light.x;
      array[m * 3 + 1] = light.y;
      array[m * 3 + 2] = light.z;
      array2[m * 4] = light.r;
      array2[m * 4 + 1] = light.g;
      array2[m * 4 + 2] = light.b;
      array2[m * 4 + 3] = light.a;
      array3[m++] = light.size;
    }
    if ((geometry.setDrawRange(0, m), m))
      for (const [p, f] of [
        [attribute, 3],
        [attribute2, 4],
        [attribute3, 1],
      ]) {
        p.clearUpdateRanges();
        p.addUpdateRange(0, m * f);
        p.needsUpdate = true;
      }
    return !this.stopped || m
      ? false
      : (this.g.world3d.scene.remove(this.points), geometry.dispose(), this.mat.dispose(), true);
  }
}
const y6 = [1, 1, 1];
const WS = new WeakMap();
function em(game) {
  let e = WS.get(game);
  if (!e) {
    e = new ParticleEmitter(game, 6e3);
    WS.set(game, e);
    game.addFx(e);
  }
  return e;
}
const randomRange = (t, e) => t + Math.random() * (e - t);
function _6(t, e, a) {
  const o = em(t).light() ?? { x: 0, y: 0, z: 0, size: 0, r: 0, g: 0, b: 0, a: 0, off() {} };
  o.r = ((e >> 16) & 255) / 255;
  o.g = ((e >> 8) & 255) / 255;
  o.b = (e & 255) / 255;
  o.size = a;
  return o;
}
const KS = new Map();
function Ob(t, e) {
  let a = KS.get(t);
  if (!a) {
    a = e();
    a.userData.shared = true;
    KS.set(t, dr(a));
  }
  return a;
}
const x6 = new Vector3();
const ou = new WeakMap();
const S6 = 40;
class ei {
  constructor(game, a, o) {
    __publicField(this, "group", new Group());
    __publicField(this, "trail");
    __publicField(this, "t", 0);
    __publicField(this, "last", null);
    __publicField(this, "dir", new Vector3(1, 0, 0));
    __publicField(this, "light", null);
    __publicField(this, "parts", []);
    __publicField(this, "lights", []);
    __publicField(this, "world");
    if (
      ((this.g = game),
      (this.lightSize = o),
      (this.world = game.world3d),
      ou.set(this.world, (ou.get(this.world) ?? 0) + 1),
      (this.trail = em(game)),
      !isTouchDevice)
    ) {
      const s = (this.light = game.groundSprite(oc(), true));
      s.tint = a;
      s.size = o;
      s.alpha = 0;
    }
    this.group.renderOrder = 8;
    game.world3d.scene.add(this.group);
  }
  add(...e) {
    this.parts.push(...e);
    return this;
  }
  glow(e, a) {
    const o = _6(this.g, e, a);
    this.lights.push(o);
    return o;
  }
  place(e, a, o, s) {
    const position = this.group.position,
      dir = this.dir;
    e.x = position.x + a * dir.x - s * dir.z;
    e.y = position.y + o;
    e.z = position.z + a * dir.z + s * dir.x;
  }
  update(e, a, o, s, n) {
    var c;
    this.t += s;
    const r = this.g.world3d.heightAt(e, a) + l1;
    this.group.position.set(e, r, a);
    this.group.rotation.set(0, -o, 0);
    this.dir.set(Math.cos(o), 0, Math.sin(o));
    const light = this.light;
    if (light) {
      light.x = e;
      light.y = a;
      light.size = this.lightSize * (0.92 + 0.08 * Math.sin(this.t * 31));
      light.alpha = 0.3 * n;
    }
    const l = this.group.position.clone(),
      last = this.last ?? l;
    for (const part of this.parts) part.animate(s, n);
    if (n >= 0.2)
      for (const part of this.parts) {
        if ((c = part.emit) != null) {
          c.call(part, last, l, s, n);
        }
      }
    this.last = l;
  }
  along(e, a, o, s, n) {
    const r = Math.floor(o * iP() * s + Math.random());
    for (let i = 0; i < r; i++) n(x6.copy(e).lerp(a, Math.random()));
  }
  dispose() {
    var e, a;
    ou.set(this.world, Math.max(0, (ou.get(this.world) ?? 1) - 1));
    for (const part of this.parts) {
      if ((e = part.dispose) != null) {
        e.call(part);
      }
    }
    for (const light of this.lights) light.off();
    if ((a = this.light) != null) {
      a.dispose();
    }
    this.g.world3d.scene.remove(this.group);
    this.group.traverse((o) => {
      if (o instanceof Mesh) {
        if (!o.geometry.userData.shared) {
          o.geometry.dispose();
        }
        o.material.dispose();
      }
    });
  }
}
function _r(t, e, a, o, s, n = false, r = 0) {
  const i = t.glow(a, s),
    l = t.glow(e, o);
  return {
    animate(d, c) {
      const u = n
        ? Math.random() < 0.15
          ? 0.55
          : 0.9 + 0.1 * Math.random()
        : 0.85 + 0.15 * Math.sin(t.t * 47) * Math.sin(t.t * 23);
      t.place(l, r, 0, 0);
      t.place(i, r, 0, 0);
      l.a = 0.95 * c * u;
      i.a = 0.55 * c * u;
      i.size = s * (n ? 0.85 + 0.3 * Math.random() : 0.94 + 0.12 * u);
    },
  };
}
const lP = `
  varying vec3 vP;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vP = position;
    vN = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const w6 = `
  uniform float time;
  uniform float alpha;
  uniform vec3 c0;
  uniform vec3 c1;
  uniform vec3 c2;
  uniform vec3 c3;
  varying vec3 vP;
  varying vec3 vN;
  varying vec3 vView;
  ${GLSL_NOISE}
  // de lo más frío (c0) a lo más caliente (c3): fuego, plasma...
  vec3 ramp(float t) {
    vec3 c = mix(c0, c1, smoothstep(0.0, 0.4, t));
    c = mix(c, c2, smoothstep(0.35, 0.72, t));
    return mix(c, c3, smoothstep(0.78, 1.0, t));
  }
  void main() {
    // a lo largo: 1 delante, -1 en la cola; las llamas corren hacia atrás
    float along = clamp(vP.x / 8.0, -1.0, 1.0);
    float n = fbm(vec2(vP.x * 0.22 + time * 9.0, atan(vP.y, vP.z) * 1.6 + vP.x * 0.05));
    float n2 = fbm(vec2(vP.x * 0.45 + time * 14.0, vP.y * 0.3 - vP.z * 0.3));
    // centro más caliente que el borde (visto de frente)
    float core = pow(abs(dot(normalize(vN), normalize(vView))), 1.4);
    float heat = (0.35 + 0.65 * (along * 0.5 + 0.5)) * (0.45 + 0.75 * n) * (0.5 + 0.7 * core) + n2 * 0.15;
    vec3 col = ramp(clamp(heat, 0.0, 1.0));
    // la cola se deshilacha
    float a = smoothstep(0.12, 0.5, heat) * smoothstep(-1.05, -0.35, along + (n - 0.5) * 0.8);
    gl_FragColor = vec4(col, a * alpha);
  }`;
const $S = [
  [0.32, 0.03, 0],
  [1, 0.28, 0.02],
  [1, 0.7, 0.16],
  [1, 0.96, 0.78],
];
const M6 = [
  [0.16, 0.02, 0.32],
  [0.62, 0.1, 0.95],
  [1, 0.42, 0.85],
  [1, 0.93, 1],
];
function y0(t, e, a = 1, o = 1) {
  const shaderMaterial = new ShaderMaterial({
      vertexShader: lP,
      fragmentShader: w6,
      uniforms: {
        time: { value: Math.random() * 10 },
        alpha: { value: 0 },
        ...Object.fromEntries(e.map((r, i) => [`c${i}`, { value: new Vector3(...r) }])),
      },
      transparent: true,
      depthWrite: false,
      blending: qa,
    }),
    mesh = new Mesh(
      Ob("flame", () => new SphereGeometry(8, 16, 10)),
      shaderMaterial,
    );
  mesh.scale.set(2.6 * a, 1.25 * a, 1.25 * a);
  mesh.position.x = -8 * a;
  mesh.frustumCulled = false;
  mesh.renderOrder = 9;
  t.group.add(mesh);
  return {
    animate(r, i) {
      shaderMaterial.uniforms.time.value += r;
      shaderMaterial.uniforms.alpha.value = i * o;
    },
  };
}
const dP = lP;
const cP = `
  uniform float time;
  uniform float alpha;
  uniform float len;
  uniform vec3 deep;
  uniform vec3 pale;
  varying vec3 vP;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(vN);
    // caras planas con una luz fija de arriba (la escena no tiene luces): unas claras y otras más hondas
    float lit = 0.55 + 0.45 * abs(dot(n, normalize(vec3(0.3, 0.9, 0.35))));
    float fres = pow(1.0 - abs(dot(n, normalize(vView))), 2.2);
    vec3 col = mix(deep, pale, lit * lit);
    // reflejo que recorre el cristal de la punta a la cola
    float band = fract(vP.x / len * 0.5 - time * 1.6);
    float glint = 1.0 - smoothstep(0.0, 0.08, abs(band - 0.5));
    col += vec3(1.0) * (fres * 0.8 + glint * 0.55);
    gl_FragColor = vec4(col, alpha * (0.78 + 0.22 * fres + 0.3 * glint));
  }`;
function Vb(t, e, a) {
  const o = [];
  for (let l = 0; l < 6; l++) {
    const d = (l / 6) * Math.PI * 2,
      c = a * (l % 2 ? 0.82 : 1);
    o.push(new Vector3(0, Math.cos(d) * c, Math.sin(d) * c));
  }
  const vector3 = new Vector3(t, 0, 0),
    vector32 = new Vector3(-e, 0, 0),
    r = [];
  for (let l = 0; l < 6; l++) {
    const d = o[l],
      c = o[(l + 1) % 6];
    r.push(...vector3.toArray(), ...c.toArray(), ...d.toArray());
    r.push(...vector32.toArray(), ...d.toArray(), ...c.toArray());
  }
  const bufferGeometry = new BufferGeometry();
  bufferGeometry.setAttribute("position", new Te(r, 3));
  bufferGeometry.computeVertexNormals();
  return bufferGeometry;
}
const C6 = [0.1, 0.38, 0.85];
const A6 = [0.82, 0.96, 1];
function _0(t, e = 1, a = C6, o = A6, s = 2, n = 8) {
  const r = [],
    i = (u) => {
      const shaderMaterial = new ShaderMaterial({
        vertexShader: dP,
        fragmentShader: cP,
        uniforms: {
          time: { value: Math.random() * 10 },
          alpha: { value: 0 },
          len: { value: u },
          deep: { value: new Vector3(...a) },
          pale: { value: new Vector3(...o) },
        },
        transparent: true,
        depthWrite: false,
        side: ua,
      });
      r.push(shaderMaterial);
      return shaderMaterial;
    },
    group = new Group(),
    mesh = new Mesh(
      Ob(`shard${e}`, () => Vb(26 * e, 12 * e, 8 * e)),
      i(38 * e),
    );
  mesh.frustumCulled = false;
  mesh.renderOrder = n;
  group.add(mesh);
  const c = [];
  for (let u = 0; u < s; u++) {
    const mesh2 = new Mesh(
      Ob(`bit${e}`, () => Vb(10 * e, 5 * e, 3.2 * e)),
      i(15 * e),
    );
    mesh2.frustumCulled = false;
    mesh2.renderOrder = n;
    c.push(mesh2);
    t.group.add(mesh2);
  }
  t.group.add(group);
  return {
    animate(u, m) {
      for (const h of r) {
        h.uniforms.time.value += u;
        h.uniforms.alpha.value = m;
      }
      group.rotation.x += u * 9;
      c.forEach((h, p) => {
        const f = t.t * 11 + (p * Math.PI * 2) / c.length;
        h.position.set((-12 - p * 5) * e, Math.cos(f) * 12 * e, Math.sin(f) * 12 * e);
        h.rotation.x = f * 1.5;
      });
    },
  };
}
const E6 = [7310591, 12176127, 16777215];
const P6 = [
  [6, 0, 0.22],
  [3, 1, 0.55],
  [1.3, 2, 1],
];
const k6 = [
  [4, 1, 0.6],
  [1.5, 2, 1],
];
function _h(t, e, a = 4, o = 1, s = true, n = 1) {
  const gfx = new Graphics();
  gfx.blendMode = "add";
  t.g.fxLayer.addChild(gfx);
  const i = [];
  let l = 0,
    d = 0,
    c = null;
  return {
    animate(u, m) {
      const h = t.g,
        position = t.group.position;
      i.unshift({
        x: position.x,
        y: position.z,
        h: position.y - h.world3d.heightAt(position.x, position.z),
      });
      if (i.length > 9) {
        i.pop();
      }
      const f = h.screenPos(i[0].x, i[0].y, i[0].h);
      if (((gfx.alpha = m), (d -= u) > 0 && c)) {
        gfx.position.set(f.x - c.x, f.y - c.y);
        return;
      }
      if (
        ((d = isTouchDevice ? 0.09 : 0.045),
        (l = Math.random() * 1e3),
        gfx.clear(),
        gfx.position.set(0, 0),
        (c = null),
        m <= 0.02)
      )
        return;
      c = f;
      const v = h.pixelScale(position.x, position.z);
      let g = l;
      const b = () => (g = (g * 9301 + 49297) % 233280) / 233280,
        x = (y, M, w) => {
          const C = [];
          for (let E = 0; E < y.length - 1; E++) {
            const A = y[E],
              S = y[E + 1];
            for (let k = 0; k < 3; k++) {
              const q = k / 3;
              C.push({
                x: A.x + (S.x - A.x) * q + (k ? (b() - 0.5) * M : 0),
                y: A.y + (S.y - A.y) * q + (k ? (b() - 0.5) * M : 0),
              });
            }
          }
          C.push(y[y.length - 1]);
          (isTouchDevice ? k6 : P6).forEach(([E, A, S]) => {
            const k = e[A];
            gfx.moveTo(C[0].x, C[0].y);
            for (const q of C.slice(1)) gfx.lineTo(q.x, q.y);
            gfx.stroke({ width: E * v, color: k, alpha: S * w * n, cap: "round", join: "round" });
          });
        };
      for (let y = 0; y < a; y++) {
        const M = b() * Math.PI * 2,
          w = (12 + b() * 14) * o * v,
          C = { x: f.x + Math.cos(M + (b() - 0.5)) * w * 0.5, y: f.y + Math.sin(M + (b() - 0.5)) * w * 0.5 };
        x([f, C, { x: f.x + Math.cos(M) * w, y: f.y + Math.sin(M) * w }], 7 * v, 0.9);
      }
      if (s && i.length > 2) {
        x(
          i.map((y) => h.screenPos(y.x, y.y, y.h)),
          10 * v,
          0.7,
        );
      }
    },
    dispose() {
      gfx.destroy();
    },
  };
}
function T6(t) {
  const e = [
    [16738832, [1, 0.5, 0.12]],
    [3193087, [0.35, 0.8, 1]],
    [10124031, [0.7, 0.6, 1]],
  ].map(([a, o]) => {
    const s = t.glow(a, 22),
      n = t.glow(16777215, 7);
    return { s, c: n, rgb: o };
  });
  return {
    animate(a, o) {
      e.forEach((s, n) => {
        const r = t.t * 13 + (n * Math.PI * 2) / 3;
        t.place(s.s, -2, Math.cos(r) * 16, Math.sin(r) * 16);
        t.place(s.c, -2, Math.cos(r) * 16, Math.sin(r) * 16);
        s.s.a = o;
        s.c.a = o;
      });
    },
    emit(a, o, s) {
      for (const n of e) {
        const r = n.s,
          i = Math.floor(70 * iP() * s + Math.random());
        for (let l = 0; l < i; l++) {
          const d = Math.random();
          t.trail.emit({
            x: r.x - (o.x - a.x) * d,
            y: r.y,
            z: r.z - (o.z - a.z) * d,
            life: randomRange(260, 400),
            s0: 8,
            s1: 2,
            c0: n.rgb,
            c1: n.rgb,
            a0: 0.9,
            drag: 2,
          });
        }
      }
    },
  };
}
function xh(
  t,
  e = 1,
  a = [1, 0.78, 0.35],
  o = [0.75, 0.12, 0.02],
  s = [
    [1, 0.85, 0.5],
    [0.9, 0.25, 0.05],
  ],
) {
  return {
    animate() {},
    emit(n, r, i) {
      const dir = t.dir;
      t.along(n, r, 150 * e, i, (d) =>
        t.trail.emit({
          x: d.x - dir.x * 10 + randomRange(-3, 3),
          y: d.y + randomRange(-3, 3),
          z: d.z - dir.z * 10 + randomRange(-3, 3),
          vx: -dir.x * randomRange(20, 60) + randomRange(-15, 15),
          vy: randomRange(10, 35),
          vz: -dir.z * randomRange(20, 60) + randomRange(-15, 15),
          life: randomRange(170, 280),
          s0: randomRange(14, 19),
          s1: randomRange(5, 9),
          c0: a,
          c1: o,
          a0: 0.75,
          drag: 2,
        }),
      );
      t.along(n, r, 45 * e, i, (d) =>
        t.trail.emit({
          x: d.x + randomRange(-5, 5),
          y: d.y + randomRange(-4, 4),
          z: d.z + randomRange(-5, 5),
          vx: randomRange(-50, 50),
          vy: randomRange(20, 70),
          vz: randomRange(-50, 50),
          life: randomRange(380, 700),
          s0: randomRange(3, 4.5),
          s1: 1.5,
          c0: s[0],
          c1: s[1],
          a0: 1,
          grav: 60,
          drag: 2.5,
        }),
      );
    },
  };
}
function Sh(t, e = 1, a = [0.7, 0.88, 1], o = 0.32, s = false) {
  return {
    animate() {},
    emit(n, r, i) {
      t.along(n, r, 70 * e, i, (l) =>
        t.trail.emit({
          x: l.x + randomRange(-3, 3),
          y: l.y + randomRange(-3, 3),
          z: l.z + randomRange(-3, 3),
          vx: randomRange(-10, 10),
          vy: s ? randomRange(25, 55) : randomRange(-6, 6),
          vz: randomRange(-10, 10),
          life: randomRange(380, 560) * (s ? 1.4 : 1),
          s0: randomRange(9, 13),
          s1: randomRange(22, 30) * (s ? 1.4 : 1) * (isTouchDevice ? 0.65 : 1),
          c0: a,
          c1: [a[0] * 0.7, a[1] * 0.85, a[2]],
          a0: o,
          drag: 3,
        }),
      );
      t.along(n, r, 60 * e, i, (l) =>
        t.trail.emit({
          x: l.x + randomRange(-7, 7),
          y: l.y + randomRange(-6, 6),
          z: l.z + randomRange(-7, 7),
          vx: randomRange(-15, 15),
          vy: randomRange(-5, 10),
          vz: randomRange(-15, 15),
          life: randomRange(380, 700),
          s0: randomRange(3, 4.5),
          s1: 1.2,
          c0: [1, 1, 1],
          c1: [0.6, 0.85, 1],
          a0: 1,
          grav: -45,
          drag: 2,
          twinkle: randomRange(0.02, 0.04),
        }),
      );
    },
  };
}
function wh(t, e = 1, a = [1, 1, 0.9], o = [0.45, 0.6, 1]) {
  return {
    animate() {},
    emit(s, n, r) {
      t.along(s, n, 70 * e, r, (i) =>
        t.trail.emit({
          x: i.x,
          y: i.y,
          z: i.z,
          vx: randomRange(-120, 120),
          vy: randomRange(-40, 90),
          vz: randomRange(-120, 120),
          life: randomRange(140, 280),
          s0: randomRange(3, 4.5),
          s1: 1,
          c0: a,
          c1: o,
          a0: 1,
          grav: -260,
          drag: 3,
        }),
      );
    },
  };
}
const YS = {
  fire: [16773832, 16738842],
  water: [15268095, 10477823],
  wind: [16777215, 9087231],
  "fire+water": [16769216, 16742954],
  "fire+wind": [16773375, 11555071],
  "water+wind": [16777215, 6342911],
  default: [16777215, 14207231],
};
const uP = (t) => ["fire", "water", "wind"].filter((e) => t.includes(e)).join("+");
function z6(t, e) {
  const a = L6(t, e),
    o = rr.v;
  if (o > 0) {
    a.add(_r(a, q6[o], R6[o], 8 + 4 * o, 40 + 16 * o));
  }
  return a;
}
const R6 = [0, 16734778, 16722966, 16715782];
const q6 = [0, 16756890, 16743002, 16730672];
function L6(t, e) {
  const a = uP(e);
  if (isTouchDevice && (ou.get(t.world3d) ?? 0) >= S6) {
    const [o, s] = YS[a] ?? YS.default,
      n = new ei(t, s, 40);
    return n.add(_r(n, o, s, 10, 34));
  }
  switch (a) {
    case "fire": {
      const o = new ei(t, 16742954, 54);
      return o.add(_r(o, 16773832, 16738842, 24, 54, false, 2), y0(o, $S), xh(o));
    }
    case "water": {
      const o = new ei(t, 9427199, 46);
      return o.add(_r(o, 15268095, 10477823, 10, 56, false, 3), _0(o), Sh(o));
    }
    case "wind": {
      const o = new ei(t, 11847935, 50);
      return o.add(_r(o, 16777215, 9087231, 16, 50, true), _h(o, E6), wh(o));
    }
    case "fire+water": {
      const o = new ei(t, 16756858, 56);
      return o.add(
        _0(o, 0.85, [0.04, 0.26, 0.8], [0.5, 0.82, 1], 2, 10),
        y0(o, $S, 1.2, 0.5),
        _r(o, 16769216, 16742954, 8, 64),
        xh(o, 0.6),
        Sh(o, 0.7, [0.95, 0.95, 1], 0.4, true),
      );
    }
    case "fire+wind": {
      const o = new ei(t, 13662975, 58);
      return o.add(
        _r(o, 16773375, 11555071, 22, 62, true, 2),
        y0(o, M6),
        _h(o, [16742954, 16756960, 16777215], 5, 1.15),
        xh(
          o,
          0.7,
          [1, 0.6, 0.95],
          [0.45, 0.08, 0.7],
          [
            [1, 0.8, 1],
            [0.7, 0.2, 1],
          ],
        ),
        wh(o, 0.6, [1, 0.9, 0.7], [1, 0.4, 0.2]),
      );
    }
    case "water+wind": {
      const o = new ei(t, 8380671, 52);
      return o.add(
        _r(o, 16777215, 6342911, 8, 48, true, 3),
        _0(o, 1.15, [0.05, 0.3, 0.75], [0.75, 1, 1]),
        _h(o, [4245759, 11071743, 16777215], 3, 0.85, false, 0.75),
        Sh(o, 0.7),
        wh(o, 0.8, [0.9, 1, 1], [0.3, 0.8, 1]),
      );
    }
    default: {
      const o = new ei(t, 16773344, 60);
      return o.add(
        _r(o, 16777215, 14207231, 10, 34, true),
        T6(o),
        _h(o, [11571455, 15261951, 16777215], 2, 0.8, true, 0.55),
        xh(o, 0.2),
        Sh(o, 0.25),
        wh(o, 0.3),
      );
    }
  }
}

export { ParticleEmitter, Vb, cP, dP, em, l1, oc, randomRange, uP, z6 };
