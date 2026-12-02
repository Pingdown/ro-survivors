import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { vR } from "../interface/painel-de-dano.js";
import { LC, V6, wd, zw } from "../interface/escolha-de-cartas.js";
import { jC } from "../interface/hud.js";
import { iA } from "../monstros/chefes.js";
import { DG, Ev, GG, KA, VA } from "../praca/conexao.js";
import {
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
} from "../praca/chat-do-grupo.js";
import { bY } from "../i18n/nomes-de-itens.zh.js";
import { translate } from "../i18n/traducao.js";
import { jobInfo, jobName } from "../dados/classes.js";
import { uJ } from "../entidades/atores.js";
import { _Q } from "../habilidades/vending-e-classes-extras.js";

class FU {
  constructor(e, t, s, n = []) {
    __publicField(this, "me", 0);
    __publicField(this, "host", 0);
    __publicField(this, "alone", false);
    __publicField(this, "waited", 0);
    __publicField(this, "known", new Map());
    __publicField(this, "prevPos", new Map());
    __publicField(this, "knownPk", new Set());
    __publicField(this, "dropPk", new Set());
    __publicField(this, "nextNid", 1);
    __publicField(this, "mobsIn", 0);
    __publicField(this, "resyncAt", 0);
    __publicField(this, "over", false);
    __publicField(this, "hostGone", 0);
    __publicField(this, "hostWarned", false);
    __publicField(this, "myPicks", new Map());
    __publicField(this, "status", "connecting");
    __publicField(this, "link");
    __publicField(this, "mates", new Map());
    __publicField(this, "bubbles", new Map());
    __publicField(this, "labels", document.getElementById("run-labels"));
    __publicField(this, "frame", document.createElement("div"));
    __publicField(this, "waitEl", document.getElementById("party-wait"));
    __publicField(this, "sendIn", 0);
    __publicField(this, "sentBusy", false);
    __publicField(this, "revive", 0);
    __publicField(this, "selfLabel", null);
    __publicField(this, "allDown", 0);
    __publicField(this, "rolls", new Map());
    __publicField(this, "rollItems", new Map());
    __publicField(this, "nextRoll", 1);
    __publicField(this, "rollUi", new V6());
    __publicField(this, "choosing", new Set());
    __publicField(this, "viewing", new Set());
    __publicField(this, "dmgOf", new Map());
    __publicField(this, "skillsOf", new Map());
    __publicField(this, "skillsIn", 0);
    __publicField(this, "acts", []);
    __publicField(this, "takes", []);
    __publicField(this, "chat");
    __publicField(this, "started", false);
    __publicField(this, "startIn", -1);
    __publicField(this, "holding", 0);
    __publicField(this, "leaderLeft", false);
    this.game = e;
    this.myName = t;
    this.expected = n;
    const o = t;
    this.link = new GG(DG(), () => ({ name: o, look: s }), {
      status: (i) => {
        const status = this.status;
        this.status = i;
        if (i === "offline" && status === "online") {
          e.events.onLoot(translate("Se ha perdido la conexión con el grupo. Reconectando…"));
        }
      },
      welcome: (i, r, l) => {
        const host = this.me ? this.host : 0,
          isHost = this.isHost;
        this.me = i;
        this.host = r;
        this.clear();
        for (const h of l) this.add(h);
        this.known.clear();
        this.knownPk.clear();
        if (host && r !== host && !this.over && e.state !== "over") {
          if (this.isHost && !isHost) {
            this.takeOver();
          } else {
            if (isHost && !this.isHost) {
              this.stepDown();
            }
          }
        }
        if (this.alone) {
          this.alone = false;
          if (!this.isHost && !this.over && e.state !== "over") {
            this.stepDown();
            e.events.onLoot(translate("Conectado con el grupo."));
          }
        }
      },
      join: (i) => {
        if (i.mid === this.host) {
          this.hostGone = 0;
        }
        const r = this.mates.get(i.mid);
        if (r != null) {
          r.avatar.destroy();
        }
        if (r != null) {
          r.row.remove();
        }
        this.add(i);
        this.known.clear();
        this.knownPk.clear();
        e.events.onLoot(translate("{name} se une a la partida.", { name: i.name }));
        if (this.isHost && (this.started || this.startIn >= 0)) {
          this.link.send({ k: "go", secs: this.started ? 0 : this.startIn });
        }
      },
      leave: (i) => {
        const r = this.mates.get(i);
        if (r) {
          e.events.onLoot(translate("{name} ha dejado la partida.", { name: r.avatar.name }));
          r.avatar.destroy();
          r.row.remove();
          this.mates.delete(i);
          if (i === this.host && !this.over && e.state !== "over" && this.hostGone <= 0) {
            this.hostGone = S$;
            this.hostWarned = false;
          }
        }
      },
      host: (i) => this.hostChanged(i),
      data: (i, r) => this.onData(i, r),
      chat: (i) => {
        this.chat.add(i.name, i.text, i.name === t);
        this.bubble(i.name, i.text);
      },
      chatErr: (i, r, l) => this.chat.system(VA(i, r, l)),
    });
    this.chat = new SU(
      (i) => this.link.say(i),
      () => e.releaseKeys(),
    );
    e.coop = this;
  }
  get isHost() {
    return this.me !== 0 && this.me === this.host;
  }
  get replica() {
    return !this.alone && !this.isHost;
  }
  allies() {
    return [...this.mates.values()]
      .filter((e) => e.avatar.player && !e.down && e.hp > 0)
      .map((e) => e.avatar);
  }
  hasMates() {
    return [...this.mates.values()].some((e) => e.avatar.player);
  }
  players() {
    return 1 + [...this.mates.values()].filter((e) => e.avatar.player).length;
  }
  partyScale() {
    return x$[Math.min(this.players(), x$.length - 1)];
  }
  gain() {
    return k$[Math.min(this.players(), k$.length - 1)];
  }
  expMult(e) {
    const t = [e, ...[...this.mates.values()].filter((s) => s.avatar.player).map((s) => s.em)];
    return (1 + t.reduce((s, n) => s + (n - 1), 0) / t.length) * this.gain();
  }
  take(e) {
    if (e.nid) {
      this.takes.push(e.nid);
    }
  }
  shareParty(e) {
    if (!this.mates.size) return;
    const player = this.game.player;
    this.link.send({ k: "help", x: Math.round(player.x), y: Math.round(player.y), h: e });
  }
  skillCast(e) {
    if (!this.mates.size || this.acts.length >= 24) return;
    const weaponBasic =
      _Q(e.id) && this.game.weaponBasic
        ? this.game.weaponBasic
        : this.game.coldClone(e.id)
          ? "coldbolt"
          : e.id;
    this.acts.push(["firedBow" in e && e.firedBow ? weaponBasic + Tv : weaponBasic, e.level, bU(e.shot)]);
  }
  mapMates(e) {
    let t = 0;
    for (const s of this.mates.values()) {
      if (s.avatar.player) {
        e[t * 3] = s.avatar.x;
        e[t * 3 + 1] = s.avatar.y;
        e[t * 3 + 2] = s.down || s.hp <= 0 ? 1 : 0;
        t++;
      }
    }
    return t;
  }
  midOf(e) {
    if (e === this.game.player) return this.me;
    for (const [t, s] of this.mates) if (s.avatar === e) return t;
    return this.me;
  }
  lootRoll(e, t, s, n = "") {
    const o = [this.me, ...[...this.mates].filter(([, r]) => r.avatar.player).map(([r]) => r)];
    if (!this.isHost || o.length < 2) return this.game.netGot(e, 0, t, s, undefined, n);
    const i = this.nextRoll++;
    this.rolls.set(i, {
      kind: e,
      ref: t,
      quality: s,
      who: o,
      picks: new Map(),
      until: performance.now() + wd * 1e3,
    });
    this.link.send({ k: "roll", id: i, kind: e, ref: t, quality: s, secs: wd, ...(n ? { src: n } : {}) });
    this.openRoll(i, e, t, s, wd, n);
  }
  openRoll(e, t, s, n, o, i = "") {
    if (e >= this.nextRoll) {
      this.nextRoll = e + 1;
    }
    this.rollItems.set(e, { kind: t, ref: s, quality: n, src: i });
    this.rollUi.open(e, t, s, n, o);
    const game = this.game;
    this.choosing.add(e);
    if (game.state === "playing" || game.state === "partywait") {
      game.state = "reveal";
    }
    game.events.onDrop({
      kind: t === "loot" ? "gear" : t === "card" ? "card" : "egg",
      id: s,
      quality: Math.max(0, n),
      affixes: [],
      tier: game.itemTier(),
      roll: { until: performance.now() + o * 1e3, choose: (l) => this.pickRoll(e, l) },
    });
  }
  pickRoll(e, t) {
    if (this.choosing.delete(e)) {
      this.myPicks.set(e, t);
      this.rollUi.picked(e, t);
      if (this.isHost) {
        this.rollPicked(this.me, e, t);
      } else {
        this.link.send({ k: "rollPick", id: e, c: t });
      }
    }
  }
  rollPicked(e, t, s) {
    const n = this.rolls.get(t);
    if (!(!n || !n.who.includes(e) || n.picks.has(e) || !zw.includes(s))) {
      n.picks.set(e, s);
      if (this.rollReady(n)) {
        this.resolveRoll(t);
      }
    }
  }
  rollReady(e) {
    return (
      performance.now() >= e.until ||
      e.who.every((t) => e.picks.has(t) || (t !== this.me && !this.mates.has(t)))
    );
  }
  resolveRoll(e) {
    var l;
    const t = this.rolls.get(e);
    if (!t) return;
    this.rolls.delete(e);
    const s = () => 1 + Math.floor(Math.random() * 100),
      n = t.who.map((c) => {
        const u = t.picks.get(c) ?? "pass";
        return [c, u, u === "pass" ? 0 : s()];
      }),
      o = n.filter((c) => c[1] === "need");
    let i = o.length ? o : n.filter((c) => c[1] === "greed");
    for (; i.length > 1; ) {
      const c = Math.max(...i.map((u) => u[2]));
      if (((i = i.filter((u) => u[2] === c)), i.length > 1)) for (const u of i) u[2] = s();
    }
    const r = ((l = i[0]) == null ? undefined : l[0]) ?? 0;
    this.link.send({ k: "rolled", id: e, r: n, win: r });
    this.rollDone(e, n, r);
  }
  rollDone(e, t, s) {
    const n = this.rollItems.get(e);
    if (!n) return;
    this.rollItems.delete(e);
    this.myPicks.delete(e);
    this.choosing.delete(e);
    const o = (u) => {
        var h;
        return u === this.me
          ? this.myName
          : (((h = this.mates.get(u)) == null ? undefined : h.avatar.name) ?? "?");
      },
      i = t.map(([u, h, m]) => [o(u), h, m]);
    this.rollUi.result(e, i, s ? o(s) : null);
    const r = LC(n.kind, n.ref);
    this.game.events.onLoot(
      s
        ? translate("{name} se lleva {item}", { name: o(s), item: r })
        : translate("Nadie se lleva {item}", { item: r }),
    );
    const game = this.game;
    if (game.state === "over") {
      if (s && s === this.me) {
        game.netBank(n.kind, n.ref, n.quality, n.src);
      }
      return;
    }
    this.viewing.add(e);
    const c = {
      result: { winner: s ? o(s) : null, mine: !!s && s === this.me, rolls: i },
      closed: () => this.viewing.delete(e),
    };
    if (s && s === this.me) {
      game.netGot(n.kind, 0, n.ref, n.quality, c, n.src);
    } else {
      if (game.state === "playing" || game.state === "partywait") {
        game.state = "reveal";
      }
      game.events.onDrop({
        kind: n.kind === "loot" ? "gear" : n.kind === "card" ? "card" : "egg",
        id: n.ref,
        quality: Math.max(0, n.quality),
        affixes: [],
        tier: game.itemTier(),
        ...c,
      });
    }
  }
  incenseUsed() {
    this.link.send({ k: "inc" });
  }
  chestOpened(e) {
    if (this.isHost) {
      this.link.send({ k: "chest", cost: e });
    }
  }
  bankOpened() {
    if (this.isHost) {
      this.link.send({ k: "bank" });
    }
  }
  posOf(e) {
    if (e === this.me || !e) return () => this.game.player;
    const t = this.mates.get(e);
    return t ? () => t.avatar : null;
  }
  bossTarget(e) {
    const player = this.game.player;
    let s = player.dead ? null : { mid: this.me, pos: () => player },
      n = player.dead ? 1 / 0 : Math.hypot(player.x - e.x, player.y - e.y);
    for (const [o, i] of this.mates) {
      if (!i.avatar.player || i.down || i.hp <= 0) continue;
      const dist = Math.hypot(i.avatar.x - e.x, i.avatar.y - e.y);
      if (dist < n) {
        n = dist;
        s = { mid: o, pos: () => i.avatar };
      }
    }
    return s;
  }
  victory(e) {
    if (this.isHost) {
      this.link.send({ k: "win", secs: e });
    }
  }
  t3Pulse(e) {
    if (this.isHost) {
      if (!e.nid) {
        e.nid = this.nextNid++;
      }
      this.link.send({ k: "t3", w: 0, n: [e.nid] });
    }
  }
  t3Revenge(e, t, s) {
    if (this.isHost) {
      this.link.send({ k: "t3", w: 1, n: e.slice(), x: Math.round(t), y: Math.round(s) });
    }
  }
  bossCast(e, t, s, n) {
    if (this.isHost) {
      if (!e.nid) {
        e.nid = this.nextNid++;
      }
      this.link.send({ k: "cast", nid: e.nid, i: t, seed: s, to: n });
    }
  }
  gameOver(e) {
    if (!this.over) {
      if (this.isHost) for (const t of [...this.rolls.keys()]) this.resolveRoll(t);
      this.over = true;
      if (this.isHost) {
        this.link.send({ k: "over", win: e });
      }
    }
  }
  hostChanged(e) {
    var n;
    const game = this.game;
    if (e === this.host || this.over || game.state === "over") return;
    if (
      ((this.host = e),
      (this.hostGone = 0),
      (this.hostWarned = false),
      (this.leaderLeft = false),
      this.isHost)
    )
      return this.takeOver();
    const s = ((n = this.mates.get(e)) == null ? undefined : n.avatar.name) ?? "?";
    game.events.onAnnounce(translate("El líder se ha ido: ahora lleva la partida {name}.", { name: s }));
    for (const [o, i] of this.myPicks) {
      if (this.rollItems.has(o)) {
        this.link.send({ k: "rollPick", id: o, c: i });
      }
    }
  }
  takeOver() {
    const game = this.game;
    game.takeHost();
    let t = 0;
    for (const enemy of game.enemies) {
      if (enemy.nid > t) {
        t = enemy.nid;
      }
    }
    for (const pickup of game.pickups) {
      if (pickup.nid && pickup.nid > t) {
        t = pickup.nid;
      }
    }
    this.nextNid = Math.max(this.nextNid, t + 1);
    this.known.clear();
    this.prevPos.clear();
    this.knownPk.clear();
    this.resyncAt = 0;
    const s = [this.me, ...[...this.mates].filter(([, n]) => n.avatar.player).map(([n]) => n)];
    for (const [n, o] of this.rollItems) {
      if (this.rolls.has(n)) continue;
      const map = new Map(),
        r = this.myPicks.get(n);
      if (r) {
        map.set(this.me, r);
      }
      this.rolls.set(n, {
        kind: o.kind,
        ref: o.ref,
        quality: o.quality,
        who: s,
        picks: map,
        until: performance.now() + (wd * 1e3) / 2,
      });
    }
    game.events.onAnnounce(translate("El líder se ha ido: ahora llevas tú la partida."));
  }
  stepDown() {
    this.game.dropHostedWorld();
    this.prevPos.clear();
    this.rolls.clear();
    for (const [e, t] of this.myPicks) {
      if (this.rollItems.has(e)) {
        this.link.send({ k: "rollPick", id: e, c: t });
      }
    }
  }
  abandon() {
    if (this.isHost && !this.over) {
      this.link.send({ k: "bye" });
    }
    this.over = true;
    this.link.close();
  }
  end(e, t) {
    const game = this.game;
    if (!(this.over || game.state === "over")) {
      if (t) {
        game.events.onAnnounce(t);
      }
      game.state = "over";
      game.events.onGameOver(e);
    }
  }
  add(e) {
    const div = document.createElement("div");
    div.className = "run-mate";
    const bold = document.createElement("b");
    bold.textContent = e.name;
    const n = document.createElement("i");
    n.append(document.createElement("span"));
    const em = document.createElement("em");
    em.className = "rm-arrow";
    em.textContent = "➤";
    div.append(bold, n, em);
    this.labels.append(div);
    const div2 = document.createElement("div");
    div2.className = "rp-row";
    div2.innerHTML =
      '<div class="rp-portrait"><canvas></canvas></div><div class="rp-bars"><div class="rp-name"><span></span> <small></small><em></em></div><div class="bar hp"><div></div><span></span></div></div>';
    div2.querySelector(".rp-name span").textContent = e.name;
    div2.querySelector(".rp-name small").textContent = jobName(
      jobInfo(e.look.promotion ?? e.look.job),
      e.look.gender,
    );
    if (!this.frame.isConnected) {
      this.frame.id = "run-party";
      document.getElementById("hud").append(this.frame);
    }
    this.frame.append(div2);
    const r = new KA(
      { id: e.mid, name: e.name, look: e.look, x: this.game.player.x, y: this.game.player.y, f: 0 },
      this.game.entityLayer,
      div,
    );
    this.mates.set(e.mid, {
      avatar: r,
      hp: 1,
      mhp: 1,
      bar: n,
      em: 1,
      busy: false,
      down: false,
      rv: 0,
      name: bold,
      row: div2,
      portrait: null,
      ghost: new wU(this.game, () => r.player),
    });
  }
  onData(e, t) {
    var o, i;
    const s = this.mates.get(e),
      game = this.game;
    if (!(!s || !t || typeof t != "object")) {
      if (t.k === "inc")
        return game.events.onLoot(translate("{name} ha usado incienso.", { name: s.avatar.name }));
      if (t.k === "me") {
        s.avatar.push(t.x, t.y, t.f);
        s.hp = t.hp;
        s.mhp = t.mhp;
        s.em = typeof t.em == "number" && Number.isFinite(t.em) ? Math.max(0, Math.min(10, t.em)) : 1;
        s.busy = !!t.busy;
        const r = !!t.down;
        if (r !== s.down) {
          s.down = r;
          if (r) {
            if ((o = s.avatar.player) != null) {
              o.die();
            }
          } else {
            if ((i = s.avatar.player) != null) {
              i.revive();
            }
          }
          game.events.onLoot(
            r
              ? translate("{name} ha caído. Quédate a su lado para levantarle.", { name: s.avatar.name })
              : translate("{name} se ha levantado.", { name: s.avatar.name }),
          );
        }
        s.rv = typeof t.rv == "number" ? Math.max(0, Math.min(1, t.rv)) : 0;
        if (typeof t.dmg == "number" && Number.isFinite(t.dmg)) {
          this.dmgOf.set(e, { name: s.avatar.name, total: Math.max(0, t.dmg) });
        }
      } else if (t.k === "skills" && Array.isArray(t.s)) {
        const r = (l) =>
          Array.isArray(l) &&
          typeof l[0] == "string" &&
          l[0].length <= 40 &&
          typeof l[1] == "string" &&
          l[1].length <= 60 &&
          typeof l[2] == "number" &&
          Number.isFinite(l[2]);
        this.skillsOf.set(
          e,
          t.s
            .filter(r)
            .slice(0, C$)
            .map(([l, c, u]) => [l, c, Math.max(0, u)]),
        );
      } else if (t.k === "mobs" && e === this.host && this.replica) this.applyMobs(t);
      else if (t.k === "hits" && this.isHost) {
        const r = this.byNid(),
          l = (...c) => c.every((u) => typeof u == "number" && Number.isFinite(u));
        for (const [c, u, h, m, f, g, y] of t.c ?? []) {
          const p = r.get(c);
          if (p && l(u, h, m, f, g, y)) {
            game.netCC(p, u, h, m, f, g, y);
          }
        }
        for (const [c, u] of t.h) {
          const h = r.get(c);
          if (h && l(u)) {
            game.netHit(h, u);
          }
        }
        for (const c of Array.isArray(t.x) ? t.x.slice(0, 200) : []) {
          const u = r.get(c);
          if (u) {
            game.netKilled(u);
          }
        }
        for (const c of Array.isArray(t.z) ? t.z.slice(0, 200) : []) {
          if (Array.isArray(c) && l(c[0], c[1], c[2]) && c[2] > 0 && c[2] <= MU) {
            game.netZenyDrop(c[0], c[1], c[2]);
          }
        }
      } else if (t.k === "t3" && e === this.host && this.replica && Array.isArray(t.n)) {
        const r = this.byNid();
        if (t.w === 0) {
          const l = r.get(t.n[0]);
          if (l) {
            game.netT3Pulse(l);
          }
        } else if (t.w === 1 && typeof t.x == "number" && typeof t.y == "number") {
          const l = [];
          for (const c of t.n.slice(0, iA)) {
            const u = r.get(c);
            if (u) {
              l.push(u);
            }
          }
          game.netT3Revenge(l, t.x, t.y);
        }
      } else if (t.k === "cast" && e === this.host && this.replica) {
        const r = this.byNid().get(t.nid);
        if (r && typeof t.i == "number" && typeof t.seed == "number") {
          game.netBossCast(r, t.i, t.seed, t.to);
        }
      } else if (t.k === "take" && this.isHost) {
        const set = new Set([t.nid, ...(Array.isArray(t.more) ? t.more.slice(0, CU) : [])]);
        for (const pickup of game.pickups.filter((pickup2) => pickup2.nid && set.has(pickup2.nid)))
          game.netTake(pickup, (c, u, h, m) =>
            this.link.send({ k: "got", to: e, kind: c, value: u, ref: h, quality: m }),
          );
      } else if (t.k === "got" && e === this.host && t.to === this.me)
        game.netGot(t.kind, t.value, t.ref, t.quality);
      else if (
        t.k === "help" &&
        t.h &&
        typeof t.h.src == "string" &&
        typeof t.x == "number" &&
        typeof t.y == "number"
      )
        game.receiveParty(t.h, t.x, t.y);
      else if (t.k === "chest" && e === this.host && this.replica) game.openPartyChest(t.cost);
      else if (t.k === "bank" && e === this.host && this.replica && game.banking) game.bankWanted = true;
      else if (t.k === "win" && e === this.host && this.replica) game.netVictory(t.secs);
      else if (t.k === "go" && e === this.host && this.replica && !this.started && typeof t.secs == "number")
        this.countFrom(t.secs);
      else if (t.k === "roll" && e === this.host && this.replica) {
        if (typeof t.id == "number" && typeof t.ref == "number") {
          this.openRoll(
            t.id,
            t.kind,
            t.ref,
            t.quality,
            Math.min(wd, Math.max(1, t.secs)),
            typeof t.src == "string" ? t.src.slice(0, 40) : "",
          );
        }
      } else if (t.k === "rollPick" && this.isHost) this.rollPicked(e, t.id, t.c);
      else if (t.k === "rolled" && e === this.host && this.replica && Array.isArray(t.r))
        this.rollDone(t.id, t.r, t.win);
      else if (t.k === "acts" && Array.isArray(t.a)) {
        const r = this.byNid();
        for (const l of t.a.slice(0, 24)) {
          if (Array.isArray(l)) {
            s.ghost.play(l, r);
          }
        }
      } else if (t.k === "over" && e === this.host) {
        this.end(!!t.win);
      } else {
        if (t.k === "bye" && e === this.host && !this.over && game.state !== "over") {
          this.hostGone = LU;
          this.hostWarned = true;
        }
      }
    }
  }
  byNid() {
    const map = new Map();
    for (const enemy of this.game.enemies) {
      if (enemy.nid) {
        map.set(enemy.nid, enemy);
      }
    }
    return map;
  }
  applyMobs(e) {
    const game = this.game;
    let s = this.byNid(),
      n = false;
    for (const [r, l, c, u, h, m, f] of e.n) {
      if (!s.has(r)) {
        game.netSpawn(r, l, c === 1, u, h, m, f);
        n = true;
      }
    }
    if (n) {
      s = this.byNid();
    }
    const o = (r) => (typeof r == "number" && Number.isFinite(r) ? Math.max(-2e3, Math.min(2e3, r)) : 0);
    for (const [r, l, c, u, h, m, f, g] of e.u) {
      const y = s.get(r);
      if (y) {
        game.netUpdate(y, l, c, u, h, m ?? 0, !m || m === this.me, o(f), o(g));
      }
    }
    for (const r of e.d) {
      const l = s.get(r);
      if (l) {
        game.netKill(l);
      }
    }
    for (const r of e.g) {
      const l = s.get(r);
      if (l && !l.dead) {
        game.vanishEnemy(l);
      }
    }
    for (const [r, l, c, u, h, m, f] of e.pn ?? []) game.netPickup(r, l, c, u, h, m, f);
    for (const r of e.pg ?? []) game.netPickupGone(r);
    if (e.e) {
      game.netEcon(...e.e);
    }
    if (typeof e.t == "number" && Number.isFinite(e.t)) {
      game.mvpUntil = game.time + Math.max(0, e.t);
    }
    const i = typeof e.t == "number" ? e.t : e.tu;
    if (typeof i == "number" && Number.isFinite(i)) {
      game.netClock(i);
    }
  }
  sendMobs() {
    const game = this.game,
      t = [],
      s = [],
      n = [],
      o = [],
      set = new Set(),
      len = game.enemies.length,
      l = Math.ceil(len / ($U * v$)),
      c = len ? this.resyncAt % len : 0;
    this.resyncAt = c + l;
    const time = game.time;
    let h = -1;
    for (const enemy of game.enemies) {
      h++;
      if (!enemy.nid) {
        enemy.nid = this.nextNid++;
      }
      set.add(enemy.nid);
      const x = Math.round(enemy.x),
        k = Math.round(enemy.y),
        M = Math.max(0, Math.round(enemy.hp)),
        E = enemy.hiddenUntil > time ? 2 : enemy.state === "attack" ? 1 : 0,
        netTo = enemy.netTo || this.me,
        C = this.known.get(enemy.nid),
        L = this.prevPos.get(enemy.nid);
      let T = 0,
        q = 0,
        j = 0,
        N = 0;
      if (
        (L &&
          time > L[2] &&
          ((j = ((x - L[0]) / (time - L[2]) + L[3]) / 2),
          (N = ((k - L[1]) / (time - L[2]) + L[4]) / 2),
          Math.hypot(j, N) >= TU && ((T = Math.round(j)), (q = Math.round(N)))),
        this.prevPos.set(enemy.nid, [x, k, time, j, N]),
        enemy.dead)
      ) {
        this.prevPos.delete(enemy.nid);
        if (this.known.delete(enemy.nid)) {
          (enemy.netPaid ? n : o).push(enemy.nid);
        }
      } else if ((!C || (h >= c && h < c + l) || (c + l > len && h < c + l - len)) && t.length < EU) {
        this.known.set(enemy.nid, [x, k, M, E, netTo, T, q, time]);
        t.push([enemy.nid, enemy.def.id, enemy.elite ? 1 : 0, Math.round(enemy.maxHp), x, k, M]);
        s.push([enemy.nid, x, k, M, E, netTo, T, q]);
      } else if (C) {
        const D = Math.min(time - C[7], uJ),
          R = C[0] + C[5] * D,
          B = C[1] + C[6] * D,
          U = T !== 0 || q !== 0 || C[5] !== 0 || C[6] !== 0;
        if (
          Math.abs(x - R) >= w$ ||
          Math.abs(k - B) >= w$ ||
          M !== C[2] ||
          E !== C[3] ||
          netTo !== C[4] ||
          (U && time - C[7] >= AU)
        ) {
          this.known.set(enemy.nid, [x, k, M, E, netTo, T, q, time]);
          s.push([enemy.nid, x, k, M, E, netTo, T, q]);
        }
      }
    }
    for (const v of this.known.keys()) {
      if (!set.has(v)) {
        this.known.delete(v);
        this.prevPos.delete(v);
        o.push(v);
      }
    }
    const m = [],
      f = [],
      set2 = new Set();
    for (const pickup of game.pickups) {
      if (pickup.kind !== "ball") {
        if (!pickup.nid) {
          pickup.nid = this.nextNid++;
        }
        if (!pickup.dead) {
          set2.add(pickup.nid);
          if (!this.knownPk.has(pickup.nid)) {
            this.knownPk.add(pickup.nid);
            m.push([
              pickup.nid,
              pickup.kind,
              Math.round(pickup.x),
              Math.round(pickup.y),
              pickup.value,
              pickup.ref,
              pickup.quality,
            ]);
            if (pickup.kind === "drop") {
              this.dropPk.add(pickup.nid);
            }
          }
        }
      }
    }
    for (const v of this.knownPk) {
      if (!set2.has(v)) {
        this.knownPk.delete(v);
        if (!this.dropPk.delete(v)) {
          f.push(v);
        }
      }
    }
    const y = [
        game.level,
        Math.round(game.exp * 10) / 10,
        game.expNext,
        game.zeny,
        game.chestsOpened,
        game.mobLoot,
        game.bossesOut,
      ],
      p = game.mvpUntil >= 0 ? Math.round((game.mvpUntil - game.time) * 10) / 10 : undefined,
      b = p === undefined ? Math.round(game.secsToTimeUp() * 10) / 10 : undefined;
    this.link.send({
      k: "mobs",
      n: t,
      u: s,
      d: n,
      g: o,
      pn: m,
      pg: f,
      e: y,
      ...(p !== undefined ? { t: p } : { tu: b }),
    });
  }
  sendHits() {
    const e = [],
      t = [],
      s = [];
    for (const enemy of this.game.enemies) {
      if (!enemy.nid) continue;
      const i = this.game.takeDealt(enemy);
      if (i > 0) {
        e.push([enemy.nid, Math.round(i)]);
      }
      const r = enemy.dead ? null : this.game.takeCC(enemy);
      if (r) {
        t.push([enemy.nid, ...r]);
      }
      if (enemy.dead && !enemy.netDeadSent) {
        enemy.netDeadSent = true;
        s.push(enemy.nid);
      }
    }
    const netZenyOut = this.game.netZenyOut;
    if (netZenyOut.length) {
      this.game.netZenyOut = [];
    }
    if (e.length || t.length || s.length || netZenyOut.length) {
      this.link.send({
        k: "hits",
        h: e,
        ...(t.length ? { c: t } : {}),
        ...(s.length ? { x: s } : {}),
        ...(netZenyOut.length ? { z: netZenyOut } : {}),
      });
    }
  }
  get busy() {
    const game = this.game;
    return (
      game.state === "levelup" ||
      this.choosing.size > 0 ||
      this.viewing.size > 0 ||
      (game.pendingLevelUps > 0 && !game.player.dead && !game.banking) ||
      (game.bankWanted && !game.player.dead && game.bankCount > 0)
    );
  }
  sendMe() {
    const game = this.game,
      player = game.player;
    this.sentBusy = this.busy;
    this.link.send({
      k: "me",
      x: Math.round(player.x),
      y: Math.round(player.y),
      f: Ev(player.facingX, player.facingY),
      hp: Math.round(game.hp),
      mhp: Math.round(game.stats.maxHp),
      em: game.stats.expMult,
      busy: this.sentBusy,
      ...(player.dead ? { down: true, rv: Math.round((this.revive / L0) * 100) / 100 } : {}),
      dmg: Math.round(this.myDamage()),
    });
  }
  myDamage() {
    let e = 0;
    for (const t of this.game.dmgLog.values()) for (const s of t.values()) e += s;
    return e;
  }
  skillRows() {
    return vR(this.game);
  }
  skillTable() {
    const e = [{ mid: this.me, name: this.myName, me: true, skills: this.skillRows() }];
    for (const [t, s] of this.dmgOf)
      e.push({ mid: t, name: s.name, me: false, skills: this.skillsOf.get(t) ?? [] });
    return e;
  }
  damageTable() {
    const e = [{ mid: this.me, name: this.myName, total: this.myDamage(), me: true }];
    for (const [t, s] of this.dmgOf) e.push({ mid: t, name: s.name, total: s.total, me: false });
    return e;
  }
  syncPause() {
    const game = this.game;
    if (game.state === "over" || game.state === "cutscene") return this.waitEl.classList.add("hidden");
    if (game.banking) {
      if (game.bankWanted && (game.state === "playing" || game.state === "partywait")) {
        game.openBank();
      }
    } else {
      if (game.partyChests.length && (game.state === "playing" || game.state === "partywait")) {
        game.openPartyChest(game.partyChests.shift());
      } else {
        if (game.pendingLevelUps > 0 && game.state !== "levelup") {
          game.openLevelUp();
        }
      }
    }
    if (
      (this.choosing.size || this.viewing.size) &&
      (game.state === "playing" || game.state === "partywait")
    ) {
      game.state = "reveal";
    }
    const busy = this.busy,
      s = [...this.mates.values()].filter((o) => o.busy && o.avatar.player);
    if (!busy) {
      if (s.length && game.state === "playing") {
        game.state = "partywait";
      } else {
        if (!s.length && game.state === "partywait") {
          game.state = "playing";
        }
      }
    }
    this.waitEl.classList.toggle("hidden", !s.length);
    this.waitEl.classList.toggle("big", !busy);
    const n = s.map((o) => o.avatar.name).join(", ");
    if (s.length && this.waitEl.dataset.names !== n) {
      this.waitEl.dataset.names = n;
      const small = document.createElement("small");
      small.textContent = translate("Eligiendo carta");
      const bold = document.createElement("b");
      bold.textContent = n;
      this.waitEl.replaceChildren(small, bold);
    }
  }
  holdStart(e) {
    const game = this.game;
    if (this.alone || !this.expected.length || game.state === "over") return this.begin();
    if (game.state === "playing") {
      game.state = "partywait";
    }
    this.holding += e;
    const s = (l) => l === this.me || this.mates.has(l);
    if (
      (this.isHost &&
        this.startIn < 0 &&
        (this.expected.every((l) => s(l.mid)) || this.holding >= qU) &&
        (this.link.send({ k: "go", secs: M$ }), this.countFrom(M$)),
      this.startIn >= 0 && (this.startIn -= e) <= 0)
    )
      return this.begin();
    const waitEl = this.waitEl;
    waitEl.classList.remove("hidden");
    waitEl.classList.add("big", "start");
    delete waitEl.dataset.names;
    const small = document.createElement("small");
    small.textContent = this.startIn >= 0 ? translate("Empieza en") : translate("Esperando al grupo");
    const i = [small];
    if (this.startIn >= 0) {
      const bold = document.createElement("b");
      bold.className = "ps-count";
      bold.textContent = String(Math.ceil(this.startIn));
      i.push(bold);
    }
    const ul = document.createElement("ul");
    for (const l of this.expected) {
      const li = document.createElement("li"),
        u = this.me ? s(l.mid) : l.name === this.myName;
      li.className = u ? "in" : "";
      const span = document.createElement("span");
      span.textContent = l.name;
      const em = document.createElement("em");
      em.textContent = u ? translate("En partida") : translate("Cargando…");
      li.append(span, em);
      ul.append(li);
    }
    i.push(ul);
    waitEl.replaceChildren(...i);
  }
  countFrom(e) {
    if (e <= 0) return this.begin();
    this.startIn = e;
  }
  begin() {
    if (this.started) return;
    this.started = true;
    this.startIn = -1;
    const game = this.game;
    if (game.state === "partywait") {
      game.state = "playing";
    }
    this.waitEl.classList.add("hidden");
    this.waitEl.classList.remove("start");
    this.waitEl.replaceChildren();
  }
  update(e) {
    const game = this.game;
    if (
      (!this.me &&
        !this.alone &&
        (this.waited += e) > PU &&
        ((this.alone = true),
        game.events.onLoot(translate("No se puede conectar con el grupo: juegas solo."))),
      this.hostGone > 0 &&
        ((this.hostGone -= e),
        !this.hostWarned &&
          this.hostGone <= S$ - jU &&
          ((this.hostWarned = true),
          game.events.onAnnounce(
            translate("El líder se ha desconectado: si no vuelve en {n} s, la partida termina.", {
              n: Math.ceil(this.hostGone),
            }),
          )),
        this.hostGone <= 0 &&
          ((this.leaderLeft = true), this.end(false, translate("El líder ha dejado la partida.")))),
      this.isHost)
    )
      for (const [s, n] of this.rolls) {
        if (this.rollReady(n)) {
          this.resolveRoll(s);
        }
      }
    if ((this.rollUi.update(), this.me && (this.mobsIn -= e) <= 0)) {
      if (
        ((this.mobsIn = 1 / v$),
        this.acts.length && (this.link.send({ k: "acts", a: this.acts }), (this.acts = [])),
        this.takes.length)
      ) {
        const [s, ...n] = this.takes;
        this.link.send({ k: "take", nid: s, ...(n.length ? { more: n } : {}) });
        this.takes = [];
      }
      if (this.isHost) {
        this.sendMobs();
      } else {
        this.sendHits();
      }
    }
    if ((this.skillsIn -= e) <= 0) {
      this.skillsIn = OU;
      const s = this.skillRows().slice(0, C$);
      if (s.length) {
        this.link.send({ k: "skills", s });
      }
    }
    if ((this.sendIn -= e) <= 0 || this.busy !== this.sentBusy) {
      this.sendIn = 1 / bY;
      this.sendMe();
    }
    if (this.started) {
      if (this.me) {
        this.syncPause();
        this.updateDown(e);
      }
    } else {
      this.holdStart(e);
    }
    if (this.bubbles.size) {
      this.placeBubbles();
    }
    for (const s of this.mates.values()) {
      s.avatar.update(e);
      this.place(s.avatar.label, s.avatar.x, s.avatar.y, s.down);
      s.avatar.label.hidden = !s.avatar.player;
      s.avatar.label.classList.toggle("down", s.down);
      s.name.textContent = s.down ? translate("{name} (caído)", { name: s.avatar.name }) : s.avatar.name;
      const n = `${Math.max(0, Math.min(100, (s.down ? s.rv : s.hp / Math.max(1, s.mhp)) * 100))}%`;
      s.bar.firstElementChild.style.width = n;
      this.updateRow(s, n);
    }
  }
  updateRow(e, t) {
    var c;
    const row = e.row;
    row.hidden = !e.avatar.player;
    const n = ((c = e.avatar.player) == null ? undefined : c.sprite.sheets) ?? null;
    if (n && n !== e.portrait) {
      e.portrait = n;
      jC(row.querySelector("canvas"), n);
    }
    row.classList.toggle("down", e.down);
    row.classList.toggle("busy", e.busy && !e.down);
    const o = e.down ? translate("Caído") : e.busy ? translate("Eligiendo…") : "",
      el = row.querySelector(".rp-name em");
    if (el.textContent !== o) {
      el.textContent = o;
    }
    const el2 = row.querySelector(".bar");
    el2.firstElementChild.style.width = t;
    el2.classList.toggle("low", !e.down && e.hp < e.mhp * 0.3);
    const l = e.down
      ? translate("Levantándose {p}%", { p: Math.round(e.rv * 100) })
      : `${Math.max(0, Math.round(e.hp))} / ${Math.round(e.mhp)}`;
    if (el2.lastElementChild.textContent !== l) {
      el2.lastElementChild.textContent = l;
    }
  }
  bubble(e, t) {
    let s = this.bubbles.get(e);
    if (!s) {
      const div = document.createElement("div");
      div.className = "chat-bubble party run-bubble";
      this.labels.append(div);
      this.bubbles.set(e, (s = { el: div, until: 0 }));
    }
    s.el.textContent = t;
    s.until = performance.now() + 5e3 + t.length * 60;
  }
  placeBubbles() {
    const now = performance.now(),
      game = this.game;
    for (const [s, n] of this.bubbles) {
      let o = null;
      if (s === this.myName) o = game.player;
      else
        for (const r of this.mates.values()) {
          if (r.avatar.name === s && r.avatar.player) {
            o = r.avatar;
          }
        }
      if (!o || now > n.until) {
        n.el.remove();
        this.bubbles.delete(s);
        continue;
      }
      const i = game.world3d.project(o.x, o.y, game.world3d.spriteLift($$));
      n.el.style.transform = `translate(${Math.round(i.x)}px, ${Math.round(i.y) - BU}px) translate(-50%, -100%)`;
    }
  }
  place(el, t, s, n = false) {
    const game = this.game,
      i = game.world3d.project(t, s, game.world3d.spriteLift($$));
    let r = i.x,
      l = i.y;
    if (n) {
      const innerWidth = window.innerWidth,
        innerHeight = window.innerHeight,
        h = Math.min(innerWidth * (1 - E$), Math.max(innerWidth * E$, r)),
        m = Math.min(innerHeight * (1 - NU), Math.max(innerHeight * DU, l)),
        f = h !== r || m !== l;
      if (f) {
        el.style.setProperty("--a", `${Math.atan2(l - m, r - h).toFixed(2)}rad`);
      }
      el.classList.toggle("edge", f);
      r = h;
      l = m;
    } else el.classList.remove("edge");
    el.style.transform = `translate(${Math.round(r)}px, ${Math.round(l)}px) translate(-50%, -100%)`;
  }
  updateDown(e) {
    const game = this.game,
      player = game.player;
    if (player.dead) {
      const n = [...this.mates.values()].some(
        (o) =>
          o.avatar.player &&
          !o.down &&
          o.hp > 0 &&
          Math.hypot(o.avatar.x - player.x, o.avatar.y - player.y) < _U,
      );
      this.revive = n ? this.revive + e : 0;
      if (this.revive >= L0) {
        this.revive = 0;
        game.revivePlayer(IU);
      }
    } else this.revive = 0;
    if (player.dead && game.state !== "over") {
      if (!this.selfLabel) {
        const div = document.createElement("div");
        div.className = "run-mate down";
        const bold = document.createElement("b");
        bold.textContent = translate("Caído: un compañero puede levantarte");
        const i = document.createElement("i");
        i.append(document.createElement("span"));
        div.append(bold, i);
        this.labels.append(div);
        this.selfLabel = div;
      }
      this.place(this.selfLabel, player.x, player.y);
      this.selfLabel.lastElementChild.firstElementChild.style.width = `${Math.min(100, (this.revive / L0) * 100)}%`;
    } else if (this.selfLabel) {
      this.selfLabel.remove();
      this.selfLabel = null;
    }
    if (this.isHost && game.state !== "over") {
      const dead = player.dead && [...this.mates.values()].every((o) => o.down || !o.avatar.player);
      this.allDown = dead ? this.allDown + e : 0;
      if (this.allDown >= RU) {
        this.end(false, translate("Ha caído todo el grupo"));
      }
    }
  }
  clear() {
    for (const e of this.mates.values()) e.avatar.destroy();
    this.mates.clear();
    this.frame.replaceChildren();
  }
  destroy() {
    this.game.coop = null;
    this.link.close();
    this.clear();
    this.labels.innerHTML = "";
    this.bubbles.clear();
    this.frame.remove();
    this.selfLabel = null;
    this.waitEl.classList.add("hidden");
    this.rollUi.destroy();
    this.choosing.clear();
    this.viewing.clear();
    this.chat.destroy();
  }
}

export { FU };
