import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { St } from "../../vendor/pixi/Point.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { By } from "../config/preferencias.js";
import { LA, TILE, Tu_2 as Tu, assets, dD, gp, iD, lD, zu } from "./recursos.js";
import {
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  Gn,
  Group,
  Hy,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Iy,
  Ls_2 as Ls,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  Mr,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Scene,
  ShaderMaterial,
  Te,
  Texture,
  Vector2,
  Vector3,
  Vector4,
  Vp,
  gl_2 as gl,
  hs,
  pl,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { WebGLRenderer } from "../../vendor/three/three.module.js";
import { JH_2 as JH, MS_2 as MS, PE, QH, TE, ZH, cameraRig, dr, wS_2 as wS } from "./camera.js";
import { isTouchDevice } from "./controle-por-toque.js";
import { AN } from "../efeitos/ceu-estrelado.js";
import { LN } from "../efeitos/anel-de-cristais.js";
import { GN_2 as GN, HN, Hb, NN, ON, VN } from "../efeitos/chamas.js";

let OE = null;
ShaderMaterial.prototype.dispose = function () {
  const t = OE;
  if (t) {
    const e =
        this.vertexShader +
        `
//
` +
        this.fragmentShader,
      a = t.keepers.get(e);
    if (a === this) return;
    if (!a && t.keepers.size < VN && t.renderer.properties.get(this).programs !== undefined) {
      t.keepers.set(e, this);
      return;
    }
  }
  ON.call(this);
};
const VE = { value: 1 };
function RS(t) {
  if (t.userData.fxFade || ((t.userData.fxFade = true), !t.transparent)) return;
  const e = t.blending === Iy && t.blendSrc === Hy,
    a = e ? "gl_FragColor *= fxOpacity;" : "gl_FragColor.a *= fxOpacity;",
    o = t.onBeforeCompile.bind(t),
    s = t.customProgramCacheKey.bind(t);
  t.onBeforeCompile = (n, r) => {
    o(n, r);
    n.uniforms.fxOpacity = VE;
    const i = n.fragmentShader.lastIndexOf("}");
    n.fragmentShader = `uniform float fxOpacity;
${n.fragmentShader.slice(0, i)}  ${a}
}`;
  };
  t.customProgramCacheKey = () => `${s()}|fxfade${e ? "-pre" : ""}`;
  t.needsUpdate = true;
}
function UN(t) {
  const e = Math.min(isTouchDevice ? 1.5 : 2, window.devicePixelRatio || 1);
  return t === "high" ? e : t === "mid" ? Math.min(1, e) : 0.75;
}
const Bu = new WeakMap();
class WN {
  constructor() {
    __publicField(this, "refs", []);
    __publicField(this, "has", new WeakSet());
  }
  add(e) {
    if (!this.has.has(e)) {
      this.has.add(e);
      this.refs.push(new WeakRef(e));
    }
  }
}
let ui = null;
function KN(t) {
  if (ui != null) {
    ui.add(t);
  }
}
function $N(t) {
  const e = ui !== t ? ui : null;
  for (const ref of t.refs) {
    const o = ref.deref();
    if (!(!o || (e != null && e.has.has(o)))) {
      o.dispose();
      o.userData.ready = false;
    }
  }
  if (ui === t) {
    ui = null;
  }
}
let Jp = 0;
let nl = null;
const qS = 4;
const YN = 3e4;
function hn(t, e = false) {
  let a = Bu.get(t);
  if (a) {
    if (gp(t)) {
      if (nl) {
        nl.push([t, a]);
      } else {
        ju(t, a);
      }
    }
  } else {
    const o = (a = new Texture(t.resource));
    a.flipY = false;
    a.colorSpace = Mr;
    a.generateMipmaps = false;
    a.minFilter = e ? Ls : hs;
    a.magFilter = e ? Ls : hs;
    a.needsUpdate = true;
    if (gp(t)) {
      o.onUpdate = () => {
        if (o.image !== Tu) {
          o.userData.gen = Jp;
          o.userData.ready = true;
          LA(t);
          o.image = Tu;
        }
      };
    }
    Bu.set(t, a);
    if (gp(t) && zu(t)) {
      o.userData.ready = false;
      if (nl) {
        nl.push([t, a]);
      } else {
        ju(t, a);
      }
    }
  }
  KN(a);
  return a;
}
function UE(t) {
  if (!gp(t) || !zu(t)) return true;
  const e = Bu.get(t);
  return !!e && e.userData.ready === true && e.userData.gen === Jp;
}
function ju(t, e) {
  return zu(t)
    ? UE(t)
      ? Promise.resolve()
      : dD(t).then(
          () => ju(t, e),
          () => {},
        )
    : (t.resource !== Tu && e.image !== t.resource && ((e.image = t.resource), (e.needsUpdate = true)),
      Promise.resolve());
}
const Nb = 12;
const XN = 120;
const Yu = `
  uniform vec3 envTint;
  uniform vec3 fogColor;
  uniform float fogAmount;
  uniform vec3 focus;
  uniform float viewRadius;
  uniform float playerLight;
  uniform float lightRadius;
  uniform float lightBoost;
  uniform float atmosTime;
  uniform vec2 farFog;
  uniform vec3 edgeFog;
  uniform vec4 fireLights[${Nb}];
  varying vec3 vWorld;
  float atHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float atNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(atHash(i), atHash(i + vec2(1.0, 0.0)), u.x), mix(atHash(i + vec2(0.0, 1.0)), atHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  vec3 atmos(vec3 c) {
    c *= envTint;
    float d = distance(vWorld.xz, focus.xz);
    // de noche (o en el barco hundido), luz cálida alrededor del jugador
    float pl = playerLight * pow(max(0.0, 1.0 - d / lightRadius), 2.0);
    c += c * vec3(1.0, 0.82, 0.55) * pl * lightBoost;
    // fuegos del mapa: luz anaranjada alrededor de cada uno, que además abre la niebla
    float fire = 0.0;
    for (int i = 0; i < ${Nb}; i++) {
      vec4 L = fireLights[i];
      if (L.w <= 0.0) continue;
      float k = max(0.0, 1.0 - distance(vWorld.xz, L.xy) / L.z);
      fire += L.w * k * k;
    }
    c += c * vec3(1.0, 0.6, 0.28) * fire;
    // niebla: más densa hacia los bordes de la vista, en bancos que se mueven con el viento y en las zonas bajas
    vec2 q = vWorld.xz;
    float n = atNoise(q / 900.0 + vec2(atmosTime * 0.020, atmosTime * 0.011)) * 0.65 + atNoise(q / 320.0 - vec2(atmosTime * 0.035, -atmosTime * 0.02)) * 0.35;
    float radial = smoothstep(viewRadius * 0.25, viewRadius * 1.1, d);
    float low = 1.0 - clamp((vWorld.y - focus.y + 40.0) / 260.0, 0.0, 0.6);
    float f = fogAmount * clamp(radial * 0.7 + (n - 0.35) * 0.9 + 0.1, 0.0, 1.0) * low;
    f = clamp(f, 0.0, 0.92) * (1.0 - min(0.75, fire * 0.45));
    // tercera persona: a lo lejos todo se funde con la niebla (no se ve el borde del mapa ni el horizonte vacío)
    if (farFog.y > 0.0) {
      float end = farFog.y * mix(1.0, 0.55, fogAmount);
      float far = smoothstep(farFog.x, end, d);
      f = max(f, far * far * (3.0 - 2.0 * far));
    }
    // mapa recortado: hacia el borde todo se funde con la niebla (y el fondo es de su color: no se ve dónde acaba)
    if (edgeFog.z > 0.0) {
      vec2 e = min(vWorld.xz, edgeFog.xy - vWorld.xz);
      f = max(f, 1.0 - smoothstep(0.0, edgeFog.z, min(e.x, e.y)));
    }
    return mix(c, fogColor, f);
  }`;
const LS = 30;
const JN = 1;
const QN = `
  uniform vec2 mapSize;
  attribute vec2 uvNext;
  varying vec2 vUv;
  varying vec2 vUvNext;
  varying vec2 vL;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vUvNext = uvNext;
    vL = position.xz / mapSize;
    vWorld = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const ZN = `
  ${Yu}
  uniform sampler2D atlas;
  uniform sampler2D shadowMap;
  uniform sampler2D lightMap;
  uniform vec3 groundLight;
  // cambio de tema del suelo (setGroundTheme): un frente que se abre desde themeOrigin con borde de runas brillante
  uniform vec3 themeWave; // x, z del origen y radio del frente (px); radio < 0 = sin cambio en marcha
  uniform vec3 themeGlow;
  varying vec2 vUv;
  varying vec2 vUvNext;
  varying vec2 vL;
  void main() {
    vec3 c = texture2D(atlas, vUv).rgb;
    vec3 glow = vec3(0.0);
    if (themeWave.z >= 0.0) {
      float n = atNoise(vWorld.xz * 0.012) * 180.0 + atNoise(vWorld.xz * 0.05) * 50.0;
      float d = distance(vWorld.xz, themeWave.xy) + n - themeWave.z;
      if (d < 0.0) c = texture2D(atlas, vUvNext).rgb;
      // borde fino y con chispas: runas que se encienden al paso del frente
      float edge = 1.0 - smoothstep(0.0, 42.0, abs(d));
      float spark = 0.55 + 0.45 * atNoise(vWorld.xz * 0.09 + themeWave.z * 0.01);
      glow = themeGlow * edge * edge * spark * 0.95;
    }
    c *= groundLight;
    float s = texture2D(shadowMap, vL).r;
    vec3 l = texture2D(lightMap, vL).rgb;
    gl_FragColor = vec4(atmos(c * s + l * 0.6) + glow, 1.0);
  }`;
const eG = `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vN = normalize(normal);
    vWorld = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const aG = `
  ${Yu}
  uniform sampler2D map;
  uniform vec3 lightDir;
  uniform vec3 ambient;
  uniform vec3 diffuse;
  varying vec2 vUv;
  varying vec3 vN;
  void main() {
    vec4 t = texture2D(map, vUv);
    if (t.a < 0.5) discard;
    float d = abs(dot(normalize(vN), lightDir));
    vec3 c = t.rgb * min(vec3(1.0), ambient + diffuse * d * 0.85);
    gl_FragColor = vec4(atmos(c), 1.0);
  }`;
const tG = `
  uniform float time;
  uniform float waveHeight;
  uniform float wavePitch;
  uniform float waveSpeed;
  attribute float depth;
  varying vec2 vW;
  varying vec3 vWorld;
  varying float vDepth;
  void main() {
    vec3 p = position;
    vDepth = depth;
    float cell = 64.0;
    p.y += sin((p.x / cell + p.z / cell) * wavePitch * 0.1 + time * waveSpeed) * waveHeight;
    vW = p.xz;
    vWorld = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;
const oG = `
  ${Yu}
  uniform sampler2D map;
  uniform float tile;
  uniform float alpha;
  varying vec2 vW;
  varying float vDepth;
  void main() {
    // la orilla en pendiente (agua con shore): se desvanece donde el agua es poco honda y no se pinta donde el suelo
    // queda por encima; en el resto, vDepth es grande
    if (vDepth <= 0.0) discard;
    vec3 c = texture2D(map, vW / tile).rgb;
    gl_FragColor = vec4(atmos(c), alpha * smoothstep(0.0, 1.5, vDepth));
  }`;
const sG = `
  attribute vec3 iCenter;
  attribute vec4 iRect;   // desplazamiento (x, y) y tamaño (w, h) en píxeles de pantalla; y hacia abajo
  attribute vec4 iUv;     // u0, v0, u1, v1
  attribute vec4 iColor;  // tinte y alfa
  attribute float iBias;  // empuje hacia la cámara para ordenar capas del mismo personaje
  uniform vec3 camRight;
  uniform vec3 camUp;
  uniform vec3 camBack;
  varying vec2 vUv;
  varying vec4 vColor;
  varying vec3 vWorld;
  void main() {
    vec2 c = position.xy;
    vec2 px = iRect.xy + c * iRect.zw;
    vec3 wp = iCenter + camRight * px.x - camUp * px.y + camBack * iBias;
    vUv = mix(iUv.xy, iUv.zw, c);
    vColor = iColor;
    vWorld = iCenter;
    gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  }`;
const nG = `
  ${Yu}
  uniform sampler2D map;
  varying vec2 vUv;
  varying vec4 vColor;
  void main() {
    vec4 t = texture2D(map, vUv);
    if (t.a < 0.08) discard;
    gl_FragColor = vec4(atmos(t.rgb * vColor.rgb), t.a * vColor.a);
  }`;
const rG = `
  uniform sampler2D map;
  varying vec2 vUv;
  varying vec4 vColor;
  void main() {
    vec4 t = texture2D(map, vUv);
    if (t.a < 0.08) discard;
    float l = dot(t.rgb, vec3(0.299, 0.587, 0.114));
    gl_FragColor = vec4(vColor.rgb * (0.45 + 0.9 * l), t.a * vColor.a);
  }`;
const iG = ["iCenter", "iRect", "iUv", "iColor", "iBias"];
function s1(t) {
  t.ghost = true;
  return t;
}
class lG {
  constructor(e, a, o = false, s = false) {
    __publicField(this, "mesh");
    __publicField(this, "geo");
    __publicField(this, "cap", 0);
    __publicField(this, "count", 0);
    __publicField(this, "lastUsed", performance.now());
    __publicField(this, "center");
    __publicField(this, "rect");
    __publicField(this, "uv");
    __publicField(this, "color");
    __publicField(this, "bias");
    const planeGeometry = new PlaneGeometry(1, 1);
    this.geo = new InstancedBufferGeometry();
    this.geo.setAttribute("position", new Te([0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0], 3));
    this.geo.setIndex([0, 2, 1, 1, 2, 3]);
    planeGeometry.dispose();
    this.grow(64);
    const shaderMaterial = new ShaderMaterial({
      vertexShader: sG,
      fragmentShader: o ? rG : nG,
      uniforms: { ...a, map: { value: e } },
      transparent: true,
      depthWrite: !o && !s,
      blending: o ? qa : Gn,
      side: ua,
    });
    this.mesh = new Mesh(this.geo, shaderMaterial);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = o ? 3 : s ? 2.5 : 2;
  }
  grow(e) {
    const a = { c: this.center, r: this.rect, u: this.uv, k: this.color, b: this.bias };
    this.cap = e;
    this.center = new Float32Array(e * 3);
    this.rect = new Float32Array(e * 4);
    this.uv = new Float32Array(e * 4);
    this.color = new Float32Array(e * 4);
    this.bias = new Float32Array(e);
    if (a.c) {
      this.center.set(a.c);
      this.rect.set(a.r);
      this.uv.set(a.u);
      this.color.set(a.k);
      this.bias.set(a.b);
    }
    this.geo.setAttribute("iCenter", new InstancedBufferAttribute(this.center, 3));
    this.geo.setAttribute("iRect", new InstancedBufferAttribute(this.rect, 4));
    this.geo.setAttribute("iUv", new InstancedBufferAttribute(this.uv, 4));
    this.geo.setAttribute("iColor", new InstancedBufferAttribute(this.color, 4));
    this.geo.setAttribute("iBias", new InstancedBufferAttribute(this.bias, 1));
    WE(this.geo);
  }
  push(e, a, o, s, n, r, i, l, d, c, u, m, h, p) {
    if (this.count >= this.cap) {
      this.grow(this.cap * 2);
    }
    const f = this.count++,
      v = f * 3,
      center = this.center;
    center[v] = e;
    center[v + 1] = a;
    center[v + 2] = o;
    const b = f * 4,
      rect = this.rect;
    rect[b] = s;
    rect[b + 1] = n;
    rect[b + 2] = r;
    rect[b + 3] = i;
    const y = this.uv;
    y[b] = l;
    y[b + 1] = d;
    y[b + 2] = c;
    y[b + 3] = u;
    const color = this.color;
    color[b] = ((m >> 16) & 255) / 255;
    color[b + 1] = ((m >> 8) & 255) / 255;
    color[b + 2] = (m & 255) / 255;
    color[b + 3] = h;
    this.bias[f] = p;
  }
  flush() {
    for (const e of iG) this.geo.getAttribute(e).needsUpdate = true;
    this.geo.instanceCount = this.count;
    this.mesh.visible = this.count > 0;
    if (this.count > 0) {
      this.lastUsed = performance.now();
    }
  }
  dispose() {
    this.geo.dispose();
    this.mesh.material.dispose();
  }
}
function WE(t) {
  t._maxInstanceCount = undefined;
}
const dG = `
  attribute vec3 iCenter;
  attribute vec2 iSize;
  attribute vec4 iColor;
  varying vec2 vUv;
  varying vec4 vColor;
  void main() {
    vUv = position.xy;
    vColor = iColor;
    vec3 wp = iCenter + vec3((position.x - 0.5) * 2.0 * iSize.x, 0.0, (position.y - 0.5) * 2.0 * iSize.y);
    gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  }`;
const cG = `
  varying vec2 vUv;
  varying vec4 vColor;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = smoothstep(1.0, 0.55, d);
    if (a <= 0.0) discard;
    gl_FragColor = vec4(vColor.rgb, vColor.a * a);
  }`;
class DS {
  constructor(e) {
    __publicField(this, "mesh");
    __publicField(this, "geo", new InstancedBufferGeometry());
    __publicField(this, "cap", 0);
    __publicField(this, "count", 0);
    __publicField(this, "center");
    __publicField(this, "size");
    __publicField(this, "color");
    this.geo.setAttribute("position", new Te([0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0], 3));
    this.geo.setIndex([0, 2, 1, 1, 2, 3]);
    this.grow(128);
    const shaderMaterial = new ShaderMaterial({
      vertexShader: dG,
      fragmentShader: cG,
      transparent: true,
      depthWrite: false,
      side: ua,
      blending: e ? qa : Gn,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this.mesh = new Mesh(this.geo, shaderMaterial);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
  }
  grow(e) {
    const a = { c: this.center, s: this.size, k: this.color };
    this.cap = e;
    this.center = new Float32Array(e * 3);
    this.size = new Float32Array(e * 2);
    this.color = new Float32Array(e * 4);
    if (a.c) {
      this.center.set(a.c);
      this.size.set(a.s);
      this.color.set(a.k);
    }
    this.geo.setAttribute("iCenter", new InstancedBufferAttribute(this.center, 3));
    this.geo.setAttribute("iSize", new InstancedBufferAttribute(this.size, 2));
    this.geo.setAttribute("iColor", new InstancedBufferAttribute(this.color, 4));
    WE(this.geo);
  }
  push(e, a, o, s, n, r, i) {
    if (this.count >= this.cap) {
      this.grow(this.cap * 2);
    }
    const l = this.count++;
    this.center.set([e, a, o], l * 3);
    this.size.set([s, n], l * 2);
    this.color.set([((r >> 16) & 255) / 255, ((r >> 8) & 255) / 255, (r & 255) / 255, i], l * 4);
  }
  flush() {
    for (const e of ["iCenter", "iSize", "iColor"]) this.geo.getAttribute(e).needsUpdate = true;
    this.geo.instanceCount = this.count;
    this.mesh.visible = this.count > 0;
  }
  dispose() {
    this.geo.dispose();
    this.mesh.material.dispose();
  }
}
class uG {
  constructor(e, a = true) {
    __publicField(this, "x", 0);
    __publicField(this, "y", 0);
    __publicField(this, "size", 64);
    __publicField(this, "sizeY", NaN);
    __publicField(this, "rotation", 0);
    __publicField(this, "alpha", 1);
    __publicField(this, "tint", 16777215);
    __publicField(this, "visible", true);
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "disposed", false);
    const planeGeometry = new PlaneGeometry(1, 1);
    planeGeometry.rotateX(-Math.PI / 2);
    this.mat = new MeshBasicMaterial({
      map: hn(e.source, true),
      transparent: true,
      depthWrite: false,
      side: ua,
      blending: a ? qa : Gn,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    this.mesh = new Mesh(planeGeometry, this.mat);
    this.mesh.renderOrder = 1;
    this.mesh.frustumCulled = false;
  }
  place(e) {
    this.mesh.visible = this.visible && this.alpha > 0.01;
    this.mesh.position.set(this.x, e + 1.5, this.y);
    this.mesh.rotation.y = -this.rotation;
    this.mesh.scale.set(this.size, 1, Number.isNaN(this.sizeY) ? this.size : this.sizeY);
    this.mat.opacity = Math.min(1, this.alpha);
    this.mat.color.setHex(this.tint);
  }
  dispose() {
    this.disposed = true;
  }
  free() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}
const KE = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const mG = `
  uniform int shape;
  uniform vec2 dims;
  uniform vec2 quad;
  uniform float halfAngle;
  uniform float progress;
  uniform float opacity;
  uniform float flash;
  uniform float time;
  uniform vec3 tint;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * quad;
    float d;
    float front;
    float R = dims.x * 0.5;
    if (shape == 0) {
      float r = length(p);
      d = r - R;
      front = r - R * progress;
    } else if (shape == 3) {
      // anillo (donut): halfAngle es el radio interior en fracción del exterior; se llena de dentro afuera
      float r = length(p);
      float Ri = R * halfAngle;
      d = max(r - R, Ri - r);
      front = r - (Ri + (R - Ri) * progress);
    } else if (shape == 1) {
      float r = length(p);
      float a = abs(atan(p.y, p.x));
      d = max(r - R, r * sin(clamp(a - halfAngle, -1.5, 1.5)));
      front = r - R * progress;
    } else {
      vec2 q = abs(p) - dims * 0.5;
      d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
      front = (p.x + dims.x * 0.5) - dims.x * progress;
    }
    float aa = max(fwidth(d), 0.001);
    float inside = 1.0 - smoothstep(-aa, aa, d);
    // borde: línea fina nítida + halo a ambos lados
    float line = 1.0 - smoothstep(0.6, 0.6 + aa * 1.5, abs(d));
    float glow = exp(-abs(d) / 7.0);
    // relleno: tenue en el centro, más vivo cerca del borde, con un leve latido
    float body = inside * (0.07 + 0.16 * smoothstep(-R * 0.6, 0.0, d)) * (0.9 + 0.1 * sin(time * 9.0));
    // parte ya llenada y su frente brillante
    float faa = max(fwidth(front), 0.001);
    float filled = inside * (1.0 - smoothstep(-faa, faa, front));
    float frontGlow = inside * exp(-abs(front) / 5.0) * step(0.001, progress) * step(progress, 0.999);
    float a = body + filled * 0.2 + line * 0.9 + glow * 0.32 + frontGlow * 0.55 + flash * inside * 0.6;
    vec3 red = tint;
    vec3 hot = mix(tint, vec3(1.0), 0.6);
    vec3 col = mix(red, hot, clamp(line * 0.55 + frontGlow * 0.7 + flash, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0) * opacity);
  }
