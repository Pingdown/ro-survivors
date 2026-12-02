import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { PixiTexture } from "../../vendor/pixi/EMPTY.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";
import {
  CanvasTexture,
  Color,
  ExtrudeGeometry,
  Mesh,
  ShaderMaterial,
  Shape,
  hs,
  qa,
  ua,
} from "../../vendor/three/three.core.js";
import { dr } from "../motor/camera.js";
import { translate, translateText } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { bi_2 as bi } from "../motor/sprite-animado.js";
import { ParticleEmitter } from "./particulas.js";
import { V6_2 as V6 } from "./combinacoes-elementais.js";

const U6 = 6;
const W6 = 8;
const K6 = isTouchDevice ? 3 : 6;
const fu = 0.55;
const QS = [5914152, 8018492, 10123861, 4863012].map((t) => [
  ((t >> 16) & 255) / 255,
  ((t >> 8) & 255) / 255,
  (t & 255) / 255,
]);
const ZS = [201 / 255, 168 / 255, 126 / 255];
let Fc = null;
function $6() {
  if (Fc) return Fc;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext("2d"),
    a = [
      [16, 3],
      [27, 9],
      [29, 20],
      [19, 29],
      [7, 26],
      [3, 14],
    ];
  ctx.beginPath();
  a.forEach(([s, n], r) => (r ? ctx.lineTo(s, n) : ctx.moveTo(s, n)));
  ctx.closePath();
  const linearGradient = ctx.createLinearGradient(6, 4, 26, 28);
  linearGradient.addColorStop(0, "#ffffff");
  linearGradient.addColorStop(1, "#a8a8a8");
  ctx.fillStyle = linearGradient;
  ctx.fill();
  Fc = dr(new CanvasTexture(canvas));
  Fc.magFilter = hs;
  return Fc;
}
const ew = new WeakMap();
function Y6(game) {
  let e = ew.get(game);
  if (!e) {
    e = { rocks: new ParticleEmitter(game, 3e3, false, $6()), dust: new ParticleEmitter(game, 1500, false) };
    ew.set(game, e);
    game.addFx(e.rocks);
    game.addFx(e.dust);
  }
  return e;
}
class mP {
  constructor(e) {
    __publicField(this, "view", new Container());
    __publicField(this, "stopped", false);
    __publicField(this, "g");
    this.g = e;
  }
  put(e, a, o, s, n, r, i, l) {
    const { rocks, dust } = Y6(this.g),
      u = this.g.world3d.heightAt(e, a) + 2;
    if (n)
      dust.emit({
        x: e,
        y: u,
        z: a,
        vx: o,
        vy: r,
        vz: s,
        drag: 5,
        life: l * 1e3,
        s0: i * 2,
        s1: i * 4.5,
        c0: ZS,
        c1: ZS,
        a0: 0.4,
      });
    else {
      const m = QS[Math.floor(Math.random() * QS.length)];
      rocks.emit({
        x: e,
        y: u,
        z: a,
        vx: o,
        vy: r,
        vz: s,
        grav: -520,
        life: l * 1e3,
        s0: i * 2.4,
        s1: i * 2.4,
        c0: m,
        c1: m,
        a0: 1,
      });
    }
  }
  emit(e, a, o, s, n, r) {
    for (let i = 0; i < r; i++) {
      const l = Math.random() * 2 - 1,
        d = Math.sign(l || 1),
        c = 50 + Math.random() * 130,
        u = 30 + Math.random() * 90,
        m = Math.random() < 0.3;
      this.put(
        e - s * l * n,
        a + o * l * n,
        -s * d * c - o * u,
        o * d * c - s * u,
        m,
        m ? 20 + Math.random() * 30 : 110 + Math.random() * 190,
        m ? 6 + Math.random() * 7 : 2.1 + Math.random() * 3.1,
        m ? 0.5 + Math.random() * 0.3 : 0.45 + Math.random() * 0.35,
      );
    }
  }
  burst(e, a, o, s, n, r = 0.6) {
    for (let i = 0; i < s; i++) {
      const l = n === undefined ? Math.random() * Math.PI * 2 : n + (Math.random() * 2 - 1) * r,
        d = Math.random() * o,
        c = n === undefined ? 40 + Math.random() * 120 : 120 + Math.random() * 200,
        u = Math.random() < 0.3;
      this.put(
        e + Math.cos(l) * d,
        a + Math.sin(l) * d,
        Math.cos(l) * c,
        Math.sin(l) * c,
        u,
        u ? 20 + Math.random() * 30 : 150 + Math.random() * 200,
        u ? 7 + Math.random() * 8 : 2.2 + Math.random() * 3.4,
        u ? 0.6 + Math.random() * 0.3 : 0.55 + Math.random() * 0.35,
      );
    }
  }
  stop() {
    this.stopped = true;
  }
  update() {
    return this.stopped;
  }
}
let Mh = null;
function X6() {
  if (Mh) return Mh;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, 128, 160);
  for (let a = 0; a < 14; a++) {
    const o = 1 - a / 14;
    ctx.strokeStyle = `rgba(255,255,255,${(o * o).toFixed(3)})`;
    ctx.lineWidth = 2;
    ctx.strokeRect(1 + a, 1 + a, 126 - 2 * a, 158 - 2 * a);
  }
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.fillRect(15, 15, 98, 130);
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(50, 22, 28, 114);
  ctx.fillRect(24, 52, 80, 28);
  ctx.fillStyle = "rgba(255,255,255,1)";
  ctx.fillRect(58, 28, 12, 102);
  ctx.fillRect(30, 60, 68, 12);
  Mh = dr(new CanvasTexture(canvas));
  return Mh;
}
const Bc = { w: 46, h: 58, depth: 4, bevel: 1.2, bulge: 0.012 };
let x0 = null;
const J6 = `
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
const Q6 = `
  uniform sampler2D map;
  uniform float useMap;
  uniform vec3 color;
  uniform float alpha;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(vN);
    vec3 v = normalize(vView);
    // borde que se enciende cuando la superficie queda de lado (fresnel): se lee el volumen al girar
    float rim = pow(1.0 - abs(dot(n, v)), 2.0);
    float m = useMap > 0.5 ? texture2D(map, vUv).r : 0.35;
    float e = m * 1.15 + rim * 0.9;
    // del naranja al blanco según la intensidad
    vec3 col = mix(color, vec3(1.0, 0.97, 0.85), clamp(e - 0.75, 0.0, 1.0));
    gl_FragColor = vec4(col * e * alpha, 1.0);
  }`;
function aw(t, e) {
  return new ShaderMaterial({
    vertexShader: J6,
    fragmentShader: Q6,
    uniforms: {
      map: { value: t },
      useMap: { value: t ? 1 : 0 },
      color: { value: new Color(e) },
      alpha: { value: 1 },
    },
    transparent: true,
    blending: qa,
    depthWrite: false,
    side: ua,
  });
}
function Z6() {
  if (!x0) {
    const { w: e, h: a } = Bc,
      shape = new Shape();
    shape.moveTo(-e / 2, a);
    shape.lineTo(e / 2, a);
    shape.lineTo(e / 2, a * 0.45);
    shape.quadraticCurveTo(e / 2, a * 0.18, 0, 0);
    shape.quadraticCurveTo(-e / 2, a * 0.18, -e / 2, a * 0.45);
    shape.closePath();
    const extrudeGeometry = new ExtrudeGeometry(shape, {
      depth: Bc.depth,
      bevelEnabled: true,
      bevelThickness: Bc.bevel,
      bevelSize: Bc.bevel,
      bevelSegments: 1,
      curveSegments: 8,
      steps: 1,
    });
    extrudeGeometry.translate(0, 0, -4 / 2);
    const position = extrudeGeometry.attributes.position;
    for (let i = 0; i < position.count; i++)
      position.setZ(i, position.getZ(i) - Bc.bulge * position.getX(i) * position.getX(i));
    extrudeGeometry.computeVertexNormals();
    const r = extrudeGeometry.attributes.uv;
    for (let i = 0; i < r.count; i++) r.setXY(i, (r.getX(i) + e / 2) / e, r.getY(i) / a);
    x0 = dr(extrudeGeometry);
  }
  const mesh = new Mesh(x0, [aw(X6(), 16751152), aw(null, 16756800)]);
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  return mesh;
}
const tw = [null, null, null];
const ow = [null, null, null];
function hP(t, e) {
  const canvas = document.createElement("canvas");
  canvas.width = t;
  canvas.height = e;
  return [canvas, canvas.getContext("2d")];
}
function S0(t, e, a) {
  const linearGradient = t.createLinearGradient(0, 0, 256, 0);
  linearGradient.addColorStop(0, e);
  linearGradient.addColorStop(0.35, a);
  linearGradient.addColorStop(1, a);
  return linearGradient;
}
function eO(t) {
  const e = tw[t];
  if (e) return e;
  const [a, ctx] = hP(256, 32);
  if (t === 0) {
    ctx.fillStyle = S0(ctx, "rgba(255,130,40,0)", "rgba(255,140,40,0.28)");
    ctx.fillRect(0, 10, 256, 12);
    ctx.fillStyle = S0(ctx, "rgba(255,200,120,0)", "rgba(255,225,160,0.95)");
    ctx.fillRect(0, 14.5, 256, 3);
  } else if (t === 1)
    for (let s = 0; s < 9; s++) {
      const n = 20 + s * 27,
        r = 1.5 + s * 0.45,
        i = 0.15 + (s / 8) * 0.85,
        radialGradient = ctx.createRadialGradient(n, 16, 0, n, 16, r * 2.4);
      radialGradient.addColorStop(0, `rgba(255,240,200,${i})`);
      radialGradient.addColorStop(1, "rgba(255,150,50,0)");
      ctx.fillStyle = radialGradient;
      ctx.fillRect(n - r * 3, 0, r * 6, 32);
    }
  else {
    const linearGradient = ctx.createLinearGradient(0, 0, 0, 32);
    linearGradient.addColorStop(0, "rgba(0,0,0,0)");
    linearGradient.addColorStop(0.5, "rgba(0,0,0,1)");
    linearGradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = S0(ctx, "rgba(255,120,30,0)", "rgba(255,160,60,0.55)");
    ctx.fillRect(0, 0, 256, 32);
    ctx.globalCompositeOperation = "destination-in";
    ctx.fillStyle = linearGradient;
    ctx.fillRect(0, 0, 256, 32);
  }
  return (tw[t] = PixiTexture.from(a));
}
function aO(t) {
  const e = ow[t];
  if (e) return e;
  const [a, ctx] = hP(64, 32),
    s = (n) => {
      const radialGradient = ctx.createRadialGradient(36, 16, 0, 36, 16, n);
      radialGradient.addColorStop(0, "rgba(255,190,90,0.6)");
      radialGradient.addColorStop(1, "rgba(255,150,50,0)");
      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, 64, 32);
    };
  if (((ctx.fillStyle = "#fff6dc"), t === 0)) {
    s(26);
    ctx.fillStyle = "#fff6dc";
    ctx.beginPath();
    ctx.moveTo(62, 16);
    ctx.lineTo(36, 9);
    ctx.lineTo(14, 16);
    ctx.lineTo(36, 23);
    ctx.closePath();
    ctx.fill();
  } else if (t === 1) {
    s(18);
    const radialGradient = ctx.createRadialGradient(40, 16, 0, 40, 16, 9);
    radialGradient.addColorStop(0, "rgba(255,255,255,1)");
    radialGradient.addColorStop(1, "rgba(255,220,150,0)");
    ctx.fillStyle = radialGradient;
    ctx.fillRect(28, 4, 24, 24);
  } else {
    s(14);
    ctx.fillStyle = "#fffaf0";
    ctx.beginPath();
    ctx.moveTo(63, 16);
    ctx.lineTo(20, 14.5);
    ctx.lineTo(20, 17.5);
    ctx.closePath();
    ctx.fill();
  }
  return (ow[t] = PixiTexture.from(a));
}
let Ch = null;
function tO() {
  if (Ch) return Ch;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d"),
    radialGradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  radialGradient.addColorStop(0, "rgba(255,255,255,0.9)");
  radialGradient.addColorStop(0.4, "rgba(255,255,255,0.35)");
  radialGradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = radialGradient;
  ctx.fillRect(0, 0, 128, 128);
  Ch = PixiTexture.from(canvas);
  return Ch;
}
const $l = [
  { back: 0, side: 0, len: 1.2, w: 1.6, v: 1.3, tint: 16777215, head: 0, trail: 0 },
  { back: 14, side: -0.4, len: 0.9, w: 1, v: 1.05, tint: 16769696, head: 2, trail: 1 },
  { back: 14, side: 0.4, len: 0.8, w: 1.1, v: 0.95, tint: 16769696, head: 1, trail: 2 },
  { back: 30, side: -0.8, len: 0.5, w: 0.6, v: 0.75, tint: 16754768, head: 1, trail: 1 },
  { back: 30, side: 0.8, len: 0.45, w: 0.7, v: 0.82, tint: 16754768, head: 2, trail: 0 },
];
const sw = { full: 2, few: 4 };
const Ah = { time: 0.24, fadeTime: 0.22 };
class oO {
  constructor(game, a = 1, o = {}) {
    __publicField(this, "g");
    __publicField(this, "view", new Container());
    __publicField(this, "shield3d", null);
    __publicField(this, "shadow", null);
    __publicField(this, "sparks", []);
    __publicField(this, "heads", []);
    __publicField(this, "jit", { v: 0.85 + Math.random() * 0.3, len: 0.8 + Math.random() * 0.4 });
    __publicField(
      this,
      "pv",
      $l.map(() => 0.8 + Math.random() * 0.45),
    );
    __publicField(this, "size");
    __publicField(this, "formK", 0);
    __publicField(this, "launched", false);
    __publicField(this, "lt", 0);
    __publicField(this, "ox", 0);
    __publicField(this, "oy", 0);
    __publicField(this, "oa", 0);
    __publicField(this, "last", null);
    __publicField(this, "hidden", false);
    __publicField(this, "first", false);
    __publicField(this, "hooks");
    this.g = game;
    this.size = a;
    this.hooks = o;
    const s = V6(game);
    this.hidden = isTouchDevice && s >= W6;
    const n = isTouchDevice && s >= U6,
      r = bi();
    this.first = s === 0;
    if (!this.hidden && s < K6) {
      this.shield3d = Z6();
      this.shield3d.scale.setScalar(0.001);
      game.world3d.scene.add(this.shield3d);
      if (r >= 0.5 && s === 0) {
        this.shadow = game.groundSprite(tO(), true);
        this.shadow.tint = 16751152;
        this.shadow.alpha = 0;
      }
    }
    const i = Math.max(1, Math.round($l.length * r)),
      l = Math.min(i, n ? 1 : s < sw.full ? $l.length : s < sw.few ? 2 : 1);
    for (let d = 0; d < l; d++) {
      const sprite = new Sprite(eO($l[d].trail));
      sprite.anchor.set(0.94, 0.5);
      sprite.blendMode = "add";
      sprite.alpha = 0;
      this.sparks.push(sprite);
      this.view.addChild(sprite);
      const sprite2 = new Sprite(aO($l[d].head));
      sprite2.anchor.set(0.85, 0.5);
      sprite2.blendMode = "add";
      sprite2.alpha = 0;
      this.heads.push(sprite2);
      this.view.addChild(sprite2);
    }
    if (!this.hidden) {
      game.fxLayer.addChild(this.view);
    }
  }
  form(e) {
    this.formK = e;
  }
  update(e, a, o, s, n) {
    var b, x;
    if (((this.last = { x: e, y: a, a: o }), this.hidden)) return;
    const r = this.g;
    if (!this.launched && this.formK >= 1) {
      this.launched = true;
      this.ox = e;
      this.oy = a;
      this.oa = o;
      if (this.first) {
        if ((x = (b = this.hooks).launch) != null) {
          x.call(b, e, a, o);
        }
      }
    }
    let i = e,
      l = a,
      d = n,
      c = Math.min(1, this.formK / fu);
    if (this.launched) {
      this.lt += s;
      d = n;
      c = 1;
    }
    const u = this.launched && this.lt < Ah.time ? 1 : 0;
    if (this.shield3d) {
      const shield3d = this.shield3d,
        M = Math.max(0.001, 0.4 + 0.6 * c) * this.size * 0.7;
      for (const E of shield3d.material)
        E.uniforms.alpha.value = Math.min(1, d) * (0.5 + 0.5 * c) * (1 + 0.6 * u);
      shield3d.scale.set(M * (1 + 0.08 * u), M, M);
      shield3d.position.set(i, r.world3d.heightAt(i, l) + 6, l);
      shield3d.rotation.order = "YXZ";
      const angle2 = Math.atan2(Math.cos(this.launched ? this.oa : o), Math.sin(this.launched ? this.oa : o)),
        C = this.launched
          ? 0.9 * Math.sin(Math.min(1, this.lt / Ah.time) * Math.PI)
          : 0.45 * Math.sin(this.formK * Math.PI * 2);
      shield3d.rotation.y = angle2 + C;
      shield3d.rotation.x = this.launched ? 0.25 * u : -0.3 * Math.max(0, (this.formK - fu) / (1 - fu));
      if (this.shadow) {
        this.shadow.x = i;
        this.shadow.y = l;
        this.shadow.size = 110 * this.size * Math.max(0.2, M / this.size);
        this.shadow.sizeY = 70 * this.size * Math.max(0.2, M / this.size);
        this.shadow.rotation = (this.launched ? this.oa : o) + Math.PI / 2;
        this.shadow.alpha = 0.55 * Math.min(1, d) * (1 + 0.5 * u);
      }
    }
    if (!this.launched) {
      for (const spark of this.sparks) spark.alpha = 0;
      for (const head of this.heads) head.alpha = 0;
      return;
    }
    const m = Math.cos(o),
      h = Math.sin(o),
      p = r.screenPos(e, a, 30),
      f = r.screenPos(e + m * 40, a + h * 40, 30),
      angle = Math.atan2(f.y - p.y, f.x - p.x),
      g = 30 * this.size;
    for (let y = 0; y < this.sparks.length; y++) {
      const M = this.sparks[y],
        w = $l[y],
        C = w.v * this.jit.v * this.pv[y],
        E = this.ox + (e - this.ox) * C,
        A = this.oy + (a - this.oy) * C,
        S = E - m * w.back - h * w.side * g,
        k = A - h * w.back + m * w.side * g,
        q = r.screenPos(S, k, 30),
        R = r.pixelScale(S, k) * this.size;
      M.position.set(q.x, q.y);
      M.rotation = angle;
      M.scale.set(0.32 * w.len * this.jit.len * R, 0.3 * w.w * R);
      M.tint = w.tint;
      M.alpha = Math.min(1, this.lt / 0.06) * n * (0.75 + 0.25 * w.w);
      const I = this.heads[y];
      I.position.set(q.x, q.y);
      I.rotation = angle;
      I.scale.set(0.3 * w.w * R, 0.3 * w.w * R);
      I.tint = w.tint;
      I.alpha = Math.min(1, this.lt / 0.04) * n;
    }
  }
  dispose() {
    var o, s;
    const e = Math.round(12 * bi());
    if (this.last && !this.hidden && e > 0) {
      const n = new mP(this.g);
      this.g.addFx(n);
      n.burst(this.last.x, this.last.y, 24 * this.size, e, this.last.a, 0.7);
      n.stop();
    }
    if (this.last && this.first && this.launched) {
      if ((s = (o = this.hooks).end) != null) {
        s.call(o, this.last.x, this.last.y, this.last.a);
      }
    }
    this.view.destroy({ children: true });
    this.sparks = [];
    this.heads = [];
    const last = this.last;
    if (this.shield3d && this.launched && last) {
      let n = 0;
      this.g.addFx({
        view: new Container(),
        update: (r) => (
          (n += r / 1e3),
          this.update(last.x, last.y, last.a, r / 1e3, Math.max(0, 1 - n / Ah.fadeTime) * 0.3),
          n < Ah.fadeTime ? false : (this.free3d(), true)
        ),
      });
    } else this.free3d();
  }
  free3d() {
    var e;
    if (this.shield3d) {
      this.g.world3d.scene.remove(this.shield3d);
      for (const a of this.shield3d.material) a.dispose();
      this.shield3d = null;
    }
    if ((e = this.shadow) != null) {
      e.dispose();
    }
    this.shadow = null;
  }
}
const c1 = {};
const hooks = { start: [], tick: [], hurt: [], damageMult: [], hit: [], kill: [], cast: [] };
function extStat(t, e) {
  return t.stats.ext[e] ?? 0;
}
const fX = {
  dmg: "Daño",
  cd: "Celeridad",
  cast: "Rapidez de casteo",
  area: "Área",
  reach: "Alcance cuerpo a cuerpo",
  count: "Cantidad",
  targets: "Objetivos",
  pierce: "Perforación",
  projSpeed: "Velocidad de proyectil",
  orbitSpeed: "Velocidad de giro",
  moveSpeed: "Velocidad de movimiento",
  duration: "Duración",
  splash: "Salpicadura",
  cone: "Golpe en cono",
};
function mn(t) {
  return `${String(Math.round(t * 1e3) / 10).replace(".", ",")}%`;
}
function su(t) {
  return String(Math.round(t * 10) / 10).replace(".", ",");
}
const sO = new Set(["shuriken"]);
function nw(t, e) {
  return e > 1 ? t + (/[aeiou]$/.test(t) || sO.has(t) ? "s" : "es") : t;
}
function pP(t, e, a = "proyectil") {
  switch (t) {
    case "dmg":
      return `+${mn(e)} de daño`;
    case "cd":
      return `+${su(e * 100)} de Celeridad`;
    case "cast":
      return `+${su(e * 100)} de rapidez de casteo`;
    case "area":
      return `+${mn(e)} de área`;
    case "reach":
      return `+${mn(e)} de alcance cuerpo a cuerpo`;
    case "count":
      return `+${su(e)} ${nw(a, e)}`;
    case "targets":
      return `+${su(e)} ${nw("objetivo", e)}`;
    case "pierce":
      return `+${mn(e)} de perforación`;
    case "projSpeed":
      return `+${mn(e)} de velocidad de proyectil`;
    case "orbitSpeed":
      return `+${mn(e)} de velocidad de giro`;
    case "moveSpeed":
      return e < 0 ? `-${mn(-e)} de velocidad de movimiento` : `+${mn(e)} de velocidad de movimiento`;
    case "duration":
      return `+${mn(e)} de duración`;
    case "splash":
      return `+${mn(e)} de salpicadura`;
    case "cone":
      return `golpe en cono (${mn(e)} del daño a los demás)`;
  }
}
function statText(t, e, a) {
  return pP(t, e, a);
}
function fP(t, e) {
  return `Salpicadura: ${mn(t)} del daño a ${su(e)} m`;
}
function gu(t, e, a) {
  return translateText(pP(t, e, a));
}
function gP(t, e) {
  return translateText(fP(t, e));
}
function am(t, e, a, o) {
  return translate("{mod} en {skill}.", { mod: gu(t, e, o), skill: a });
}

export { am, c1, extStat, fP, fX, fu, gP, gu, hooks, mP, mn, oO as oO_2, statText };
