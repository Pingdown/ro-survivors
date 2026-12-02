import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { translate } from "../i18n/traducao.js";

const isTouchDevice =
  typeof window < "u" &&
  (window.matchMedia("(pointer: coarse)").matches ||
    "ontouchstart" in window ||
    new URLSearchParams(location.search).has("touch"));
const gN = typeof navigator < "u" && /Android/i.test(navigator.userAgent);
let AS = false;
function Zr() {
  const el = document.querySelector('meta[name="viewport"]');
  if (!el || !screen.width) return;
  const a =
    window.innerWidth > window.innerHeight
      ? Math.max(screen.width, screen.height)
      : Math.min(screen.width, screen.height);
  if (!AS && document.documentElement.clientWidth <= a * 1.15) return;
  AS = true;
  const o = `width=${a}, initial-scale=1.0, maximum-scale=1, user-scalable=no, viewport-fit=cover`;
  if (el.content !== o) {
    el.content = o;
  }
}
if (isTouchDevice) {
  if (gN) {
    Zr();
    window.addEventListener("load", Zr);
    window.addEventListener("pageshow", Zr);
    window.addEventListener("pointerdown", Zr, { once: true });
    let t = 0;
    const e = window.setInterval(() => {
      Zr();
      if (++t >= 20) {
        clearInterval(e);
      }
    }, 300);
    window.addEventListener("resize", Zr);
    window.addEventListener("orientationchange", () => setTimeout(Zr, 300));
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        Zr();
      }
    });
  }
  document.documentElement.classList.add("touch");
  document.addEventListener("contextmenu", (ev) => ev.preventDefault());
}
const nh = 56;
const ES = 250;
const vN = 12;
const bN = (t) =>
  `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`;
