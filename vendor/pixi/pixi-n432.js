import { qt_2 as qt } from "./pixi-n110.js";

function I_(t, e, a) {
  if (t)
    for (const o in t) {
      const s = o.toLocaleLowerCase(),
        n = e[s];
      if (n) {
        let r = t[o];
        (o === "header" && (r = r.replace(/@in\s+[^;]+;\s*/g, "").replace(/@out\s+[^;]+;\s*/g, "")),
          a && n.push(`//----${a}----//`),
          n.push(r));
      } else qt(`${o} placement hook does not exist in shader`);
    }
}
const JR = /\{\{(.*?)\}\}/g;
function H_(t) {
  var o;
  const e = {};
  return (
    (((o = t.match(JR)) == null ? void 0 : o.map((s) => s.replace(/[{()}]/g, ""))) ?? []).forEach((s) => {
      e[s] = [];
    }),
    e
  );
}
function N_(t, e) {
  let a;
  const o = /@in\s+([^;]+);/g;
  for (; (a = o.exec(t)) !== null; ) e.push(a[1]);
}
function G_(t, e, a = !1) {
  const o = [];
  (N_(e, o),
    t.forEach((i) => {
      i.header && N_(i.header, o);
    }));
  const s = o;
  a && s.sort();
  const n = s.map((i, l) => `       @location(${l}) ${i},`).join(`
`);
  let r = e.replace(/@in\s+[^;]+;\s*/g, "");
  return (
    (r = r.replace(
      "{{in}}",
      `
${n}
`,
    )),
    r
  );
}
function O_(t, e) {
  let a;
  const o = /@out\s+([^;]+);/g;
  for (; (a = o.exec(t)) !== null; ) e.push(a[1]);
}
function QR(t) {
  const a = /\b(\w+)\s*:/g.exec(t);
  return a ? a[1] : "";
}
function ZR(t) {
  const e = /@.*?\s+/g;
  return t.replace(e, "");
}
function eq(t, e) {
  const a = [];
  (O_(e, a),
    t.forEach((l) => {
      l.header && O_(l.header, a);
    }));
  let o = 0;
  const s = a.sort().map((l) => (l.indexOf("builtin") > -1 ? l : `@location(${o++}) ${l}`)).join(`,
`),
    n = a.sort().map((l) => `       var ${ZR(l)};`).join(`
`),
    r = `return VSOutput(
            ${a.sort().map((l) => ` ${QR(l)}`).join(`,
`)});`;
  let i = e.replace(/@out\s+[^;]+;\s*/g, "");
  return (
    (i = i.replace(
      "{{struct}}",
      `
${s}
`,
    )),
    (i = i.replace(
      "{{start}}",
      `
${n}
`,
    )),
    (i = i.replace(
      "{{return}}",
      `
${r}
`,
    )),
    i
  );
}
function V_(t, e) {
  let a = t;
  for (const o in e) {
    const s = e[o];
    s.join(`
`).length
      ? (a = a.replace(
          `{{${o}}}`,
          `//-----${o} START-----//
${s.join(`
`)}
//----${o} FINISH----//`,
        ))
      : (a = a.replace(`{{${o}}}`, ""));
  }
  return a;
}
const ci = Object.create(null);
const Mg = new Map();
let aq = 0;
function tq({ template: t, bits: e }) {
  const a = uA(t, e);
  if (ci[a]) return ci[a];
  const { vertex: o, fragment: s } = sq(t, e);
  return ((ci[a] = mA(o, s, e)), ci[a]);
}
function oq({ template: t, bits: e }) {
  const a = uA(t, e);
  return (ci[a] || (ci[a] = mA(t.vertex, t.fragment, e)), ci[a]);
}
function sq(t, e) {
  const a = e.map((r) => r.vertex).filter((r) => !!r),
    o = e.map((r) => r.fragment).filter((r) => !!r);
  let s = G_(a, t.vertex, !0);
  s = eq(a, s);
  const n = G_(o, t.fragment, !0);
  return { vertex: s, fragment: n };
}
function uA(t, e) {
  return (
    e
      .map((a) => (Mg.has(a) || Mg.set(a, aq++), Mg.get(a)))
      .sort((a, o) => a - o)
      .join("-") +
    t.vertex +
    t.fragment
  );
}
function mA(t, e, a) {
  const o = H_(t),
    s = H_(e);
  return (
    a.forEach((n) => {
      (I_(n.vertex, o, n.name), I_(n.fragment, s, n.name));
    }),
    { vertex: V_(t, o), fragment: V_(e, s) }
  );
}

export { oq, tq };
