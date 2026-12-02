import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";
import { TILE } from "../motor/recursos.js";
import { vecLength } from "../entidades/atores.js";

const NAV_CELL = TILE / 2;
const ci = 65535;
const Lr = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const bN = Lr.map((a) => a[0]);
const vN = Lr.map((a) => a[1]);
class IT {
  constructor(e, t, s) {
    __publicField(this, "w");
    __publicField(this, "h");
    __publicField(this, "mask");
    __publicField(this, "dist");
    __publicField(this, "queue");
    __publicField(this, "flowCell", -1);
    __publicField(this, "links", new Map());
    __publicField(this, "warpCells", null);
    __publicField(this, "warpTo", []);
    __publicField(this, "warpFrom", []);
    __publicField(this, "closed", new Set());
    __publicField(this, "lastWarp", -1);
    __publicField(this, "pathDist", null);
    __publicField(this, "clearance", null);
    this.w = e;
    this.h = t;
    this.mask = s;
    this.dist = new Uint16Array(e * t).fill(ci);
    this.queue = new Int32Array(e * t);
  }
  cellOf(e, t) {
    const s = Math.floor(e / NAV_CELL),
      n = Math.floor(t / NAV_CELL);
    return s < 0 || n < 0 || s >= this.w || n >= this.h ? -1 : n * this.w + s;
  }
  setWarps(e) {
    const { w: t, h: s, mask } = this;
    this.warpFrom = e.map((r) => r.from);
    const o = (r, l, c) => Math.max(Math.abs(r.from[0] - l), Math.abs(r.from[1] - c)) <= 1.5,
      i = (r, l) => e.some((c) => o(c, r, l));
    this.warpTo = e.map((r) => {
      if (!i(r.to[0], r.to[1])) return r.to;
      for (let l = 1; l < 6; l++)
        for (let c = -l; c <= l; c++)
          for (let u = -l; u <= l; u++) {
            const h = r.to[0] + u,
              m = r.to[1] + c;
            if (
              !(Math.max(Math.abs(u), Math.abs(c)) !== l || h < 0 || m < 0 || h >= t || m >= s) &&
              mask[m * t + h] &&
              !i(h, m)
            )
              return [h, m];
          }
      return r.to;
    });
    this.buildWarps();
  }
  buildWarps() {
    const { w: e, h: t, mask } = this;
    this.warpCells = new Uint8Array(e * t);
    this.links.clear();
    this.warpFrom.forEach((n, o) => {
      if (this.closed.has(o)) return;
      const i = [];
      for (let l = Math.ceil(n[1] - 1.5); l <= n[1] + 1.5; l++)
        for (let c = Math.ceil(n[0] - 1.5); c <= n[0] + 1.5; c++) {
          if (!(c < 0 || l < 0 || c >= e || l >= t || !mask[l * e + c])) {
            this.warpCells[l * e + c] = o + 1;
            i.push(l * e + c);
          }
        }
      const r = this.warpTo[o][1] * e + this.warpTo[o][0];
      this.links.set(r, [...(this.links.get(r) ?? []), ...i]);
    });
    this.flowCell = -1;
  }
  setWarpOpen(e, t) {
    if (!(e < 0 || t === !this.closed.has(e))) {
      if (t) {
        this.closed.delete(e);
      } else {
        this.closed.add(e);
      }
      this.buildWarps();
    }
  }
  warpOpen(e) {
    return !this.closed.has(e);
  }
  warpAt(e, t) {
    const s = this.warpCells ? this.cellOf(e, t) : -1,
      n = s >= 0 ? this.warpCells[s] : 0;
    if (!n) return null;
    this.lastWarp = n - 1;
    const [o, i] = this.warpTo[n - 1];
    return [(o + 0.5) * NAV_CELL, (i + 0.5) * NAV_CELL];
  }
  walkable(e, t) {
    const s = this.cellOf(e, t);
    return s >= 0 && this.mask[s] === 1;
  }
  resolve(e, t, s, n) {
    return this.walkable(s, n) || !this.walkable(e, t)
      ? [s, n]
      : this.walkable(s, t)
        ? [s, t]
        : this.walkable(e, n)
          ? [e, n]
          : [e, t];
  }
  resolveSwept(e, t, s, n) {
    if (!this.walkable(e, t)) return this.nearestWalkable(s, n);
    const o = s - e,
      i = n - t,
      r = Math.ceil(Math.max(Math.abs(o), Math.abs(i)) / (NAV_CELL * 0.5));
    if (r <= 1) return this.resolve(e, t, s, n);
    const l = o / r,
      c = i / r;
    let u = e,
      h = t;
    for (let m = 0; m < r; m++) {
      const f = u + l,
        g = h + c;
      if (this.walkable(f, g)) {
        u = f;
        h = g;
      } else if (this.walkable(f, h)) u = f;
      else if (this.walkable(u, g)) h = g;
      else break;
    }
    return [u, h];
  }
  nearestWalkable(e, t) {
    if (this.walkable(e, t)) return [e, t];
    const s = Math.floor(e / NAV_CELL),
      n = Math.floor(t / NAV_CELL);
    for (let o = 1; o < Math.max(this.w, this.h); o++)
      for (let i = -o; i <= o; i++)
        for (let r = -o; r <= o; r++) {
          if (Math.max(Math.abs(r), Math.abs(i)) !== o) continue;
          const l = s + r,
            c = n + i;
          if (l >= 0 && c >= 0 && l < this.w && c < this.h && this.mask[c * this.w + l])
            return [(l + 0.5) * NAV_CELL, (c + 0.5) * NAV_CELL];
        }
    return [e, t];
  }
  updateFlow(e, t) {
    const s = this.cellOf(e, t);
    if (s < 0 || s === this.flowCell) return;
    this.flowCell = s;
    const { w: n, h: o, mask, dist, queue } = this;
    dist.fill(ci);
    let c = 0,
      u = 0;
    for (dist[s] = 0, queue[u++] = s; c < u; ) {
      const h = queue[c++],
        m = h % n,
        f = (h - m) / n,
        g = dist[h] + 1;
      for (let p = 0; p < 8; p++) {
        const b = bN[p],
          v = vN[p],
          x = m + b,
          k = f + v;
        if (x < 0 || k < 0 || x >= n || k >= o) continue;
        const M = k * n + x;
        if (!(!mask[M] || dist[M] <= g || (b && v && (!mask[f * n + x] || !mask[k * n + m])))) {
          dist[M] = g;
          queue[u++] = M;
        }
      }
      const y = this.links.get(h);
      if (y)
        for (const p of y) {
          if (!(dist[p] <= g)) {
            dist[p] = g;
            queue[u++] = p;
          }
        }
    }
  }
  lineClear(e, t, s, n) {
    const o = vecLength(s - e, n - t),
      i = Math.max(1, Math.ceil(o / (NAV_CELL / 3)));
    for (let r = 1; r <= i; r++) {
      const l = r / i;
      if (!this.walkable(e + (s - e) * l, t + (n - t) * l)) return false;
    }
    return true;
  }
  pathTo(e, t, s, n) {
    const o = this.cellOf(e, t),
      i = this.cellOf(s, n);
    if (o < 0 || i < 0 || !this.mask[i]) return null;
    if (this.lineClear(e, t, s, n)) return [{ x: s, y: n }];
    const { w: r, h: l, mask, queue } = this,
      pathDist = this.pathDist ?? (this.pathDist = new Uint16Array(r * l));
    pathDist.fill(ci);
    let m = 0,
      f = 0;
    for (pathDist[i] = 0, queue[f++] = i; m < f && pathDist[o] === ci; ) {
      const x = queue[m++],
        k = x % r,
        M = (x - k) / r,
        E = pathDist[x] + 1;
      for (const [$, C] of Lr) {
        const L = k + $,
          T = M + C;
        if (L < 0 || T < 0 || L >= r || T >= l) continue;
        const q = T * r + L;
        if (!(!mask[q] || pathDist[q] <= E || ($ && C && (!mask[M * r + L] || !mask[T * r + k])))) {
          pathDist[q] = E;
          queue[f++] = q;
        }
      }
    }
    if (pathDist[o] === ci) return null;
    const g = [];
    let y = o;
    for (; y !== i; ) {
      const x = y % r,
        k = (y - x) / r;
      let M = y;
      for (const [$, C] of Lr) {
        const L = x + $,
          T = k + C;
        if (L < 0 || T < 0 || L >= r || T >= l) continue;
        const q = T * r + L;
        if (!(!mask[q] || pathDist[q] >= pathDist[M] || ($ && C && (!mask[k * r + L] || !mask[T * r + x])))) {
          M = q;
        }
      }
      if (M === y) break;
      y = M;
      const E = y % r;
      g.push({ x: (E + 0.5) * NAV_CELL, y: ((y - E) / r + 0.5) * NAV_CELL });
    }
    if (g.length) {
      g[g.length - 1] = { x: s, y: n };
    }
    const p = [];
    let b = { x: e, y: t },
      v = 0;
    for (; v < g.length; ) {
      let x = g.length - 1;
      for (; x > v && !this.lineClear(b.x, b.y, g[x].x, g[x].y); ) x--;
      p.push(g[x]);
      b = g[x];
      v = x + 1;
    }
    return p;
  }
  getClearance() {
    if (this.clearance) return this.clearance;
    const { w: e, h: t, mask, queue } = this,
      o = (this.clearance = new Uint8Array(e * t).fill(255));
    let i = 0,
      r = 0;
    for (let l = 0; l < e * t; l++) {
      if (!mask[l]) {
        o[l] = 0;
        queue[r++] = l;
      }
    }
    for (; i < r; ) {
      const l = queue[i++],
        c = l % e,
        u = (l - c) / e;
      for (const [h, m] of Lr) {
        const f = c + h,
          g = u + m;
        if (f < 0 || g < 0 || f >= e || g >= t) continue;
        const y = g * e + f;
        if (!(o[y] <= o[l] + 1)) {
          o[y] = o[l] + 1;
          queue[r++] = y;
        }
      }
    }
    for (let l = 0; l < t; l++)
      for (let c = 0; c < e; c++) {
        const u = Math.min(c, l, e - 1 - c, t - 1 - l) + 1;
        if (o[l * e + c] > u) {
          o[l * e + c] = u;
        }
      }
    return o;
  }
  route(e, t, s, n) {
    [e, t] = this.nearestWalkable(e, t);
    [s, n] = this.nearestWalkable(s, n);
    const o = this.cellOf(e, t),
      i = this.cellOf(s, n);
    if (o < 0 || i < 0) return null;
    const { w: r, h: l, mask } = this,
      clearance = this.getClearance(),
      warpCells = this.warpCells,
      m = new Float64Array(r * l).fill(1 / 0),
      f = new Int32Array(r * l).fill(-1),
      g = [],
      y = [],
      p = (M, E) => {
        let len = g.length;
        for (g.push(M), y.push(E); len > 0; ) {
          const C = (len - 1) >> 1;
          if (y[C] <= E) break;
          g[len] = g[C];
          y[len] = y[C];
          len = C;
        }
        g[len] = M;
        y[len] = E;
      },
      b = () => {
        const M = g[0],
          E = g.pop(),
          $ = y.pop();
        if (g.length) {
          let C = 0;
          for (;;) {
            let L = 2 * C + 1;
            if (L >= g.length || (L + 1 < g.length && y[L + 1] < y[L] && L++, y[L] >= $)) break;
            g[C] = g[L];
            y[C] = y[L];
            C = L;
          }
          g[C] = E;
          y[C] = $;
        }
        return M;
      };
    for (m[i] = 0, p(i, 0); g.length; ) {
      const M = y[0],
        E = b();
      if (M > m[E]) continue;
      if (E === o) break;
      const $ = E % r,
        C = (E - $) / r;
      for (const [T, q] of Lr) {
        const j = $ + T,
          N = C + q;
        if (j < 0 || N < 0 || j >= r || N >= l) continue;
        const D = N * r + j;
        if (
          !mask[D] ||
          (warpCells != null && warpCells[D]) ||
          (T && q && (!mask[C * r + j] || !mask[N * r + $]))
        )
          continue;
        const R = Math.max(0, 4 - clearance[D]),
          B = M + (T && q ? Math.SQRT2 : 1) * (1 + 0.6 * R * R);
        if (!(B >= m[D])) {
          m[D] = B;
          f[D] = E;
          p(D, B);
        }
      }
      const L = this.links.get(E);
      if (L)
        for (const T of L) {
          if (!(M >= m[T])) {
            m[T] = M;
            f[T] = E;
            p(T, M);
          }
        }
    }
    if (m[o] === 1 / 0) return null;
    const v = (M) => {
        const E = M % r;
        return { x: (E + 0.5) * NAV_CELL, y: ((M - E) / r + 0.5) * NAV_CELL };
      },
      x = [];
    let k = [{ x: e, y: t }];
    for (let M = o, E = 0; M !== i && E < r * l; E++) {
      const $ = warpCells == null ? undefined : warpCells[M];
      if ($) {
        const [C, L] = this.warpFrom[$ - 1];
        k.push({ x: (C + 0.5) * NAV_CELL, y: (L + 0.5) * NAV_CELL });
        x.push(k);
        M = f[M];
        k = [v(M)];
        continue;
      }
      if (((M = f[M]), M < 0)) return null;
      if (!(warpCells != null && warpCells[M])) {
        k.push(M === i ? { x: s, y: n } : v(M));
      }
    }
    x.push(k);
    return x.map((M) =>
      M.map((E, $) => {
        if ($ === 0 || $ === M.length - 1) return E;
        let [C, L, T] = [0, 0, 0];
        for (let q = Math.max(0, $ - 3); q <= Math.min(M.length - 1, $ + 3); q++)
          [C, L, T] = [C + M[q].x, L + M[q].y, T + 1];
        return { x: C / T, y: L / T };
      }),
    );
  }
  get warpsKey() {
    return [...this.closed].join(",");
  }
  reachable(e, t) {
    const s = this.cellOf(e, t);
    return s >= 0 && this.dist[s] !== ci;
  }
  nearestReachable(e, t, s = 24) {
    if (this.reachable(e, t)) return [e, t];
    const n = Math.floor(e / NAV_CELL),
      o = Math.floor(t / NAV_CELL),
      { w: i, h: r, dist } = this;
    for (let c = 1; c <= s; c++)
      for (let u = -c; u <= c; u++) {
        const h = u === -c || u === c;
        for (let m = -c; m <= c; m += h ? 1 : 2 * c) {
          const f = n + m,
            g = o + u;
          if (f >= 0 && g >= 0 && f < i && g < r && dist[g * i + f] !== ci)
            return [(f + 0.5) * NAV_CELL, (g + 0.5) * NAV_CELL];
        }
      }
    return null;
  }
  flowDir(e, t) {
    const s = this.cellOf(e, t);
    if (s < 0 || this.dist[s] === ci) return null;
    const { w: n, h: o, mask, dist } = this,
      l = s % n,
      c = (s - l) / n;
    let u = dist[s],
      h = 0,
      m = 0;
    for (const [p, b] of Lr) {
      const v = l + p,
        x = c + b;
      if (v < 0 || x < 0 || v >= n || x >= o) continue;
      const k = x * n + v;
      if (!(!mask[k] || dist[k] >= u || (p && b && (!mask[c * n + v] || !mask[x * n + l])))) {
        u = dist[k];
        h = (v + 0.5) * NAV_CELL;
        m = (x + 0.5) * NAV_CELL;
      }
    }
    if (u === dist[s]) return null;
    const f = h - e,
      g = m - t,
      y = vecLength(f, g) || 1;
    return [f / y, g / y];
  }
}

export { IT };
