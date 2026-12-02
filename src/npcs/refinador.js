import { MAX_REFINE, Ri, au, ic_2 as ic, itemDisplayName, j_, kn, pb, tryRefine } from "../itens/refino.js";
import { J5, Jn, Lo, Xo, itemTier } from "../fases/fases.js";
import { getCharacter, loadAccount, nu, saveAccount, saveCharacter } from "../conta/conta-e-personagens.js";
import { confirmDialog, hidePanel, showPanel } from "../interface/escolha-de-cartas.js";
import { isOnlineAccount, jB } from "../rede/servidor.js";
import { audio, itemIconUrl, itemName } from "../motor/recursos.js";
import { formatDecimal, translate } from "../i18n/traducao.js";
import { EQUIP_SLOTS, ITEMS, OX } from "../dados/itens.js";
import { QUALITIES, qualityColor } from "../itens/qualidades.js";

const byId = (a) => document.getElementById(a);
const A$ = (a) => {
  var e;
  return !!((e = a.jewels) != null && e.some(Boolean));
};
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const j0 = [
  { id: "all", name: "Todo", weapon: null },
  { id: "weapon", name: "Armas", weapon: true },
  { id: "armor", name: "Armaduras", weapon: false },
];
let L$ = "all";
const j$ = new Map();
let Bl = false;
let So = null;
function WU(a, e) {
  let character = getCharacter(a),
    s = null,
    n = "",
    o = false,
    i = true;
  const r = (M) => (M ? character.inventory.find((E) => E.uid === M) : undefined),
    l = (M) => (M.quality ? qualityColor(M.quality) : "inherit"),
    c = (M) => Xo(M, character.job),
    u = (M) => {
      const len = M.cards.length;
      if (!len) return "";
      const len2 = M.cards.filter(Boolean).length;
      return `<span class="card-gems${len2 ? " has" : ""}">${"◆".repeat(len2)}${"◇".repeat(len - len2)}</span>`;
    },
    h = () => {
      const M = nu(character);
      return character.inventory
        .filter((E) => Lo(character, E) && au(ITEMS[E.itemId]) && !M.has(E.uid))
        .sort((E, $) => Number(Jn(character, $.uid)) - Number(Jn(character, E.uid)) || c($) - c(E));
    },
    m = () => {
      const M = h(),
        E = (T) => ITEMS[T.itemId].slot === "weapon",
        $ = (T, q) => T.weapon === null || E(q) === T.weapon,
        C = j0.find((T) => T.id === L$) ?? j0[0];
      byId("smith-filters").innerHTML = j0
        .map((T) => {
          const len = M.filter((j) => $(T, j)).length;
          return `<button class="inv-chip${T.id === C.id ? " active" : ""}" data-f="${T.id}"${len || T.id === "all" ? "" : " disabled"}>${translate(T.name)} <small>${len}</small></button>`;
        })
        .join("");
      byId("smith-filters")
        .querySelectorAll(".inv-chip")
        .forEach((el) => {
          el.onclick = () => {
            L$ = el.dataset.f;
            m();
          };
        });
      const L = M.filter((T) => $(C, T));
      byId("smith-list").innerHTML = L.length
        ? L.map((T) => {
            const name = EQUIP_SLOTS.find((equipSlot) => equipSlot.gear === ITEMS[T.itemId].slot).name,
              j = Jn(character, T.uid) ? translate("Equipado") : name;
            return `<div class="cand${T.quality ? ` q${T.quality}` : ""}${T.uid === s ? " sel" : ""}" data-uid="${T.uid}">
              <div class="ico"><img src="${itemIconUrl(T.itemId)}"></div>
              <div class="cand-info"><b style="color:${l(T)}">${escapeHtml(itemDisplayName(T))}</b><small>${escapeHtml(j)}</small></div>
              <div class="cand-side">${u(T)}<span class="gs">GS <b>${c(T)}</b></span></div>
            </div>`;
          }).join("")
        : `<div class="empty-note">${translate("No tienes nada que se pueda refinar.")}</div>`;
      byId("smith-list")
        .querySelectorAll(".cand")
        .forEach((el) => {
          el.onclick = () => {
            s = el.dataset.uid;
            j$.set(a, s);
            n = "";
            o = false;
            g();
          };
        });
    },
    f = () => {
      const smithDetailEl = byId("smith-detail"),
        smithGoEl = byId("smith-go"),
        $ = r(s),
        C = $ && ITEMS[$.itemId],
        L = C && au(C);
      if (!$ || !C || !L) {
        smithDetailEl.innerHTML = o
          ? `<div class="ref-result fail">${n}</div>`
          : `<div class="empty-note">${translate("Elige la pieza que quieres refinar.")}</div>`;
        smithGoEl.disabled = true;
        smithGoEl.textContent = translate("Refinar");
        return;
      }
      const refine = $.refine ?? 0,
        q = refine >= MAX_REFINE,
        materials = loadAccount().materials,
        N = pb(L, Math.min(MAX_REFINE, refine + 1)),
        D = j_(),
        R = materials[N] ?? 0,
        B = `<div class="ref-ore sel"><img src="${itemIconUrl(N)}"><span class="cand-info"><b>${escapeHtml(itemName(N))}</b><small>${translate("tienes {n}", { n: R })}</small></span>${q ? "" : `<span class="pct">${ic(refine + 1)}%</span>`}</div>`,
        U = Array.from({ length: MAX_REFINE }, (F, V) => {
          const J = V + 1,
            ne = ic(J);
          return `<span class="${[J <= refine ? "done" : "", J === refine + 1 ? "next" : "", ne < 100 ? "risk" : ""].filter(Boolean).join(" ")}">+${J}<b>${ne}%</b></span>`;
        }).join(""),
        z = kn($, refine);
      let Y = "";
      if (!q) {
        const F = kn($, refine + 1),
          V = kn($, MAX_REFINE),
          J = [],
          ne = (ht, Me, fe, De) => {
            if (Me !== De) {
              J.push({ k: ht, x: Me, y: fe, same: Me === fe });
            }
          };
        ne("ATK", `${z.atk}`, `${F.atk}`, `${V.atk}`);
        ne("MATK", `${z.matk}`, `${F.matk}`, `${V.matk}`);
        ne("DEF", formatDecimal(z.def, 1), formatDecimal(F.def, 1), formatDecimal(V.def, 1));
        const oe = OX(Ri($)),
          Ie = OX(Ri({ ...$, refine: refine + 1 })),
          rt = OX(Ri({ ...$, refine: MAX_REFINE }));
        oe.forEach((ht, Me) => ne("", escapeHtml(ht), escapeHtml(Ie[Me]), escapeHtml(rt[Me])));
        Y = J.length
          ? `<div class="box-title">${translate("Al subir a +{n}", { n: refine + 1 })}</div><div class="ref-gain">${J.map(({ k: ht, x: Me, y: fe, same }) => `<span${same ? ' class="same"' : ""}>${ht ? `<b>${ht}</b> ` : ""}${Me}</span><span${same ? ' class="same"' : ""}>▶</span><i${same ? ' class="same"' : ""}>${fe}</i>`).join("")}</div>`
          : "";
      }
      const G = q ? 0 : ic(refine + 1),
        O = q
          ? `<div class="ref-safe">${translate("Ya está al máximo (+{n}).", { n: MAX_REFINE })}</div>`
          : G >= 100
            ? `<div class="ref-safe">${translate("Seguro hasta +{n}: no puede fallar.", { n: D })}</div>`
            : `<div class="ref-warn">${translate("{p}% de éxito. Si falla, la pieza se rompe y se pierde junto con sus cartas.", { p: G })}${A$($) ? ` ${translate("También se pierden sus gemas.")}` : ""}</div>`,
        A = [
          z.atk ? `+${z.atk} ATK` : "",
          z.matk ? `+${z.matk} MATK` : "",
          z.def ? `DEF ${formatDecimal(z.def, 1)}` : "",
        ]
          .filter(Boolean)
          .join(" · "),
        _ = `${L === "armor" ? translate("Armadura") : translate("Arma")} · Tier ${itemTier($)}`;
      smithDetailEl.innerHTML = `<div class="eq-item"><img class="big" src="${itemIconUrl($.itemId)}"><div class="eq-info">
        <div class="eq-name"><b style="color:${l($)}">${escapeHtml(itemDisplayName($))}</b>${u($)}<span class="gs">GS <b>${c($)}</b></span></div>
        <span class="muted">${$.quality ? `${QUALITIES[$.quality].name} · ` : ""}${_} · ${translate("Seguro hasta +{n}", { n: D })}</span>
        ${A ? `<div class="base-stats">${A}</div>` : ""}</div></div>
      <div class="ref-ores">${B}</div>
      <div class="ref-ladder">${U}</div>
      ${O}${Y}
      <div class="ref-result ok">${n}</div>`;
      smithGoEl.disabled = q || !(R > 0) || Bl;
      smithGoEl.textContent = q ? translate("Refinar") : translate("Refinar a +{n}", { n: refine + 1 });
    },
    g = () => {
      if (i) {
        m();
        f();
      }
    },
    y = (M, E, $) => {
      if (!i) {
        if (So != null) {
          So();
        }
        return;
      }
      audio.ui(M ? "bs_refinesuccess" : "bs_refinefailed", 0.6);
      if (M) {
        n = translate("+{n}: ¡refine con éxito!", { n: $ });
      } else {
        o = true;
        n = translate("El refine ha fallado: {what} se ha roto.", { what: `<b>${escapeHtml(E)}</b>` });
      }
      character = getCharacter(a);
      g();
    },
    p = (M) => {
      if (!i || Bl || M !== s) return;
      const E = r(M),
        $ = E && au(ITEMS[E.itemId]);
      if (!E || !$ || (E.refine ?? 0) >= MAX_REFINE) return;
      const C = pb($, (E.refine ?? 0) + 1),
        account = loadAccount();
      if (!(account.materials[C] > 0)) return;
      const T = itemDisplayName(E);
      if (isOnlineAccount()) {
        Bl = true;
        byId("smith-go").disabled = true;
        jB(E.uid)
          .then((q) => {
            Bl = false;
            y(q, T, q ? (E.refine ?? 0) + 1 : 0);
          })
          .catch((q) => {
            if (((Bl = false), !i)) return So == null ? undefined : So();
            n = escapeHtml(q.message);
            g();
          });
        return;
      }
      account.materials[C]--;
      if (account.materials[C] <= 0) {
        delete account.materials[C];
      }
      saveAccount(account);
      if (tryRefine(E)) {
        audio.ui("bs_refinesuccess", 0.6);
        n = translate("+{n}: ¡refine con éxito!", { n: E.refine ?? 0 });
      } else {
        audio.ui("bs_refinefailed", 0.6);
        E.cards = E.cards.map(() => null);
        J5(character, E.uid);
        o = true;
        n = translate("El refine ha fallado: {what} se ha roto.", { what: `<b>${escapeHtml(T)}</b>` });
      }
      saveCharacter(character);
      character = getCharacter(a);
      g();
    };
  byId("smith-go").onclick = () => {
    const M = r(s),
      E = M && au(ITEMS[M.itemId]);
    if (!M || !E || Bl) return;
    const uid = M.uid,
      C = ic((M.refine ?? 0) + 1);
    if (C >= 100) return p(uid);
    const L = `<b style="color:${l(M)}">${escapeHtml(itemDisplayName(M))}</b>${M.quality ? ` (${escapeHtml(QUALITIES[M.quality].name)})` : ""}`,
      T = `<div class="confirm-piece"><div class="item-cell${M.quality ? ` q${M.quality}` : ""}"><img src="${itemIconUrl(M.itemId)}"></div><span>${L}${u(M)}</span></div>`;
    confirmDialog(
      translate("Refinar"),
      `${T}${translate("{p}% de éxito. Si falla, {what} se rompe y se pierde con sus cartas. ¿Seguro?", { p: C, what: L })}${A$(M) ? `<div class="ref-warn">${translate("También se pierden sus gemas.")}</div>` : ""}`,
      translate("Refinar"),
      () => p(uid),
    );
  };
  const b = () => {
      i = false;
      if (So === x) {
        So = null;
      }
      window.removeEventListener("keydown", v);
      hidePanel("smith");
      e();
    },
    v = (M) => {
      if (M.key === "Escape" && document.getElementById("npc-dialog").classList.contains("hidden")) {
        b();
      }
    };
  window.addEventListener("keydown", v);
  byId("smith-close").onclick = b;
  const x = () => {
    character = getCharacter(a);
    g();
  };
  So = x;
  const k = j$.get(a);
  s = k && h().some((M) => M.uid === k) ? k : null;
  g();
  showPanel("smith");
}

export { WU };
