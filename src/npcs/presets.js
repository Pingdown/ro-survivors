import { itemDisplayName } from "../itens/refino.js";
import { Wo, mg, oo, petName } from "../pets/pets.js";
import { X5, Xu, vb } from "../fases/fases.js";
import { Cn, _w, getCharacter, saveCharacter } from "../conta/conta-e-personagens.js";
import { confirmDialog, hidePanel, npcDialog, showPanel } from "../interface/escolha-de-cartas.js";
import { loadPresets, renamePreset, savePreset } from "../rede/servidor.js";
import { monsterIconUrl } from "../fases/segredos.js";
import { Lv } from "./estilista.js";
import { audio, fullItemName, itemIconUrl, itemName } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { jobInfo } from "../dados/classes.js";
import { HX, jX } from "../dados/fases-e-save.js";
import { EQUIP_SLOTS, ITEMS } from "../dados/itens.js";
import { oJ } from "../motor/png.js";
import { STAT_DEFS, cU_2 as cU, nU, rU_2 as rU } from "../regras/status-do-jogador.js";
import { TALENTS } from "../talentos/arvores.js";
import { a5, validateTalents } from "../talentos/regras.js";

const I$ = 3;
const byId = (a) => document.getElementById(a);
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
function v9(a) {
  const e = {},
    t = {};
  for (const equipSlot of EQUIP_SLOTS) {
    const r = a.equipped[equipSlot.id],
      l = r ? a.inventory.find((c) => c.uid === r) : undefined;
    if (l) {
      e[equipSlot.id] = [l.uid, l.itemId];
      if (l.cards.length) {
        t[l.uid] = l.cards.slice();
      }
    }
  }
  const s = {};
  for (const [key, value] of Object.entries(a.talents)) {
    if (value > 0) {
      s[key] = value;
    }
  }
  const n = jX(a.id),
    o = {
      v: 1,
      j: a.job,
      s: STAT_DEFS.map((statDef) => a.stats[statDef.id]),
      t: s,
      e,
      d: a.look.cloth,
      p: a.pet ?? "",
    };
  if (a.spec !== undefined) {
    o.sp = a.spec;
  }
  if (Object.keys(t).length) {
    o.c = t;
  }
  if (Object.keys(n).length) {
    o.w = n;
  }
  return o;
}
function w9(a, e) {
  var h;
  const t = [],
    s = {};
  STAT_DEFS.forEach((statDef, f) => {
    var g;
    return (s[statDef.id] = Math.round(Number((g = e.s) == null ? undefined : g[f])));
  });
  if (STAT_DEFS.every((statDef) => s[statDef.id] >= nU && s[statDef.id] <= rU) && cU(a.level, s) >= 0) {
    a.stats = s;
  } else {
    t.push(translate("Las estadísticas no caben: se quedan las de ahora."));
  }
  const n = (jobInfo(a.job).rank ?? 1) >= 2;
  if (e.j !== a.job) t.push(translate("Los talentos son de otro job: se quedan los de ahora."));
  else if (n && a.spec !== undefined && e.sp !== undefined && e.sp !== a.spec)
    t.push(
      translate(
        "Los talentos son de otra especialización: se quedan los de ahora (cambiarla se hace en el panel).",
      ),
    );
  else {
    const spec = a.spec ?? e.sp,
      f = Object.entries(e.t ?? {}).filter(
        ([key, value]) => TALENTS[key] && Number.isInteger(value) && value > 0,
      ),
      g = validateTalents(f, a.job, a.jobLevel, spec),
      y = f.reduce((p, [b, v]) => p + v - (g[b] ?? 0), 0);
    a.talents = g;
    if (
      n &&
      a.spec === undefined &&
      e.sp !== undefined &&
      Object.keys(g).some((key) => TALENTS[key].job === a.job)
    ) {
      a.spec = e.sp;
    }
    if (y > 0) {
      t.push(translate("{n} puntos de talento no se han podido poner.", { n: y }));
    }
  }
  const o = Object.values(a.equipped).filter((value) => !!value);
  a.equipped = {};
  for (const equipSlot of EQUIP_SLOTS) {
    const f = (h = e.e) == null ? undefined : h[equipSlot.id];
    if (!f) continue;
    const [g, y] = f,
      p = a.inventory.find((v) => v.uid === g);
    if (!p) {
      t.push(translate("Ya no tienes {item}.", { item: `<b>${escapeHtml(itemName(y))}</b>` }));
      continue;
    }
    const b = _w(a, g);
    if (b) {
      t.push(
        translate("{item} lo lleva {char}.", {
          item: `<b>${escapeHtml(itemDisplayName(p))}</b>`,
          char: `<b>${escapeHtml(b)}</b>`,
        }),
      );
      continue;
    }
    X5(a, g, equipSlot.id);
    if (a.equipped[equipSlot.id] !== g) {
      t.push(translate("No puedes ponerte {item}.", { item: `<b>${escapeHtml(itemDisplayName(p))}</b>` }));
    }
  }
  const i = e.c ?? {},
    set = new Set(Object.values(a.equipped)),
    l = o.filter((m) => !set.has(m)),
    c = (m) => {
      for (const f of l) {
        const g = a.inventory.find((b) => b.uid === f),
          y = i[f],
          idx = g ? g.cards.findIndex((card, v) => card === m && (y == null ? undefined : y[v]) !== m) : -1;
        if (idx >= 0) {
          Xu(a, f, idx);
          return true;
        }
      }
      return false;
    };
  for (const [key, value] of Object.entries(i)) {
    const g = a.inventory.find((y) => y.uid === key);
    if (!(!g || !Array.isArray(value)))
      for (let y = 0; y < g.cards.length; y++) {
        if (g.cards[y] && g.cards[y] !== (value[y] ?? null)) {
          Xu(a, key, y);
        }
      }
  }
  for (const [key, value] of Object.entries(i)) {
    const g = a.inventory.find((y) => y.uid === key);
    if (!(!g || !Array.isArray(value)))
      for (let y = 0; y < g.cards.length; y++) {
        const p = value[y];
        if (!p || g.cards[y] === p) continue;
        let b = vb(a, key, y, p);
        if (b && !a.cards[p] && c(p)) {
          b = vb(a, key, y, p);
        }
        if (b) {
          t.push(translate("Te falta {card}.", { card: `<b>${escapeHtml(fullItemName(p))}</b>` }));
        }
      }
  }
  const u = Cn(a);
  if (Number.isInteger(e.d) && e.d !== a.look.cloth) {
    if (oJ(u, a.look.gender, e.d) && !Lv(u, a.look, e.d, a.look.cloth)) {
      a.look = { ...a.look, cloth: e.d };
    } else {
      t.push(translate("Ese tinte ya no lo puede llevar: se queda el de ahora."));
    }
  }
  if (e.p) {
    if (mg(e.p)) {
      a.pet = e.p;
    } else {
      t.push(translate("Ya no tienes a {pet}.", { pet: `<b>${escapeHtml(petName(e.p))}</b>` }));
    }
  } else {
    delete a.pet;
  }
  saveCharacter(a);
  HX(a.id, e.w ?? {});
  return t;
}
function openPresets(a, e) {
  const t = Array(I$).fill(null);
  let s = "",
    n = true,
    o = false;
  const i = (p, b) => {
      const v = EQUIP_SLOTS.map((equipSlot) => {
          var E;
          return (E = b.e) == null ? undefined : E[equipSlot.id];
        })
          .filter((M) => !!M && !!ITEMS[M[1]])
          .map(
            ([M, E]) =>
              `<img src="${itemIconUrl(E)}" alt=""${p.inventory.some(($) => $.uid === M) ? "" : ' class="gone"'}>`,
          )
          .join(""),
        x = STAT_DEFS.map((statDef, E) => {
          var $;
          return `${statDef.id.toUpperCase()} ${(($ = b.s) == null ? undefined : $[E]) ?? "?"}`;
        }).join(" · "),
        k = b.p
          ? `<img class="ps-pet" src="${monsterIconUrl(Wo(oo(b.p)))}" alt="" title="${escapeHtml(petName(b.p))}">`
          : "";
      return `<div class="ps-gear">${v || `<span class="muted">${translate("Sin equipo")}</span>`}${k}</div><small>${x} · ${translate("{n} puntos de talento", { n: a5(b.t ?? {}) })}</small>`;
    },
    r = () => {
      const character = getCharacter(a);
      if (!character) return g();
      byId("ps-list").innerHTML = t
        .map((b, v) => {
          const x = b != null && b.name ? escapeHtml(b.name) : translate("Preset {n}", { n: v + 1 }),
            k = b
              ? ` <button class="ps-pen" data-name="${v}" title="${translate("Cambiar de nombre")}"${n || o ? " disabled" : ""}>✎</button>`
              : "",
            M = `<div><b>${x}</b>${k}${b ? ` <small class="muted">· ${new Date(b.at).toLocaleDateString(translate("es-ES"))}</small>` : ""}</div>`,
            E = n
              ? `<small class="muted">${translate("Cargando…")}</small>`
              : b
                ? i(character, b.data)
                : `<small class="muted">${translate("Vacío")}</small>`,
            $ = n || o ? " disabled" : "",
            C = `${b ? `<button class="ro-btn small primary" data-load="${v}"${$}>${translate("Cargar")}</button>` : ""}<button class="ro-btn small" data-save="${v}"${$}>${translate("Guardar")}</button>${b ? `<button class="ro-btn small" data-clear="${v}"${$}>${translate("Vaciar")}</button>` : ""}`;
          return `<div class="chr-ach ps-row"><div class="chr-info">${M}${E}</div><div class="ps-btns">${C}</div></div>`;
        })
        .join("");
      byId("ps-note").innerHTML =
        s ||
        `<span class="muted">${o ? translate("No se pudo conectar con el servidor. Los presets necesitan cuenta y conexión.") : translate("Guarda lo que llevas ahora (stats, talentos, equipo con sus cartas, cosméticos, tinte y pet) y vuelve a ponértelo con un clic. Son de este personaje.")}</span>`;
      byId("ps-list")
        .querySelectorAll("[data-save]")
        .forEach((el) => (el.onclick = () => c(Number(el.dataset.save))));
      byId("ps-list")
        .querySelectorAll("[data-load]")
        .forEach((el) => (el.onclick = () => f(Number(el.dataset.load))));
      byId("ps-list")
        .querySelectorAll("[data-clear]")
        .forEach((el) => (el.onclick = () => m(Number(el.dataset.clear))));
      byId("ps-list")
        .querySelectorAll("[data-name]")
        .forEach((el) => (el.onclick = () => u(Number(el.dataset.name))));
    },
    l = async (p, b, v) => {
      var x;
      n = true;
      r();
      try {
        await savePreset(a, p, b);
        t[p] = b ? { slot: p, at: Date.now(), name: (x = t[p]) == null ? undefined : x.name, data: b } : null;
        s = v;
        audio.ui("ef_coin", 0.4);
      } catch (err) {
        s = `<span class="error">${escapeHtml(err.message)}</span>`;
      }
      n = false;
      r();
    },
    c = (p) => {
      const character = getCharacter(a);
      if (!character) return;
      const v = () => void l(p, v9(character), translate("Guardado en el preset {n}.", { n: p + 1 }));
      if (t[p]) {
        confirmDialog(
          translate("Guardar preset"),
          translate("¿Cambiar el preset {n} por lo que llevas ahora?", { n: p + 1 }),
          translate("Guardar"),
          v,
        );
      } else {
        v();
      }
    },
    u = (p) => {
      const b = t[p];
      if (!b) return;
      const v = () => {
        var k;
        return void h(
          p,
          ((k = document.getElementById("ps-name-input")) == null ? undefined : k.value) ?? "",
        );
      };
      npcDialog(
        translate("Cambiar de nombre"),
        `<p>${translate("Escribe el nombre del preset {n}. Si lo dejas vacío, vuelve a llamarse «Preset {n}».", { n: p + 1 })}</p><label class="field">${translate("Nombre")} <input id="ps-name-input" maxlength="20" autocomplete="off" spellcheck="false" enterkeyhint="done" /></label>`,
        [{ label: translate("Cancelar") }, { label: translate("Cambiar"), primary: true, run: v }],
      );
      const psNameInputEl = document.getElementById("ps-name-input");
      if (psNameInputEl) {
        psNameInputEl.value = b.name ?? "";
        psNameInputEl.onkeydown = (k) => {
          if (k.key === "Enter") {
            hidePanel("npc-dialog");
            v();
          }
        };
        setTimeout(() => psNameInputEl.select(), 50);
      }
    },
    h = async (p, b) => {
      const v = t[p];
      if (!(!v || b.trim() === (v.name ?? ""))) {
        n = true;
        r();
        try {
          const x = await renamePreset(a, p, b);
          if (x) {
            v.name = x;
          } else {
            delete v.name;
          }
          s = "";
        } catch (err) {
          s = `<span class="error">${escapeHtml(err.message)}</span>`;
        }
        n = false;
        r();
      }
    },
    m = (p) =>
      confirmDialog(
        translate("Vaciar preset"),
        translate("¿Vaciar el preset {n}? No toca lo que llevas puesto.", { n: p + 1 }),
        translate("Vaciar"),
        () => void l(p, null, translate("Preset {n} vacío.", { n: p + 1 })),
      ),
    f = (p) => {
      const character = getCharacter(a),
        v = t[p];
      if (!character || !v) return;
      const x = w9(character, v.data);
      audio.ui("ef_blessing", 0.3);
      s = x.length
        ? `${translate("Preset {n} puesto, menos:", { n: p + 1 })}<br>${x.join("<br>")}`
        : translate("Preset {n} puesto.", { n: p + 1 });
      e();
      r();
    },
    g = () => {
      window.removeEventListener("keydown", y);
      hidePanel("presets");
    },
    y = (p) => {
      if (p.key === "Escape") {
        g();
      }
    };
  window.addEventListener("keydown", y);
  byId("ps-close").onclick = g;
  r();
  showPanel("presets");
  loadPresets(a).then((p) => {
    var b;
    if (((n = false), !p)) o = true;
    else
      for (const v of p) {
        if (v.slot >= 0 && v.slot < I$ && ((b = v.data) == null ? undefined : b.v) === 1) {
          t[v.slot] = v;
        }
      }
    r();
  });
}

export { openPresets };