`;
const hG = 120;
class FS {
  constructor(e, a = 0) {
    __publicField(this, "x", 0);
    __publicField(this, "y", 0);
    __publicField(this, "rotation", 0);
    __publicField(this, "w", 64);
    __publicField(this, "h", 64);
    __publicField(this, "progress", 0);
    __publicField(this, "alpha", 1);
    __publicField(this, "flash", 0);
    __publicField(this, "visible", true);
    __publicField(this, "disposed", false);
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "born", performance.now());
    __publicField(this, "floor");
    const planeGeometry = new PlaneGeometry(1, 1);
    planeGeometry.rotateX(-Math.PI / 2);
    this.mat = new ShaderMaterial({
      vertexShader: KE,
      fragmentShader: mG,
      uniforms: {
        shape: { value: e === "circle" ? 0 : e === "cone" ? 1 : e === "ring" ? 3 : 2 },
        dims: { value: new Vector2(64, 64) },
        quad: { value: new Vector2(64, 64) },
        halfAngle: { value: a },
        progress: { value: 0 },
        opacity: { value: 1 },
        flash: { value: 0 },
        time: { value: 0 },
        tint: { value: new Vector3(1, 0.18, 0.1) },
      },
      transparent: true,
      depthWrite: false,
      side: ua,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    this.mesh = new Mesh(planeGeometry, this.mat);
    this.mesh.renderOrder = 1;
    this.mesh.frustumCulled = false;
  }
  get size() {
    return Math.max(this.w, this.h);
  }
  place(e) {
    this.mesh.visible = this.visible && this.alpha > 0.01;
    this.mesh.position.set(this.x, e + 1.5, this.y);
    this.mesh.rotation.y = -this.rotation;
    const a = 16;
    this.mesh.scale.set(this.w + a, 1, this.h + a);
    const uniforms = this.mat.uniforms;
    uniforms.dims.value.set(this.w, this.h);
    uniforms.quad.value.set(this.w + a, this.h + a);
    uniforms.progress.value = this.progress;
    uniforms.opacity.value = Math.min(1, this.alpha);
    uniforms.flash.value = this.flash;
    uniforms.time.value = (performance.now() - this.born) / 1e3;
  }
  setTint(e, a, o) {
    this.mat.uniforms.tint.value.set(e, a, o);
  }
  dispose() {
    this.disposed = true;
  }
  free() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}
const pG = `
  uniform int shape;
  uniform vec2 quad;
  uniform float outer;
  uniform float inner;
  uniform float halfAngle;
  uniform float progress;
  uniform float time;
  varying vec2 vUv;
  float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float wNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(wHash(i), wHash(i + vec2(1.0, 0.0)), u.x), mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  void main() {
    vec2 p = (vUv - 0.5) * quad;
    float r = length(p);
    float a = abs(atan(p.y, p.x));
    // dentro de la zona, con bordes suaves
    float edge = smoothstep(inner - 6.0, inner + 2.0, r) * (1.0 - smoothstep(outer - 2.0, outer + 6.0, r));
    if (shape == 1) edge *= 1.0 - smoothstep(halfAngle - 0.04, halfAngle + 0.02, a);
    if (edge <= 0.0) discard;
    float k = 1.0 - pow(1.0 - progress, 2.0);
    float crest = mix(inner, outer, k);
    // la cresta se ondula con ruido para no ser un arco perfecto
    float wob = (wNoise(vec2(a * 9.0, time * 2.0)) - 0.5) * 14.0;
    float dc = r - crest - wob;
    float foam = exp(-abs(dc) / 7.0) * (0.75 + 0.25 * wNoise(p * 0.15 + time * 3.0));
    // estela: agua detrás de la cresta, más clara cerca de ella
    float wake = dc < 0.0 ? exp(dc / (0.4 * (outer - inner) + 24.0)) : 0.0;
    float ripple = 0.5 + 0.5 * sin(r * 0.09 - time * 7.0 + wNoise(p * 0.04) * 4.0);
    vec3 deep = vec3(0.04, 0.22, 0.32);
    vec3 light = vec3(0.36, 0.74, 0.9);
    vec3 col = mix(deep, light, ripple * 0.6 + wake * 0.4);
    col = mix(col, vec3(0.92, 0.97, 1.0), clamp(foam * 1.3, 0.0, 1.0));
    float fade = 1.0 - smoothstep(0.7, 1.0, progress);
    float alpha = edge * clamp(wake * 0.85 + foam * 0.95, 0.0, 1.0) * fade;
    gl_FragColor = vec4(col, alpha);
  }
