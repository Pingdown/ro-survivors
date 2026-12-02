import { Fc, Xs } from "./minimapa.js";
import { byId, closeSkillPicker, hidePanel, ml } from "./escolha-de-cartas.js";
import { Li, _C, cf, df, nl, s4 } from "./hud.js";
import { cc } from "../_ordem/jogo.js";
import { WY, YY, assets, audio, fullItemName, itemIconUrl } from "../motor/recursos.js";
import { aX, formatDecimal, translate } from "../i18n/traducao.js";
import { SJ, bJ, wJ } from "../regras/status-do-jogador.js";
import {
  BJ,
  FU_2 as FU,
  HU,
  Jb_2 as Jb,
  QUALITIES,
  ml_2,
  qualityColor,
  w1,
  zU,
} from "../itens/qualidades.js";
import { XJ } from "../itens/afixos.js";
import { uk } from "../efeitos/pocoes.js";
import { POTIONS } from "../dados/pocoes.js";
import { dQ, kp_2 } from "../regras/divindades.js";
import { SKILLS } from "../habilidades/registro.js";
import { PQ } from "../habilidades/conjuracao.js";

function c4(a, e) {
  const t = a.skillDef(e.id);
  if (e.isNew) {
    const n = PQ(e.id, a.stats),
      o = t.type ? translate(HU[t.type].label) + " · " : "",
      i = t.desc(1, a.skillMod(e.id));
    return o + (n ? i + " (" + n + ")" : i);
  }
  if (e.upgrade) {
    const weapon = a.weapons.find((weapon2) => weapon2.id === e.id),
      o = (r) => [weapon.up[r], 0],
      i = FU(e.upgrade, o, weapon.countUnit(), weapon.speedKey(), weapon.durNote);
    return !weapon.dmgRider ||
      !(e.upgrade.parts ?? [e.upgrade]).some((r) => r.aspect === "dmg") ||
      weapon.dmgRiderValue() >= weapon.dmgRider.max - 1e-9
      ? i
      : `${i} + ${weapon.dmgRiderText(weapon.dmgRiderStep(e.upgrade.rarity))}`;
  }
  const s = a.passives.get(e.id) ?? 0;
  return BJ(bJ(a.classDef), t.passive, s, s + (e.power ?? 1));
}
function d4(a, e) {
  const t = [...new Set(a.skillTalents(e).map((s) => s.name))];
  return t.length ? [`<span class="pk-talent">★ ${t.join(" · ")}</span>`] : [];
}
function Ix(a, e) {
  return a.focused.has(e.id) ? { mark: `★ ${translate("Focus")}` } : {};
}
const u4 = "#7fb2ff";
const uf = (a) => (a <= 0 ? "#9aa6c4" : qualityColor(a));
function h4(a, e, t, s) {
  const n = (c, u) => {
      audio.ui("ef_steal", 0.4);
      Gw(a, c, t, { fresh: u }, s);
    },
    perksLeft = a.perksLeft,
    i = (c) => (a.perksMax[c] ?? 0) > 0,
    r = i("reroll")
      ? [
          {
            label: translate("Reroll deck"),
            title: translate("Cambia todas las cartas por otras nuevas."),
            left: perksLeft.reroll,
            disabled: perksLeft.reroll <= 0,
            run: () => {
              const c = a.rerollDeck(e);
              if (c) {
                n(
                  c,
                  c.map((u, h) => h),
                );
              }
            },
          },
        ]
      : [];
  if (s) {
    r.push({
      label: translate("Auto skills"),
      title: translate(
        "Elige esta y todas las siguientes cartas de habilidad al azar, sin parar la partida. Los cofres siguen a mano.",
      ),
      run: s,
    });
  }
  return {
    bar: r,
    cardActions: (c, u) => {
      if (c.id === "potion") return [];
      const h = [];
      if (i("reroll_card") && a.canRerollCard(c)) {
        h.push({
          label: translate("Reroll"),
          title: translate("Reroll card: la misma habilidad con otra mejora."),
          left: perksLeft.reroll_card,
          disabled: perksLeft.reroll_card <= 0,
          run: () => {
            const m = a.rerollCard(c);
            if (m) {
              e[u] = m;
              n(e, [u]);
            }
          },
        });
      }
      if (i("banish_up") && a.canBanishUpgrade(c)) {
        h.push({
          label: translate("Banish +"),
          title: c.noBanUp
            ? translate("Es la única mejora que le queda a esta habilidad.")
            : translate(
                "Banish card improvement: esta mejora no volverá a salir para esta habilidad en la partida.",
              ),
          left: perksLeft.banish_up,
          disabled: perksLeft.banish_up <= 0 || !!c.noBanUp,
          run: () => {
            const m = a.banishUpgrade(c);
            if (m) {
              e[u] = m;
            }
            n(e, m ? [u] : []);
          },
        });
      }
      if (i("focus")) {
        h.push({
          label: translate("Focus"),
          title: a.focused.has(c.id)
            ? translate("Ya sale con prioridad.")
            : translate("Focus: esta habilidad saldrá con prioridad el resto de la partida."),
          left: perksLeft.focus,
          disabled: perksLeft.focus <= 0 || a.focused.has(c.id),
          run: () => {
            if (a.focusCard(c)) {
              n(e, []);
            }
          },
        });
      }
      if (i("banish")) {
        h.push({
          label: translate("Banish"),
          title: translate(
            c.isNew
              ? "Banish: esta habilidad no volverá a salir en la partida."
              : "Banish: esta habilidad dejará de salir para mejorarla en la partida.",
          ),
          left: perksLeft.banish,
          disabled: perksLeft.banish <= 0,
          run: () => {
            const m = a.banishCard(c, e);
            if (m) {
              e[u] = m;
            } else {
              e.splice(u, 1);
            }
            if (!e.length) {
              e.push({ id: "potion", rank: 0, isNew: false, rarity: 0 });
            }
            n(e, m || e[0].id === "potion" ? [u] : []);
          },
        });
      }
      return h;
    },
  };
}
function IC(a) {
  return cc * (a.difficulty.pick ?? 1);
}
function RC(a, e) {
  if (a.coop) {
    if (!e) {
      a.pickDeadline = performance.now() + IC(a) * 1e3;
    }
    return a.pickDeadline;
  }
}
function Gw(a, e, t, s, n) {
  a.hand = { level: e };
  const o = h4(a, e, t, n),
    len = a.slots.length;
  byId("lu-sockets").innerHTML =
    `<span>${translate("Habilidades")} ${len}/${a.maxSkills}</span><div class="sockets">${_C(a)}</div>${len >= a.maxSkills ? `<small>${translate("Huecos llenos: ya solo puedes mejorar estas.")}</small>` : ""}`;
  const r = e.map((l) => {
    if (l.id === "potion")
      return {
        color: uf(0),
        icon: assets.icons.get("meat") ?? "",
        badge: "",
        name: translate("Carne"),
        sub: "",
        lines: [translate("Recupera 50 HP.")],
      };
    const c = a.skillDef(l.id),
      name = a.coldClone(l.id) ? SKILLS[l.id].name : "",
      h = name
        ? [
            `<span class="pk-talent">❄ ${translate("Es tu {skill} (Escarcha persistente)", { skill: name })}</span>`,
          ]
        : [];
    if (l.isNew) {
      const m = PQ(l.id, a.stats),
        f = [
          aX(c.name) && `(${aX(c.name)})`,
          name,
          c.type ? translate(HU[c.type].label) : translate(c.kind === "passive" ? "Pasiva" : "Activa"),
          m,
        ]
          .filter(Boolean)
          .join(" · ");
      return {
        color: u4,
        icon: nl(a, l.id),
        badge: translate("Habilidad"),
        fresh: translate("¡NUEVA!"),
        name: c.name,
        sub: f,
        lines: [...h, c.desc(1, a.skillMod(l.id)), ...d4(a, l.id)],
        ...Ix(a, l),
      };
    }
    return {
      ...Ix(a, l),
      color: uf(l.rarity),
      icon: nl(a, l.id),
      badge: w1[l.rarity].name,
      name: c.name,
      sub: [name, translate("Nv {n}", { n: l.rank })].filter(Boolean).join(" · "),
      lines: [...h, ...c4(a, l).split(" + ")],
    };
  });
  r.forEach((l, c) => (l.actions = o.cardActions(e[c], c)));
  ml({
    again: s,
    bar: o.bar,
    deadline: RC(a, s),
    title: translate("¡Level Up!"),
    gain: translate("Nv {n}: +{d}% de daño · +{h}% de vida", {
      n: a.level - a.pendingLevelUps + 1,
      d: formatDecimal(SJ * 100, 1),
      h: formatDecimal(wJ * 100, 1),
    }),
    subtitle: translate(len < a.maxSkills ? "Elige una habilidad" : "Mejora una habilidad"),
    extra: "sockets",
    cards: r,
    onPick: (l) => {
      hidePanel("skill-tip");
      t(e[l]);
    },
  });
}
function p4(a, e, t, s, n) {
  const o = (u, h) => {
      audio.ui("ef_steal", 0.4);
      _b(a, u, t, s, { fresh: h }, n);
    },
    perksLeft = a.perksLeft,
    r = (u) => (a.perksMax[u] ?? 0) > 0,
    l = r("reroll")
      ? [
          {
            label: translate("Reroll deck"),
            title: translate("Cambia todas las cartas por otras nuevas."),
            left: perksLeft.reroll,
            disabled: perksLeft.reroll <= 0,
            run: () => {
              const u = a.rerollChest(e);
              if (u != null && u.length) {
                o(
                  u,
                  u.map((h, m) => m),
                );
              }
            },
          },
        ]
      : [];
  if (n) {
    l.push({
      label: translate("Auto cofres"),
      title: translate(
        "Elige este y todos los siguientes cofres al azar, sin parar la partida. Las habilidades siguen a mano.",
      ),
      run: n,
    });
  }
  return {
    bar: l,
    cardActions: (u, h) => {
      const m = [];
      if (r("reroll_card") && a.canRerollChestCard(u)) {
        m.push({
          label: translate("Reroll"),
          title: translate("Reroll card: el mismo hueco con otra tirada."),
          left: perksLeft.reroll_card,
          disabled: perksLeft.reroll_card <= 0,
          run: () => {
            const f = a.rerollChestCard(u);
            if (f) {
              e[h] = f;
              o(e, [h]);
            }
          },
        });
      }
      if (r("focus")) {
        m.push({
          label: translate("Focus"),
          title: a.focusedItems.has(u.item)
            ? translate("Ya sale con prioridad.")
            : translate("Focus: saldrá con prioridad en los cofres el resto de la partida."),
          left: perksLeft.focus,
          disabled: perksLeft.focus <= 0 || a.focusedItems.has(u.item),
          run: () => {
            if (a.focusChestCard(u)) {
              o(e, []);
            }
          },
        });
      }
      if (r("banish")) {
        m.push({
          label: translate("Banish"),
          title: translate("Banish: no volverá a salir en los cofres de la partida."),
          left: perksLeft.banish,
          disabled: perksLeft.banish <= 0,
          run: () => {
            const f = a.banishChestCard(u, e);
            if ((f ? (e[h] = f) : e.splice(h, 1), !e.length)) {
              closeSkillPicker();
              return s(null);
            }
            o(e, f ? [h] : []);
          },
        });
      }
      return m;
    },
  };
}
function _b(a, e, t, s, n, o) {
  a.hand = { chest: e, cost: t };
  const i = p4(a, e, t, s, o),
    r = e.map((l, c) => {
      var v;
      const u = QUALITIES[l.quality],
        h = a.runItems.slots.get(l.slot),
        m = ((v = uk.find((x) => x.id === l.slot)) == null ? undefined : v.name) ?? l.slot,
        f = (h == null ? undefined : h.item) === l.item,
        g = cf(a, l.slot, l.item, f ? h.vals : [], l.value);
      if (f) {
        const x = cf(a, l.slot, l.item, h.vals);
        if (x.length === g.length) for (let k = 0; k < g.length; k++) g[k] = s4(x[k], g[k]);
      }
      const y =
          h && !f
            ? {
                icon: Li(l.slot, h.item),
                text: translate("Sustituye a {name}", { name: a.runItemName(l.slot, h.item) }),
              }
            : undefined,
        p =
          h && !f
            ? `${a.runItemName(l.slot, h.item)}${h.vals.length > 1 ? ` +${h.vals.length - 1}` : ""}`
            : "",
        b =
          h && !f
            ? {
                from: Li(l.slot, h.item),
                to: Li(l.slot, l.item),
                question: translate("¿Cambiar {old} por {new}?", {
                  old: a.runItemName(l.slot, h.item),
                  new: a.runItemName(l.slot, l.item),
                }),
                note: translate("Perderás {old}.", { old: p }),
              }
            : undefined;
      return {
        swap: y,
        confirm: b,
        color: uf(l.quality),
        icon: Li(l.slot, l.item),
        badge: u.name,
        fresh: l.refine > 0 ? undefined : translate("¡NUEVO!"),
        name: `${a.runItemName(l.slot, l.item)}${l.refine > 0 ? ` +${l.refine}` : ""}`,
        sub: m,
        lines: g,
        actions: i.cardActions(l, c),
        ...(a.focusedItems.has(l.item) ? { mark: `★ ${translate("Focus")}` } : {}),
      };
    });
  byId("lu-sockets").innerHTML =
    `<span>${translate("Objetos")} ${a.runItems.slots.size}/${uk.length - (a.endless ? 1 : 0)}</span><div class="sockets">${df(a)}</div>`;
  ml({
    again: n,
    bar: i.bar,
    deadline: RC(a, n),
    title: translate("Cofre del tesoro"),
    subtitle: translate("Elige una pieza · −{cost} zeny", { cost: t }),
    extra: "sockets",
    cards: r,
    onPick: (l) => {
      hidePanel("skill-tip");
      s(e[l]);
    },
  });
}
function Rx(a, e) {
  var s;
  const t = ((s = uk.find((n) => n.id === e.slot)) == null ? undefined : s.name) ?? e.slot;
  return {
    color: uf(e.quality),
    icon: Li(e.slot, e.item),
    badge: QUALITIES[e.quality].name,
    name: `${a.runItemName(e.slot, e.item)} +${e.vals.length - 1}`,
    sub: translate("{slot} · Nv {n}", { slot: t, n: e.vals.length }),
    lines: cf(a, e.slot, e.item, e.vals),
  };
}
function lp(el, e, t) {
  el.style.setProperty("--q", e.color);
  el.querySelector(".pk-badge").textContent = e.badge;
  el.querySelector(".pk-art img").src = e.icon;
  el.querySelector(".pk-name").textContent = e.name;
  el.querySelector(".pk-sub").textContent = e.sub;
  const el2 = el.querySelector(".pk-lines");
  el2.innerHTML = e.lines.map((line) => `<li>${line}</li>`).join("");
  el2.style.visibility = t ? "" : "hidden";
}
function m4(a, e, t) {
  const s = e.map((f) => Rx(a, f)),
    n = a.slots.filter(dQ),
    o = (f) => {
      const g = kp_2.pool(f.slot, n),
        y = g[Math.floor(Math.random() * g.length)],
        p = POTIONS[y] ? Jb() : ml_2;
      return Rx(a, { slot: f.slot, item: y, vals: f.vals, quality: p });
    };
  byId("lu-sockets").innerHTML =
    `<span>${translate("Objetos")} ${a.runItems.slots.size}/${uk.length - (a.endless ? 1 : 0)}</span><div class="sockets">${df(a)}</div>`;
  byId("lu-sockets").style.visibility = "hidden";
  const i = ml({
    title: translate("¡Objetos de la historia!"),
    subtitle: translate("Tu equipo para esta aventura"),
    extra: "sockets",
    cards: e.map(o),
    locked: true,
    all: true,
    hint: " ",
    deadline: a.coop ? performance.now() + (IC(a) + 4) * 1e3 : undefined,
    onPick: () => {
      byId("lu-sockets").style.visibility = "";
      hidePanel("skill-tip");
      t();
    },
  });
  let r = 0;
  e.forEach((f, g) => {
    for (const y of [s[g], ...Array.from({ length: 16 }, () => o(f))]) {
      lp(i.slots[g], y, true);
      r = Math.max(r, i.cards[g].offsetHeight);
    }
    lp(i.slots[g], o(f), false);
  });
  for (const card of i.cards) card.style.minHeight = `${r}px`;
  for (const slot of i.slots) slot.querySelector(".pk-lines").style.visibility = "hidden";
  const now = performance.now(),
    c = e.map((f, g) => 1700 + g * 750),
    u = e.map(() => 0),
    h = e.map(() => false),
    m = (f) => {
      const g = f - now;
      if (
        (e.forEach((y, p) => {
          if (h[p]) return;
          if (g >= c[p]) {
            h[p] = true;
            lp(i.slots[p], s[p], true);
            i.slots[p].classList.add("pk-landed");
            audio.play(y.quality >= ml_2 ? "ef_blessing" : "ef_coin", 0.5);
            return;
          }
          if (g < u[p]) return;
          const b = g / c[p];
          u[p] = g + 55 + 270 * b * b;
          lp(i.slots[p], o(y), false);
          audio.play("ef_coin", 0.12);
        }),
        h.every(Boolean))
      ) {
        window.setTimeout(() => {
          byId("lu-sockets").innerHTML =
            `<span>${translate("Objetos")} ${a.runItems.slots.size}/${uk.length - (a.endless ? 1 : 0)}</span><div class="sockets">${df(a)}</div>`;
          byId("lu-sockets").style.visibility = "";
          byId("pk-hint").textContent = translate("Clic o Espacio para continuar");
          i.unlock();
        }, 450);
        return;
      }
      requestAnimationFrame(m);
    };
  requestAnimationFrame(m);
}
function BC(a) {
  const e =
      a.gear
        .map(
          (s) =>
            `<img class="q${s.quality}" src="${itemIconUrl(s.itemId)}" title="${WY(s.itemId, XJ(s.affixes))} (${QUALITIES[s.quality].name})">`,
        )
        .join("") +
      a.eggs
        .map((egg) => `<img class="q3" src="${itemIconUrl(egg)}" title="${translate("Huevo de pet")}">`)
        .join("") +
      (a.balls ?? [])
        .map((s) => `<img class="q3" src="${itemIconUrl(Fc[s] ?? Fc[0])}" title="${translate(Xs[s] ?? "")}">`)
        .join(""),
    t = a.cards
      .map((card) => `<img class="cardimg" src="${YY(card)}" title="${fullItemName(card)}">`)
      .join("");
  return { items: e, cards: t };
}
function f4(a) {
  var n;
  const goServerLootEl = document.getElementById("go-server-loot");
  if (!goServerLootEl) return;
  if (!a || a.mail) {
    goServerLootEl.innerHTML = `<p class="go-loot-note">${a ? translate("Lo que te ha tocado está en el Cartero de Prontera.") : translate("El servidor no responde: lo que te ha tocado entrará en tu cuenta cuando vuelvas a entrar.")}</p>`;
    return;
  }
  const { items, cards } = BC(a);
  goServerLootEl.innerHTML =
    items || cards
      ? `${items ? `<div class="go-items">${items}</div>` : ""}${cards ? `<div class="go-cards">${cards}</div>` : ""}`
      : `<p class="go-loot-note">${translate("Esta vez no ha caído nada.")}</p>`;
  if (
    a.gear.some((o) => o.quality >= zU) ||
    a.cards.length ||
    a.eggs.length ||
    ((n = a.balls) != null && n.length)
  ) {
    audio.play("ef_angelus", 0.35);
  }
}
function Bx(a) {
  const btnRestartEl = byId("btn-restart");
  btnRestartEl.disabled = a === "wait";
  btnRestartEl.textContent = a === "title" ? translate("Salir") : translate("Volver al personaje");
}

export { BC, Bx, Gw, _b, f4, m4 };
