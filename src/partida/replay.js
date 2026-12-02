import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { itemDisplayName } from "../itens/refino.js";
import { Qs, yg } from "../fases/fases.js";
import { Iw, Oc } from "../conta/conta-e-personagens.js";
import { DEFAULT_TUNE } from "../fases/dificuldade.js";
import { Rf, Vc, Xz, endlessMaxFloor, endlessState } from "../torre/torre-sem-fim.js";
import { $1, Is } from "./partida.js";
import { itemIconUrl } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { jobInfo } from "../dados/classes.js";
import { STAGE_SCRIPTS } from "../dados/fases-e-save.js";
import { EQUIP_SLOTS } from "../dados/itens.js";
import { lJ } from "../motor/sprite-de-personagem.js";
import { ZV, gJ } from "../entidades/atores.js";
import { STAT_DEFS } from "../regras/status-do-jogador.js";
import { qualityColor } from "../itens/qualidades.js";
import { SKILLS } from "../habilidades/registro.js";
import { TALENTS } from "../talentos/arvores.js";

const e9 = 196;
function QA() {
  return structuredClone(Vc());
}
function q1(a) {
  const e = [];
  for (let t = 0; t < a.length; t += 3) for (let s = 0; s < a[t + 2]; s++) e.push(a[t], a[t + 1]);
  return e;
}
function t9(a, e, t, s, n) {
  const char = s.char;
  gJ(ZV());
  if (s.tune) {
    Object.assign(Vc(), structuredClone(s.tune));
  }
  lJ(s.seed);
  const i = new Is(a, Oc(char), e, yg({ ...char, pet: undefined }), t, "endless");
  i.seed = s.seed;
  const endless = STAGE_SCRIPTS.endless;
  i.charExp = new Iw(char, { jobCap: endless.jobCap, jobExp: endless.jobExp, count: 1 });
  i.look = { look: char.look, equip: Qs(char), promotion: char.promotion };
  i.setDifficulty({ ...DEFAULT_TUNE });
  i.deterministic = true;
  const l = endlessState(char);
  i.endlessUps = l.ups;
  i.recomputeStats();
  i.grantSkills(l.skills);
  const c = Math.max(1, endlessMaxFloor(char)),
    u = Math.min(Math.max(1, s.wave), c);
  i.endless = new Xz(i, u, c, n, s.preset ?? null);
  return i;
}
var a9 = { commit: "7e733d390" };
const s9 = [0.5, 1, 2, 4, 8, 16];
const n9 = 48;
function ZA(a) {
  let e = 0;
  for (let t = 2; t < a.length; t += 3) e += a[t];
  return e;
}
const Yp = (a) => {
  const e = Math.floor(a * Is.STEP);
  return `${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}`;
};
class o9 {
  constructor(e, t, s, n) {
    __publicField(this, "playing", false);
    __publicField(this, "speed", 1);
    __publicField(this, "total");
    __publicField(this, "acc", 0);
    __publicField(this, "el");
    __publicField(this, "desync", -1);
    __publicField(this, "checked", 0);
    __publicField(this, "ended", false);
    __publicField(this, "onKey", (ev) => {
      var t, s;
      if (ev.key === " ") {
        ev.preventDefault();
        this.toggle();
      } else {
        if (ev.key === "ArrowRight") {
          this.seek((((t = this.game()) == null ? undefined : t.ticks) ?? 0) + 600 * this.speed);
        } else {
          if (ev.key === "ArrowLeft") {
            this.seek((((s = this.game()) == null ? undefined : s.ticks) ?? 0) - 600 * this.speed);
          }
        }
      }
    });
    __publicField(this, "shown", "");
    this.data = e;
    this.game = t;
    this.restart = s;
    this.fastForward = n;
    this.total = ZA(e.runs);
    this.el = document.createElement("div");
    this.el.id = "demo-bar";
    const o = new Date(e.started).toLocaleString();
    this.el.innerHTML = `
      <div class="demo-info">
        <b>${translate("Demo")} #${e.id}</b>
        <span>${Hs(e.name ?? e.char.name ?? "?")}${e.job ? ` · ${Hs(e.job)}` : ""}${e.account ? ` · ${Hs(e.account)}` : ""}</span>
        <span class="muted">${Hs(o)}${e.score != null ? ` · ${translate("Puntuación")} ${e.score.toLocaleString()}` : ""}${e.build ? ` · ${Hs(e.build)}` : ""}</span>
        <span class="demo-warn hidden"></span>
      </div>
      <div class="demo-ctrl">
        <button class="demo-play" title="${translate("Reproducir o pausar (Espacio)")}">▶</button>
        <span class="demo-time">0:00 / ${Yp(this.total)}</span>
        <div class="demo-track" title="${translate("Ir a este momento")}"><i></i></div>
        <span class="demo-speeds">${s9.map((c) => `<button data-speed="${c}"${c === 1 ? ' class="on"' : ""}>×${c}</button>`).join("")}</span>
        <button class="demo-build-btn" title="${translate("Equipo, stats, talentos y skills con los que entró")}">${translate("Build")}</button>
      </div>
      <div class="demo-build hidden">${i9(e.char)}</div>`;
    document.body.appendChild(this.el);
    document.body.classList.add("demo-on");
    this.el.querySelector(".demo-play").onclick = () => this.toggle();
    const el = this.el.querySelector(".demo-build"),
      el2 = this.el.querySelector(".demo-build-btn");
    el2.onclick = () => el2.classList.toggle("on", !el.classList.toggle("hidden"));
    this.el.querySelectorAll("[data-speed]").forEach((el4) => {
      el4.onclick = () => this.setSpeed(Number(el4.dataset.speed));
    });
    const el3 = this.el.querySelector(".demo-track");
    el3.onclick = (ev) => {
      const rect = el3.getBoundingClientRect();
      this.seek(Math.round(((ev.clientX - rect.left) / rect.width) * this.total));
    };
    window.addEventListener("keydown", this.onKey);
    if (e.build) {
      if (e.build !== a9.commit) {
        this.warn(
          translate(
            "Este run se jugó con otra versión del juego ({build}) y su página no está guardada: se ve con la de ahora y puede no ser igual.",
            { build: e.build },
          ),
        );
      }
    } else {
      this.warn(
        translate("Este run es de antes de las demos: se ve con el código de ahora y puede no ser igual."),
      );
    }
  }
  setSpeed(e) {
    this.speed = e;
    this.el
      .querySelectorAll("[data-speed]")
      .forEach((el) => el.classList.toggle("on", Number(el.dataset.speed) === e));
  }
  toggle() {
    if (this.game()) {
      if (this.ended) return void this.seek(0, true);
      this.playing = !this.playing;
      this.paint();
    }
  }
  async seek(e, t = this.playing) {
    var s, n, o;
    e = Math.max(0, Math.min(this.total, e));
    this.playing = false;
    if (e < (((s = this.game()) == null ? undefined : s.ticks) ?? 0)) {
      await this.restart();
      this.checked = 0;
    }
    if (e > (((n = this.game()) == null ? undefined : n.ticks) ?? 0)) {
      await this.fastForward(e);
    }
    this.ended = (((o = this.game()) == null ? undefined : o.ticks) ?? 0) >= this.total;
    this.playing = t && !this.ended;
    this.acc = 0;
    this.verify();
    this.paint();
  }
  frame(e) {
    const t = this.game();
    if (t) {
      if (this.playing) {
        for (
          this.acc = Math.min(this.acc + e * this.speed, Is.STEP * n9);
          this.acc >= Is.STEP * 0.999 && t.ticks < this.total;
        ) {
          this.acc -= Is.STEP;
          t.tick(Is.STEP);
        }
        this.verify();
        if (t.ticks >= this.total) {
          this.playing = false;
          this.ended = true;
        }
      }
      this.paint();
    }
  }
  verify() {
    const e = this.game();
    if (!(!e || this.desync >= 0)) {
      for (; this.checked < e.checks.length && this.checked < this.data.checks.length; this.checked++)
        if (e.checks[this.checked] !== this.data.checks[this.checked]) {
          this.desync = (this.checked + 1) * $1;
          this.warn(
            translate("Desde el {time} la demo ya no es igual que el run (se está viendo con otro código).", {
              time: Yp(this.desync),
            }),
          );
          return;
        }
    }
  }
  warn(e) {
    const el = this.el.querySelector(".demo-warn");
    el.textContent = "⚠ " + e;
    el.classList.remove("hidden");
  }
  paint() {
    const e = this.game(),
      t = (e == null ? undefined : e.ticks) ?? 0,
      s = `${t}|${this.playing}|${this.ended}`;
    if (s !== this.shown) {
      this.shown = s;
      this.el.querySelector(".demo-play").textContent = this.ended ? "↺" : this.playing ? "❚❚" : "▶";
      this.el.querySelector(".demo-time").textContent = `${Yp(t)} / ${Yp(this.total)}`;
      this.el.querySelector(".demo-track i").style.width =
        `${(Math.min(1, t / Math.max(1, this.total)) * 100).toFixed(2)}%`;
    }
  }
  destroy() {
    window.removeEventListener("keydown", this.onKey);
    this.el.remove();
    document.body.classList.remove("demo-on");
  }
}
function i9(a) {
  const e = (h, m) => (m ? `<section><h4>${h}</h4>${m}</section>` : "");
  let promotion = a.promotion ?? a.job;
  try {
    promotion = jobInfo(promotion).name;
  } catch {}
  const s = `<div class="db-head"><b>${Hs(a.name ?? "?")}</b><span>${Hs(promotion)} · ${translate("Nv {n}", { n: a.level })} · ${translate("Job {n}", { n: a.jobLevel })}</span></div>`,
    n = STAT_DEFS.map((statDef) => {
      var m;
      return `<span><small>${statDef.id.toUpperCase()}</small><b>${((m = a.stats) == null ? undefined : m[statDef.id]) ?? 0}</b></span>`;
    }).join(""),
    inventory = a.inventory ?? [],
    i = EQUIP_SLOTS.map((equipSlot) => {
      var y;
      const m = (y = a.equipped) == null ? undefined : y[equipSlot.id],
        f = m ? inventory.find((p) => p.uid === m) : undefined;
      if (!f) return "";
      const len = (f.cards ?? []).filter(Boolean).length;
      return `<div class="db-item" style="--q:${f.quality ? qualityColor(f.quality) : "#9aa6c4"}"><img src="${itemIconUrl(f.itemId)}" alt=""><span>${Hs(itemDisplayName(f))}</span><small>${Hs(equipSlot.name)}${f.ilvl ? ` · iLv ${f.ilvl}` : ""}${len ? ` · ${len} ${translate("cartas")}` : ""}</small></div>`;
    }).join(""),
    r = Object.entries(a.talents ?? {})
      .filter(([key, value]) => value > 0 && TALENTS[key])
      .sort(([h], [m]) =>
        TALENTS[h].job === TALENTS[m].job
          ? TALENTS[h].branch - TALENTS[m].branch || TALENTS[h].row - TALENTS[m].row
          : TALENTS[h].job < TALENTS[m].job
            ? -1
            : 1,
      )
      .map(([h, m]) => `<span class="db-tal">${Hs(TALENTS[h].name)} <b>${m}/${TALENTS[h].maxRank}</b></span>`)
      .join(""),
    endless = a.endless,
    c = ((endless == null ? undefined : endless.skills) ?? [])
      .filter((h) => SKILLS[h])
      .map((h) => `<span class="db-tal">${Hs(SKILLS[h].name)}</span>`)
      .join(""),
    u = Rf.filter((h) => {
      var m;
      return (((m = endless == null ? undefined : endless.ups) == null ? undefined : m[h.id]) ?? 0) > 0;
    })
      .map((h) => `<span class="db-tal">${Hs(translate(h.name))} <b>${endless.ups[h.id]}</b></span>`)
      .join("");
  return (
    s +
    e(translate("Stats"), `<div class="db-stats">${n}</div>`) +
    e(translate("Equipo"), i) +
    e(translate("Talentos"), r ? `<div class="db-tags">${r}</div>` : "") +
    e(translate("Skills de la torre"), c ? `<div class="db-tags">${c}</div>` : "") +
    e(translate("Mejoras de la torre"), u ? `<div class="db-tags">${u}</div>` : "")
  );
}
function Hs(a) {
  return a.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}

export { QA, ZA, e9, o9, q1, t9 };
