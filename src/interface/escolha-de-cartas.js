import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Jo } from "../seguranca/caixa-preta.js";
import { xx } from "../seguranca/anti-bot.js";
import { CD, kD, qD, xD } from "../_ordem/jogo.js";
import { WY, YY, fullItemName, itemIconUrl } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { qualityColor } from "../itens/qualidades.js";

const byId_6 = (a) => document.getElementById(a);
const Tx = (a, e) =>
  `<button class="pk-act" data-act="${e}" title="${a.title}"${a.disabled ? " disabled" : ""}>${a.label}${a.left !== undefined ? `<small>${a.left}</small>` : ""}</button>`;
let qo = null;
const Ai = 4;
const z6 = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
const H6 = `precision mediump float;
uniform vec2 uRes; uniform float uTime; uniform float uScale;
uniform vec4 uRect[${Ai}]; uniform vec3 uColor[${Ai}]; uniform float uInt[${Ai}];
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float v = 0.0; float a = 0.5; for (int k = 0; k < 4; k++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
float sdBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = vec3(0.0); float alpha = 0.0;
  for (int k = 0; k < ${Ai}; k++) {
    float it = uInt[k];
    if (it < 0.002) continue;
    vec2 p = px - uRect[k].xy;
    float d = sdBox(p, uRect[k].zw, 12.0 * uScale) / uScale;
    if (d < -2.0) continue;
    float ang = atan(p.y, p.x);
    // llamas que suben (el ruido se desplaza hacia arriba) y una ola de brillo que gira alrededor
    float n = fbm((px - uRect[k].xy) / uScale * 0.032 + vec2(0.0, uTime * 1.7));
    float sweep = 0.6 + 0.4 * sin(ang * 3.0 - uTime * 2.4);
    // las llamas suben más por arriba que por abajo
    float up = 1.0 + 0.7 * clamp(-p.y / uRect[k].w, 0.0, 1.0);
    float reach = (24.0 + 74.0 * n * sweep * up) * min(it, 1.6);
    float g = pow(clamp(1.0 - max(d, 0.0) / reach, 0.0, 1.0), 1.5) * (0.45 + 0.75 * n);
    // halo pegado a la carta, igual por todos los lados, y un borde casi blanco
    float halo = exp(-max(d, 0.0) / 14.0) * 0.75;
    float rim = exp(-abs(d) * 0.25);
    vec3 c = uColor[k];
    vec3 hot = mix(c, vec3(1.0), 0.6);
    float a = clamp((g * 1.3 + halo + rim * 0.6) * it, 0.0, 1.0);
    col += mix(c, hot, rim) * a;
    alpha = max(alpha, a);
  }
  gl_FragColor = vec4(col, alpha);
}`;
class G6 {
  constructor(e) {
    __publicField(this, "gl");
    __publicField(this, "prog");
    __publicField(this, "u", {});
    this.canvas = e;
    const ctx = e.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!ctx) throw new Error("sin WebGL");
    this.gl = ctx;
    const s = (r, l) => {
        const shader = ctx.createShader(r);
        if (
          (ctx.shaderSource(shader, l),
          ctx.compileShader(shader),
          !ctx.getShaderParameter(shader, ctx.COMPILE_STATUS))
        )
          throw new Error(ctx.getShaderInfoLog(shader) ?? "shader");
        return shader;
      },
      program = ctx.createProgram();
    if (
      (ctx.attachShader(program, s(ctx.VERTEX_SHADER, z6)),
      ctx.attachShader(program, s(ctx.FRAGMENT_SHADER, H6)),
      ctx.linkProgram(program),
      !ctx.getProgramParameter(program, ctx.LINK_STATUS))
    )
      throw new Error(ctx.getProgramInfoLog(program) ?? "link");
    this.prog = program;
    ctx.useProgram(program);
    const buffer = ctx.createBuffer();
    ctx.bindBuffer(ctx.ARRAY_BUFFER, buffer);
    ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
    const attribLocation = ctx.getAttribLocation(program, "p");
    ctx.enableVertexAttribArray(attribLocation);
    ctx.vertexAttribPointer(attribLocation, 2, ctx.FLOAT, false, 0, 0);
    for (const r of ["uRes", "uTime", "uScale", "uRect", "uColor", "uInt"])
      this.u[r] = ctx.getUniformLocation(program, r);
  }
  draw(e, t) {
    const s = this.gl,
      devicePixelRatio = window.devicePixelRatio || 1,
      o = Math.round(window.innerWidth * devicePixelRatio),
      i = Math.round(window.innerHeight * devicePixelRatio);
    if (
      ((this.canvas.width !== o || this.canvas.height !== i) &&
        ((this.canvas.width = o), (this.canvas.height = i)),
      s.viewport(0, 0, o, i),
      s.clearColor(0, 0, 0, 0),
      s.clear(s.COLOR_BUFFER_BIT),
      !t.some((u) => u.intensity > 0.002))
    )
      return;
    const arr = new Float32Array(Ai * 4),
      arr2 = new Float32Array(Ai * 3),
      arr3 = new Float32Array(Ai);
    t.slice(0, Ai).forEach((u, h) => {
      arr.set(
        [
          (u.rect.left + u.rect.width / 2) * devicePixelRatio,
          (u.rect.top + u.rect.height / 2) * devicePixelRatio,
          (u.rect.width / 2) * devicePixelRatio,
          (u.rect.height / 2) * devicePixelRatio,
        ],
        h * 4,
      );
      arr2.set(u.color, h * 3);
      arr3[h] = u.intensity;
    });
    s.useProgram(this.prog);
    s.uniform2f(this.u.uRes, o, i);
    s.uniform1f(this.u.uTime, e);
    s.uniform1f(this.u.uScale, devicePixelRatio * Xi());
    s.uniform4fv(this.u.uRect, arr);
    s.uniform3fv(this.u.uColor, arr2);
    s.uniform1fv(this.u.uInt, arr3);
    s.drawArrays(s.TRIANGLE_STRIP, 0, 4);
  }
  clear() {
    this.gl.clearColor(0, 0, 0, 0);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT);
  }
}
let El;
function AC() {
  if (El === undefined) {
    if (isTouchDevice) {
      El = null;
      byId_6("picker").classList.add("no-gl");
      return El;
    }
    try {
      El = new G6(byId_6("pk-aura"));
    } catch {
      El = null;
      byId_6("picker").classList.add("no-gl");
    }
  }
  return El;
}
const Ax = (a) => {
  const e = parseInt(a.replace("#", ""), 16);
  return [((e >> 16) & 255) / 255, ((e >> 8) & 255) / 255, (e & 255) / 255];
};
function Lx(a, e, t) {
  return Array.from({ length: a }, (s, n) => {
    const o = (n / a) * Math.PI * 2 + Math.random() * 0.4,
      i = e * (0.6 + Math.random() * 0.6);
    return `<i class="dr-p" style="--x:${Math.round(Math.cos(o) * i)}px;--y:${Math.round(Math.sin(o) * i)}px;--d:${(t + Math.random() * 0.25).toFixed(2)}s;--s:${(0.6 + Math.random()).toFixed(2)}"></i>`;
  }).join("");
}
function closeSkillPicker() {
  var a;
  if (qo != null) {
    qo();
  }
  qo = null;
  if ((a = AC()) != null) {
    a.clear();
  }
  if (!byId_6("picker").classList.contains("hidden")) {
    Jo("cartas cerradas");
  }
  byId_6("picker").classList.add("hidden");
  byId_6("pk-cards").innerHTML = "";
}
function ml(a) {
  var D;
  if (qo != null) {
    qo();
  }
  const pickerEl = byId_6("picker"),
    len = a.cards.length;
  Jo(`cartas «${a.title}» ×${len}${a.again ? " (otra vez)" : ""}`);
  pickerEl.classList.toggle("again", !!a.again);
  byId_6("pk-title").textContent = a.title;
  byId_6("pk-sub").textContent = a.subtitle ?? "";
  byId_6("pk-gain").textContent = a.gain ?? "";
  byId_6("pk-gain").classList.toggle("hidden", !a.gain);
  byId_6("lu-sockets").classList.toggle("hidden", a.extra !== "sockets");
  byId_6("pk-hint").textContent = a.hint ?? (len > 1 ? translate("Elige una carta (1–{n})", { n: len }) : "");
  const pkCardsEl = byId_6("pk-cards");
  pkCardsEl.style.setProperty("--n", String(len));
  pkCardsEl.classList.toggle("many", len > 4);
  pkCardsEl.classList.toggle("compact", !!a.compact);
  pkCardsEl.classList.toggle(
    "has-acts",
    a.cards.some((card) => {
      var B;
      return (B = card.actions) == null ? undefined : B.length;
    }),
  );
  pkCardsEl.innerHTML = a.cards
    .map((card, B) => {
      var U;
      return `<div class="pk-slot${a.again && !a.again.fresh.includes(B) ? " still" : ""}" style="--q:${card.color};--i:${B}">
        <div class="pk-pop">${isTouchDevice ? "" : Lx(14, 150, 0.25 + B * 0.12)}
          <button class="pk-card" data-i="${B}">
            <span class="pk-key">${B + 1}</span>
            ${card.badge ? `<span class="pk-badge">${card.badge}</span>` : ""}
            ${card.fresh ? `<span class="pk-ribbon"><span>${card.fresh}</span></span>` : ""}
            <span class="pk-art"><img src="${card.icon}" alt=""></span>
            <b class="pk-name">${card.name}</b>
            ${card.sub ? `<small class="pk-sub">${card.sub}</small>` : ""}
            <ul class="pk-lines">${card.lines.map((line) => `<li>${line}</li>`).join("")}</ul>
            ${card.swap ? `<span class="pk-swap"><span class="pk-swap-ico">⇄</span><img src="${card.swap.icon}" alt=""><span>${card.swap.text}</span></span>` : ""}
            ${card.mark ? `<span class="pk-mark">${card.mark}</span>` : ""}
          </button>
          ${card.confirm ? `<div class="pk-back"><div class="pk-back-icons"><img src="${card.confirm.from}" alt=""><span>➜</span><img src="${card.confirm.to}" alt=""></div><b>${card.confirm.question}</b>${card.confirm.note ? `<small>${card.confirm.note}</small>` : ""}<div class="pk-back-btns"><button class="ro-btn primary" data-yes>${translate("Sí, cambiar")}</button><button class="ro-btn" data-no>${translate("No")}</button></div></div>` : ""}
          ${(U = card.actions) != null && U.length ? `<div class="pk-acts">${card.actions.map((action, Y) => Tx(action, `${B}:${Y}`)).join("")}</div>` : ""}
        </div>
      </div>`;
    })
    .join("");
  let pkBarEl = document.getElementById("pk-bar");
  if (!pkBarEl) {
    pkBarEl = document.createElement("div");
    pkBarEl.id = "pk-bar";
    byId_6("pk-hint").after(pkBarEl);
  }
  pkBarEl.innerHTML = (a.bar ?? []).map((R, B) => Tx(R, `bar:${B}`)).join("");
  pkBarEl.classList.toggle("hidden", !((D = a.bar) != null && D.length));
  let pkTimerEl = document.getElementById("pk-timer");
  if (
    (pkTimerEl ||
      ((pkTimerEl = document.createElement("div")),
      (pkTimerEl.id = "pk-timer"),
      byId_6("pk-sub").after(pkTimerEl)),
    pkTimerEl.classList.toggle("hidden", !a.deadline),
    pickerEl.classList.remove("hidden", "closing"),
    pkCardsEl.classList.contains("has-acts"))
  ) {
    const R = () => {
      let B = 0;
      for (const U of pkCardsEl.querySelectorAll(".pk-acts")) B = Math.max(B, U.offsetHeight);
      pkCardsEl.style.setProperty("--acts-h", `${B}px`);
    };
    R();
    if (document.fonts.status !== "loaded") {
      document.fonts.ready.then(R);
    }
  }
  const i = [...pkCardsEl.querySelectorAll(".pk-card")],
    r = a.cards.map((card) => Ax(card.color)),
    l = i.map(() => 0);
  let c = -1,
    u = -1;
  const now = performance.now();
  let m = !!a.locked;
  const f = 380 + len * 120,
    g = () => !m && performance.now() - now > f,
    y = AC();
  let p = 0,
    now2 = performance.now();
  const v = (R) => {
    const B = Math.min(0.05, (R - now2) / 1e3);
    now2 = R;
    i.forEach((U, z) => {
      const Y = z === u || (a.all && u >= 0) ? 1.6 : u >= 0 ? 0 : z === c ? 1 : 0;
      l[z] += (Y - l[z]) * Math.min(1, B * (Y > l[z] ? 9 : 5));
    });
    if (y != null) {
      y.draw(
        R / 1e3,
        i.map((U, z) => ({ rect: U.getBoundingClientRect(), color: r[z], intensity: l[z] })),
      );
    }
    p = requestAnimationFrame(v);
  };
  p = requestAnimationFrame(v);
  const x = [...pkCardsEl.querySelectorAll(".pk-slot")];
  let k = -1;
  const M = (R, B) => {
      const el = x[R],
        el2 = el.querySelector(".pk-back");
      if (el2) {
        el2.style.minHeight = `${i[R].offsetHeight}px`;
      }
      el.classList.remove("flip");
      el.offsetWidth;
      el.classList.add("flip");
      window.setTimeout(() => {
        var Y;
        if (!(u >= 0)) {
          el.classList.toggle("asking", B);
          if (B) {
            if ((Y = el.querySelector("[data-yes]")) != null) {
              Y.focus({ preventScroll: true });
            }
          }
        }
      }, 160);
    },
    E = () => {
      if (!(k < 0)) {
        M(k, false);
        k = -1;
      }
    },
    $ = (R) => {
      if (!(u >= 0 || !g() || R < 0 || R >= len)) {
        if (a.cards[R].confirm && k !== R) {
          E();
          k = R;
          return M(R, true);
        }
        C(R);
      }
    },
    C = (R, B = false) => {
      if (u >= 0 || !g() || R < 0 || R >= len) return;
      if (!B) {
        qD(performance.now() - now, f);
      }
      u = R;
      qo = null;
      window.removeEventListener("keydown", T);
      window.removeEventListener("keydown", q, true);
      pkBarEl.classList.add("hidden");
      const U = x;
      for (const z of U) z.classList.remove("asking", "flip");
      U.forEach((el, Y) => {
        el.classList.remove("still");
        el.classList.add(Y === R || a.all ? "chosen" : "gone");
      });
      for (const [key, value] of U.entries()) {
        if (key === R || a.all) {
          value
            .querySelector(".pk-pop")
            .insertAdjacentHTML(
              "beforeend",
              `<span class="pk-flash"></span>${Lx(isTouchDevice ? 10 : 26, 230, 0)}`,
            );
        }
      }
      pickerEl.classList.add("closing");
      window.setTimeout(() => {
        cancelAnimationFrame(p);
        if (y != null) {
          y.clear();
        }
        pickerEl.classList.add("hidden");
        pickerEl.classList.remove("closing");
        pkCardsEl.innerHTML = "";
        a.onPick(R);
      }, 820);
    },
    L = i.map((R, B) => {
      const parentElement = R.parentElement;
      return !parentElement || parentElement.closest(".still")
        ? 0
        : getComputedStyle(parentElement).animationName.includes("dr-in")
          ? 150 + B * 120
          : 0;
    });
  i.forEach((R, B) => {
    R.onpointerenter = () => (c = B);
    R.onpointerleave = () => {
      if (c === B) {
        c = -1;
      }
    };
    R.onfocus = () => (c = B);
    R.onclick = (z) => {
      if (!(z instanceof Event)) {
        xx("card");
      }
      const Y = performance.now() - now;
      if (Y < L[B]) {
        xD(z, R, B, Y);
      }
      kD(z, R);
      $(B);
    };
    const el = x[B].querySelector(".pk-back");
    if (el) {
      el.querySelector("[data-yes]").onclick = (ev) => {
        if (!(ev instanceof Event)) {
          xx("yes");
        }
        ev.stopPropagation();
        if (k === B) {
          C(B);
        }
      };
      el.querySelector("[data-no]").onclick = (ev) => {
        ev.stopPropagation();
        if (k === B) {
          E();
        }
      };
    }
  });
  const T = (ev) => {
    if (ev.repeat) return;
    const B = Number(ev.key);
    if (B >= 1 && B <= len) {
      $(B - 1);
    } else {
      if (k >= 0 && ev.key === "Enter") {
        ev.preventDefault();
        C(k);
      } else {
        if (a.all && (ev.key === " " || ev.key === "Enter")) {
          C(0);
        }
      }
    }
  };
  window.addEventListener("keydown", T);
  const q = (ev) => {
    if (!(ev.key !== "Escape" || k < 0 || u >= 0)) {
      ev.stopImmediatePropagation();
      ev.preventDefault();
      E();
    }
  };
  window.addEventListener("keydown", q, true);
  for (const R of pickerEl.querySelectorAll(".pk-act")) {
    const [B, U] = R.dataset.act.split(":"),
      z = B === "bar" ? a.bar[Number(U)] : a.cards[Number(B)].actions[Number(U)];
    R.onclick = (ev) => {
      ev.stopPropagation();
      if (u < 0 && !z.disabled) {
        z.run();
      }
    };
  }
  let j = 0;
  if (a.deadline) {
    const R = () => {
      if (u >= 0) return clearInterval(j);
      const B = Math.max(0, Math.ceil((a.deadline - performance.now()) / 1e3));
      pkTimerEl.textContent = translate("Elige en {s} s", { s: B });
      pkTimerEl.classList.toggle("urgent", B <= 3);
      if (B <= 0) {
        m = false;
        if (g()) {
          C(Math.floor(Math.random() * len), true);
        }
      }
    };
    R();
    j = window.setInterval(R, 250);
  }
  qo = () => {
    cancelAnimationFrame(p);
    clearInterval(j);
    window.removeEventListener("keydown", T);
    window.removeEventListener("keydown", q, true);
  };
  const N = {
    slots: [...pkCardsEl.querySelectorAll(".pk-slot")],
    cards: i,
    unlock: () => {
      m = false;
      i.forEach(
        (R, B) =>
          (r[B] = Ax(
            getComputedStyle(R.parentElement.parentElement).getPropertyValue("--q").trim() || "#ffffff",
          )),
      );
    },
  };
  U6(pkCardsEl);
  return N;
}
function U6(el) {
  const els = el.querySelectorAll(".pk-slot");
  if (!els.length) return;
  const el2 = els[Math.floor(Math.random() * els.length)].cloneNode(true);
  el2.setAttribute("aria-hidden", "true");
  el2.style.position = "absolute";
  el2.style.left = "0";
  el2.style.top = "0";
  el2.style.clipPath = "inset(50%)";
  el2.style.pointerEvents = "none";
  el2.style.animation = "none";
  for (const s of el2.querySelectorAll("button, [tabindex]")) s.tabIndex = -1;
  el2.addEventListener(
    "click",
    (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
      CD();
    },
    true,
  );
  el.insertBefore(el2, els[Math.floor(Math.random() * (els.length + 1))] ?? null);
}
const zw = ["need", "greed", "pass"];
const wd = 20;
const K6 = 6;
function LC(a, e) {
  return a === "card" ? fullItemName(e) : WY(e, "");
}
function lf(a) {
  return a === "need" ? "Need" : a === "greed" ? "Greed" : translate("Pasar");
}
class V6 {
  constructor() {
    __publicField(this, "box", document.getElementById("loot-rolls"));
    __publicField(this, "rows", new Map());
  }
  open(e, t, s, n, o) {
    const i = t === "card",
      div = document.createElement("div");
    div.className = "lr-row";
    div.innerHTML = `<div class="lr-item"><img class="${i ? "card" : ""}" src="${i ? YY(s) : itemIconUrl(s)}" alt="">
        <div><b style="color:${qualityColor(Math.max(0, n))}">${LC(t, s)}</b><small>${i ? translate("Carta") : t === "egg" ? translate("Huevo de pet") : translate("Pieza")}</small></div></div>
      <div class="lr-time"><span></span></div>
      <div class="lr-btns"><span class="lr-wait">Need / Greed…</span></div>`;
    div.onpointerdown = (ev) => ev.stopPropagation();
    this.box.append(div);
    const now = performance.now();
    this.rows.set(e, {
      el: div,
      bar: div.querySelector(".lr-time span"),
      btns: div.querySelector(".lr-btns"),
      start: now,
      until: now + o * 1e3,
      picked: false,
      closeAt: 1 / 0,
    });
  }
  picked(e, t) {
    const s = this.rows.get(e);
    if (!(!s || s.picked)) {
      s.picked = true;
      s.btns.innerHTML = `<span class="lr-wait">${translate("{c}: esperando a los demás…", { c: lf(t) })}</span>`;
    }
  }
  result(e, t, s) {
    const n = this.rows.get(e);
    if (!n) return;
    const o = (r) => zw.indexOf(r),
      i = [...t].sort((r, l) => o(r[1]) - o(l[1]) || l[2] - r[2]);
    n.btns.innerHTML = `<ul class="lr-res">${i.map(([r, l, c]) => `<li class="${r === s ? "win" : ""}"><b>${r}</b><span>${lf(l)}${l === "pass" ? "" : ` · ${c}`}</span></li>`).join("")}</ul>`;
    n.picked = true;
    n.el.classList.add("done");
    n.bar.style.width = "0%";
    n.closeAt = performance.now() + K6 * 1e3;
  }
  update() {
    const now = performance.now();
    for (const [t, s] of this.rows) {
      if (now >= s.closeAt) {
        s.el.remove();
        this.rows.delete(t);
        continue;
      }
      if (s.closeAt === 1 / 0) {
        s.bar.style.width = `${Math.max(0, (s.until - now) / (s.until - s.start)) * 100}%`;
        if (now >= s.until && !s.picked) {
          s.picked = true;
          s.btns.innerHTML = `<span class="lr-wait">${translate("Pasar")}</span>`;
        }
      }
    }
  }
  destroy() {
    this.rows.clear();
    this.box.innerHTML = "";
  }
}
const W6 = "(max-width: 720px), (max-height: 500px)";
const jx = 6;
const byId = (a) => document.getElementById(a);
function Xi() {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui")) || 1;
}
function npcDialog(a, e, t) {
  var n;
  byId("npc-name").textContent = a;
  byId("npc-text").innerHTML = e;
  const npcOptionsEl = byId("npc-options");
  npcOptionsEl.innerHTML = '<span class="spacer"></span>';
  for (const o of t) {
    const button = document.createElement("button");
    button.className = `ro-btn${o.primary ? " primary" : ""}`;
    button.textContent = o.label;
    button.onclick = () => {
      var r;
      hidePanel("npc-dialog");
      if ((r = o.run) != null) {
        r.call(o);
      }
    };
    npcOptionsEl.appendChild(button);
  }
  showPanel("npc-dialog");
  if ((n = npcOptionsEl.lastElementChild) != null) {
    n.focus();
  }
}
function od() {
  const npcDialogEl = byId("npc-dialog");
  return npcDialogEl.classList.contains("hidden")
    ? Promise.resolve()
    : new Promise((e) => {
        const mutationObserver = new MutationObserver(() => {
          if (npcDialogEl.classList.contains("hidden")) {
            mutationObserver.disconnect();
            e();
          }
        });
        mutationObserver.observe(npcDialogEl, { attributes: true, attributeFilter: ["class"] });
      });
}
function confirmDialog(a, e, t, s) {
  npcDialog(a, e, [{ label: translate("Cancelar") }, { label: t, primary: true, run: s }]);
}
function hidePanel(a) {
  byId(a).classList.add("hidden");
}
function showPanel(a) {
  byId(a).classList.remove("hidden");
}
const Px = 550;
const X6 = 14;
const qx = ["hit_fist1", "hit_fist2", "hit_fist3", "hit_fist4"];
const Y6 = `<svg class="bh-mallet" viewBox="0 0 200 100" aria-hidden="true">
  <rect x="66" y="42" width="128" height="16" rx="8" fill="#d39a5c" stroke="#5a3415" stroke-width="3"/>
  <rect x="72" y="45" width="116" height="4" rx="2" fill="#f2c48e" opacity=".7"/>
  <rect x="156" y="39" width="40" height="22" rx="10" fill="#e0533f" stroke="#5a3415" stroke-width="3"/>
  <path d="M166 40v20M176 40v20M186 40v20" stroke="#a8321f" stroke-width="3"/>
  <rect x="8" y="8" width="66" height="84" rx="14" fill="#a8703c" stroke="#4a2a10" stroke-width="4"/>
  <rect x="8" y="8" width="66" height="16" rx="7" fill="#c4cad4" stroke="#4a2a10" stroke-width="4"/>
  <rect x="8" y="76" width="66" height="16" rx="7" fill="#c4cad4" stroke="#4a2a10" stroke-width="4"/>
  <rect x="20" y="28" width="9" height="44" rx="4" fill="#fff" opacity=".35"/>
</svg>`;

export {
  LC,
  Px,
  V6,
  W6,
  X6,
  Xi,
  Y6,
  byId,
  closeSkillPicker,
  confirmDialog,
  hidePanel,
  jx,
  lf,
  ml,
  npcDialog,
  od,
  qx,
  showPanel,
  wd,
  zw,
};
