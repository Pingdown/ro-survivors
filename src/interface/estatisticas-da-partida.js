import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Y4, a1, ih, nT } from "../_ordem/jogo.js";
import { translate } from "../i18n/traducao.js";
import { isDevMode } from "../dados/fases-e-save.js";
import { jO_2 as jO } from "../dados/itens.js";
import { EJ, PJ } from "../regras/status-do-jogador.js";
import { ConfiguredSkill, t8_2 as t8, tk } from "../habilidades/base.js";
import { fc } from "../habilidades/vending-e-classes-extras.js";
import { BASIC } from "../talentos/arvores.js";

const CR = 500;
const gx = [
  "damage",
  "morale",
  "blessing",
  "wallRage",
  "lastBreath",
  "ambush",
  "brace",
  "haste",
  "castHaste",
  "speed",
  "slow",
  "crit",
  "trueSight",
  "flee",
  "armor",
  "reduction",
  "soulWard",
  "lifesteal",
  "regen",
];
class TR {
  constructor(e) {
    __publicField(this, "panel", document.createElement("div"));
    __publicField(this, "body", document.createElement("div"));
    __publicField(this, "note", document.createElement("div"));
    __publicField(this, "open", false);
    __publicField(this, "paused", false);
    __publicField(this, "base", null);
    __publicField(this, "shown", null);
    __publicField(this, "shownSig", 0);
    __publicField(this, "next", 0);
    __publicField(this, "onKey", (e) => {
      var t;
      if (
        !(
          ((t = e.target) == null ? undefined : t.tagName) === "INPUT" ||
          e.repeat ||
          e.ctrlKey ||
          e.metaKey ||
          e.altKey
        )
      ) {
        if (e.key.toLowerCase() === "c") {
          this.toggle();
        }
      }
    });
    __publicField(this, "onClick", (e) => {
      if (e.target.closest("#run-stats-btn")) {
        this.toggle();
      }
    });
    this.game = e;
    this.panel.id = "run-stats";
    this.panel.className = "ro-window hidden";
    const div = document.createElement("div");
    div.className = "ro-title";
    div.innerHTML = `<span>${translate("Estadísticas de la partida")}</span>`;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rs-close";
    button.textContent = "×";
    button.title = translate("Cerrar");
    button.onclick = () => this.toggle();
    div.append(button);
    this.body.className = "rs-body";
    this.note.className = "rs-note";
    this.panel.append(div, this.body, this.note);
    document.getElementById("hud").append(this.panel);
    document.getElementById("runitems").addEventListener("click", this.onClick);
    window.addEventListener("keydown", this.onKey);
  }
  get isOpen() {
    return this.open;
  }
  toggle() {
    var el;
    const game = this.game;
    if (this.open) return this.close();
    if (!(game.state === "over" || (!game.coop && game.state !== "playing"))) {
      this.open = true;
      if (!game.coop) {
        game.state = "paused";
        this.paused = true;
      }
      this.base = game.startStats();
      this.note.textContent = `${translate("Base: tu personaje (stats, equipo, cartas y talentos). Partida: lo que has sumado en esta partida.")} ${game.coop ? translate("En grupo la partida no se para.") : translate("Partida en pausa.")}`;
      this.render();
      this.panel.classList.remove("hidden");
      if ((el = document.getElementById("run-stats-btn")) != null) {
        el.classList.add("on");
      }
    }
  }
  close() {
    var el;
    if (this.open) {
      this.open = false;
      this.panel.classList.add("hidden");
      if ((el = document.getElementById("run-stats-btn")) != null) {
        el.classList.remove("on");
      }
      if (
        this.paused &&
        this.game.state === "paused" &&
        document.getElementById("pause").classList.contains("hidden")
      ) {
        this.game.state = "playing";
      }
      this.paused = false;
      this.base = this.shown = null;
    }
  }
  update() {
    if (!this.open) return;
    const now = performance.now();
    if (!(now < this.next)) {
      this.next = now + CR;
      if (!(this.game.stats === this.shown && this.buffSig() === this.shownSig)) {
        this.render();
      }
    }
  }
  buffSig() {
    const game = this.game;
    let t = 0;
    for (let s = 0; s < gx.length; s++) t = t * 1.37 + game.buffValue(gx[s]);
    return t;
  }
  withBuffs() {
    const game = this.game,
      stats = game.stats,
      s = (n) => game.buffValue(n);
    return {
      ...stats,
      damageMult:
        stats.damageMult *
        (1 + s("damage")) *
        (1 + s("morale")) *
        (1 + s("blessing")) *
        (1 + s("wallRage")) *
        (1 + s("lastBreath")) *
        (1 + s("ambush")),
      haste: stats.haste + s("haste") / 100,
      castHaste: stats.castHaste + s("castHaste"),
      speedMult: stats.speedMult * (1 + s("speed")) * (1 - s("slow")),
      critChance: stats.critChance + s("crit"),
      critMult: stats.critMult + s("trueSight"),
      flee: 1 - (1 - stats.flee) * (1 - s("flee")),
      armor: stats.armor + s("armor"),
      damageReduction: Math.min(
        Math.max(0.75, s("brace")),
        stats.damageReduction + s("reduction") + s("soulWard") + s("brace"),
      ),
      lifesteal: stats.lifesteal + s("lifesteal"),
      regen: stats.regen + s("regen"),
    };
  }
  render() {
    var u;
    const base = this.base;
    this.shown = this.game.stats;
    this.shownSig = this.buffSig();
    const t = this.withBuffs(),
      s = `<span class="rs-h"></span><span class="rs-h">${translate("Base")}</span><span class="rs-h">${translate("Partida")}</span><span class="rs-h">${translate("Total")}</span>`;
    let n = `${s}${s.replaceAll('"rs-h"', '"rs-h rs-h2"')}`,
      o = 0;
    const i = (u = this.game.loadout.weapon) == null ? undefined : u.wtype,
      r = t8(i),
      l = jO.has(i ?? ""),
      c = (h, m, f, g) => {
        const y = f - m,
          p = y > 0 != (g === "red") ? "+" : "−",
          b = `${o & 1 ? " o" : ""}${o & 2 ? " p" : ""}`,
          v =
            Math.abs(y) < 1e-6
              ? `<span class="rs-gain${b}">—</span>`
              : `<span class="rs-gain ${y > 0 ? "up" : "down"}${b}">${p}${PJ(Math.abs(y), g === "red" ? "pct" : g)}</span>`;
        n += `<span class="rs-k${b}">${translate(h)}</span><span class="rs-base${b}">${PJ(m, g)}</span>${v}<span class="rs-total${b}">${PJ(f, g)}</span>`;
        o++;
      };
    for (const [h, m, f] of EJ) {
      const g = h === "Perforación",
        y = m(base) + (g ? r : 0),
        p = m(t) + (g ? r : 0);
      if (!(Math.abs(y) < 1e-6 && Math.abs(p) < 1e-6 && !(g && l))) {
        c(h, y, p, f);
        if (g) {
          this.basicPierce(base, r, c);
        }
      }
    }
    this.body.innerHTML = `<div class="rs-grid">${n}</div>`;
  }
  basicPierce(e, t, s) {
    var r;
    const game = this.game,
      weapon = game.weapons.find((weapon2) => fc(weapon2.id));
    if (!(weapon instanceof ConfiguredSkill) || weapon.piercesAll()) return;
    const i = Math.min(
      tk,
      (((r = game.loadout.mods[BASIC]) == null ? undefined : r.pierce) ?? 0) + t + e.pierceChance,
    );
    s("Perforación del básico", i, Math.min(tk, weapon.pierceChance(game)), "pct");
  }
  syncBtn() {
    var el;
    if (this.open) {
      if ((el = document.getElementById("run-stats-btn")) != null) {
        el.classList.add("on");
      }
    }
  }
  destroy() {
    this.close();
    window.removeEventListener("keydown", this.onKey);
    document.getElementById("runitems").removeEventListener("click", this.onClick);
    this.panel.remove();
  }
}
const by = "ro-survivors.plazareload";
const Cb = "ro-survivors.plazareload.to";
const AR = 2 * 6e4;
const LR = 8e3;
const gC = (a, e = localStorage) => {
  try {
    return e.getItem(a);
  } catch {
    return null;
  }
};
const tf = (a, e, t = localStorage) => {
  try {
    if (e === null) {
      t.removeItem(a);
    } else {
      t.setItem(a, e);
    }
  } catch {}
};
let ip;
function yC() {
  if (ip !== undefined) return ip;
  const a = new URLSearchParams(location.search).get("plazareload");
  if (a === "1" || a === "0") tf(by, a === "1" ? "A" : "B");
  else return (ip = "");
  let e = gC(by);
  if (e !== "A" && e !== "B") {
    e = Math.random() < 0.5 ? "A" : "B";
    tf(by, e);
  }
  return (ip = e);
}
let bC = 0;
function jR() {
  bC++;
}
async function PR(a) {
  if (yC() !== "A" || bC === 0 || isDevMode() || !(await a1(LR))) return false;
  try {
    await nT();
  } catch {
    return false;
  }
  return ih() || !Y4()
    ? false
    : (tf(Cb, JSON.stringify({ id: a, at: Date.now() }), sessionStorage), location.reload(), true);
}
function qR() {
  const a = gC(Cb, sessionStorage);
  if (!a) return null;
  tf(Cb, null, sessionStorage);
  try {
    const { id, at } = JSON.parse(a);
    return typeof id == "string" && Date.now() - at < AR ? id : null;
  } catch {
    return null;
  }
}

export { PR, TR, jR, qR, yC };
