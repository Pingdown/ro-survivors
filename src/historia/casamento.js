import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Bf, Cc, HALF_CELL, SA, cellCenter, kA, wA, xA } from "./base.js";
import {
  A8,
  BS,
  Bn,
  Bp,
  CAMERA_SHOTS,
  DS,
  Dp,
  Ds,
  EMOTES,
  FS,
  IS,
  MA,
  NS,
  Np,
  OS,
  Op,
  P8,
  PS,
  RS,
  Rp,
  T8,
  _8,
  _S,
  as,
  j8,
  jS,
  ms,
  n0,
  q8,
  qS,
  ql,
  s0,
  ts,
} from "./npcs.js";
import { assets, audio } from "../motor/recursos.js";
import { eN } from "../motor/camera.js";
import { translate } from "../i18n/traducao.js";
import { groundRing } from "../efeitos/circulos-magicos.js";
import { Tf_2 as Tf } from "../efeitos/raios-desenho.js";
import { Qu } from "../efeitos/arco-de-golpe.js";
import { jobInfo, jobName, promotionsFor } from "../dados/classes.js";
import { ITEMS } from "../dados/itens.js";
import { KX } from "../dados/cartas.js";
import { nJ } from "../motor/png.js";
import { NJ, fxSprite } from "../habilidades/tipo-zeny.js";
import {
  Es_2 as Es,
  Nf_2 as Nf,
  anchorTo,
  burstParticles,
  effectAt,
  fxTexture,
  hitSpark,
  ik,
  mm,
} from "../dados/atributos.js";
import { I1 } from "../habilidades/registro.js";

