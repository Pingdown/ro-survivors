import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { fg } from "../pets/pets.js";
import { KR, UR } from "../seguranca/caixa-preta.js";
import { Xi, confirmDialog, hidePanel, npcDialog, od } from "../interface/escolha-de-cartas.js";
import { loggedAccount, nT } from "../rede/servidor.js";
import { inputAxes } from "../seguranca/entrada-confiavel.js";
import { M2, av, ro } from "../interface/janelas.js";
import { _T, qT } from "../interface/navegacao-wiki-torre.js";
import { IT } from "../fases/teleportes.js";
import { M1 } from "../pets/falas.js";
import { sG } from "../interface/slots-de-personagem.js";
import { Sv, iG, mG } from "./chat.js";
import { $0, Ev, Gd, KA, NG, VA, hu, ko, l$, n$, o$, s$ } from "./conexao.js";
import { KG } from "./grupo.js";
import { XG } from "./amigos.js";
import { QG, Ru } from "../interface/inspecionar.js";
import {
  A0,
  C0,
  T0,
  aU,
  b$,
  cU,
  dU,
  g$,
  hU,
  iU,
  lU,
  markGuestLabel,
  p$,
  pU,
  rU,
  tU,
  u$,
  uU,
  y$,
} from "./troca.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { SY, _Y, yY } from "../i18n/nomes-de-itens.zh.js";
import { IY } from "../config/preferencias.js";
import { TILE, assets, audio } from "../motor/recursos.js";
import { JY, XY, cameraRig } from "../motor/camera.js";
import { translate } from "../i18n/traducao.js";
import { isTouchDevice, oX } from "../motor/controle-por-toque.js";
import { Er, rX } from "../motor/cena.js";
import { SheetSprite } from "../motor/sprite-animado.js";
import { lO } from "../dados/fases-e-save.js";
import { cJ } from "../entidades/atores.js";
import { fxTexture } from "../dados/atributos.js";

