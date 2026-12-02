import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Graphics } from "../../vendor/pixi/Graphics.js";
import { settings } from "../config/preferencias.js";
import { audio } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";

const Qz = 300;
const Zz = 0.3;
const eH = 300;
const tH = 1.5;
const aH = 0.3;
const jp = 0.12;
const lS = 0.6;
const Wy = 0.3;
const sH = 0.09;
const Ll = {
  clear: { name: "Despejado", weight: 32, fog: 0.3, rain: 0, dark: 0, wind: 0.1, lightning: 0 },
  cloudy: { name: "Nublado", weight: 22, fog: 0.38, rain: 0, dark: 0.18, wind: 0.45, lightning: 0 },
  fog: { name: "Niebla", weight: 12, fog: 0.8, rain: 0, dark: 0.1, wind: 0.1, lightning: 0 },
  drizzle: { name: "Llovizna", weight: 12, fog: 0.4, rain: 0.18, dark: 0.12, wind: 0.2, lightning: 0 },
  rain: { name: "Lluvia", weight: 10, fog: 0.42, rain: 0.5, dark: 0.26, wind: 0.4, lightning: 0 },
  heavy: { name: "Lluvia intensa", weight: 7, fog: 0.5, rain: 0.85, dark: 0.38, wind: 0.65, lightning: 0.3 },
  storm: { name: "Tormenta", weight: 5, fog: 0.62, rain: 1.3, dark: 0.55, wind: 1, lightning: 1 },
};
const Ad = [
  [0, [0.44, 0.5, 0.8], [0.1, 0.13, 0.24]],
  [0.18, [0.46, 0.51, 0.8], [0.12, 0.15, 0.26]],
  [0.25, [0.92, 0.78, 0.82], [0.78, 0.66, 0.7]],
  [0.32, [1, 1, 1], [0.8, 0.84, 0.9]],
  [0.68, [1, 1, 1], [0.8, 0.84, 0.9]],
  [0.76, [1.05, 0.76, 0.56], [0.82, 0.6, 0.48]],
  [0.84, [0.5, 0.52, 0.8], [0.16, 0.16, 0.3]],
  [1, [0.44, 0.5, 0.8], [0.1, 0.13, 0.24]],
];
function nH(a) {
  for (let e = 0; e < Ad.length - 1; e++) {
    const [t, s, n] = Ad[e],
      [o, i, r] = Ad[e + 1];
    if (a >= t && a <= o) {
      const l = (a - t) / (o - t || 1),
        c = l * l * (3 - 2 * l);
      return { tint: s.map((u, h) => u + (i[h] - u) * c), fog: n.map((u, h) => u + (r[h] - u) * c) };
    }
  }
  return { tint: Ad[0][1], fog: Ad[0][2] };
}
function oH(a) {
  const e = Math.min(Math.abs(a - 0.5), 0.5);
  return Math.max(0, Math.min(1, (e - 0.24) / 0.1));
}
function iH(a) {
  return a < 0.21 || a >= 0.86
    ? translate("Noche")
    : a < 0.3
      ? translate("Amanecer")
      : a < 0.45
        ? translate("Mañana")
        : a < 0.62
          ? translate("Mediodía")
          : a < 0.73
            ? translate("Tarde")
            : translate("Atardecer");
}
const cS = [
  { len: 0.55, speed: 0.75, width: 0.9, alpha: 0.22 },
  { len: 0.8, speed: 0.9, width: 1, alpha: 0.32 },
  { len: 1, speed: 1, width: 1.2, alpha: 0.45 },
];
class dS {
  constructor(e, t = []) {
    __publicField(this, "view", new Container());
    __publicField(this, "world");
    __publicField(this, "rainG", new Graphics());
    __publicField(this, "flashG", new Graphics());
    __publicField(this, "time", 0);
    __publicField(this, "weather", "clear");
    __publicField(this, "weatherLeft", 90 + Math.random() * 60);
    __publicField(this, "cur", { ...Ll.clear });
    __publicField(this, "drops", []);
    __publicField(this, "splashes", []);
    __publicField(this, "flash", 0);
    __publicField(this, "boltT", -1);
    __publicField(this, "nextBolt", 8);
    __publicField(this, "sfxTimer", 4);
    __publicField(this, "lights");
    __publicField(this, "near", []);
    __publicField(this, "nearIn", 0);
    __publicField(this, "omen", 0);
    __publicField(this, "omenTarget", 0);
    __publicField(this, "omenBolt", 1.5);
    this.world = e;
    this.lights = t;
    this.view.addChild(this.rainG, this.flashG);
  }
  lanterns(e, t, s, n) {
    const value = this.world.atmos.fireLights.value;
    if (t < 0.03) {
      if (this.near.length) {
        for (const r of value) r.setW(0);
        this.near = [];
      }
      return;
    }
    this.nearIn -= e;
    if (this.nearIn <= 0 || !this.near.length) {
      this.nearIn = aH;
      this.near = this.lights
        .map((light, l) => ({
          x: light.x,
          y: light.y,
          ph: l * 2.399,
          d: (light.x - s) ** 2 + (light.y - n) ** 2,
        }))
        .sort((r, l) => r.d - l.d)
        .slice(0, value.length);
    }
    const time = this.time;
    value.forEach((r, l) => {
      const c = this.near[l];
      if (!c) return r.setW(0);
      const u = 0.9 + 0.06 * Math.sin(time * 3.1 + c.ph) + 0.04 * Math.sin(time * 7.7 + c.ph * 1.3);
      r.set(c.x, c.y, eH, tH * t * u);
    });
  }
  label() {
    return `${iH(this.phase())} · ${translate(Ll[this.weather].name)}`;
  }
  phase() {
    return (Zz + this.time / Qz) % 1;
  }
  setOmen(e) {
    this.omenTarget = e ? 1 : 0;
  }
  update(e, t, s, n = 0, o = 0) {
    this.time += e;
    this.omen += (this.omenTarget - this.omen) * (1 - Math.exp(-e / 1.5));
    if (this.omenTarget > 0) {
      this.omenBolt -= e;
      if (this.omenBolt <= 0) {
        this.omenBolt = 3 + Math.random() * 4;
        if (settings.weatherFx) {
          this.boltT = 0;
        }
        setTimeout(() => audio.play("ef_thunderstorm", 0.4, 1, "ambient"), 150 + Math.random() * 500);
      }
    }
    this.weatherLeft -= e;
    if (this.weatherLeft <= 0) {
      this.weather = this.pickWeather();
      this.weatherLeft = 80 + Math.random() * 80;
    }
    const i = Ll[this.weather],
      r = 1 - Math.exp(-e / 8);
    for (const x of ["fog", "rain", "dark", "wind", "lightning"]) this.cur[x] += (i[x] - this.cur[x]) * r;
    const l = this.phase(),
      c = nH(l),
      u = oH(l),
      cur = this.cur,
      m = Math.max(0, 1 - Math.abs(l - 0.26) / 0.06);
    if (cur.lightning > 0.2 && ((this.nextBolt -= e), this.nextBolt <= 0)) {
      this.nextBolt = (5 + Math.random() * 9) / cur.lightning;
      if (settings.weatherFx) {
        this.boltT = 0;
      }
      const x = 300 + Math.random() * 900;
      setTimeout(() => audio.play("ef_thunderstorm", 0.35, 1, "ambient"), x);
    }
    if (this.boltT >= 0) {
      const x = (this.boltT += e);
      if (x < jp) this.flash = x / jp;
      else if (x < jp + lS) {
        const k = 1 - (x - jp) / lS;
        this.flash = k * k;
      } else {
        this.flash = 0;
        this.boltT = -1;
      }
    }
    const atmos = this.world.atmos,
      g = 1 - cur.dark * 0.45,
      y = cur.rain * 0.08;
    atmos.envTint.value.set(
      c.tint[0] * g * (1 - y) + this.flash * Wy,
      c.tint[1] * g + this.flash * Wy,
      c.tint[2] * g * (1 + y * 0.5) + this.flash * Wy,
    );
    const p = cur.dark * 0.35;
    atmos.fogColor.value.set(
      c.fog[0] * (1 - p) + 0.5 * p * (1 - u),
      c.fog[1] * (1 - p) + 0.52 * p * (1 - u),
      c.fog[2] * (1 - p) + 0.58 * p * (1 - u),
    );
    atmos.fogAmount.value = Math.min(0.95, cur.fog + m * 0.3);
    atmos.playerLight.value = Math.min(1, u + cur.dark * 0.35);
    const omen = this.omen;
    if (omen > 0.001) {
      const value = atmos.envTint.value;
      value.set(
        value.x * (1 - omen * 0.55) + 0.1 * omen,
        value.y * (1 - omen * 0.68) + 0.02 * omen,
        value.z * (1 - omen * 0.42) + 0.14 * omen,
      );
      const value2 = atmos.fogColor.value;
      value2.set(
        value2.x + (0.22 - value2.x) * omen,
        value2.y + (0.1 - value2.y) * omen,
        value2.z + (0.3 - value2.z) * omen,
      );
      atmos.fogAmount.value = Math.max(atmos.fogAmount.value, 0.45 * omen);
      atmos.playerLight.value = Math.max(atmos.playerLight.value, 0.9 * omen);
    }
    atmos.atmosTime.value = this.time;
    const v = 255;
    this.world.renderer.setClearColor(
      ((Math.round(atmos.fogColor.value.x * v) << 16) |
        (Math.round(atmos.fogColor.value.y * v) << 8) |
        Math.round(atmos.fogColor.value.z * v)) >>>
        0,
    );
    if (this.lights.length) {
      this.lanterns(e, Math.max(u, this.omen * 0.85), n, o);
    }
    this.drawRain(e, t, s);
    this.flashG.clear();
    if (this.flash > 0) {
      this.flashG.rect(0, 0, t, s).fill({ color: 14542591, alpha: sH * this.flash });
    }
    this.sounds(e, u);
  }
  pickWeather() {
    const e = Object.keys(Ll).filter((key) => key !== this.weather);
    let t = Math.random() * e.reduce((s, n) => s + Ll[n].weight, 0);
    for (const s of e) if (((t -= Ll[s].weight), t < 0)) return s;
    return "clear";
  }
  rainNow() {
    const rain = this.cur.rain;
    if (rain <= 0.01 || !settings.weatherFx) return 0;
    const t = 0.82 + 0.18 * Math.sin(this.time * 0.37) + 0.1 * Math.sin(this.time * 1.13 + 1.7);
    return rain * t;
  }
  drawRain(e, t, s) {
    const n = this.rainNow(),
      o = Math.round((Math.pow(n, 0.85) * (t * s)) / 4e3),
      i = 0.12 + this.cur.wind * 0.38;
    for (; this.drops.length < o; ) this.drops.push(this.newDrop(t, s, i, true));
    if (this.drops.length > o) {
      this.drops.length = o;
    }
    const r = 0.6 + n * 0.8,
      rainG = this.rainG;
    rainG.clear();
    for (const drop of this.drops) {
      drop.y += drop.speed * e;
      drop.x -= drop.speed * i * e;
      if (drop.y > s || drop.x < -60) {
        if (drop.layer === 2 && this.splashes.length < 15 + n * 40 && Math.random() < 0.5) {
          this.splashes.push({ x: drop.x, y: Math.min(drop.y, s - 4), t: 0 });
        }
        Object.assign(drop, this.newDrop(t, s, i, false));
      }
    }
    const c = Math.min(1, 0.55 + n * 0.35);
    cS.forEach((u, h) => {
      let m = false;
      for (const drop of this.drops) {
        if (drop.layer === h) {
          rainG.moveTo(drop.x, drop.y).lineTo(drop.x + drop.len * r * i, drop.y - drop.len * r);
          m = true;
        }
      }
      if (m) {
        rainG.stroke({ width: u.width, color: 14673919, alpha: u.alpha * c });
      }
    });
    if (n > 0.6) {
      rainG.rect(0, 0, t, s).fill({ color: 10135224, alpha: Math.min(0.16, (n - 0.6) * 0.22) });
    }
    for (let u = this.splashes.length - 1; u >= 0; u--) {
      const h = this.splashes[u];
      if (((h.t += e), h.t > 0.28)) {
        this.splashes.splice(u, 1);
        continue;
      }
      const m = 2 + h.t * 18;
      rainG
        .ellipse(h.x, h.y, m, m * 0.35)
        .stroke({ width: 1, color: 14674175, alpha: 0.25 * (1 - h.t / 0.28) });
    }
  }
  newDrop(e, t, s, n) {
    const o = n ? Math.random() * t : -Math.random() * 60,
      i = -60 + Math.random() * (e + s * t + 120),
      r = Math.random(),
      l = r < 0.5 ? 0 : r < 0.83 ? 1 : 2,
      c = cS[l];
    return {
      x: i - s * Math.max(0, o),
      y: o,
      len: (14 + Math.random() * 16) * c.len,
      speed: (900 + Math.random() * 500) * c.speed,
      layer: l,
    };
  }
  sounds(e, t) {
    if (((this.sfxTimer -= e), this.sfxTimer > 0)) return;
    this.sfxTimer = 5 + Math.random() * 8;
    const cur = this.cur;
    if (cur.wind > 0.35 && Math.random() < cur.wind)
      audio.playAt(
        `wx_wind${1 + Math.floor(Math.random() * 3)}`,
        0.15 + cur.wind * 0.2,
        Math.random() * 1.4 - 0.7,
        1,
        "ambient",
      );
    else if (t > 0.6 && Math.random() < 0.5) {
      const n =
        cur.rain > 0.3 || Math.random() < 0.5 ? `wx_frog${1 + Math.floor(Math.random() * 2)}` : "wx_owl";
      audio.playAt(n, 0.22, Math.random() * 1.4 - 0.7, 1, "ambient");
    }
  }
  destroy() {
    this.view.destroy({ children: true });
  }
}
function uS(a) {
  return /_fild\d/.test(a) || a === "prontera_field" || a === "payon_field" || a === "festival";
}

export { dS, uS };
