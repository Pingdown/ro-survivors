import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { tC } from "./filtro-de-nomes.js";
import { Rb, Vr } from "../interface/instalar-app.js";
import { Db, Fx, KC, UC, VC, _4, oh, rc } from "../rede/manutencao.js";
import { Iv, Kf, Rv } from "../interface/perguntas.js";
import { HK, O1 } from "../interface/abertura-animada.js";
import { By, TA, settings } from "../config/preferencias.js";
import { QY, translate } from "../i18n/traducao.js";
import { isDevMode } from "../dados/fases-e-save.js";

var Z$ = { commit: "7e733d390", date: "2026-12-01T18:20:30.000Z" };
const AUTH = { enabled: false };
const h3 = () => {
  var a;
  return AUTH.enabled && !isDevMode() && !((a = AUTH.current) != null && a.call(AUTH));
};
function GK(a) {
  var e;
  return (e = AUTH.hasGuest) != null && e.call(AUTH) ? "register" : a === "login" ? "login" : "register";
}
const UK = () => {
  var a;
  return ((a = AUTH.current) == null ? undefined : a.call(AUTH)) ?? null;
};
const p3 = "ro-splash-tab";
const KK = { x: "https://x.com/Reven4nt", discord: "https://discord.gg/74hhp8MhXe" };
const eE = [
  { id: "goblin", weight: 5, speed: 50 },
  { id: "goblin_2", weight: 5, speed: 45 },
  { id: "goblin_3", weight: 4, speed: 43 },
  { id: "goblin_4", weight: 4, speed: 47 },
  { id: "goblin_5", weight: 4, speed: 45 },
  { id: "goblin_archer", weight: 3, speed: 27 },
  { id: "steam_goblin", weight: 2, speed: 56 },
  { id: "kobold", weight: 4, speed: 45 },
  { id: "kobold_2", weight: 3, speed: 41 },
  { id: "kobold_3", weight: 3, speed: 47 },
  { id: "kobold_archer", weight: 2, speed: 27 },
  { id: "petite", weight: 3, speed: 38 },
  { id: "petite_sky", weight: 2, speed: 52 },
  { id: "argos", weight: 2, speed: 50 },
  { id: "argiope", weight: 2, speed: 34 },
  { id: "goblin_king", weight: 1, speed: 50, size: 1.3, mvp: true },
  { id: "goblin_leader", weight: 1, speed: 52, size: 1.3, mvp: true },
  { id: "kobold_leader", weight: 1, speed: 50, size: 1.3, mvp: true },
];
const byId = (a) => document.getElementById(a);
function F1(a) {
  return fetch(`assets/sprites/${a}.json`)
    .then((e) => e.json())
    .then(
      (e) =>
        new Promise((t, s) => {
          const img = new Image();
          img.onload = () => t({ img, json: e });
          img.onerror = s;
          img.src = `assets/sprites/${e.image}`;
        }),
    );
}
class VK {
  constructor(e, t) {
    __publicField(this, "ctx");
    __publicField(this, "flyCtx");
    __publicField(this, "sheets", new Map());
    __publicField(this, "walkers", []);
    __publicField(this, "last", 0);
    __publicField(this, "drawn", 0);
    __publicField(this, "nextGroup", 0);
    __publicField(this, "raf", 0);
    __publicField(this, "w", 0);
    __publicField(this, "h", 0);
    __publicField(this, "ratio", 1);
    __publicField(this, "resize", () => {
      const e = Math.min(2, devicePixelRatio || 1);
      this.ratio = e;
      this.w = this.canvas.clientWidth;
      this.h = this.canvas.clientHeight;
      for (const [t, s] of [
        [this.canvas, this.ctx],
        [this.flyCanvas, this.flyCtx],
      ]) {
        t.width = Math.round(this.w * e);
        t.height = Math.round(this.h * e);
        s.setTransform(e, 0, 0, e, 0, 0);
        s.imageSmoothingEnabled = false;
      }
    });
    __publicField(this, "frame", (e) => {
      if (((this.raf = requestAnimationFrame(this.frame)), e - this.drawn < O1.ms)) return;
      this.drawn = e;
      if (this.canvas.clientWidth !== this.w || this.canvas.clientHeight !== this.h) {
        this.resize();
      }
      const t = Math.min(0.05, (e - (this.last || e)) / 1e3);
      this.last = e;
      if (this.sheets.size && e >= this.nextGroup && this.walkers.length < 18) {
        this.spawnGroup();
        this.nextGroup = e + 1800 + Math.random() * 3200;
      }
      this.ctx.clearRect(0, 0, this.w, this.h);
      this.flyCtx.clearRect(0, 0, this.w, this.h);
      let s = 0;
      for (const walker of this.walkers) {
        if (walker.x < this.w + 80) {
          this.walkers[s++] = walker;
        }
      }
      this.walkers.length = s;
      this.walkers.sort((n, o) => n.y - o.y);
      for (const walker of this.walkers) {
        walker.x += walker.speed * t;
        walker.time += t * 1e3;
        this.draw(walker);
      }
    });
    this.canvas = e;
    this.flyCanvas = t;
    this.ctx = e.getContext("2d");
    this.flyCtx = t.getContext("2d");
    for (const s of eE)
      F1(s.id)
        .then((n) => this.sheets.set(s.id, n))
        .catch(() => {});
    this.start();
  }
  start() {
    if (!this.raf) {
      this.last = 0;
      this.resize();
      window.addEventListener("resize", this.resize);
      this.raf = requestAnimationFrame(this.frame);
    }
  }
  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    window.removeEventListener("resize", this.resize);
    this.canvas.width = this.canvas.height = this.flyCanvas.width = this.flyCanvas.height = 0;
    this.w = this.h = 0;
  }
  pick(e = true) {
    const t = eE.filter((n) => this.sheets.has(n.id) && (e || !n.mvp));
    let s = Math.random() * t.reduce((n, o) => n + o.weight, 0);
    return t.find((n) => (s -= n.weight) < 0) ?? t[0];
  }
  spawnGroup() {
    const e = Math.random() < 0.5 ? this.pick() : null,
      t = e != null && e.mvp ? 1 : 1 + Math.floor(Math.random() * 4),
      s = 0.76 + Math.random() * 0.12;
    for (let n = 0; n < t; n++) {
      const o = e ?? this.pick(false);
      if (!o) return;
      const i = Math.min(0.9, Math.max(0.74, s + (Math.random() - 0.5) * 0.05)),
        r = (1.8 + (i - 0.72) * 2.5) * Math.max(0.75, Math.min(1.25, this.h / 900)) * (o.size ?? 1),
        l = Math.max(1, Math.round(r * this.ratio)) / this.ratio;
      this.walkers.push({
        sheet: this.sheets.get(o.id),
        x: -40 - n * (34 + Math.random() * 30) * l,
        y: i * this.h,
        alt: o.fly ? (0.04 + Math.random() * 0.04) * this.h : 0,
        speed: o.speed * (0.85 + Math.random() * 0.3) * l,
        scale: l,
        time: Math.random() * 1e3,
        fly: !!o.fly,
      });
    }
  }
  draw(e) {
    const { json, img } = e.sheet,
      walk = json.actions.walk ?? json.actions.idle,
      o = walk.dirs[6 % walk.dirs.length] ?? walk.dirs[0],
      i = json.frames[o[Math.floor(e.time / Math.max(30, walk.delay)) % o.length]];
    if (!i) return;
    const [r, l, c, u, h, m] = i,
      ctx = this.ctx,
      g = e.y;
    ctx.fillStyle = "rgba(30, 40, 70, 0.22)";
    ctx.beginPath();
    ctx.ellipse(e.x, g, 13 * e.scale, 4.5 * e.scale, 0, 0, Math.PI * 2);
    ctx.fill();
    const y = e.fly ? Math.sin(e.time / 260) * 6 * e.scale : 0,
      flyCtx = e.fly ? this.flyCtx : ctx,
      b = Math.round(e.x - h * e.scale),
      v = Math.round(e.y - e.alt + y - m * e.scale),
      x = Math.round(c * e.scale),
      k = Math.round(u * e.scale);
    if (i[7] === 1) {
      flyCtx.save();
      flyCtx.translate(b + x, v);
      flyCtx.scale(-1, 1);
      flyCtx.drawImage(img, r, l, c, u, 0, 0, x, k);
      flyCtx.restore();
    } else {
      flyCtx.drawImage(img, r, l, c, u, b, v, x, k);
    }
  }
}
let zn = null;
let Hn = null;
function WK() {
  var c;
  const legalPopupEl = byId("legal-popup"),
    legalBodyEl = byId("legal-body"),
    el = legalPopupEl.querySelector(".ro-title"),
    el2 = legalPopupEl.querySelector(".legal-open"),
    map = new Map();
  let o = "legal.html";
  const i = () => {
      var el3, f;
      const el4 = map.get(o);
      if (!el4) return;
      const el5 =
        el4.querySelector(`article[data-lang="${settings.lang}"]`) ??
        el4.querySelector('article[data-lang="en"]') ??
        el4.querySelector("article");
      el.textContent =
        ((el3 =
          el4.querySelector(`header h1 [data-lang="${settings.lang}"]`) ??
          el4.querySelector('header h1 [data-lang="en"]')) == null
          ? undefined
          : el3.textContent) ?? "";
      legalBodyEl.innerHTML = (el5 == null ? undefined : el5.innerHTML) ?? "";
      if ((f = legalBodyEl.querySelector(".back")) != null) {
        f.remove();
      }
      legalBodyEl.scrollTop = 0;
      el2.href = `${o}?lang=${settings.lang}`;
    },
    r = () => {
      legalPopupEl.classList.add("hidden");
      window.removeEventListener("keydown", l, true);
    },
    l = (u) => {
      if (u.key === "Escape" || u.key === "Enter") {
        u.stopImmediatePropagation();
        if (u.key === "Escape") {
          r();
        }
      }
    };
  for (const [u, h] of [
    ["sp-legal-link", "legal.html"],
    ["sp-credits-link", "credits.html"],
  ]) {
    if ((c = document.getElementById(u)) != null) {
      c.addEventListener("click", async (ev) => {
        ev.preventDefault();
        try {
          if (!map.has(h)) {
            map.set(
              h,
              new DOMParser().parseFromString(
                await (await fetch(h, { cache: "no-cache" })).text(),
                "text/html",
              ),
            );
          }
        } catch {
          window.open(h, "_blank", "noopener");
          return;
        }
        o = h;
        i();
        legalPopupEl.classList.remove("hidden");
        window.addEventListener("keydown", l, true);
      });
    }
  }
  byId("legal-close").onclick = r;
  legalPopupEl.addEventListener("click", (u) => {
    if (u.target === legalPopupEl) {
      r();
    }
  });
  By(() => {
    if (!legalPopupEl.classList.contains("hidden")) {
      i();
    }
  });
}
function XK(el) {
  const el2 = el.querySelector(".sp-lang-btn"),
    el3 = el.querySelector(".sp-lang-list");
  el3.innerHTML = QY.map(
    (o) =>
      `<li role="option" tabindex="-1" data-lang="${o.id}">${o.name}<small>${o.id.toUpperCase()}</small></li>`,
  ).join("");
  const s = [...el3.querySelectorAll("li")],
    n = (o) => {
      var i;
      el3.classList.toggle("hidden", !o);
      el2.setAttribute("aria-expanded", String(o));
      if (o) {
        if ((i = s.find((r) => r.getAttribute("aria-selected") === "true") ?? s[0]) != null) {
          i.focus();
        }
      }
    };
  el2.onclick = (ev) => {
    ev.stopPropagation();
    n(el3.classList.contains("hidden"));
  };
  el3.onclick = (o) => {
    const el4 = o.target.closest("[data-lang]");
    if (el4) {
      TA({ lang: el4.dataset.lang });
      n(false);
      el2.focus();
    }
  };
  el3.onkeydown = (ev) => {
    var r, l;
    const idx = s.indexOf(document.activeElement);
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      if ((r = s[(idx + (ev.key === "ArrowDown" ? 1 : s.length - 1)) % s.length]) != null) {
        r.focus();
      }
    } else {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        ev.stopPropagation();
        if ((l = document.activeElement) != null) {
          l.click();
        }
      } else {
        if (ev.key === "Escape") {
          ev.stopPropagation();
          n(false);
          el2.focus();
        }
      }
    }
  };
  document.addEventListener("pointerdown", (o) => {
    if (!el.contains(o.target)) {
      n(false);
    }
  });
  By((o) => {
    el2.querySelector("b").textContent = o.lang.toUpperCase();
    for (const i of s) i.setAttribute("aria-selected", String(i.dataset.lang === o.lang));
  });
}
function YK(a, e, t) {
  return /^\w{3,16}$/.test(a)
    ? tC(a, "light")
      ? translate("Ese nombre no está permitido.")
      : e.length < 8
        ? translate("La contraseña necesita al menos 8 caracteres.")
        : t !== undefined && e !== t
          ? translate("Las contraseñas no coinciden.")
          : ""
    : translate("El usuario lleva de 3 a 16 letras, números o _.");
}
function tE() {
  try {
    return localStorage.getItem(p3);
  } catch {
    return null;
  }
}
function JK(el, e, t) {
  const s = [...el.querySelectorAll("[data-sp-tab]")],
    el2 = el.querySelector(".sp-soon"),
    o = (v) => {
      if (v === "guest" && h3()) {
        v = GK(tE());
      }
      const x = v === "recover" ? "login" : v;
      for (const k of s) {
        k.classList.toggle("active", k.dataset.spTab === x);
        k.setAttribute("aria-selected", String(k.dataset.spTab === x));
      }
      for (const k of el.querySelectorAll("[data-sp-pane]"))
        k.classList.toggle("hidden", k.dataset.spPane !== v);
      if ((el2.classList.toggle("hidden", v === "guest" || AUTH.enabled), e(x), v !== "recover"))
        try {
          localStorage.setItem(p3, v);
        } catch {}
    };
  for (const v of s) v.onclick = () => o(v.dataset.spTab);
  const i = tE();
  o(AUTH.enabled && (i === "login" || i === "register") ? i : "guest");
  const r = (el9, x) => {
      const k = el9.querySelector("fieldset"),
        M = el9.querySelector(".sp-error");
      k.disabled = !AUTH.enabled;
      el9.onsubmit = async (ev) => {
        if ((ev.preventDefault(), !AUTH.enabled)) return;
        M.textContent = "";
        const formData = new FormData(el9);
        k.disabled = true;
        try {
          const C = x(formData);
          if (typeof C == "string") {
            M.textContent = C;
          } else {
            await C;
            t();
          }
        } catch (err) {
          M.textContent =
            err instanceof Error ? err.message : translate("No se pudo conectar con el servidor.");
        } finally {
          k.disabled = false;
        }
      };
    },
    l = (v, x) => String(v.get(x) ?? "");
  r(el.querySelector("#sp-login"), (v) => {
    const [x, k] = [l(v, "username").trim(), l(v, "password")];
    return !x || !k ? translate("Escribe tu usuario y tu contraseña.") : AUTH.login(x, k);
  });
  const el3 = el.querySelector("#sp-register"),
    el4 = el3.querySelector("[data-questions]");
  Iv(el4);
  const el5 = el3.querySelector("[name=questions]"),
    m = () => {
      el4.classList.toggle("hidden", !el5.checked);
      el.querySelector("#sp-rq-help").classList.toggle("hidden", !el5.checked);
      el.querySelector("#sp-rq-declined").classList.toggle("hidden", el5.checked);
    };
  el5.onchange = m;
  m();
  r(el3, (v) => {
    var L;
    const [x, k, M] = [l(v, "username").trim(), l(v, "password"), l(v, "password2")],
      E = v.get("questions") === "on",
      $ = E ? Kf(el4) : null,
      C = YK(x, k, M) || (E && !$ ? translate("Contesta las 5 preguntas de seguridad.") : "");
    return (
      C ||
      (!E &&
      !confirm(
        translate(
          "¿Crear la cuenta sin preguntas de seguridad? Es permanente: no podrás añadirlas después y, si pierdes la contraseña, no se podrá recuperar la cuenta.",
        ),
      )
        ? ""
        : AUTH.register(
            x,
            k,
            v.get("upload") === "on" || !!((L = AUTH.hasGuest) != null && L.call(AUTH)),
            $,
          ).then(() => Rv(el4)))
    );
  });
  const el6 = el.querySelector("#sp-recover"),
    el7 = el.querySelector("#sp-reset"),
    el8 = el6.querySelector("[data-questions]");
  Iv(el8);
  let p = "";
  const b = (v) => {
    el6.classList.toggle("hidden", v !== 1);
    el7.classList.toggle("hidden", v !== 2);
    for (const x of [el6, el7]) x.querySelector(".sp-error").textContent = "";
    if (v === 1) {
      p = "";
      el7.reset();
    } else {
      el7.querySelector("[name=password]").focus();
    }
  };
  el.querySelector("#sp-forgot").onclick = () => {
    const v = el.querySelector("#sp-login [name=username]").value.trim(),
      el9 = el6.querySelector("[name=username]");
    if (v && !el9.value) {
      el9.value = v;
    }
    b(1);
    o("recover");
  };
  el.querySelector("#sp-recover-back").onclick = () => {
    b(1);
    o("login");
  };
  el6.onsubmit = async (ev) => {
    ev.preventDefault();
    const el9 = el6.querySelector(".sp-error"),
      k = el6.querySelector("fieldset"),
      M = el6.querySelector("[name=username]").value.trim(),
      E = Kf(el8);
    if (
      ((el9.textContent = /^\w{3,16}$/.test(M)
        ? E
          ? ""
          : translate("Contesta las 5 preguntas de seguridad.")
        : translate("El usuario lleva de 3 a 16 letras, números o _.")),
      !(el9.textContent || !AUTH.enabled))
    ) {
      k.disabled = true;
      try {
        p = await AUTH.checkRecovery(M, E);
        Rv(el8);
        el7.querySelector("[name=username]").value = M;
        b(2);
      } catch (err) {
        el9.textContent =
          err instanceof Error ? err.message : translate("No se pudo conectar con el servidor.");
      } finally {
        k.disabled = false;
      }
    }
  };
  r(el7, (v) => {
    const [x, k] = [l(v, "password"), l(v, "password2")];
    return x.length < 8
      ? translate("La contraseña necesita al menos 8 caracteres.")
      : x !== k
        ? translate("Las contraseñas no coinciden.")
        : AUTH.recover(p, x).then(
            () => {
              b(1);
              el6.reset();
              o("login");
            },
            (M) => {
              throw (
                M instanceof Error &&
                  M.message === translate("Ha pasado demasiado tiempo. Vuelve a contestar las preguntas.") &&
                  (b(1), (el6.querySelector(".sp-error").textContent = M.message)),
                M
              );
            },
          );
  });
  return o;
}
function QK(el) {
  const div = document.createElement("div");
  div.className = "ro-btn primary sp-submit sp-update";
  const t = document.createElement("i");
  t.className = "sp-fill";
  const span = document.createElement("span");
  div.append(t, span);
  el.querySelector(".sp-logo").append(div);
  const n = () => {
    const { state, progress } = Vr;
    el.classList.toggle("sp-checking", state === "checking");
    el.classList.toggle("sp-updating", state === "updating");
    document.body.classList.toggle("sp-updating", state === "updating");
    const r = Math.round(progress * 100);
    span.textContent = translate("Actualizando… {p}%", { p: r });
    t.style.transform = `scaleX(${r / 100})`;
  };
  window.addEventListener("ro-update", n);
  window.addEventListener("ro-lang", n);
  n();
}
function ZK() {
  const splashEl = byId("splash");
  document.body.classList.add("sp-on");
  const spPlayEl = byId("sp-play"),
    el = spPlayEl.querySelector("span"),
    el2 = spPlayEl.querySelector(".sp-fill");
  let n = 0,
    o = "loading",
    i = "";
  QK(splashEl);
  const el3 = splashEl.querySelector(".sp-motes");
  for (let j = 0; j < 18; j++) {
    const N = document.createElement("i");
    N.style.left = `${Math.random() * 100}%`;
    N.style.animationDuration = `${9 + Math.random() * 10}s`;
    N.style.animationDelay = `${-Math.random() * 18}s`;
    el3.appendChild(N);
  }
  zn = new VK(byId("sp-parade"), byId("sp-parade-fly"));
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    Hn = new HK(splashEl.querySelector(".sp-bg"));
  }
  for (const [key, value] of Object.entries(KK))
    for (const D of document.querySelectorAll(`.sp-links .${key}`)) {
      if (value) {
        D.href = value;
      } else {
        D.classList.add("off");
        D.setAttribute("aria-disabled", "true");
        D.title = translate("Próximamente");
      }
    }
  byId("sp-version").textContent =
    `v⁠​​‌​​‌​​​‌​​‌‌‌‌‌​‌​‌​‌‌‌‌​‌‌‌‌‌⁠${Z$.date.slice(0, 10).replaceAll("-", ".")} · ${Z$.commit}`;
  const spMaintEl = byId("sp-maint"),
    c = () => {
      const j = Db() && o === "ready";
      el.textContent = j
        ? translate("En mantenimiento")
        : o === "ready"
          ? translate("¡Jugar!")
          : o === "error"
            ? i
            : translate("Cargando… {p}%", { p: n });
      if (o === "ready") {
        spPlayEl.disabled = j;
      }
      spPlayEl.classList.toggle("maint", j);
      el2.style.transform = `scaleX(${n / 100})`;
      const N = Fx();
      splashEl.classList.toggle("sp-maint-on", N.state === "maintenance");
      const D = `${N.state}|${N.at}|${N.message}|${settings.lang}`;
      if (D !== u) {
        u = D;
        g(N);
      }
      if (el4) {
        el4.textContent = `${translate("Dentro de {left}", { left: VC() })} · ${rc(N) || translate("El servidor se actualizará.")}`;
      }
    };
  let u = "",
    el4 = null;
  const m = (j, N, D = "") => {
      const element = document.createElement(j);
      element.className = N;
      element.textContent = D;
      return element;
    },
    f = async (j) => {
      const { img, json } = await F1("poring"),
        walk = json.actions.walk ?? json.actions.idle,
        B = walk.dirs[0],
        ctx = j.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      const now = performance.now(),
        Y = (G) => {
          if (!j.isConnected) return;
          const O = json.frames[B[Math.floor((G - now) / Math.max(30, walk.delay)) % B.length]];
          if (
            (ctx.clearRect(0, 0, j.width, j.height),
            (ctx.fillStyle = "rgba(30, 40, 70, 0.18)"),
            ctx.beginPath(),
            ctx.ellipse(32, 52, 13, 4, 0, 0, Math.PI * 2),
            ctx.fill(),
            O)
          ) {
            const [A, _, F, V, J, ne] = O;
            ctx.drawImage(img, A, _, F, V, Math.round(32 - J), Math.round(52 - ne), F, V);
          }
          requestAnimationFrame(Y);
        };
      requestAnimationFrame(Y);
    },
    g = (j) => {
      if (
        (spMaintEl.replaceChildren(),
        (el4 = null),
        (spMaintEl.className = `sp-maint ${j.state}${j.state === "ok" ? " hidden" : ""}`),
        j.state === "maintenance")
      ) {
        const N = m("div", "sp-maint-art"),
          canvas = document.createElement("canvas");
        canvas.width = canvas.height = 64;
        N.append(canvas);
        f(canvas);
        const R = m("div", "sp-maint-dots");
        R.append(m("i", ""), m("i", ""), m("i", ""));
        const B = m("button", "ro-btn primary sp-submit sp-maint-retry", translate("Volver a comprobar"));
        B.onclick = async () => {
          if (
            ((B.disabled = true),
            (B.textContent = translate("Comprobando…")),
            (await _4()).state !== "maintenance")
          )
            return location.reload();
          B.textContent = translate("Seguimos en ello");
          setTimeout(() => {
            B.disabled = false;
            B.textContent = translate("Volver a comprobar");
          }, 2500);
        };
        spMaintEl.append(
          N,
          m("b", "sp-maint-title", translate("En mantenimiento")),
          m("p", "sp-maint-text", oh(j)),
          R,
          B,
        );
      } else if (j.state === "warn") {
        el4 = m("span", "sp-maint-left");
        spMaintEl.append(
          m("b", "sp-maint-when", translate("Mantenimiento a las {time}", { time: KC(j) })),
          el4,
        );
      } else {
        if (j.state === "info") {
          spMaintEl.append(m("b", "sp-maint-when", translate("Aviso")), m("span", "sp-maint-left", rc(j)));
        }
      }
    };
  UC(() => c());
  setInterval(() => Fx().state === "warn" && c(), 1e3);
  XK(byId("sp-lang"));
  WK();
  By(() => c());
  c();
  const y = (j) => {
      if (j === "menu") {
        splashEl.classList.remove("hidden", "leaving");
      }
      splashEl.classList.add("menu");
      document.body.classList.toggle("sp-backdrop", j === "menu");
      document.body.classList.toggle("sp-on", j === "menu");
      if (j === "menu") {
        if (zn != null) {
          zn.start();
        }
        if (Hn != null) {
          Hn.start();
        }
      } else {
        if (zn != null) {
          zn.stop();
        }
        if (Hn != null) {
          Hn.stop();
        }
        splashEl.classList.add("hidden");
      }
    },
    p = () => {
      spPlayEl.onclick = null;
      window.removeEventListener("keydown", x);
      y("menu");
    };
  let b = "guest",
    v = null;
  const x = (j) => {
    var N;
    if (
      ((N = j.target) == null ? undefined : N.tagName) !== "INPUT" &&
      b === "guest" &&
      o === "ready" &&
      (j.key === "Enter" || j.key === " ")
    ) {
      spPlayEl.click();
    }
  };
  window.addEventListener("keydown", x);
  const k = JK(
      splashEl,
      (j) => (b = j),
      () => {
        if (o === "ready") {
          spPlayEl.click();
        }
      },
    ),
    el5 = splashEl.querySelector('[data-sp-tab="guest"]'),
    el6 = splashEl.querySelector('[data-sp-tab="login"]'),
    spLeaveEl = byId("sp-leave"),
    el7 = splashEl.querySelector("#sp-guest-note"),
    el8 = splashEl.querySelector("#sp-upload"),
    el9 = splashEl.querySelector("#sp-upload-note"),
    q = () => {
      var R, B, U;
      el5.textContent = UK() ?? translate("Invitado");
      const j = !!((R = AUTH.current) != null && R.call(AUTH));
      el6.classList.toggle("hidden", j);
      spLeaveEl.classList.toggle("hidden", !j);
      const N = h3();
      el5.classList.toggle("hidden", N);
      el7.classList.toggle("hidden", !N || !((B = AUTH.hasGuest) != null && B.call(AUTH)));
      const D = N && !!((U = AUTH.hasGuest) != null && U.call(AUTH));
      if (el8 != null) {
        el8.classList.toggle("hidden", D);
      }
      if (el9 != null) {
        el9.classList.toggle("hidden", D);
      }
      if ((j && (b === "login" || b === "register")) || (N && b === "guest")) {
        k("guest");
      }
    };
  q();
  window.addEventListener("ro-account", q);
  window.addEventListener("ro-lang", q);
  spLeaveEl.onclick = async () => {
    var j;
    spLeaveEl.disabled = true;
    try {
      await ((j = AUTH.logout) == null ? undefined : j.call(AUTH));
    } finally {
      spLeaveEl.disabled = false;
    }
    k("guest");
  };
  return {
    progress(j) {
      n = Math.round(j * 100);
      c();
    },
    fail(j) {
      o = "error";
      i = j;
      spPlayEl.disabled = false;
      spPlayEl.onclick = () => void Rb(true).then((N) => N || location.reload());
      c();
    },
    ready(j) {
      o = "ready";
      n = 100;
      spPlayEl.disabled = false;
      spPlayEl.classList.add("ready");
      c();
      v = () => {
        if (!Db()) {
          p();
          j();
        }
      };
      spPlayEl.onclick = v;
    },
    welcome(j = "guest") {
      k(j);
      splashEl.classList.remove("menu", "hidden", "leaving");
      document.body.classList.remove("sp-backdrop");
      document.body.classList.add("sp-on");
      if (zn != null) {
        zn.start();
      }
      if (Hn != null) {
        Hn.start();
      }
      spPlayEl.onclick = v;
      window.addEventListener("keydown", x);
    },
    menu() {
      p();
    },
    hide() {
      spPlayEl.onclick = null;
      window.removeEventListener("keydown", x);
      y("off");
    },
  };
}
const eV = "priest";
const tV = "acolyte";
const aE = "Ms008";
const aV = { gender: "f", hair: 4, hairColor: 1, cloth: 3 };
const sV = { headTop: 5504, weapon: 1613, shield: 2114 };

export { AUTH, F1, ZK, aE, aV, eV, sV, tV };
