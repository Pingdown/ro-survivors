import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { pw } from "../../vendor/pixi/text.js";
import { $n, Wo, fg } from "./pets.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { assets, audio } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { Er } from "../motor/cena.js";
import { SheetSprite, yl } from "../motor/sprite-animado.js";
import { MONSTERS } from "../dados/monstros.js";
import { random } from "../motor/sprite-de-personagem.js";
import { f8_2 as f8 } from "../dados/atributos.js";

const BH = 28;
const bS = 0.25;
const DH = 200;
const NH = 90;
const Zy = 3200;
const vS = 300;
const OH = 62;
const FH = 96;
const zH = 18;
const HH = 5;
const GH = 28;
const UH = 45;
const KH = {
  poring: "poring_move",
  drops: "poring_move",
  poporing: "poring_move",
  angeling: "poring_move",
  mastering: "poring_move",
  lunatic: "lunatic_attack",
  picky: "picky_hop",
  savage_babe: "savage_babe_move",
  baby_desert_wolf: "desert_wolf_b_stand",
  rocker: "metaller_step1",
  whisper: "whisper_move",
  spore: "spore_move1",
  poison_spore: "spore_move1",
  dokebi: "dokebi_move",
  munak: "munak_stand",
  bon_gun: "bon_gun_stand",
  hyegun: "bon_gun_stand",
  sohee: "sohee_stand",
  nine_tail: "nine_tail_move",
  cat_o_nine_tail: "moonlight_move",
  moonlight: "moonlight_move",
  willow: "elder_wilow_attack",
  familiar: "farmiliar_stand1",
};
const VH = () => [
  translate("¡Vamos allá!"),
  translate("¡Yo te cubro! Bueno, te miro."),
  translate("¿Hay galletas al final?"),
  translate("¡Hoy huele a botín!"),
];
const WH = () => [
  translate("¡Eh, que te están pegando!"),
  translate("¿Una poción, quizá?"),
  translate("¡Corre, corre!"),
  translate("No me dejes aquí solo…"),
];
const XH = () => [
  translate("¡Nooo! ¿Y ahora quién me da de comer?"),
  translate("Te guardo el sitio en Prontera…"),
  translate("La próxima sale mejor, seguro."),
  translate("¿Eso era parte del plan?"),
];
const YH = () => [
  translate("¡Imparable!"),
  translate("¡Eso, eso! ¡Otra vez!"),
  translate("Ni un rasguño. ¡Presumido!"),
  translate("¡Qué bien se te da esto!"),
];
class JH {
  constructor(e, t, s) {
    __publicField(this, "off", true);
    __publicField(this, "lastAt", -1e9);
    __publicField(this, "lastStreakAt", -1e9);
    __publicField(this, "streak", 0);
    __publicField(this, "sound");
    __publicField(this, "box", new Container());
    __publicField(this, "bg", new Graphics());
    __publicField(
      this,
      "text",
      new pw({
        text: "",
        style: {
          fontFamily: "Nunito, Segoe UI, sans-serif",
          fontSize: 13,
          fontWeight: "700",
          fill: 4864556,
          wordWrap: true,
          wordWrapWidth: 170,
          align: "center",
        },
        resolution: 2,
      }),
    );
    __publicField(this, "live", null);
    __publicField(this, "at");
    this.g = e;
    this.sound = KH[fg(s) ?? s];
    this.at = {
      get x() {
        return t.x;
      },
      get y() {
        return t.y;
      },
    };
    this.text.anchor.set(0.5, 1);
    this.box.addChild(this.bg, this.text);
  }
  start() {
    const e = this.g;
    this.off = !!e.coop || e.deterministic;
    if (!(this.off || e.player.dead)) {
      if (this.sound) {
        audio.play(this.sound, 0.45, 1);
      }
      this.say(VH(), zH);
    }
  }
  hurt(e, t, s) {
    if (!this.off) {
      this.streak = 0;
      if (t > 0 && t < s * bS && e >= s * bS && this.ready()) {
        this.say(WH(), HH);
      }
    }
  }
  death() {
    if (!this.off) {
      this.say(XH(), GH);
    }
  }
  kill() {
    if (this.off || ++this.streak < DH) return;
    const time = this.g.time;
    if (!(!this.ready() || time - this.lastStreakAt < NH)) {
      this.streak = 0;
      this.lastStreakAt = time;
      this.say(YH(), UH);
    }
  }
  ready() {
    return this.g.time - this.lastAt >= BH && !this.g.player.dead && this.g.state !== "cutscene";
  }
  say(e, t) {
    const game = this.g;
    this.lastAt = game.time;
    const n = e[Math.floor(random() * e.length)];
    if (this.text.text !== n) {
      this.text.text = n;
      const c = this.text.width + 18,
        u = this.text.height + 10;
      this.bg
        .clear()
        .roundRect(-c / 2, -u - 3, c, u, 8)
        .fill({ color: 16776694, alpha: 0.95 })
        .stroke({ color: 13218958, width: 1.5 })
        .poly([-5, -4, 5, -4, 0, 3])
        .fill({ color: 16776694, alpha: 0.95 });
      this.text.y = -8;
    }
    const o = f8(t, this.at.x, this.at.y, OH, 1600);
    if (((o.anchor = this.at), game.addFx(o), this.live)) {
      this.live.age = 0;
      return;
    }
    const container = new Container();
    container.addChild(this.box);
    const box = this.box,
      l = {
        view: container,
        upright: true,
        lift: FH,
        anchor: this.at,
        age: 0,
        update: (c) => (
          (l.age += c),
          (container.alpha = l.age < Zy - vS ? 1 : Math.max(0, (Zy - l.age) / vS)),
          l.age < Zy ? false : (container.removeChild(box), (this.live = null), true)
        ),
      };
    this.live = l;
    game.addFx(l);
  }
  destroy() {
    if (!this.live) {
      this.box.destroy({ children: true });
    }
  }
}
const Pd = 46;
const QH = 420;
const ZH = 600;
class M1 {
  constructor(e, t, s) {
    __publicField(this, "view", new Container());
    __publicField(this, "sprite");
    __publicField(this, "x");
    __publicField(this, "y");
    __publicField(this, "moving", false);
    __publicField(this, "faceX", 0);
    __publicField(this, "faceY", 1);
    var l;
    const n = fg(e) ?? e,
      o = MONSTERS[n];
    this.x = t - 30;
    this.y = s + 10;
    const i = Math.min((o == null ? undefined : o.radius) ?? 14, 18),
      r = Er(new Graphics().ellipse(0, 0, i, i * 0.4).fill({ color: 0, alpha: 0.3 }), "shadow", 0, 0.35);
    this.sprite = new SheetSprite(assets.sheet(Wo(e)), "idle");
    this.sprite.scale.set(((l = $n[n]) == null ? undefined : l.scale) ?? 0.9);
    this.view.addChild(r, this.sprite);
    this.view.position.set(this.x, this.y);
  }
  update(e, t, s, n) {
    const o = t - this.x,
      i = s - this.y,
      dist = Math.hypot(o, i);
    if (dist > QH) {
      this.x = t - 30;
      this.y = s + 10;
    } else if (dist > Pd || (this.moving && dist >= Pd * 0.8)) {
      const l = 140 + Math.max(0, dist - Pd) * 3,
        c = Math.min(dist - Pd * 0.7, l * e),
        u = this.x + (o / dist) * c,
        h = this.y + (i / dist) * c;
      if (
        (([this.x, this.y] = n ? n(this.x, this.y, u, h) : [u, h]),
        (this.faceX = o),
        (this.faceY = i),
        !this.moving)
      ) {
        this.moving = true;
        this.sprite.play("walk");
        const duration = this.sprite.duration;
        this.sprite.speed = duration > 0 ? duration / ZH : 1;
      }
    } else if (this.moving && dist < Pd * 0.8) {
      this.moving = false;
      this.sprite.play("idle");
      this.sprite.speed = 1;
    }
    this.sprite.dir = yl(this.faceX, this.faceY);
    this.sprite.update(e * 1e3);
    this.view.position.set(this.x, this.y);
    this.view.zIndex = this.y;
  }
  destroy() {
    this.view.destroy({ children: true });
  }
}
const e8 = {
  formless: "Amorfo",
  undead: "No muerto",
  brute: "Bestia",
  plant: "Planta",
  insect: "Insecto",
  fish: "Pez",
  demon: "Demonio",
  demihuman: "Semihumano",
  angel: "Ángel",
  dragon: "Dragón",
};

export { JH, M1, e8 };