class I8 extends kA {
  constructor(t) {
    super(t);
    __publicField(this, "phase", "intro");
    __publicField(this, "mates", []);
    __publicField(this, "mateDefs", _8.filter((t) => t.job !== this.g.classDef.id).slice(0, 6));
    __publicField(this, "elite", []);
    __publicField(this, "lain", null);
    __publicField(this, "haru", null);
    __publicField(this, "shotCd", [0, 0]);
    __publicField(this, "captain", null);
    __publicField(this, "knight", null);
    __publicField(this, "props", []);
    __publicField(this, "king", null);
    __publicField(this, "guests", []);
    __publicField(this, "beasts", []);
    __publicField(this, "shownSec", -1);
    __publicField(this, "ready");
    __publicField(this, "speakers", {
      captain: { name: translate(Np.name), color: Np.color, actor: () => this.captain },
      lain: { name: "Lain", color: "#c0508a", actor: () => this.lain },
      haru: { name: "Haru", color: "#3a7fc0", actor: () => this.haru },
      guard: { name: translate(Op.name), color: Op.color, actor: () => this.knight },
      king: { name: "Tristan III", color: "#b8862e", sprite: "npc_king" },
      king_hurt: { name: "Tristan III", color: "#b8862e", sprite: "npc_king_hurt" },
      bishop: { name: translate("Obispo"), color: "#6b6b7a", sprite: "npc_bishop" },
      princess: { name: translate("Princesa"), color: "#c0508a", sprite: "npc_princess" },
      prince: { name: translate("Príncipe Leopold"), color: "#3a7fc0", sprite: "npc_prince" },
      orc_hero: { name: "Orc Hero", color: "#c0392b", sprite: "orc_hero" },
      high_orc: { name: "High Orc", color: "#c0392b", sprite: "high_orc" },
      orc_warrior: { name: "Orc Warrior", color: "#5e8a3a", sprite: "orc_warrior" },
      orc_lady: { name: "Orc Lady", color: "#5e8a3a", sprite: "orc_lady" },
      ...Object.fromEntries(
        this.mateDefs.map((mateDef, s) => [
          `m${s}`,
          { name: mateDef.name, color: mateDef.color, actor: () => this.mates[s] ?? null },
        ]),
      ),
      ...Object.fromEntries(
        n0.map((t, s) => [t.key, { name: t.name, color: t.color, actor: () => this.elite[s] ?? null }]),
      ),
    });
    this.begin();
    this.blackout(1, 0);
    audio.music("prontera");
    const player = t.player,
      n = (i) => {
        const r = KX[i] ?? [];
        return {
          weapon: r.find((l) => {
            var c;
            return ((c = ITEMS[l]) == null ? undefined : c.slot) === "weapon";
          }),
          shield: r.find((l) => {
            var c;
            return ((c = ITEMS[l]) == null ? undefined : c.slot) === "shield";
          }),
        };
      },
      o = [Np, Op, ...n0];
    this.ready = Promise.all([
      ...this.mateDefs.map((mateDef) => nJ(mateDef.job, mateDef.look, n(mateDef.job))),
      ...o.map((i) => nJ(i.job, i.look, i.equip)),
      nJ("gunslinger", xA, { weapon: Bf }),
      nJ("gunslinger", SA, { weapon: Bf }),
    ]).then((i) => {
      const len = this.mateDefs.length;
      [this.lain, this.haru] = [0, 1].map((c) => {
        const [u, h] = this.walkable(player.x + BS[c][0] * HALF_CELL, player.y + BS[c][1] * HALF_CELL);
        return this.addActor(new Cc(i[len + o.length + c], u, h, "gunslinger"));
      });
      this.lain.face(this.haru.x, this.haru.y);
      this.haru.face(this.lain.x, this.lain.y);
      this.mates = this.mateDefs.map((mateDef, u) => {
        const [h, m] = this.walkable(player.x + jS[u][0] * HALF_CELL, player.y + jS[u][1] * HALF_CELL);
        return this.addActor(new Cc(i[u], h, m, mateDef.job));
      });
      this.mates.forEach((mate, u) => {
        const h = this.mates[u ^ 1] ?? player;
        mate.face(h.x, h.y);
      });
      const l = (c, u) => this.addActor(new Cc(i[len + u], 0, 0, c.base));
      this.captain = l(Np, 0);
      [this.captain.p.x, this.captain.p.y] = this.walkable(Rp.x, Rp.y);
      this.captain.face(player.x, player.y);
      this.knight = l(Op, 1);
      this.knight.p.view.visible = false;
      this.elite = n0.map((c, u) => {
        const h = l(c, 2 + u);
        h.p.view.visible = false;
        return h;
      });
    });
    this.start();
  }
  destroy() {
    super.destroy();
    for (const prop of this.props) prop.view.destroy({ children: true });
    for (const beast of this.beasts) {
      if (!beast.view.destroyed) {
        beast.view.destroy({ children: true });
      }
    }
  }
  step(t, s) {
    var i, r;
    for (const mate of this.mates) mate.update(t);
    for (const l of this.elite) l.update(t);
    if ((i = this.captain) != null) {
      i.update(t);
    }
    if ((r = this.knight) != null) {
      r.update(t);
    }
    for (const prop of this.props) prop.update(t);
    for (const beast of this.beasts) {
      if (!beast.view.destroyed) {
        beast.updateView(t * 1e3, this.g.time);
      }
    }
    const n = [this.lain, this.haru];
    if (s || this.phase !== "defend") {
      for (const l of n) {
        if (l != null) {
          l.update(t);
        }
      }
      return;
    }
    n.forEach((l, c) => l && this.fight(l, c, t));
    const o = Math.max(0, Math.ceil(FS - this.g.time));
    if (o !== this.shownSec) {
      this.shownSec = o;
      this.questText(
        translate("Aguanta el asalto orco junto al rey: {time}", {
          time: `${Math.floor(o / 60)}:${String(o % 60).padStart(2, "0")}`,
        }),
      );
    }
    if (this.g.time >= FS) {
      this.cue("highOrc");
    }
  }
  cue(t) {
    if (t === "highOrc" && this.phase === "defend") {
      this.highOrc();
    }
  }
  async start() {
    await this.ready;
    const player = this.g.player,
      captain = this.captain,
      [o, i, r] = this.mates;
    this.begin();
    await this.blackout(1, 0);
    player.facingX = 0;
    player.facingY = -1;
    this.cut(CAMERA_SHOTS.plazaHigh);
    await this.blackout(0, 1.4);
    this.emote(o, EMOTES.heart);
    this.emote(i, EMOTES.ok);
    await this.pan(CAMERA_SHOTS.plazaHigh, CAMERA_SHOTS.plaza, 2.2);
    this.cut(CAMERA_SHOTS.captain);
    await this.say("captain", translate("¡Ahí estáis! Los héroes de los que habla todo el reino."));
    for (const mate of this.mates) mate.face(captain.x, captain.y);
    this.emote(r, EMOTES.gasp);
    await this.say(
      "captain",
      translate(
        "Su Majestad Tristan III os ha invitado a la boda de su hija con el príncipe Leopold, en agradecimiento por mantener la paz en Rune-Midgard.",
      ),
    );
    this.cut(CAMERA_SHOTS.group);
    await this.say("m0", translate("¿Una boda real? Espero que haya buena comida."));
    this.emote(i, EMOTES.sweat);
    await this.say(
      "m1",
      translate("{name}, por favor, intenta no avergonzarnos delante del rey.", {
        name: this.mateDefs[0].name,
      }),
    );
    this.emote(r, EMOTES.dots);
    await this.say(
      "m2",
      translate(
        "Dicen que el príncipe llegó de un reino lejano hace apenas unas semanas... y que nadie sabe gran cosa de él.",
      ),
    );
    const [l, c] = [this.lain, this.haru];
    l.face(player.x, player.y);
    c.face(player.x, player.y);
    this.cut(this.over(player, c));
    this.emote(c, EMOTES.grats);
    await this.say(
      "haru",
      translate(
        "¿Has visto, Lain? ¡Invitados por el rey en persona! Después de lo del barco ya somos famosos.",
      ),
    );
    this.cut(this.over(player, l));
    this.emote(l, EMOTES.sweat);
    await this.say(
      "lain",
      translate(
        "Famosos por meterte tú solo en el camarote de un pirata... Hoy compórtate, que es una boda real.",
      ),
    );
    await this.say(
      "lain",
      translate("Me alegro de verte. Selene dice que lo del barco se lo contó al mismísimo rey."),
    );
    this.emote(c, EMOTES.heh);
    await this.say("haru", translate("Tranquila. ¿Qué puede salir mal en una boda?"));
    this.cut(CAMERA_SHOTS.captain);
    await this.say("captain", translate("Seguidme. La ceremonia está a punto de empezar."));
    this.hush();
    this.cut(CAMERA_SHOTS.bridge);
    this.walkPath(captain, [Rp, cellCenter(248, 72), cellCenter(248, 60)], 150);
    await this.wait(0.7);
    this.mates.forEach((mate, h) => {
      const m = mate.x < Rp.x ? -1 : 1,
        f = Math.floor(h / 2);
      this.walkPath(
        mate,
        [cellCenter(248 + m * 5, 82), cellCenter(248 + m * 2.5, 73), cellCenter(248 + m * 1.6, 67 + f * 2)],
        165,
      );
    });
    this.walkPlayer([cellCenter(248, 84), cellCenter(248, 75), cellCenter(248, 70)], 165);
    this.walkPath(l, [cellCenter(246.5, 86), cellCenter(246.5, 77), cellCenter(246.5, 73)], 165);
    this.walkPath(c, [cellCenter(249.5, 86), cellCenter(249.5, 77), cellCenter(249.5, 73)], 165);
    await this.wait(3.2);
    await this.blackout(1, 1);
    await this.wedding();
  }
  buildHall() {
    const captain = this.captain;
    captain.goal = null;
    [captain.p.x, captain.p.y] = this.walkable(qS.x, qS.y);
    captain.face(ts.x, ts.y);
    this.king = this.npc("npc_king", Ds.x, Ds.y, ts.x, ts.y);
    const s = this.npc("npc_bishop", ms.x, ms.y, ts.x, ts.y),
      n = this.npc("npc_princess", s0.x, s0.y, ms.x, ms.y),
      o = this.npc("npc_prince", PS.x, PS.y, ms.x, ms.y);
    this.guests = q8.map((i) => ({
      n: this.npc(i.id, i.x, i.y, ms.x, (ms.y + s0.y) / 2),
      dead: i.dead,
      orc: i.orc,
    }));
    this.props.push(this.king, s, n, o, ...this.guests.map((guest) => guest.n));
    this.placePlayer(ts.x, ts.y, ms.x, ms.y);
    this.mates.forEach((mate, r) => {
      mate.goal = null;
      [mate.p.x, mate.p.y] = this.walkable(Bp[r].x, Bp[r].y);
      mate.face(ms.x, ms.y);
    });
    [this.lain, this.haru].forEach((i, r) => {
      if (i) {
        i.goal = null;
        [i.p.x, i.p.y] = this.walkable(DS[r].x, DS[r].y);
        i.face(ms.x, ms.y);
      }
    });
    return { bishop: s, princess: n, prince: o };
  }
  fallHall(t) {
    for (const s of t) s.view.visible = false;
    this.clearBeasts();
    this.knight.p.view.visible = false;
    this.king.swap("npc_king_hurt");
    for (const guest of this.guests) {
      if (guest.dead) {
        guest.n.swap(guest.dead);
      } else {
        guest.n.view.visible = false;
      }
    }
    this.captain.hold = "dead";
    this.mates.forEach((mate, n) => {
      mate.goal = null;
      [mate.p.x, mate.p.y] = this.walkable(
        Bp[n].x + ((n % 3) - 1) * 2 * HALF_CELL,
        Bp[n].y + (2 + (n % 4) * 2) * HALF_CELL,
      );
      mate.face(mate.x + (n % 2 ? 1 : -1), mate.y + 1);
      mate.hold = "dead";
    });
    [this.lain, this.haru].forEach((s, n) => {
      if (s) {
        s.goal = null;
        s.hold = null;
        [s.p.x, s.p.y] = this.walkable(Bn.x + (n ? 2.2 : -2.2) * HALF_CELL, Bn.y + 1.4 * HALF_CELL);
        s.face(s.x, s.y + 100);
      }
    });
  }
  async wedding() {
    const game = this.g,
      { bishop, princess, prince } = this.buildHall(),
      king = this.king;
    this.cut(CAMERA_SHOTS.hallHigh);
    await this.wait(0.3);
    await this.blackout(0, 1.4);
    for (const [key, value] of this.guests.entries()) {
      if (key % 3 === 0) {
        this.emote(value.n, key % 2 ? EMOTES.heart : EMOTES.grats);
      }
    }
    await this.pan(CAMERA_SHOTS.hallHigh, CAMERA_SHOTS.hall, 2.4);
    this.cut(CAMERA_SHOTS.king);
    await this.say(
      "king",
      translate(
        "Amigos, bienvenidos. Hoy no solo casamos a mi hija: también honramos a quienes han protegido este reino.",
      ),
    );
    this.emote(king, EMOTES.heart);
    await this.say(
      "king",
      translate("Que esta unión traiga la paz entre nuestros pueblos. Obispo, cuando queráis."),
    );
    this.cut(CAMERA_SHOTS.altar);
    await this.say(
      "bishop",
      translate("Estamos reunidos ante Odín para unir a la princesa de Prontera y al príncipe Leopold."),
    );
    await this.say(
      "bishop",
      translate("Princesa, ¿aceptáis al príncipe Leopold como esposo, en la paz y en la guerra?"),
    );
    this.cut(CAMERA_SHOTS.couple);
    this.emote(princess, EMOTES.heart);
    await this.say("princess", translate("Sí, acepto."));
    this.cut(CAMERA_SHOTS.altar);
    await this.say("bishop", translate("Príncipe Leopold, ¿aceptáis a la princesa como esposa...?"));
    this.cut(CAMERA_SHOTS.couple);
    await this.say("prince", translate("Yo..."));
    this.hush();
    audio.play("swordman_provoke", 0.5);
    audio.music("glast");
    const knight = this.knight;
    [knight.p.x, knight.p.y] = this.walkable(as[0].x, as[0].y);
    knight.p.view.visible = true;
    this.cut(CAMERA_SHOTS.entrance);
    for (const guest of this.guests) {
      if (guest.n.y > cellCenter(0, 52).y) {
        guest.n.face(knight.x, knight.y);
      }
    }
    await this.walkPath(knight, [cellCenter(60, 62), cellCenter(66, 57.5)], 230);
    knight.face(Ds.x, Ds.y);
    for (const guest of this.guests) this.emote(guest.n, EMOTES.gasp);
    for (const mate of this.mates) mate.face(knight.x, knight.y);
    this.cut(CAMERA_SHOTS.knight);
    await this.say(
      "guard",
      translate("¡Majestad! ¡Majestad! ¡Hemos encontrado al príncipe Leopold... muerto en sus aposentos!"),
    );
    this.cut(CAMERA_SHOTS.king);
    this.emote(king, EMOTES.what);
    await this.say("king", translate("¿Qué...? Pero si el príncipe está aquí, delante de mí..."));
    for (const guest of this.guests) {
      if (this.rnd() < 0.5) {
        this.emote(guest.n, EMOTES.what);
      }
    }
    const [l, c] = [this.lain, this.haru];
    l.face(c.x, c.y);
    c.face(prince.x, prince.y);
    this.cut(this.over(c, prince));
    this.emote(c, EMOTES.dots);
    await this.say("haru", translate("Si el príncipe está muerto... entonces, ¿quién es ese?"));
    this.emote(l, EMOTES.gasp);
    await this.say("lain", translate("Haru, no te muevas. Ese aire helado... es como en el barco."));
    prince.face(ts.x, ts.y);
    this.cut(CAMERA_SHOTS.prince);
    await this.say("prince", translate("Je, je, je... Qué lástima. Con lo bien que iba la ceremonia."));
    this.hush();
    this.emote(princess, EMOTES.omg);
    game.addFx(fxSprite("fx_smoke", prince.x, prince.y, { add: false, scale: 1.6 }));
    this.portal(prince.x, prince.y, [0.4, 0.8, 0.3], 1.3);
    audio.play("ef_teleportation", 0.6);
    prince.view.visible = false;
    const u = this.beast("orc_hero", prince.x, prince.y);
    u.face(0, 1);
    await this.wait(0.9);
    for (const guest of this.guests) this.emote(guest.n, this.rnd() < 0.5 ? EMOTES.omg : EMOTES.wah);
    for (const mate of this.mates) this.emote(mate, EMOTES.angry);
    await this.say(
      "orc_hero",
      translate(
        "¡Humanos estúpidos! Un simple conjuro de cambio de forma y me abrís las puertas de vuestro castillo.",
      ),
    );
    this.cut(this.over(l, u));
    this.emote(c, EMOTES.angry);
    await this.say("haru", translate("¡Lo sabía! ¡Ese príncipe olía a orco desde la entrada!"));
    await this.say("lain", translate("¡Cuidado! ¡Va a por el rey!"));
    this.hush();
    this.cut(CAMERA_SHOTS.blow);
    await this.walkBeast(u, Ds.x + 1.8 * HALF_CELL, Ds.y + 2.2 * HALF_CELL, 200);
    u.face(Ds.x - u.x, Ds.y - u.y);
    u.setState("attack");
    await this.wait(0.25);
    audio.play("ef_bash", 0.8);
    game.addFx(NJ(Ds.x, Ds.y - 30));
    game.shake(0.3, 5);
    king.swap("npc_king_hurt");
    await this.wait(0.6);
    this.idle(u);
    this.emote(princess, EMOTES.sob);
    this.cut(CAMERA_SHOTS.couple);
    await this.say("princess", translate("¡Padre!"));
    this.cut(CAMERA_SHOTS.blow);
    await this.say("orc_hero", translate("¡Orcos! ¡Al asalto! ¡Que no quede nadie en pie!"));
    this.hush();
    this.cut(CAMERA_SHOTS.assault);
    const h = this.guests.filter((guest) => guest.orc);
    for (const m of h) {
      game.addFx(fxSprite("fx_smoke", m.n.x, m.n.y, { add: false, scale: 1.3 }));
      this.portal(m.n.x, m.n.y, [0.4, 0.8, 0.3], 1);
      m.n.view.visible = false;
      const f = this.beast(m.orc, m.n.x, m.n.y);
      f.face(ts.x - f.x, ts.y - f.y);
    }
    audio.play("ef_teleportation", 0.6);
    for (const guest of this.guests) {
      if (!guest.orc) {
        this.emote(guest.n, this.rnd() < 0.5 ? EMOTES.omg : EMOTES.wah);
      }
    }
    await this.wait(0.7);
    for (const beast of this.beasts.slice(-h.length))
      this.walkBeast(beast, beast.x + (ts.x - beast.x) * 0.45, beast.y + (ts.y - beast.y) * 0.3, 150);
    for (let m = 0; m < 10; m++) {
      const f = as[m % 2],
        g = this.beast(
          m % 3 === 2 ? "orc_lady" : "orc_warrior",
          f.x + (this.rnd() - 0.5) * 3 * HALF_CELL,
          f.y + this.rnd() * 1.5 * HALF_CELL,
        );
      this.walkBeast(
        g,
        f.x + (this.rnd() - 0.5) * 5 * HALF_CELL,
        f.y - (6 + this.rnd() * 8) * HALF_CELL,
        140,
      );
    }
    for (const guest of this.guests) {
      if (!guest.orc) {
        this.emote(guest.n, this.rnd() < 0.5 ? EMOTES.wah : EMOTES.sweat);
      }
    }
    for (const m of [...this.mates, l, c]) m.face(as[m.x < ts.x ? 0 : 1].x, as[0].y);
    l.p.attack();
    c.p.attack();
    audio.play("gs_tripleaction", 0.3, 2);
    await this.wait(2.2);
    await this.blackout(1, 1);
    await this.say("princess", translate("¡Soltadme! ¡Padre! ¡Padre...!"), true);
    await this.say(
      "orc_hero",
      translate(
        "La princesa se viene conmigo. Si el rey la quiere de vuelta, que venga a buscarla a las tierras de los orcos... si sobrevive.",
      ),
      true,
    );
    this.hush();
    await this.aftermath([bishop, princess, prince]);
  }
  async aftermath(t) {
    const s = this.g;
    this.fallHall(t);
    this.placePlayer(Bn.x, Bn.y, Ds.x, Ds.y);
    this.cut(CAMERA_SHOTS.kingDown);
    await this.wait(0.4);
    await this.blackout(0, 1.4);
    await this.say("king_hurt", translate("Mi hija... se la ha llevado..."));
    const [n, o] = [this.lain, this.haru];
    this.cut(this.over(this.g.player, n));
    n.face(this.g.player.x, this.g.player.y);
    o.face(this.g.player.x, this.g.player.y);
    await this.say("lain", translate("¡Sigues en pie! Los demás... no se mueven."));
    this.emote(o, EMOTES.angry);
    await this.say(
      "haru",
      translate("Esos orcos van a pagar por esto. Lain, tú cubre la izquierda. ¡Que no lleguen al rey!"),
    );
    for (let i = 0; i < P8; i++) {
      const r = as[i % 2];
      s.storySpawn(
        i % 3 === 2 ? "orc_lady" : "orc_warrior",
        r.x + (this.rnd() - 0.5) * 3 * HALF_CELL,
        r.y - this.rnd() * 3 * HALF_CELL,
      );
    }
    this.cut(CAMERA_SHOTS.assault);
    await this.say(
      "king_hurt",
      translate("Los orcos siguen entrando... No dejes que lleguen hasta el trono..."),
    );
    this.hush();
    s.player.facingX = 0;
    s.player.facingY = 1;
    await this.backToPlayer(1.2);
    this.end();
    this.phase = "defend";
    this.quest(translate("Aguanta el asalto orco junto al rey: {time}", { time: "1:30" }), null);
    s.storyLevels(j8, ["potion", "elixir", "blessing", "dish", "deity"]);
  }
  async highOrc() {
    this.phase = "highorc";
    const game = this.g,
      player = this.g.player;
    game.fadeMobs(1 / 0, true);
    this.target = null;
    this.begin();
    await this.wait(0.6);
    this.placePlayer(Bn.x, Bn.y + 1.5 * HALF_CELL, as[0].x, as[0].y);
    [this.lain, this.haru].forEach((c, u) => {
      if (c) {
        c.goal = null;
        [c.p.x, c.p.y] = this.walkable(player.x + (u ? 2.4 : -2.4) * HALF_CELL, player.y - 1 * HALF_CELL);
        c.face(as[0].x, as[0].y);
      }
    });
    const n = this.beast("high_orc", _S.x, _S.y);
    this.cut(CAMERA_SHOTS.entrance);
    await this.walkBeast(n, IS.x, IS.y, 160);
    await this.walkBeast(n, as[0].x, as[0].y, 140);
    await this.walkBeast(n, RS.x, RS.y, 130);
    n.face(player.x - n.x, player.y - n.y);
    this.cut(CAMERA_SHOTS.duel);
    await this.say(
      "high_orc",
      translate(
        "¿Este es el héroe que ha aguantado a mis guerreros? Mi señor Orc Hero me dejó tu cabeza de regalo.",
      ),
    );
    this.hush();
    await this.walkBeast(n, player.x - 1.2 * HALF_CELL, player.y + 3.8 * HALF_CELL, 200);
    n.face(player.x - n.x, player.y - n.y);
    n.setState("attack");
    await this.wait(0.3);
    audio.play("ef_magnumbreak", 0.7);
    game.addFx(NJ(player.x, player.y - 30, 16756864));
    game.shake(0.35, 6);
    player.castLock = 600;
    player.sprite.play("hurt", false, true);
    player.hurtFlash = 300;
    const o = [this.lain, this.haru];
    for (const c of o) {
      c.hold = "sit";
      c.face(n.x, n.y);
    }
    await this.wait(0.5);
    this.idle(n);
    this.cut(this.over(player, o[1]));
    await this.say("haru", translate("Ugh... ¿Qué fuerza tiene este bicho...?"));
    await this.say("lain", translate("¡Haru! ¡Levántate, por favor!"));
    this.hush();
    const i = [],
      r = [];
    this.cut(CAMERA_SHOTS.ring);
    for (let c = 0; c < 6; c++) {
      const u = as[c % 2],
        h = this.beast(c % 2 ? "orc_lady" : "orc_warrior", u.x + (this.rnd() - 0.5) * 2 * HALF_CELL, u.y),
        m = Math.PI * (0.15 + (0.7 * c) / 5) + Math.PI,
        [f, g] = this.walkable(
          player.x + Math.cos(m) * 5.5 * HALF_CELL,
          player.y - Math.sin(m) * 4.5 * HALF_CELL,
        );
      r.push(this.walkBeast(h, f, g, 190).then(() => h.face(player.x - h.x, player.y - h.y)));
      i.push(h);
    }
    await Promise.all(r);
    await this.wait(0.5);
    for (const [key, value] of i.entries())
      setTimeout(() => this.emote(value, key % 2 ? EMOTES.heh : EMOTES.gg), key * 140);
    await this.say(
      "orc_warrior",
      translate("¡Jo, jo, jo! ¿Este es el que nos ha tenido parados minuto y medio?"),
    );
    await this.say("orc_lady", translate("¡Te vamos a hacer pedazos y a colgarlos de las lámparas!"));
    this.cut(CAMERA_SHOTS.duel);
    await this.say("high_orc", translate("Tres crías y ni un adulto que las proteja. ¡Acabad con ellos!"));
    this.hush();
    for (const c of i) c.setState("attack");
    await this.wait(0.7);
    for (const c of i) this.idle(c);
    for (const c of as) this.portal(c.x, c.y - 2 * HALF_CELL, [1, 0.95, 0.7], 1.6);
    audio.play("ef_portal", 0.7, 2);
    const l = [
      { x: n.x - 2.4 * HALF_CELL, y: n.y + 1.8 * HALF_CELL },
      { x: player.x - 5.5 * HALF_CELL, y: player.y + 6.5 * HALF_CELL },
      { x: player.x + 2.5 * HALF_CELL, y: player.y + 1.5 * HALF_CELL },
      { x: player.x + 6 * HALF_CELL, y: player.y + 7 * HALF_CELL },
    ];
    this.elite.forEach((c, u) => {
      const h = as[u < 2 ? 0 : 1];
      [c.p.x, c.p.y] = this.walkable(h.x + (u % 2 ? 1 : -1) * HALF_CELL, h.y);
      c.p.view.visible = true;
      c.hold = null;
      this.walk(c, l[u].x, l[u].y, 300);
    });
    this.cut(CAMERA_SHOTS.eliteIn);
    await this.say("paladin", translate("¡Ni un paso más, orcos!"));
    for (const c of o) {
      c.hold = null;
      c.face(this.elite[1].x, this.elite[1].y);
    }
    this.emote(o[1], EMOTES.omg);
    await this.say("haru", translate("¡Es la élite de Prontera! ¡Y Selene va con ellos!"));
    this.emote(o[0], EMOTES.thanks);
    await this.say("lain", translate("¡Selene! ¡Estamos aquí!"));
    this.cut(this.over(o[0], this.elite[1]));
    this.elite[1].face(o[0].x, o[0].y);
    await this.say(
      "professor",
      translate(
        "Habéis aguantado mucho más de lo que nadie esperaba. Quedaos detrás de nosotros: ahora nos toca a nosotros.",
      ),
    );
    this.hush();
    await this.wait(0.6);
    for (const c of this.elite) c.face(n.x, n.y);
    for (const c of i) c.face(this.elite[1].x - c.x, this.elite[1].y - c.y);
    await this.eliteFight(n, i);
    await this.kingPlea();
    await this.ending();
  }
  async kingPlea() {
    const t = this.g,
      player = this.g.player,
      [n, o, i, r] = this.elite,
      [l, c] = [this.lain, this.haru],
      king = this.king;
    audio.music("prontera");
    this.clearBeasts();
    this.placePlayer(Bn.x, Bn.y, king.x, king.y);
    [l, c].forEach((h, m) => {
      h.goal = null;
      h.hold = null;
      this.walk(h, Bn.x + (m ? 2.4 : -2.4) * HALF_CELL, Bn.y + 1.2 * HALF_CELL, 180);
    });
    this.cut(CAMERA_SHOTS.gather);
    this.walk(n, king.x + 3 * HALF_CELL, king.y + 6 * HALF_CELL, 200);
    this.walk(o, king.x - 3.5 * HALF_CELL, king.y + 7 * HALF_CELL, 200);
    this.walk(r, king.x + 4 * HALF_CELL, king.y + 9 * HALF_CELL, 200);
    await this.walk(i, king.x - 1.6 * HALF_CELL, king.y + 1.2 * HALF_CELL, 200);
    for (const h of [n, o, r]) h.face(player.x, player.y);
    i.face(king.x, king.y);
    l.face(king.x, king.y);
    c.face(king.x, king.y);
    player.facingX = 0;
    player.facingY = 1;
    this.cut(this.over(player, n));
    await this.say("paladin", translate("Habéis aguantado contra toda una horda. No es poca cosa."));
    this.emote(r, EMOTES.ok);
    this.cut(CAMERA_SHOTS.kingDown);
    i.p.cast();
    audio.play("heal", 0.6);
    mm(t, king.x, king.y);
    await this.say("high_priest", translate("Majestad, no os mováis. La herida es profunda, pero viviréis."));
    await this.say("king_hurt", translate("Mi hija... ese monstruo se ha llevado a mi hija..."));
    this.cut(this.over(c, king));
    await this.say(
      "haru",
      translate("Lo vimos todo, Majestad. Orc Hero se la llevó... dijo que a las tierras de los orcos."),
    );
    this.emote(king, EMOTES.sob);
    this.cut(CAMERA_SHOTS.kingDown);
    await this.say("king_hurt", translate("Os lo ruego... traedla de vuelta."));
    this.cut(this.over(player, n));
    await this.say("paladin", translate("Lo haremos, Majestad. Tenéis mi palabra."));
    this.cut(this.over(player, l));
    l.face(player.x, player.y);
    await this.say("lain", translate("No pienso quedarme de brazos cruzados. ¿Verdad que tú tampoco?"));
    this.cut(this.over(player, o));
    await this.say(
      "professor",
      translate("Dejad que los sanadores se ocupen del rey. Fuera: tenemos mucho que planear."),
    );
    this.hush();
  }
  async eliteFight(t, s) {
    var $, C;
    const game = this.g,
      player = this.g.player,
      [i, r, l, c] = this.elite,
      u = s.filter((L) => L.x < player.x),
      h = s.filter((L) => L.x >= player.x),
      m = (L) => {
        L.setState("hurt");
        this.wait(0.3).then(() => !L.dead && this.idle(L));
      },
      f = (L) => L && game.addFx(L);
    this.cut(this.over(c, u[0] ?? t));
    await this.say("sniper", translate("Seis orcos y uno grande. Me quedo con los de la izquierda."));
    this.hush();
    this.cut(CAMERA_SHOTS.fightLeft);
    c.p.cast();
    for (let L = 0; L < 3; L++) {
      for (const T of u) {
        f(burstParticles(T.x, T.y - 20, fxTexture("tex_pok2"), 6, 16773840, 500, 2 * HALF_CELL, 0.3));
        f(hitSpark(T.x, T.y));
        m(T);
      }
      audio.play("hit_arrow", 0.6, 3);
      await this.wait(0.16);
    }
    const g = u.reduce((L, T) => L + T.x, 0) / Math.max(1, u.length) || player.x,
      y = u.reduce((L, T) => L + T.y, 0) / Math.max(1, u.length) || player.y;
    c.face(g, y);
    c.p.attack();
    audio.play("hit_arrow", 0.8, 2);
    const p = I1(2.3);
    p.tint = 13152511;
    p.alpha = 0.85;
    const b = { x: c.x + (g - c.x) * 2.2, y: c.y + (y - c.y) * 2.2 };
    f(zS(p, c, b, 450, Math.PI));
    await this.wait(0.25);
    for (const L of u) {
      f(hitSpark(L.x, L.y));
      L.setState("dead");
    }
    await this.wait(0.5);
    this.cut(this.over(r, h[0] ?? t));
    r.face(
      (($ = h[0]) == null ? undefined : $.x) ?? player.x,
      ((C = h[0]) == null ? undefined : C.y) ?? player.y,
    );
    r.p.cast();
    f(anchorTo(Es(r.x, r.y), r));
    audio.play("ef_beginspell", 0.6);
    await this.wait(0.7);
    this.cut(CAMERA_SHOTS.fightRight);
    const v = h.reduce((L, T) => L + T.x, 0) / Math.max(1, h.length) || player.x,
      x = h.reduce((L, T) => L + T.y, 0) / Math.max(1, h.length) || player.y;
    audio.play("magician_thunderstorm", 0.8);
    for (let L = 0; L < 14; L++) {
      const T = this.rnd() * Math.PI * 2,
        q = this.rnd() * 3.5 * HALF_CELL;
      if (
        (ik(["ef_lightbolt"], 0.25, 2),
        f(effectAt("str_lightning", v + Math.cos(T) * q, x + Math.sin(T) * q, 0.6, 0)),
        L % 3 === 0)
      )
        for (const j of h) m(j);
      await this.wait(0.16);
    }
    for (const L of h) L.setState("dead");
    await this.wait(0.4);
    this.cut(this.over(l, player));
    l.face(player.x, player.y);
    l.p.cast();
    audio.play("heal", 0.6);
    mm(game, player.x, player.y, () => player);
    game.healPlayer(game.stats.maxHp);
    await this.wait(0.5);
    audio.play("ef_angelus", 0.5);
    f(anchorTo(effectAt("str_angelus", player.x, player.y, 0.8, 0), player));
    await this.say("high_priest", translate("Aguanta. Odín todavía no ha terminado contigo."));
    this.hush();
    this.cut(CAMERA_SHOTS.duelSide);
    i.face(t.x, t.y);
    t.face(i.x - t.x, i.y - t.y);
    i.p.cast();
    audio.play("ef_endure", 0.5);
    f(anchorTo(effectAt("str_guardstance", i.x, i.y, 0.9, 0), i));
    await this.wait(0.6);
    const angle = Math.atan2(t.y - i.y, t.x - i.x);
    i.p.cast();
    audio.play("ef_shieldpress", 0.6);
    f(Qu(game, i.x, i.y, angle, 3 * HALF_CELL, 0.25, 16773824));
    f(Tf(t.x, t.y));
    m(t);
    await this.wait(0.5);
    for (let L = 0; L < 2; L++) {
      i.p.attack();
      audio.play("hit_sword", 0.7, 2);
      f(effectAt("str_cross", t.x, t.y, 0.55, 0));
      f(hitSpark(t.x, t.y));
      m(t);
      await this.wait(0.12);
    }
    await this.wait(0.3);
    t.setState("attack");
    await this.wait(0.25);
    audio.play("ef_shieldpress", 0.7);
    f(Tf(i.x, i.y - 30));
    game.shake(0.25, 4);
    await this.wait(0.4);
    this.idle(t);
    this.cut(this.over(i, t));
    await this.say("paladin", translate("¡Ahora, todos a la vez!"));
    this.hush();
    this.cut(CAMERA_SHOTS.finale);
    c.face(t.x, t.y);
    r.face(t.x, t.y);
    l.face(t.x, t.y);
    c.p.attack();
    audio.play("hit_arrow", 0.8, 2);
    const M = I1(2.3);
    M.tint = 13152511;
    f(zS(M, c, t, 300, Math.PI));
    await this.wait(0.3);
    f(hitSpark(t.x, t.y));
    m(t);
    r.p.cast();
    audio.play("meteor", 0.7);
    for (let L = 0; L < 5; L++) {
      f(
        Nf(
          ["str_meteor1", "str_meteor2", "str_meteor3", "str_meteor4"],
          t.x + (this.rnd() - 0.5) * 2.5 * HALF_CELL,
          t.y + (this.rnd() - 0.5) * 2.5 * HALF_CELL,
          1.8,
          0,
        ),
      );
      if (L % 2 === 0) {
        m(t);
      }
      await this.wait(0.2);
    }
    l.p.cast();
    audio.play("magnus", 0.7);
    for (let L = 0; L < 3; L++) {
      f(effectAt("str_cross", t.x, t.y, 1, 0));
      m(t);
      await this.wait(0.3);
    }
    i.p.cast();
    audio.play("ef_signum", 0.8);
    groundRing(game, i, 4 * HALF_CELL, 16770442);
    f(effectAt("str_cross", i.x, i.y, (4 * HALF_CELL) / 110, 0));
    game.shake(0.5, 8);
    await this.wait(0.4);
    t.setState("dead");
    const E = Object.values(assets.sheetInfo("high_orc").action("die").sounds)[0];
    if (E) {
      audio.play(E, 0.8);
    }
    await this.wait(1.3);
  }
  async ending() {
    var g;
    this.phase = "end";
    const t = this.g,
      player = this.g.player,
      player2 = t.player,
      [o, i, r, l] = this.elite,
      [c, u] = [this.lain, this.haru];
    t.mvpsKilled.push("high_orc");
    await this.blackout(1, 1);
    this.placePlayer(Dp.x, Dp.y, ql[0].x, ql[0].y);
    this.elite.forEach((y, p) => {
      y.goal = null;
      y.hold = null;
      [y.p.x, y.p.y] = this.walkable(ql[p].x, ql[p].y);
      y.face(Dp.x, Dp.y);
    });
    [c, u].forEach((y, p) => {
      y.goal = null;
      y.hold = null;
      [y.p.x, y.p.y] = this.walkable(OS[p].x, OS[p].y);
      y.face(ql[0].x, ql[0].y);
    });
    this.cut(CAMERA_SHOTS.gate);
    await this.wait(0.3);
    await this.blackout(0, 1.4);
    this.cut(this.over(player, o));
    await this.say(
      "paladin",
      translate(
        "El rey está a salvo con los sanadores de la iglesia. Pero la princesa sigue en poder de Orc Hero.",
      ),
    );
    this.cut(this.over(player, r));
    await this.say(
      "high_priest",
      translate(
        "Le hemos dado nuestra palabra a Su Majestad: la traeremos de vuelta. Y no hay tiempo que perder.",
      ),
    );
    this.cut(this.over(player, i));
    await this.say(
      "professor",
      translate(
        "Los orcos no salieron de la nada. Sus tribus se esconden en los campos de Geffen: allí empezaremos a buscar su paradero.",
      ),
    );
    this.cut(this.over(player, l));
    await this.say(
      "sniper",
      translate("Salimos hacia Geffen al amanecer. Hay que investigar antes de que se la lleven más lejos."),
    );
    this.cut(this.over(player, u));
    this.emote(u, EMOTES.angry);
    await this.say("haru", translate("¡Nosotros también vamos! Esta vez no pienso adelantarme... mucho."));
    this.emote(c, EMOTES.sweat);
    await this.say("lain", translate("Haru... Selene, contad con nosotros. Le debemos mucho a este reino."));
    this.cut(this.over(player, i));
    this.emote(i, EMOTES.ok);
    await this.say(
      "professor",
      translate("Contaba con ello. Y contigo también: hoy has demostrado de lo que eres capaz."),
    );
    const look = t.look,
      m = promotionsFor(t.classDef.id),
      f = look && this.alreadyPromoted();
    if (f) {
      this.cut(this.over(player, o));
      await this.say(
        "paladin",
        translate("Ya llevas el uniforme de {job}. Te esperamos en Geffen.", { job: f }),
      );
    } else if (!m.length || !look) {
      this.cut(this.over(player, r));
      await this.say(
        "high_priest",
        translate("Tu camino es distinto al nuestro... pero tu valor es el mismo. Ven con nosotros."),
      );
    } else {
      this.cut(this.over(player, o));
      await this.say(
        "paladin",
        translate(
          "Para lo que nos espera en Geffen no basta con lo que sabes ahora. Ha llegado el momento de dar el siguiente paso.",
        ),
      );
      this.cut(this.over(player, l));
      await this.say("sniper", translate("Elige tu camino."));
      this.hush();
      const y = await this.choosePromotion(look.look.gender);
      t.promotion = y.id;
      t.recomputeStats();
      const p = await nJ(y.id, look.look, look.equip),
        b = this.over(o, player2);
      this.cut(b);
      player2.facingX = b.eye.x - player2.x;
      player2.facingY = b.eye.y - player2.y;
      this.portal(player2.x, player2.y, [1, 0.95, 0.7], 1.4);
      audio.play("levelup", 0.7);
      await this.wait(0.5);
      player2.sprite.setSheets(p);
      for (const v of [...this.elite, c, u]) this.emote(v, EMOTES.grats);
      await this.wait(1);
      await this.say(
        "paladin",
        translate("Bienvenido a la élite, {job}.", { job: jobName(y, look.look.gender) }),
      );
    }
    if ((g = t.storyRewards) != null && g.call(t).length) {
      this.cut(this.over(player, o));
      await this.say(
        "paladin",
        translate(
          "Y toma esto: la insignia de la patrulla de Prontera. En Geffen te abrirá todas las puertas.",
        ),
      );
      this.hush();
      await this.chooseReward();
    }
    this.cut(CAMERA_SHOTS.gate);
    await this.say("lain", translate("¡Nos vemos al amanecer, camino de Geffen!"));
    this.hush();
    await this.wait(0.5);
    document.body.classList.remove("cutscene");
    document.getElementById("story").classList.add("hidden");
    t.storyWin();
  }
  over(t, s) {
    const n = t.x - s.x,
      o = t.y - s.y,
      dist = Math.hypot(n, o) || 1,
      r = 7.5 * HALF_CELL,
      l = 2.2 * HALF_CELL,
      c = t.x + (n / dist) * r - (o / dist) * l,
      u = t.y + (o / dist) * r + (n / dist) * l;
    return { eye: { x: c, y: u }, h: 4.6, at: { x: (t.x + s.x) / 2, y: (t.y + s.y) / 2 }, fov: 40 * MA };
  }
  alreadyPromoted() {
    const look = this.g.look;
    return look != null && look.promotion ? jobName(jobInfo(look.promotion), look.look.gender) : null;
  }
  async choosePromotion(t) {
    const storyEl = document.getElementById("story");
    storyEl.classList.add("hidden");
    const n = await wA(this.g.classDef, t);
    storyEl.classList.remove("hidden");
    return n;
  }
  fight(t, s, n) {
    const game = this.g,
      player = this.g.player,
      [r, l] = [player.x + (s ? 2.2 : -2.2) * HALF_CELL, player.y + 1.4 * HALF_CELL],
      dist = Math.hypot(r - t.x, l - t.y);
    let u = 0,
      h = 0;
    if (dist > 15 * HALF_CELL) [t.p.x, t.p.y] = this.walkable(r, l);
    else if (dist > 0.6 * HALF_CELL) {
      const g = Math.min(1.3, dist / (3 * HALF_CELL)) * 180;
      u = (r - t.x) / dist;
      h = (l - t.y) / dist;
      const y = t.x + u * g * n,
        p = t.y + h * g * n;
      [t.p.x, t.p.y] = game.walk ? game.walk.resolve(t.x, t.y, y, p) : [y, p];
    }
    if ((t.update(n, u, h), (this.shotCd[s] -= n) > 0)) return;
    let m = null,
      f = NS;
    for (const g of game.enemiesInRadius(t.x, t.y, NS)) {
      const dist2 = Math.hypot(g.x - t.x, g.y - t.y);
      if (!(g.hiddenUntil > game.time || dist2 >= f)) {
        m = g;
        f = dist2;
      }
    }
    if (m) {
      this.shotCd[s] = T8 + s * 0.15;
      t.face(m.x, m.y);
      t.p.attack();
      audio.play("gs_tripleaction", 0.22, 2);
      game.addFx(NJ(m.x, m.y - 25 * (m.def.scale ?? 1)));
      game.damageEnemy(m, m.maxHp * A8, { part: s ? "Haru" : "Lain", fromX: t.x, fromY: t.y, knock: 50 });
    }
  }
  addActor(t) {
    this.g.entityLayer.addChild(t.p.view);
    return t;
  }
  async walkPath(t, s, n) {
    for (const o of s) await this.walk(t, o.x, o.y, n);
  }
  placePlayer(t, s, n, o) {
    var l;
    this.loops.delete("walkPlayer");
    const player = this.g.player;
    [player.x, player.y] = this.walkable(t, s);
    const dist = Math.hypot(n - player.x, o - player.y) || 1;
    [player.facingX, player.facingY] = [(n - player.x) / dist, (o - player.y) / dist];
    if ((l = this.g.walk) != null) {
      l.updateFlow(player.x, player.y);
    }
  }
  walkPlayer(t, s = 150) {
    const player = this.g.player,
      o = t.map((r) => this.walkable(r.x, r.y));
    let clock = this.clock;
    this.loop("walkPlayer", 0, () => {
      let r = s * (this.clock - clock);
      for (clock = this.clock; o.length && r > 0; ) {
        const [l, c] = o[0],
          dist = Math.hypot(l - player.x, c - player.y);
        if (dist <= r) {
          [player.x, player.y] = [l, c];
          o.shift();
          r -= dist;
          continue;
        }
        [player.facingX, player.facingY] = [(l - player.x) / dist, (c - player.y) / dist];
        player.x += player.facingX * r;
        player.y += player.facingY * r;
        r = 0;
      }
      if (!o.length) {
        this.loops.delete("walkPlayer");
        return;
      }
      player.sprite.play("walk");
      player.castLock = 120;
    });
  }
  beast(t, s, n) {
    const o = this.prop(t, s, n);
    o.sprite.play("idle");
    this.beasts.push(o);
    return o;
  }
  clearBeasts() {
    for (const beast of this.beasts) {
      if (!beast.view.destroyed) {
        beast.view.destroy({ children: true });
      }
    }
    this.beasts = [];
  }
  idle(t) {
    if (!(t.view.destroyed || t.dead)) {
      t.setState("move");
      t.sprite.play("idle");
    }
  }
  walkBeast(t, s, n, o) {
    const [i, r] = this.walkable(s, n),
      l = "beast" + Math.random().toString(36).slice(2);
    let clock = this.clock;
    return new Promise((u) =>
      this.loop(l, 0, () => {
        if (t.view.destroyed) {
          this.loops.delete(l);
          u();
          return;
        }
        const h = o * (this.clock - clock);
        clock = this.clock;
        const dist = Math.hypot(i - t.x, r - t.y);
        if (dist <= h) {
          [t.x, t.y] = [i, r];
          this.loops.delete(l);
          if (t.state === "move") {
            t.sprite.play("idle");
          }
          u();
          return;
        }
        if (t.state === "move") {
          t.sprite.play("walk");
        }
        t.face(i - t.x, r - t.y);
        t.x += ((i - t.x) / dist) * h;
        t.y += ((r - t.y) / dist) * h;
      }),
    );
  }
}
function zS(a, e, t, s, n = 0) {
  const [o, i] = eN(t.x - e.x, t.y - e.y);
  a.rotation = Math.atan2(i, o) + n;
  let r = 0;
  const l = {
    view: a,
    lift: 40,
    anchor: { x: e.x, y: e.y },
    update(c) {
      r += c;
      const u = Math.min(1, r / s);
      l.anchor = { x: e.x + (t.x - e.x) * u, y: e.y + (t.y - e.y) * u };
      return u >= 1;
    },
  };
  return l;
}

export { I8 };
