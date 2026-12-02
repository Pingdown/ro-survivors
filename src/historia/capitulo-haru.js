import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import {
  $8,
  $S,
  AS,
  Bf,
  CS,
  Cc,
  ES,
  HALF_CELL,
  Ip,
  LS,
  M8,
  MS,
  Pl,
  Rn,
  S8,
  SA,
  SS,
  Ss,
  TS,
  _d,
  a0,
  b8,
  bo,
  cellCenter,
  e0,
  f8,
  g8,
  k8,
  kA,
  m8,
  nn,
  pr,
  ps,
  qd,
  t0,
  v8,
  w8,
  x8,
  xA,
  y8,
} from "./base.js";
import { audio } from "../motor/recursos.js";
import { cameraRig } from "../motor/camera.js";
import { translate } from "../i18n/traducao.js";
import { nJ } from "../motor/png.js";
import { NJ, fxSprite } from "../habilidades/tipo-zeny.js";

class C8 extends kA {
  constructor(t) {
    super(t);
    __publicField(this, "phase", "island");
    __publicField(this, "lain", null);
    __publicField(this, "haru", null);
    __publicField(this, "selene", null);
    __publicField(this, "following", false);
    __publicField(this, "shotCd", 0);
    __publicField(this, "ghost", null);
    __publicField(this, "boss", null);
    __publicField(this, "locks");
    __publicField(this, "floor2", []);
    __publicField(this, "talked", new Set());
    __publicField(this, "lockTalked", new Set());
    __publicField(this, "drakeDoor", -1);
    __publicField(this, "ready");
    __publicField(this, "speakers", {
      selene: { name: "Selene", color: "#7a5bb4", actor: () => this.selene },
      lain: { name: "Lain", color: "#c0508a", actor: () => this.lain },
      haru: { name: "Haru", color: "#3a7fc0", actor: () => this.haru },
      ghostring: { name: "Ghostring", color: "#7a5bb4", sprite: "ghostring" },
      drake: { name: "Drake", color: "#c0392b", sprite: "drake" },
    });
    __publicField(this, "home", { zoom: 0, yaw: 0 });
    if (
      (this.begin(),
      this.blackout(1, 0),
      (t.outdoors = true),
      (t.spawnHold = true),
      t.map.warps.forEach((warp, r) => {
        var l;
        if (!(warp.from[0] < 200 || warp.from[0] >= 400 || warp.name === "H'-H")) {
          this.floor2.push(r);
          if (warp.name === "C-C'") {
            this.drakeDoor = r;
          }
          if ((l = t.walk) != null) {
            l.setWarpOpen(r, false);
          }
        }
      }),
      t.walk)
    )
      for (const i of [Pl, a0, Ss, ps, nn, Rn, e0, t0, pr, bo, qd, _d, ...Ip])
        [i.x, i.y] = t.walk.nearestWalkable(i.x, i.y);
    this.locks = b8.map((i) => ({ ...this.againstWall(i), on: false, charge: 0, ring: null }));
    const player = t.player;
    [player.x, player.y] = this.walkable(pr.x, pr.y);
    player.facingX = bo.x - player.x;
    player.facingY = bo.y - player.y;
    this.ready = Promise.all([
      nJ("gunslinger", xA, { weapon: Bf }),
      nJ("gunslinger", SA, { weapon: Bf }),
      nJ("professor", x8, { weapon: 1601 }),
    ]).then(([i, r, l]) => {
      this.lain = new Cc(i, qd.x, qd.y, "gunslinger");
      this.haru = new Cc(r, _d.x, _d.y, "gunslinger");
      this.selene = new Cc(l, bo.x, bo.y, "mage");
      this.lain.face(bo.x, bo.y);
      this.haru.face(bo.x, bo.y);
      this.selene.face(pr.x, pr.y);
      t.entityLayer.addChild(this.lain.p.view, this.haru.p.view, this.selene.p.view);
    });
    const o = (i) => Math.hypot(i.x - t.player.x, i.y - t.player.y) < t.world3d.viewReach + 200;
    this.loop("barrier", 0.6, () => o(ps) && this.portal(ps.x, ps.y, [0.85, 0.3, 0.75], 1.5));
    this.locks.forEach((lock, r) =>
      this.loop(
        "lock" + r,
        0.9,
        () =>
          o(lock) &&
          this.portal(lock.x, lock.y, lock.on ? [0.55, 0.85, 1] : [0.85, 0.3, 0.75], lock.on ? 0.8 : 0.6),
      ),
    );
    this.loop(
      "forcefield",
      0.8,
      () =>
        this.phase !== "island" &&
        this.phase !== "end" &&
        o(nn) &&
        this.portal(nn.x, nn.y, [1, 0.85, 0.45], 1),
    );
    this.start();
  }
  destroy() {
    var t;
    super.destroy();
    for (const lock of this.locks) {
      if ((t = lock.ring) != null) {
        t.dispose();
      }
    }
  }
  step(t, s) {
    var n, o, i, r;
    if (
      ((n = this.ghost) == null || n.updateView(t * 1e3, this.g.time),
      (o = this.haru) == null || o.update(t),
      (i = this.selene) == null || i.update(t),
      s)
    ) {
      if ((r = this.lain) != null) {
        r.update(t);
      }
      return;
    }
    this.updateLain(t);
    this.checkPhase(t);
  }
  updateLain(t) {
    var h;
    const lain = this.lain,
      game = this.g;
    if (!lain) return;
    if (!this.following) {
      lain.update(t);
      return;
    }
    const player = this.g.player,
      dist = Math.hypot(player.x - lain.x, player.y - lain.y);
    let r = 0,
      l = 0;
    if (dist > 520) {
      const dist2 = Math.hypot(player.facingX, player.facingY) || 1,
        f = player.x - (player.facingX / dist2) * 50,
        g = player.y - (player.facingY / dist2) * 50,
        [y, p] = game.walk && game.walk.lineClear(player.x, player.y, f, g) ? [f, g] : [player.x, player.y];
      [lain.p.x, lain.p.y] = [y, p];
      game.addFx(fxSprite("fx_smoke", y, p, { add: false, scale: 0.6 }));
    } else if (dist > 75) {
      const m = ((h = game.walk) == null ? undefined : h.flowDir(lain.x, lain.y)) ?? [
          (player.x - lain.x) / dist,
          (player.y - lain.y) / dist,
        ],
        f = Math.min(1.25, dist / 140) * 175;
      r = m[0];
      l = m[1];
      const g = lain.x + r * f * t,
        y = lain.y + l * f * t;
      [lain.p.x, lain.p.y] = game.walk ? game.walk.resolve(lain.x, lain.y, g, y) : [g, y];
    }
    if ((lain.update(t, r, l), (this.shotCd -= t) > 0)) return;
    let c = null,
      u = TS;
    for (const m of game.enemiesInRadius(lain.x, lain.y, TS)) {
      const dist2 = Math.hypot(m.x - lain.x, m.y - lain.y);
      if (
        !(
          m.hiddenUntil > game.time ||
          dist2 >= u ||
          (game.walk && !game.walk.lineClear(lain.x, lain.y, m.x, m.y))
        )
      ) {
        c = m;
        u = dist2;
      }
    }
    if (c) {
      this.shotCd = S8;
      lain.face(c.x, c.y);
      lain.p.attack();
      audio.play("gs_tripleaction", 0.25, 2);
      game.addFx(NJ(c.x, c.y - 25 * (c.def.scale ?? 1)));
      game.damageEnemy(c, c.maxHp * (c.def.boss ? $8 : M8), {
        part: "Lain",
        fromX: lain.x,
        fromY: lain.y,
        knock: 60,
      });
    }
  }
  checkPhase(t) {
    const s = this.g,
      player = s.player,
      o = (i, r) => Math.hypot(i.x - player.x, i.y - player.y) < r;
    switch (this.phase) {
      case "explore":
        if (o(Pl, f8 * HALF_CELL)) {
          this.cue("kidnap");
        } else {
          this.checkTalks(o);
        }
        break;
      case "rescue":
        if (o(Ss, y8 * HALF_CELL)) {
          this.cue("ghostFight");
        }
        break;
      case "descend":
        if (s.lowerFloor) {
          this.cue("below");
        }
        break;
      case "barrier":
        if (o(ps, 9 * HALF_CELL)) {
          this.cue("barrier");
        }
        break;
      case "locks":
        this.updateLocks(t);
        break;
      case "enter":
        if (player.y / HALF_CELL < v8 && Math.abs(player.x - nn.x) < 22 * HALF_CELL) {
          this.cue("drakeIntro");
        }
        break;
      case "drake":
        if (this.boss && this.boss.hp <= this.boss.hpFloor + 1) {
          this.cue("ending");
        }
        break;
    }
  }
  cue(t, s = 0) {
    if (t === "kidnap") {
      this.kidnap();
    } else {
      if (t === "ghostFight") {
        this.ghostFight();
      } else {
        if (t === "freeLain") {
          this.freeLain();
        } else {
          if (t === "talk") {
            this.talk(s);
          } else {
            if (t === "below") {
              this.phase = "barrier";
              this.quest(translate("Busca a Haru en la bodega"), ps);
            } else {
              if (t === "barrier") {
                this.barrier();
              } else {
                if (t === "lock") {
                  this.activateLock(s);
                } else {
                  if (t === "lockTalk") {
                    this.lockTalk(s);
                  } else {
                    if (t === "drakeIntro") {
                      this.drakeIntro();
                    } else {
                      if (t === "ending") {
                        this.ending();
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  checkTalks(t) {
    const walk = this.g.walk,
      player = this.g.player,
      o = (r) => {
        const dist = Math.hypot(player.x - r.at.x, player.y - r.at.y);
        return (
          dist >= r.deep * HALF_CELL &&
          dist < 18 * HALF_CELL &&
          (!walk || walk.lineClear(r.at.x, r.at.y, player.x, player.y))
        );
      },
      idx = MS.findIndex((r, l) => !this.talked.has(l) && (r.deep ? o(r) : t(r.at, r.r * HALF_CELL)));
    if (idx >= 0) {
      this.cue("talk", idx);
    }
  }
  onKill(t) {
    if (t === this.boss && this.phase === "ghostring") {
      this.cue("freeLain");
    }
  }
  async start() {
    await this.ready;
    const t = this.g,
      selene = this.selene,
      lain = this.lain,
      haru = this.haru;
    this.cut(SS);
    await this.blackout(0, 1.2);
    await this.wait(0.3);
    await this.say(
      "selene",
      translate(
        "Bienvenidos a vuestra primera misión oficial. Soy Selene, de la élite de Prontera: hoy estáis a mis órdenes.",
      ),
    );
    await this.say(
      "selene",
      translate(
        "Desde hace semanas los pescadores de Alberta ven luces en el barco hundido por la noche, y dos de sus barcas no han vuelto a puerto.",
      ),
    );
    await this.say(
      "selene",
      translate(
        "Dicen que dentro del casco se oyen cantos y órdenes de abordaje. La tripulación del capitán Drake lleva siglos en el fondo del mar... y algo la está despertando.",
      ),
    );
    await this.say(
      "selene",
      translate(
        "Vuestra tarea es entrar, averiguar qué pasa y volver a contármelo. Nada de heroicidades: si veis algo que os supera, salís.",
      ),
    );
    haru.face(this.g.player.x, this.g.player.y);
    await this.say("haru", translate("¿Unos cuantos peces y esqueletos podridos? Esto es pan comido."));
    haru.face(Ip[0].x, Ip[0].y);
    await this.say("haru", translate("¡Os espero dentro... si es que llegáis! ¡Me adelanto!"));
    this.hush();
    const i = (async () => {
      for (const l of Ip) await this.walk(haru, l.x, l.y, 260);
    })();
    await this.wait(0.5);
    lain.face(haru.x, haru.y);
    await this.say("lain", translate("¡Haru, espera! ¡No vayas tú solo!"));
    await i;
    audio.play("ef_teleportation", 0.4);
    await this.fadeOut([haru.p.view], 0.4);
    await this.say("lain", translate("Siempre igual... Mi hermano tiene que ser el primero en todo."));
    selene.face(lain.x, lain.y);
    await this.say(
      "selene",
      translate("Id tras él antes de que se meta en un lío. Y traédmelo de una pieza."),
    );
    lain.face(this.g.player.x, this.g.player.y);
    await this.say("lain", translate("Vamos. Lo encontraremos antes de que haga alguna tontería."));
    this.hush();
    await this.blackout(1, 0.8);
    t.outdoors = false;
    const player = t.player;
    [player.x, player.y] = this.walkable(e0.x, e0.y);
    player.facingX = 0;
    player.facingY = -1;
    [lain.p.x, lain.p.y] = [t0.x, t0.y];
    lain.face(lain.x, lain.y - 100);
    [haru.p.x, haru.p.y] = [nn.x, nn.y];
    haru.p.view.alpha = 1;
    haru.hold = "sit";
    haru.face(Rn.x, Rn.y + 100);
    selene.p.view.visible = false;
    this.normal(player.x, player.y - HALF_CELL);
    await this.blackout(0, 1);
    await this.say("lain", translate("Qué oscuro está esto... ¿Haru? ¡Haru!"));
    await this.say(
      "lain",
      translate(
        "Nada. Si lo conozco, habrá ido directo hacia lo más hondo del barco. Busquemos la escalera a la bodega.",
      ),
    );
    this.end();
    this.following = true;
    this.phase = "explore";
    this.quest(translate("Busca a Haru: encuentra la escalera a la bodega"), Pl);
  }
  async talk(t) {
    const s = MS[t],
      lain = this.lain;
    if (!(!s || !lain || this.talked.has(t))) {
      this.talked.add(t);
      this.begin();
      lain.face(this.g.player.x, this.g.player.y);
      if (s.fx !== undefined) {
        this.emote(lain, s.fx);
      }
      await this.wait(0.3);
      for (const line of s.lines) await this.say("lain", translate(line));
      this.end();
    }
  }
  async kidnap() {
    this.phase = "rescue";
    const game = this.g,
      lain = this.lain;
    this.following = false;
    this.target = null;
    this.begin();
    this.cut(g8);
    await this.walk(lain, a0.x, a0.y, 170);
    lain.face(Pl.x, Pl.y);
    await this.say(
      "lain",
      translate("Ahí está la escalera a la bodega. Si Haru ha pasado por aquí, ya estará abajo."),
    );
    await this.say("lain", translate("...¿Notas eso? Hace muchísimo frío de repente."));
    const n = lain.x + 55,
      o = lain.y - 35;
    this.ghost = this.prop("ghostring", n, o);
    this.ghost.face(lain.x - n, lain.y - o);
    game.addFx(fxSprite("fx_smoke", n, o, { add: false, scale: 1 }));
    audio.play("ef_teleportation", 0.5);
    await this.wait(0.6);
    lain.face(n, o);
    await this.say("ghostring", translate("Otra alma viva en mi barco... Qué cálida. ¡Vendrás conmigo!"));
    await this.say("lain", translate("¿¡Qué...!? ¡Suéltame!"));
    this.hush();
    this.emote(this.ghost, 18, 120);
    const [i, r] = [lain.x, lain.y];
    this.loop("kidnap", 0.3, () => this.portal(i, r, [0.75, 0.45, 1], 1.2));
    audio.play("ef_portal", 0.7, 2);
    await this.fadeOut([lain.p.view, this.ghost.view], 1.1);
    this.loops.delete("kidnap");
    await this.blackout(1, 0.7);
    await this.say("lain", translate("¡¡Aaaaah!! ¡Socorro...! ¡Sacadme de aquí!"), true);
    await this.say("lain", translate("¡Está todo oscuro...! ¡¿Alguien me oye?!"), true);
    this.hush();
    [lain.p.x, lain.p.y] = [Ss.x, Ss.y];
    lain.p.view.alpha = 1;
    lain.hold = "sit";
    lain.face(Ss.x, Ss.y + 100);
    [this.ghost.x, this.ghost.y] = game.walk
      ? game.walk.nearestWalkable(Ss.x + 70, Ss.y + 30)
      : [Ss.x + 70, Ss.y + 30];
    this.ghost.view.alpha = 1;
    this.loop("prison", 0.7, () => this.portal(Ss.x, Ss.y, [0.75, 0.45, 1], 0.9));
    this.normal(this.g.player.x, this.g.player.y);
    await this.blackout(0, 0.8);
    this.end();
    game.spawnHold = false;
    game.waveStart = game.time;
    game.events.onAnnounce(translate("El barco ha despertado..."));
    game.storyLevels(m8, ["potion", "elixir", "blessing", "dish", "deity"], () =>
      this.quest(translate("Busca a Lain: sus gritos venían del este del barco"), Ss),
    );
  }
  async ghostFight() {
    this.phase = "ghostring";
    const t = this.g;
    this.target = null;
    t.fadeMobs(700);
    this.begin();
    const ghost = this.ghost;
    this.focus(ghost.x, ghost.y);
    await this.wait(0.4);
    await this.say("lain", translate("¡Estás aquí! ¡Cuidado, es muy rápido!"));
    await this.say(
      "ghostring",
      translate("¿Vienes a por ella? Su alma ya es mía... y la tuya también lo será."),
    );
    const [n, o] = [ghost.x, ghost.y];
    this.removeProp();
    this.boss = t.spawnBoss("ghostring", n, o);
    this.end();
    this.quest(translate("Derrota a Ghostring"), null);
  }
  async freeLain() {
    this.phase = "descend";
    const lain = this.lain;
    this.boss = null;
    this.loops.delete("prison");
    this.portal(lain.x, lain.y, [1, 1, 1], 1.2);
    audio.play("ef_blessing", 0.5);
    await this.wait(1);
    this.begin();
    lain.hold = null;
    lain.face(this.g.player.x, this.g.player.y);
    this.focus(lain.x, lain.y);
    await this.say("lain", translate("¡Gracias! Pensaba que me quedaba aquí para siempre..."));
    await this.say(
      "lain",
      translate(
        "Al caer ese fantasma se ha abierto la escalera de la bodega. Haru tiene que estar ahí abajo. ¡Vamos!",
      ),
    );
    this.end();
    this.following = true;
    this.quest(translate("Baja a la bodega por la escalera"), Pl);
  }
  async barrier() {
    var n;
    this.phase = "locks";
    const t = this.g;
    this.target = null;
    t.fadeMobs(700);
    this.begin();
    const s = this.frame(ps, 0, 15, 10);
    this.cut(s);
    await this.pan(s, this.frame(ps, 0.25, 11, 7), 2);
    this.normal(ps.x, ps.y);
    await this.say(
      "lain",
      translate("Una barrera mágica... Al otro lado se oyen voces. ¡Esa es la voz de Haru!"),
    );
    await this.say(
      "lain",
      translate("Mira el portal: tiene tres runas grabadas. Seguro que cada una está unida a un mecanismo."),
    );
    await this.say(
      "lain",
      translate(
        "Tenemos que encontrar esos tres dispositivos. Estarán en las paredes de las otras salas de esta planta.",
      ),
    );
    await this.say("lain", translate("Si los activamos los tres, la barrera debería caer."));
    for (const o of this.floor2) {
      if (o !== this.drakeDoor) {
        if ((n = t.walk) != null) {
          n.setWarpOpen(o, true);
        }
      }
    }
    t.warpsChanged();
    this.end();
    this.lockQuest();
  }
  async barrierDown() {
    var s;
    this.phase = "enter";
    const t = this.g;
    this.loops.delete("barrier");
    if ((s = t.walk) != null) {
      s.setWarpOpen(this.drakeDoor, true);
    }
    t.warpsChanged();
    this.portal(ps.x, ps.y, [1, 1, 1], 2);
    audio.play("ef_portal", 0.7, 2);
    t.events.onAnnounce(translate("¡La barrera se ha disuelto!"));
    this.quest(translate("Entra en la sala de Drake"), Rn);
  }
  async drakeIntro() {
    this.phase = "drake";
    const t = this.g,
      lain = this.lain;
    this.target = null;
    t.fadeMobs(1 / 0, true);
    this.boss = t.spawnBoss("drake", Rn.x, Rn.y);
    if (this.boss) {
      this.boss.hpFloor = Math.round(this.boss.maxHp * k8);
      this.boss.face(this.g.player.x - Rn.x, this.g.player.y - Rn.y);
    }
    this.begin();
    this.cut(w8);
    await this.wait(1.6);
    this.normal(nn.x, nn.y + 3 * HALF_CELL);
    lain.face(nn.x, nn.y);
    await this.say("lain", translate("¡Haru!"));
    await this.say("haru", translate("¿Lain? ¡No...! ¡Es una trampa, salid de aquí!"));
    await this.say(
      "drake",
      translate(
        "Jo, jo, jo... Este novato bocazas entró en mi camarote como si fuera suyo. Me vendrá bien para mi tripulación... y vosotros iréis detrás.",
      ),
    );
    await this.say("lain", translate("¡Suelta a mi hermano, pirata!"));
    await this.say("drake", translate("Si lo queréis... ¡venid a por él!"));
    this.end();
    this.quest(translate("Derrota a Drake"), null);
  }
  async ending() {
    this.phase = "end";
    const t = this.g,
      lain = this.lain,
      haru = this.haru,
      selene = this.selene,
      boss = this.boss ?? this.prop("drake", Rn.x, Rn.y);
    this.following = false;
    this.begin();
    this.focus(boss.x, boss.y);
    boss.setState("move");
    await this.wait(0.5);
    await this.say("drake", translate("¡Argh...! Esta vez habéis ganado, marineros de agua dulce."));
    await this.say("drake", translate("Pero el mar siempre cobra sus deudas. ¡Nos volveremos a ver!"));
    this.hush();
    this.cut(this.frame(boss, 0.2, 12, 8));
    this.portal(boss.x, boss.y, [0.55, 0.85, 1], 1.4);
    audio.play("ef_portal", 0.7, 2);
    await this.fadeOut([boss.view], 1);
    t.vanishEnemy(boss);
    if (!t.mvpsKilled.includes("drake")) {
      t.mvpsKilled.push("drake");
    }
    this.boss = null;
    this.portal(haru.x, haru.y, [1, 0.9, 0.55], 1.3);
    audio.play("ef_blessing", 0.5);
    this.normal(haru.x, haru.y + 2 * HALF_CELL);
    await this.wait(0.7);
    await this.walk(lain, haru.x + 40, haru.y + 34);
    lain.face(haru.x, haru.y);
    haru.hold = null;
    haru.face(lain.x, lain.y);
    await this.say("lain", translate("¡Haru! ¿Estás bien?"));
    await this.say(
      "haru",
      translate("Ahora sí... Entré a por todas y ese pirata me encerró antes de que me diera cuenta."),
    );
    await this.say("lain", translate("Eres un cabezota. Vámonos de aquí antes de que vuelva."));
    this.hush();
    await this.blackout(1, 1);
    t.outdoors = true;
    t.fadeMobs(1 / 0, true);
    const player = t.player;
    [player.x, player.y] = this.walkable(pr.x, pr.y);
    [lain.p.x, lain.p.y] = [qd.x, qd.y];
    [haru.p.x, haru.p.y] = [_d.x, _d.y];
    selene.p.view.visible = true;
    for (const l of [lain, haru]) l.face(selene.x, selene.y);
    player.facingX = selene.x - player.x;
    player.facingY = selene.y - player.y;
    selene.face(haru.x, haru.y);
    this.cut(SS);
    await this.blackout(0, 1.2);
    await this.say(
      "selene",
      translate("¡Por fin! Empezaba a pensar en entrar yo misma. ¿Qué ha pasado ahí dentro?"),
    );
    await this.say(
      "lain",
      translate(
        "Un fantasma, Ghostring, me atrapó junto a la escalera de la bodega. Y abajo, el capitán Drake tenía a Haru encerrado en su camarote.",
      ),
    );
    await this.say(
      "haru",
      translate(
        "Drake ha despertado, y su tripulación con él. Pero le hemos dado una buena paliza: ha huido por un portal.",
      ),
    );
    await this.say(
      "selene",
      translate(
        "Haru. Te dije que nada de heroicidades. Entraste solo, sin esperar a nadie, y casi os cuesta caro a todos.",
      ),
    );
    await this.say(
      "selene",
      translate(
        "Un miembro de la élite no se adelanta para lucirse: protege a los suyos. Tendrás tiempo de pensarlo en Prontera... limpiando los establos de los Peco Peco.",
      ),
    );
    await this.say("haru", translate("...Sí, señora."));
    selene.face(this.g.player.x, this.g.player.y);
    await this.say(
      "selene",
      translate(
        "Vosotros, en cambio, habéis hecho un trabajo excelente: habéis mantenido la calma, rescatado a vuestros compañeros y averiguado lo que pasaba.",
      ),
    );
    await this.say(
      "selene",
      translate(
        "Pero esto no ha acabado: Drake ha huido, y no tardará en reunir otra vez a su tripulación. Habrá que darle caza en su guarida, en el fondo del barco.",
      ),
    );
    await this.say(
      "selene",
      translate(
        "Informaré a Prontera. Cuando estéis preparados, volveréis a por él. De momento, tomad: os lo habéis ganado.",
      ),
    );
    this.hush();
    await this.chooseReward();
    await this.wait(0.3);
    lain.face(this.g.player.x, this.g.player.y);
    await this.say("lain", translate("Gracias por todo. Sin ti no lo habríamos contado."));
    this.hush();
    document.body.classList.remove("cutscene");
    document.getElementById("story").classList.add("hidden");
    this.target = null;
    t.storyWin();
  }
  begin() {
    this.home = { zoom: cameraRig.targetZoom, yaw: cameraRig.targetYaw };
    super.begin();
  }
  normal(t, s) {
    this.shot(t, s, this.home.zoom, this.home.yaw);
  }
  frame(t, s, n, o, i = 40) {
    const walk = this.g.walk;
    for (const c of [1, 0.8, 0.6])
      for (const u of [0, 0.3, -0.3, 0.6, -0.6, 0.95, -0.95, 1.35, -1.35]) {
        const h = s + u,
          m = { x: t.x + Math.sin(h) * n * c * HALF_CELL, y: t.y + Math.cos(h) * n * c * HALF_CELL };
        if (!walk || (walk.lineClear(t.x, t.y, m.x, m.y) && this.roomy(m)))
          return { eye: m, h: o * (0.5 + c / 2), at: LS(t, m), fov: i };
      }
    const l = { x: t.x + Math.sin(s) * 4 * HALF_CELL, y: t.y + Math.cos(s) * 4 * HALF_CELL };
    return { eye: l, h: 9, at: LS(t, l), fov: i };
  }
  roomy(t) {
    const walk = this.g.walk;
    if (walk.warpAt(t.x, t.y) || Math.hypot(t.x - ps.x, t.y - ps.y) < 3 * HALF_CELL) return false;
    for (const n of [this.g.player, this.lain, this.haru, this.ghost, this.boss])
      if (n && Math.hypot(t.x - n.x, t.y - n.y) < 3 * HALF_CELL) return false;
    for (let n = 0; n < 8; n++) {
      const o = (n * Math.PI) / 4,
        i = t.x + Math.cos(o) * AS * HALF_CELL,
        r = t.y + Math.sin(o) * AS * HALF_CELL;
      if (!walk.walkable(i, r) || walk.warpAt(i, r)) return false;
    }
    return true;
  }
  againstWall(t) {
    const walk = this.g.walk;
    if (!walk) return { ...t };
    const n = this.g.map.warps.map((warp) => cellCenter(warp.from[0], warp.from[1]));
    let o = null;
    for (const [i, r] of [
      [0, -1],
      [0, 1],
      [-1, 0],
      [1, 0],
    ]) {
      let l = 0;
      for (
        ;
        l < 25 * HALF_CELL && walk.walkable(t.x + i * (l + HALF_CELL / 2), t.y + r * (l + HALF_CELL / 2));
      )
        l += HALF_CELL / 2;
      const c = t.x + i * l,
        u = t.y + r * l;
      if (l >= 25 * HALF_CELL || n.some((m) => Math.hypot(m.x - c, m.y - u) < 4 * HALF_CELL)) continue;
      const h = { x: t.x + i * Math.max(0, l - CS), y: t.y + r * Math.max(0, l - CS), d: l };
      if (r < 0) return { x: h.x, y: h.y };
      if (!o || l < o.d) {
        o = h;
      }
    }
    return o ? { x: o.x, y: o.y } : { ...t };
  }
  lockQuest() {
    const len = this.locks.filter((lock) => lock.on).length,
      s = this.nearestLock();
    this.quest(translate("Activa los mecanismos de la barrera ({n}/3)", { n: len }), s);
  }
  nearestLock() {
    const player = this.g.player;
    let s = null;
    for (const lock of this.locks) {
      if (
        !lock.on &&
        (!s || Math.hypot(lock.x - player.x, lock.y - player.y) < Math.hypot(s.x - player.x, s.y - player.y))
      ) {
        s = lock;
      }
    }
    return s;
  }
  updateLocks(t) {
    const s = this.g,
      player = s.player;
    if (
      !this.lockTalked.has(0) &&
      this.locks.some((lock) => !lock.on && Math.hypot(lock.x - player.x, lock.y - player.y) < 7 * HALF_CELL)
    ) {
      this.cue("lockTalk", 0);
      return;
    }
    for (const [key, value] of this.locks.entries()) {
      if (value.on) continue;
      const r = Math.hypot(value.x - player.x, value.y - player.y) < ES;
      value.charge = r ? value.charge + t : Math.max(0, value.charge - t * 2);
      if (!value.ring) {
        value.ring = s.zoneDecal("circle");
        [value.ring.x, value.ring.y] = [value.x, value.y];
        value.ring.w = value.ring.h = ES * 2;
        value.ring.alpha = 0.85;
      }
      value.ring.progress = Math.min(1, value.charge / $S);
      if (!(value.charge < $S)) {
        this.cue("lock", key);
      }
    }
    if (this.phase === "locks") {
      this.target = this.nearestLock();
    }
  }
  activateLock(t) {
    var o;
    const s = this.locks[t];
    if (!s || s.on) return;
    s.on = true;
    if ((o = s.ring) != null) {
      o.dispose();
    }
    s.ring = null;
    this.portal(s.x, s.y, [0.55, 0.85, 1], 1.4);
    audio.play("ef_blessing", 0.6);
    const len = this.locks.filter((lock) => lock.on).length;
    this.g.events.onAnnounce(translate("Mecanismo activado ({n}/3)", { n: len }));
    if (len === 3) {
      this.barrierDown();
    } else {
      this.lockQuest();
    }
    if (len === 1) {
      this.lockTalk(1);
    }
    if (len === 3) {
      this.lockTalk(2);
    }
  }
  async lockTalk(t) {
    const lain = this.lain;
    if (!(!lain || this.lockTalked.has(t))) {
      this.lockTalked.add(t);
      this.begin();
      lain.face(this.g.player.x, this.g.player.y);
      await this.wait(0.3);
      if (t === 0) {
        await this.say(
          "lain",
          translate(
            "¡Mira, en la pared! Brilla igual que las runas del portal. Esto tiene que ser uno de los dispositivos.",
          ),
        );
        await this.say("lain", translate("Quédate encima del círculo un momento a ver si se activa."));
      } else {
        if (t === 1) {
          await this.say("lain", translate("¡Ha funcionado! Una de las runas del portal se ha apagado."));
          await this.say("lain", translate("Faltan los otros dos. Vamos a buscarlos."));
        } else {
          await this.say("lain", translate("Este debería ser el último. ¡Volvamos a la barrera!"));
        }
      }
      this.end();
    }
  }
  removeProp() {
    var t;
    if ((t = this.ghost) != null) {
      t.view.destroy({ children: true });
    }
    this.ghost = null;
  }
}

export { C8 };
