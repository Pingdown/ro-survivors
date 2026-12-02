import { pctLabel, pi } from "../dados/pocoes.js";
import { Rd, areaMod, dmgMod, tr } from "../regras/melhorias.js";
import { aT } from "./parametros.js";

const tT = (t) => 0.35 + 0.02 * (t - 1);
const oT = 1.5;
const sT = 2;
const nT = (t) => 0.15 + 0.01 * (t - 1);
const P7 = 2;
const rM = (t) => 0.25 + 0.02 * (t - 1);
const _d = { per: 0.01, max: 20, secs: 4 };
const k7 = 1;
const iM = (t) => 0.2 + 0.1 * (t - 1);
const lM = (t) => 0.15 + 0.01 * (t - 1);
Object.assign(aT, {
  firebolt: [
    dmgMod(0.15),
    {
      text: () =>
        `Brasas: cada lanzamiento de Fire Bolt sube un ${pctLabel(_d.per)} el daño de tus quemaduras durante ${_d.secs} s, acumulable hasta un ${pctLabel(_d.per * _d.max)}`,
      mod: () => {},
    },
  ],
  coldbolt: [
    dmgMod(0.15),
    {
      text: (t) =>
        `Frío intenso: cada golpe tiene un ${pctLabel(iM(t))} de probabilidad de pegar como Deep Freeze al ${pctLabel(k7)} (el doble de daño), aunque el enemigo no esté congelado`,
      mod: (t, e) => (t.hit.deepFreezeChance = Math.max(t.hit.deepFreezeChance ?? 0, iM(e))),
    },
  ],
  lightning: [
    dmgMod(0.15),
    {
      text: (t) =>
        `Chain Lightning: cada rayo salta a ${P7} enemigos cercanos con un ${pctLabel(rM(t))} de su daño`,
      mod: (t, e) => (t.hit.chain = rM(e)),
    },
  ],
  soul_strike: [
    dmgMod(0.15),
    {
      text: () =>
        "Soul Drain: cada monstruo que matas con Soul Strike te da una carga; al volver a lanzarlo, +1 objetivo por carga (las gasta todas)",
      mod: (t) => (t.hit.soulCharge = 1),
    },
  ],
  napalm: [
    areaMod(0.1, 0.02),
    {
      text: (t) =>
        `Napalm Vulcan: el golpe se repite 2 veces más y maldice: los golpeados reciben un ${pctLabel(lM(t))} más de daño durante 4 s`,
      mod: (t, e) => {
        t.bolts += 2;
        t.hit.mark = Math.max(t.hit.mark ?? 0, lM(e));
        t.hit.markTime = 4;
        t.hit.vulcan = 1;
      },
    },
  ],
  fire_wall: [
    tr(0.2, 0.05),
    {
      text: () =>
        "Muro giratorio: el muro de fuego gira despacio sobre su centro mientras dura (45° por segundo)",
      mod: () => {},
    },
  ],
  frost_diver: [
    { text: () => "+5 s de congelación", mod: (t) => (t.hit.freeze = (t.hit.freeze ?? 0) + 5) },
    {
      text: () =>
        "Saeta gélida: al congelar a su objetivo principal, le lanza un Cold Bolt gratis (el tuyo, con sus mejoras; si no lo llevas, uno de nivel 1)",
      mod: () => {},
    },
  ],
  sight: [
    Rd("llama"),
    {
      text: (t) =>
        `Sightrasher: cada ${sT} s, cada llama suelta un pulso de fuego de ${pi(oT, 1)} m que hace un ${pctLabel(tT(t))} de su daño a los de alrededor; con Combustión, también los quema`,
      mod: () => {},
    },
  ],
  thunderstorm: [
    areaMod(0.1, 0.02),
    {
      text: (t) =>
        `Lord of Vermilion: la tormenta acaba con una gran descarga sobre toda el área que hace a todos un ${pctLabel(nT(t))} del daño de un pulso por cada pulso que ha tenido`,
      mod: () => {},
    },
  ],
});

export { P7, _d as _d_2, k7, nT as nT_2, oT as oT_2, sT as sT_2, tT };
