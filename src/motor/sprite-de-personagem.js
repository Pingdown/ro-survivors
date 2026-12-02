import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { Sprite } from "../../vendor/pixi/Sprite.js";

const cV = new Set([2, 3, 4, 5]);
const uV = [
  [0, -16],
  [20, -10],
  [28, 0],
  [20, 10],
  [0, 16],
  [-20, 10],
  [-28, 0],
  [-20, -10],
];
const mV = new Set([3, 4, 5]);
function Pd(t, e, a, o, s, n = false) {
  o = Math.max(0, Math.floor(o));
  const r = e === "idle" || e === "sit",
    i = t.body.action(e),
    l = i.dirs[a % i.dirs.length],
    d = r ? Math.min(s, l.length - 1) : o % l.length,
    [c, u, m] = l[d],
    h = (x, y) => {
      const M = x.actions[e] ?? x.actions.idle;
      if (!M) return null;
      const w = M.dirs[a % M.dirs.length];
      if (!(w != null && w.length)) return null;
      const C = r ? Math.min(y ? s : d, w.length - 1) : o % w.length,
        [E, A, S] = w[C];
      return y ? { frame: E, x: u - A, y: m - S } : { frame: E, x: 0, y: 0 };
    },
    p = [],
    f = (x, y, M) => {
      if (!y) return;
      const w = h(y, M);
      if (w && w.frame >= 0) {
        p.push({ role: x, sheet: y, ...w });
      }
    },
    v = a % 8;
  let g = null;
  if (t.cart) {
    const x = t.cart.action("walk").dirs[n ? (v + 4) % 8 : v],
      [y] = x[e === "walk" ? o % x.length : 0];
    if (y >= 0) {
      const [M, w] = uV[v],
        C = mV.has(v) !== n,
        E = n ? -1.5 : 1;
      g = { role: C ? "cartFront" : "cartBack", sheet: t.cart, frame: y, x: M * E, y: w * E };
    }
  }
  if ((g == null ? undefined : g.role) === "cartBack") {
    p.push(g);
  }
  const b = cV.has(v);
  if (b) {
    f("shieldBack", t.shield, false);
  }
  p.push({ role: "body", sheet: t.body, frame: c, x: 0, y: 0 });
  f("head", t.head, true);
  t.headgear.forEach((x, y) => f(`hg${y}`, x, true));
  f("weapon", t.weapon, false);
  if (!b) {
    f("shieldFront", t.shield, false);
  }
  if ((g == null ? undefined : g.role) === "cartFront") {
    p.push(g);
  }
  return { layers: p, count: r ? 1 : l.length, delay: i.delay };
}
function rJ(t, e, a) {
  const o = { x0: 1 / 0, y0: 1 / 0, x1: -1 / 0, y1: -1 / 0 };
  for (const s of e) {
    const count = Pd(t, s, a, 0, 0).count;
    for (let r = 0; r < count; r++)
      for (const layer of Pd(t, s, a, r, 0).layers) {
        const l = layer.sheet.frames[layer.frame];
        if (l) {
          o.x0 = Math.min(o.x0, layer.x - l.ox);
          o.y0 = Math.min(o.y0, layer.y - l.oy);
          o.x1 = Math.max(o.x1, layer.x - l.ox + l.w);
          o.y1 = Math.max(o.y1, layer.y - l.oy + l.h);
        }
      }
  }
  return Number.isFinite(o.x0) ? o : { x0: -20, y0: -90, x1: 20, y1: 0 };
}
function iJ(ctx, e, a, o, s, n, r, i = 1) {
  const l = Pd(e, a, o, s, 0);
  for (const layer of l.layers) {
    const c = layer.sheet.frames[layer.frame];
    if (c) {
      ctx.drawImage(
        layer.sheet.canvas,
        c.x,
        c.y,
        c.w,
        c.h,
        Math.round(n + (layer.x - c.ox) * i),
        Math.round(r + (layer.y - c.oy) * i),
        c.w * i,
        c.h * i,
      );
    }
  }
  return l;
}
const hV = [
  "cartBack",
  "shieldBack",
  "body",
  "head",
  "hg0",
  "hg1",
  "hg2",
  "weapon",
  "shieldFront",
  "cartFront",
];
class pV extends Container {
  constructor(a) {
    super();
    __publicField(this, "sheets");
    __publicField(this, "sprites", new Map());
    __publicField(this, "actionName", "idle");
    __publicField(this, "dir", 0);
    __publicField(this, "headDir", 0);
    __publicField(this, "time", 0);
    __publicField(this, "loop", true);
    __publicField(this, "speed", 1);
    __publicField(this, "finished", false);
    __publicField(this, "cartAhead", false);
    this.sheets = a;
    for (const o of hV) {
      const sprite = new Sprite();
      sprite.visible = false;
      this.sprites.set(o, sprite);
      this.addChild(sprite);
    }
    this.refresh();
  }
  setSheets(a) {
    this.sheets = a;
    this.refresh();
  }
  play(a, o = true, s = false) {
    if (a === this.actionName && !s) {
      this.loop = o;
      return;
    }
    this.actionName = a;
    this.loop = o;
    this.time = 0;
    this.finished = false;
    this.refresh();
  }
  get duration() {
    const a = Pd(this.sheets, this.actionName, this.dir, 0, this.headDir);
    return a.count * a.delay;
  }
  update(a) {
    this.time += a * this.speed;
    this.refresh();
  }
  refresh() {
    const a = Pd(this.sheets, this.actionName, this.dir, 0, this.headDir);
    let o = Math.floor(this.time / a.delay);
    if (o >= a.count) {
      if (this.loop) {
        o %= a.count;
      } else {
        o = a.count - 1;
        this.finished = true;
      }
    }
    const { layers } = Pd(this.sheets, this.actionName, this.dir, o, this.headDir, this.cartAhead);
    for (const n of this.sprites.values()) n.visible = false;
    for (const n of layers) {
      const r = this.sprites.get(n.role),
        i = n.sheet.textures[n.frame];
      if (i) {
        if (r.texture !== i) {
          r.texture = i;
          r.anchor.copyFrom(i.defaultAnchor);
        }
        r.position.set(n.x, n.y);
        r.visible = true;
      }
    }
  }
}
let kd = 2654435769;
let ii = 608135816;
let Bn = 3084996962;
let il = 1;
function lJ(t) {
  kd = 2654435769;
  ii = 608135816;
  Bn = 3084996962 ^ (t >>> 0);
  il = 1;
  for (let e = 0; e < 15; e++) nextRandom();
}
function nextRandom() {
  kd >>>= 0;
  ii >>>= 0;
  Bn >>>= 0;
  il >>>= 0;
  const t = (kd + ii) | 0;
  kd = ii ^ (ii >>> 9);
  ii = (Bn + (Bn << 3)) | 0;
  Bn = (Bn << 21) | (Bn >>> 11);
  il = (il + 1) | 0;
  const e = (t + il) | 0;
  Bn = (Bn + e) | 0;
  return (e >>> 0) / 4294967296;
}
function RP() {
  return [kd >>> 0, ii >>> 0, Bn >>> 0, il >>> 0];
}
function fV(t) {
  [kd, ii, Bn, il] = t;
}
function dJ() {
  return Math.floor(Math.random() * 4294967296);
}
function random() {
  return Math.random();
}
const gV = 0.6366197723675814;
const vV = 1.5707963267341256;
const bV = 6077100506303966e-26;
const yV = 20222662487111665e-37;
const _V = -0.16666666666666632;
const xV = 0.00833333333332249;
const SV = -0.0001984126982985795;
const wV = 27557313707070068e-22;
const MV = -25050760253406863e-24;
const CV = 158969099521155e-24;
const AV = 0.0416666666666666;
const EV = -0.001388888888887411;
const PV = 2480158728947673e-20;
const kV = -27557314351390663e-23;
const TV = 2087572321298175e-24;
const zV = -11359647557788195e-27;
function vu(t) {
  const e = t * t,
    a = e * t,
    o = xV + e * (SV + e * (wV + e * (MV + e * CV)));
  return t + a * (_V + e * o);
}
function bu(t) {
  const e = t * t,
    a = e * (AV + e * (EV + e * (PV + e * (kV + e * (TV + e * zV))))),
    o = 0.5 * e,
    s = 1 - o;
  return s + (1 - s - o + e * a);
}
function qP(t) {
  const e = Math.round(t * gV),
    a = t - e * vV - e * bV - e * yV;
  return [e, a];
}
function detSin(t) {
  if (!Number.isFinite(t)) return NaN;
  if (t > -0.7853981633974483 && t < 0.7853981633974483) return vu(t);
  const [e, a] = qP(t);
  switch (e & 3) {
    case 0:
      return vu(a);
    case 1:
      return bu(a);
    case 2:
      return -vu(a);
    default:
      return -bu(a);
  }
}
function detCos(t) {
  if (!Number.isFinite(t)) return NaN;
  if (t > -0.7853981633974483 && t < 0.7853981633974483) return bu(t);
  const [e, a] = qP(t);
  switch (e & 3) {
    case 0:
      return bu(a);
    case 1:
      return -vu(a);
    case 2:
      return -bu(a);
    default:
      return vu(a);
  }
}
const RV = [0.4636476090008061, 0.7853981633974483, 0.982793723247329, 1.5707963267948966];
const qV = [22698777452961687e-33, 3061616997868383e-32, 13903311031230998e-33, 6123233995736766e-32];
const qn = [
  0.3333333333333293, -0.19999999999876483, 0.14285714272503466, -0.11111110405462356, 0.09090887133436507,
  -0.0769187620504483, 0.06661073137387531, -0.058335701337905735, 0.049768779946159324,
  -0.036531572744216916, 0.016285820115365782,
];
function $b(t) {
  if (Number.isNaN(t)) return NaN;
  const e = t < 0;
  let a = e ? -t : t;
  if (a >= 7378697629483821e4) return e ? -1.5707963267948966 : 1.5707963267948966;
  let o;
  if (a < 0.4375) {
    if (a < 7450580596923828e-24) return t;
    o = -1;
  } else if (a < 1.1875) {
    if (a < 0.6875) {
      o = 0;
      a = (2 * a - 1) / (2 + a);
    } else {
      o = 1;
      a = (a - 1) / (a + 1);
    }
  } else {
    if (a < 2.4375) {
      o = 2;
      a = (a - 1.5) / (1 + 1.5 * a);
    } else {
      o = 3;
      a = -1 / a;
    }
  }
  const s = a * a,
    n = s * s,
    r = s * (qn[0] + n * (qn[2] + n * (qn[4] + n * (qn[6] + n * (qn[8] + n * qn[10]))))),
    i = n * (qn[1] + n * (qn[3] + n * (qn[5] + n * (qn[7] + n * qn[9]))));
  if (o < 0) return t - t * (r + i);
  const l = RV[o] - (a * (r + i) - qV[o] - a);
  return e ? -l : l;
}
const Ph = 3.141592653589793;
const LV = 12246467991473532e-32;
function detAtan2(t, e) {
  if (Number.isNaN(e) || Number.isNaN(t)) return NaN;
  if (e === 0) return t > 0 ? Ph / 2 : t < 0 ? -Ph / 2 : 0;
  if (t === 0) return e > 0 ? 0 : Ph;
  const a = $b(Math.abs(t / e));
  if (e > 0) return t < 0 ? -a : a;
  const o = Ph - (a - LV);
  return t < 0 ? -o : o;
}
const ll = new DataView(new ArrayBuffer(8));
function DV(t, e) {
  for (; e > 1023; ) {
    t *= 898846567431158e293;
    e -= 1023;
  }
  for (; e < -1022; ) {
    t *= 22250738585072014e-324;
    e += 1022;
  }
  ll.setUint32(0, (e + 1023) << 20);
  ll.setUint32(4, 0);
  return t * ll.getFloat64(0);
}
const LP = 0.6931471803691238;
const DP = 19082149292705877e-26;
const FV = 1.4426950408889634;
const BV = 0.16666666666666602;
const jV = -0.0027777777777015593;
const IV = 6613756321437934e-20;
const HV = -16533902205465252e-22;
const NV = 41381367970572385e-24;
function GV(t) {
  if (Number.isNaN(t)) return NaN;
  if (t > 709.782712893384) return 1 / 0;
  if (t < -745.1332191019411) return 0;
  if (t > -3725290298461914e-24 && t < 3725290298461914e-24) return 1 + t;
  const e = Math.round(t * FV),
    a = t - e * LP,
    o = e * DP,
    s = a - o,
    n = s * s,
    r = s - n * (BV + n * (jV + n * (IV + n * (HV + n * NV)))),
    i = 1 - (o - (s * r) / (2 - r) - a);
  return e === 0 ? i : DV(i, e);
}
const OV = 0.6666666666666735;
const VV = 0.3999999999940942;
const UV = 0.2857142874366239;
const WV = 0.22222198432149784;
const KV = 0.1818357216161805;
const $V = 0.15313837699209373;
const YV = 0.14798198605116586;
function XV(t) {
  if (Number.isNaN(t) || t < 0) return NaN;
  if (t === 0) return -1 / 0;
  if (t === 1 / 0) return 1 / 0;
  let e = 0;
  if (t < 22250738585072014e-324) {
    t *= 0x40000000000000;
    e -= 54;
  }
  ll.setFloat64(0, t);
  let uint32 = ll.getUint32(0);
  e += (uint32 >>> 20) - 1023;
  uint32 &= 1048575;
  const o = (uint32 + 614244) & 1048576;
  ll.setUint32(0, uint32 | (o ^ 1072693248));
  e += o >>> 20;
  const s = ll.getFloat64(0) - 1,
    n = s / (2 + s),
    r = n * n,
    i = r * r,
    l = i * (VV + i * (WV + i * $V)),
    c = r * (OV + i * (UV + i * (KV + i * YV))) + l,
    u = 0.5 * s * s;
  return e * LP - (u - (n * (u + c) + e * DP) - s);
}
function detPow(t, e) {
  if (e === 0) return 1;
  if (Number.isInteger(e) && Math.abs(e) <= 1024) {
    let a = Math.abs(e),
      o = t,
      s = 1;
    for (; a > 0; ) {
      if (a & 1) {
        s *= o;
      }
      o *= o;
      a >>>= 1;
    }
    return e < 0 ? 1 / s : s;
  }
  return t > 0 ? GV(e * XV(t)) : t === 0 ? (e > 0 ? 0 : 1 / 0) : NaN;
}

export {
  $b,
  GV,
  Pd,
  RP,
  XV,
  dJ,
  detAtan2,
  detCos,
  detPow,
  detSin,
  fV,
  iJ,
  lJ,
  nextRandom,
  pV as pV_2,
  rJ,
  random,
};
