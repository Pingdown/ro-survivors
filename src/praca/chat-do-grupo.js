import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { eC } from "../conta/filtro-de-nomes.js";
import { wY } from "../i18n/nomes-de-itens.zh.js";
import { settings } from "../config/preferencias.js";
import { translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { Pr } from "../efeitos/circulos-magicos.js";
import { SKILLS } from "../habilidades/registro.js";

const Tv = "@bow";
const fU = new Set([
  "damageEnemy",
  "applyStatus",
  "ignite",
  "igniteWeapon",
  "vortexPull",
  "raiseBastion",
  "plantYggdrasil",
  "summon",
  "stealMorale",
  "chainProvoked",
  "vanishEnemy",
  "fadeMobs",
  "chargeWeapon",
  "moveTo",
  "addBuff",
  "addChargeBuff",
  "clearBuff",
  "healPlayer",
  "trickleHeal",
  "hurtPlayer",
  "hidePlayer",
  "onSkillCast",
  "shake",
  "gainExp",
  "killEnemy",
  "revivePlayer",
  "recomputeStats",
  "storySpawn",
  "spawnBoss",
  "shareParty",
]);
const gU = new Set(["orbit", "buff"]);
const yU = () => {};
function bU(a) {
  return a
    ? a.kind === "enemy"
      ? {
          e: Pr(a)
            .map((e) => e.nid)
            .filter((e) => e > 0)
            .slice(0, 12),
        }
      : a.kind === "ground"
        ? { x: Math.round(a.x), y: Math.round(a.y), r: Math.round(a.r) }
        : { r: Math.round(a.r) }
    : null;
}
function vU(a, e) {
  if (!(!a || typeof a != "object")) {
    if ("e" in a) {
      const t = (Array.isArray(a.e) ? a.e : []).map((s) => e.get(s)).filter((s) => !!s && !s.dead);
      return t.length ? { kind: "enemy", e: t[0], all: t, only: true } : undefined;
    }
    return "x" in a ? { kind: "ground", x: a.x, y: a.y, r: a.r } : { kind: "self", r: a.r };
  }
}
class wU {
  constructor(e, t) {
    __publicField(this, "weapons", new Map());
    __publicField(this, "view");
    __publicField(this, "failed", new Set());
    this.avatar = t;
    this.view = new Proxy(e, {
      get: (s, n, o) =>
        n === "player"
          ? (this.avatar() ?? s.player)
          : typeof n == "string" && fU.has(n)
            ? yU
            : n === "spendBuff"
              ? () => false
              : n === "addProjectile"
                ? (i) => {
                    i.ghost = true;
                    s.addProjectile(i);
                  }
                : Reflect.get(s, n, o),
    });
  }
  play([e, t, s], n) {
    var r, l;
    const o = this.avatar();
    if (!o || o.dead || typeof e != "string" || this.failed.has(e)) return;
    let i = this.weapons.get(e);
    if (!i) {
      const c = e.endsWith(Tv),
        u =
          (l = (r = SKILLS[c ? e.slice(0, -Tv.length) : e]) == null ? undefined : r.create) == null
            ? undefined
            : l.call(r);
      if (!u) return void this.failed.add(e);
      if ("bowShot" in u) {
        u.bowShot = c;
      }
      this.weapons.set(e, (i = u));
    }
    if (((i.level = Math.max(1, Math.min(20, Math.round(Number(t)) || 1))), gU.has(i.type))) return o.cast();
    try {
      i.fire(this.view, vU(s, n));
    } catch (err) {
      this.failed.add(e);
      console.warn("ghost", e, err);
    }
  }
}
const kU = 30;
const xU = 12e3;
class SU {
  constructor(e, t) {
    __publicField(this, "root", document.createElement("div"));
    __publicField(this, "log", document.createElement("div"));
    __publicField(this, "form", document.createElement("form"));
    __publicField(this, "input", document.createElement("input"));
    __publicField(this, "cleanup", []);
    this.send = e;
    this.root.id = "run-chat";
    this.log.className = "rc-log";
    this.form.className = "rc-form";
    this.form.autocomplete = "off";
    this.input.type = "text";
    this.input.maxLength = wY;
    this.input.enterKeyHint = "send";
    this.input.placeholder = isTouchDevice
      ? translate("Toca para escribir al grupo")
      : translate("Pulsa Enter para escribir al grupo");
    const span = document.createElement("span");
    span.className = "chat-ch party";
    span.textContent = translate("Grupo");
    this.form.append(span, this.input);
    this.root.append(this.log, this.form);
    document.getElementById("hud").append(this.root);
    this.form.onsubmit = (ev) => {
      ev.preventDefault();
      const i = this.input.value.trim();
      this.input.value = "";
      if (i && !this.send(i)) {
        this.system(translate("Sin conexión: el mensaje no se ha enviado."));
      }
      this.close();
    };
    this.input.addEventListener("focus", () => {
      this.root.classList.add("open");
      this.log.scrollTop = this.log.scrollHeight;
      t();
    });
    this.input.addEventListener("blur", () => this.close());
    this.input.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        ev.stopPropagation();
        this.close();
      }
    });
    const n = (ev) => {
      var i;
      if (
        !(
          ev.key !== "Enter" ||
          this.typing ||
          ((i = ev.target) == null ? undefined : i.tagName) === "INPUT" ||
          document.querySelector(".overlay:not(.hidden)")
        )
      ) {
        ev.preventDefault();
        this.open();
      }
    };
    window.addEventListener("keydown", n);
    this.cleanup.push(() => window.removeEventListener("keydown", n));
  }
  get typing() {
    return document.activeElement === this.input;
  }
  open() {
    this.input.focus();
  }
  close() {
    this.root.classList.remove("open");
    if (this.typing) {
      this.input.blur();
    }
    this.log.scrollTop = this.log.scrollHeight;
  }
  add(e, t, s) {
    const div = document.createElement("div");
    div.className = `chat-line party${s ? " self" : ""}`;
    const bold = document.createElement("b");
    bold.textContent = `${e}: `;
    div.append(bold, settings.profanityFilter ? eC(t, "strict") : t);
    this.push(div);
  }
  system(e) {
    const div = document.createElement("div");
    div.className = "chat-line system";
    div.textContent = e;
    this.push(div);
  }
  push(el) {
    for (this.log.append(el); this.log.childElementCount > kU; ) this.log.firstElementChild.remove();
    this.log.scrollTop = this.log.scrollHeight;
    window.setTimeout(() => el.classList.add("old"), xU);
  }
  destroy() {
    this.cleanup.forEach((e) => e());
    this.root.remove();
  }
}
const MU = 5e3;
const v$ = 10;
const $U = 10;
const EU = 200;
const CU = 1e3;
const w$ = 8;
const TU = 20;
const AU = 1;
const k$ = [1, 1, 0.8, 0.6];
const x$ = [
  { count: 1, hp: 1, boss: 1 },
  { count: 1, hp: 1, boss: 1 },
  { count: 2, hp: 1.25, boss: 1.75 },
  { count: 2.75, hp: 2.25, boss: 4 },
];
const S$ = 10;
const LU = 3;
const jU = 1.5;
const PU = 6;
const M$ = 5;
const qU = 45;
const _U = 80;
const L0 = 3;
const IU = 0.3;
const RU = 1.5;
const $$ = 88;
const BU = 30;
const E$ = 0.12;
const DU = 0.22;
const NU = 0.14;
const OU = 2;
const C$ = 30;

export {
  $$,
  $U,
  AU,
  BU,
  C$,
  CU,
  DU,
  E$,
  EU,
  IU,
  L0,
  LU,
  M$,
  MU,
  NU,
  OU,
  PU,
  RU,
  S$,
  SU,
  TU,
  Tv,
  _U,
  bU,
  jU,
  k$,
  qU,
  v$,
  w$,
  wU,
  x$,
};
