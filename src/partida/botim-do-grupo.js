import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Ao, Xo, itemTier } from "../fases/fases.js";
import { createItem, loadAccount, saveAccount, saveCharacter } from "../conta/conta-e-personagens.js";
import { Xi, npcDialog } from "../interface/escolha-de-cartas.js";
import { BC } from "../interface/subir-de-nivel.js";
import { MB, SB, e2, xB } from "../rede/servidor.js";
import { gl, rd } from "../itens/comercio.js";
import { WY, YY, audio, fullItemName, itemIconUrl } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { jobInfo } from "../dados/classes.js";
import { AP, EQUIP_SLOTS, ITEMS, WX } from "../dados/itens.js";
import { $X } from "../dados/drops.js";
import { QUALITIES, ml_2 as ml, qualityColor } from "../itens/qualidades.js";
import { rollAffixes } from "../itens/afixos.js";

let Mi = null;
let d0 = null;
function tn(a, e, t) {
  if (isTouchDevice) return;
  if (!Mi) {
    Mi = document.createElement("div");
    Mi.className = "tooltip item-tip hidden";
    document.body.appendChild(Mi);
  }
  const el = Mi;
  a.onmousemove = (ev) => {
    const el2 = ev.target.closest(e);
    if (!el2 || !a.contains(el2)) return el.classList.add("hidden");
    if (el2 !== d0 || el.classList.contains("hidden")) {
      const h = t(el2);
      if (((d0 = el2), !h)) {
        d0 = null;
        return el.classList.add("hidden");
      }
      el.innerHTML = h;
      el.classList.remove("hidden");
    }
    const i = Xi(),
      { width, height } = el.getBoundingClientRect(),
      c = ev.clientX + 16 + width > window.innerWidth ? ev.clientX - width - 12 : ev.clientX + 16,
      u = Math.min(window.innerHeight - height - 8, ev.clientY + 12);
    el.style.left = `${Math.max(8, c) / i}px`;
    el.style.top = `${Math.max(8, u) / i}px`;
  };
  a.onmouseleave = () => el.classList.add("hidden");
  a.onmouseout = (n) => {
    const relatedTarget = n.relatedTarget;
    if (!relatedTarget || !a.contains(relatedTarget)) {
      el.classList.add("hidden");
    }
  };
}
function ll() {
  if (Mi != null) {
    Mi.classList.add("hidden");
  }
}
const u0 = 3e3;
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const N7 = { need: "Need", greed: "Greed", pass: "" };
const h0 = (a) => (a === "pass" ? translate("Pasar") : N7[a]);
function jM(a) {
  return a.kind === "card"
    ? fullItemName(a.ref)
    : a.kind === "egg"
      ? translate("Huevo de pet")
      : WY(a.ref, "");
}
function O7(a) {
  return a.kind === "card"
    ? `<img class="gl-card" src="${YY(a.ref)}" alt="">`
    : `<img class="gl-icon q${a.quality}" src="${itemIconUrl(a.ref)}" alt="">`;
}
function PM(a) {
  return a.kind === "card"
    ? rd(a.ref)
    : a.kind === "egg"
      ? `<b>${escapeHtml(translate("Huevo de pet"))}</b>`
      : gl({ uid: "", itemId: a.ref, cards: [], quality: a.quality, unid: true });
}
class qM {
  constructor(el, t, s, n) {
    __publicField(this, "view", null);
    __publicField(this, "shown", "");
    __publicField(this, "until", 0);
    __publicField(this, "timer", 0);
    __publicField(this, "poll", 0);
    __publicField(this, "claiming", false);
    __publicField(this, "done", false);
    __publicField(this, "sent", new Map());
    __publicField(this, "gk");
    __publicField(this, "quiet");
    this.box = el;
    this.req = t;
    this.settled = n;
    this.gk = t.gk;
    this.quiet = s === "view";
    el.innerHTML = `<p class="go-loot-note">${translate("Repartiendo el botín…")}</p>`;
    el.onclick = (o) => this.onClick(o);
    tn(el, "[data-tip]", (o) => this.tipOf(o));
    this.begin(s);
  }
  alive() {
    return !this.done && this.box.isConnected;
  }
  async begin(e) {
    if (!e) {
      this.stop();
      this.box.innerHTML = `<p class="go-loot-note">${translate("Has salido antes de que acabe la partida: lo que ganes en el reparto del grupo entrará en tu cuenta cuando vuelvas a entrar.")}</p>`;
      return this.settled(true);
    }
    for (let t = 0; t < 3 && this.alive(); t++)
      try {
        this.apply(e === true ? await xB(this.req) : await e2(this.gk));
        return;
      } catch {
        await new Promise((s) => window.setTimeout(s, u0));
      }
    this.offline();
  }
  offline() {
    if (this.alive()) {
      this.stop();
      this.box.innerHTML = `<p class="go-loot-note">${translate("El servidor no responde: lo que ganes en el reparto del grupo entrará en tu cuenta cuando vuelvas a entrar.")}</p>`;
      this.settled(false);
    }
  }
  stop() {
    this.done = true;
    window.clearInterval(this.timer);
    window.clearTimeout(this.poll);
  }
  apply(e) {
    var t;
    if (this.alive()) {
      this.view = e;
      for (const [s, n] of [...this.sent]) {
        if (((t = e.picks[this.myIdx()]) == null ? undefined : t[s]) === n) {
          this.sent.delete(s);
        }
      }
      if (((this.until = performance.now() + e.left), this.render(), e.result)) return void this.claim();
      if (!this.timer) {
        this.timer = window.setInterval(() => this.tick(), 1e3);
      }
      window.clearTimeout(this.poll);
      this.poll = window.setTimeout(() => void this.refresh(), u0);
    }
  }
  async refresh() {
    if (this.alive())
      try {
        this.apply(await e2(this.gk));
      } catch {
        this.poll = window.setTimeout(() => void this.refresh(), u0 * 2);
      }
  }
  async claim() {
    var o;
    if (this.claiming) return;
    this.claiming = true;
    window.clearInterval(this.timer);
    const e = await MB(this.gk);
    if (!this.box.isConnected) return;
    const el = this.box.querySelector(".gl-mine");
    if (!e || e.granted.mail) {
      if (el) {
        el.innerHTML = `<span class="go-loot-note">${e ? translate("Lo que te ha tocado está en el Cartero de Prontera.") : translate("El servidor no responde: lo que te ha tocado entrará en tu cuenta cuando vuelvas a entrar.")}</span>`;
      }
      this.done = true;
      return this.settled(!!e);
    }
    if (((this.done = true), this.settled(true), !((o = this.view) != null && o.drops.length))) return;
    const { items, cards } = BC(e.granted);
    if (el) {
      el.innerHTML =
        items || cards
          ? `<span>${translate("Te llevas")}:</span>${items ? `<div class="go-items">${items}</div>` : ""}${cards ? `<div class="go-cards">${cards}</div>` : ""}`
          : `<span class="go-loot-note">${translate("Esta vez no te llevas nada.")}</span>`;
    }
    if (e.granted.gear.length || e.granted.cards.length || e.granted.eggs.length) {
      audio.play("ef_angelus", 0.35);
    }
  }
  myIdx() {
    var e, t;
    return (
      ((t = (e = this.view) == null ? undefined : e.members.find((member) => member.me)) == null
        ? undefined
        : t.idx) ?? -1
    );
  }
  myPick(e) {
    var t, s;
    return (
      this.sent.get(e) ??
      ((s = (t = this.view) == null ? undefined : t.picks[this.myIdx()]) == null ? undefined : s[e])
    );
  }
  needsLeft() {
    var s;
    const view = this.view;
    let needsLeft = view.needsLeft;
    for (const [n, o] of this.sent) {
      if (o === "need" && ((s = view.picks[this.myIdx()]) == null ? undefined : s[n]) !== "need") {
        needsLeft--;
      }
    }
    return Math.max(0, needsLeft);
  }
  tick() {
    const el = this.box.querySelector(".gl-time");
    if (el) {
      el.textContent = `⏱ ${Math.max(0, Math.ceil((this.until - performance.now()) / 1e3))} s`;
    }
  }
  render() {
    const view = this.view,
      json = JSON.stringify([
        view.picks,
        view.result,
        view.ready,
        view.drops.length,
        [...this.sent],
        view.members.map((member) => member.done),
      ]);
    if (json === this.shown) return;
    if (((this.shown = json), !view.ready)) {
      this.box.innerHTML = `<p class="go-loot-note">${translate("Esperando lo que han matado los demás para repartir el botín…")}</p>`;
      return;
    }
    if (!view.drops.length) {
      this.box.innerHTML = this.quiet
        ? '<div class="gl-mine"></div>'
        : `<p class="go-loot-note">${translate("Esta vez no ha caído nada.")}</p><div class="gl-mine"></div>`;
      return;
    }
    const s = this.myIdx(),
      n = view.members.filter((member) => !member.me),
      o = this.needsLeft(),
      i = view.drops
        .map((drop, h) => {
          var v;
          const m = this.myPick(h),
            f = (v = view.result) == null ? undefined : v[h];
          let g;
          if (f) {
            const member = view.members.find((member2) => member2.idx === f.win),
              k = f.r.find((M) => M[0] === f.win);
            g = `<span class="gl-win${f.win === s ? " me" : ""}">${member ? `${escapeHtml(member.me ? translate("Tú") : member.name)} · ${h0(k[1])} ${k[2]}` : translate("Nadie")}</span>`;
          } else if (m) {
            g = `<span class="gl-picked">${translate("Tú")}: ${h0(m)}</span>`;
          } else {
            g = `<span class="gl-btns"><button class="ro-btn" data-i="${h}" data-c="need"${drop.need && o > 0 ? "" : " disabled"}>Need</button><button class="ro-btn" data-i="${h}" data-c="greed">Greed</button><button class="ro-btn" data-i="${h}" data-c="pass">${translate("Pasar")}</button></span>`;
          }
          const y = n
              .map((x) => {
                var M;
                const k = (M = view.picks[x.idx]) == null ? undefined : M[h];
                return `<span>${escapeHtml(x.name)}: ${k ? h0(k) : "…"}</span>`;
              })
              .join(""),
            p =
              drop.kind === "gear" && drop.quality > 0 ? ` style="color:${qualityColor(drop.quality)}"` : "",
            b =
              drop.kind === "card"
                ? translate("Carta")
                : drop.kind === "egg"
                  ? translate("Huevo de pet")
                  : QUALITIES[drop.quality].name;
          return `<div class="gl-row"><span class="gl-ic" data-tip="${h}">${O7(drop)}</span><span class="gl-name"><b${p}>${escapeHtml(jM(drop))}</b><small>${b}</small></span><span class="gl-mates">${y}</span>${g}</div>`;
        })
        .join(""),
      r = view.drops.some((drop, h) => !this.myPick(h)),
      l = view.result
        ? `<div class="gl-head"><span>${translate("Reparto hecho")}</span></div>`
        : `<div class="gl-head"><span>${translate("Need que te quedan")}: <b>${"●".repeat(o)}${"○".repeat(Math.max(0, 2 - o))}</b></span><span class="gl-time">⏱ ${Math.max(0, Math.ceil((this.until - performance.now()) / 1e3))} s</span></div>`,
      c =
        !view.result && r
          ? `<div class="gl-foot"><button class="ro-btn" data-all="greed">${translate("{greed} a todo lo que falta", { greed: "Greed" })}</button><button class="ro-btn primary" data-all="pass" title="${translate("Pasa en las piezas que no has elegido")}">${translate("Listo")}</button></div>`
          : "";
    this.box.innerHTML = `<div class="gl">${l}<div class="gl-list">${i}</div>${c}<div class="gl-mine"></div></div>`;
  }
  tipOf(el) {
    var s;
    const t = (s = this.view) == null ? undefined : s.drops[Number(el.dataset.tip)];
    return t ? PM(t) : "";
  }
  onClick(e) {
    const target = e.target,
      view = this.view;
    if (!view || view.result) return;
    const el = target.closest("[data-tip]");
    if (el && isTouchDevice) {
      const r = view.drops[Number(el.dataset.tip)];
      if (r) {
        npcDialog(jM(r), PM(r), [{ label: translate("Vale"), primary: true }]);
      }
      return;
    }
    const el2 = target.closest("button");
    if (!el2 || el2.disabled) return;
    const i = {};
    if (
      (el2.dataset.all
        ? view.drops.forEach((drop, l) => {
            if (!this.myPick(l)) {
              i[l] = el2.dataset.all;
            }
          })
        : el2.dataset.i !== undefined && (i[Number(el2.dataset.i)] = el2.dataset.c),
      !!Object.keys(i).length)
    ) {
      for (const [key, value] of Object.entries(i)) this.sent.set(Number(key), value);
      this.render();
      SB(this.gk, i).then(
        (r) => this.apply(r),
        () => {
          for (const key of Object.keys(i)) this.sent.delete(Number(key));
          this.shown = "";
          if (this.view) {
            this.render();
          }
        },
      );
    }
  }
}
const uc = 600;
const _M = [60, 50, 40, 30, 20, 10];
const F7 = 25;
function z7(a, e, t) {
  const s = itemTier({ itemId: e, ilvl: t }),
    n = { ...createItem(e, WX(e, ml)), quality: ml, ilvl: t, tier: s, affixes: rollAffixes(ml, s, e, a.job) };
  return { g: n, s: Xo(n, a.job) };
}
function p0(a, e, t, s) {
  return e
    .filter((n) => n.slot === t)
    .map((n) => z7(a, n.id, s))
    .sort((n, o) => o.s - n.s);
}
function IM(a, e) {
  var y;
  const t = Object.values(ITEMS).filter((value) => !value.starter && !$X(value.id) && Ao(a, value)),
    s = p0(a, t, "weapon", e),
    n = jobInfo(a.job).scaling === "ranged",
    o =
      s.find((p) => {
        var b;
        return (b = ITEMS[p.g.itemId].jobs) == null ? undefined : b.includes(a.job);
      }) ??
      (n ? s.find((p) => ITEMS[p.g.itemId].wtype === "활") : undefined) ??
      s[0],
    i = !!o && AP(ITEMS[o.g.itemId]),
    l = EQUIP_SLOTS.filter((equipSlot) => equipSlot.id !== "weapon" && (equipSlot.id !== "shield" || !i))
      .map((equipSlot) => ({ slot: equipSlot.id, list: p0(a, t, equipSlot.gear, e), i: 0 }))
      .filter((p) => p.list.length),
    c = () => ((o == null ? undefined : o.s) ?? 0) + l.reduce((p, b) => p + b.list[b.i].s, 0);
  let u = c();
  for (; u > uc; ) {
    const p = l
      .filter((v) => v.i < v.list.length - 1)
      .sort((v, x) => v.list[v.i].s - v.list[v.i + 1].s - (x.list[x.i].s - x.list[x.i + 1].s))[0];
    if (!p) break;
    p.i++;
    const b = c();
    if (b < uc && uc - b > u - uc) {
      p.i--;
      break;
    }
    u = b;
  }
  const h = [...(o ? [["weapon", o.g]] : []), ...l.map((p) => [p.slot, p.list[p.i].g])],
    m = [],
    set = new Set([
      ((y = ITEMS[(o == null ? undefined : o.g.itemId) ?? -1]) == null ? undefined : y.wtype) ?? "",
    ]);
  for (const p of s) {
    const wtype = ITEMS[p.g.itemId].wtype ?? "";
    if (!set.has(wtype)) {
      set.add(wtype);
      m.push(p.g);
    }
  }
  const g = i ? p0(a, t, "shield", e)[0] : undefined;
  if (g) {
    m.push(g.g);
  }
  return { worn: h, spare: m, total: c() };
}
function H7(a) {
  let e = IM(a, _M[0]);
  for (const o of _M.slice(1)) {
    if (e.total <= uc + F7) break;
    e = IM(a, o);
  }
  const { worn, spare } = e,
    account = loadAccount();
  for (const o of [...worn.map(([, i]) => i), ...spare]) account.inventory.push({ ...o, owner: a.id });
  saveAccount(account);
  a.equipped = Object.fromEntries(worn.map(([o, i]) => [o, i.uid]));
  a.starterGiven = true;
  saveCharacter(a);
}

export { H7, ll, qM, tn, uc };
