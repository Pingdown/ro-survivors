import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Ii, isOfficialHost } from "../seguranca/copia-oficial.js";
import { MI, loadCharacters, sC } from "../conta/conta-e-personagens.js";
import { sessionToken } from "./servidor.js";
import { endlessState } from "../torre/torre-sem-fim.js";
import { e9 } from "../partida/replay.js";

var r9 = { commit: "7e733d390" };
const l9 = 1e4;
const c9 = 3e4;
const P$ = [1e3, 2e3, 5e3, 1e4, 2e4];
const q$ = 2e4;
const Jp = 9e3;
const Qp = 1500;
const d9 = 63e4;
class $i_2 {
  constructor(e, t, s) {
    __publicField(this, "ws");
    __publicField(this, "url");
    __publicField(this, "token");
    __publicField(this, "run", 0);
    __publicField(this, "sentMoves", 0);
    __publicField(this, "sentChecks", 0);
    __publicField(this, "sentPicks", 0);
    __publicField(this, "lastSent", 0);
    __publicField(this, "timer", 0);
    __publicField(this, "retries", 0);
    __publicField(this, "retryTimer", 0);
    __publicField(this, "game", null);
    __publicField(this, "claimOf", null);
    __publicField(this, "closed", false);
    __publicField(this, "gone", false);
    __publicField(this, "closedAs", null);
    __publicField(this, "onGone", null);
    __publicField(this, "onSaved", null);
    __publicField(this, "onSuspended", null);
    __publicField(this, "ending", null);
    this.ws = e;
    this.url = t;
    this.token = s;
  }
  static socket(e) {
    if (!isOfficialHost()) throw new Error("host");
    const t = new URL(e);
    t.searchParams.set("endless", "1");
    return new WebSocket(t.href);
  }
  static open(e, t, s, n, o = null) {
    return new Promise((i, r) => {
      const l = $i_2.socket(e),
        c = new $i_2(l, e, t);
      let u = false;
      l.onopen = () =>
        l.send(
          JSON.stringify({
            t: "start",
            token: t,
            charId: s,
            wave: n,
            engine: e9,
            build: r9.commit,
            ...(o ? { mode: "floors", rechoose: o.rechoose } : {}),
          }),
        );
      l.onerror = () => !u && r(new Error("net"));
      l.onclose = () => {
        if (u) {
          c.lost();
        } else {
          r(new Error("net"));
        }
      };
      l.onmessage = (h) => {
        const data = JSON.parse(String(h.data));
        if (data.t === "started") {
          u = true;
          c.run = data.run;
          i({ net: c, started: data });
        } else {
          if (data.t === "error") {
            if (!u) {
              r(new Error(data.why));
            }
          } else {
            c.message(data);
          }
        }
      };
    });
  }
  message(e) {
    var t, s, n;
    if (e.t === "resumed") {
      this.sentMoves = e.ticks ?? 0;
      this.sentChecks = e.checks ?? 0;
      this.sentPicks = -1;
      this.retries = 0;
      if (this.ending) {
        this.ending();
      } else {
        this.flush();
      }
    } else {
      if (e.t === "saved") {
        if (this.onSaved) {
          this.onSaved(e.status ?? null);
          this.onSaved = null;
        } else {
          this.gone = true;
          this.closedAs = e.status ?? null;
          if ((t = this.onGone) != null) {
            t.call(this);
          }
        }
      } else {
        if (e.t === "suspended") {
          if ((s = this.onSuspended) != null) {
            s.call(this);
          }
          this.onSuspended = null;
        } else {
          if (e.t === "error" && e.why === "gone") {
            this.gone = true;
            if (this.ending) {
              this.ending();
            } else {
              if ((n = this.onGone) != null) {
                n.call(this);
              }
            }
          }
        }
      }
    }
  }
  get online() {
    return !this.gone && !this.closed && this.ws.readyState === WebSocket.OPEN;
  }
  lost() {
    var t;
    if (this.closed || this.gone) {
      if ((t = this.onSaved) != null) {
        t.call(this, null);
      }
      this.onSaved = null;
      return;
    }
    const e = Ii(P$[Math.min(this.retries, P$.length - 1)]);
    this.retries++;
    this.retryTimer = window.setTimeout(() => {
      if (this.closed) return;
      const s = $i_2.socket(this.url);
      this.ws = s;
      s.onopen = () => s.send(JSON.stringify({ t: "resume", token: this.token, run: this.run }));
      s.onclose = () => this.lost();
      s.onmessage = (n) => this.message(JSON.parse(String(n.data)));
    }, e);
  }
  static restore(e, t, s) {
    return new Promise((n, o) => {
      const i = $i_2.socket(e),
        r = new $i_2(i, e, t);
      let l = false;
      i.onopen = () => i.send(JSON.stringify({ t: "resume", token: t, run: s, restore: true }));
      i.onerror = () => !l && o(new Error("net"));
      i.onclose = () => {
        if (l) {
          r.lost();
        } else {
          o(new Error("net"));
        }
      };
      i.onmessage = (c) => {
        const data = JSON.parse(String(c.data));
        if (!l && data.t === "resumed" && data.restore) {
          l = true;
          r.run = s;
          r.sentMoves = data.ticks;
          r.sentChecks = data.checks;
          r.sentPicks = data.restore.picks.length;
          n({ net: r, restore: { ...data.restore, ticks: data.ticks, checks: data.checks } });
        } else {
          if (data.t === "error") {
            if (!l) {
              o(new Error(data.why));
            }
          } else {
            r.message(data);
          }
        }
      };
    });
  }
  suspend(e, t) {
    if (this.timer) {
      window.clearInterval(this.timer);
    }
    this.timer = 0;
    return new Promise((s) => {
      const n = (r) => {
          window.clearTimeout(o);
          this.closed = true;
          this.stop();
          this.ws.close();
          s(r);
        },
        o = window.setTimeout(() => n(false), q$);
      this.onSuspended = () => n(true);
      const i = () => {
        if (this.gone) return n(false);
        this.flush();
        this.ws.send(JSON.stringify({ t: "suspend", claim: e, cut: t }));
      };
      this.ending = i;
      if (this.ws.readyState === WebSocket.OPEN) {
        i();
      }
    });
  }
  suspendNow(e, t) {
    if (!(this.closed || this.ws.readyState !== WebSocket.OPEN)) {
      this.flush();
      this.ws.send(JSON.stringify({ t: "suspend", claim: e, cut: t }));
      this.closed = true;
    }
  }
  attach(e, t) {
    this.game = e;
    this.claimOf = t ?? null;
    this.timer = window.setInterval(() => this.flush(), l9);
  }
  flush() {
    var r;
    const game = this.game;
    if (!game || this.ws.readyState !== WebSocket.OPEN) return;
    const moveTicks = game.moveTicks,
      s = [];
    for (let sentMoves = this.sentMoves; sentMoves < moveTicks; sentMoves++) {
      const c = game.moves[sentMoves * 2],
        u = game.moves[sentMoves * 2 + 1],
        len = s.length;
      if (len && s[len - 3] === c && s[len - 2] === u) {
        s[len - 1]++;
      } else {
        s.push(c, u, 1);
      }
    }
    const n = game.checks.slice(this.sentChecks),
      o = ((r = game.endless) == null ? undefined : r.picks) ?? [],
      i = o.length !== this.sentPicks;
    if (!s.length && !n.length && !i) {
      if (performance.now() - this.lastSent > c9) {
        this.ws.send('{"t":"ping"}');
        this.lastSent = performance.now();
      }
      return;
    }
    if (s.length <= Jp && n.length <= Qp)
      this.ws.send(
        JSON.stringify({
          t: "in",
          at: this.sentMoves,
          runs: s,
          from: this.sentChecks,
          checks: n,
          ...(i ? { picks: o } : {}),
          ...this.claimNow(game),
        }),
      );
    else {
      let sentMoves = this.sentMoves,
        sentChecks = this.sentChecks;
      for (let u = 0, h = 0; u < s.length || h < n.length; u += Jp, h += Qp) {
        const m = s.slice(u, u + Jp),
          f = n.slice(h, h + Qp),
          g = u + Jp >= s.length && h + Qp >= n.length;
        this.ws.send(
          JSON.stringify({
            t: "in",
            at: sentMoves,
            runs: m,
            from: sentChecks,
            checks: f,
            ...(g && i ? { picks: o } : {}),
            ...(g ? this.claimNow(game) : {}),
          }),
        );
        for (let y = 2; y < m.length; y += 3) sentMoves += m[y];
        sentChecks += f.length;
      }
    }
    this.sentPicks = o.length;
    this.lastSent = performance.now();
    this.sentMoves = moveTicks;
    this.sentChecks += n.length;
  }
  claimNow(e) {
    try {
      return this.claimOf && e.endless ? { claim: this.claimOf(e) } : {};
    } catch {
      return {};
    }
  }
  stop() {
    if (this.timer) {
      window.clearInterval(this.timer);
    }
    if (this.retryTimer) {
      window.clearTimeout(this.retryTimer);
    }
    this.timer = this.retryTimer = 0;
  }
  finish(e) {
    if (this.timer) {
      window.clearInterval(this.timer);
    }
    this.timer = 0;
    return new Promise((t) => {
      let s = false;
      const n = (c) => {
          if (!s) {
            s = true;
            t(c);
          }
        },
        o = window.setTimeout(() => n(null), q$),
        i = window.setTimeout(() => r(null), d9),
        r = (c) => {
          window.clearTimeout(o);
          window.clearTimeout(i);
          this.closed = true;
          this.stop();
          this.ws.close();
          n(c);
        };
      this.onSaved = r;
      const l = () => {
        if (this.gone) return r(this.closedAs);
        this.flush();
        this.ws.send(JSON.stringify({ t: "end", claim: e }));
      };
      this.ending = l;
      if (this.ws.readyState === WebSocket.OPEN) {
        l();
      }
    });
  }
  close() {
    this.closed = true;
    this.stop();
    this.ws.close();
  }
}
const Dg = [{ name: "Blood Savage", towerFloor: 50 }];
function e3(a) {
  const e = Dg.find((t) => t.name === a);
  return e
    ? sC().includes(a)
      ? true
      : loadCharacters().some((t) => t.id !== "dev" && endlessState(t).best >= e.towerFloor)
    : false;
}
function _1(a) {
  const e = Dg.find((t) => a >= t.towerFloor && !sC().includes(t.name));
  if (e) {
    MI(e.name);
  }
  return e;
}
const u9 = () => !!sessionToken();
const byId = (a) => document.getElementById(a);
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const Zp = (a) => new URL(`assets/stages/${a}.jpg`, document.baseURI).href;
const _$ = {
  repeat:
    "Las skills que golpean varias veces en la misma zona dan un pulso más por rango; también suman las andanadas, los orbes y las casillas. No suma objetivos, proyectiles ni cargas.",
  targets:
    "Las skills que eligen varios enemigos alcanzan a uno más por rango, y los golpes cuerpo a cuerpo que llegan a otro enemigo, también.",
  proj: "Las skills que disparan proyectiles o flechas disparan uno más por rango.",
};
const h9 = {
  damage: "e_dmg",
  crit: "e_crit",
  critDmg: "e_critdmg",
  haste: "p_cd",
  area: "e_area",
  hp: "e_hp",
  guard: "e_armor",
  speed: "p_speed",
  regen: "p_regen",
  proj: "b_double",
  boss: "p_dmg",
  dot: "e_dot",
  double: "b_cast",
  cast: "e_cast",
  reach: "p_reach",
  targets: "b_plenty",
  pierce: "b_dmg",
  flee: "e_dodge",
  lifesteal: "b_lifesteal",
};
const p9 = new Set(["taekwon"]);

export { $i_2, Dg, Zp, _$, _1, byId as byId_4, e3, escapeHtml as escapeHtml_2, h9, p9, u9 };
