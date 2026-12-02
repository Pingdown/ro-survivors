import { g3 } from "./changelog.es.js";
import { hV } from "./changelog.en.js";
import { pV } from "./changelog.zh.js";
import { By, settings } from "../config/preferencias.js";
import { translate } from "../i18n/traducao.js";

const y3 = "ro-survivors.news-seen";
const Vf = (a) => a.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fh = (a) =>
  Vf(a)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
const mV = (a) =>
  /^(sin publicar|unreleased|para el siguiente push|for the next push|未發布|下次推送)$/i.test(a);
const fV = [
  [/^(nuevo|nueva|new|新增)$/i, "new"],
  [/^(cambio|equilibrio|change|balance|調整)$/i, "change"],
  [/^(mejora|improvement|improved|改善)$/i, "better"],
  [/^(arreglo|fix|fixed|修正)$/i, "fix"],
];
function gV(a) {
  var s;
  const match = /^\[([^\]]+)\]\s*/.exec(a);
  return match
    ? `<li><span class="news-tag tag-${((s = fV.find(([n]) => n.test(match[1].trim()))) == null ? undefined : s[1]) ?? "other"}">${Vf(match[1].trim())}</span> ${fh(a.slice(match[0].length))}</li>`
    : `<li>${fh(a)}</li>`;
}
function b3(a) {
  const e = [];
  let t = null,
    s = null,
    n = false;
  const o = () => {
      if (s !== null) {
        if (t != null) {
          t.parts.push(gV(s));
        }
      }
      s = null;
    },
    i = () => {
      o();
      if (n) {
        if (t != null) {
          t.parts.push("</ul>");
        }
      }
      n = false;
    },
    r = () => {
      i();
      if (t && !mV(t.title)) {
        e.push({ title: t.title, tab: t.title.split(/\s+[—–-]\s+/)[0], html: t.parts.join("") });
      }
      t = null;
    };
  for (const l of a.split(/\r?\n/)) {
    const c = l.trimEnd();
    if (c.startsWith("## ")) {
      r();
      t = { title: c.slice(3).trim(), parts: [] };
    } else if (t) {
      if (c.startsWith("### ")) {
        i();
        t.parts.push(`<h3>${fh(c.slice(4).trim())}</h3>`);
      } else {
        if (c.startsWith("- ")) {
          o();
          if (!n) {
            t.parts.push("<ul>");
          }
          n = true;
          s = c.slice(2).trim();
        } else {
          if (s !== null && /^\s+\S/.test(l)) {
            s += ` ${c.trim()}`;
          } else {
            if (c.trim()) {
              if (!n) {
                t.parts.push(`<p>${fh(c.trim())}</p>`);
              }
            } else {
              o();
            }
          }
        }
      }
    } else continue;
  }
  r();
  return e;
}
function v3() {
  const a = b3(g3)
    .map((t) => t.title + t.html)
    .join("|");
  let e = 0;
  for (let t = 0; t < a.length; t++) e = (e * 31 + a.charCodeAt(t)) | 0;
  return String(e);
}
function yV() {
  try {
    return localStorage.getItem(y3) === v3();
  } catch {
    return true;
  }
}
function bV() {
  const a = (c) => document.getElementById(c),
    el = a("news-btn"),
    el2 = a("news-popup"),
    el3 = a("news-tabs"),
    el4 = a("news-body");
  let o = 0;
  const i = (c) => {
    var m;
    const u = b3(settings.lang === "es" ? g3 : settings.lang === "zh-TW" ? pV : hV);
    o = Math.min(c, Math.max(0, u.length - 1));
    el3.innerHTML = u
      .map(
        (f, g) => `<button role="tab" class="${g === o ? "active" : ""}" data-i="${g}">${Vf(f.tab)}</button>`,
      )
      .join("");
    el3.classList.toggle("hidden", !u.length);
    const h = u[o];
    el4.innerHTML = h
      ? `<h2>${fh(h.title)}</h2>${h.html}`
      : `<p class="news-empty">${Vf(translate("Pronto habrá novedades."))}</p>`;
    el4.scrollTop = 0;
    if ((m = el3.querySelector(".active")) != null) {
      m.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };
  el3.onclick = (c) => {
    const el5 = c.target.closest("[data-i]");
    if (el5) {
      i(Number(el5.dataset.i));
    }
  };
  el.classList.toggle("fresh", !yV());
  const r = () => {
      el2.classList.add("hidden");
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
  el.onclick = () => {
    i(0);
    el2.classList.remove("hidden");
    window.addEventListener("keydown", l, true);
    el.classList.remove("fresh");
    try {
      localStorage.setItem(y3, v3());
    } catch {}
  };
  a("news-close").onclick = r;
  el2.addEventListener("click", (c) => {
    if (c.target === el2) {
      r();
    }
  });
  By(() => {
    if (!el2.classList.contains("hidden")) {
      i(o);
    }
  });
}

export { bV };
