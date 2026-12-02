import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Ii, isOfficialHost } from "../seguranca/copia-oficial.js";
import { fg } from "../pets/pets.js";
import { Jo } from "../seguranca/caixa-preta.js";
import { FC } from "../interface/instalar-app.js";
import { ol, zc } from "../rede/manutencao.js";
import { J4, Zw, apiBaseUrl, sessionToken } from "../rede/servidor.js";
import { M1 } from "../pets/falas.js";
import { vY, xY } from "../i18n/nomes-de-itens.zh.js";
import { DY, HY, LY, RY, TY, kY, qY, settings, zY } from "../config/preferencias.js";
import { ZY, translate } from "../i18n/traducao.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";
import { jobInfo } from "../dados/classes.js";
import { nJ } from "../motor/png.js";
import { cJ } from "../entidades/atores.js";

const HA = "ro-survivors.lobby";
let L1 = 0;
function s$() {
  try {
    return Math.max(0, Math.floor(Number(localStorage.getItem(HA)))) || 0;
  } catch {
    return 0;
  }
}
const hu = () => L1;
let $v = false;
const $0 = () => $v;
const j1 = () => L1 || 1;
const ko = (a = j1()) => (xY[a - 1] ? translate(xY[a - 1]) : `Lobby ${a}`);
function BG(a) {
  L1 = a;
  try {
    localStorage.setItem(HA, String(a));
  } catch {}
}
let GA = 0;
const n$ = () => GA;
function Gd(a) {
  GA = a;
}
let Ud = null;
async function o$(a = 5e3) {
  if (Ud && Date.now() - Ud.at < a) return Ud.list;
  const ctrl = new AbortController(),
    t = window.setTimeout(() => ctrl.abort(), 4e3);
  try {
    const res = await fetch(`${apiBaseUrl()}lobbies`, { signal: ctrl.signal, cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data.lobbies) ? ((Ud = { at: Date.now(), list: data.lobbies }), Ud.list) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}
function Ac(a = j1()) {
  const e = new URL("ws", document.baseURI);
  e.searchParams.set("l", String(a));
  return e.href.replace(/^http/, "ws");
}
function DG(a = j1()) {
  const e = location.hostname === "ro-survivors.com" || location.hostname === "www.ro-survivors.com",
    t = new URL("ws-run", e ? "https://run.ro-survivors.com/" : document.baseURI);
  t.searchParams.set("l", String(a));
  return t.href.replace(/^http/, "ws");
}
function P1() {
  const a = "ro-survivors.lobby-key";
  try {
    let item = sessionStorage.getItem(a);
    if (!item) {
      item = [...crypto.getRandomValues(new Uint8Array(18))]
        .map((s) => "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"[s % 62])
        .join("");
      sessionStorage.setItem(a, item);
    }
    return item;
  } catch {
    return "";
  }
}
const Ev = (a, e, t = false) => (Math.round((Math.atan2(e, a) / (Math.PI * 2)) * 256) & 255) | (t ? kY : 0);
const i$ = (a) => [Math.cos(((a & 255) / 256) * Math.PI * 2), Math.sin(((a & 255) / 256) * Math.PI * 2)];
class NG {
  constructor(e, t, s = hu()) {
    __publicField(this, "ws", null);
    __publicField(this, "retryMs", 1e3);
    __publicField(this, "timer", 0);
    __publicField(this, "closed", false);
    __publicField(this, "url", "");
    __publicField(this, "lobbyId");
    __publicField(this, "ended", false);
    __publicField(this, "hello");
    __publicField(this, "on");
    __publicField(this, "joined", false);
    this.lobbyId = s;
    const n = P1();
    this.hello = () => {
      const o = sessionToken(),
        i = zc();
      return {
        t: "hello",
        v: vY,
        ...e(),
        cn: settings.chatCn,
        chl: HY(),
        tf: true,
        q: true,
        lb: true,
        lang: settings.lang,
        ...(n ? { key: n } : {}),
        ...(o ? { token: o } : {}),
        ...(i ? { mkey: i } : {}),
      };
    };
    this.on = t;
    if (this.lobbyId) {
      this.connect();
    }
  }
  get online() {
    var e;
    return this.joined && ((e = this.ws) == null ? undefined : e.readyState) === WebSocket.OPEN;
  }
  get lobby() {
    return this.lobbyId;
  }
  switchLobby(e) {
    if (this.ended || (e === this.lobbyId && !this.closed && this.ws)) return;
    this.closed = false;
    $v = false;
    this.lobbyId = e;
    const t = this.ws;
    this.ws = null;
    this.joined = false;
    if (t != null) {
      t.close(1e3, "lobby");
    }
    clearTimeout(this.timer);
    this.retryMs = 1e3;
    this.connect();
  }
  connect() {
    if (this.closed || !isOfficialHost()) return;
    this.on.status("connecting");
    this.url = Ac(this.lobbyId);
    let e;
    try {
      e = new WebSocket(this.url);
    } catch {
      return this.retry();
    }
    this.ws = e;
    e.onopen = () => {
      e.send(JSON.stringify(this.hello()));
    };
    e.onmessage = (t) => {
      var n, o;
      let s;
      try {
        s = JSON.parse(t.data);
      } catch {
        return;
      }
      if (s.t === "status") return ol(s.s);
      switch (s.t) {
        case "welcome":
          this.retryMs = 1e3;
          this.joined = true;
          BG(this.lobbyId);
          this.on.welcome(s.id, s.players, !!s.gm);
          this.on.status("online", s.channel);
          break;
        case "join":
          this.on.join(s.p);
          break;
        case "leave":
          this.on.leave(s.id);
          break;
        case "moves":
          this.on.moves(s.m);
          break;
        case "look":
          this.on.look(s.id, s.look);
          break;
        case "chat":
          this.on.chat(s);
          break;
        case "whisper":
          this.on.whisper(s);
          break;
        case "whisperErr":
          this.on.whisperErr(s.name);
          break;
        case "friends":
          this.on.friends(s.list, s.asks);
          break;
        case "friendAsk":
          this.on.friendAsk(s.name);
          break;
        case "friendNote":
          this.on.friendNote(s.what, s.name);
          break;
        case "chatErr":
          this.on.chatErr(s.e, s.until, s.wait);
          break;
        case "reported":
          this.on.reported(s.ok);
          break;
        case "notice":
          this.on.notice(s.n);
          break;
        case "mail":
          this.on.mail();
          break;
        case "announce":
          this.on.announce(s);
          break;
        case "tradeAsk":
        case "tradeOpen":
        case "tradeOffer":
        case "tradeState":
        case "tradeDone":
        case "tradeEnd":
        case "tradeChat":
          this.on.trade(s);
          break;
        case "profile":
          this.on.profile(s.id, s.p, s.name, s.look);
          break;
        case "emote":
          this.on.emote(s.id, s.e);
          break;
        case "party":
          this.on.party(s.p);
          break;
        case "partyAsk":
          this.on.partyAsk(s.id, s.name);
          break;
        case "partyAskFar":
          if ((o = (n = this.on).partyAskFar) != null) {
            o.call(n, s.name, s.lb);
          }
          break;
        case "partyErr":
          this.on.partyErr(s.why, s.name);
          break;
        case "partyCheck":
          this.on.partyCheck(s.trip, s.ready);
          break;
        case "partyCheckEnd":
          this.on.partyCheckEnd(s.why, s.name);
          break;
        case "partyStart":
          this.on.partyStart(s.trip);
          break;
        case "channels":
          this.on.channels(s.c, s.me);
          break;
        case "hopErr":
          this.on.hopErr(s.e);
          break;
        case "queue":
          this.retryMs = 1e3;
          this.on.status("queue");
          this.on.queue(s.pos, s.total);
          break;
      }
    };
    e.onclose = (t) => {
      if (this.ws === e) {
        this.ws = null;
        this.joined = false;
        this.on.status("offline");
        if (t.code === TY) {
          FC();
        } else {
          if (t.code === RY) {
            ol({ state: "maintenance", at: Date.now() });
          } else {
            if (t.code === qY) {
              J4();
            } else {
              if (t.code === LY) {
                Zw();
              } else {
                if (t.code === zY && this.on.full) {
                  this.closed = true;
                  this.on.full(this.lobbyId);
                } else {
                  if (t.code === DY && this.on.ipLimit) {
                    this.closed = true;
                    this.on.ipLimit(t.reason);
                  } else {
                    this.retry();
                  }
                }
              }
            }
          }
        }
      }
    };
  }
  retry() {
    if (!this.closed) {
      this.on.status("offline");
      clearTimeout(this.timer);
      this.timer = window.setTimeout(() => this.connect(), Ii(this.retryMs));
      this.retryMs = Math.min(3e4, this.retryMs * 2);
    }
  }
  send(e) {
    return this.online ? (this.ws.send(JSON.stringify(e)), true) : false;
  }
  goSolo() {
    if (this.ended) return;
    this.closed = true;
    $v = true;
    clearTimeout(this.timer);
    const e = this.ws;
    this.ws = null;
    this.joined = false;
    if (e != null) {
      e.close(1e3, "solo");
    }
    this.on.status("offline");
  }
  close() {
    this.closed = this.ended = true;
    clearTimeout(this.timer);
    const e = this.ws;
    this.ws = null;
    if (e != null) {
      e.close(1e3);
    }
  }
}
const OG = 200;
const Pr = new Set();
const FG = isTouchDevice ? 1 : 2;
const r$ = isTouchDevice ? 120 : 0;
let Il = 0;
let qm = null;
let yr = { n: 0, t0: 0 };
function l$(a) {
  qm = a;
}
function zG(a) {
  Pr.add(a);
  UA();
}
function UA() {
  for (; Il < FG && Pr.size; ) {
    const a = qm == null ? undefined : qm();
    let e = null,
      t = 1 / 0;
    for (const s of Pr) {
      if (!a) {
        e = s;
        break;
      }
      const dist = Math.hypot(s.x - a.x, s.y - a.y);
      if (dist < t) {
        [t, e] = [dist, s];
      }
    }
    Pr.delete(e);
    if (!yr.n && !Il) {
      yr = { n: 0, t0: performance.now() };
    }
    Il++;
    e.loadLook().finally(() => {
      yr.n++;
      const s = () => {
        Il--;
        if (!Il && !Pr.size && yr.n >= 3) {
          Jo(`avatares ×${yr.n} en ${((performance.now() - yr.t0) / 1e3).toFixed(1)} s`);
        }
        if (!Il && !Pr.size) {
          yr.n = 0;
        }
        UA();
      };
      if (r$) {
        setTimeout(s, r$);
      } else {
        s();
      }
    });
  }
}
class KA {
  constructor(e, t, s, n = OG) {
    __publicField(this, "id");
    __publicField(this, "name");
    __publicField(this, "look");
    __publicField(this, "label");
    __publicField(this, "x");
    __publicField(this, "y");
    __publicField(this, "player", null);
    __publicField(this, "layer");
    __publicField(this, "samples", []);
    __publicField(this, "loadSeq", 0);
    __publicField(this, "gone", false);
    __publicField(this, "pet", null);
    __publicField(this, "petId", null);
    __publicField(this, "delay");
    this.id = e.id;
    this.name = e.name;
    this.look = e.look;
    this.x = e.x;
    this.y = e.y;
    this.layer = t;
    this.label = s;
    this.delay = n;
    this.samples.push({ t: performance.now() - n, x: e.x, y: e.y, f: e.f });
    this.setLook(e.look);
  }
  setLook(e) {
    this.look = e;
    zG(this);
  }
  async loadLook() {
    if (this.gone) return;
    const look = this.look,
      t = ++this.loadSeq;
    let s;
    try {
      const promotion = look.promotion ?? look.job;
      s = await nJ(look.peco ? `${promotion}_peco` : promotion, look, look.equip);
    } catch {
      s = null;
    }
    if (t !== this.loadSeq || this.gone || (this.setPet(look.pet && fg(look.pet) ? look.pet : null), !s))
      return;
    const player = this.player,
      o = new cJ(jobInfo(look.job), s);
    o.x = this.x;
    o.y = this.y;
    if (player) {
      o.facingX = player.facingX;
      o.facingY = player.facingY;
      this.layer.removeChild(player.view);
      player.view.destroy({ children: true });
    } else {
      [o.facingX, o.facingY] = i$(this.samples[this.samples.length - 1].f);
    }
    this.player = o;
    this.layer.addChild(o.view);
  }
  setPet(e) {
    if (e !== this.petId) {
      this.petId = e;
      if (this.pet) {
        this.layer.removeChild(this.pet.view);
        this.pet.destroy();
        this.pet = null;
      }
      if (!(!e || this.gone)) {
        this.pet = new M1(e, this.x, this.y);
        this.layer.addChild(this.pet.view);
      }
    }
  }
  push(e, t, s) {
    this.samples.push({ t: performance.now(), x: e, y: t, f: s });
    if (this.samples.length > 20) {
      this.samples.splice(0, this.samples.length - 20);
    }
  }
  update(e) {
    var f;
    const t = performance.now() - this.delay,
      samples = this.samples;
    for (; samples.length > 2 && samples[1].t <= t; ) samples.shift();
    const n = samples[0],
      o = samples[1] ?? n,
      i = o.t > n.t ? Math.max(0, Math.min(1, (t - n.t) / (o.t - n.t))) : 1,
      r = n.x + (o.x - n.x) * i,
      l = n.y + (o.y - n.y) * i,
      c = r - this.x,
      u = l - this.y;
    this.x = r;
    this.y = l;
    if ((f = this.pet) != null) {
      f.update(e, r, l);
    }
    const player = this.player;
    if (!player) return;
    player.x = r;
    player.y = l;
    const m = Math.hypot(c, u) > 20 * e;
    if (!m) {
      const g = (i < 1 ? n : o).f;
      [player.facingX, player.facingY] = i$(g);
      player.sitting = (g & kY) !== 0;
    }
    player.update(e, m ? c : 0, m ? u : 0);
  }
  destroy() {
    this.gone = true;
    Pr.delete(this);
    this.label.remove();
    this.setPet(null);
    if (this.player) {
      this.layer.removeChild(this.player.view);
      this.player.view.destroy({ children: true });
    }
  }
}
class HG {
  constructor(e, t) {
    __publicField(this, "ws", null);
    __publicField(this, "retryMs", 2e3);
    __publicField(this, "timer", 0);
    __publicField(this, "closed", false);
    this.url = e;
    this.hello = t;
    this.connect();
  }
  connect() {
    const e = sessionToken();
    if (this.closed || !e || !isOfficialHost()) return;
    let t;
    try {
      t = new WebSocket(this.url);
    } catch {
      return this.retry();
    }
    this.ws = t;
    t.onopen = () => {
      this.retryMs = 2e3;
      const { name, look, stage, secs } = this.hello(),
        r = zc();
      t.send(
        JSON.stringify({
          t: "hello",
          v: vY,
          name,
          look,
          x: 0,
          y: 0,
          f: 0,
          token: e,
          key: P1(),
          away: { stage, secs: Math.round(secs) },
          ...(r ? { mkey: r } : {}),
        }),
      );
    };
    t.onmessage = (s) => {
      try {
        const data = JSON.parse(s.data);
        if (data.t === "status") {
          ol(data.s);
        }
      } catch {}
    };
    t.onclose = (s) => {
      if (this.ws === t) {
        this.ws = null;
        if (s.code === RY) {
          ol({ state: "maintenance", at: Date.now() });
        } else {
          if (s.code === LY) {
            Zw();
          } else {
            if (s.code !== TY && s.code !== qY) {
              this.retry();
            }
          }
        }
      }
    };
  }
  retry() {
    if (!this.closed) {
      clearTimeout(this.timer);
      this.timer = window.setTimeout(() => this.connect(), Ii(this.retryMs));
      this.retryMs = Math.min(3e4, this.retryMs * 2);
    }
  }
  close() {
    this.closed = true;
    clearTimeout(this.timer);
    const e = this.ws;
    this.ws = null;
    if (e != null) {
      e.close(1e3);
    }
  }
}
class GG {
  constructor(e, t, s) {
    __publicField(this, "ws", null);
    __publicField(this, "retryMs", 1e3);
    __publicField(this, "timer", 0);
    __publicField(this, "closed", false);
    __publicField(this, "opened", false);
    this.url = e;
    this.hello = t;
    this.on = s;
    this.connect();
  }
  get online() {
    var e;
    return ((e = this.ws) == null ? undefined : e.readyState) === WebSocket.OPEN;
  }
  connect() {
    if (this.closed || !isOfficialHost()) return;
    this.on.status("connecting");
    let e;
    try {
      e = new WebSocket(this.url);
    } catch {
      return this.retry();
    }
    this.ws = e;
    e.onopen = () => {
      this.retryMs = 1e3;
      this.opened = true;
      const t = P1(),
        s = sessionToken();
      e.send(
        JSON.stringify({
          t: "hello",
          v: vY,
          ...this.hello(),
          x: 0,
          y: 0,
          f: 0,
          key: t,
          run: true,
          hm: true,
          ...(s ? { token: s } : {}),
          ...(zc() ? { mkey: zc() } : {}),
        }),
      );
    };
    e.onmessage = (t) => {
      let s;
      try {
        s = JSON.parse(t.data);
      } catch {
        return;
      }
      if (s.t === "status") return ol(s.s);
      if (s.t === "runWelcome") {
        this.on.welcome(s.me, s.host, s.mates);
        this.on.status("online");
      } else {
        if (s.t === "runJoin") {
          this.on.join(s.m);
        } else {
          if (s.t === "runLeave") {
            this.on.leave(s.mid);
          } else {
            if (s.t === "runHost") {
              this.on.host(s.mid);
            } else {
              if (s.t === "run") {
                this.on.data(s.from, s.d);
              } else {
                if (s.t === "chat") {
                  this.on.chat(s);
                } else {
                  if (s.t === "chatErr") {
                    this.on.chatErr(s.e, s.until, s.wait);
                  }
                }
              }
            }
          }
        }
      }
    };
    e.onclose = (t) => {
      if (this.ws === e) {
        this.ws = null;
        this.on.status("offline");
        if (!this.opened && this.url !== Ac()) {
          this.url = Ac();
        }
        if (t.code === RY) {
          ol({ state: "maintenance", at: Date.now() });
        } else {
          if (t.code === LY) {
            Zw();
          } else {
            if (t.code !== TY) {
              this.retry();
            }
          }
        }
      }
    };
  }
  retry() {
    if (!this.closed) {
      clearTimeout(this.timer);
      this.timer = window.setTimeout(() => this.connect(), Ii(this.retryMs));
      this.retryMs = Math.min(1e4, this.retryMs * 2);
    }
  }
  send(e) {
    return this.online ? (this.ws.send(JSON.stringify({ t: "run", d: e })), true) : false;
  }
  say(e) {
    return this.online ? (this.ws.send(JSON.stringify({ t: "chat", ch: "party", text: e })), true) : false;
  }
  close() {
    this.closed = true;
    clearTimeout(this.timer);
    const e = this.ws;
    this.ws = null;
    if (e != null) {
      e.close(1e3);
    }
  }
}
function VA(a, e, t) {
  return a === "guest"
    ? translate("Para escribir en el chat necesitas una cuenta: créala desde la selección de personaje.")
    : a === "muted"
      ? e
        ? translate("Estás silenciado en el chat hasta el {date}.", {
            date: new Date(e).toLocaleString(ZY(), { dateStyle: "medium", timeStyle: "short" }),
          })
        : translate("Estás silenciado en el chat.")
      : a === "repeat"
        ? translate("Ya has enviado ese mensaje hace poco.")
        : a === "spam"
          ? translate("Silenciado por spam: podrás volver a escribir en {n} min.", {
              n: Math.max(1, Math.ceil(((e ?? 0) - Date.now()) / 6e4)),
            })
          : t
            ? translate("Escribes demasiado rápido: espera {n} s.", { n: Math.ceil(t / 1e3) })
            : translate("Escribes demasiado rápido. Espera un momento.");
}

export { $0, Ac, DG, Ev, GG, Gd, HG, KA, NG, VA, hu, ko, l$, n$, o$, s$ };