class mU {
  constructor(e, t, s, n, o) {
    __publicField(this, "world3d");
    __publicField(this, "map");
    __publicField(this, "entityLayer", new Container());
    __publicField(this, "player");
    __publicField(this, "walk");
    __publicField(this, "ambient");
    __publicField(this, "npcs", []);
    __publicField(this, "center");
    __publicField(this, "keys", new Set());
    __publicField(this, "touchMove", { x: 0, y: 0 });
    __publicField(this, "ui", document.getElementById("lobby-ui"));
    __publicField(this, "prompt", document.getElementById("lobby-prompt"));
    __publicField(this, "nameLabel");
    __publicField(this, "near", null);
    __publicField(this, "lastFrame", performance.now());
    __publicField(this, "cleanup", []);
    __publicField(this, "classDef");
    __publicField(this, "mouse", null);
    __publicField(this, "isRotating", () => false);
    __publicField(this, "movePath", null);
    __publicField(this, "talkTo", null);
    __publicField(this, "net", null);
    __publicField(this, "others", new Map());
    __publicField(this, "sendIn", 0);
    __publicField(this, "lastSent", "");
    __publicField(this, "look", null);
    __publicField(this, "profile", null);
    __publicField(this, "menu", null);
    __publicField(this, "inspecting", null);
    __publicField(this, "guests", new Set());
    __publicField(this, "trade", null);
    __publicField(this, "tradeAsk", null);
    __publicField(this, "party", null);
    __publicField(this, "partyAsk", false);
    __publicField(this, "tripAsk", false);
    __publicField(this, "mailHook", null);
    __publicField(this, "partyHooks", null);
    __publicField(this, "channel", 0);
    __publicField(this, "onlineEl", document.getElementById("lobby-online"));
    __publicField(this, "channelList", null);
    __publicField(this, "channelsIn", 0);
    __publicField(this, "status", "offline");
    __publicField(this, "myId", -1);
    __publicField(this, "chat", null);
    __publicField(this, "friends", null);
    __publicField(this, "bubbles", new Map());
    __publicField(this, "emotes", []);
    __publicField(this, "pet", null);
    __publicField(this, "petId", null);
    __publicField(this, "picking", false);
    __publicField(this, "ipLimitHook", null);
    __publicField(this, "fullTimer", 0);
    __publicField(this, "farJoin", "");
    __publicField(this, "farWaiting", false);
    __publicField(this, "labelSize", new Map());
    this.map = e;
    this.classDef = t;
    this.world3d = new rX(e, document.getElementById("stage"));
    UR("plaza", t.id, this.world3d);
    this.ambient = new _T(e);
    this.walk = e.walk ? new IT(e.walk.w, e.walk.h, e.walk.mask) : null;
    const i = TILE / e.zoom,
      [r, l] = e.center ?? [g$.roX, g$.roZ];
    if (
      ((this.center = { x: ((e.width * e.zoom) / 2 + r) * i, y: ((e.height * e.zoom) / 2 - l) * i }),
      e.center)
    ) {
      const atmos = this.world3d.atmos;
      atmos.edgeFog.value.set(e.width * TILE, e.height * TILE, dU * TILE);
      const value = atmos.fogColor.value;
      this.world3d.renderer.setClearColor(
        ((Math.round(value.x * 255) << 16) | (Math.round(value.y * 255) << 8) | Math.round(value.z * 255)) >>>
          0,
      );
    }
    this.entityLayer.sortableChildren = true;
    this.player = new cJ(t, s);
    [this.player.x, this.player.y] = this.spot(0, 330);
    this.player.facingY = -1;
    this.entityLayer.addChild(this.player.view);
    l$(() => this.player);
    this.nameLabel = this.addLabel(n, "lobby-name self");
    loggedAccount();
    this.ui.classList.remove("hidden");
    this.bindInput();
    this.bindPad();
    if (!isTouchDevice) {
      this.mouse = new qT(o.canvas, this.world3d, o.stage, {
        moveTo: (c, u) => this.moveTo(c, u),
        pick: (c, u) => this.pickPlayer(c, u),
        rotating: () => this.isRotating(),
      });
    }
    cameraRig.targetZoom = Math.max(cameraRig.targetZoom, 0.3);
    audio.music("prontera");
    this.warpFx(this.player.x, this.player.y);
  }
  spot(e, t) {
    const s = this.center.x + e,
      n = this.center.y + t;
    return this.walk ? this.walk.nearestWalkable(s, n) : [s, n];
  }
  addLabel(e, t) {
    const div = document.createElement("div");
    div.className = t;
    div.textContent = e;
    document.getElementById("lobby-labels").appendChild(div);
    return div;
  }
  addNpc(e, t, s, n, o, i, r, l) {
    if (!assets.sheetInfo(t)) {
      console.warn(`Sprite no extraído: ${t}`);
      return;
    }
    const [c, u] = this.spot(o, i),
      container = new Container(),
      m = Er(new Graphics().ellipse(0, 0, 16, 6).fill({ color: 0, alpha: 0.35 }), "shadow", 0, 0.4),
      sheetSprite = new SheetSprite(assets.sheet(t), "idle");
    sheetSprite.dir = r;
    container.addChild(m, sheetSprite);
    container.position.set(c, u);
    container.zIndex = u;
    this.entityLayer.addChild(container);
    const dirs = sheetSprite.sheet.action("idle").dirs,
      y = dirs[r % dirs.length].map((b) => b.defaultAnchor.y * b.frame.height).sort((b, v) => b - v),
      p = y[y.length >> 1];
    this.npcs.push({
      id: e,
      name: s,
      action: n,
      x: c,
      y: u,
      view: container,
      label: this.addLabel(s, "lobby-name npc"),
      top: p,
      onTalk: l,
    });
  }
  addAvatarNpc(e, t, s, n, o, i, r, l, c) {
    const [u, h] = this.spot(i, r),
      m = new cJ(t, s);
    m.x = u;
    m.y = h;
    [m.facingX, m.facingY] = pU[l & 7];
    m.update(0, 0, 0);
    this.entityLayer.addChild(m.view);
    this.npcs.push({
      id: e,
      name: n,
      action: o,
      x: u,
      y: h,
      view: m.view,
      label: this.addLabel(n, "lobby-name npc"),
      top: A0,
      onTalk: c,
      avatar: m,
    });
  }
  setNpcAlert(e, t) {
    var o, i;
    const el = (o = this.npcs.find((npc) => npc.id === e)) == null ? undefined : o.label;
    if (!el || ((i = el.querySelector(".npc-alert")) == null || i.remove(), !t)) return;
    const span = document.createElement("span");
    span.className = "npc-alert";
    el.append(span);
    sG(0).then((r) => r && span.append(r));
  }
  setPet(e) {
    if (e && !fg(e)) {
      e = null;
    }
    if (e !== this.petId) {
      this.petId = e;
      if (this.pet) {
        this.entityLayer.removeChild(this.pet.view);
        this.pet.destroy();
        this.pet = null;
      }
      if (e) {
        this.pet = new M1(e, this.player.x, this.player.y);
        this.entityLayer.addChild(this.pet.view);
      }
    }
  }
  setAvatar(e, t, s) {
    var i, r;
    const player = this.player,
      o = new cJ(this.classDef, e);
    o.x = player.x;
    o.y = player.y;
    o.facingX = player.facingX;
    o.facingY = player.facingY;
    this.entityLayer.removeChild(player.view);
    player.view.destroy({ children: true });
    this.player = o;
    this.entityLayer.addChild(o.view);
    if (t) {
      this.look = t;
      if ((i = this.net) != null) {
        i.send({ t: "look", look: t });
      }
    }
    if (s) {
      this.profile = s;
      if ((r = this.net) != null) {
        r.send({ t: "profile", p: s });
      }
    }
  }
  goOnline(e, t, s) {
    this.look = t;
    this.profile = s;
    const n = () => this.player;
    this.net = new NG(
      () => ({ name: e, look: this.look, x: n().x, y: n().y, f: Ev(n().facingX, n().facingY, n().sitting) }),
      {
        status: (o, i) => this.showStatus(o, i),
        welcome: (o, i, r) => {
          var el, c, u;
          this.myId = o;
          if ((el = this.nameLabel) != null) {
            el.classList.toggle("gm", r);
          }
          this.clearOthers();
          for (const h of i) this.addOther(h);
          this.lastSent = "";
          if (this.profile) {
            if ((c = this.net) != null) {
              c.send({ t: "profile", p: this.profile });
            }
          }
          if (this.farJoin) {
            if ((u = this.net) != null) {
              u.send({ t: "partyJoinFar", name: this.farJoin });
            }
            this.farJoin = "";
            this.farWaiting = true;
          }
        },
        join: (o) => {
          var i;
          if ((i = this.others.get(o.id)) != null) {
            i.destroy();
          }
          this.addOther(o);
          this.warpFx(o.x, o.y);
          this.showStatus("online");
        },
        leave: (o) => {
          var r;
          if (((r = this.menu) == null ? undefined : r.id) === o) {
            this.closeMenu();
          }
          const i = this.others.get(o);
          if (i) {
            this.warpFx(i.x, i.y);
          }
          if (i != null) {
            i.destroy();
          }
          this.others.delete(o);
          this.showStatus("online");
        },
        moves: (o) => {
          var i;
          for (const [r, l, c, u] of o) {
            if ((i = this.others.get(r)) != null) {
              i.push(l, c, u);
            }
          }
        },
        look: (o, i) => {
          var r;
          return void ((r = this.others.get(o)) == null ? undefined : r.setLook(i));
        },
        chat: (o) => {
          var r;
          const i = C0(o.text);
          if ((r = this.chat) != null) {
            r.add(o.ch, o.name, i, o.id === this.myId, o.id, o.c, o.gm, o.links);
          }
          if ((o.ch === "local" && Sv("local")) || o.ch === "party") {
            this.bubble(o.id, iG(i, o.links), o.ch === "party");
          }
        },
        whisper: (o) => {
          var i;
          return (i = this.chat) == null
            ? undefined
            : i.whisper(o.out, o.name, C0(o.text), o.id, o.c, o.gm, o.links);
        },
        whisperErr: (o) => {
          var i;
          return (i = this.chat) == null ? undefined : i.whisperFailed(o);
        },
        friends: (o, i) => {
          var r;
          return (r = this.friends) == null ? undefined : r.set(o, i);
        },
        friendAsk: (o) => {
          var r;
          const i = o.replace(/[&<>"]/g, "");
          if ((r = this.chat) != null) {
            r.system(translate("{name} quiere ser tu amigo.", { name: i }));
          }
          npcDialog(translate("Amigos"), translate("<b>{name}</b> quiere ser tu amigo.", { name: i }), [
            {
              label: translate("Rechazar"),
              run: () => {
                var l;
                return (l = this.net) == null ? undefined : l.send({ t: "friendReply", name: o, ok: false });
              },
            },
            {
              label: translate("Aceptar"),
              primary: true,
              run: () => {
                var l;
                return (l = this.net) == null ? undefined : l.send({ t: "friendReply", name: o, ok: true });
              },
            },
          ]);
        },
        friendNote: (o, i) => {
          var l, c;
          const r = lU(o, i ?? "");
          if ((l = this.chat) != null) {
            l.system(r);
          }
          if ((c = this.friends) != null) {
            c.note(r);
          }
        },
        reported: (o) => {
          var i;
          return (i = this.chat) == null
            ? undefined
            : i.system(
                o
                  ? translate("Denuncia enviada. La revisaremos, gracias por avisar.")
                  : translate("Ya has denunciado a este jugador hace poco."),
              );
        },
        chatErr: (o, i, r) => {
          var l;
          return (l = this.chat) == null ? undefined : l.system(VA(o, i, r));
        },
        notice: (o) => iU(o, this.chat),
        mail: () => {
          var o, i;
          if ((o = this.chat) != null) {
            o.system(translate("Te ha llegado una carta: pásate por el Cartero de la plaza."));
          }
          if ((i = this.mailHook) != null) {
            i.call(this);
          }
        },
        announce: (o) => {
          var i;
          return (i = this.chat) == null ? undefined : i.announce(rU(o));
        },
        emote: (o, i) => this.showEmote(o, i),
        trade: (o) => this.onTrade(o),
        party: (o) => {
          var r, l, c, u, h, m, f;
          const i = (r = this.party) == null ? undefined : r.inParty;
          if (
            ((l = this.party) == null || l.set(o),
            (u = (c = this.partyHooks) == null ? undefined : c.view) == null || u.call(c, o),
            (h = this.chat) == null || h.setParty(!!o),
            this.tagParty(),
            o ? (this.farWaiting = false) : i && this.offerHome(),
            o && !i)
          ) {
            if ((m = this.chat) != null) {
              m.system(translate("Estás en un grupo. Escribe en el canal Grupo para hablar con él."));
            }
            const g = (f = this.party) == null ? undefined : f.leaderElsewhere;
            if (g) {
              npcDialog(
                translate("Grupo"),
                translate("El líder del grupo está en el canal {c}. ¿Vas con él?", { c: g }),
                [
                  { label: translate("Quedarme"), run: () => {} },
                  { label: translate("Ir al canal {c}", { c: g }), primary: true, run: () => this.hop(g) },
                ],
              );
            }
          }
        },
        partyAsk: (o, i) => {
          this.partyAsk = true;
          npcDialog(
            translate("Grupo"),
            translate("<b>{name}</b> te invita a su grupo.", { name: i.replace(/[&<>"]/g, "") }),
            [
              { label: translate("Rechazar"), run: () => this.replyParty(false) },
              { label: translate("Aceptar"), primary: true, run: () => this.replyParty(true) },
            ],
          );
        },
        partyAskFar: (o, i) => {
          const r = o.replace(/[&<>"]/g, "");
          npcDialog(
            translate("Grupo"),
            translate(
              "<b>{name}</b> te invita a su grupo en <b>{l}</b>. Si aceptas, te cambias a {l}; al salir del grupo podrás volver.",
              { name: r, l: ko(i) },
            ),
            [
              {
                label: translate("Rechazar"),
                run: () => {
                  var l;
                  return (l = this.net) == null
                    ? undefined
                    : l.send({ t: "partyReplyFar", name: o, ok: false });
                },
              },
              { label: translate("Aceptar"), primary: true, run: () => this.acceptFar(o, i) },
            ],
          );
        },
        partyErr: (o, i) => {
          if (this.farWaiting && (o === "timeout" || o === "gone" || o === "full")) {
            this.farWaiting = false;
            this.onPartyErr(o, i);
            return this.offerHome();
          }
          this.onPartyErr(o, i);
        },
        partyCheck: (o, i) => this.onPartyCheck(o, i),
        partyCheckEnd: (o, i) => this.onPartyCheckEnd(o, i),
        partyStart: (o) => {
          var i, r;
          if ((i = this.party) != null) {
            i.setCheck(null);
          }
          this.closeTripAsk();
          if ((r = this.partyHooks) != null) {
            r.start(o);
          }
        },
        profile: (o, i, r, l) => {
          var h;
          if (o !== this.inspecting) return;
          this.inspecting = null;
          const c = this.others.get(o),
            u = c ? { name: c.name, look: c.look } : r && l ? { name: r, look: l } : null;
          if (i && u) {
            QG(u.name, u.look, i);
          } else {
            if ((h = this.chat) != null) {
              h.system(translate("No se puede inspeccionar a ese jugador ahora."));
            }
          }
        },
        channels: (o, i) => this.renderChannels(o, i),
        hopErr: (o) => {
          var i;
          return (i = this.chat) == null
            ? undefined
            : i.system(
                o === "full"
                  ? translate("Ese canal está lleno.")
                  : translate("Espera un momento antes de cambiar otra vez de canal."),
              );
        },
        queue: (o, i) => {
          this.onlineEl.textContent = translate("Plaza llena · en la cola: {p} de {n}", { p: o, n: i });
        },
        full: (o) => {
          var i;
          if ((i = this.chat) != null) {
            i.system(translate("{l} está lleno: elige otro lobby.", { l: ko(o) }));
          }
          this.pickLobby();
        },
        ipLimit: (o) => {
          var i;
          return (i = this.ipLimitHook) == null ? undefined : i.call(this, o);
        },
      },
      $0() ? 0 : hu(),
    );
    if ($0()) {
      this.showStatus("offline");
    } else {
      if (!hu()) {
        this.pickLobby();
      }
    }
    this.party = new KG({
      leave: () =>
        confirmDialog(translate("Grupo"), translate("¿Salir del grupo?"), translate("Salir"), () => {
          var o;
          return (o = this.net) == null ? undefined : o.send({ t: "partyLeave" });
        }),
      kick: (o) => {
        var i;
        return (i = this.net) == null ? undefined : i.send({ t: "partyKick", mid: o });
      },
      lead: (o) => {
        var i;
        return (i = this.net) == null ? undefined : i.send({ t: "partyLead", mid: o });
      },
      cancelTrip: () => {
        var o;
        return (o = this.net) == null ? undefined : o.send({ t: "partyReady", ok: false });
      },
      hop: (o) => this.hop(o),
    });
    this.chat = new mG({
      send: (o, i, r) => {
        var l;
        return !!(
          (l = this.net) != null &&
          l.send(r ? { t: "chat", ch: o, text: i, links: r } : { t: "chat", ch: o, text: i })
        );
      },
      whisper: (o, i, r) => {
        var l;
        return !!(
          (l = this.net) != null &&
          l.send(r ? { t: "whisper", to: o, text: i, links: r } : { t: "whisper", to: o, text: i })
        );
      },
      emote: (o) => {
        var i;
        return (
          ((i = this.net) == null ? undefined : i.send({ t: "emote", e: o })) || this.showEmote(this.myId, o)
        );
      },
      command: (o) => this.command(o),
      onFocus: () => this.keys.clear(),
      pick: (o, i, r, l, c) => this.openMenu({ id: o, name: i, channel: r }, { x: l, y: c }),
      setLang: (o, i) => {
        var r;
        return (r = this.net) == null ? undefined : r.send({ t: "chatLang", ch: o, on: i });
      },
    });
    this.friends = new XG(
      {
        add: (o) => {
          var i, r;
          if (
            !(((i = this.net) != null && i.send({ t: "friendAdd", name: o })) || (r = this.friends) == null)
          ) {
            r.note(translate("Sin conexión."));
          }
        },
        reply: (o, i) => {
          var r;
          return (r = this.net) == null ? undefined : r.send({ t: "friendReply", name: o, ok: i });
        },
        inviteFar: (o) => {
          var i, r, l;
          if (!((i = this.net) != null && i.send({ t: "partyInviteFar", name: o })))
            return (r = this.friends) == null ? undefined : r.note(translate("Sin conexión."));
          if ((l = this.chat) != null) {
            l.system(translate("Has invitado a {name} al grupo. Esperando respuesta…", { name: o }));
          }
        },
        remove: (o) => {
          var i;
          return (i = this.net) == null ? undefined : i.send({ t: "friendRemove", name: o });
        },
        menu: (o, i, r, l, c, u) => this.openMenu({ id: o, name: i, channel: r }, { x: l, y: c }, u),
        closeMenu: () => this.closeMenu(),
      },
      () => this.channel,
    );
    this.onlineEl.onclick = () =>
      this.status === "online"
        ? this.toggleChannels()
        : this.status !== "connecting"
          ? void this.pickLobby()
          : undefined;
  }
  async pickLobby() {
    if (this.picking || !this.net) return;
    this.picking = true;
    clearTimeout(this.fullTimer);
    const e = await o$(0);
    await od();
    this.picking = false;
    const net = this.net;
    if (!net) return;
    if (!(e != null && e.length)) return net.switchLobby(hu() || s$() || 1);
    const s = e.filter((i) => i.up && i.state !== "full");
    if (!s.length) return this.allFull();
    if (e.length === 1) return net.switchLobby(s[0].id);
    const n = hu() || s$(),
      o = e
        .map((i) => {
          const state = i.up ? i.state : "full",
            l = i.up
              ? state === "full"
                ? translate("Lleno")
                : state === "crowded"
                  ? translate("Concurrido")
                  : translate("Normal")
              : translate("Sin respuesta");
          return `<button class="${["ch-row", "lb", state === "full" ? "full" : "", i.id === n ? "me" : ""].filter(Boolean).join(" ")}" data-lb="${i.id}"${state === "full" ? " disabled" : ""}><b>${ko(i.id)}</b><small class="${state}">${l}</small>${i.id === n ? `<em>${translate("La última vez")}</em>` : ""}</button>`;
        })
        .join("");
    npcDialog(
      translate("Elige un lobby"),
      `<p>${translate("Cada lobby tiene su plaza, sus canales y su chat. Tus amigos y la Endless Tower son los mismos en todos.")}</p><div class="lb-pick">${o}</div>`,
      [{ label: translate("Solo lobby"), run: () => this.goSolo() }],
    );
    for (const i of document.querySelectorAll("#npc-text [data-lb]"))
      i.onclick = () => {
        var r;
        hidePanel("npc-dialog");
        if ((r = this.net) != null) {
          r.switchLobby(Number(i.dataset.lb));
        }
      };
  }
  acceptFar(e, t) {
    var n;
    const net = this.net;
    if (net) {
      if ((n = this.party) != null && n.inParty) {
        net.send({ t: "partyLeave" });
      }
      if (!n$() && net.lobby !== t) {
        Gd(net.lobby);
      }
      this.farJoin = e;
      if (net.lobby === t) {
        net.send({ t: "partyJoinFar", name: e });
        this.farJoin = "";
        this.farWaiting = true;
      } else {
        net.switchLobby(t);
      }
    }
  }
  offerHome() {
    if (this.farJoin || this.farWaiting) return;
    const e = n$();
    if (!e || !this.net || e === this.net.lobby) return Gd(0);
    npcDialog(
      translate("Grupo"),
      translate("Ya no estás en el grupo. ¿Vuelves a <b>{l}</b>, tu lobby de antes?", { l: ko(e) }),
      [
        { label: translate("Quedarme aquí"), run: () => Gd(0) },
        {
          label: translate("Volver a {l}", { l: ko(e) }),
          primary: true,
          run: () => {
            var t;
            Gd(0);
            if ((t = this.net) != null) {
              t.switchLobby(e);
            }
          },
        },
      ],
    );
  }
  allFull() {
    this.showStatus("full");
    clearTimeout(this.fullTimer);
    this.fullTimer = window.setTimeout(() => void this.pickLobby(), 6e4);
  }
  hop(e) {
    var t, s;
    this.closeChannels();
    if (e !== this.channel) {
      if (!(((t = this.net) != null && t.send({ t: "hop", n: e })) || (s = this.chat) == null)) {
        s.system(translate("Sin conexión."));
      }
    }
  }
  toggleChannels() {
    var t;
    if (this.channelList) return this.closeChannels();
    if (!((t = this.net) != null && t.send({ t: "channels" }))) return;
    const div = document.createElement("div");
    div.id = "channel-list";
    div.innerHTML = `<div class="ch-head">${translate("Lobbies")}</div><div class="ch-lobbies"></div><div class="ch-head">${translate("Canales")}</div><div class="ch-rows"><small>${translate("Cargando…")}</small></div><button class="ch-row lb solo" data-solo><b>${translate("Solo lobby")}</b><small>${translate("Sin conexión")}</small></button>`;
    div.onclick = (ev) => {
      if ((ev.stopPropagation(), ev.target.closest("[data-solo]"))) return this.goSolo();
      const el = ev.target.closest("[data-lb]");
      if (el && !el.classList.contains("full") && !el.classList.contains("me"))
        return this.switchLobby(Number(el.dataset.lb));
      const el2 = ev.target.closest("[data-ch]");
      if (el2 && !el2.classList.contains("full")) {
        this.hop(Number(el2.dataset.ch));
      }
    };
    document.getElementById("lobby-place").append(div);
    this.channelList = div;
    this.channelsIn = 3;
    o$(0).then((s) => this.renderLobbies(div, s ?? []));
  }
  renderLobbies(el, t) {
    var o, i;
    const el2 = el.querySelector(".ch-lobbies");
    if (!el2 || this.channelList !== el) return;
    if (t.length < 2) {
      if ((o = el2.previousElementSibling) != null) {
        o.remove();
      }
      return el2.remove();
    }
    const n = (i = this.net) == null ? undefined : i.lobby;
    el2.innerHTML = t
      .map((r) => {
        const state = r.up ? r.state : "full",
          c =
            r.id === n
              ? translate("Estás aquí")
              : r.up
                ? state === "full"
                  ? translate("Lleno")
                  : state === "crowded"
                    ? translate("Concurrido")
                    : translate("Normal")
                : translate("Sin respuesta");
        return `<button class="${["ch-row", "lb", r.id === n ? "me" : "", state === "full" && r.id !== n ? "full" : ""].filter(Boolean).join(" ")}" data-lb="${r.id}"><b>${ko(r.id)}</b><small class="${state}">${c}</small></button>`;
      })
      .join("");
  }
  goSolo() {
    var s;
    const net = this.net;
    if (!net) return;
    this.closeChannels();
    const t = () => {
      var n, o, i, r, l, c;
      if ((n = this.party) != null && n.inParty) {
        net.send({ t: "partyLeave" });
      }
      Gd(0);
      this.farJoin = "";
      this.farWaiting = false;
      clearTimeout(this.fullTimer);
      net.goSolo();
      if ((o = this.party) != null) {
        o.set(null);
      }
      if ((r = (i = this.partyHooks) == null ? undefined : i.view) != null) {
        r.call(i, null);
      }
      if ((l = this.chat) != null) {
        l.setParty(false);
      }
      this.tagParty();
      if ((c = this.chat) != null) {
        c.system(
          translate("Juegas solo: has salido del lobby. Toca el cartel de arriba para volver a entrar."),
        );
      }
    };
    if (!((s = this.party) != null && s.inParty)) return t();
    confirmDialog(
      translate("Solo lobby"),
      translate("Si juegas solo, sales del grupo."),
      translate("Solo lobby"),
      t,
    );
  }
  switchLobby(e) {
    var s;
    this.closeChannels();
    const t = () => {
      var n, o, i;
      if ((n = this.party) != null && n.inParty) {
        if ((o = this.net) != null) {
          o.send({ t: "partyLeave" });
        }
      }
      if ((i = this.net) != null) {
        i.switchLobby(e);
      }
    };
    if (!((s = this.party) != null && s.inParty)) return t();
    confirmDialog(
      translate("Cambiar de lobby"),
      translate("Tu grupo es de este lobby: si te vas a <b>{l}</b>, sales del grupo.", { l: ko(e) }),
      translate("Cambiar de lobby"),
      t,
    );
  }
  closeChannels() {
    var e;
    if ((e = this.channelList) != null) {
      e.remove();
    }
    this.channelList = null;
  }
  renderChannels(e, t) {
    var el, i;
    const el2 = (el = this.channelList) == null ? undefined : el.querySelector(".ch-rows");
    if (!el2) return;
    const set = new Set(
      ((i = this.party) == null
        ? undefined
        : i.members.filter((member) => member.online).map((member) => member.channel)) ?? [],
    );
    el2.innerHTML = e
      .map(([r, l]) => {
        const c = SY(r),
          u = l >= c && !set.has(r),
          h = ["ch-row", r === t ? "me" : "", u ? "full" : ""].filter(Boolean).join(" "),
          m = Math.min(100, Math.round((l / c) * 100)),
          f =
            r === t
              ? translate("Estás aquí")
              : set.has(r)
                ? translate("Tu grupo")
                : l
                  ? ""
                  : translate("Vacío");
        return `<button class="${h}" data-ch="${r}"><b>${translate("Canal {c}", { c: r })}</b><span class="ch-bar"><i style="width:${m}%"></i></span><small>${l}/${c}</small>${f ? `<em>${f}</em>` : ""}</button>`;
      })
      .join("");
  }
  warpFx(e, t) {
    const s = fxTexture("tex_ring_blue"),
      n = TILE / 2;
    if (s) {
      const i = { texture: s, duration: 1400, animation: 1, rotate: true, fade: true };
      this.world3d.addCylinder(e, t, {
        ...i,
        bottom: 1.2 * n,
        top: 1.3 * n,
        height: 4.2 * n,
        alpha: 1,
        color: [0.45, 0.65, 1],
      });
      this.world3d.addCylinder(e, t, {
        ...i,
        bottom: 0.8 * n,
        top: 1 * n,
        height: 5 * n,
        delay: 150,
        alpha: 1,
        color: [0.6, 0.8, 1],
      });
      this.world3d.addCylinder(e, t, {
        ...i,
        bottom: 0.45 * n,
        top: 0.6 * n,
        height: 5.6 * n,
        delay: 300,
        alpha: 0.9,
        color: [0.85, 0.95, 1],
      });
    }
    const o = 0.6 * Math.max(0, 1 - Math.hypot(e - this.player.x, t - this.player.y) / 1400);
    if (o > 0.05) {
      audio.play("ef_teleportation", o, 3);
    }
  }
  showEmote(e, t) {
    var o;
    const player = e === this.myId ? this.player : (o = this.others.get(e)) == null ? undefined : o.player;
    if (!player) return;
    for (const emote of this.emotes) {
      if (emote.parent === player.view) {
        emote.destroy();
      }
    }
    const sheetSprite = new SheetSprite(assets.sheet("fx_emotion"), "a" + t);
    sheetSprite.loop = false;
    sheetSprite.y = uU;
    player.view.addChild(sheetSprite);
    this.emotes.push(sheetSprite);
  }
  bubble(e, t, s = false) {
    let n = this.bubbles.get(e);
    if (!n) {
      this.bubbles.set(e, (n = { el: this.addLabel("", "chat-bubble"), until: 0 }));
    }
    n.el.classList.toggle("party", s);
    n.el.textContent = t;
    n.until = performance.now() + 5e3 + t.length * 60;
  }
  playerAt(e, t) {
    let s = null,
      n = -1 / 0;
    for (const o of this.others.values()) {
      if (!o.player) continue;
      const i = this.world3d.project(o.x, o.y),
        r = this.world3d.project(o.x, o.y, this.world3d.spriteLift(A0)),
        l = i.y - r.y;
      if (!(l <= 0)) {
        if (Math.abs(e - i.x) < l * 0.32 && t > r.y && t < i.y + l * 0.08 && i.y > n) {
          s = o;
          n = i.y;
        }
      }
    }
    return s;
  }
  pickPlayer(e, t) {
    if (this.menuOpen()) return false;
    this.closeChannels();
    const s = this.playerAt(e, t);
    return s
      ? (this.openMenu({ id: s.id, name: s.name, channel: this.channel }), true)
      : (this.closeMenu(), false);
  }
  openMenu(e, t, s) {
    var f, g, y;
    this.closeMenu();
    this.closeChannels();
    const div = document.createElement("div");
    div.className = "player-menu";
    div.id = "player-menu";
    const bold = document.createElement("b");
    bold.textContent = e.name;
    const button = document.createElement("button");
    button.className = "ro-btn small";
    button.textContent = translate("Inspeccionar");
    button.onclick = () => {
      var p, b;
      if ((this.closeMenu(), !((p = this.net) != null && p.online)))
        return (b = this.chat) == null ? undefined : b.system(translate("Sin conexión."));
      this.inspecting = e.id;
      this.net.send({ t: "inspect", id: e.id });
    };
    const button2 = document.createElement("button");
    button2.className = "ro-btn small";
    button2.textContent = translate("Comerciar");
    button2.onclick = () => {
      var p, b, v;
      if ((this.closeMenu(), !((p = this.net) != null && p.online)))
        return (b = this.chat) == null ? undefined : b.system(translate("Sin conexión."));
      if (!this.trade) {
        this.net.send({ t: "tradeReq", id: e.id });
        if ((v = this.chat) != null) {
          v.system(translate("Has pedido comerciar a {name}. Esperando respuesta…", { name: e.name }));
        }
      }
    };
    const button3 = document.createElement("button");
    button3.className = "ro-btn small";
    button3.textContent = translate("Denunciar");
    button3.onclick = () => {
      this.closeMenu();
      this.askReport(e.id, e.name);
    };
    const button4 = document.createElement("button");
    button4.className = "ro-btn small";
    button4.textContent = translate("Susurrar");
    button4.onclick = () => {
      var p;
      this.closeMenu();
      hidePanel("friends");
      if ((p = this.chat) != null) {
        p.whisperTo(e.name);
      }
    };
    const u = !loggedAccount(),
      h = this.guests.has(e.id);
    button4.disabled = u;
    button2.disabled = u || h;
    const button5 = document.createElement("button");
    if (
      ((button5.className = "ro-btn small"),
      (button5.textContent = translate("Añadir amigo")),
      (button5.disabled = u || h),
      (button5.onclick = () => {
        var p, b;
        this.closeMenu();
        if (
          !(((p = this.net) != null && p.send({ t: "friendAdd", name: e.name })) || (b = this.chat) == null)
        ) {
          b.system(translate("Sin conexión."));
        }
      }),
      div.append(
        bold,
        button,
        button4,
        ...((f = this.friends) != null && f.has(e.name) ? [] : [button5]),
        button2,
        button3,
      ),
      e.channel && e.channel !== this.channel)
    ) {
      const button6 = document.createElement("button");
      button6.className = "ro-btn small";
      button6.textContent = translate("Ir al canal {c}", { c: e.channel });
      button6.onclick = () => {
        this.closeMenu();
        this.hop(e.channel);
      };
      div.append(button6);
    }
    if (!((g = this.party) != null && g.has(e.id)) && (y = this.party) != null && y.canInvite) {
      const button6 = document.createElement("button");
      button6.className = "ro-btn small";
      button6.textContent = translate("Invitar al grupo");
      button6.disabled = u || h;
      button6.onclick = () => {
        var b, v, x;
        if ((this.closeMenu(), !((b = this.net) != null && b.online)))
          return (v = this.chat) == null ? undefined : v.system(translate("Sin conexión."));
        this.net.send({ t: "partyInvite", id: e.id });
        if ((x = this.chat) != null) {
          x.system(translate("Has invitado a {name} al grupo. Esperando respuesta…", { name: e.name }));
        }
      };
      div.append(button6);
    }
    if (u || h) {
      const small = document.createElement("small");
      small.className = "menu-note";
      small.textContent = u
        ? translate("Crea una cuenta para susurrar, comerciar, tener amigos y jugar en grupo.")
        : translate("Juega como invitado: no puede comerciar, tener amigos ni jugar en grupo.");
      div.append(small);
    }
    if (
      (t && div.classList.add("at"),
      (s ?? document.getElementById(t ? "lobby-ui" : "lobby-labels")).appendChild(div),
      t)
    ) {
      const p = Xi(),
        rect = div.getBoundingClientRect(),
        v = Math.max(8, Math.min(innerWidth - rect.width - 8, t.x - rect.width / 2)),
        x = t.y - rect.height - 8,
        k = Math.max(8, Math.min(innerHeight - rect.height - 8, x >= 8 ? x : t.y + 16));
      div.style.transform = `translate(${Math.round(v / p)}px, ${Math.round(k / p)}px)`;
    }
    this.menu = { id: e.id, el: div, follow: !t };
  }
  askReport(e, t) {
    const s = [
        ["abuse", translate("Insultos o acoso")],
        ["cheat", translate("Trampas")],
        ["rmt", translate("Venta por dinero real (RMT)")],
        ["spam", translate("Spam")],
        ["other", translate("Otro motivo")],
      ],
      bold = document.createElement("b");
    bold.textContent = t;
    const o = s
      .map(
        ([i, r], l) =>
          `<label class="report-why"><input type="radio" name="report-why" value="${i}"${l ? "" : " checked"}> ${r}</label>`,
      )
      .join("");
    npcDialog(
      translate("Denunciar"),
      `<p>${translate("¿Por qué denuncias a {who}? Guardaremos sus últimos mensajes para revisarlo.", { who: bold.outerHTML })}</p><div class="report-list">${o}</div>`,
      [
        { label: translate("Cancelar") },
        {
          label: translate("Denunciar"),
          primary: true,
          run: () => {
            var r, l, c;
            const i =
              (r = document.querySelector('input[name="report-why"]:checked')) == null ? undefined : r.value;
            if (!((l = this.net) != null && l.online))
              return (c = this.chat) == null ? undefined : c.system(translate("Sin conexión."));
            this.net.send({ t: "report", id: e, why: i ?? "other" });
          },
        },
      ],
    );
  }
  onTrade(e) {
    var s, n, o, i, r, l, c, u, h;
    const net = this.net;
    switch (e.t) {
      case "tradeAsk":
        this.tradeAsk = e.id;
        npcDialog(
          translate("Comercio"),
          translate("<b>{name}</b> quiere comerciar contigo.", { name: e.name.replace(/[&<>"]/g, "") }),
          [
            { label: translate("Rechazar"), run: () => this.replyTrade(e.id, false) },
            { label: translate("Aceptar"), primary: true, run: () => this.replyTrade(e.id, true) },
          ],
        );
        break;
      case "tradeOpen":
        nT();
        this.closeMenu();
        Ru();
        if ((s = this.trade) != null) {
          s.win.close();
        }
        this.trade = null;
        tU(e.allow ?? null);
        this.trade = {
          name: e.name,
          win: new aU(
            e.name,
            u$,
            {
              offer: (m) => net.send({ t: "tradeOffer", o: m }),
              lock: () => net.send({ t: "tradeLock" }),
              confirm: () => net.send({ t: "tradeConfirm" }),
              cancel: () => net.send({ t: "tradeCancel" }),
              chat: (m) => net.send({ t: "tradeChat", text: m }),
            },
            this.classDef.id,
          ),
        };
        break;
      case "tradeOffer":
        if ((n = this.trade) != null) {
          n.win.theirOffer(e.o, e.free);
        }
        break;
      case "tradeState":
        if ((o = this.trade) != null) {
          o.win.state(e.me, e.them, e.mv ?? 0, e.tv ?? 0);
        }
        break;
      case "tradeChat":
        if ((i = this.trade) != null) {
          i.win.chat(e.name, C0(e.text), e.id === this.myId);
        }
        break;
      case "tradeDone": {
        u$.settled(e.give, e.get);
        const m = ((r = this.trade) == null ? undefined : r.name) ?? "";
        if ((l = this.trade) != null) {
          l.win.close();
        }
        this.trade = null;
        if ((c = this.chat) != null) {
          c.system(
            translate("Comercio con {name} hecho. Has dado: {give}. Has recibido: {get}.", {
              name: m,
              give: p$(e.give),
              get: p$(e.get),
            }),
          );
        }
        break;
      }
      case "tradeEnd": {
        if (this.tradeAsk !== null && !this.trade) {
          this.tradeAsk = null;
          hidePanel("npc-dialog");
        }
        if ((u = this.trade) != null) {
          u.win.close();
        }
        this.trade = null;
        const m = {
          cancel: translate("Se ha cancelado el comercio."),
          declined: translate("Ha rechazado comerciar contigo."),
          busy: translate("Ese jugador está ocupado comerciando con otro."),
          gone: translate("El otro jugador se ha ido."),
          timeout: translate("La petición de comercio ha caducado."),
          guest: translate("Para comerciar necesitas una cuenta: créala desde la selección de personaje."),
          guestThem: translate("Ese jugador juega como invitado y no puede comerciar."),
          same: translate("No puedes comerciar con tu propia cuenta."),
          missing: translate("No se ha hecho el comercio: a alguien ya le faltaba algo de lo que ofrecía."),
          muted: translate("Estás silenciado: no puedes comerciar hasta que acabe el silencio."),
          unavailable: translate("Ese jugador no puede comerciar ahora."),
          young: translate("Tu cuenta tiene que tener al menos 3 días para comerciar."),
          youngThem: translate("La cuenta de ese jugador aún no tiene 3 días: todavía no puede comerciar."),
          limit: translate("Ya has hecho los {n} comercios de hoy. Mañana podrás hacer más.", { n: IY }),
          limitThem: translate("Ese jugador ya ha hecho los {n} comercios de hoy.", { n: IY }),
          balance: translate(
            "No se ha hecho el comercio: lo que da cada uno no vale lo mismo (como mucho un 10 % de diferencia).",
          ),
        };
        if ((h = this.chat) != null) {
          h.system(m[e.why]);
        }
        break;
      }
    }
  }
  notice(e) {
    var t;
    if ((t = this.chat) != null) {
      t.system(e);
    }
  }
  inParty() {
    var e;
    return !!((e = this.party) != null && e.inParty);
  }
  isPartyLeader() {
    var e;
    return !!((e = this.party) != null && e.isLeader);
  }
  partyMembers() {
    var e;
    return ((e = this.party) == null ? undefined : e.members) ?? [];
  }
  proposeTrip(e) {
    var t, s;
    if (!(((t = this.net) != null && t.send({ t: "partyGo", trip: e })) || (s = this.chat) == null)) {
      s.system(translate("Sin conexión."));
    }
  }
  onPartyCheck(e, t) {
    var i, r, l, c, u, h;
    if ((i = this.party) != null) {
      i.setCheck(t);
    }
    const s = (r = this.party) == null ? undefined : r.members.find((member) => member.id === this.myId);
    if (!s || t.includes(s.mid)) {
      if (this.isPartyLeader() && t.length === 1) {
        if ((l = this.chat) != null) {
          l.system(translate("Esperando a que el grupo esté listo…"));
        }
      }
      return;
    }
    if (this.tripAsk) return;
    this.tripAsk = true;
    const leader = this.party.leader,
      o = (c = this.partyHooks) == null ? undefined : c.blocked(e);
    if (o) {
      this.replyTrip(false);
      if ((u = this.net) != null) {
        u.send({
          t: "chat",
          ch: "party",
          text: translate("No puedo entrar en ese stage: {why}", { why: o }),
        });
      }
      npcDialog(translate("Grupo"), `${translate("No puedes ir a ese stage con el grupo:")} ${o}`, [
        { label: translate("Vale"), primary: true },
      ]);
      return;
    }
    npcDialog(
      translate("Grupo"),
      translate("<b>{name}</b> quiere salir con el grupo: {trip}", {
        name: ((leader == null ? undefined : leader.name) ?? "").replace(/[&<>"]/g, ""),
        trip: ((h = this.partyHooks) == null ? undefined : h.describe(e)) ?? e.stage,
      }),
      [
        { label: translate("No"), run: () => this.replyTrip(false) },
        { label: translate("¡Listo!"), primary: true, run: () => this.replyTrip(true) },
      ],
    );
  }
  replyTrip(e) {
    var t;
    if (this.tripAsk) {
      this.tripAsk = false;
      if ((t = this.net) != null) {
        t.send({ t: "partyReady", ok: e });
      }
    }
  }
  closeTripAsk() {
    if (this.tripAsk) {
      this.tripAsk = false;
      hidePanel("npc-dialog");
    }
  }
  onPartyCheckEnd(e, t = "") {
    var n, o;
    if ((n = this.party) != null) {
      n.setCheck(null);
    }
    this.closeTripAsk();
    const s = {
      declined: translate("{name} no está listo: no se sale.", { name: t }),
      timeout: translate("No todos han dicho que están listos a tiempo: no se sale."),
      gone: translate("{name} se ha ido: no se sale.", { name: t }),
      away: translate("{name} no está en la plaza: para salir juntos tenéis que estar todos aquí.", {
        name: t,
      }),
      cancel: translate("Se ha cancelado la salida del grupo."),
      full: translate(
        "Ahora mismo hay demasiadas partidas en grupo en el servidor: probad a salir dentro de un rato.",
      ),
    };
    if ((o = this.chat) != null) {
      o.system(s[e]);
    }
  }
  replyParty(e) {
    var t;
    if (this.partyAsk) {
      this.partyAsk = false;
      if ((t = this.net) != null) {
        t.send({ t: "partyReply", ok: e });
      }
    }
  }
  onPartyErr(e, t = "") {
    var n, o;
    if (this.partyAsk && (e === "timeout" || e === "gone")) {
      this.partyAsk = false;
      hidePanel("npc-dialog");
      return (n = this.chat) == null ? undefined : n.system(translate("La invitación al grupo ha caducado."));
    }
    const s = {
      declined: translate("{name} ha rechazado unirse al grupo.", { name: t }),
      busy: translate("{name} ya está en un grupo o tiene una invitación pendiente.", { name: t }),
      full: translate("El grupo está completo."),
      timeout: t
        ? translate("{name} no ha respondido a la invitación.", { name: t })
        : translate("La invitación al grupo ha caducado."),
      notLeader: translate("Solo el líder puede invitar al grupo."),
      kicked: translate("Te han expulsado del grupo."),
      gone: t ? translate("{name} ha dejado el grupo.", { name: t }) : translate("Ese grupo ya no existe."),
      offline: translate("Ese jugador ya no está en la plaza."),
      guest: translate("Para jugar en grupo necesitas una cuenta: créala desde la selección de personaje."),
      guestThem: translate("{name} juega como invitado y no puede unirse a un grupo.", { name: t }),
    };
    if ((o = this.chat) != null) {
      o.system(s[e]);
    }
  }
  replyTrade(e, t) {
    var s;
    if (this.tradeAsk === e) {
      this.tradeAsk = null;
      if ((s = this.net) != null) {
        s.send({ t: "tradeReply", id: e, ok: t });
      }
    }
  }
  closeMenu() {
    var e;
    if ((e = this.menu) != null) {
      e.el.remove();
    }
    this.menu = null;
  }
  addOther(e) {
    const el = this.addLabel(e.name, "lobby-name other");
    if (e.guest) {
      markGuestLabel(el);
      this.guests.add(e.id);
    }
    if (e.gm) {
      el.classList.add("gm");
    }
    this.others.set(e.id, new KA(e, this.entityLayer, el, _Y));
    this.tagParty();
  }
  tagParty() {
    var e;
    for (const [t, s] of this.others) {
      s.label.classList.toggle("party", !!((e = this.party) != null && e.has(t)));
      s.label.dataset.tag = translate("Grupo");
    }
  }
  clearOthers() {
    for (const e of this.others.values()) e.destroy();
    this.others.clear();
  }
  showStatus(e, t) {
    var o, i, r, l, c, u, h;
    const s = e === "online" && this.status === "online" && !!t && t !== this.channel;
    if (t) {
      this.channel = t;
    }
    if (s) {
      this.closeMenu();
      this.warpFx(this.player.x, this.player.y);
      if ((o = this.chat) != null) {
        o.system(translate("Has cambiado al canal {c}.", { c: t }));
      }
    } else {
      if (e === "online" && t) {
        if ((r = this.chat) != null) {
          r.system(
            translate("Conectado a {l}, canal {c}.", {
              l: ko((i = this.net) == null ? undefined : i.lobby),
              c: t,
            }),
          );
        }
      } else {
        if (e === "offline" && this.status === "online" && !$0()) {
          if ((l = this.chat) != null) {
            l.system(translate("Se ha perdido la conexión. Reconectando…"));
          }
        } else {
          if (e === "queue" && this.status !== "queue") {
            if ((c = this.chat) != null) {
              c.system(
                translate("La plaza está llena: estás en la cola y entrarás solo en cuanto haya sitio."),
              );
            }
          } else {
            if (e === "full" && this.status !== "full") {
              if ((u = this.chat) != null) {
                u.system(
                  translate(
                    "Todos los lobbies están llenos: juegas sin conexión y se volverá a probar cada minuto.",
                  ),
                );
              }
            }
          }
        }
      }
    }
    if (e !== "online") {
      this.closeChannels();
    }
    this.onlineEl.classList.toggle("pick", e === "online" || e === "offline" || e === "full");
    this.status = e;
    if (e !== "online") {
      this.clearOthers();
    }
    const n = this.others.size + 1;
    this.onlineEl.classList.toggle("online", e === "online");
    this.onlineEl.textContent =
      e === "online"
        ? `${ko((h = this.net) == null ? undefined : h.lobby)} · ${translate("Canal {c} · {n}", { c: this.channel, n: n === 1 ? translate("1 jugador") : translate("{n} jugadores", { n }) })}`
        : e === "connecting"
          ? translate("Conectando…")
          : e === "queue"
            ? translate("Plaza llena · en la cola")
            : e === "full"
              ? translate("Lobbies llenos · sin conexión")
              : translate("Sin conexión");
  }
  command(e) {
    return e.trim().toLowerCase() !== "/sit" ? false : ((this.player.sitting = !this.player.sitting), true);
  }
  sendPosition(e) {
    var r;
    if (!((r = this.net) != null && r.online) || ((this.sendIn -= e), this.sendIn > 0)) return;
    this.sendIn = 1 / yY;
    const player = this.player,
      s = Math.round(player.x),
      n = Math.round(player.y),
      o = Ev(player.facingX, player.facingY, player.sitting),
      i = `${s},${n},${o}`;
    if (i !== this.lastSent) {
      this.lastSent = i;
      this.net.send({ t: "move", x: s, y: n, f: o });
    }
  }
  bindPad() {
    let e = null;
    const t = (i) => Math.hypot(i.x - this.player.x, i.y - this.player.y),
      s = () => [...this.others.values()].filter((i) => t(i) < b$).sort((i, r) => t(i) - t(r)),
      n = () => {
        e = null;
        M2(null);
      },
      o = () => {
        const i = e !== null ? this.others.get(e) : undefined;
        return i && t(i) < b$ ? i : (e !== null && n(), null);
      };
    ro(
      "town",
      (i) => {
        if (this.menuOpen()) return false;
        if (i.kind === "move") {
          const l = s();
          if (!l.length) {
            n();
            return true;
          }
          const idx = l.findIndex((h) => h.id === e),
            u = l[idx < 0 ? (i.dx > 0 ? 0 : l.length - 1) : (idx + i.dx + l.length) % l.length];
          e = u.id;
          M2(u.label);
          return true;
        }
        const r = o();
        return r
          ? i.kind === "A"
            ? (this.openMenu({ id: r.id, name: r.name, channel: this.channel }), true)
            : i.kind === "B"
              ? (n(), true)
              : false
          : false;
      },
      () => {
        const i = o(),
          r = [];
        if (i) {
          r.push(["A", translate("Jugador: {name}", { name: i.name })], ["B", "Soltar"]);
        }
        if (s().length) {
          r.push(["←/→", "Jugadores"]);
        }
        return r;
      },
    );
    ro("player-menu", (i) => (i.kind !== "B" ? false : (this.closeMenu(), true)));
  }
  bindInput() {
    const e = (b) => {
        var v;
        return ((v = b.target) == null ? undefined : v.tagName) === "INPUT" || this.menuOpen();
      },
      t = (ev) => {
        if (ev.key === "Escape" && this.channelList) return this.closeChannels();
        if (ev.key === "Escape" && this.menu) return this.closeMenu();
        if (e(ev)) return;
        const v = ev.key.toLowerCase();
        if (v === "enter" && this.chat) {
          ev.preventDefault();
          this.keys.clear();
          this.chat.focus();
          return;
        }
        if ((v === " " || v === "enter") && this.near) {
          ev.preventDefault();
          this.keys.clear();
          this.near.onTalk();
          return;
        }
        if (v === "insert") {
          ev.preventDefault();
          this.player.sitting = !this.player.sitting;
          return;
        }
        this.keys.add(v);
      },
      s = (b) => this.keys.delete(b.key.toLowerCase()),
      n = () => this.keys.clear();
    window.addEventListener("keydown", t);
    window.addEventListener("keyup", s);
    window.addEventListener("blur", n);
    const el = document.querySelector("#stage canvas:last-child") ?? document.getElementById("stage");
    let i = null;
    this.isRotating = () => i !== null;
    const r = (ev) => {
        if (ev.button === 2) {
          i = ev.clientX;
        }
      },
      l = (ev) => {
        if (i !== null) {
          cameraRig.targetYaw -= (ev.clientX - i) * 0.005;
          i = ev.clientX;
        }
      },
      c = (b) => {
        if (b.button === 2) {
          i = null;
        }
      },
      u = (ev) => ev.preventDefault(),
      h = (ev) => {
        ev.preventDefault();
        this.zoomBy(Math.exp(-ev.deltaY * 0.001));
      },
      stageEl = document.getElementById("stage");
    stageEl.addEventListener("pointerdown", r);
    let f = null;
    const g = (ev) => {
        f = ev.pointerType === "mouse" ? null : { x: ev.clientX, y: ev.clientY, t: performance.now() };
      },
      y = (ev) => {
        if (
          f &&
          performance.now() - f.t < 300 &&
          Math.hypot(ev.clientX - f.x, ev.clientY - f.y) < 12 &&
          !this.pickPlayer(ev.clientX, ev.clientY) &&
          !this.menuOpen()
        ) {
          const rect = el.getBoundingClientRect(),
            ground = this.world3d.pickGround(ev.clientX - rect.left, ev.clientY - rect.top);
          if (ground) {
            this.moveTo(ground.x, ground.y);
          }
        }
        f = null;
      };
    stageEl.addEventListener("pointerdown", g, true);
    window.addEventListener("pointerup", y);
    window.addEventListener("pointermove", l);
    window.addEventListener("pointerup", c);
    stageEl.addEventListener("contextmenu", u);
    stageEl.addEventListener("wheel", h, { passive: false });
    const p = isTouchDevice
      ? new oX(el, {
          move: this.touchMove,
          rotateBy: (b) => (cameraRig.targetYaw += b),
          zoomBy: (b) => this.zoomBy(b),
          holdKey: (b, v) => (v ? this.keys.add(b) : this.keys.delete(b)),
        })
      : null;
    this.prompt.onclick = () => {
      var b;
      return (b = this.near) == null ? undefined : b.onTalk();
    };
    this.cleanup.push(() => {
      window.removeEventListener("keydown", t);
      window.removeEventListener("keyup", s);
      window.removeEventListener("blur", n);
      stageEl.removeEventListener("pointerdown", r);
      stageEl.removeEventListener("pointerdown", g, true);
      window.removeEventListener("pointerup", y);
      window.removeEventListener("pointermove", l);
      window.removeEventListener("pointerup", c);
      stageEl.removeEventListener("contextmenu", u);
      stageEl.removeEventListener("wheel", h);
      if (p != null) {
        p.destroy();
      }
    });
  }
  moveTo(e, t) {
    if (this.menuOpen()) return;
    const player = this.player;
    if (
      ((this.talkTo = this.npcs.find((npc) => Math.hypot(npc.x - e, npc.y - t) < 60) ?? null), this.talkTo)
    ) {
      const dist = Math.hypot(player.x - this.talkTo.x, player.y - this.talkTo.y) || 1,
        o = Math.min(dist, T0 * 0.6);
      e = this.talkTo.x + ((player.x - this.talkTo.x) / dist) * o;
      t = this.talkTo.y + ((player.y - this.talkTo.y) / dist) * o;
    }
    [e, t] = this.inPlaza(e, t);
    if (this.walk) {
      [e, t] = this.walk.nearestWalkable(e, t);
      this.movePath = this.walk.pathTo(player.x, player.y, e, t);
    } else {
      this.movePath = [{ x: e, y: t }];
    }
  }
  inPlaza(e, t) {
    let s = Math.min(Math.abs(e - this.center.x), y$),
      n = Math.min(Math.abs(t - this.center.y), y$);
    const o = (s + n - cU) / 2;
    if (o > 0) {
      s -= o;
      n -= o;
    }
    return [
      this.center.x + Math.sign(e - this.center.x) * s,
      this.center.y + Math.sign(t - this.center.y) * n,
    ];
  }
  zoomBy(e) {
    cameraRig.targetZoom = Math.max(0, Math.min(1, cameraRig.targetZoom + Math.log(e) * 1.1));
  }
  menuOpen() {
    return !!document.querySelector(".overlay:not(.hidden)");
  }
  tick(e) {
    var u;
    e = Math.min(e, 0.05);
    let t = 0,
      s = 0;
    if (!this.menuOpen()) {
      if (this.keys.has("a") || this.keys.has("arrowleft")) {
        t -= 1;
      }
      if (this.keys.has("d") || this.keys.has("arrowright")) {
        t += 1;
      }
      if (this.keys.has("w") || this.keys.has("arrowup")) {
        s -= 1;
      }
      if (this.keys.has("s") || this.keys.has("arrowdown")) {
        s += 1;
      }
      const dist = Math.hypot(t, s),
        touchMove = this.touchMove.x || this.touchMove.y ? this.touchMove : inputAxes.move,
        dist2 = Math.hypot(touchMove.x, touchMove.y);
      if (dist > 0) [t, s] = JY(t / dist, s / dist);
      else if (dist2 > 0) {
        const g = Math.min(1, dist2 * 1.3) / dist2;
        [t, s] = JY(touchMove.x * g, touchMove.y * g);
      } else [t, s] = [0, 0];
      if (dist > 0 || dist2 > 0) {
        this.movePath = null;
        this.talkTo = null;
      } else if (this.movePath) {
        const player2 = this.player;
        let y = this.movePath[0];
        for (; y && Math.hypot(y.x - player2.x, y.y - player2.y) < 6; ) {
          this.movePath.shift();
          y = this.movePath[0];
        }
        if (!y) this.movePath = null;
        else {
          const dist3 = Math.hypot(y.x - player2.x, y.y - player2.y);
          [t, s] = [(y.x - player2.x) / dist3, (y.y - player2.y) / dist3];
        }
      }
    }
    const player = this.player,
      o = this.classDef.speed * lO;
    let i = player.x + t * o * e,
      r = player.y + s * o * e;
    [i, r] = this.inPlaza(i, r);
    [player.x, player.y] = this.walk ? this.walk.resolve(player.x, player.y, i, r) : [i, r];
    player.update(e, t, s);
    if ((u = this.pet) != null) {
      u.update(
        e,
        player.x,
        player.y,
        this.walk ? (h, m, f, g) => this.walk.resolve(h, m, ...this.inPlaza(f, g)) : undefined,
      );
    }
    this.sendPosition(e);
    this.emotes = this.emotes.filter(
      (emote) => (
        !emote.destroyed && !emote.finished && emote.update(e * 1e3),
        emote.destroyed || emote.finished ? (emote.destroyed || emote.destroy(), false) : true
      ),
    );
    for (const h of this.others.values()) h.update(e);
    for (const npc of this.npcs)
      if (npc.avatar) npc.avatar.update(e, 0, 0);
      else
        for (const child of npc.view.children) {
          if (child instanceof SheetSprite) {
            child.update(e * 1e3);
          }
        }
    this.ambient.update(e, player.x, player.y, (h, m) => this.world3d.project(h, m).x, window.innerWidth);
    let l = null,
      c = T0;
    for (const npc of this.npcs) {
      const dist = Math.hypot(npc.x - player.x, npc.y - player.y);
      if (dist < c) {
        c = dist;
        l = npc;
      }
    }
    if (this.talkTo && !this.movePath) {
      const talkTo = this.talkTo;
      this.talkTo = null;
      if (Math.hypot(talkTo.x - player.x, talkTo.y - player.y) < T0) {
        player.facingX = talkTo.x - player.x;
        player.facingY = talkTo.y - player.y;
        this.keys.clear();
        talkTo.onTalk();
      }
    }
    if (l !== this.near) {
      this.near = l;
      this.prompt.classList.toggle("hidden", !l);
      if (l) {
        this.prompt.innerHTML = isTouchDevice ? l.action : `${l.action} <kbd>${translate("Espacio")}</kbd>`;
      }
    }
  }
  render() {
    var n, o, i, r;
    const now = performance.now(),
      t = Math.min(0.1, (now - this.lastFrame) / 1e3);
    this.lastFrame = now;
    const s = this.menuOpen()
      ? 0
      : (this.keys.has("q") ? 1 : 0) - (this.keys.has("e") ? 1 : 0) - inputAxes.look.x;
    if (s) {
      cameraRig.targetYaw += s * t * 1.3;
    }
    if (inputAxes.look.y && !this.menuOpen()) {
      this.zoomBy(Math.exp(-inputAxes.look.y * t * 1.6));
    }
    XY(t);
    if ((n = this.mouse) != null) {
      n.update(t, !this.menuOpen());
    }
    this.world3d.setView(this.player.x, this.player.y);
    this.world3d.render(this.entityLayer);
    this.place(this.nameLabel, this.player.x, this.player.y, -6);
    for (const l of this.others.values()) {
      l.label.hidden = !l.player;
      if (l.player) {
        this.place(l.label, l.x, l.y, -6);
      }
    }
    for (const [l, c] of this.bubbles) {
      const player = l === this.myId ? this.player : (o = this.others.get(l)) == null ? undefined : o.player;
      if (!player || now > c.until) {
        c.el.remove();
        this.bubbles.delete(l);
      } else {
        this.placeAbove(c.el, player.x, player.y, hU);
      }
    }
    if ((this.placeNpcLabels(), (i = this.menu) != null && i.follow)) {
      const l = this.others.get(this.menu.id);
      if (l) {
        this.placeAbove(this.menu.el, l.x, l.y, A0 + 8);
      } else {
        this.closeMenu();
      }
    }
    if (this.channelList && (this.channelsIn -= t) <= 0) {
      this.channelsIn = 3;
      if ((r = this.net) != null) {
        r.send({ t: "channels" });
      }
    }
  }
  placeNpcLabels() {
    const e = [],
      t = this.npcs.map((npc) => {
        let n = this.labelSize.get(npc.label);
        if (!(n != null && n.w)) {
          this.labelSize.set(npc.label, (n = { w: npc.label.offsetWidth, h: npc.label.offsetHeight }));
        }
        return {
          n: npc,
          s: this.world3d.project(npc.x, npc.y, this.world3d.spriteLift(npc.top + 6)),
          size: n,
        };
      });
    t.sort((s, n) => n.s.y - s.s.y);
    for (const { n: s, s: n, size } of t) {
      const i = n.x - size.w / 2,
        r = n.x + size.w / 2;
      let l = n.y;
      for (let c = true; c; ) {
        c = false;
        for (const u of e) {
          if (i < u.r && r > u.l && l > u.t && l - size.h < u.b) {
            l = u.t - 2;
            c = true;
          }
        }
      }
      e.push({ l: i, r, t: l - size.h, b: l });
      s.label.style.transform = `translate(${Math.round(n.x)}px, ${Math.round(l)}px) translate(-50%, -100%)`;
    }
  }
  placeAbove(e, t, s, n) {
    const o = this.world3d.project(t, s, this.world3d.spriteLift(n));
    e.style.transform = `translate(${Math.round(o.x)}px, ${Math.round(o.y)}px) translate(-50%, -100%)`;
  }
  place(e, t, s, n) {
    const o = this.world3d.project(t, s, n);
    e.style.transform = `translate(${Math.round(o.x)}px, ${Math.round(o.y)}px) translate(-50%, ${n < 0 ? "0" : "-100%"})`;
  }
  destroy() {
    var e, t, s, n, o;
    KR();
    l$(null);
    clearTimeout(this.fullTimer);
    if ((e = this.net) != null) {
      e.close();
    }
    this.net = null;
    if ((t = this.chat) != null) {
      t.destroy();
    }
    if ((s = this.friends) != null) {
      s.destroy();
    }
    if ((n = this.party) != null) {
      n.destroy();
    }
    this.closeMenu();
    this.closeChannels();
    this.onlineEl.onclick = null;
    this.onlineEl.classList.remove("pick");
    Ru();
    this.bubbles.clear();
    this.clearOthers();
    this.onlineEl.textContent = "";
    this.cleanup.forEach((i) => i());
    av("town");
    av("player-menu");
    this.prompt.onclick = null;
    if ((o = this.mouse) != null) {
      o.destroy();
    }
    this.ui.classList.add("hidden");
    this.prompt.classList.add("hidden");
    document.getElementById("lobby-labels").innerHTML = "";
    this.entityLayer.destroy({ children: true });
    this.world3d.dispose();
  }
}

export { mU };