const yN = {
  pause: bN(
    '<rect x="6.5" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
  ),
};
class oX {
  constructor(e, a) {
    __publicField(this, "root", document.createElement("div"));
    __publicField(this, "base", document.createElement("div"));
    __publicField(this, "knob", document.createElement("div"));
    __publicField(this, "target");
    __publicField(this, "joyId", null);
    __publicField(this, "joyX", 0);
    __publicField(this, "joyY", 0);
    __publicField(this, "fingers", new Map());
    __publicField(this, "press", null);
    __publicField(this, "showTimer", 0);
    __publicField(this, "pinch", null);
    __publicField(this, "cleanup", []);
    this.target = a;
    this.root.id = "touch-ui";
    this.base.className = "joy-base hidden";
    this.knob.className = "joy-knob";
    this.base.appendChild(this.knob);
    this.root.innerHTML = `
      <button class="tc-btn tc-pause" aria-label="${translate("Pausa")}">${yN.pause}</button>`;
    this.root.appendChild(this.base);
    document.body.appendChild(this.root);
    this.root
      .querySelector(".tc-pause")
      .addEventListener("click", () => window.dispatchEvent(new Event("ro-pause")));
    const o = { passive: false },
      s = (i) => this.onStart(i),
      n = (i) => this.onMove(i),
      r = (i) => this.onEnd(i);
    e.addEventListener("touchstart", s, o);
    e.addEventListener("touchmove", n, o);
    e.addEventListener("touchend", r, o);
    e.addEventListener("touchcancel", r, o);
    this.cleanup.push(() => {
      e.removeEventListener("touchstart", s);
      e.removeEventListener("touchmove", n);
      e.removeEventListener("touchend", r);
      e.removeEventListener("touchcancel", r);
    });
  }
  onStart(ev) {
    ev.preventDefault();
    for (const o of Array.from(ev.changedTouches))
      this.fingers.set(o.identifier, { x: o.clientX, y: o.clientY });
    if (this.fingers.size >= 2) {
      this.press = null;
      this.releaseJoystick();
      this.pinch = this.gesture();
      return;
    }
    const ev2 = ev.changedTouches[0];
    if (this.joyId === null && ev2) {
      this.joyId = ev2.identifier;
      this.joyX = ev2.clientX;
      this.joyY = ev2.clientY;
      this.press = { x: ev2.clientX, y: ev2.clientY, t: performance.now(), dragged: false };
      this.base.style.left = `${ev2.clientX}px`;
      this.base.style.top = `${ev2.clientY}px`;
      this.knob.style.transform = "translate(-50%, -50%)";
      clearTimeout(this.showTimer);
      this.showTimer = window.setTimeout(() => this.base.classList.remove("hidden"), ES);
    }
  }
  onMove(ev) {
    ev.preventDefault();
    for (const a of Array.from(ev.changedTouches)) {
      if (
        (this.fingers.has(a.identifier) && this.fingers.set(a.identifier, { x: a.clientX, y: a.clientY }),
        a.identifier !== this.joyId)
      )
        continue;
      let o = a.clientX - this.joyX,
        s = a.clientY - this.joyY;
      const dist = Math.hypot(o, s);
      if (this.press && dist > vN && !this.press.dragged) {
        this.press.dragged = true;
        clearTimeout(this.showTimer);
        this.base.classList.remove("hidden");
      }
      if (dist > nh) {
        o = (o / dist) * nh;
        s = (s / dist) * nh;
      }
      this.knob.style.transform = `translate(calc(-50% + ${o}px), calc(-50% + ${s}px))`;
      const r = Math.min(1, Math.hypot(o, s) / nh),
        i = r < 0.18;
      this.target.move.x = i ? 0 : (o / (Math.hypot(o, s) || 1)) * r;
      this.target.move.y = i ? 0 : (s / (Math.hypot(o, s) || 1)) * r;
    }
    if (this.pinch && this.fingers.size >= 2) {
      const a = this.gesture();
      let o = a.ang - this.pinch.ang;
      if (o > Math.PI) {
        o -= Math.PI * 2;
      }
      if (o < -Math.PI) {
        o += Math.PI * 2;
      }
      this.target.rotateBy(o);
      if (this.pinch.dist > 0) {
        this.target.zoomBy(a.dist / this.pinch.dist);
      }
      this.pinch = a;
    }
  }
  onEnd(ev) {
    var a, o;
    ev.preventDefault();
    for (const s of Array.from(ev.changedTouches)) {
      if ((this.fingers.delete(s.identifier), s.identifier !== this.joyId)) continue;
      this.releaseJoystick();
      const press = this.press;
      this.press = null;
      if (press && !press.dragged && performance.now() - press.t < ES) {
        if ((o = (a = this.target).tap) != null) {
          o.call(a, press.x, press.y);
        }
      }
    }
    if (this.fingers.size < 2) {
      this.pinch = null;
    }
  }
  gesture() {
    const [e, a] = [...this.fingers.values()];
    return { dist: Math.hypot(a.x - e.x, a.y - e.y), ang: Math.atan2(a.y - e.y, a.x - e.x) };
  }
  releaseJoystick() {
    this.joyId = null;
    this.target.move.x = 0;
    this.target.move.y = 0;
    clearTimeout(this.showTimer);
    this.base.classList.add("hidden");
  }
  destroy() {
    clearTimeout(this.showTimer);
    this.cleanup.forEach((e) => e());
    this.target.holdKey("q", false);
    this.target.holdKey("e", false);
    this.root.remove();
  }
}
function sX(t) {
  if (!isTouchDevice) return;
  const e = () => history.pushState({ roBack: true }, "");
  window.addEventListener("pointerdown", e, { once: true });
  window.addEventListener("popstate", () => {
    e();
    t(() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape" })));
  });
}
function nX() {
  var t, e;
  if (
    !(
      !isTouchDevice ||
      document.fullscreenElement ||
      matchMedia("(display-mode: standalone)").matches ||
      (e = (t = document.documentElement).requestFullscreen) == null
    )
  ) {
    e.call(t, { navigationUI: "hide" }).catch(() => {});
  }
}

export { isTouchDevice, nX, oX, sX };
