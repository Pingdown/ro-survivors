const Mu = new Set();
let zv = !1;
function E_(t, e, a = 2) {
  const o = e && e.length,
    s = o ? e[0] * a : t.length;
  Mu.size && Mu.clear();
  let n = Z2(t, 0, s, a, !0);
  const r = [];
  if (!n || n.next === n.prev) return r;
  let i = 0,
    l = 0,
    d = 0;
  if ((o && (n = jz(t, e, n, a)), t.length > 80 * a)) {
    ((i = t[0]), (l = t[1]));
    let c = i,
      u = l;
    for (let m = a; m < s; m += a) {
      const h = t[m],
        p = t[m + 1];
      (h < i && (i = h), p < l && (l = p), h > c && (c = h), p > u && (u = p));
    }
    ((d = Math.max(c - i, u - l)), (d = d !== 0 ? 32767 / d : 0));
  }
  return (Rv(n, r, i, l, d), r);
}
function Z2(t, e, a, o, s) {
  let n = null;
  if (s === Jz(t, e, a, o) > 0) for (let r = e; r < a; r += o) n = T_((r / o) | 0, t[r], t[r + 1], n);
  else for (let r = a - o; r >= e; r -= o) n = T_((r / o) | 0, t[r], t[r + 1], n);
  return (n && Cu(n, n.next) && (Eu(n), (n = n.next)), n);
}
function hl(t, e = t) {
  const a = e === t;
  let o = t,
    s;
  do
    ((s = !1),
      o !== o.next && (Mu.size === 0 || !Mu.has(o)) && (Cu(o, o.next) || xo(o.prev, o, o.next) === 0)
        ? ((a || o === e) && (e = o.prev), (zv = !0), Eu(o), (o = o.prev), (s = !0))
        : (a || o !== e) && ((o = o.next), (s = !a)));
  while (s || o !== e);
  return e;
}
function Rv(t, e, a, o, s) {
  s && Uz(t, a, o, s);
  let n = t,
    r = !1;
  for (; t.prev !== t.next; ) {
    const i = t.prev,
      l = t.next;
    if (xo(i, t, l) < 0 && (s ? Dz(t, a, o, s) : Lz(t))) {
      (e.push(i.i, t.i, l.i), Eu(t), (t = l), (n = l));
      continue;
    }
    if (((t = l), t === n)) {
      if (((zv = !1), (t = hl(t)), zv)) {
        n = t;
        continue;
      }
      if (!r) {
        ((t = Fz(t, e)), (n = t), (r = !0));
        continue;
      }
      Bz(t, e, a, o, s);
      break;
    }
  }
}
function Lz(t) {
  const e = t.prev,
    a = t,
    o = t.next,
    s = e.x,
    n = a.x,
    r = o.x,
    i = e.y,
    l = a.y,
    d = o.y,
    c = Math.min(s, n, r),
    u = Math.min(i, l, d),
    m = Math.max(s, n, r),
    h = Math.max(i, l, d);
  let p = o.next;
  for (; p !== e; ) {
    if (
      p.x >= c &&
      p.x <= m &&
      p.y >= u &&
      p.y <= h &&
      !(s === p.x && i === p.y) &&
      Hp(s, i, n, l, r, d, p.x, p.y) &&
      xo(p.prev, p, p.next) >= 0
    )
      return !1;
    p = p.next;
  }
  return !0;
}
function Dz(t, e, a, o) {
  const s = t.prev,
    n = t,
    r = t.next,
    i = s.x,
    l = n.x,
    d = r.x,
    c = s.y,
    u = n.y,
    m = r.y,
    h = Math.min(i, l, d),
    p = Math.min(c, u, m),
    f = Math.max(i, l, d),
    v = Math.max(c, u, m),
    g = Fv(h, p, e, a, o),
    b = Fv(f, v, e, a, o);
  let x = t.prevZ;
  for (; x && x.z >= g; ) {
    if (
      x.x >= h &&
      x.x <= f &&
      x.y >= p &&
      x.y <= v &&
      x !== r &&
      !(i === x.x && c === x.y) &&
      Hp(i, c, l, u, d, m, x.x, x.y) &&
      xo(x.prev, x, x.next) >= 0
    )
      return !1;
    x = x.prevZ;
  }
  let y = t.nextZ;
  for (; y && y.z <= b; ) {
    if (
      y.x >= h &&
      y.x <= f &&
      y.y >= p &&
      y.y <= v &&
      y !== r &&
      !(i === y.x && c === y.y) &&
      Hp(i, c, l, u, d, m, y.x, y.y) &&
      xo(y.prev, y, y.next) >= 0
    )
      return !1;
    y = y.nextZ;
  }
  return !0;
}
function Fz(t, e) {
  let a = t,
    o = !1;
  do {
    const s = a.prev,
      n = a.next.next;
    (tA(s, a, a.next, n, !1) &&
      Au(s, n) &&
      Au(n, s) &&
      (e.push(s.i, a.i, n.i), Eu(a), Eu(a.next), (a = t = n), (o = !0)),
      (a = a.next));
  } while (a !== t);
  return o ? hl(a) : a;
}
function Bz(t, e, a, o, s) {
  let n = t;
  do {
    let r = n.next.next;
    for (; r !== n.prev; ) {
      if (n.i !== r.i && $z(n, r)) {
        let i = oA(n, r);
        ((n = hl(n, n.next)), (i = hl(i, i.next)), Rv(n, e, a, o, s), Rv(i, e, a, o, s));
        return;
      }
      r = r.next;
    }
    n = n.next;
  } while (n !== t);
}
let qv = !1;
function jz(t, e, a, o) {
  const s = [];
  for (let n = 0, r = e.length; n < r; n++) {
    const i = e[n] * o,
      l = n < r - 1 ? e[n + 1] * o : t.length,
      d = Z2(t, i, l, o, !1);
    (d === d.next && Mu.add(d), s.push(Kz(d)));
  }
  (s.sort(Iz), Nz(t.length / o, e.length), aA(a, a), (qv = !0));
  for (let n = 0; n < s.length; n++) a = Hz(s[n], a);
  return ((qv = !1), hl(a));
}
function Iz(t, e) {
  return t.x - e.x || t.y - e.y || (t.next.y - t.y) / (t.next.x - t.x) - (e.next.y - e.y) / (e.next.x - e.x);
}
function Hz(t, e) {
  const a = Oz(t, e);
  if (!a) return e;
  const o = oA(a, t),
    s = o.next;
  return (aA(a, s.next), hl(o, o.next), hl(a, a.next));
}
const eA = 16;
let Jt = new Float64Array(0);
let Ip = 0;
const Lv = [];
const Dv = [];
function Nz(t, e) {
  const a = Math.ceil((t + 2 * e) / eA) + e + 2;
  (Jt.length < a * 4 && (Jt = new Float64Array(a * 4)), (Ip = 0));
}
function aA(t, e) {
  let a = t;
  do {
    const o = Ip++;
    Lv[o] = a;
    let s = a.x,
      n = a.y,
      r = a.x,
      i = a.y,
      l = 0;
    do {
      const c = a.next;
      ((a.z = o),
        c.x < s && (s = c.x),
        c.x > r && (r = c.x),
        c.y < n && (n = c.y),
        c.y > i && (i = c.y),
        (a = c));
    } while (++l < eA && a !== e);
    Dv[o] = a;
    const d = o * 4;
    ((Jt[d] = s), (Jt[d + 1] = n), (Jt[d + 2] = r), (Jt[d + 3] = i));
  } while (a !== e);
}
function Gz(t, e) {
  const a = t.z * 4;
  (e.x < Jt[a] && (Jt[a] = e.x),
    e.y < Jt[a + 1] && (Jt[a + 1] = e.y),
    e.x > Jt[a + 2] && (Jt[a + 2] = e.x),
    e.y > Jt[a + 3] && (Jt[a + 3] = e.y));
}
function P_(t) {
  let e = Dv[t];
  for (; e.prev.next !== e; ) e = e.next;
  return ((Dv[t] = e), e);
}
function k_(t) {
  let e = Lv[t];
  for (; e.prev.next !== e; ) e = e.next;
  return ((Lv[t] = e), e);
}
function Oz(t, e) {
  let a = e;
  const o = t.x,
    s = t.y;
  let n = -1 / 0,
    r;
  if (Cu(t, a)) return a;
  for (let m = 0, h = 0; m < Ip; m++, h += 4) {
    if (s < Jt[h + 1] || s > Jt[h + 3] || Jt[h] > o || Jt[h + 2] <= n) continue;
    const p = P_(m);
    a = k_(m);
    do {
      if (a.prev.next === a) {
        if (Cu(t, a.next)) return a.next;
        if (s <= a.y && s >= a.next.y && a.next.y !== a.y) {
          const f = a.x + ((s - a.y) * (a.next.x - a.x)) / (a.next.y - a.y);
          if (f <= o && f > n && ((n = f), (r = a.x < a.next.x ? a : a.next), f === o)) return r;
        }
      }
      a = a.next;
    } while (a !== p);
  }
  if (!r) return null;
  const i = r.x,
    l = r.y,
    d = Math.min(s, l),
    c = Math.max(s, l);
  let u = 1 / 0;
  for (let m = 0, h = 0; m < Ip; m++, h += 4) {
    if (Jt[h + 2] < i || Jt[h] > o || Jt[h + 3] < d || Jt[h + 1] > c) continue;
    const p = P_(m);
    a = k_(m);
    do {
      if (
        a.prev.next === a &&
        o >= a.x &&
        a.x >= i &&
        o !== a.x &&
        Hp(s < l ? o : n, s, i, l, s < l ? n : o, s, a.x, a.y)
      ) {
        const f = Math.abs(s - a.y) / (o - a.x);
        (Au(a, t) || (a.y === s && a.next.y === s && a.next.x > o)) &&
          (f < u || (f === u && (a.x > r.x || (a.x === r.x && Vz(r, a))))) &&
          ((r = a), (u = f));
      }
      a = a.next;
    } while (a !== p);
  }
  return r;
}
function Vz(t, e) {
  return xo(t.prev, t, e.prev) < 0 && xo(e.next, t, t.next) < 0;
}
const $s = [];
let ud = [];
let zi = new Uint32Array(0);
let xc = new Uint32Array(0);
const Sc = new Uint32Array(256);
function Uz(t, e, a, o) {
  let s = t,
    n = 0;
  do ((s.z = Fv(s.x, s.y, e, a, o)), ($s[n++] = s), (s = s.next));
  while (s !== t);
  Wz(n);
  let r = null;
  for (let i = 0; i < n; i++) {
    const l = $s[i];
    ((l.prevZ = r), r && (r.nextZ = l), (r = l));
  }
  ((r.nextZ = null), $s.fill(null, 0, n), ud.fill(null, 0, n));
}
function Wz(t) {
  if (t <= 32) {
    for (let e = 1; e < t; e++) {
      const a = $s[e],
        o = a.z;
      let s = e - 1;
      for (; s >= 0 && $s[s].z > o; ) (($s[s + 1] = $s[s]), s--);
      $s[s + 1] = a;
    }
    return;
  }
  zi.length < t && ((zi = new Uint32Array(t)), (xc = new Uint32Array(t)), (ud = new Array(t)));
  for (let e = 0; e < t; e++) zi[e] = $s[e].z;
  (Pm(t, $s, zi, ud, xc, 0), Pm(t, ud, xc, $s, zi, 8), Pm(t, $s, zi, ud, xc, 16), Pm(t, ud, xc, $s, zi, 24));
}
function Pm(t, e, a, o, s, n) {
  Sc.fill(0);
  for (let i = 0; i < t; i++) Sc[(a[i] >>> n) & 255]++;
  let r = 0;
  for (let i = 0; i < 256; i++) {
    const l = Sc[i];
    ((Sc[i] = r), (r += l));
  }
  for (let i = 0; i < t; i++) {
    const l = a[i],
      d = Sc[(l >>> n) & 255]++;
    ((o[d] = e[i]), (s[d] = l));
  }
}
function Fv(t, e, a, o, s) {
  return (
    (t = ((t - a) * s) | 0),
    (e = ((e - o) * s) | 0),
    (t = (t | (t << 8)) & 16711935),
    (t = (t | (t << 4)) & 252645135),
    (t = (t | (t << 2)) & 858993459),
    (t = (t | (t << 1)) & 1431655765),
    (e = (e | (e << 8)) & 16711935),
    (e = (e | (e << 4)) & 252645135),
    (e = (e | (e << 2)) & 858993459),
    (e = (e | (e << 1)) & 1431655765),
    t | (e << 1)
  );
}
function Kz(t) {
  let e = t,
    a = t;
  do ((e.x < a.x || (e.x === a.x && e.y < a.y)) && (a = e), (e = e.next));
  while (e !== t);
  return a;
}
function Hp(t, e, a, o, s, n, r, i) {
  return (
    (s - r) * (e - i) >= (t - r) * (n - i) &&
    (t - r) * (o - i) >= (a - r) * (e - i) &&
    (a - r) * (n - i) >= (s - r) * (o - i)
  );
}
function $z(t, e) {
  const a = Cu(t, e) && xo(t.prev, t, t.next) > 0 && xo(e.prev, e, e.next) > 0;
  return (
    t.next.i !== e.i &&
    (a || (Au(t, e) && Au(e, t) && (xo(t.prev, t, e.prev) !== 0 || xo(t, e.prev, e) !== 0))) &&
    !Yz(t, e) &&
    (a || Xz(t, e))
  );
}
function xo(t, e, a) {
  return (e.y - t.y) * (a.x - e.x) - (e.x - t.x) * (a.y - e.y);
}
function Cu(t, e) {
  return t.x === e.x && t.y === e.y;
}
function tA(t, e, a, o, s = !0) {
  const n = xo(t, e, a),
    r = xo(t, e, o),
    i = xo(a, o, t),
    l = xo(a, o, e);
  return ((n > 0 && r < 0) || (n < 0 && r > 0)) && ((i > 0 && l < 0) || (i < 0 && l > 0))
    ? !0
    : s
      ? !!(
          (n === 0 && km(t, a, e)) ||
          (r === 0 && km(t, o, e)) ||
          (i === 0 && km(a, t, o)) ||
          (l === 0 && km(a, e, o))
        )
      : !1;
}
function km(t, e, a) {
  return (
    e.x <= Math.max(t.x, a.x) &&
    e.x >= Math.min(t.x, a.x) &&
    e.y <= Math.max(t.y, a.y) &&
    e.y >= Math.min(t.y, a.y)
  );
}
function Yz(t, e) {
  const a = Math.min(t.x, e.x),
    o = Math.max(t.x, e.x),
    s = Math.min(t.y, e.y),
    n = Math.max(t.y, e.y);
  let r = t;
  do {
    const i = r.next;
    if ((r.x > o && i.x > o) || (r.x < a && i.x < a) || (r.y > n && i.y > n) || (r.y < s && i.y < s)) {
      r = i;
      continue;
    }
    if (r.i !== t.i && i.i !== t.i && r.i !== e.i && i.i !== e.i && tA(r, i, t, e)) return !0;
    r = i;
  } while (r !== t);
  return !1;
}
function Au(t, e) {
  return xo(t.prev, t, t.next) < 0
    ? xo(t, e, t.next) >= 0 && xo(t, t.prev, e) >= 0
    : xo(t, e, t.prev) < 0 || xo(t, t.next, e) < 0;
}
function Xz(t, e) {
  let a = t,
    o = !1;
  const s = (t.x + e.x) / 2,
    n = (t.y + e.y) / 2;
  do {
    const r = a.next;
    (a.y > n != r.y > n && s < ((r.x - a.x) * (n - a.y)) / (r.y - a.y) + a.x && (o = !o), (a = r));
  } while (a !== t);
  return o;
}
function oA(t, e) {
  const a = Bv(t.i, t.x, t.y),
    o = Bv(e.i, e.x, e.y),
    s = t.next,
    n = e.prev;
  return (
    (t.next = e),
    (e.prev = t),
    (a.next = s),
    (s.prev = a),
    (o.next = a),
    (a.prev = o),
    (n.next = o),
    (o.prev = n),
    o
  );
}
function T_(t, e, a, o) {
  const s = Bv(t, e, a);
  return (
    o ? ((s.next = o.next), (s.prev = o), (o.next.prev = s), (o.next = s)) : ((s.prev = s), (s.next = s)),
    s
  );
}
function Eu(t) {
  ((t.next.prev = t.prev),
    (t.prev.next = t.next),
    t.prevZ && (t.prevZ.nextZ = t.nextZ),
    t.nextZ && (t.nextZ.prevZ = t.prevZ),
    qv && Gz(t.prev, t.next));
}
function Bv(t, e, a) {
  return { i: t, x: e, y: a, prev: null, next: null, z: 0, prevZ: null, nextZ: null };
}
function Jz(t, e, a, o) {
  let s = 0;
  for (let n = e, r = a - o; n < a; n += o) ((s += (t[r] - t[n]) * (t[n + 1] + t[r + 1])), (r = n));
  return s;
}
const Qz = E_.default || E_;

export { Qz };
