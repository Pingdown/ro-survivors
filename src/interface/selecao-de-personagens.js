import { Ga, Ho, Nc, accountStats, bg, loadCharacters } from "../conta/conta-e-personagens.js";
import { hidePanel, showPanel } from "./escolha-de-cartas.js";
import { aD, eD, loggedAccount, tD } from "../rede/servidor.js";
import { Xc } from "../itens/comercio.js";
import { Iv, Kf, Rv } from "./perguntas.js";
import { F1 } from "../conta/login.js";
import { settings } from "../config/preferencias.js";
import { translate } from "../i18n/traducao.js";

const byId = (a) => document.getElementById(a);
let sE = false;
function nV(el, e) {
  const el2 = el.querySelector("fieldset"),
    el3 = el.querySelector(".sp-error");
  el.onsubmit = async (ev) => {
    ev.preventDefault();
    el3.textContent = "";
    const formData = new FormData(el);
    el2.disabled = true;
    try {
      await e(formData);
    } catch (err) {
      el3.textContent = err instanceof Error ? err.message : String(err);
    } finally {
      el2.disabled = false;
    }
  };
}
const m3 = (a) => {
  if (a.key === "Escape" || a.key === "Enter") {
    a.stopImmediatePropagation();
  }
};
function oV() {
  if (sE) return;
  sE = true;
  const accQuestionsEl = byId("acc-questions"),
    el = accQuestionsEl.querySelector("[data-questions]");
  Iv(el);
  nV(accQuestionsEl, async () => {
    const t = Kf(el);
    if (!t) throw new Error(translate("Contesta las 5 preguntas de seguridad."));
    await aD(t);
    accQuestionsEl.reset();
    Rv(el);
    nE();
    alert(
      translate(
        "Preguntas de seguridad guardadas. Recuerda tus respuestas: son la única forma de recuperar la cuenta.",
      ),
    );
    return "";
  });
  byId("acc-decline").onclick = async () => {
    if (
      !confirm(
        translate(
          "¿Seguro que no quieres preguntas de seguridad? Es permanente: no te las volveremos a ofrecer y, si pierdes la contraseña, no se podrá recuperar la cuenta.",
        ),
      )
    )
      return;
    const el2 = accQuestionsEl.querySelector(".sp-error");
    el2.textContent = "";
    try {
      await tD();
      nE();
    } catch (err) {
      el2.textContent = err instanceof Error ? err.message : String(err);
    }
  };
}
function iV(a) {
  if (loggedAccount()) {
    oV();
    for (const e of document.querySelectorAll("#account-popup .sp-error")) e.textContent = "";
    byId("acc-why-none").classList.toggle("hidden", a !== "none");
    byId("acc-why-reset").classList.toggle("hidden", a !== "reset");
    showPanel("account-popup");
    byId("account-popup").querySelector(".ro-body").scrollTop = 0;
    window.addEventListener("keydown", m3, true);
  }
}
function nE() {
  hidePanel("account-popup");
  window.removeEventListener("keydown", m3, true);
}
function rV() {
  const a = eD();
  if (a === "none" || a === "reset") {
    iV(a);
  }
}
const Im = ["poring", "drops", "poporing"];
const f3 = "ro-survivors.profile.v1";
function lV() {
  try {
    const data = JSON.parse(localStorage.getItem(f3) ?? "{}");
    return { portrait: Im.includes(data.portrait ?? "") ? data.portrait : Im[0] };
  } catch {
    return { portrait: Im[0] };
  }
}
function cV(a) {
  try {
    localStorage.setItem(f3, JSON.stringify(a));
  } catch {}
}
const G0 = new Map();
const dV = (a) => (G0.has(a) || G0.set(a, F1(a)), G0.get(a));
async function oE(a, e) {
  const { img, json } = await dV(e),
    o = (json.actions.idle ?? Object.values(json.actions)[0]).dirs[0]
      .map((p) => json.frames[p])
      .filter(Boolean),
    [i, r, l, c] = o.reduce((p, b) => (b[2] * b[3] > p[2] * p[3] ? b : p)),
    u = Math.min(c, Math.round(l * 1.15)),
    ctx = a.getContext("2d"),
    width = a.width;
  ctx.clearRect(0, 0, width, width);
  ctx.imageSmoothingEnabled = false;
  const f = Math.min((width * 0.78) / l, (width * 0.78) / u, 6),
    g = l * f,
    y = u * f;
  ctx.drawImage(
    img,
    i,
    r,
    l,
    u,
    Math.round((width - g) / 2),
    Math.round((width - y) / 2 + width * 0.04),
    Math.round(g),
    Math.round(y),
  );
}
function uV(a) {
  const e = (c) => document.getElementById(c);
  let t = lV();
  const el = e("pb-portrait").querySelector("canvas"),
    n = () => {
      oE(el, t.portrait);
      const c = loggedAccount();
      e("pb-name").textContent = c ? c.name : translate("Invitado");
      e("pb-kind").textContent = translate("Personajes {n}/{max}", {
        n: loadCharacters().length,
        max: bg,
      });
      e("pb-register").classList.toggle("hidden", !!c);
      e("pb-exit").title = c
        ? translate("Cerrar la sesión y volver a la portada")
        : translate("Volver a la portada");
      const u = accountStats(),
        len = Ga.filter((m) => Nc(m, u)).length;
      e("pb-ach-fill").style.width = `${Ga.length ? (len / Ga.length) * 100 : 0}%`;
      e("pb-ach-text").textContent = `${len}/${Ga.length}`;
      e("pb-kafra").innerHTML = Xc(Ho(), (m) => m.toLocaleString(settings.lang), true);
    };
  n();
  window.addEventListener("ro-lang", n);
  window.addEventListener("ro-account", n);
  new MutationObserver(() => {
    if (!document.getElementById("charselect").classList.contains("hidden")) {
      n();
      rV();
    }
  }).observe(document.getElementById("charselect"), { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(n).observe(e("slots"), { childList: true });
  const el2 = e("pb-grid"),
    i = () => {
      el2.innerHTML = "";
      for (const c of Im) {
        const button = document.createElement("button");
        button.className = "pb-tile" + (c === t.portrait ? " active" : "");
        button.dataset.id = c;
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 128;
        button.appendChild(canvas);
        el2.appendChild(button);
        oE(canvas, c);
      }
    },
    r = () => {
      hidePanel("portrait-picker");
      window.removeEventListener("keydown", l, true);
    },
    l = (c) => {
      if (c.key === "Escape" || c.key === "Enter") {
        c.stopImmediatePropagation();
        if (c.key === "Escape") {
          r();
        }
      }
    };
  e("pb-portrait").onclick = () => {
    i();
    showPanel("portrait-picker");
    window.addEventListener("keydown", l, true);
  };
  el2.onclick = (c) => {
    const el3 = c.target.closest(".pb-tile");
    if (el3) {
      t = { ...t, portrait: el3.dataset.id };
      cV(t);
      n();
      r();
    }
  };
  e("pb-close").onclick = r;
  e("pb-register").onclick = a.onCreateAccount;
  e("pb-exit").onclick = a.onExit;
}

export { uV };
