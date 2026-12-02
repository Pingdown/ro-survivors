import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { GT } from "../efeitos/brilhos.js";
import { UT, ph, qf } from "../efeitos/golpes.js";
import { Ec, JF, S1, Uy, aA, tz } from "./ataques-de-chefes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { translate } from "../i18n/traducao.js";
import { detCos, detSin, nextRandom } from "../motor/sprite-de-personagem.js";
import { vecLength } from "../entidades/atores.js";
import { fxSprite } from "../habilidades/tipo-zeny.js";
import { anchorTo, f8_2 as f8 } from "../dados/atributos.js";

class $p {
  constructor(e, t = [], s = 1, n = false, o = false, i = 1) {
    __publicField(this, "skills");
    __publicField(this, "ready");
    __publicField(this, "phases", null);
    __publicField(this, "phase", 0);
    __publicField(this, "gcd", 2.5);
    __publicField(this, "haste", 1);
    __publicField(this, "enraged", false);
    __publicField(this, "decorated", false);
    this.e = e;
    this.gcdMult = s;
    this.cadence = i;
    this.skills = [...(Ec[e.def.id] ?? []), ...t].filter(
      (r) => !(n && ph.has(r.run)) && !(o && UT.has(r.run)),
    );
    this.ready = this.skills.map(() => nextRandom() * 3);
  }
  update(e, t) {
    var u;
    const s = this.e;
    if (s.dead || !this.skills.length) return;
    const n = e.bossTarget(s);
    if (!this.decorated) {
      this.decorated = true;
      if ((u = Uy[s.def.id]) != null) {
        u.call(Uy, e, s);
      }
    }
    this.phases ?? (this.phases = aA(e, s.def.id));
    const o = this.phases[this.phase];
    if (o && s.hp <= s.maxHp * o.at && s.hiddenUntil <= e.time && n) {
      this.cast(e, -1 - this.phase, n);
      if (o.haste) {
        this.haste = o.haste;
      }
      this.phase++;
      this.gcd = 3;
      return;
    }
    this.gcd -= t;
    for (let h = 0; h < this.ready.length; h++) this.ready[h] -= t;
    if (this.gcd > 0 || s.busyUntil > e.time || s.castLockUntil > e.time || s.stopped(e.time) || !n) return;
    const i = n.pos(),
      r = vecLength(i.x - s.x, i.y - s.y),
      l = this.skills
        .map((skill, m) => m)
        .filter(
          (h) =>
            (h < s.skillCap || (s.skillCap > 0 && tz.has(this.skills[h]))) &&
            this.ready[h] <= 0 &&
            r <= this.skills[h].range &&
            !(e.noSummons && ph.has(this.skills[h].run)) &&
            (!this.skills[h].can || this.skills[h].can(e, s)),
        );
    if (!l.length) return;
    const c = l[Math.floor(nextRandom() * l.length)];
    this.cast(e, c, n);
    this.ready[c] = this.skills[c].cd / this.cadence;
    this.gcd = ((s.def.boss === "mvp" ? 2.2 : 3) * this.gcdMult * this.haste) / this.cadence;
  }
  enrage(e) {
    if (!(this.enraged || !this.e.def.group || !JF.has(this.e.def.group))) {
      this.enraged = true;
      this.haste = Math.min(this.haste, 0.55);
      qf(e, this.e, "¡Furia!");
    }
  }
  cast(e, t, s) {
    var o;
    const n = Math.floor(nextRandom() * 2147483648);
    nA(e, this.e, t, n, s.pos, t >= 0 ? this.skills[t] : undefined);
    if ((o = e.coop) != null) {
      o.bossCast(this.e, t, n, s.mid);
    }
  }
}
function nA(a, e, t, s, n, o) {
  var l;
  const i = Ec[e.def.id],
    r =
      o ??
      (t >= 0
        ? ((i == null ? undefined : i[t]) ??
          (a.t3Boss
            ? (l = S1[e.def.id]) == null
              ? undefined
              : l[t - ((i == null ? undefined : i.length) ?? 0)]
            : undefined))
        : aA(a, e.def.id)[-1 - t]);
  if (r) {
    qf(a, e, r.name);
    e.busyUntil = a.time + r.run(a, e, { aim: n, rnd: GT(s) });
  }
}
const Ep = { hp: 1.75, dmg: 1.5, cadence: 1.2 };
const Mo = { chance: 0.1, r: 160, heal: 0.3, buff: 0.22, secs: 5 };
const Au = { every: 10, buff: 0.25, armor: 0.25, secs: 5 };
const Ky = { from: 2e4, to: 11e5 };
const hz = { min: 900, far: 1100, max: 1500, step: 400, tries: 16 };
const pz = 4 / 3;
const oA = "t3_totem";
const mz = "t3_caster";
const fz = 700;
const gz = 0.9;
const yz = [];
const iA = 60;
const bz = 7;
const vz = 6;
const wz = 70;
const kz = 0.8;
let Cp = 0;
const xz = 0.25;
function Tp(a) {
  const e = a.revUntil > 0,
    t = a.totUntil > 0;
  if (!e && !t) {
    if (a.t3Dmg) {
      a.damage = a.t3Dmg;
    }
    a.t3Dmg = 0;
    return;
  }
  if (!a.t3Dmg) {
    a.t3Dmg = a.damage;
  }
  a.damage = Math.round(a.t3Dmg * (e ? 1 + Mo.buff : 1) * (t ? 1 + Au.buff : 1));
}
class Sz {
  constructor(e) {
    __publicField(this, "buffed", []);
    __publicField(this, "tick", 0);
    __publicField(this, "totems", []);
    __publicField(this, "casters", []);
    __publicField(this, "minute", 0);
    __publicField(this, "mvp", false);
    this.g = e;
  }
  update(e, t) {
    var o;
    const s = this.g;
    if (((this.tick += e), this.tick < xz)) return;
    this.tick = 0;
    const time = s.time;
    for (let i = this.buffed.length - 1; i >= 0; i--) {
      const r = this.buffed[i],
        dead = r.dead || r.removed;
      if (!dead && r.revUntil > 0 && r.revUntil <= time) {
        r.revUntil = 0;
        r.speedMult /= 1 + Mo.buff;
        Tp(r);
      }
      if (!dead && r.totUntil > 0 && r.totUntil <= time) {
        r.totUntil = 0;
        Tp(r);
      }
      if (dead || (r.revUntil === 0 && r.totUntil === 0)) {
        this.buffed[i] = this.buffed[this.buffed.length - 1];
        this.buffed.pop();
      }
    }
    if (!(!t || this.mvp)) {
      if (!s.isThrone()) {
        for (const boss of s.bosses)
          if (boss.def.boss === "mvp") {
            this.mvp = true;
            for (const totem of this.totems) {
              if (!totem.e.dead) {
                s.forceKill(totem.e);
              }
            }
            for (const caster of this.casters) {
              if (!caster.dead) {
                s.forceKill(caster);
              }
            }
            this.totems.length = this.casters.length = 0;
            return;
          }
      }
      this.turns();
      for (let i = this.totems.length - 1; i >= 0; i--) {
        const r = this.totems[i];
        if (r.e.dead || r.e.removed) {
          this.totems.splice(i, 1);
          continue;
        }
        if (!(time < r.next)) {
          r.next = time + Au.every;
          this.pulse(r.e);
          if ((o = s.coop) != null) {
            o.t3Pulse(r.e);
          }
        }
      }
      for (let i = this.casters.length - 1; i >= 0; i--) {
        if (this.casters[i].dead || this.casters[i].removed) {
          this.casters.splice(i, 1);
        }
      }
    }
  }
  turns() {
    const e = this.g,
      t = e.runLength(),
      s = Math.floor(e.runSecs() / 60);
    for (; this.minute < s; ) {
      const n = ++this.minute;
      if (!(n * 60 >= t)) {
        if (n % 2 === 1 && e.t3Totem) {
          const o = this.spawn(oA, n);
          if (o) {
            this.totems.push({ e: o, next: e.time + Au.every });
          }
        } else if (n % 2 === 0 && e.t3Caster) {
          const o = this.spawn(mz, n);
          if (o) {
            e.addBrain(o, pz);
            this.casters.push(o);
          }
        }
      }
    }
  }
  pulse(e) {
    const game = this.g,
      time = game.time;
    for (const enemy of game.enemies) {
      if (enemy.dead || enemy.def.t3) continue;
      const o = enemy.totUntil <= 0;
      if (o && enemy.revUntil <= 0) {
        this.buffed.push(enemy);
      }
      enemy.totUntil = time + Au.secs;
      if (o) {
        Tp(enemy);
      }
    }
    if (game.fxRoom(true)) {
      game.addFx(fxSprite("fx_blessing", e.x, e.y, { scale: 1.6 }));
    }
    this.wave(e);
  }
  netPulse(e) {
    this.pulse(e);
  }
  netRevenge(e, t, s) {
    Cp = 0;
    for (const n of e) {
      if (!n.dead && !n.def.t3) {
        this.avenge(n, false);
      }
    }
    this.rageRing(t, s);
  }
  avenge(e, t) {
    if (t && !e.def.boss) {
      e.hp = Math.min(e.maxHp, e.hp + e.maxHp * Mo.heal);
    }
    const s = e.revUntil <= 0;
    if (s) {
      e.speedMult *= 1 + Mo.buff;
      if (e.totUntil <= 0) {
        this.buffed.push(e);
      }
    }
    e.revUntil = this.g.time + Mo.secs;
    if (s) {
      Tp(e);
      if (Cp < vz && this.g.fxRoom(true)) {
        Cp++;
        this.g.addFx(anchorTo(f8(bz, e.x, e.y, wz), e));
      }
    }
  }
  rageRing(e, t) {
    const game = this.g;
    if (!game.fxRoom(true)) return;
    const n = game.zoneDecal("circle");
    n.setTint(0.65, 0.3, 0.95);
    n.x = e;
    n.y = t;
    n.w = n.h = 2 * Mo.r;
    const time = game.time;
    game.addFx({
      view: new Container(),
      update: () => {
        const i = (game.time - time) / kz;
        return i >= 1 ? (n.dispose(), true) : ((n.alpha = 0.4 * (1 - i * i)), false);
      },
    });
  }
  wave(e) {
    const game = this.g,
      s = game.zoneDecal("circle");
    s.setTint(0.45, 0.95, 0.55);
    s.x = e.x;
    s.y = e.y;
    const time = game.time;
    game.addFx({
      view: new Container(),
      update: () => {
        const o = (game.time - time) / gz;
        return o >= 1
          ? (s.dispose(), true)
          : ((s.w = s.h = 2 * (60 + (fz - 60) * o)), (s.alpha = 0.85 * (1 - o)), false);
      },
    });
  }
  spawn(e, t) {
    var h;
    const s = this.g,
      n = s.farDoor();
    let o = 0,
      i = 0;
    if (n) ({ x: o, y: i } = n);
    else {
      const m = hz;
      let f = false;
      for (let far = m.far, max = m.max; !f; max = far, far = Math.max(m.min, far - m.step)) {
        for (let p = 0; p < m.tries; p++) {
          const b = nextRandom() * Math.PI * 2,
            v = far + nextRandom() * (max - far);
          if (((o = s.player.x + detCos(b) * v), (i = s.player.y + detSin(b) * v), s.spawnable(o, i))) {
            f = true;
            break;
          }
        }
        if (far === m.min) break;
      }
      if (!f && s.walk) {
        [o, i] = s.walk.nearestReachable(o, i, 64) ??
          s.walk.nearestReachable(s.player.x, s.player.y) ?? [s.player.x, s.player.y];
      }
    }
    const r = s.spawnElite(e, o, i);
    if (!r) return null;
    const l = (h = s.coop) == null ? undefined : h.partyScale(),
      c = Math.max(2, Math.ceil(s.runLength() / 60) - 1),
      u = Math.min(1, Math.max(0, (t - 1) / (c - 1)));
    r.maxHp = r.hp = Math.round((Ky.from + (Ky.to - Ky.from) * u) * (l ? l.hp : 1));
    s.events.onAnnounce(
      translate("¡Ha aparecido un {name} en el mapa! Búscalo y mátalo", { name: translate(r.def.name) }),
    );
    return r;
  }
  onDeath(e) {
    if (e.def.boss || e.def.t3 || nextRandom() >= Mo.chance) return;
    const t = this.g,
      s = Mo.r * Mo.r,
      n = t.coop ? yz : null;
    if (n) {
      n.length = 0;
    }
    Cp = 0;
    for (const enemy of t.enemies) {
      if (enemy.dead || enemy === e || enemy.def.t3) continue;
      const i = enemy.x - e.x,
        r = enemy.y - e.y;
      if (!(i * i + r * r > s)) {
        this.avenge(enemy, true);
        if (n && enemy.nid && n.length < iA) {
          n.push(enemy.nid);
        }
      }
    }
    if (n != null && n.length) {
      t.coop.t3Revenge(n, e.x, e.y);
    }
    this.rageRing(e.x, e.y);
  }
}
const rA = 999;
const Mz = {
  guard: 40,
  flee: 50,
  double: 50,
  speed: 12,
  regen: 12,
  targets: 3,
  proj: 5,
  repeat: 3,
  pierce: 5,
  lifesteal: 10,
};
function yv(a) {
  return Mz[a] ?? rA;
}
const $z = { speed: 3, regen: 3, lifesteal: 3, targets: 15, proj: 10, repeat: 15, pierce: 10 };
const Ez = 1.08;
function Cz(a, e) {
  return Math.ceil(($z[a] ?? 1) * (e + 1) * Ez ** e);
}
const Al = 500;
const ya = 10;
const Z2 = 5;
const Tz = 60;
const Az = 120;
const Lz = 8;
const jz = 15;
const Pz = 30;
const lA = 3;
const Ap = 10;
const eS = 1500;

export { $p, Al, Ap, Au, Az, Cz, Ep, Lz, Pz, Sz, Tz, Z2, eS, iA, jz, lA, nA, oA, rA, ya, yv };
