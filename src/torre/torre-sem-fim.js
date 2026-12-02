import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { STAGES, Xm } from "../fases/fases.js";
import { getCharacter, saveCharacter } from "../conta/conta-e-personagens.js";
import { ez } from "../monstros/ataques-de-chefes.js";
import { Ap, Az, Cz, Lz, Pz, Tz, Z2, eS, jz, lA, ya, yv } from "../monstros/chefes.js";
import { assets, audio } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { Qp } from "../efeitos/poses.js";
import { MONSTERS } from "../dados/monstros.js";
import { STAGE_SCRIPTS } from "../dados/fases-e-save.js";
import { detCos, detPow, detSin, lJ, nextRandom } from "../motor/sprite-de-personagem.js";
import { x1 } from "../entidades/atores.js";
import { SKILLS } from "../habilidades/registro.js";

const qz = { mob: 10, mini: 400, mvp: 2500 };
const _z = 0.1;
const tS = 3;
const cA = 20;
const Iz = 0.1;
const dA = 3;
const Rz = 0.8;
function Bz(a) {
  const e = ju(a);
  return Math.round(Rz * e.basePerSecond * e.seconds * uA("mob", a));
}
function aS(a) {
  return Math.min(dA, 1 + Math.floor(a / cA) * Iz);
}
function Dz(a, e) {
  return uA(a, e) * (e >= Lu ? detPow(1 + Gz, e - Lu + 1) : 1);
}
function uA(a, e) {
  return qz[a] * (1 + _z * (e - 1));
}
const Lu = 31;
const Nz = 5;
const Oz = 0.04;
const sS = 3e3;
const Fz = 4e4;
const zz = 0.15;
const Hz = 0.3;
const Gz = 0.05;
const Vy = 4;
const Uz = 0.25;
const ENDLESS_BLOCKS = STAGES.filter(
  (a) => a.map && STAGE_SCRIPTS[a.id] && !a.storyOnly && !a.season && a.tier < 3,
);
function hA(a) {
  return STAGE_SCRIPTS[ENDLESS_BLOCKS[a].id].waves.map((wave) =>
    wave.pool.filter((s) => MONSTERS[s] && !MONSTERS[s].boss),
  );
}
function pA(a) {
  for (let e = a; e >= 0; e--) {
    const t = ENDLESS_BLOCKS[e],
      s = [...new Set(STAGE_SCRIPTS[t.id].bosses.map((boss) => boss.id))].filter(
        (n) => n !== t.mvp.id && MONSTERS[n],
      );
    if (s.length) return s;
  }
  return [];
}
function ju(a) {
  const e = Math.min(ENDLESS_BLOCKS.length - 1, Math.floor((a - 1) / ya)),
    t = a - e * ya,
    s = ENDLESS_BLOCKS[e],
    n = hA(e),
    o = Math.min(n.length - 1, Math.floor(((t - 1) / ya) * n.length)),
    i = [...new Set([...(n[o - 1] ?? []), ...n[o]])],
    r = pA(e),
    l = (x) => (r.length ? r[x % r.length] : null),
    u = (
      t === ya
        ? [s.mvp.id]
        : t === 8
          ? r.slice(0, 3)
          : t === 5
            ? [l(0), l(1)]
            : t === 7
              ? [l(1), l(2)]
              : t === 3
                ? [l(0)]
                : []
    )
      .filter((x) => !!x)
      .map((x) => ({ id: x, mvp: x === s.mvp.id })),
    h = t === ya,
    mob = Vc().mob,
    f = a >= Lu,
    g = f
      ? mob.hp * detPow(1 + mob.hpGrowth, a - 1) * (1 + Nz) * detPow(1 + Oz, a - Lu)
      : sS * detPow(Fz / sS, (a - 1) / (Lu - 2)),
    y = mob.damage * detPow(1 + mob.dmgGrowth, a - 1) * (f ? 1 + zz : 1),
    p = (x, k) => 9 + k * 0.9 + x * 0.6,
    b = h ? 0 : Math.max(p(e, t), e ? p(e - 1, ya - 1) : 0),
    v = (x) => i.reduce((k, M) => k + x(M), 0) / Math.max(1, i.length);
  return {
    n: a,
    block: e,
    local: t,
    stage: s,
    pool: i,
    perSecond: b * (f ? 1 + Hz : 1),
    basePerSecond: b,
    hp:
      g /
      Math.max(
        1,
        v((x) => MONSTERS[x].hp),
      ),
    damage:
      y /
      Math.max(
        1,
        v((x) => MONSTERS[x].damage),
      ),
    mobHp: g,
    mobDmg: y,
    bosses: u,
    minis: r,
    mvp: h,
    seconds: h ? Az : Tz,
  };
}
const Kz = {
  mob: { hp: 1500, hpGrowth: 0.055, damage: 16, dmgGrowth: 0.022 },
  mini: { hp: 50, damage: 2.16 },
  mvp: { hp: 240, damage: 2.2, speed: 1.15 },
};
const Vc = x1("endless-tune", () => structuredClone(Kz));
function hasPromotion(a) {
  return !!a.promotion;
}
const hs = (a) => `${Math.round(a * 1e4) / 100}%`.replace(".", ",");
const Vz = [
  { id: "dmg", name: "Daño" },
  { id: "pace", name: "Ritmo de ataque" },
  { id: "reach", name: "Alcance y objetivos" },
  { id: "survive", name: "Supervivencia" },
];
const nS = 0.05;
const oS = 0.075;
const Rf = [
  {
    id: "damage",
    group: "dmg",
    name: "Daño",
    per: (a) => translate("+{v} de daño", { v: hs(nS * a) }),
    apply: (a, e) => (a.damageMult *= 1 + nS * e),
  },
  {
    id: "crit",
    group: "dmg",
    name: "Crítico",
    per: (a) => translate("+{v} de probabilidad de crítico", { v: hs(0.01 * a) }),
    apply: (a, e) => (a.critChance += 0.01 * e),
  },
  {
    id: "critDmg",
    group: "dmg",
    name: "Daño crítico",
    per: (a) => translate("+{v} de daño crítico", { v: hs(oS * a) }),
    apply: (a, e) => (a.critMult += oS * e),
  },
  {
    id: "boss",
    group: "dmg",
    name: "Daño a jefes y élites",
    per: (a) => translate("+{v} de daño a jefes y élites", { v: hs(0.1 * a) }),
    apply: (a, e) => (a.bossEliteMult += 0.1 * e),
  },
  {
    id: "dot",
    group: "dmg",
    name: "Daño en el tiempo",
    per: (a) => translate("+{v} de daño en el tiempo", { v: hs(0.3 * a) }),
    apply: (a, e) => (a.dotDmg += 0.3 * e),
  },
  {
    id: "haste",
    group: "pace",
    name: "Celeridad",
    per: (a) => translate("+{v} de Celeridad", { v: 2 * a }),
    apply: (a, e) => (a.haste += 0.02 * e),
  },
  {
    id: "cast",
    group: "pace",
    name: "Rapidez de casteo",
    per: (a) => translate("+{v} de rapidez de casteo", { v: 2 * a }),
    apply: (a, e) => (a.castHaste += 0.02 * e),
  },
  {
    id: "double",
    group: "pace",
    name: "Doble casteo",
    per: (a) => translate("+{v} de probabilidad de doble casteo", { v: hs(0.02 * a) }),
    apply: (a, e) => (a.doubleChance += 0.02 * e),
  },
  {
    id: "area",
    group: "reach",
    name: "Área",
    per: (a) => translate("+{v} de área", { v: hs(0.15 * a) }),
    apply: (a, e) => (a.areaMult *= 1 + 0.15 * e),
  },
  {
    id: "reach",
    group: "reach",
    name: "Alcance cuerpo a cuerpo",
    per: (a) => translate("+{v} de alcance cuerpo a cuerpo", { v: hs(0.1 * a) }),
    apply: (a, e) => (a.reachMult += 0.1 * e),
  },
  {
    id: "targets",
    group: "reach",
    name: "Objetivos",
    per: (a) => translate("+{v} objetivos", { v: a }),
    apply: (a, e) => (a.ext.towerTargets = e),
  },
  {
    id: "proj",
    group: "reach",
    name: "Proyectiles",
    per: (a) => translate("+{v} proyectiles", { v: a }),
    apply: (a, e) => (a.ext.towerProj = e),
  },
  {
    id: "repeat",
    group: "reach",
    name: "Pulsos",
    per: (a) => translate("+{v} pulsos", { v: a }),
    apply: (a, e) => (a.ext.towerRepeat = e),
  },
  {
    id: "pierce",
    group: "reach",
    name: "Penetración",
    per: (a) => translate("+{v} de penetración", { v: hs(0.1 * a) }),
    apply: (a, e) => (a.ext.towerPierce = 0.1 * e),
  },
  {
    id: "hp",
    group: "survive",
    name: "Vida máxima",
    per: (a) => translate("+{v} de vida máxima", { v: hs(0.1 * a) }),
    apply: (a, e) => (a.maxHp *= 1 + 0.1 * e),
  },
  {
    id: "guard",
    group: "survive",
    name: "Aguante",
    per: (a) => translate("-{v} de daño recibido", { v: hs(0.015 * a) }),
    apply: (a, e) => (a.damageReduction += 0.015 * e),
  },
  {
    id: "flee",
    group: "survive",
    name: "Esquiva",
    per: (a) => translate("+{v} de esquiva", { v: hs(0.01 * a) }),
    apply: (a, e) => (a.flee += 0.01 * e),
  },
  {
    id: "regen",
    group: "survive",
    name: "Regeneración",
    per: (a) => translate("+{v} HP/s", { v: (0.5 * a).toFixed(1).replace(".", ",") }),
    apply: (a, e) => (a.regen += 0.5 * e),
  },
  {
    id: "lifesteal",
    group: "survive",
    name: "Robo de vida",
    per: (a) => translate("+{v} de robo de vida", { v: hs(1e-4 * a) }),
    apply: (a, e) => (a.lifesteal += 1e-4 * e),
  },
  {
    id: "speed",
    group: "survive",
    name: "Velocidad",
    per: (a) => translate("+{v} de velocidad", { v: hs(0.04 * a) }),
    apply: (a, e) => (a.speedMult *= 1 + 0.04 * e),
  },
];
function iS(a, e) {
  return Cz(a.id, e);
}
function mA(a) {
  const e = ((a - 1) % ya) + 1;
  return 1 + Math.floor((a - 1) / ya) + (e === 5 ? 1 : e === 10 ? 3 : 0);
}
function endlessState(a) {
  const endless = a.endless ?? {};
  return {
    reached: endless.reached ?? 1,
    best: endless.best ?? 0,
    earned: endless.earned ?? 0,
    spent: endless.spent ?? 0,
    ups: { ...(endless.ups ?? {}) },
    skills: [...(endless.skills ?? [])],
  };
}
function saveEndlessState(a, e) {
  const character = getCharacter(a);
  if (!character) return null;
  const s = endlessState(character);
  e(s);
  character.endless = s;
  saveCharacter(character);
  return s;
}
function endlessUnlockedBlocks(a) {
  const mvpsDefeated = a.mvpsDefeated ?? [];
  let t = 0;
  for (const endlessBlock of ENDLESS_BLOCKS) {
    if (!Xm(mvpsDefeated, endlessBlock.mvp.id)) break;
    t++;
  }
  return t;
}
function endlessMaxFloor(a) {
  return hasPromotion(a) ? endlessUnlockedBlocks(a) * ya : 0;
}
function Lp(a) {
  return a.earned - a.spent;
}
function Wz(a, e) {
  for (const t of Rf) {
    const s = Math.max(0, Math.min(yv(t.id), Math.floor(e[t.id] ?? 0)));
    if (s > 0) {
      t.apply(a, s);
    }
  }
}
function gA(a) {
  const set = new Set();
  for (const o of a) {
    const i = Math.min(ENDLESS_BLOCKS.length - 1, Math.max(0, o));
    hA(i)
      .flat()
      .forEach((r) => set.add(r));
    pA(i).forEach((r) => set.add(r));
    set.add(ENDLESS_BLOCKS[i].mvp.id);
  }
  const set2 = new Set(),
    set3 = new Set(),
    n = (o, i) => {
      if (typeof o == "string") {
        if (!set2.has(o) && assets.manifest.sprites[o]) {
          set2.add(o);
          if (MONSTERS[o]) {
            n(MONSTERS[o], 0);
          }
        }
      } else if (o && typeof o == "object" && i < 6 && !set3.has(o)) {
        set3.add(o);
        for (const value of Object.values(o)) n(value, i + 1);
      }
    };
  for (const o of set) n(o, 0);
  return set2;
}
function rS(a) {
  if (a <= 1) return 0;
  const e = ((a - 2) % ya) + 1;
  return e === 5 || e === ya ? lA : 0;
}
class Xz {
  constructor(e, t, s, n, o = null) {
    __publicField(this, "wave");
    __publicField(this, "state", "intro");
    __publicField(this, "left", Vy);
    __publicField(this, "acc", 0);
    __publicField(this, "nextSummon", 0);
    __publicField(this, "bossesIn", 0);
    __publicField(this, "bossList", []);
    __publicField(this, "warned", false);
    __publicField(this, "counted", new WeakMap());
    __publicField(this, "points", 0);
    __publicField(this, "score", 0);
    __publicField(this, "waveScore", 0);
    __publicField(this, "quota", 0);
    __publicField(this, "failed", null);
    __publicField(this, "combo", 0);
    __publicField(this, "bestCombo", 0);
    __publicField(this, "comboLeft", 0);
    __publicField(this, "offer", null);
    __publicField(this, "picks", []);
    __publicField(this, "build", []);
    __publicField(this, "pending", []);
    __publicField(this, "scripted", null);
    __publicField(this, "scriptedAt", 0);
    __publicField(this, "autoPicks", false);
    __publicField(this, "hurtMult", 1);
    __publicField(this, "cdMult", 1);
    __publicField(this, "floorTick", 0);
    __publicField(this, "themePending", -1);
    __publicField(this, "comboEl");
    __publicField(this, "shownCombo", 0);
    __publicField(this, "shownTier", 0);
    __publicField(this, "breakUntil", 0);
    __publicField(this, "cleared", 0);
    __publicField(this, "lastClearTick", 0);
    __publicField(this, "hud");
    __publicField(this, "hudRows", 0);
    __publicField(this, "hudHtml", "");
    __publicField(this, "drawQueued", 0);
    __publicField(this, "drawNow", () => {
      this.drawQueued = 0;
      this.draw();
    });
    __publicField(this, "speedText", "");
    __publicField(this, "speedOn", false);
    __publicField(this, "onSpeed", null);
    __publicField(this, "theme", -1);
    __publicField(this, "sheets", new Set());
    var el;
    this.g = e;
    this.startWave = t;
    this.lastWave = s;
    this.hooks = n;
    this.preset = o;
    this.wave = ju(t);
    this.hud = document.createElement("div");
    this.hud.id = "endless-hud";
    document.body.appendChild(this.hud);
    this.hud.addEventListener("pointerdown", (ev) => {
      var h, m, f;
      if ((m = (h = ev.target).closest) != null && m.call(h, ".eh-speed")) {
        ev.preventDefault();
        ev.stopPropagation();
        if ((f = this.onSpeed) != null) {
          f.call(this);
        }
      }
    });
    if ((el = document.getElementById("timer-box")) != null) {
      el.classList.add("hidden");
    }
    this.comboEl = document.createElement("div");
    this.comboEl.id = "endless-combo";
    this.comboEl.innerHTML = `<span class="ec-label">${translate("Combo")}</span><b class="ec-num"></b><span class="ec-mult"></span><span class="ec-bar"><i></i></span>`;
    document.body.appendChild(this.comboEl);
    this.setTheme(this.wave.block, 1.6);
    const i = e.towerDeitySkills();
    let r = i.length > 0;
    const l = o;
    if (l) {
      if (!("rechoose" in l)) {
        this.build = e.applyTowerPreset(l.cards);
        if (l.deity && i.includes(l.deity)) {
          e.setTowerDeity(l.deity);
          this.deityUps();
          r = false;
        }
      }
      for (let u = ("rechoose" in l) ? 1 : t; u <= t; u++) this.pending.push(u);
    }
    if (r) {
      this.offerPick({ kind: "deity", skills: i });
    } else {
      this.offerNext();
    }
  }
  get floors() {
    return this.preset !== null;
  }
  offerNext() {
    const e = this.pending.shift();
    if (e === undefined) {
      this.offerCard();
    } else {
      this.offerCard(rS(e), e);
    }
  }
  skipFloor() {
    const wave = this.wave;
    this.wave = ju(wave.n + 1);
    if (this.wave.block !== wave.block) {
      this.g.towerDeityUp();
    }
    this.offerCard(rS(wave.n + 1), wave.n + 1);
  }
  deityUps() {
    for (let e = 0; e < this.wave.block; e++) this.g.towerDeityUp();
  }
  destroy() {
    var el;
    if (this.drawQueued) {
      cancelAnimationFrame(this.drawQueued);
    }
    this.drawQueued = 0;
    this.hud.remove();
    document.documentElement.style.removeProperty("--eh-h");
    if ((el = document.getElementById("timer-box")) != null) {
      el.classList.remove("hidden");
    }
    this.comboEl.remove();
  }
  offerPick(e) {
    var t, s;
    this.offer = e;
    this.state = "pick";
    this.floorTick = this.g.ticks;
    this.render();
    if ((s = (t = this.hooks).onPick) != null) {
      s.call(t, this);
    }
  }
  offerCard(e = 0, t = 0) {
    if (this.preset) {
      lJ((this.g.seed ^ Math.imul(t, 2654435761)) >>> 0);
    }
    const s = this.g.towerCards(e);
    if (s.length) {
      this.offerPick({ kind: "card", cards: s });
    } else {
      this.afterPick();
    }
  }
  choose(e) {
    var s, n, o, i;
    const offer = this.offer;
    return this.state !== "pick" || !offer || !Number.isInteger(e) || e < 0
      ? false
      : offer.kind === "deity"
        ? e >= offer.skills.length
          ? false
          : (this.picks.push(this.g.ticks, e),
            (this.offer = null),
            this.g.setTowerDeity(offer.skills[e]),
            this.preset && this.deityUps(),
            this.offerNext(),
            (n = (s = this.hooks).onPick) == null || n.call(s, this),
            true)
        : e >= offer.cards.length
          ? false
          : (this.picks.push(this.g.ticks, e),
            (this.offer = null),
            this.g.applyTowerCard(offer.cards[e]),
            this.preset && this.build.push(offer.cards[e]),
            this.afterPick(),
            (i = (o = this.hooks).onPick) == null || i.call(o, this),
            true);
  }
  afterPick() {
    if (this.pending.length) return this.offerNext();
    if (this.themePending >= 0) {
      this.setTheme(this.themePending, 2.6);
      this.themePending = -1;
    }
    this.state = this.cleared || this.wave.n > this.startWave ? "rest" : "intro";
    this.left = this.state === "intro" ? Vy : Z2;
    this.floorTick = this.g.ticks;
    this.render();
  }
  beforeTick() {
    if (this.state !== "pick") return;
    const scripted = this.scripted;
    if (scripted && this.scriptedAt + 1 < scripted.length)
      for (
        ;
        this.scriptedAt + 1 < scripted.length &&
        scripted[this.scriptedAt] <= this.g.ticks &&
        this.state === "pick";
      ) {
        this.choose(scripted[this.scriptedAt + 1]);
        this.scriptedAt += 2;
      }
    else if (this.autoPicks) for (; this.state === "pick"; ) this.choose(0);
  }
  resumeTick() {
    return this.state === "pick" ? this.g.ticks : this.floorTick;
  }
  swapSheets(e, t) {
    var n;
    if (Qp) return;
    const s = gA(t ? [e, e + 1] : [e]);
    for (const enemy of this.g.enemies) {
      if (!enemy.dead) {
        s.add(enemy.def.id);
      }
    }
    for (const sheet of this.sheets) {
      if (!s.has(sheet)) {
        if ((n = assets.sheets.get(sheet)) != null) {
          n.unload();
        }
        this.sheets.delete(sheet);
      }
    }
    for (const o of s) this.sheets.add(o);
    assets.loadSheets(s);
  }
  setTheme(e, t) {
    var o;
    if (e === this.theme) return;
    this.theme = e;
    const s = ENDLESS_BLOCKS[e],
      n = (o = this.g.map.themes.find((theme) => theme.id === s.id)) == null ? undefined : o.cells;
    if (n) {
      this.g.world3d.setGroundTheme(n, this.g.player.x, this.g.player.y, t, Jz[s.id] ?? 11075528);
    }
    this.g.world3d.setArenaTheme(s.id);
    this.swapSheets(e, false);
    this.g.world3d.setGroundLight(Yz[s.id] ?? 16777215);
    this.g.setStageMood(s.id);
    audio.music("endless");
    if (t > 0.1) {
      audio.play("ef_portal", 0.6);
    }
  }
  update(e) {
    if (this.state === "done") return;
    if (
      (this.combo > 0 && ((this.comboLeft -= e), this.comboLeft <= 0 && (this.combo = 0)),
      this.state === "pick")
    ) {
      this.render();
      return;
    }
    if (this.state === "intro" || this.state === "rest") {
      this.left -= e;
      if (this.left <= 0) {
        this.startWave_();
      }
      this.render();
      return;
    }
    const wave = this.wave;
    if (this.bossesIn < wave.bosses.length && this.left <= wave.seconds - 1.5) {
      const o = wave.bosses[this.bossesIn],
        i = (this.bossesIn / wave.bosses.length) * Math.PI * 2 + nextRandom() * 0.5,
        mvp = o.mvp ? Vc().mvp : Vc().mini,
        l = this.g.endlessBoss(o.id, i, o.mvp, wave.mobHp * mvp.hp, wave.mobDmg * mvp.damage);
      if (l) {
        this.counted.set(l, o.mvp ? "mvp" : "mini");
        this.bossList.push(l);
        this.bossesIn++;
      }
    }
    if (((this.left -= e), wave.mvp && wave.seconds - this.left >= this.nextSummon)) {
      this.nextSummon += jz;
      const boss = this.bossList.find((boss2) => !boss2.dead && boss2.def.boss === "mvp");
      if (boss) {
        boss.setState("attack");
        this.summon(
          ez(boss.def.id) ?? wave.pool[Math.floor(nextRandom() * wave.pool.length)],
          boss.x,
          boss.y,
          Pz,
          170,
        );
        audio.play("mc_loud", 0.4);
      }
    }
    this.acc += e * wave.perSecond;
    let s = -1;
    for (
      ;
      this.acc >= 1 && (s < 0 && (s = this.g.enemies.reduce((r, l) => r + (l.dead ? 0 : 1), 0)), !(s >= eS));
    ) {
      this.acc -= 1;
      const o = wave.pool[Math.floor(nextRandom() * wave.pool.length)],
        i = this.g.endlessMob(o, wave.hp, wave.damage);
      if (!i) break;
      s++;
      this.counted.set(i, "mob");
    }
    if (this.acc > 3) {
      this.acc = 3;
    }
    const n = this.bossesIn < wave.bosses.length || this.bossList.some((boss) => !boss.dead);
    if (!this.warned && this.left <= Ap && (n || this.waveScore < this.quota)) {
      this.warned = true;
      this.g.events.onAnnounce(
        n
          ? translate("¡{s} s para matar a los jefes!", { s: Ap })
          : translate("¡{s} s para llegar a los puntos del piso!", { s: Ap }),
      );
    }
    if (wave.mvp && !n) {
      this.clearWave();
    } else {
      if (this.left <= 0) {
        if (n) {
          this.failFloor("boss");
        } else {
          if (this.waveScore < this.quota) {
            this.failFloor("quota");
          } else {
            this.clearWave();
          }
        }
      }
    }
    this.render();
  }
  failFloor(e) {
    this.failed = e;
    this.state = "done";
    this.g.endlessClear();
    audio.play("mc_loud", 0.5);
    this.g.events.onAnnounce(
      e === "boss"
        ? translate("¡Los jefes siguen vivos! Fin de la partida")
        : translate("¡No has llegado a los puntos del piso! Fin de la partida"),
    );
    this.render();
    this.hooks.onComplete();
  }
  startWave_() {
    const wave = this.wave;
    this.state = "fight";
    this.bossesIn = 0;
    this.bossList = [];
    this.warned = false;
    this.acc = 0;
    this.left = wave.seconds;
    this.nextSummon = Lz;
    this.waveScore = 0;
    this.quota = wave.mvp ? 0 : Bz(wave.n);
    if (wave.n % ya === ya - 1) {
      this.swapSheets(wave.block, true);
    }
    this.hooks.onStart(wave.n);
    const boss = wave.bosses.find((boss2) => boss2.mvp);
    if (boss) {
      audio.music("boss");
    }
    audio.play("mc_loud", 0.5);
    this.g.events.onAnnounce(
      boss
        ? translate("¡Piso {n}! ¡MVP {name} ha aparecido!", {
            n: wave.n,
            name: translate(MONSTERS[boss.id].name),
          })
        : wave.bosses.length
          ? translate("¡Piso {n}! ¡Jefes en camino!", { n: wave.n })
          : translate("¡Piso {n}!", { n: wave.n }),
    );
  }
  summon(e, t, s, n, o = 110) {
    const wave = this.wave,
      r = MONSTERS[e];
    if (!r || this.state !== "fight") return;
    let l = this.g.enemies.reduce((c, u) => c + (u.dead ? 0 : 1), 0);
    for (let c = 0; c < n && l < eS; c++) {
      const u = (c / n) * Math.PI * 2 + nextRandom() * 0.4,
        h = this.g.endlessMob(e, wave.mobHp / Math.max(1, r.hp), wave.mobDmg / Math.max(1, r.damage), false, {
          x: t + detCos(u) * o,
          y: s + detSin(u) * o,
        });
      if (h) {
        l++;
        this.counted.set(h, "mob");
      }
    }
  }
  onKill(e) {
    const t = this.counted.get(e);
    if (!t || this.state !== "fight") return;
    this.counted.delete(e);
    this.combo++;
    this.comboLeft = tS;
    if (this.combo > this.bestCombo) {
      this.bestCombo = this.combo;
    }
    const s = Math.round(Dz(t, this.wave.n) * aS(this.combo));
    this.score += s;
    this.waveScore += s;
  }
  clearWave() {
    var s;
    const wave = this.wave,
      t = mA(wave.n);
    if (
      ((this.points += t),
      this.cleared++,
      (this.lastClearTick = this.g.ticks),
      this.hooks.onCleared(wave.n, t),
      this.g.fadeMobs(),
      this.g.healPlayer(this.g.stats.maxHp * Uz),
      audio.play("ef_blessing", 0.5),
      wave.n >= this.lastWave)
    ) {
      this.state = "done";
      this.g.events.onAnnounce(translate("¡Has superado todos los pisos abiertos! +{p} puntos", { p: t }));
      this.render();
      this.hooks.onComplete();
      return;
    }
    if (
      ((this.wave = ju(wave.n + 1)),
      this.g.events.onAnnounce(translate("¡Piso {n} superado!", { n: wave.n })),
      this.wave.block !== wave.block)
    ) {
      this.themePending = this.wave.block;
      const n = this.g.towerDeityUp();
      if (n) {
        this.g.events.onAnnounce(
          translate("¡{skill} Deity sube a rango {r}!", {
            skill: ((s = SKILLS[n]) == null ? undefined : s.name) ?? n,
            r: this.g.towerDeityRank(),
          }),
        );
      }
    }
    audio.music("endless");
    this.offerCard(wave.local === 5 || wave.local === ya ? lA : 0, wave.n + 1);
  }
  renderCombo(e) {
    const comboEl = this.comboEl,
      time = this.g.time,
      n = (o) => {
        comboEl.classList.remove(o);
        comboEl.offsetWidth;
        comboEl.classList.add(o);
      };
    if (this.combo >= 2) {
      const o = Math.min(5, Math.floor((e - 1) / 0.4) + 1);
      if (this.combo !== this.shownCombo) {
        if (
          ((comboEl.querySelector(".ec-num").textContent = String(this.combo)),
          (comboEl.querySelector(".ec-mult").textContent = `×${e.toFixed(1)}`),
          n("pop"),
          this.combo > this.shownCombo && this.combo % cA === 0 && e <= dA)
        ) {
          n("burst");
          const span = document.createElement("span");
          span.className = "ec-fly";
          span.textContent = `×${e.toFixed(1)}!`;
          comboEl.appendChild(span);
          setTimeout(() => span.remove(), 1100);
        }
        this.shownCombo = this.combo;
      }
      if (o !== this.shownTier) {
        comboEl.classList.remove(`t${this.shownTier}`);
        comboEl.classList.add(`t${o}`);
        this.shownTier = o;
      }
      comboEl.classList.remove("broken");
      comboEl.classList.add("on");
      comboEl.querySelector(".ec-bar i").style.width =
        `${Math.round(Math.max(0, Math.min(1, this.comboLeft / tS)) * 100)}%`;
    } else if (this.shownCombo >= 2) {
      if (this.shownCombo >= 10) {
        comboEl.querySelector(".ec-num").textContent = translate("¡Roto!");
        n("broken");
        this.breakUntil = time + 0.9;
      } else {
        comboEl.classList.remove("on");
      }
      this.shownCombo = 0;
    } else {
      if (this.breakUntil && time > this.breakUntil) {
        this.breakUntil = 0;
        comboEl.classList.remove("on", "broken");
      }
    }
  }
  render() {
    if (!(Qp || this.drawQueued)) {
      this.drawQueued = requestAnimationFrame(this.drawNow);
    }
  }
  refresh() {
    this.render();
  }
  draw() {
    var M;
    const wave = this.wave,
      t = Math.ceil(Math.max(0, this.left)),
      s = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`,
      href = new URL(`assets/stages/${wave.stage.id}.jpg`, document.baseURI).href,
      o = this.state === "fight",
      seconds = o ? wave.seconds : this.state === "rest" ? Z2 : Vy,
      r =
        o || this.state === "rest" || this.state === "intro"
          ? Math.max(0, Math.min(1, this.left / seconds))
          : 0,
      len = wave.bosses.length,
      len2 = o || this.state === "done" ? this.bossList.filter((boss) => boss.dead).length : 0,
      u = o && (this.bossesIn < len || this.bossList.some((boss) => !boss.dead)),
      h = this.waveScore >= this.quota,
      m = o && this.left <= Ap && (u || !h),
      f =
        this.state === "pick"
          ? ((M = this.offer) == null ? undefined : M.kind) === "deity"
            ? translate("Elige tu Deity")
            : translate("Elige una carta")
          : this.state === "done"
            ? this.failed
              ? translate("Fin de la partida")
              : translate("¡Torre superada!")
            : o
              ? s
              : translate("Empieza en {s}", { s: t }),
      g = m ? " danger" : o ? "" : " wait",
      y = o || !!this.failed,
      p =
        y && this.quota > 0
          ? `<div class="eh-bar eh-quota${h ? " ok" : m ? " danger" : ""}"><i style="width:${Math.round(Math.min(1, this.waveScore / this.quota) * 1e3) / 10}%"></i><span>${h ? "✓ " : ""}${translate("Puntos {a} / {b}", { a: this.waveScore.toLocaleString(), b: this.quota.toLocaleString() })}</span></div>`
          : "",
      b =
        y && len
          ? `<div class="eh-bar eh-boss${len2 >= len ? " ok" : m ? " danger" : ""}"><i style="width:${Math.round((len2 / len) * 1e3) / 10}%"></i><span>${len2 >= len ? "✓ " : "☠ "}${translate("Jefes {a} / {b}", { a: len2, b: len })}</span></div>`
          : "",
      v = aS(this.combo);
    this.renderCombo(v);
    const x = `<div class="eh-panel">
        <div class="eh-wave" style="--art:url('${href}')"><small>${translate("Piso")}</small><b>${wave.n}</b><i>${wave.stage.name} · ${wave.local}/${ya}</i></div>
        <div class="eh-main">
          <div class="eh-top"><span class="eh-score">${this.preset ? translate("Por pisos") : this.score.toLocaleString()}</span>${this.speedText ? `<button class="eh-speed${this.speedOn ? " on" : ""}" title="${translate("Velocidad (V): solo en los pisos que ya tienes superados")}">${this.speedText}</button>` : ""}</div>
          <div class="eh-bar${g}"><i style="width:${Math.round(r * 1e3) / 10}%"></i><span>${f}</span></div>
          ${p}${b}
        </div>
      </div>`;
    if (x === this.hudHtml) return;
    this.hudHtml = x;
    this.hud.innerHTML = x;
    const k = 1 + (p ? 1 : 0) + (b ? 1 : 0);
    if (k !== this.hudRows) {
      this.hudRows = k;
      document.documentElement.style.setProperty("--eh-h", `${this.hud.offsetHeight}px`);
    }
  }
}
const Yz = { sewer: 13162751, sunken: 13156568, byalan: 9091327, payon_cave: 14203024 };
const Jz = {
  prontera: 12124058,
  sewer: 8050943,
  sunken: 10139903,
  byalan: 7008511,
  payon: 16765562,
  payon_cave: 16751194,
};

export {
  ENDLESS_BLOCKS,
  Lp,
  Rf,
  Vc,
  Vz,
  Wz,
  Xz,
  endlessMaxFloor,
  endlessState,
  endlessUnlockedBlocks,
  gA,
  hasPromotion,
  iS,
  ju,
  mA,
  saveEndlessState,
};