`;
const fG = `
  attribute vec2 prof;   // sección: desplazamiento radial (en grosores) y altura (0..1)
  attribute float ang;   // ángulo en el suelo (0 = +x)
  attribute float along; // 0..1 a lo largo del arco (para apagar los extremos del cono)
  uniform float crest;
  uniform float thick;
  uniform float height;
  uniform float time;
  varying vec2 vProf;
  varying float vAlong;
  varying float vAng;
  void main() {
    // la cresta se ondula a lo largo del arco y con el tiempo, como agua de verdad
    float wob = sin(ang * 7.0 + time * 4.0) * 0.09 + sin(ang * 13.0 - time * 6.0) * 0.05;
    float r = crest + prof.x * thick * (1.0 + wob * 0.5);
    float y = prof.y * height * (1.0 + wob);
    vProf = prof;
    vAlong = along;
    vAng = ang;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(cos(ang) * r, y, sin(ang) * r, 1.0);
  }
`;
const gG = `
  uniform float time;
  uniform float fade;
  uniform float arc;
  varying vec2 vProf;
  varying float vAlong;
  varying float vAng;
  float nHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float nNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(nHash(i), nHash(i + vec2(1.0, 0.0)), u.x), mix(nHash(i + vec2(0.0, 1.0)), nHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  void main() {
    float h = vProf.y;
    float front = smoothstep(0.0, 0.6, vProf.x);
    // agua revuelta que sube por la cara de la ola (ruido, no franjas regulares)
    vec2 q = vec2(vAng * 26.0, h * 5.0 - time * 2.6);
    float streak = nNoise(q) * 0.65 + nNoise(q * 2.3 + 7.0) * 0.35;
    vec3 deep = vec3(0.03, 0.2, 0.3);
    vec3 light = vec3(0.3, 0.72, 0.88);
    vec3 col = mix(deep, light, clamp(h * 0.75 + (streak - 0.5) * 0.5, 0.0, 1.0));
    // espuma en la cresta y en el labio, con algo de ruido
    float foam = smoothstep(0.72, 0.95, h) + front * smoothstep(0.4, 0.8, h) * 0.8;
    foam *= 0.6 + 0.6 * nNoise(vec2(vAng * 60.0, h * 8.0 - time * 5.0));
    col = mix(col, vec3(0.94, 0.98, 1.0), clamp(foam, 0.0, 1.0));
    // en los extremos del cono se deshace
    float ends = arc > 0.5 ? smoothstep(0.0, 0.1, vAlong) * smoothstep(1.0, 0.9, vAlong) : 1.0;
    float a = (0.55 + 0.35 * h + foam * 0.3) * smoothstep(0.0, 0.12, h + 0.02) * ends * fade;
    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
  }
`;
const BS = [
  [-1.2, 0],
  [-0.9, 0.12],
  [-0.6, 0.32],
  [-0.3, 0.58],
  [-0.05, 0.84],
  [0.15, 1],
  [0.32, 1.02],
  [0.46, 0.94],
  [0.55, 0.8],
  [0.58, 0.64],
  [0.52, 0.5],
];
let ch = null;
function vG() {
  if (ch) return ch;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  radialGradient.addColorStop(0, "rgba(255,255,255,1)");
  radialGradient.addColorStop(0.35, "rgba(230,246,255,0.85)");
  radialGradient.addColorStop(1, "rgba(200,235,255,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 32, 32);
  ch = dr(new CanvasTexture(canvas));
  return ch;
}
const bG = 760;
class yG {
  constructor(e) {
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "age", 0);
    __publicField(this, "drops", []);
    __publicField(this, "spray");
    this.o = e;
    const a = e.shape === "cone",
      o = a ? (e.angle ?? 0) - (e.half ?? 0) : 0,
      s = a ? 2 * (e.half ?? 0) : Math.PI * 2,
      n = Math.max(10, Math.ceil(s / (Math.PI / 48))),
      r = [],
      i = [],
      l = [],
      d = [];
    for (let f = 0; f <= n; f++)
      for (const [v, g] of BS) {
        r.push(v, g);
        i.push(o + (s * f) / n);
        l.push(f / n);
        d.push(0, 0, 0);
      }
    const c = [],
      len = BS.length;
    for (let f = 0; f < n; f++)
      for (let v = 0; v < len - 1; v++) {
        const g = f * len + v,
          b = (f + 1) * len + v;
        c.push(g, b, g + 1, g + 1, b, b + 1);
      }
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Te(d, 3));
    bufferGeometry.setAttribute("prof", new Te(r, 2));
    bufferGeometry.setAttribute("ang", new Te(i, 1));
    bufferGeometry.setAttribute("along", new Te(l, 1));
    bufferGeometry.setIndex(c);
    this.mat = new ShaderMaterial({
      vertexShader: fG,
      fragmentShader: gG,
      uniforms: {
        crest: { value: 0 },
        thick: { value: Math.max(26, Math.min(60, (e.outer - (e.inner ?? 0)) * 0.3)) },
        height: { value: 0 },
        time: { value: Math.random() * 10 },
        fade: { value: 1 },
        arc: { value: a ? 1 : 0 },
      },
      transparent: true,
      depthWrite: false,
      side: ua,
    });
    this.mesh = new Mesh(bufferGeometry, this.mat);
    this.mesh.renderOrder = 4;
    this.mesh.frustumCulled = false;
    const h = Math.round(Math.max(90, (380 * s) / (Math.PI * 2)));
    for (let f = 0; f < h; f++)
      this.drops.push({
        a: o + Math.random() * s,
        t0: Math.random() * e.duration * 0.72,
        life: 450 + Math.random() * 450,
        vr: 40 + Math.random() * 150,
        vy: 120 + Math.random() * 200,
        r0: 0,
        y0: 0,
        born: false,
      });
    const bufferGeometry2 = new BufferGeometry();
    bufferGeometry2.setAttribute("position", new Te(new Float32Array(h * 3), 3));
    bufferGeometry2.setAttribute("color", new Te(new Float32Array(h * 3), 3));
    this.spray = new Points(
      bufferGeometry2,
      new PointsMaterial({
        size: 15,
        map: vG(),
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: qa,
        sizeAttenuation: true,
      }),
    );
    this.spray.renderOrder = 5;
    this.spray.frustumCulled = false;
    this.mesh.add(this.spray);
  }
  update(e) {
    const a = this.o;
    this.age += e * 1e3;
    const o = Math.min(1, this.age / a.duration),
      uniforms = this.mat.uniforms,
      n = 1 - Math.pow(1 - o, 2);
    uniforms.crest.value = Math.max((a.inner ?? 0) + 18, (a.inner ?? 0) + (a.outer - (a.inner ?? 0)) * n);
    const height = a.height ?? 70;
    uniforms.height.value = height * Math.min(1, o / 0.18) * (1 - 0.6 * Math.max(0, (o - 0.65) / 0.35));
    uniforms.fade.value = 1 - Math.max(0, (o - 0.75) / 0.25);
    uniforms.time.value += e;
    const attribute = this.spray.geometry.getAttribute("position"),
      attribute2 = this.spray.geometry.getAttribute("color");
    this.drops.forEach((drop, c) => {
      const u = this.age - drop.t0;
      if (u < 0 || u > drop.life) {
        attribute2.setXYZ(c, 0, 0, 0);
        return;
      }
      if (!drop.born) {
        drop.born = true;
        drop.r0 = uniforms.crest.value + (Math.random() - 0.3) * 14;
        drop.y0 = uniforms.height.value * (0.55 + Math.random() * 0.45);
      }
      const m = u / 1e3,
        h = drop.r0 + drop.vr * m,
        p = Math.max(0, drop.y0 + drop.vy * m - 0.5 * bG * m * m);
      attribute.setXYZ(c, Math.cos(drop.a) * h, p, Math.sin(drop.a) * h);
      const f = Math.pow(1 - u / drop.life, 1.3) * (p > 0 ? 1 : 0.4);
      attribute2.setXYZ(c, 0.95 * f, 1 * f, 1 * f);
    });
    attribute.needsUpdate = true;
    attribute2.needsUpdate = true;
    return this.age >= a.duration;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
    this.spray.geometry.dispose();
    this.spray.material.dispose();
  }
}
class _G {
  constructor(e) {
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "age", 0);
    __publicField(this, "duration");
    this.duration = e.duration;
    const a = 2 * e.outer + 24,
      planeGeometry = new PlaneGeometry(a, a);
    planeGeometry.rotateX(-Math.PI / 2);
    this.mat = new ShaderMaterial({
      vertexShader: KE,
      fragmentShader: pG,
      uniforms: {
        shape: { value: e.shape === "cone" ? 1 : 0 },
        quad: { value: new Vector2(a, a) },
        outer: { value: e.outer },
        inner: { value: e.inner ?? 0 },
        halfAngle: { value: e.half ?? Math.PI },
        progress: { value: 0 },
        time: { value: Math.random() * 10 },
      },
      transparent: true,
      depthWrite: false,
      side: ua,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });
    this.mesh = new Mesh(planeGeometry, this.mat);
    this.mesh.rotation.y = -(e.angle ?? 0);
    this.mesh.renderOrder = 2;
    this.mesh.frustumCulled = false;
  }
  update(e) {
    this.age += e * 1e3;
    this.mat.uniforms.progress.value = Math.min(1, this.age / this.duration);
    this.mat.uniforms.time.value += e;
    return this.age >= this.duration;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}
class xG {
  constructor(e) {
    __publicField(this, "mesh");
    __publicField(this, "mat");
    __publicField(this, "age", 0);
    __publicField(this, "opts");
    this.opts = e;
    const cylinderGeometry = new CylinderGeometry(
      Math.max(0.5, e.top),
      Math.max(0.5, e.bottom),
      Math.max(1, e.height),
      36,
      1,
      true,
    );
    cylinderGeometry.translate(0, Math.max(1, e.height) / 2, 0);
    const o = cylinderGeometry.attributes.uv;
    for (let n = 0; n < o.count; n++) o.setY(n, 1 - o.getY(n));
    const color = e.color ?? [1, 1, 1];
    this.mat = new MeshBasicMaterial({
      map: hn(e.texture.source, true),
      color: new Color(color[0], color[1], color[2]),
      transparent: true,
      opacity: 0,
      blending: qa,
      depthWrite: false,
      side: ua,
    });
    this.mesh = new Mesh(cylinderGeometry, this.mat);
    this.mesh.renderOrder = 3;
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
  }
  update(e, a) {
    const opts = this.opts;
    this.age += e * 1e3;
    const s = this.age - (opts.delay ?? 0);
    if (s < 0) return false;
    const n = Math.min(1, s / opts.duration);
    if (opts.follow) {
      const d = opts.follow();
      this.mesh.position.copy(a(d.x, d.y));
    }
    this.mesh.visible = true;
    const animation = opts.animation ?? 0,
      i = Math.min(1, n * 2.2);
    this.mesh.scale.set(
      animation === 2 ? i : animation === 4 ? 0.5 + 0.5 * i : 1,
      animation === 1 ? i : 1,
      animation === 2 ? i : animation === 4 ? 0.5 + 0.5 * i : 1,
    );
    if (opts.rotate) {
      this.mesh.rotation.y += e * 2.4;
    }
    const alpha = opts.alpha ?? 1;
    this.mat.opacity = opts.fade
      ? alpha * (n < 0.15 ? n / 0.15 : 1 - (n - 0.15) / 0.85)
      : alpha * (n > 0.85 ? (1 - n) / 0.15 : 1);
    return n >= 1;
  }
  dispose() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}
const SG = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const wG = `
  uniform vec3 color;
  uniform float alpha;
  uniform float time;
  varying vec2 vUv;
  void main() {
    // intenso abajo y desvanecido hacia arriba, con un pulso suave y un brillo que sube
    float fade = pow(1.0 - vUv.y, 1.6);
    float pulse = 0.82 + 0.18 * sin(time * 3.0);
    float rise = 0.25 * smoothstep(0.0, 0.15, fract(vUv.y * 1.5 - time * 0.6)) * (1.0 - smoothstep(0.15, 0.3, fract(vUv.y * 1.5 - time * 0.6)));
    float k = fade * pulse + rise * fade;
    gl_FragColor = vec4(color * k * alpha, k * alpha);
  }`;
class MG {
  constructor(e) {
    __publicField(this, "group", new Group());
    __publicField(this, "mats", []);
    __publicField(this, "age", 0);
    const color = new Color(e);
    for (const [o, s, n, r] of [
      [16, 200, 0.55, false],
      [4.5, 260, 0.6, true],
    ]) {
      const cylinderGeometry = new CylinderGeometry(o, o, s, 20, 1, true);
      cylinderGeometry.translate(0, s / 2, 0);
      const shaderMaterial = new ShaderMaterial({
        vertexShader: SG,
        fragmentShader: wG,
        uniforms: { color: { value: color }, alpha: { value: n }, time: { value: Math.random() * 10 } },
        transparent: true,
        depthWrite: false,
        blending: r ? qa : Iy,
        blendSrc: Hy,
        blendDst: Vp,
        side: ua,
      });
      shaderMaterial.userData.alpha = n;
      this.mats.push(shaderMaterial);
      const mesh = new Mesh(cylinderGeometry, shaderMaterial);
      mesh.frustumCulled = false;
      mesh.renderOrder = 3;
      this.group.add(mesh);
    }
  }
  update(e) {
    this.age += e;
    const a = Math.min(1, this.age / 0.35);
    this.group.scale.set(1 + (1 - a) * 1.5, a, 1 + (1 - a) * 1.5);
    const o = this.age < 0.35 ? 1.6 - a * 0.6 : 1;
    for (const mat of this.mats) {
      mat.uniforms.time.value += e;
      mat.uniforms.alpha.value = mat.userData.alpha * o;
    }
  }
  dispose() {
    for (const child of this.group.children) child.geometry.dispose();
    for (const mat of this.mats) mat.dispose();
  }
}
function Er(t, e, a = 0, o = 0.35) {
  t.decal = { kind: e, color: a, alpha: o };
  return t;
}
const CG = 0.75;
class rX {
  constructor(e, a) {
    __publicField(this, "textures", (ui = new WN()));
    __publicField(this, "renderer");
    __publicField(this, "scene", new Scene());
    __publicField(this, "hanging", new Group());
    __publicField(this, "perspective", new PerspectiveCamera(45, 1, 4, 3e4));
    __publicField(this, "tmpV", new Vector3());
    __publicField(this, "fwd", new Vector3());
    __publicField(this, "map");
    __publicField(this, "hScale");
    __publicField(this, "batches", new Map());
    __publicField(this, "ghostBatches", new Map());
    __publicField(this, "softBatches", new Map());
    __publicField(this, "allBatches", [this.batches, this.softBatches, this.ghostBatches]);
    __publicField(this, "shadows", new DS(false));
    __publicField(this, "glows", new DS(true));
    __publicField(this, "shared");
    __publicField(this, "atmos", {
      envTint: { value: new Vector3(1, 1, 1) },
      fogColor: { value: new Vector3(0.8, 0.84, 0.9) },
      fogAmount: { value: 0 },
      focus: { value: new Vector3() },
      viewRadius: { value: 1e3 },
      playerLight: { value: 0 },
      lightRadius: { value: 300 },
      lightBoost: { value: 1.7 },
      atmosTime: { value: 0 },
      farFog: { value: new Vector2(0, 0) },
      edgeFog: { value: new Vector3(0, 0, 0) },
      fireLights: { value: Array.from({ length: Nb }, () => new Vector4(0, 0, 1, 0)) },
    });
    __publicField(this, "terrainMaterial");
    __publicField(this, "cylinders", []);
    __publicField(this, "beams", new Set());
    __publicField(this, "groundSprites", []);
    __publicField(this, "lastFx", performance.now());
    __publicField(this, "modelMaterials", []);
    __publicField(this, "waterMaterial", null);
    __publicField(this, "waterFrames", []);
    __publicField(this, "onResize");
    __publicField(this, "offSettings");
    __publicField(this, "target", new Vector3());
    __publicField(this, "keep", new WeakSet());
    __publicField(this, "sizeW", 0);
    __publicField(this, "sizeH", 0);
    __publicField(this, "altar", null);
    __publicField(this, "cosmos", null);
    __publicField(this, "themeModels", new Map());
    __publicField(this, "waterMesh", null);
    __publicField(this, "floorChunks", []);
    __publicField(this, "themeAnim", null);
    __publicField(this, "footprint", []);
    __publicField(this, "footprintMax", 1e3);
    __publicField(this, "cellCursor", null);
    __publicField(this, "shot", null);
    __publicField(this, "nextPrune", 0);
    __publicField(this, "restoring", null);
    __publicField(this, "gone", false);
    this.map = e;
    this.hScale = TILE / e.zoom;
    this.renderer = new WebGLRenderer({ antialias: false, alpha: false });
    OE = { renderer: this.renderer, keepers: new Map() };
    this.fitSize();
    this.renderer.setClearColor(329484);
    this.renderer.outputColorSpace = gl;
    const domElement = this.renderer.domElement;
    domElement.classList.add("world3d");
    a.prepend(domElement);
    Jp++;
    nl = [];
    domElement.addEventListener("webglcontextrestored", () => {
      if (this.cosmos) {
        this.cosmos.rebake(this.renderer);
      }
      Jp++;
      const s = [];
      for (const r of lD()) {
        const i = Bu.get(r);
        if (i) {
          s.push(ju(r, i));
        }
      }
      const n = (this.restoring = Promise.all(s).then(() => {
        if (this.restoring === n) {
          this.restoring = null;
        }
      }));
    });
    for (const s of assets.sheets.values()) {
      const lazySource = s.lazySource;
      if (lazySource && !zu(lazySource)) {
        this.renderer.initTexture(hn(lazySource));
      }
    }
    this.shared = {
      camRight: { value: new Vector3(1, 0, 0) },
      camUp: { value: new Vector3(0, 1 / MS, 0) },
      camBack: { value: new Vector3(0, wS, MS) },
      ...this.atmos,
    };
    this.terrainMaterial = new ShaderMaterial({
      vertexShader: QN,
      fragmentShader: ZN,
      uniforms: {
        atlas: { value: hn(e.atlas.source, true) },
        shadowMap: { value: hn(e.shadow.source, true) },
        lightMap: { value: hn(e.light.source, true) },
        groundLight: { value: new Vector3(1, 1, 1) },
        themeWave: { value: new Vector3(0, 0, -1) },
        themeGlow: { value: new Vector3(0.6, 1, 0.75) },
        mapSize: { value: new Vector2(e.width * TILE, e.height * TILE) },
        ...this.atmos,
      },
      side: ua,
    });
    try {
      this.buildTerrain();
      this.buildModels();
      this.buildWater();
    } finally {
      const s = nl ?? [];
      if (((nl = null), s.length)) {
        const n = (this.restoring = this.uploadInBatches(s).then(() => {
          if (this.restoring === n) {
            this.restoring = null;
          }
        }));
      }
    }
    this.scene.add(this.shadows.mesh, this.glows.mesh, this.hanging);
    for (const child of this.scene.children) this.keep.add(child);
    this.offSettings = By((s) => {
      VE.value = s.fxOpacity;
      const n = UN(s.resolution);
      if (this.renderer.getPixelRatio() !== n) {
        this.renderer.setPixelRatio(n);
      }
    });
    this.onResize = () => this.fitSize();
    window.addEventListener("resize", this.onResize);
  }
  fitSize() {
    this.sizeW = window.innerWidth;
    this.sizeH = window.innerHeight;
    this.renderer.setSize(this.sizeW, this.sizeH);
  }
  useRswGroundLight() {
    const models = this.map.models;
    if (!models) return;
    const a = Math.sin(models.light.latitude * (Math.PI / 180)),
      o = [0, 1, 2].map((s) => Math.min(1, models.light.ambient[s] + models.light.diffuse[s] * a));
    this.terrainMaterial.uniforms.groundLight.value.set(o[0], o[1], o[2]);
  }
  setGroundLight(e) {
    const color = new Color(e);
    this.terrainMaterial.uniforms.groundLight.value.set(color.r, color.g, color.b);
  }
  heightAt(e, a) {
    var b;
    const o = (b = this.altar) == null ? undefined : b.heightAt(e, a);
    if (o != null) return o;
    const altitude = this.map.altitude,
      { width, height, heights } = altitude
        ? { width: altitude.w, height: altitude.h, heights: altitude.heights }
        : this.map,
      l = altitude ? TILE / 2 : TILE,
      d = e / l,
      c = a / l,
      u = Math.min(width - 1, Math.max(0, Math.floor(d))),
      m = Math.min(height - 1, Math.max(0, Math.floor(c))),
      h = Math.min(1, Math.max(0, d - u)),
      p = Math.min(1, Math.max(0, c - m)),
      f = (m * width + u) * 4,
      v = heights[f] * (1 - h) + heights[f + 1] * h,
      g = heights[f + 2] * (1 - h) + heights[f + 3] * h;
    return -(v * (1 - p) + g * p) * this.hScale;
  }
  buildTerrain() {
    const { width, height, cells, heights, walls } = this.map,
      hScale = this.hScale,
      i = 50;
    for (let v = 0; v < height; v += i)
      for (let g = 0; g < width; g += i) {
        const b = [],
          x = [],
          y = [],
          M = [];
        for (let w = v; w < Math.min(height, v + i); w++)
          for (let C = g; C < Math.min(width, g + i); C++) {
            const E = (w * width + C) * 8;
            if (Number.isNaN(cells[E])) continue;
            const A = (w * width + C) * 4,
              S = b.length / 3,
              k = C * TILE,
              q = w * TILE;
            b.push(
              k,
              -heights[A] * hScale,
              q,
              k + TILE,
              -heights[A + 1] * hScale,
              q,
              k,
              -heights[A + 2] * hScale,
              q + TILE,
              k + TILE,
              -heights[A + 3] * hScale,
              q + TILE,
            );
            for (let R = 0; R < 8; R++) x.push(cells[E + R]);
            y.push(S, S + 2, S + 1, S + 1, S + 2, S + 3);
            M.push(E);
          }
        if (y.length) {
          this.floorChunks.push({ geo: this.addMesh(b, x, y), at: M });
        }
      }
    const l = [],
      d = [],
      c = [],
      u = this.map.name === "endless";
    let m = 1 / 0,
      h = -1 / 0,
      p = 1 / 0,
      f = -1 / 0;
    for (let v = 0; v < walls.length; v += 20) {
      if (u) {
        for (const b of [0, 1]) {
          m = Math.min(m, walls[v + b * 3]);
          h = Math.max(h, walls[v + b * 3]);
          p = Math.min(p, walls[v + b * 3 + 1]);
          f = Math.max(f, walls[v + b * 3 + 1]);
        }
        for (let b = 0; b < JN; b++) {
          const x = l.length / 3,
            y = b * LS;
          for (let M = 0; M < 4; M++)
            l.push(walls[v + M * 3] * TILE, -(y + (M < 2 ? 0 : LS)) * hScale, walls[v + M * 3 + 1] * TILE);
          for (let M = 0; M < 8; M++) d.push(walls[v + 12 + M]);
          c.push(x, x + 1, x + 2, x + 1, x + 3, x + 2);
        }
        continue;
      }
      const g = l.length / 3;
      for (let b = 0; b < 4; b++)
        l.push(walls[v + b * 3] * TILE, -walls[v + b * 3 + 2] * hScale, walls[v + b * 3 + 1] * TILE);
      for (let b = 0; b < 8; b++) d.push(walls[v + 12 + b]);
      c.push(g, g + 1, g + 2, g + 1, g + 3, g + 2);
    }
    if (c.length) {
      this.addMesh(l, d, c);
    }
    if (u && Number.isFinite(m)) {
      this.cosmos = new AN(
        this.scene,
        this.renderer,
        ((m + h) / 2) * TILE,
        ((p + f) / 2) * TILE,
        Math.max(h - m, f - p) * TILE,
      );
      this.renderer.setClearColor(591900);
      this.buildAltar();
    }
  }
  buildAltar() {
    const { width, cells } = this.map,
      o = (d, c, u) => {
        let m = 1 / 0,
          h = -1 / 0,
          p = 1 / 0,
          f = -1 / 0;
        for (let v = c; v < c + u; v++)
          for (let g = d; g < d + u; g++) {
            const b = (v * width + g) * 8;
            for (let x = 0; x < 4; x++) {
              const y = cells[b + x * 2],
                M = cells[b + x * 2 + 1];
              if (Number.isNaN(y)) return null;
              m = Math.min(m, y);
              h = Math.max(h, y);
              p = Math.min(p, M);
              f = Math.max(f, M);
            }
          }
        return new Vector4(m, p, h - m, f - p);
      },
      s = Math.floor(width / 2),
      n = o(s - 2, s - 2, 4),
      r = o(s + 6, s + 6, 2);
    if (!n || !r) return;
    const i = (width / 2) * TILE,
      l = (this.map.height / 2) * TILE;
    this.altar = new LN(this.scene, {
      x: i,
      z: l,
      ground: this.heightAt(i, l),
      atlas: this.terrainMaterial.uniforms.atlas.value,
      stone: r,
      circle: n,
      atmosGlsl: Yu,
      atmosUniforms: this.atmos,
      groundLight: this.terrainMaterial.uniforms.groundLight,
    });
  }
  buildModels() {
    const models = this.map.models;
    if (!models) return;
    const { width, height } = this.map,
      zoom = this.map.zoom,
      hScale = this.hScale,
      r = Math.PI / 180,
      map = new Map(),
      map2 = new Map(),
      matrix4 = new Matrix4(),
      matrix42 = new Matrix4(),
      vector3 = new Vector3(),
      map3 = new Map();
    for (const instance of models.instances) {
      const b = models.models[instance.m];
      matrix4.makeScale(hScale, hScale, hScale);
      matrix4.multiply(
        matrix42.makeTranslation(
          (width * zoom) / 2 + instance.pos[0],
          -instance.pos[1],
          (height * zoom) / 2 - instance.pos[2],
        ),
      );
      matrix4.multiply(matrix42.makeRotationZ(-instance.rot[2] * r));
      matrix4.multiply(matrix42.makeRotationX(instance.rot[0] * r));
      matrix4.multiply(matrix42.makeRotationY(-instance.rot[1] * r));
      matrix4.multiply(matrix42.makeScale(instance.scale[0], -instance.scale[1], -instance.scale[2]));
      const x = b.meshes.map((mesh) => {
        const S = [],
          k = [];
        for (let q = 0; q < mesh.count; q++) {
          const R = mesh.offset + q * 5;
          vector3.set(models.data[R], models.data[R + 1], models.data[R + 2]).applyMatrix4(matrix4);
          S.push(vector3.x, vector3.y, vector3.z);
          k.push(models.data[R + 3], models.data[R + 4]);
        }
        return { tex: mesh.tex, pos: S, uv: k };
      });
      let [y, M, w, C] = [1 / 0, 0, 0, 0];
      for (const A of x)
        for (let S = 0; S < A.pos.length; S += 3) {
          y = Math.min(y, A.pos[S + 1]);
          M += A.pos[S];
          w += A.pos[S + 2];
          C++;
        }
      const E = C > 0 && y - this.heightAt(M / C, w / C) > XN;
      for (const A of x) {
        let S = E ? map2 : map;
        if (instance.theme) {
          let q = map3.get(instance.theme);
          if (!q) {
            map3.set(instance.theme, (q = new Map()));
          }
          S = q;
        }
        let k = S.get(A.tex);
        if (!k) {
          S.set(A.tex, (k = { pos: [], uv: [] }));
        }
        k.pos.push(...A.pos);
        k.uv.push(...A.uv);
      }
    }
    const h = models.light.longitude * r,
      p = models.light.latitude * r,
      f = new Vector3(-Math.cos(p) * Math.sin(h), Math.sin(p), Math.cos(p) * Math.cos(h)).normalize(),
      v = [
        ...[...map].map(([g, b]) => [g, b, false, null]),
        ...[...map2].map(([g, b]) => [g, b, true, null]),
        ...[...map3].flatMap(([g, b]) => [...b].map(([x, y]) => [x, y, false, g])),
      ];
    for (const [g, b, x, y] of v) {
      const bufferGeometry = new BufferGeometry();
      bufferGeometry.setAttribute("position", new Te(b.pos, 3));
      bufferGeometry.setAttribute("uv", new Te(b.uv, 2));
      bufferGeometry.computeVertexNormals();
      const shaderMaterial = new ShaderMaterial({
          vertexShader: eG,
          fragmentShader: aG,
          uniforms: {
            map: { value: hn(models.textures[g].source, true) },
            lightDir: { value: f },
            ambient: { value: new Vector3(...models.light.ambient) },
            diffuse: { value: new Vector3(...models.light.diffuse) },
            ...this.atmos,
          },
          side: ua,
        }),
        mesh = new Mesh(bufferGeometry, shaderMaterial);
      if (
        ((mesh.renderOrder = 0),
        (x ? this.hanging : this.scene).add(mesh),
        this.modelMaterials.push(shaderMaterial),
        y)
      ) {
        mesh.visible = false;
        let E = this.themeModels.get(y);
        if (!E) {
          this.themeModels.set(y, (E = []));
        }
        E.push(mesh);
      }
    }
  }
  setArenaTheme(e) {
    var s, n;
    for (const [r, i] of this.themeModels) for (const l of i) l.visible = r === e;
    const a = (n = (s = this.map.models) == null ? undefined : s.themeWater) == null ? undefined : n[e];
    if (!this.waterMesh || !this.waterMaterial || ((this.waterMesh.visible = !!a), !a)) return;
    this.waterFrames = a.frames.map((frame) => {
      const i = hn(frame.source, true);
      i.wrapS = i.wrapT = pl;
      i.needsUpdate = true;
      return i;
    });
    const uniforms = this.waterMaterial.uniforms;
    uniforms.map.value = this.waterFrames[0];
    uniforms.waveHeight.value = a.waveHeight * this.hScale;
    uniforms.wavePitch.value = (a.wavePitch * Math.PI) / 180;
    uniforms.waveSpeed.value = a.waveSpeed;
  }
  buildWater() {
    const models = this.map.models,
      a = models == null ? undefined : models.water,
      o = models != null && models.themeWater ? Object.values(models.themeWater)[0] : null;
    if (!models || !a || (!models.waterTextures.length && !o)) return;
    const { width, height, cells, heights } = this.map,
      l = -a.level * this.hScale,
      d = [],
      c = [],
      u = [];
    for (let p = 0; p < height; p++)
      for (let f = 0; f < width; f++) {
        const v = p * width + f;
        if (Number.isNaN(cells[v * 8])) continue;
        const g = Math.max(heights[v * 4], heights[v * 4 + 1], heights[v * 4 + 2], heights[v * 4 + 3]);
        if (a.shore !== undefined) {
          if (g <= a.level) continue;
          const x = d.length / 3;
          d.push(
            f * TILE,
            l,
            p * TILE,
            (f + 1) * TILE,
            l,
            p * TILE,
            f * TILE,
            l,
            (p + 1) * TILE,
            (f + 1) * TILE,
            l,
            (p + 1) * TILE,
          );
          for (let y = 0; y < 4; y++) c.push(heights[v * 4 + y] - a.level);
          u.push(x, x + 2, x + 1, x + 1, x + 2, x + 3);
          continue;
        }
        if (g < (a.shore ?? a.level - a.waveHeight - 1)) continue;
        const b = d.length / 3;
        d.push(
          f * TILE,
          l,
          p * TILE,
          (f + 1) * TILE,
          l,
          p * TILE,
          f * TILE,
          l,
          (p + 1) * TILE,
          (f + 1) * TILE,
          l,
          (p + 1) * TILE,
        );
        c.push(99, 99, 99, 99);
        u.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
      }
    if (!u.length) return;
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Te(d, 3));
    bufferGeometry.setAttribute("depth", new Te(c, 1));
    bufferGeometry.setIndex(u);
    this.waterFrames = (models.waterTextures.length ? models.waterTextures : o.frames).map((p) => {
      const f = hn(p.source, true);
      f.wrapS = f.wrapT = pl;
      f.needsUpdate = true;
      return f;
    });
    this.waterMaterial = new ShaderMaterial({
      vertexShader: tG,
      fragmentShader: oG,
      uniforms: {
        map: { value: this.waterFrames[0] },
        time: { value: 0 },
        waveHeight: { value: a.waveHeight * this.hScale },
        wavePitch: { value: (a.wavePitch * Math.PI) / 180 },
        waveSpeed: { value: a.waveSpeed },
        tile: { value: TILE * 4 },
        alpha: { value: a.alpha ?? 0.62 },
        ...this.atmos,
      },
      transparent: true,
      depthWrite: false,
    });
    const mesh = new Mesh(bufferGeometry, this.waterMaterial);
    mesh.renderOrder = 1;
    this.scene.add(mesh);
    this.waterMesh = mesh;
    if (models.themeWater) {
      mesh.visible = false;
    }
  }
  addMesh(e, a, o) {
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Te(e, 3));
    bufferGeometry.setAttribute("uv", new Te(a, 2));
    bufferGeometry.setAttribute("uvNext", new Te(a, 2));
    bufferGeometry.setIndex(o);
    const mesh = new Mesh(bufferGeometry, this.terrainMaterial);
    mesh.renderOrder = 0;
    this.scene.add(mesh);
    return bufferGeometry;
  }
  setGroundTheme(e, a, o, s = 2.2, n = 11075528, r) {
    var u;
    if ((u = this.altar) != null) {
      u.setGlow(n);
    }
    this.finishGroundTheme();
    for (const { geo, at } of this.floorChunks) {
      const attribute = geo.getAttribute("uvNext");
      at.forEach((f, v) => {
        for (let g = 0; g < 4; g++) attribute.setXY(v * 4 + g, e[f + g * 2], e[f + g * 2 + 1]);
      });
      attribute.needsUpdate = true;
    }
    const i = this.map.width * TILE,
      l = this.map.height * TILE,
      d =
        Math.max(Math.hypot(a, o), Math.hypot(i - a, o), Math.hypot(a, l - o), Math.hypot(i - a, l - o)) +
        260,
      color = new Color(n);
    this.terrainMaterial.uniforms.themeGlow.value.set(color.r, color.g, color.b);
    this.themeAnim = { x: a, y: o, start: performance.now(), secs: s, reach: d, done: r };
    this.terrainMaterial.uniforms.themeWave.value.set(a, o, 0);
  }
  finishGroundTheme() {
    var a;
    const themeAnim = this.themeAnim;
    if (themeAnim) {
      this.themeAnim = null;
      for (const { geo } of this.floorChunks) {
        const attribute = geo.getAttribute("uv");
        attribute.array.set(geo.getAttribute("uvNext").array);
        attribute.needsUpdate = true;
      }
      this.terrainMaterial.uniforms.themeWave.value.z = -1;
      if ((a = themeAnim.done) != null) {
        a.call(themeAnim);
      }
    }
  }
  updateGroundTheme() {
    const themeAnim = this.themeAnim;
    if (!themeAnim) return;
    const a = Math.min(1, (performance.now() - themeAnim.start) / (themeAnim.secs * 1e3));
    this.terrainMaterial.uniforms.themeWave.value.z = themeAnim.reach * a * a;
    if (a >= 1) {
      this.finishGroundTheme();
    }
  }
  setView(e, a) {
    const innerWidth = window.innerWidth,
      innerHeight = window.innerHeight,
      perspective = this.perspective,
      r = this.heightAt(e, a),
      rig = cameraRig.rig;
    this.hanging.visible = !rig;
    const pitch = rig ? rig.pitch : QH(),
      c =
        1 +
        ((innerHeight > innerWidth ? Math.pow(innerHeight / innerWidth, CG) : 1) - 1) * (1 - cameraRig.zoom),
      orbit = rig ? rig.orbit : PE() * c,
      orbit2 = rig ? rig.orbit : ZH() * c;
    perspective.aspect = innerWidth / innerHeight;
    perspective.fov = rig ? rig.fov : TE();
    perspective.near = Math.max(4, (orbit2 - 1500) * 0.3);
    perspective.updateProjectionMatrix();
    this.target.set(e, r + (rig ? 60 : (0.4 + 0.9 * (1 - pitch / (Math.PI / 2))) * 60), a);
    const h = Math.sin(cameraRig.yaw),
      p = Math.cos(cameraRig.yaw),
      f = e + h * Math.cos(pitch) * orbit2,
      v = a + p * Math.cos(pitch) * orbit2;
    let g = this.target.y + Math.sin(pitch) * orbit2;
    const b = this.heightAt(f, v) + 40;
    if (g < b) {
      g = b;
    }
    perspective.position.set(f, g, v);
    perspective.up.set(0, 1, 0);
    perspective.lookAt(this.target);
    perspective.updateMatrixWorld();
    this.shared.camRight.value.set(p, 0, -h);
    this.shared.camBack.value.set(h * Math.cos(pitch), Math.sin(pitch), p * Math.cos(pitch));
    this.shared.camUp.value.set(0, 1 / Math.max(0.5, Math.cos(pitch)), 0);
    this.updateFootprint(e, a, r);
    this.atmos.focus.value.set(e, r, a);
    this.atmos.viewRadius.value = Math.max(900, this.footprintMax);
    this.atmos.farFog.value.set(orbit * 0.6 + 500, orbit + 2400);
  }
  updateFootprint(e, a, o) {
    const perspective = this.perspective,
      r = [],
      i = 8,
      l = [];
    for (let m = 0; m < i; m++) l.push([-1 + (2 * m) / i, 1]);
    for (let m = 0; m < i; m++) l.push([1, 1 - (2 * m) / i]);
    for (let m = 0; m < i; m++) l.push([1 - (2 * m) / i, -1]);
    for (let m = 0; m < i; m++) l.push([-1, -1 + (2 * m) / i]);
    const vector3 = new Vector3(),
      vector32 = new Vector3();
    let u = 0;
    for (const [m, h] of l) {
      vector3.set(m, h, -1).unproject(perspective);
      vector32.set(m, h, 1).unproject(perspective).sub(vector3).normalize();
      let p, f;
      const v = vector32.y < -1e-4 ? (o - vector3.y) / vector32.y : 1 / 0;
      if (v > 0 && isFinite(v)) {
        p = vector3.x + vector32.x * v - e;
        f = vector3.z + vector32.z * v - a;
      } else {
        p = vector32.x;
        f = vector32.z;
        const dist2 = Math.hypot(p, f) || 1;
        p = (p / dist2) * 1700;
        f = (f / dist2) * 1700;
      }
      const dist = Math.hypot(p, f);
      if (dist > 1700) {
        p *= 1700 / dist;
        f *= 1700 / dist;
      }
      u = Math.max(u, Math.min(dist, 1700));
      r.push([p, f]);
    }
    this.footprint = r;
    this.footprintMax = u;
  }
  edgeDistance(e) {
    const a = Math.cos(e),
      o = Math.sin(e),
      footprint = this.footprint;
    let n = 1 / 0;
    for (let r = 0; r < footprint.length; r++) {
      const [i, l] = footprint[r],
        [d, c] = footprint[(r + 1) % footprint.length],
        u = d - i,
        m = c - l,
        h = a * m - o * u;
      if (Math.abs(h) < 1e-9) continue;
      const p = (i * m - l * u) / h,
        f = (i * o - l * a) / h;
      if (p > 0 && f >= 0 && f <= 1) {
        n = Math.min(n, p);
      }
    }
    return isFinite(n) ? n : this.footprintMax;
  }
  get viewReach() {
    return this.footprintMax;
  }
  get activeCamera() {
    return this.perspective;
  }
  scaleAt(e, a, o = 0) {
    const perspective = this.perspective;
    perspective.getWorldDirection(this.fwd);
    const n = this.tmpV
      .set(e, this.heightAt(e, a) + o, a)
      .sub(perspective.position)
      .dot(this.fwd);
    return n <= 1 ? 0 : window.innerHeight / 2 / (Math.tan((perspective.fov * Math.PI) / 360) * n);
  }
  groundSquashAt(e, a) {
    const perspective = this.perspective,
      s = e - perspective.position.x,
      n = a - perspective.position.z,
      r = perspective.position.y - this.heightAt(e, a);
    return Math.max(0.12, r / Math.hypot(s, r, n));
  }
  spriteLift(e) {
    return e * this.shared.camUp.value.y;
  }
  project(e, a, o = 0) {
    const s = this.tmpV.set(e, this.heightAt(e, a) + o, a).project(this.perspective);
    return s.z > 1 || s.z < -1
      ? { x: -1e5, y: -1e5 }
      : { x: ((s.x + 1) / 2) * window.innerWidth, y: ((1 - s.y) / 2) * window.innerHeight };
  }
  addZone(e, a = 0) {
    const o = new FS(e, a);
    this.scene.add(o.mesh);
    this.keep.add(o.mesh);
    this.groundSprites.push(o);
    return o;
  }
  addGroundSprite(e, a = true, o = true) {
    const s = new uG(e, a);
    this.scene.add(s.mesh);
    if (!o) {
      this.keep.add(s.mesh);
    }
    this.groundSprites.push(s);
    return s;
  }
  updateGroundSprites() {
    for (let e = this.groundSprites.length - 1; e >= 0; e--) {
      const a = this.groundSprites[e];
      if (a.disposed) {
        this.scene.remove(a.mesh);
        a.free();
        this.groundSprites.splice(e, 1);
        continue;
      }
      if (a instanceof FS) {
        if (a.floor !== undefined) {
          a.place(a.floor);
          continue;
        }
        const s = Math.cos(a.rotation),
          n = Math.sin(a.rotation),
          r = a.w / 2,
          i = a.h / 2,
          l = this.heightAt(a.x, a.y),
          d = Math.max(
            l,
            this.heightAt(a.x + s * r, a.y + n * r),
            this.heightAt(a.x - s * r, a.y - n * r),
            this.heightAt(a.x - n * i, a.y + s * i),
            this.heightAt(a.x + n * i, a.y - s * i),
          );
        a.place(d - l > hG ? l : d);
        continue;
      }
      const o = a.size / 2;
      a.place(
        Math.max(
          this.heightAt(a.x, a.y),
          this.heightAt(a.x - o, a.y),
          this.heightAt(a.x + o, a.y),
          this.heightAt(a.x, a.y - o),
          this.heightAt(a.x, a.y + o),
        ),
      );
    }
  }
  addWave(e, a, o) {
    const s = this.heightAt(e, a),
      n = new _G(o);
    if (
      (n.mesh.position.set(e, s + 2, a),
      this.scene.add(n.mesh),
      this.cylinders.push(n),
      (o.height ?? 70) <= 0)
    )
      return;
    const r = new yG(o);
    r.mesh.position.set(e, s + 1, a);
    this.scene.add(r.mesh);
    this.cylinders.push(r);
  }
  add3D(e, a, o) {
    const reach = o.reach ?? 0,
      n = reach
        ? Math.max(
            this.heightAt(e, a),
            this.heightAt(e - reach, a),
            this.heightAt(e + reach, a),
            this.heightAt(e, a - reach),
            this.heightAt(e, a + reach),
          )
        : this.heightAt(e, a);
    o.mesh.position.set(e, n + 1, a);
    this.scene.add(o.mesh);
    if (o.warn) {
      this.keep.add(o.mesh);
    }
    this.cylinders.push(o);
  }
  addFireWave(e, a, o) {
    this.add3D(e, a, new HN(o));
  }
  addFirePatch(e, a, o) {
    this.add3D(e, a, new Hb(o));
  }
  addFireball(e, a, o) {
    this.add3D(e, a, new NN(o));
  }
  addCylinder(e, a, o) {
    const s = new xG(o);
    s.mesh.position.set(e, this.heightAt(e, a) + 2, a);
    this.scene.add(s.mesh);
    this.cylinders.push(s);
  }
  pickGround(e, a) {
    const perspective = this.perspective,
      s = (e / window.innerWidth) * 2 - 1,
      n = 1 - (a / window.innerHeight) * 2,
      r = new Vector3(s, n, -1).unproject(perspective),
      i = new Vector3(s, n, 1).unproject(perspective).sub(r).normalize(),
      l = (m) => r.y + i.y * m - this.heightAt(r.x + i.x * m, r.z + i.z * m),
      d = this.target.y + 800,
      c = i.y < 0 && r.y > d ? (r.y - d) / -i.y : 0;
    let u = c;
    for (let m = c; m < c + 6e3; m += 12) {
      if (l(m) <= 0) {
        let h = u,
          p = m;
        for (let f = 0; f < 10; f++) {
          const v = (h + p) / 2;
          if (l(v) > 0) {
            h = v;
          } else {
            p = v;
          }
        }
        return { x: r.x + i.x * p, y: r.z + i.z * p };
      }
      u = m;
    }
    return null;
  }
  setCellCursor(e, a, o, s, n) {
    if (!this.cellCursor) {
      if (!e) return;
      const i = hn(e.source, true),
        l = (d, c, u) => {
          const bufferGeometry = new BufferGeometry();
          bufferGeometry.setAttribute("position", new Te(new Float32Array(12), 3));
          bufferGeometry.setAttribute("uv", new Te([0, 0, 1, 0, 0, 1, 1, 1], 2));
          bufferGeometry.setIndex([0, 2, 1, 1, 2, 3]);
          const meshBasicMaterial = new MeshBasicMaterial({
              map: i,
              color: d,
              opacity: c,
              transparent: true,
              depthWrite: false,
              side: ua,
              polygonOffset: true,
              polygonOffsetFactor: -4,
              polygonOffsetUnits: -4,
            }),
            mesh = new Mesh(bufferGeometry, meshBasicMaterial);
          mesh.renderOrder = u;
          mesh.frustumCulled = false;
          return mesh;
        };
      this.cellCursor = new Group();
      this.cellCursor.add(l(0, 0.6, 1), l(16777215, 1, 2));
      this.scene.add(this.cellCursor);
      this.keep.add(this.cellCursor);
    }
    const cellCursor = this.cellCursor;
    cellCursor.visible = n;
    if (n) {
      cellCursor.children.forEach((child, l) => {
        const d = l === 0 ? s * 0.09 : 0,
          attribute = child.geometry.getAttribute("position"),
          u = (m, h, p) => attribute.setXYZ(m, h, this.heightAt(h, p) + 1, p);
        u(0, a - d, o - d);
        u(1, a + s + d, o - d);
        u(2, a - d, o + s + d);
        u(3, a + s + d, o + s + d);
        attribute.needsUpdate = true;
      });
    }
  }
  addBeam(e, a, o) {
    const s = new MG(o);
    s.group.position.set(e, this.heightAt(e, a), a);
    this.scene.add(s.group);
    this.keep.add(s.group);
    this.beams.add(s);
    return s;
  }
  setBeam(e, a, o) {
    e.group.position.set(a, this.heightAt(a, o), o);
  }
  removeBeam(e) {
    if (this.beams.delete(e)) {
      this.scene.remove(e.group);
      e.dispose();
    }
  }
  updateCylinders() {
    const now = performance.now(),
      a = Math.min(0.1, (now - this.lastFx) / 1e3);
    this.lastFx = now;
    for (const beam of this.beams) beam.update(a);
    const o = (s, n) => this.tmpV.set(s, this.heightAt(s, n) + 2, n);
    for (let s = this.cylinders.length - 1; s >= 0; s--) {
      const n = this.cylinders[s];
      if (n.update(a, o)) {
        this.scene.remove(n.mesh);
        n.dispose();
        this.cylinders.splice(s, 1);
      }
    }
  }
  render(e) {
    var a, o;
    if (!this.restoring) {
      if (
        (this.updateGroundTheme(),
        (a = this.cosmos) == null || a.update(),
        (o = this.altar) == null || o.update(),
        (this.sizeW !== window.innerWidth || this.sizeH !== window.innerHeight) && this.fitSize(),
        this.waterMaterial)
      ) {
        const s = performance.now() / 1e3;
        this.waterMaterial.uniforms.time.value = s;
        this.waterMaterial.uniforms.map.value =
          this.waterFrames[Math.floor(s * 12) % this.waterFrames.length];
      }
      for (const allBatch of this.allBatches) for (const n of allBatch.values()) n.count = 0;
      this.shadows.count = 0;
      this.glows.count = 0;
      for (const child of e.children) {
        if (!child.visible || child.alpha <= 0) continue;
        const n = child.x,
          r = child.y,
          i = this.heightAt(n, r);
        this.walk(
          child,
          n,
          i,
          r,
          0,
          0,
          child.scale.x,
          child.scale.y,
          16777215,
          child.alpha,
          { n: 0 },
          child === e,
        );
      }
      for (const allBatch of this.allBatches) for (const n of allBatch.values()) n.flush();
      if (
        (this.pruneBatches(),
        this.shadows.flush(),
        this.glows.flush(),
        this.updateCylinders(),
        this.updateGroundSprites(),
        this.fadeEffects(),
        this.renderer.render(this.scene, this.activeCamera),
        this.shot)
      ) {
        const shot = this.shot;
        this.shot = null;
        shot(this.renderer.domElement);
      }
      this.pinPrograms();
    }
  }
  requestShot(e) {
    this.shot = e;
  }
  fadeEffects() {
    for (const child of this.scene.children) {
      if (!this.keep.has(child)) {
        child.traverse((a) => {
          const material = a.material;
          if (material) {
            if (Array.isArray(material)) {
              material.forEach(RS);
            } else {
              RS(material);
            }
          }
        });
      }
    }
  }
  pinPrograms() {
    const programs = this.renderer.info.programs;
    if (programs)
      for (const a of programs) {
        if (!a.pinned) {
          a.pinned = true;
          a.usedTimes++;
        }
      }
  }
  walk(e, a, o, s, n, r, i, l, d, c, u, m) {
    if (!m) {
      this.emit(e, a, o, s, n, r, i, l, d, c, u);
    }
    for (const child of e.children) {
      if (!child.visible || child.alpha <= 0) continue;
      const p = n + child.x * i,
        f = r + child.y * l,
        v = jS(d, child.tint ?? 16777215);
      this.walk(child, a, o, s, p, f, i * child.scale.x, l * child.scale.y, v, c * child.alpha, u, false);
    }
  }
  emit(e, a, o, s, n, r, i, l, d, c, u) {
    if (e instanceof Sprite) {
      const texture = e.texture;
      if (!texture || !texture.source || iD(texture.source)) return;
      if (!UE(texture.source)) {
        hn(texture.source);
        return;
      }
      const frame = texture.frame,
        source = texture.source,
        f = !!e.ghost,
        v = !f && e.soft === true,
        ghostBatches = f ? this.ghostBatches : v ? this.softBatches : this.batches;
      let b = ghostBatches.get(source);
      if (!b) {
        b = new lG(hn(source), this.shared, f, v);
        ghostBatches.set(source, b);
        this.scene.add(b.mesh);
        this.keep.add(b.mesh);
      }
      const width = source.width,
        height = source.height,
        M = texture.orig.width * i,
        w = texture.orig.height * l,
        C = frame.x / width,
        E = (frame.x + frame.width) / width,
        A = texture.rotate === St.MIRROR_HORIZONTAL;
      b.push(
        a,
        o,
        s,
        n - e.anchor.x * M,
        r - e.anchor.y * w,
        M,
        w,
        A ? E : C,
        frame.y / height,
        A ? C : E,
        (frame.y + frame.height) / height,
        jS(d, e.tint),
        c,
        GN + u.n++ * 0.6,
      );
    } else if (e instanceof Graphics) {
      const decal = e.decal;
      if (!decal) return;
      const localBounds = e.getLocalBounds(),
        p = (localBounds.width / 2) * Math.abs(i),
        f = ((localBounds.height / 2) * Math.abs(l)) / wS,
        shadows = decal.kind === "shadow" ? this.shadows : this.glows,
        g = a + n,
        b = s + r,
        x = Math.max(
          o,
          this.heightAt(g - p, b),
          this.heightAt(g + p, b),
          this.heightAt(g, b - f),
          this.heightAt(g, b + f),
        );
      shadows.push(g, x + 1, b, p, f, decal.color, decal.alpha * c);
    }
  }
  whenReady() {
    return this.restoring ?? Promise.resolve();
  }
  get loading() {
    return this.restoring !== null;
  }
  async uploadInBatches(e) {
    for (let a = 0; a < e.length && !this.gone; a += qS) {
      const o = e.slice(a, a + qS);
      if ((await Promise.all(o.map(([s, n]) => ju(s, n))), this.gone)) return;
      for (const [s, n] of o) {
        if (!zu(s) && n.image !== Tu) {
          this.renderer.initTexture(n);
        }
      }
    }
  }
  pruneBatches() {
    const now = performance.now();
    if (now < this.nextPrune) return;
    this.nextPrune = now + 1e3;
    const allBatches = this.allBatches;
    for (const o of allBatches)
      for (const [s, n] of o) {
        if (now - n.lastUsed < YN) continue;
        o.delete(s);
        this.scene.remove(n.mesh);
        n.dispose();
        const r = Bu.get(s);
        if (r && !allBatches[0].has(s) && !allBatches[1].has(s) && !allBatches[2].has(s)) {
          r.dispose();
          r.userData.ready = false;
        }
      }
  }
  dispose() {
    this.gone = true;
    try {
      this.disposeScene();
    } finally {
      try {
        this.renderer.dispose();
        this.renderer.forceContextLoss();
      } finally {
        this.renderer.domElement.remove();
      }
    }
  }
  disposeScene() {
    var e, a, o;
    window.removeEventListener("resize", this.onResize);
    if ((e = this.cosmos) != null) {
      e.destroy();
    }
    this.cosmos = null;
    if ((a = this.altar) != null) {
      a.dispose();
    }
    this.altar = null;
    this.offSettings();
    for (const beam of this.beams) beam.dispose();
    for (const allBatch of this.allBatches) for (const n of allBatch.values()) n.dispose();
    this.shadows.dispose();
    this.glows.dispose();
    this.scene.traverse((s) => {
      if (s instanceof Mesh) {
        s.geometry.dispose();
      }
    });
    this.terrainMaterial.dispose();
    for (const modelMaterial of this.modelMaterials) modelMaterial.dispose();
    if ((o = this.waterMaterial) != null) {
      o.dispose();
    }
    $N(this.textures);
    JH();
  }
}
function jS(t, e) {
  if (t === 16777215) return e;
  if (e === 16777215) return t;
  const a = (((t >> 16) & 255) * ((e >> 16) & 255)) / 255,
    o = (((t >> 8) & 255) * ((e >> 8) & 255)) / 255,
    s = ((t & 255) * (e & 255)) / 255;
  return (Math.round(a) << 16) | (Math.round(o) << 8) | Math.round(s);
}

export { Er, Nb as Nb_2, UN, rX, s1 };
