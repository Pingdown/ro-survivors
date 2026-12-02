import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import { settings } from "../config/preferencias.js";
import { audio } from "./recursos.js";
import {
  BoxGeometry,
  Color,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { eN } from "./camera.js";
import { isTouchDevice } from "./controle-por-toque.js";

function yl(t, e) {
  const [a, o] = eN(t, e);
  return (((Math.round(Math.atan2(o, a) / (Math.PI / 4)) + 6) % 8) + 8) % 8;
}
class SheetSprite extends Sprite {
  constructor(a, o = "idle") {
    super();
    __publicField(this, "sheet");
    __publicField(this, "actionName", "");
    __publicField(this, "dir", 0);
    __publicField(this, "time", 0);
    __publicField(this, "loop", true);
    __publicField(this, "speed", 1);
    __publicField(this, "finished", false);
    __publicField(this, "playSounds", false);
    __publicField(this, "soft", false);
    __publicField(this, "act");
    __publicField(this, "lastFrame", -1);
    this.sheet = a;
    this.play(o, true);
  }
  play(a, o = true, s = false) {
    if (a === this.actionName && !s) {
      this.loop = o;
      return;
    }
    this.actionName = a;
    this.soft = a === "die";
    this.act = this.sheet.action(a);
    this.loop = o;
    this.time = 0;
    this.finished = false;
    this.lastFrame = -1;
    this.refresh();
  }
  get duration() {
    return this.frames().length * this.act.delay;
  }
  frames() {
    const dirs = this.act.dirs;
    return dirs[dirs.length === 1 ? 0 : this.dir % dirs.length] ?? dirs[0];
  }
  update(a) {
    this.time += a * this.speed;
    this.refresh();
  }
  refresh() {
    const a = this.frames();
    if (!a || a.length === 0) return;
    let o = Math.floor(this.time / this.act.delay);
    if (o >= a.length) {
      if (this.loop) {
        o %= a.length;
      } else {
        o = a.length - 1;
        this.finished = true;
      }
    }
    if (o !== this.lastFrame) {
      if (this.playSounds && this.act.sounds[o]) {
        audio.play(this.act.sounds[o], 0.5);
      }
      this.lastFrame = o;
    }
    const s = a[o];
    if (this.texture !== s) {
      this.texture = s;
      this.anchor.copyFrom(s.defaultAnchor);
    }
  }
}
const Cd = 110;
const AG = `
  varying vec3 vPos;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vPos = position;
    vN = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const EG = `
  uniform vec3 color;
  uniform vec3 rim;
  uniform float time;
  uniform float alpha;
  uniform float groove;
  uniform float flicker;
  varying vec3 vPos;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(vN);
    vec3 v = normalize(vView);
    // luz fija (la escena no tiene luces) y un brillo especular de metal
    float lit = 0.62 + 0.42 * abs(dot(n, normalize(vec3(0.35, 0.8, 0.5))));
    float spec = pow(max(0.0, dot(reflect(-normalize(vec3(0.35, 0.8, 0.5)), n), v)), 18.0);
    vec3 col = color * lit + vec3(1.0) * spec * 0.7;
    // acanaladura central de la hoja (más oscura) con su filo de luz
    col *= 1.0 - groove * 0.28 * (1.0 - smoothstep(0.8, 1.6, abs(vPos.x)));
    // destello que baja por la hoja
    float band = fract(-vPos.y / 140.0 - time * 1.1);
    col += vec3(1.0) * groove * 0.55 * (1.0 - smoothstep(0.0, 0.06, abs(band - 0.5)));
    // bordes de la silueta (fresnel), con parpadeo si va electrificada
    float fres = pow(1.0 - abs(dot(n, v)), 2.2);
    float fl = 1.0 + flicker * (0.6 * sin(time * 47.0) * sin(time * 31.0 + vPos.y * 0.2));
    col += rim * fres * 0.9 * fl;
    gl_FragColor = vec4(col, alpha);
  }`;
function PG() {
  const shape = new Shape();
  shape.moveTo(-5.5, 0);
  shape.lineTo(5.5, 0);
  shape.lineTo(4.6, -Cd + 22);
  shape.lineTo(0, -Cd);
  shape.lineTo(-4.6, -Cd + 22);
  shape.lineTo(-5.5, 0);
  const extrudeGeometry = new ExtrudeGeometry(shape, {
    depth: 1.2,
    bevelEnabled: true,
    bevelThickness: 1.3,
    bevelSize: 1.7,
    bevelSegments: 1,
    curveSegments: 1,
  });
  extrudeGeometry.translate(0, 0, -0.6);
  extrudeGeometry.computeVertexNormals();
  return extrudeGeometry;
}
let f0 = null;
function kG() {
  if (f0) return f0;
  const boxGeometry = new BoxGeometry(30, 5, 8);
  boxGeometry.translate(0, 2.5, 0);
  const cylinderGeometry = new CylinderGeometry(2.6, 2.9, 22, 10);
  cylinderGeometry.translate(0, 16, 0);
  const sphereGeometry = new SphereGeometry(4.6, 12, 8);
  sphereGeometry.translate(0, 30, 0);
  return (f0 = { blade: PG(), guard: boxGeometry, grip: cylinderGeometry, pommel: sphereGeometry });
}
function IS(t, e, a) {
  return new ShaderMaterial({
    vertexShader: AG,
    fragmentShader: EG,
    uniforms: {
      color: { value: new Color(t) },
      rim: { value: new Color(e) },
      time: { value: Math.random() * 5 },
      alpha: { value: 0 },
      groove: { value: a },
      flicker: { value: 0 },
    },
    transparent: true,
    side: ua,
  });
}
class TG {
  constructor(e, a = false) {
    __publicField(this, "group", new Group());
    __publicField(this, "mats");
    __publicField(this, "grip");
    __publicField(this, "glow");
    __publicField(this, "g");
    __publicField(this, "electric");
    this.g = e;
    this.electric = a;
    const o = kG(),
      s = IS(14673908, a ? 4179199 : 10474239, 1),
      n = IS(14857818, 16773296, 0);
    if (a) {
      s.uniforms.flicker.value = 1;
    }
    this.mats = [s, n];
    this.grip = new MeshBasicMaterial({ color: 7031346, transparent: true, opacity: 0 });
    this.glow = new MeshBasicMaterial({
      color: a ? 4179199 : 10474239,
      transparent: true,
      opacity: 0,
      blending: qa,
      depthWrite: false,
      side: ua,
    });
    const mesh = new Mesh(o.blade, this.glow);
    mesh.scale.set(1.9, 1.02, 3);
    const i = [
      new Mesh(o.blade, s),
      new Mesh(o.guard, n),
      new Mesh(o.grip, this.grip),
      new Mesh(o.pommel, n),
      mesh,
    ];
    for (const l of i) {
      l.frustumCulled = false;
      l.renderOrder = 4;
      this.group.add(l);
    }
    mesh.renderOrder = 5;
    e.world3d.scene.add(this.group);
  }
  place(e, a, o, s, n, r) {
    this.group.position.set(e, this.g.world3d.heightAt(e, a) + o + Cd, a);
    this.group.rotation.y = s;
    for (const mat of this.mats) {
      mat.uniforms.time.value += r;
      mat.uniforms.alpha.value = n;
    }
    this.grip.opacity = n;
    const i = this.electric ? 0.45 + 0.25 * Math.random() : 0.28;
    this.glow.opacity = i * n;
  }
  dispose() {
    this.g.world3d.scene.remove(this.group);
    for (const mat of this.mats) mat.dispose();
    this.grip.dispose();
    this.glow.dispose();
  }
}
const rr = { v: 0 };
const zG = 8;
const n1 = [0, 0.45, 0.7, 0.92];
const $E = 255;
const YE = 34;
const XE = 18;
function tu(t, e = rr.v) {
  if (e <= 0) return t;
  const a = n1[Math.min(3, e)],
    o = (t >> 16) & 255,
    s = (t >> 8) & 255,
    n = t & 255;
  return (
    (Math.round(o + ($E - o) * a) << 16) | (Math.round(s + (YE - s) * a) << 8) | Math.round(n + (XE - n) * a)
  );
}
function Lr(t, e = rr.v) {
  if (e <= 0) return t;
  const a = n1[Math.min(3, e)];
  return [t[0] + ($E / 255 - t[0]) * a, t[1] + (YE / 255 - t[1]) * a, t[2] + (XE / 255 - t[2]) * a];
}
const RG = (t = rr.v) => n1[Math.max(0, Math.min(3, t))];
const qG = 3e3;
const Gb = new WeakMap();
function JE(t) {
  const world3d = t.world3d;
  let a = Gb.get(world3d);
  if (!a) {
    Gb.set(world3d, (a = { n: 0 }));
  }
  return a;
}
function LG() {
  const t = settings.fxQuality === "high" ? 1 : settings.fxQuality === "mid" ? 0.6 : 0.35;
  return Math.round(qG * t * (isTouchDevice ? 0.4 : 1));
}
function bi() {
  const t = settings.fxQuality === "high" ? 1 : settings.fxQuality === "mid" ? 0.5 : 0.25;
  return isTouchDevice ? t * 0.5 : t;
}
function DG(t) {
  const e = JE(t);
  return e.n >= LG() ? false : (e.n++, true);
}
function FG(t, e) {
  if (e <= 0) return;
  const a = JE(t);
  a.n = Math.max(0, a.n - e);
}
function iX(t) {
  var e;
  return ((e = Gb.get(t)) == null ? undefined : e.n) ?? 0;
}

export { Cd, DG as DG_2, FG, Lr, RG as RG_2, SheetSprite, TG, bi as bi_2, iX, rr, tu, yl, zG };
