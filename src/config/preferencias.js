const eD = ["cn", "ind", "jp"];
new Set(
  "yang yg tidak tdk gak nggak ngga enggak gk bisa sudah udah belum blm siapa gimana bagaimana kenapa knp banget bgt kamu aku saya dong sih aja juga lagi ini itu ada apa kalau kalo tapi atau karena dengan untuk makasih terima kasih mantap gan kak jual beli berapa mau".split(
    " ",
  ),
);
const MY = 40;
const CY = 30;
const AY = [2, 4, 8, 15, 25, 40];
const EY = { normal: 12, mini: 18, mvp: 30 };
const PY = 98;
const kY = 256;
const TY = 4e3;
const zY = 4001;
const RY = 4003;
const qY = 4004;
const LY = 4005;
const DY = 4006;
const FY = 3;
const BY = 3;
const jY = 5;
const IY = 5;
function aD(t) {
  return t.startsWith("es")
    ? "es"
    : t.startsWith("zh")
      ? "zh-TW"
      : t.startsWith("pt")
        ? "pt-BR"
        : t.startsWith("ja")
          ? "ja"
          : "en";
}
const kA = "ro-survivors:settings";
var u2;
const Vv = {
  master: 1,
  music: 1,
  sfx: 1,
  ambient: 1,
  ui: 1,
  muted: false,
  muteHidden: true,
  lang: aD(((u2 = navigator.language) == null ? undefined : u2.toLowerCase()) ?? ""),
  uiScale: 0,
  damageNumbers: true,
  straightNumbers: false,
  screenShake: true,
  autoPause: true,
  fxOpacity: 1,
  fxQuality: "high",
  resolution: "high",
  fpsCap: false,
  fpsLimit: 60,
  weatherFx: true,
  profanityFilter: true,
  chatLocal: true,
  chatGeneral: true,
  chatTrade: true,
  chatCn: false,
  chatInd: false,
  chatJp: false,
  gamepad: true,
};
function tD() {
  try {
    const item = localStorage.getItem(kA);
    if (item) return { ...Vv, ...JSON.parse(item) };
  } catch {}
  return { ...Vv };
}
const settings = tD();
const Gp = new Set();
let Xs = null;
const oD = { cn: "chatCn", ind: "chatInd", jp: "chatJp" };
function HY() {
  return eD.filter((t) => settings[oD[t]]);
}
function NY(t) {
  return Xs && (t === "fxQuality" || t === "resolution") ? Xs[t] : settings[t];
}
function GY(t) {
  if (t !== !!Xs) {
    if (t) {
      if (
        ((Xs = { fxQuality: settings.fxQuality, resolution: settings.resolution }),
        Xs.fxQuality === "low" && Xs.resolution === "low")
      )
        return;
      Object.assign(settings, { fxQuality: "low", resolution: "low" });
    } else {
      const e = Xs;
      if (((Xs = null), settings.fxQuality === e.fxQuality && settings.resolution === e.resolution)) return;
      Object.assign(settings, e);
    }
    for (const e of Gp) e(settings);
  }
}
function TA(t) {
  Object.assign(settings, t);
  if (Xs) {
    if (t.fxQuality) {
      Xs.fxQuality = t.fxQuality;
    }
    if (t.resolution) {
      Xs.resolution = t.resolution;
    }
  }
  try {
    localStorage.setItem(kA, JSON.stringify(Xs ? { ...settings, ...Xs } : settings));
  } catch {}
  for (const e of Gp) e(settings);
}
function By(t) {
  Gp.add(t);
  t(settings);
  return () => Gp.delete(t);
}
function OY(t) {
  const e = {};
  for (const a of t) e[a] = Vv[a];
  TA(e);
}
const Ku = { 94147: 4147 };
const _f = { 94148: 94147 };
let zA = {};
function VY(t) {
  zA = t ?? {};
}
function sD(t, e = Date.now()) {
  const a = zA[t];
  return a ? Math.max(1, Math.ceil((a - e) / 864e5)) : null;
}
const RA = (t) => Ku[_f[t] ?? t];
const qA = {
  95061: { base: 4060, n: "I" },
  95062: { base: 4060, n: "II" },
  95063: { base: 4060, n: "III" },
  95064: { base: 4060, n: "IV" },
  95065: { base: 4060, n: "V" },
  95092: { base: 4091, n: "II" },
  95093: { base: 4091, n: "III" },
};

export {
  AY,
  BY,
  By,
  CY,
  DY,
  EY,
  FY,
  GY,
  HY,
  IY,
  Ku,
  LY,
  MY,
  NY,
  OY,
  PY,
  RA,
  RY,
  TA,
  TY,
  VY,
  _f as _f_2,
  jY,
  kY,
  oD,
  qA,
  qY,
  sD,
  settings,
  zY,
};
