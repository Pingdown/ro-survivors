import { bd } from "../seguranca/copia-oficial.js";
import {
  Eh,
  Gr,
  JEWEL_BREAK_DUST,
  JEWEL_CRAFT_DUST,
  JEWEL_CRAFT_KAFRA,
  JEWEL_QUALITY_ODDS,
  P5,
  Wm,
  Yn,
  _s,
  b_,
  fw,
  j5,
  jewelSlotCount,
  p_,
  parseJewelKey,
  py,
  tx,
  v_,
  yi,
} from "../joias/joias.js";
import { itemDisplayName } from "../itens/refino.js";
import { Jn, Lo, Xo } from "../fases/fases.js";
import { Ho, getCharacter, loadAccount } from "../conta/conta-e-personagens.js";
import { confirmDialog, hidePanel, showPanel } from "../interface/escolha-de-cartas.js";
import { jewelBreak, jewelCraft, jewelSet, jewelUnset } from "../rede/servidor.js";
import { tn } from "../partida/botim-do-grupo.js";
import { assets, audio, itemIconUrl } from "../motor/recursos.js";
import { formatDecimal, translate } from "../i18n/traducao.js";
import { Wd, jobInfo } from "../dados/classes.js";
import { EQUIP_SLOTS, ITEMS } from "../dados/itens.js";
import { QUALITIES, qualityColor } from "../itens/qualidades.js";

