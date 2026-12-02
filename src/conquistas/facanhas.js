import {
  Bi,
  Ew,
  Ga,
  LI,
  Nc,
  PI,
  TI,
  Yu,
  accountStats,
  iC,
  kb,
  nC,
  qI,
  wb,
  xb,
} from "../conta/conta-e-personagens.js";
import { hidePanel, showPanel } from "../interface/escolha-de-cartas.js";
import { audio, itemIconUrl, itemName } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { SECOND_JOBS } from "../dados/classes.js";

const byId = (a) => document.getElementById(a);
function RG(a) {
  const e = accountStats(),
    set = new Set(Ga.filter((f) => Nc(f, e) && !e.seen.includes(f.id)).map((f) => f.id));
  LI();
  let s = "perks",
    n = "all",
    o = "";
  const i = () => {
      const f = accountStats();
      byId("chr-points").innerHTML =
        `${translate("Puntos de hazaña")}: <b>${kb(f)}</b> <small>/ ${iC(f)}</small>`;
    },
    r = (f, g, y) => {
      const p = Yu(g, f.id),
        len = f.cost.length,
        v = p < len ? f.cost[p] : 0,
        x = Array.from({ length: len }, ($, C) => `<i class="${C < p ? "on" : ""}"></i>`).join(""),
        k = xb(g, f.id),
        M =
          p >= len && Ew.has(f.id)
            ? `<button class="ro-btn small${k ? "" : " primary"}" data-toggle="${f.id}">${translate(k ? "Desactivar" : "Activar")}</button>`
            : p >= len
              ? `<span class="chr-maxed">${translate("Completa")}</span>`
              : `<button class="ro-btn small${y >= v ? " primary" : ""}" data-perk="${f.id}"${y >= v ? "" : " disabled"}>${translate("Mejorar")} · ${v}</button>`,
        E =
          len > 1
            ? translate("{n}/{max} usos por partida", { n: p, max: len })
            : translate(p ? (k ? "Desbloqueada" : "Desactivada") : "Sin desbloquear");
      return `<div class="chr-perk"><div class="chr-info"><b>${translate(f.name)}</b><small>${translate(f.desc)}</small><div class="chr-pips">${x}<span>${E}</span></div></div>${M}</div>`;
    },
    l = () => {
      const f = accountStats(),
        g = kb(f);
      byId("chr-perks").innerHTML =
        `<div class="chr-list">${Bi.map((y) => r(y, f, g)).join("")}</div><div class="info-panel">${o || `<span class="muted">${translate("Cada rango es un uso más por partida. Los usos se ven como botones en las cartas al subir de nivel.")}</span>`}</div>`;
      byId("chr-perks")
        .querySelectorAll("[data-perk]")
        .forEach((el) => {
          el.onclick = () => {
            const p = Bi.find((b) => b.id === el.dataset.perk);
            if (PI(p.id)) {
              audio.ui("ef_blessing", 0.5);
              o = translate("¡{name} mejorada! Ahora tienes {r}/{max}.", {
                name: `<b>${translate(p.name)}</b>`,
                r: Yu(accountStats(), p.id),
                max: p.cost.length,
              });
              i();
              l();
            }
          };
        });
      byId("chr-perks")
        .querySelectorAll("[data-toggle]")
        .forEach((el) => {
          el.onclick = () => {
            const p = Bi.find((x) => x.id === el.dataset.toggle),
              b = !xb(accountStats(), p.id);
            qI(p.id, b);
            audio.ui("ef_blessing", 0.3);
            const v = `<b>${translate(p.name)}</b>`;
            o = b
              ? translate("{name} activada para las próximas partidas.", { name: v })
              : translate("{name} desactivada: no afecta a tus partidas hasta que la vuelvas a activar.", {
                  name: v,
                });
            l();
          };
        });
    },
    c = () => {
      const f = accountStats(),
        g = Ga.filter((k) => n === "all" || k.cat === n),
        set2 = new Set(Ga.filter((k) => Nc(k, f)).map((k) => k.id)),
        p = (k) => Ga.filter((M) => (k === "all" || M.cat === k) && set2.has(M.id)).length,
        b = (k) => Ga.filter((M) => k === "all" || M.cat === k).length;
      byId("chr-filters").innerHTML = [{ id: "all", name: "Todos" }, ...nC]
        .map(
          (k) =>
            `<button class="inv-chip${k.id === n ? " active" : ""}" data-cat="${k.id}">${translate(k.name)} <small>${p(k.id)}/${b(k.id)}</small></button>`,
        )
        .join("");
      byId("chr-filters")
        .querySelectorAll("[data-cat]")
        .forEach((el) => {
          el.onclick = () => {
            n = el.dataset.cat;
            c();
          };
        });
      const v = (k, M) => (set.has(k) ? 0 : M ? 2 : 1),
        x = g
          .map((k) => ({ a: k, p: Math.min(k.goal, k.progress(f)), done: set2.has(k.id) }))
          .sort(
            (k, M) => v(k.a.id, k.done) - v(M.a.id, M.done) || (k.done ? 0 : M.p / M.a.goal - k.p / k.a.goal),
          )
          .map(({ a: k, p: M, done }) => {
            const { name, desc } = TI(k),
              L = Math.round((M / k.goal) * 100),
              T =
                k.goal > 1
                  ? `<div class="chr-bar"><span style="width:${L}%"></span><em>${wb(M)} / ${wb(k.goal)}</em></div>`
                  : "";
            return `<div class="chr-ach${done ? " done" : ""}">
          <span class="chr-check">${done ? "✓" : ""}</span>
          <div class="chr-info"><b>${name}${set.has(k.id) ? ` <span class="chr-new">${translate("¡Nuevo!")}</span>` : ""}</b><small>${desc}</small>${k.reward ? `<span class="chr-reward"><img src="${itemIconUrl(k.reward)}" alt="">${itemName(k.reward)}</span>` : ""}${T}</div>
          <span class="chr-pts">+${k.points}</span>
        </div>`;
          })
          .join("");
      byId("chr-log").innerHTML = x;
    },
    u = (f) => {
      s = f;
      document
        .querySelectorAll("#chronicle .tab-btn")
        .forEach((el) => el.classList.toggle("active", el.dataset.chr === s));
      byId("chr-perks").classList.toggle("hidden", s !== "perks");
      byId("chr-log-tab").classList.toggle("hidden", s !== "log");
      if (s === "perks") {
        l();
      } else {
        c();
      }
    };
  document.querySelectorAll("#chronicle .tab-btn").forEach((el) => (el.onclick = () => u(el.dataset.chr)));
  const h = () => {
      window.removeEventListener("keydown", m);
      hidePanel("chronicle");
      a();
    },
    m = (f) => {
      if (f.key === "Escape") {
        h();
      }
    };
  window.addEventListener("keydown", m);
  byId("chr-close").onclick = h;
  i();
  u(set.size ? "log" : "perks");
  showPanel("chronicle");
}
new Set(SECOND_JOBS.map((secondJob) => secondJob.id));

export { RG };
