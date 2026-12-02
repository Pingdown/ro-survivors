import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { TILE } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { HEADGEAR, wX } from "../dados/fases-e-save.js";
import { qualityColor, zU } from "../itens/qualidades.js";

const BALLS = [0, 1, 2];
const FESTIVAL_CONFIG = { incense: [20, 10, 5], incenseChance: 1 };
const BOSS_BALL = {
  dancing_dragon: 0,
  live_peach_tree: 0,
  wanderer: 0,
  wooden_golem: 0,
  rice_cake_boy: 0,
  spring_rabbit: 0,
  bacsojin: 1,
  dark_snake_lord: 2,
};
const BALL_GEAR_QUALITY = [
  [
    [2, 60],
    [3, 40],
  ],
  [
    [3, 80],
    [4, 20],
  ],
  [[4, 1]],
];
const Xs = ["Bola del Festival", "Bola de White Lady", "Bola de Evil Snake Lord"];
const Fc = [25761, 25764, 25759];
const BALL_BOSS_CARDS = [[4210, 4259, 4227, 4217], [4372], [4330]];
const BALL_FRAGMENTS = [22682, 6481, 11723];
const ku = 7555;
function ballCosmetics(a) {
  return Object.values(HEADGEAR)
    .filter((value) => value.ball === a)
    .map((value) => value.id);
}
const ux = (a) => translate(wX[a] ?? a);
const hx = [1, 2, 4];
const yy = new Map();
function iR(a) {
  const e = yy.get(a);
  return e !== undefined
    ? e
    : (yy.set(a, null),
      fetch(`assets/sprites/${a}.json`)
        .then((t) => t.json())
        .then((t) => {
          const img = new Image();
          img.onload = () => yy.set(a, { img, f: t.frames[0] });
          img.src = `assets/sprites/${t.image}`;
        })
        .catch(() => {}),
      null);
}
const rR = 28;
const op = [];
class lR {
  constructor(e) {
    __publicField(this, "game");
    __publicField(this, "canvas");
    __publicField(this, "ctx");
    __publicField(this, "img", new Image());
    __publicField(this, "coords");
    __publicField(this, "zoomIndex", 0);
    __publicField(this, "size", 0);
    __publicField(this, "lastCoords", "");
    __publicField(this, "lastArea", "");
    __publicField(this, "blink", 0);
    this.game = e;
    const minimapEl = document.getElementById("minimap");
    this.canvas = minimapEl.querySelector("canvas");
    this.ctx = this.canvas.getContext("2d", { willReadFrequently: true });
    this.coords = document.getElementById("minimap-coords");
    document.getElementById("minimap-name").textContent = ux(e.map.name);
    this.img.src = e.map.minimap ?? "";
    minimapEl.querySelector('[data-zoom="in"]').onclick = () => this.setZoom(1);
    minimapEl.querySelector('[data-zoom="out"]').onclick = () => this.setZoom(-1);
    minimapEl.classList.toggle("hidden", !e.map.minimap);
  }
  destroy() {
    for (const e of document.querySelectorAll("#minimap [data-zoom]")) e.onclick = null;
  }
  setZoom(e) {
    this.zoomIndex = Math.max(0, Math.min(hx.length - 1, this.zoomIndex + e));
  }
  update(e) {
    var _;
    const game = this.game,
      map = game.map,
      player = game.player,
      clientWidth = this.canvas.clientWidth,
      i = Math.min(2, window.devicePixelRatio || 1),
      r = Math.round(clientWidth * i);
    if (r !== this.size) {
      this.size = r;
      this.canvas.width = this.canvas.height = r;
    }
    const l = (player.x / TILE) * 2,
      c = (player.y / TILE) * 2,
      u =
        (_ = game.mapAreas) == null
          ? undefined
          : _.find((F) => l >= F.x0 && l < F.x1 && c >= F.y0 && c < F.y1),
      h = u
        ? { x0: (u.x0 * TILE) / 2, y0: (u.y0 * TILE) / 2, x1: (u.x1 * TILE) / 2, y1: (u.y1 * TILE) / 2 }
        : { x0: 0, y0: 0, x1: map.width * TILE, y1: map.height * TILE },
      m = u ? translate(u.name) : ux(map.name);
    if (m !== this.lastArea) {
      this.lastArea = m;
      document.getElementById("minimap-name").textContent = m;
    }
    const f = Math.floor(l - ((u == null ? undefined : u.x0) ?? 0)),
      g = Math.floor(((u == null ? undefined : u.y1) ?? map.height * 2) - c),
      y = `(${f}, ${g})`;
    if (
      (y !== this.lastCoords && ((this.lastCoords = y), (this.coords.textContent = y)),
      !this.img.complete || !this.img.naturalWidth)
    )
      return;
    const ctx = this.ctx,
      size = this.size,
      v = map.width * TILE,
      x = map.height * TILE,
      k = hx[this.zoomIndex],
      M = h.x1 - h.x0,
      E = h.y1 - h.y0,
      $ = (u ? Math.max(M, E) : Math.min(M, E)) / k,
      C = $,
      L = (F, V, J, ne) => (V <= ne ? F + (V - ne) / 2 : Math.max(F, Math.min(F + V - ne, J - ne / 2))),
      T = L(h.x0, M, player.x, $),
      q = L(h.y0, E, player.y, C),
      j = Math.min(this.img.naturalWidth / v, this.img.naturalHeight / x),
      N = (this.img.naturalWidth - v * j) / 2,
      D = (this.img.naturalHeight - x * j) / 2;
    ctx.imageSmoothingEnabled = k === 1;
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(this.img, N + T * j, D + q * j, $ * j, C * j, 0, 0, size, size);
    if (u) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, size, size);
      ctx.rect(((h.x0 - T) / $) * size, ((h.y0 - q) / C) * size, (M / $) * size, (E / C) * size);
      ctx.fillStyle = "#000";
      ctx.fill("evenodd");
      ctx.restore();
    }
    const R = (F, V) => [((F - T) / $) * size, ((V - q) / C) * size];
    this.blink += e;
    ctx.lineWidth = i;
    for (const pickup of game.pickups) {
      if (pickup.dead || pickup.kind !== "chest") continue;
      const [V, J] = R(pickup.x, pickup.y),
        ne = 6.5 * i,
        oe = 5 * i;
      ctx.fillStyle = "#ffc83c";
      ctx.strokeStyle = "#5a3a12";
      ctx.beginPath();
      ctx.rect(V - ne / 2, J - oe / 2, ne, oe);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(V - ne / 2, J - oe / 6);
      ctx.lineTo(V + ne / 2, J - oe / 6);
      ctx.stroke();
    }
    ctx.lineCap = "butt";
    for (const pickup of game.pickups) {
      if (pickup.dead || pickup.kind !== "magnet") continue;
      const [V, J] = R(pickup.x, pickup.y),
        ne = 2.6 * i,
        oe = ne * 0.9;
      for (let Ie = 0; Ie < 2; Ie++) {
        ctx.beginPath();
        ctx.moveTo(V - ne, J - oe);
        ctx.lineTo(V - ne, J);
        ctx.arc(V, J, ne, Math.PI, 0, true);
        ctx.lineTo(V + ne, J - oe);
        ctx.strokeStyle = Ie ? "#ff3b4a" : "#1d2d57";
        ctx.lineWidth = (Ie ? 1.8 : 3.4) * i;
        ctx.stroke();
      }
    }
    const B = 1 + 0.25 * Math.sin(this.blink * 6);
    ctx.strokeStyle = "#1d2d57";
    ctx.lineWidth = 1.2 * i;
    for (const pickup of game.pickups) {
      const kind = pickup.kind;
      if (
        pickup.dead ||
        (kind !== "loot" && kind !== "card" && kind !== "egg" && kind !== "drop" && kind !== "mystery")
      )
        continue;
      const [J, ne] = R(pickup.x, pickup.y),
        oe = 5.2 * i * B;
      ctx.beginPath();
      ctx.moveTo(J, ne - oe);
      ctx.lineTo(J + oe, ne);
      ctx.lineTo(J, ne + oe);
      ctx.lineTo(J - oe, ne);
      ctx.closePath();
      ctx.fillStyle = qualityColor(kind === "mystery" ? zU : Math.max(0, pickup.quality));
      ctx.fill();
      ctx.stroke();
    }
    const U = game.coop ? game.coop.mapMates(op) : 0;
    if (U) {
      const F = 3.6 * i;
      ctx.lineWidth = 1.5 * i;
      ctx.strokeStyle = "#ffffff";
      for (let V = 0; V < U; V++) {
        const [J, ne] = R(op[V * 3], op[V * 3 + 1]);
        ctx.fillStyle = op[V * 3 + 2] ? "#9aa3ad" : "#3fa9ff";
        ctx.beginPath();
        ctx.arc(Math.max(F, Math.min(size - F, J)), Math.max(F, Math.min(size - F, ne)), F, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    const z = Math.floor(this.blink * 3) % 2 === 0;
    ctx.strokeStyle = "#1d2d57";
    ctx.lineWidth = 1.2 * i;
    for (const enemy of game.enemies) {
      if (enemy.dead || !(enemy.def.boss || enemy.def.t3)) continue;
      const [V, J] = R(enemy.x, enemy.y);
      if (enemy.def.t3) {
        const ne = iR(enemy.def.id),
          oe = rR * i,
          Ie = Math.max(oe / 2, Math.min(size - oe / 2, V)),
          rt = Math.max(oe / 2, Math.min(size - oe / 2, J));
        if (ne) {
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#b06bff";
          ctx.lineWidth = 2 * i;
          ctx.beginPath();
          ctx.arc(Ie, rt, oe * 0.48, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.stroke();
          ctx.strokeStyle = "#1d2d57";
          ctx.lineWidth = 1.2 * i;
          const [ht, Me, fe, De] = ne.f,
            he = (fe / De) * oe;
          ctx.drawImage(ne.img, ht, Me, fe, De, Ie - he / 2, rt - oe / 2, he, oe);
          continue;
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#b06bff";
        ctx.beginPath();
        ctx.arc(Ie, rt, 6 * i, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        continue;
      }
      ctx.fillStyle = enemy.def.boss === "mvp" ? "#ff2a2a" : "#ff9a2e";
      ctx.globalAlpha = z ? 1 : 0.45;
      ctx.beginPath();
      ctx.arc(V, J, 4 * i, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const [Y, G] = R(player.x, player.y),
      angle = Math.atan2(player.facingY, player.facingX),
      A = 6 * i;
    ctx.save();
    ctx.translate(Y, G);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(A, 0);
    ctx.lineTo(-A * 0.7, -A * 0.65);
    ctx.lineTo(-A * 0.35, 0);
    ctx.lineTo(-A * 0.7, A * 0.65);
    ctx.closePath();
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#c0182a";
    ctx.lineWidth = 1.5 * i;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

export {
  BALLS,
  BALL_BOSS_CARDS,
  BALL_FRAGMENTS,
  BALL_GEAR_QUALITY,
  BOSS_BALL,
  FESTIVAL_CONFIG,
  Fc,
  Xs,
  ballCosmetics,
  ku,
  lR,
};