const byId = (a) => document.getElementById(a);
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const Dl = (a) => a.toLocaleString(translate("es-ES"));
const XU = "Joyero";
let Nl = "set";
let Wp = "all";
const YU = 450;
let br = false;
const pu = (a) => assets.icons.get(_s[a].icon) ?? "";
const Xp = (a) => `<div class="item-cell q${a.quality} jw-cell"><img src="${pu(a.color)}" alt=""></div>`;
const JA = (a) => (a ? qualityColor(a) : "inherit");
const vr = (a) => `<b style="color:${JA(a.quality)}">${escapeHtml(Yn(a))}</b>`;
function JU(a) {
  return Wd(a.promotion ?? a.job).find((e) => Gr[e]) ?? null;
}
function openJeweler(a, e) {
  let character = getCharacter(a),
    s = true,
    n = "";
  const map = new Map();
  let i = "g",
    r = "",
    l = "haste",
    c = null,
    u = null,
    h = false,
    m = null;
  const f = () => loadAccount().jewels ?? {},
    g = true,
    y = () => {
      const account = loadAccount();
      byId("jw-wallet").innerHTML =
        `<span>${translate("Gem dust")}: <b>${Dl(account.dust ?? 0)}</b></span><span>${translate("Puntos Kafra")}: <b>${Dl(Ho())}</b></span>`;
    },
    p = () => {
      if (s) {
        if (
          ((character = getCharacter(a) ?? character),
          byId("jw-tabs")
            .querySelectorAll(".tab-btn")
            .forEach((el) => el.classList.toggle("active", el.dataset.tab === Nl)),
          y(),
          (byId("jw-total").innerHTML = ""),
          !g)
        ) {
          byId("jw-content").innerHTML =
            `<div class="empty-note">${translate("El Joyero necesita conexión con el servidor.")}</div>`;
          byId("jw-go").classList.add("hidden");
          return;
        }
        byId("jw-go").classList.remove("hidden");
        if (Nl === "break") {
          M();
        } else {
          if (Nl === "craft") {
            $();
          } else {
            D();
          }
        }
      }
    },
    b = (G) => {
      if (!br) {
        br = true;
        byId("jw-go").disabled = true;
        G()
          .catch((O) => {
            n = `<div class="ref-result fail">${escapeHtml(O.message)}</div>`;
          })
          .finally(() => {
            br = false;
            p();
          });
      }
    },
    v = () =>
      Object.entries(f())
        .map(([key, value]) => ({ key, n: value, j: parseJewelKey(key) }))
        .filter((G) => !!G.j && G.n > 0)
        .sort(
          (G, O) =>
            O.j.quality - G.j.quality ||
            bd.indexOf(G.j.color) - bd.indexOf(O.j.color) ||
            Yn(G.j).localeCompare(Yn(O.j)),
        ),
    x = () => [...map.values()].reduce((G, O) => G + O, 0),
    k = () =>
      [...map].reduce((G, [O, A]) => {
        var _;
        return G + JEWEL_BREAK_DUST[((_ = parseJewelKey(O)) == null ? undefined : _.quality) ?? 0] * A;
      }, 0),
    M = () => {
      var De;
      const G = v();
      for (const [he, He] of map) {
        const zt = ((De = G.find((la) => la.key === he)) == null ? undefined : De.n) ?? 0;
        if (zt) {
          if (He > zt) {
            map.set(he, zt);
          }
        } else {
          map.delete(he);
        }
      }
      const O = (he) => Wp === "all" || he.j.color === Wp,
        A = G.filter(O),
        _ = ["all", ...bd]
          .map((he) => {
            const He = G.filter((zt) => he === "all" || zt.j.color === he).reduce((zt, la) => zt + la.n, 0);
            return `<button class="inv-chip${Wp === he ? " active" : ""}" data-color="${he}"${He || he === "all" ? "" : " disabled"}>${he === "all" ? translate("Todas") : translate(py[he])} <small>${He}</small></button>`;
          })
          .join(""),
        F = [0, 0, 0, 0, 0],
        V = [0, 0, 0, 0, 0];
      for (const he of A) {
        F[he.j.quality] += he.n;
        V[he.j.quality] += map.get(he.key) ?? 0;
      }
      const J = F.reduce((he, He) => he + He, 0),
        ne = V.reduce((he, He) => he + He, 0),
        oe = x(),
        Ie = `<span class="muted">${translate("Marcar por calidad:")}</span>${QUALITIES.map((he, He) => `<button class="inv-chip q-chip${F[He] && V[He] === F[He] ? " active" : ""}" data-q="${He}" style="--q:${qualityColor(He)}"${F[He] ? "" : " disabled"}>${he.name} <small>${F[He]}</small></button>`).join("")}<button class="inv-chip${J && ne === J ? " active" : ""}" data-q="all"${J ? "" : " disabled"}>${translate("Marcar todo")} <small>${J}</small></button>${oe ? `<button class="inv-chip" data-q="none">${translate("Desmarcar todo")}</button>` : ""}`,
        rt = A.map((he) => {
          const He = map.get(he.key) ?? 0;
          return `<div class="item-cell shop-cell q${he.j.quality}${He ? " picked" : ""}" data-key="${escapeHtml(he.key)}"><img src="${pu(he.j.color)}" alt=""><span class="qty">${He ? `${He}/${he.n}` : he.n}</span><span class="price">${JEWEL_BREAK_DUST[he.j.quality]}</span></div>`;
        }).join(""),
        ht = `<span class="muted">${translate("Haz clic en una gema para marcar todas las que tienes de ella; otro clic las desmarca. Con el clic derecho quitas una. El número de abajo es el gem dust que da cada una.")}</span>`;
      byId("jw-content").innerHTML = `
      <div class="jw-filters"><div class="inv-filters">${_}</div><div class="shop-quality">${Ie}</div></div>
      <div id="jw-grid" class="item-grid shop-grid">${rt || `<div class="empty-note">${G.length ? translate("No hay gemas con este filtro.") : translate("No tienes gemas. Las verdes caen de los jefes de los stages de tier 3.")}</div>`}</div>
      <div class="info-panel">${n || ht}</div>`;
      byId("jw-total").innerHTML = oe
        ? `${translate(oe === 1 ? "{n} seleccionado" : "{n} seleccionados", { n: oe })} · <b>${translate("{n} de gem dust", { n: Dl(k()) })}</b>`
        : "";
      const jwGoEl = byId("jw-go");
      jwGoEl.textContent = translate("Romper");
      jwGoEl.disabled = !oe || br;
      byId("jw-content")
        .querySelectorAll("[data-color]")
        .forEach((el) => (el.onclick = () => ((Wp = el.dataset.color), (n = ""), p())));
      byId("jw-content")
        .querySelectorAll("[data-q]")
        .forEach((el) => {
          el.onclick = () => {
            const He = el.dataset.q;
            if (He === "none") map.clear();
            else {
              const zt = He === "all" ? ne === J : V[Number(He)] === F[Number(He)];
              for (const la of A) {
                if (!(He !== "all" && la.j.quality !== Number(He))) {
                  if (zt) {
                    map.delete(la.key);
                  } else {
                    map.set(la.key, la.n);
                  }
                }
              }
            }
            n = "";
            p();
          };
        });
      tn(byId("jw-grid"), "[data-key]", (el) => {
        const He = parseJewelKey(el.dataset.key);
        return He
          ? `<div class="tip-item"><img class="tip-icon" src="${pu(He.color)}" alt=""><div>${vr(He)}<div class="muted">${escapeHtml(QUALITIES[He.quality].name)}</div></div></div><div>${escapeHtml(yi(He))}</div><div class="tip-price">${translate("{n} de gem dust cada una", { n: JEWEL_BREAK_DUST[He.quality] })}</div>`
          : "";
      });
      const fe = (he, He) => {
        const zt = parseJewelKey(he),
          la = f()[he] ?? 0;
        if (!zt || !la) return;
        const ii = map.get(he) ?? 0,
          us = He ? (ii === la ? 0 : la) : Math.max(0, ii - 1);
        if (us) {
          map.set(he, us);
        } else {
          map.delete(he);
        }
        n = `${vr(zt)} · ${escapeHtml(yi(zt))} · ${translate("{n} de gem dust cada una", { n: JEWEL_BREAK_DUST[zt.quality] })} · ${translate("rompes {k} de {have}", { k: us, have: la })}`;
        p();
      };
      byId("jw-grid")
        .querySelectorAll("[data-key]")
        .forEach((el) => {
          el.onclick = () => fe(el.dataset.key, true);
          el.oncontextmenu = (ev) => {
            ev.preventDefault();
            fe(el.dataset.key, false);
          };
        });
    },
    E = () => {
      const G = [...map].filter(([, V]) => V > 0);
      if (!G.length) return;
      const O = G.reduce((V, [, J]) => V + J, 0),
        A = G.reduce((V, [J, ne]) => {
          var oe;
          return V + JEWEL_BREAK_DUST[((oe = parseJewelKey(J)) == null ? undefined : oe.quality) ?? 0] * ne;
        }, 0),
        F = G.some(([V]) => {
          var J;
          return (((J = parseJewelKey(V)) == null ? undefined : J.quality) ?? 0) >= 3;
        })
          ? `<div class="ref-warn">${translate("Hay gemas épicas o legendarias entre las marcadas.")}</div>`
          : "";
      confirmDialog(
        translate("Romper gemas"),
        `${F}${translate("Vas a romper {n} gemas por {d} de gem dust. No se pueden recuperar. ¿Seguro?", { n: O, d: Dl(A) })}`,
        translate("Romper"),
        () =>
          b(async () => {
            const V = await jewelCraft(G);
            map.clear();
            audio.ui("bs_refinefailed", 0.4);
            n = `<div class="ref-result ok">${translate("+{n} de gem dust", { n: Dl(V) })}</div>`;
          }),
      );
    },
    $ = () => {
      var Me;
      const G = JU(character),
        O = G ? Gr[G] : null,
        A = bd
          .map(
            (
              fe,
            ) => `<button class="jw-color${i === fe ? " sel" : ""}" data-col="${fe}"${(fe === "r" || fe === "y") && !O ? " disabled" : ""}>
        <img src="${pu(fe)}" alt=""><b style="color:${_s[fe].css}">${translate(py[fe])}</b><small>${translate(b_[fe])}</small></button>`,
          )
          .join("");
      let _ = "";
      if (i === "g" || i === "o" || i === "b") {
        const fe = fw[i];
        if (!fe.includes(r)) {
          r = fe[0];
        }
        _ = `<div class="jw-step">${translate("Stat")}</div><div class="inv-filters">${fe.map((De) => `<button class="inv-chip${r === De ? " active" : ""}" data-what="${De}">${escapeHtml(j5(De))}</button>`).join("")}</div>`;
      } else if (O && G) {
        const fe = Object.keys(O).filter((key) => i === "y" || O[key].dmg),
          De = (he) => (he === "basic" ? p_(G) : he);
        if (
          (fe.some((he) => De(he) === r) || (r = De(fe[0])),
          (_ = `<div class="jw-step">${translate("Skill de {job}", { job: escapeHtml(ZU(G)) })}</div><div class="inv-filters">${fe.map((he) => `<button class="inv-chip${r === De(he) ? " active" : ""}" data-what="${De(he)}">${escapeHtml(Wm(De(he)))}</button>`).join("")}</div>`),
          i === "y")
        ) {
          const he = ((Me = O[r.startsWith("basic-") ? "basic" : r]) == null ? undefined : Me.utils) ?? [
            "haste",
          ];
          if (!he.includes(l)) {
            l = he[0];
          }
          _ += `<div class="jw-step">${translate("Utilidad")}</div><div class="inv-filters">${he.map((He) => `<button class="inv-chip${l === He ? " active" : ""}" data-util="${He}">${escapeHtml(P5(He))}</button>`).join("")}</div>`;
        }
      } else _ = `<div class="empty-note">${translate("Tu job no tiene gemas de skill.")}</div>`;
      const F = T(),
        V = F ? parseJewelKey(`${F}.0`) : null,
        J = JEWEL_QUALITY_ODDS.map((jewelQualityOdd, De) => {
          const he = V ? { ...V, quality: De } : null;
          return `<div class="jw-odd"><span style="color:${JA(De)}">${escapeHtml(QUALITIES[De].name)}</span><b>${formatDecimal(jewelQualityOdd, 1)}%</b><small>${he ? escapeHtml(yi(he)) : ""}</small></div>`;
        }).join(""),
        oe = (loadAccount().dust ?? 0) >= JEWEL_CRAFT_DUST,
        Ie = Ho() >= JEWEL_CRAFT_KAFRA,
        rt = c ? parseJewelKey(c) : null;
      byId("jw-content").innerHTML = `
      <div class="jw-step">${translate("Tipo de gema")}</div>
      <div class="jw-colors">${A}</div>
      ${_}
      ${V ? `<div class="jw-preview">${Xp(V)}<div><b>${escapeHtml(Yn(V))}</b><small>${translate("La calidad sale al craftearla:")}</small></div></div><div class="jw-odds">${J}</div>` : ""}
      <div class="jw-cost"><span class="${oe ? "" : "jw-short"}">${translate("{n} de gem dust", { n: JEWEL_CRAFT_DUST })}</span> + <span class="${Ie ? "" : "jw-short"}">${translate("{n} Puntos Kafra", { n: Dl(JEWEL_CRAFT_KAFRA) })}</span></div>
      ${u ? C(u) : rt ? L(rt) : ""}
      ${n}`;
      const jwGoEl = byId("jw-go");
      jwGoEl.textContent = translate("Craftear");
      jwGoEl.disabled = !F || !oe || !Ie || br;
      byId("jw-content")
        .querySelectorAll("[data-col]")
        .forEach((el) => (el.onclick = () => ((i = el.dataset.col), (r = ""), (c = null), (n = ""), p())));
      byId("jw-content")
        .querySelectorAll("[data-what]")
        .forEach((el) => (el.onclick = () => ((r = el.dataset.what), (c = null), (n = ""), p())));
      byId("jw-content")
        .querySelectorAll("[data-util]")
        .forEach((el) => (el.onclick = () => ((l = el.dataset.util), (c = null), (n = ""), p())));
    },
    C = (G) =>
      `<div class="jw-preview jw-forge" style="--jc:${_s[G].css}"><div class="item-cell jw-cell"><img src="${pu(G)}" alt=""></div><div><b>${translate("Creando la gema…")}</b></div></div>`,
    L = (G) => {
      const O = h ? " jw-reveal" : "";
      h = false;
      return `<div class="jw-preview jw-got${O}" style="--qc:${G.quality ? qualityColor(G.quality) : "#9aa8c8"}">${Xp(G)}<div><span>${translate("¡Has creado {what}!", { what: vr(G) })}</span><small>${escapeHtml(QUALITIES[G.quality].name)} · ${escapeHtml(yi(G))}</small></div></div>`;
    },
    T = () => {
      if (!r) return null;
      const G = i === "y" ? `y.${r}.${l}` : `${i}.${r}`;
      return parseJewelKey(`${G}.0`) ? G : null;
    },
    q = () => {
      const G = T();
      if (!G || br) return;
      const now = performance.now();
      u = i;
      c = null;
      n = "";
      p();
      b(async () => {
        var A;
        try {
          const _ = await jewelBreak(G),
            F = YU - (performance.now() - now);
          if (F > 0) {
            await new Promise((J) => setTimeout(J, F));
          }
          c = _;
          h = true;
          const V = ((A = parseJewelKey(_)) == null ? undefined : A.quality) ?? 0;
          audio.ui(V >= 3 ? "ef_angelus" : "bs_refinesuccess", 0.5);
        } finally {
          u = null;
        }
      });
    },
    j = () =>
      character.inventory
        .filter(
          (G) =>
            Lo(character, G) &&
            !G.unid &&
            !G.owner &&
            jewelSlotCount(G.tier, G.quality) > 0 &&
            ITEMS[G.itemId],
        )
        .sort(
          (G, O) =>
            Number(Jn(character, O.uid)) - Number(Jn(character, G.uid)) ||
            EQUIP_SLOTS.findIndex((equipSlot) => equipSlot.gear === ITEMS[G.itemId].slot) -
              EQUIP_SLOTS.findIndex((equipSlot) => equipSlot.gear === ITEMS[O.itemId].slot) ||
            Xo(O, character.job) - Xo(G, character.job),
        ),
    N = (G) => {
      const O = jewelSlotCount(G.tier, G.quality);
      return Array.from({ length: O }, (A, _) => {
        var F;
        return ((F = G.jewels) == null ? undefined : F[_]) ?? null;
      });
    },
    D = () => {
      var V;
      const G = j();
      if (m && !G.some((J) => J.uid === m)) {
        m = null;
      }
      m ?? (m = ((V = G[0]) == null ? undefined : V.uid) ?? null);
      const O = G.map((J) => {
          var Ie;
          const ne =
              ((Ie = EQUIP_SLOTS.find((equipSlot) => equipSlot.gear === ITEMS[J.itemId].slot)) == null
                ? undefined
                : Ie.name) ?? "",
            oe = N(J)
              .map((rt) => {
                const ht = rt ? parseJewelKey(rt) : null;
                return `<span class="jw-dot" style="${ht ? `background:${_s[ht.color].css}` : ""}"></span>`;
              })
              .join("");
          return `<div class="cand${J.quality ? ` q${J.quality}` : ""}${J.uid === m ? " sel" : ""}" data-uid="${J.uid}">
          <div class="ico"><img src="${itemIconUrl(J.itemId)}"></div>
          <div class="cand-info"><b style="color:${J.quality ? qualityColor(J.quality) : "inherit"}">${escapeHtml(itemDisplayName(J))}</b><small>${escapeHtml(Jn(character, J.uid) ? translate("Equipado") : translate(ne))}</small></div>
          <div class="cand-side">${oe}</div>
        </div>`;
        }).join(""),
        A = m ? character.inventory.find((J) => J.uid === m) : undefined;
      let _ = `<div class="empty-note">${translate("No tienes piezas de tier 3. Solo el equipo de los stages de tier 3 tiene hueco para gemas.")}</div>`;
      if (A) {
        const slot = ITEMS[A.itemId].slot,
          ne = Eh(A.itemId),
          oe = N(A)
            .map((Me, fe) => {
              const De = Me ? parseJewelKey(Me) : null;
              return De
                ? `<div class="jw-hole">${Xp(De)}<div class="cand-info">${vr(De)}<small>${escapeHtml(yi(De, ne))}${R(De)}</small></div><button class="ro-btn" data-unset="${fe}">${translate("Quitar gema")}</button></div>`
                : `<div class="jw-hole empty"><div class="jw-cell item-cell"></div><div class="cand-info"><b>${translate("Hueco vacío")}</b><small>${translate("Elige abajo la gema que quieres poner.")}</small></div></div>`;
            })
            .join(""),
          Ie = v().filter((Me) => tx(Me.j.color, slot)),
          rt = bd
            .filter((Me) => tx(Me, slot))
            .map((Me) => `<b style="color:${_s[Me].css}">${translate(py[Me])}</b>`)
            .join(" · "),
          ht = Ie.map(
            (Me) =>
              `<div class="cand jw-row" data-key="${escapeHtml(Me.key)}">${Xp(Me.j)}<div class="cand-info">${vr(Me.j)}<small>${escapeHtml(yi(Me.j, ne))}${R(Me.j)}</small></div><div class="cand-side"><span class="qty-tag">×${Me.n}</span></div></div>`,
          ).join("");
        _ = `
        <div class="jw-piece"><div class="item-cell${A.quality ? ` q${A.quality}` : ""}"><img src="${itemIconUrl(A.itemId)}"></div><div><b style="color:${A.quality ? qualityColor(A.quality) : "inherit"}">${escapeHtml(itemDisplayName(A))}</b><small>${translate("Admite")}: ${rt}</small>${ne > 1 ? `<small class="jw-two">${translate("Arma a dos manos: sus gemas rinden el doble.")}</small>` : ""}</div></div>
        <div class="jw-holes">${oe}</div>
        <div class="jw-step">${translate("Tus gemas para esta pieza")}</div>
        <div class="cand-list jw-list">${ht || `<div class="empty-note">${translate("No tienes gemas que vayan en esta pieza. Puedes craftearlas en la pestaña Craftear.")}</div>`}</div>
        ${n}`;
      }
      byId("jw-content").innerHTML =
        `<div class="smith-body jw-set"><div class="smith-side"><div class="cand-list">${O || ""}</div></div><div class="smith-detail">${_}</div></div>`;
      byId("jw-go").classList.add("hidden");
      byId("jw-content")
        .querySelectorAll(".smith-side .cand")
        .forEach((el) => (el.onclick = () => ((m = el.dataset.uid), (n = ""), p())));
      if (A) {
        byId("jw-content")
          .querySelectorAll("[data-unset]")
          .forEach((el) => (el.onclick = () => U(A, Number(el.dataset.unset))));
        byId("jw-content")
          .querySelectorAll(".smith-detail .jw-row")
          .forEach((el) => (el.onclick = () => B(A, el.dataset.key)));
      }
    },
    R = (G) => {
      const O = v_(G);
      return O && !Wd(character.promotion ?? character.job).includes(O)
        ? ` · <span class="jw-short">${translate("No es de tu job")}</span>`
        : "";
    },
    B = (G, O) => {
      const A = parseJewelKey(O);
      if (!A) return;
      const _ = N(G),
        F = Math.max(0, _.indexOf(null)),
        V = _[F] ? parseJewelKey(_[F]) : null,
        J = [
          translate("Vas a poner {what} en {piece}.", {
            what: vr(A),
            piece: `<b>${escapeHtml(itemDisplayName(G))}</b>`,
          }),
        ];
      if (V) {
        J.push(
          `<div class="ref-warn">${translate("La gema que tiene ahora ({what}) se romperá y no te dará nada.", { what: escapeHtml(Yn(V)) })}</div>`,
        );
      }
      J.push(
        `<div class="ref-warn">${translate("La pieza dejará de ser comerciable para siempre, aunque luego le quites la gema.")}</div>`,
      );
      confirmDialog(translate("Engarzar gema"), J.join(""), translate("Engarzar"), () =>
        b(async () => {
          await jewelSet(G.uid, F, O);
          audio.ui("bs_refinesuccess", 0.5);
          n = "";
        }),
      );
    },
    U = (G, O) => {
      const A = N(G)[O],
        _ = A ? parseJewelKey(A) : null;
      if (_) {
        confirmDialog(
          translate("Quitar gema"),
          `${translate("Al quitarla, {what} se romperá y no te dará nada. La pieza seguirá sin poder comerciarse. ¿Seguro?", { what: vr(_) })}`,
          translate("Quitar gema"),
          () =>
            b(async () => {
              await jewelUnset(G.uid, O);
              audio.ui("bs_refinefailed", 0.4);
              n = "";
            }),
        );
      }
    },
    z = (G) => {
      if (G.key === "Escape" && document.getElementById("npc-dialog").classList.contains("hidden")) {
        Y();
      }
    },
    Y = () => {
      s = false;
      window.removeEventListener("keydown", z);
      hidePanel("jeweler");
      e();
    };
  byId("jw-tabs")
    .querySelectorAll(".tab-btn")
    .forEach((el) => (el.onclick = () => ((Nl = el.dataset.tab), (n = ""), p())));
  byId("jw-go").onclick = () => {
    if (!br) {
      if (Nl === "break") {
        E();
      } else {
        if (Nl === "craft") {
          q();
        }
      }
    }
  };
  byId("jw-close").onclick = Y;
  window.addEventListener("keydown", z);
  showPanel("jeweler");
  p();
}
const ZU = (a) => jobInfo(a).name;

export { XU, openJeweler };
