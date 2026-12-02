import { accountStorage, namespacedKey } from "../dados/fases-e-save.js";

const ix = [
  "nigger*",
  "nigga*",
  "niggas",
  "negrata*",
  "sudaca*",
  "chink*",
  "spic",
  "spics",
  "kike",
  "kikes",
  "wetback*",
  "gook*",
  "paki",
  "pakis",
  "raghead*",
  "beaner*",
  "coon",
  "coons",
  "faggot*",
  "fag",
  "fags",
  "maricon*",
  "maricones",
  "bollera*",
  "tranny*",
  "trannies",
  "travelo*",
  "kys",
  "kill yourself",
  "go die",
  "suicidate",
  "suicidaos",
  "matate",
  "ojala te mueras",
  "ojala mueras",
  "heil hitler",
  "sieg heil",
  "hitler did nothing wrong",
  "gas the jews",
  "gora eta",
  "gora eta militarra",
  "viva eta",
  "rape",
  "rapist*",
  "violador*",
  "te voy a violar",
];
const yI = [
  "puta*",
  "puto*",
  "putas",
  "hijoputa*",
  "hijodeputa*",
  "hdp",
  "mierda*",
  "joder",
  "jodete",
  "jodeos",
  "jodido*",
  "jodida*",
  "coño",
  "cabron*",
  "cabrona*",
  "gilipolla*",
  "gilipoya*",
  "imbecil*",
  "idiota*",
  "estupido*",
  "estupida*",
  "pendejo*",
  "pendeja*",
  "verga*",
  "polla*",
  "pollas",
  "cojones",
  "cojon",
  "follar*",
  "follando",
  "follame",
  "zorra*",
  "perra",
  "perras",
  "marica",
  "maricas",
  "mamon*",
  "mamona*",
  "capullo*",
  "culo",
  "culos",
  "chinga*",
  "chingada*",
  "subnormal*",
  "retrasado*",
  "retrasada*",
  "mongolo*",
  "mongola*",
  "malparido*",
  "malparida*",
  "hijueputa*",
  "ptm",
  "ctm",
  "csm",
  "conchetumadre*",
  "conchatumadre*",
  "carajo",
  "mamaguevo*",
  "pinche",
  "pinches",
  "cagon*",
  "me cago en",
  "me cago en tus muertos",
  "me cago en tu madre",
  "me cago en tu puta madre",
  "hijo de puta",
  "hija de puta",
  "hijos de puta",
  "tu puta madre",
  "muerete",
  "la concha de tu madre",
  "cerdo asqueroso",
  "payaso de mierda",
  "fuck*",
  "fck",
  "fcking",
  "fuk",
  "fuking",
  "motherfuck*",
  "shit*",
  "bullshit*",
  "bitch*",
  "bastard*",
  "asshole*",
  "dumbass*",
  "jackass*",
  "dick",
  "dicks",
  "dickhead*",
  "cock",
  "cocks",
  "cocksucker*",
  "cunt*",
  "pussy",
  "pussies",
  "whore*",
  "slut*",
  "wtf",
  "stfu",
  "retard*",
  "idiot*",
  "moron*",
  "prick",
  "pricks",
  "twat*",
  "wanker*",
  "bollocks",
  "piss off",
  "pissed",
  "douche*",
  "son of a bitch",
  "screw you",
];
const bI = { 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t", 8: "b", "@": "a", $: "s", "!": "i", "|": "i" };
function Q5(a) {
  return [...a.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")]
    .map((e) => bI[e] ?? e)
    .join("")
    .replace(/[^a-z]/g, "");
}
function rx(a) {
  return a.map((e) => {
    const t = e.endsWith("*"),
      n = [...Q5(e.replace(/\*$/, ""))].map((o) => `${o}+`).join("");
    return { re: new RegExp(`^${n}${t ? "" : "$"}`), words: e.replace(/\*$/, "").trim().split(/\s+/).length };
  });
}
const vI = { light: rx(ix), strict: rx([...ix, ...yI]) };
function wI(a) {
  const e = [];
  for (const t of a.matchAll(/[\p{L}\p{N}@$!|]+/gu))
    e.push({ start: t.index, end: t.index + t[0].length, n: Q5(t[0]) });
  return e.filter((t) => t.n);
}
function Z5(a, e) {
  const t = vI[e],
    s = wI(a),
    n = [],
    o = t.filter((r) => r.words === 1),
    i = t.filter((r) => r.words > 1);
  for (let r = 0; r < s.length; r++) {
    if (o.some((c) => c.re.test(s[r].n))) {
      n.push([s[r].start, s[r].end]);
    }
    let l = s[r].n;
    for (let c = r + 1; c < Math.min(s.length, r + 6); c++) {
      l += s[c].n;
      if (i.some((u) => u.re.test(l))) {
        n.push([s[r].start, s[c].end]);
      }
    }
    if (s[r].n.length === 1) {
      let c = r,
        u = "";
      for (; c < s.length && s[c].n.length === 1; ) u += s[c++].n;
      if (c - r >= 3 && t.some((h) => h.re.test(u))) {
        n.push([s[r].start, s[c - 1].end]);
      }
    }
  }
  return n;
}
function eC(a, e) {
  const t = Z5(a, e);
  if (!t.length) return a;
  let s = a;
  for (const [n, o] of t) s = s.slice(0, n) + s.slice(n, o).replace(/[^\s]/g, "*") + s.slice(o);
  return s;
}
function tC(a, e) {
  return Z5(a, e).length > 0;
}
const Sw = "ro-survivors.run.v1.";
function kI(a, e) {
  try {
    accountStorage.setItem(namespacedKey(Sw + a), JSON.stringify(e));
  } catch {}
}
function Ah(a) {
  try {
    const item = accountStorage.getItem(namespacedKey(Sw + a)),
      data = item ? JSON.parse(item) : null;
    return (data == null ? undefined : data.v) === 1 ? data : null;
  } catch {
    return null;
  }
}
function td(a) {
  try {
    accountStorage.removeItem(namespacedKey(Sw + a));
  } catch {}
}
function xI(a) {
  return {
    time: a.time,
    level: a.level,
    kills: a.kills,
    bossKills: a.bossKills,
    mvps: a.mvpsKilled ?? [],
    stage: a.stage ?? "prontera",
    win: false,
    loot: a.runLoot,
    cards: a.runCards,
    eggs: a.runEggs ?? [],
    baseExp: a.charExp.base,
    jobExp: a.charExp.job,
    killsBy: Object.fromEntries(a.killsBy ?? []),
  };
}
const Mw = "ro-survivors.achievements.v1";
function aC() {
  try {
    const item = accountStorage.getItem(namespacedKey(Mw));
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
}
function ad(a) {
  try {
    accountStorage.setItem(namespacedKey(Mw), JSON.stringify(a));
  } catch {}
}
const wu = (a, e) => [...new Set([...a, ...e])];

export { Ah, Mw, aC, ad, eC, kI, tC, td, wu, xI };
