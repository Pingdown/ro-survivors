import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { d1 } from "../seguranca/entrada-confiavel.js";
import { $u, AT, Jl, Ks, PT, Tf, isVisible, iv, jT, p1, ro, xT } from "./janelas.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { TILE, assets, audio } from "../motor/recursos.js";
import { SheetSprite } from "../motor/sprite-animado.js";
import { effectAt, fxTexture } from "../dados/atributos.js";

let P2 = false;
const uN = {
  towerkeeper: { nav: "#tk-nav", detail: "#tk-detail" },
  wiki: { nav: "#wk-nav", detail: "#wk-detail" },
};
function hN(a, e, t) {
  const s = () => [...document.querySelectorAll(`${e} .stg-card`)].filter(isVisible),
    n = () => s().find((el) => el.classList.contains("sel")) ?? s()[0];
  ro(
    a,
    (o) => {
      const focused = o.focused;
      if (o.kind === "enter") {
        const r = n();
        if (r) {
          Ks(r);
        }
        return !!r;
      }
      if (focused != null && focused.closest(e)) {
        if (o.kind === "move" && o.dy) {
          const r = p1(s(), focused, 0, o.dy);
          return r ? (r.click(), Ks(n() ?? r), true) : false;
        }
        if (o.kind === "A" || (o.kind === "move" && o.dx > 0)) {
          const el = document.querySelector(t),
            l = el ? xT(el)[0] : undefined;
          if (l) {
            Ks(l);
          }
          return true;
        }
        return o.kind === "move";
      }
      if (focused != null && focused.closest(t) && o.kind === "B") {
        const r = n();
        if (r) {
          Ks(r);
        }
        return !!r;
      }
      return false;
    },
    (o) =>
      o != null && o.closest(e)
        ? [
            ["↑/↓", "Secciones"],
            ["A", "Entrar"],
            ["B", "Cerrar"],
          ]
        : o != null && o.closest(t)
          ? [
              ["A", "Elegir"],
              ["B", "Volver"],
            ]
          : null,
  );
}
function pN() {
  if (P2 || !("getGamepads" in navigator)) return;
  P2 = true;
  for (const [key, { nav, detail }] of Object.entries(uN)) hN(key, nav, detail);
  ro(
    "trade",
    (n) => {
      var o;
      return n.kind !== "B" ? false : ((o = document.getElementById("tr-cancel")) == null || o.click(), true);
    },
    (n) => [...AT(n && $u(n) ? n : null).filter(([o]) => o !== "B"), ["B", "Cancelar"]],
  );
  const a = (n) => {
    if (!(!n.isTrusted || !document.body.classList.contains("pad-nav"))) {
      document.body.classList.remove("pad-nav");
      Tf();
      Jl(null);
    }
  };
  let e = NaN,
    t = NaN;
  const s = (n) => {
    if (!n.isTrusted) return;
    const o = n.screenX === e && n.screenY === t;
    e = n.screenX;
    t = n.screenY;
    if (!o && (n.movementX || n.movementY)) {
      a(n);
    }
  };
  window.addEventListener("mousemove", s, { passive: true });
  window.addEventListener("pointerdown", a, { passive: true });
  window.addEventListener("keydown", a);
  requestAnimationFrame(jT);
  setInterval(() => {
    if (performance.now() - iv > 200) {
      d1(PT);
    }
  }, 100);
}
const ur = 32;
const mN = 0.12;
class qT {
  constructor(el, t, s, n) {
    __publicField(this, "canvas");
    __publicField(this, "world");
    __publicField(this, "target");
    __publicField(this, "layer", new Container());
    __publicField(this, "cursor");
    __publicField(this, "action", "a0");
    __publicField(this, "sx", 0);
    __publicField(this, "sy", 0);
    __publicField(this, "inside", false);
    __publicField(this, "holding", false);
    __publicField(this, "followIn", 0);
    __publicField(this, "cleanup", []);
    this.canvas = el;
    this.world = t;
    this.target = n;
    this.cursor = new SheetSprite(assets.sheet("ui_cursor"), "a0");
    this.cursor.loop = true;
    this.layer.addChild(this.cursor);
    this.layer.visible = false;
    s.addChild(this.layer);
    el.classList.add("ro-cursor");
    const o = (ev) => {
        if (ev.pointerType !== "mouse") return;
        const rect = el.getBoundingClientRect();
        this.sx = ev.clientX - rect.left;
        this.sy = ev.clientY - rect.top;
        this.inside = true;
      },
      i = () => {
        this.inside = false;
        this.holding = false;
      },
      r = (ev) => {
        var u, h;
        if (!(ev.pointerType !== "mouse" || ev.button !== 0)) {
          o(ev);
          if (!((h = (u = this.target).pick) != null && h.call(u, ev.clientX, ev.clientY))) {
            this.holding = true;
            this.followIn = 0;
            this.go();
          }
        }
      },
      l = (c) => {
        if (c.button === 0) {
          this.holding = false;
        }
      };
    el.addEventListener("pointermove", o);
    el.addEventListener("pointerleave", i);
    el.addEventListener("pointerdown", r);
    window.addEventListener("pointerup", l);
    this.cleanup.push(() => {
      el.removeEventListener("pointermove", o);
      el.removeEventListener("pointerleave", i);
      el.removeEventListener("pointerdown", r);
      window.removeEventListener("pointerup", l);
    });
  }
  release() {
    this.holding = false;
  }
  go() {
    const ground = this.world.pickGround(this.sx, this.sy);
    if (ground) {
      this.target.moveTo(ground.x, ground.y);
    }
  }
  update(e, t) {
    const s = this.target.rotating() ? "a4" : "a0";
    if (s !== this.action) {
      this.action = s;
      this.cursor.play(s);
      this.cursor.loop = true;
    }
    this.cursor.update(e * 1e3);
    this.layer.visible = this.inside;
    this.layer.position.set(this.sx, this.sy);
    const ground = this.inside && t ? this.world.pickGround(this.sx, this.sy) : null;
    if (ground) {
      this.world.setCellCursor(
        fxTexture("tex_grid"),
        Math.floor(ground.x / ur) * ur,
        Math.floor(ground.y / ur) * ur,
        ur,
        true,
      );
    } else {
      this.world.setCellCursor(fxTexture("tex_grid"), 0, 0, ur, false);
    }
    if (this.holding && t) {
      this.followIn -= e;
      if (this.followIn <= 0) {
        this.followIn = mN;
        this.go();
      }
    }
  }
  destroy() {
    this.cleanup.forEach((e) => e());
    this.canvas.classList.remove("ro-cursor");
    this.world.setCellCursor(undefined, 0, 0, ur, false);
    this.layer.destroy({ children: true });
  }
}
const fN = 0.45;
class _T {
  constructor(e) {
    __publicField(this, "emitters", []);
    const ambient = e.ambient;
    if (!ambient) return;
    const s = TILE / e.zoom,
      n = e.width * e.zoom,
      o = e.height * e.zoom;
    for (const emitter of ambient.emitters)
      this.emitters.push({
        id: ambient.ids[emitter.s],
        x: (n / 2 + emitter.pos[0]) * s,
        y: (o / 2 - emitter.pos[2]) * s,
        vol: emitter.vol,
        range: emitter.range * s,
        cycle: Math.max(1, emitter.cycle),
        timer: Math.random() * emitter.cycle,
      });
  }
  update(e, t, s, n, o) {
    for (const emitter of this.emitters) {
      if (((emitter.timer -= e), emitter.timer > 0)) continue;
      emitter.timer = emitter.cycle * (0.85 + Math.random() * 0.3);
      const dist = Math.hypot(emitter.x - t, emitter.y - s);
      if (dist >= emitter.range) continue;
      const l = 1 - dist / emitter.range,
        c = Math.max(-1, Math.min(1, (n(emitter.x, emitter.y) - o / 2) / (o / 2)));
      audio.playAt(emitter.id, Math.min(1, emitter.vol) * l * l * fN, c * 0.8, 3, "ambient");
    }
  }
}
const gN = { 109: ["str_bubble1", "str_bubble2", "str_bubble3", "str_bubble4"] };
const q2 = 1100;
class yN {
  constructor(e) {
    __publicField(this, "points", []);
    const t = TILE / e.zoom,
      s = e.width * e.zoom,
      n = e.height * e.zoom;
    for (const effect of e.effects) {
      const i = gN[effect.id];
      if (i) {
        this.points.push({
          ids: i,
          x: (s / 2 + effect.pos[0]) * t,
          y: (n / 2 - effect.pos[2]) * t,
          timer: Math.random() * 3,
        });
      }
    }
  }
  update(e, t, s, n) {
    for (const point of this.points) {
      if (
        ((point.timer -= e),
        point.timer > 0 ||
          ((point.timer = 1.5 + Math.random() * 2.5),
          Math.abs(point.x - t) > q2 || Math.abs(point.y - s) > q2))
      )
        continue;
      const i = effectAt(point.ids[Math.floor(Math.random() * point.ids.length)], point.x, point.y);
      if (i) {
        n(i);
      }
    }
  }
}

export { _T, pN, qT, yN };
