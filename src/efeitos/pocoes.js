import { Container } from "../../vendor/pixi/pixi-n177.js";
import {
  BufferAttribute,
  Color,
  ConeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  Vector3,
} from "../../vendor/three/three.core.js";
import { Wn_2 as Wn } from "../i18n/traducao.js";
import { Ir, Xu_2 as Xu } from "./circulos-magicos.js";
import { mP } from "./escudos-e-faiscas.js";

const Vw = [10853002, 9208178, 11773584, 8023906];
const N8 = new Vector3(0.45, 0.85, 0.3).normalize();
const G8 = new Vector3(0, 1, 0);
function O8(t) {
  const el = new ConeGeometry(1, 1, 5, 2).toNonIndexed();
  el.translate(0, 0.5, 0);
  const position = el.attributes.position,
    map = new Map();
  for (let l = 0; l < position.count; l++) {
    const d = `${position.getX(l).toFixed(3)},${position.getY(l).toFixed(3)},${position.getZ(l).toFixed(3)}`;
    let c = map.get(d);
    if (!c) {
      map.set(
        d,
        (c = [
          (Math.random() - 0.5) * 0.45,
          position.getY(l) > 0.99 ? 0 : (Math.random() - 0.5) * 0.18,
          (Math.random() - 0.5) * 0.45,
        ]),
      );
    }
    position.setXYZ(l, position.getX(l) + c[0], position.getY(l) + c[1], position.getZ(l) + c[2]);
  }
  el.computeVertexNormals();
  const color = new Color(t),
    arr = new Float32Array(position.count * 3),
    normal = el.attributes.normal,
    vector3 = new Vector3();
  for (let l = 0; l < position.count; l++) {
    vector3.set(normal.getX(l), normal.getY(l), normal.getZ(l));
    const d = 0.45 + 0.75 * Math.max(0, vector3.dot(N8));
    arr[l * 3] = color.r * d;
    arr[l * 3 + 1] = color.g * d;
    arr[l * 3 + 2] = color.b * d;
  }
  el.setAttribute("color", new BufferAttribute(arr, 3));
  return el;
}
const Hc = 80;
const q0 = 280;
const zh = 240;
const L0 = 170;
const Uw = 15;
function V8(game, e, a, o) {
  game.shake(0.3, 5);
  const player = game.player,
    angle = Math.atan2(a - player.y, e - player.x),
    r = Math.cos(angle),
    i = Math.sin(angle),
    l = 22,
    d = Math.hypot(e - player.x, a - player.y) + o * 0.75,
    c = (w, C) => ({ x: player.x + r * w - i * C, y: player.y + i * w + r * C }),
    group = new Group();
  game.world3d.scene.add(group);
  const meshBasicMaterial = new MeshBasicMaterial({ vertexColors: true }),
    h = [];
  for (let w = 0; w < Uw; w++) {
    const C = Math.min(1, (w + Math.random() * 0.8) / (Uw - 1)),
      E = 10 + o * 0.85 * C,
      A = c(l + (d - l) * C, (Math.random() * 2 - 1) * E),
      S = 24 + 34 * C + Math.random() * 14,
      k = S * (0.42 + Math.random() * 0.14),
      mesh = new Mesh(O8(Vw[w % Vw.length]), meshBasicMaterial);
    mesh.frustumCulled = false;
    mesh.scale.set(k, S, k);
    const R = 0.35 + Math.random() * 0.35,
      I = angle + (Math.random() - 0.5) * 0.5;
    mesh.quaternion.setFromUnitVectors(
      G8,
      new Vector3(Math.cos(I) * Math.sin(R), Math.cos(R), Math.sin(I) * Math.sin(R)).normalize(),
    );
    mesh.rotateY(Math.random() * Math.PI * 2);
    mesh.visible = false;
    group.add(mesh);
    h.push({ mesh, x: A.x, y: A.y, h: S, delay: C * L0 });
  }
  const p = new mP(game);
  game.addFx(p);
  const set = new Set();
  let v = false;
  const g = ((Math.hypot(e - player.x, a - player.y) - l) / (d - l)) * L0,
    b = game.groundSprite(Xu(), false);
  b.tint = 0;
  b.alpha = 0;
  b.x = e;
  b.y = a;
  b.size = o * 1.1;
  const x = [0, 90, 190].map((w, C) => {
      const E = game.groundSprite(Ir(0.7 + C * 0.06));
      E.tint = C === 0 ? 16774368 : 15127476;
      E.alpha = 0;
      E.x = e;
      E.y = a;
      return { s: E, delay: g + w, peak: 0.9 - C * 0.2 };
    }),
    y = Math.max(L0 + Hc + q0 + zh, g + 190 + 420);
  let M = 0;
  return {
    view: new Container(),
    update(w) {
      M += w;
      for (const E of h) {
        const A = M - E.delay;
        if (A > 0 && !set.has(E)) {
          set.add(E);
          p.burst(E.x, E.y, 6, 5, angle, 0.5);
        }
        let S;
        if (A <= 0) S = 0;
        else if (A < Hc) {
          const k = A / Hc;
          S = 1 + 0.15 * Math.sin(k * Math.PI) - (1 - k) ** 2;
        } else if (A < Hc + q0) {
          S = 1;
        } else {
          S = Math.max(0, 1 - (A - Hc - q0) / zh) ** 1.5;
        }
        E.mesh.visible = S > 0;
        E.mesh.position.set(E.x, game.world3d.heightAt(E.x, E.y) - E.h * (1 - S) - 3, E.y);
      }
      if (!v && M >= g) {
        v = true;
        p.burst(e, a, o * 0.4, 22, angle, 0.7);
      }
      const C = Math.max(0, 1 - Math.max(0, M - (y - zh)) / zh);
      b.alpha = M < g ? 0 : 0.38 * Math.min(1, (M - g) / 60) * C;
      for (const E of x) {
        const A = Math.min(1, Math.max(0, (M - E.delay) / 420));
        E.s.size = 2 * o * (0.2 + 0.95 * (1 - (1 - A) ** 3));
        E.s.alpha = A <= 0 ? 0 : E.peak * (1 - A) ** 1.5;
      }
      if (M < y) return false;
      p.stop();
      b.dispose();
      for (const E of x) E.s.dispose();
      game.world3d.scene.remove(group);
      for (const E of h) E.mesh.geometry.dispose();
      meshBasicMaterial.dispose();
      return true;
    },
  };
}
const uk = [
  { id: "potion", name: "Poción" },
  { id: "elixir", name: "Elixir" },
  { id: "blessing", name: "Bendición" },
  { id: "dish", name: "Plato" },
  { id: "deity", name: "Artefacto" },
  { id: "skill", name: "Deity" },
];
const D0 = { level: 20, every: 10 };
const JJ = (t) => (t < D0.level ? 0 : 1 + Math.floor((t - D0.level) / D0.every));
for (const t of uk) Wn(t, ["name"]);

export { D0, JJ, V8 as V8_2, uk };
