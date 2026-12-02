import { statText } from "../efeitos/escudos-e-faiscas.js";
import { pctLabel, pi } from "../dados/pocoes.js";
import {
  Ak,
  Ck,
  Dk,
  Ek,
  Jw,
  Lk,
  Mk,
  Pk,
  Rd,
  Rk,
  Sk,
  Tk,
  Z8,
  _7,
  _k,
  a7,
  aM_2 as aM,
  areaMod,
  bk,
  d7,
  dmgMod,
  e7,
  fk,
  gk,
  h7,
  hk,
  i7,
  iy,
  kk,
  ly,
  m7,
  n7,
  nf,
  ny,
  o7,
  p7,
  pk,
  pn,
  qk,
  r7,
  rf,
  ru,
  ry,
  s7,
  sy,
  t7,
  tr,
  vk,
  w7,
  wk,
  x7,
  xk,
  yk,
  z1,
  zk,
} from "../regras/melhorias.js";

const Fk = 2;
const Bk = 0.7;
const M7 = 200;
const tM = (t) => 6 + 2 * (t - 1);
const lf = { area: 1.35, first: 1.3 };
const oM = 160;
const jk = 2;
const F0 = 120;
const Ik = 2;
const Hk = 0.3;
const Nk = (t) => 0.5 + 0.05 * (t - 1);
const dy = 2;
const cy = 0.5;
const Gk = (t) => 0.25 + 0.03 * (t - 1);
const Ok = 2;
const Vk = 0.002;
const Uk = 0.01;
const df = (t) => 0.15 + 0.02 * (t - 1);
const Wk = 0.1;
const C7 = 70;
const Kk = (t) => 1.5 + 0.15 * (t - 1);
const $k = 3;
const Yk = 0.3;
const Xk = 5;
const A7 = 0.5;
const Jk = 3;
const Qk = (t) => 0.8 + 0.08 * (t - 1);
const sM = (t) => 1.5 + 0.25 * (t - 1);
const Zk = 2;
const eT = (t) => 0.6 + 0.05 * (t - 1);
const aT = {
  heal: [
    dmgMod(0.15),
    {
      text: (t) =>
        `Coluceo: el pulso de Heal se repite ${Ik} veces más, una por segundo, con un ${pctLabel(Hk)} de su curación y un ${pctLabel(Nk(t))} de su daño`,
      mod: () => {},
    },
  ],
  holy_light: [
    dmgMod(0.15),
    areaMod(0.1, 0.02),
    {
      text: (t) =>
        `Judex: la columna se queda ${dy} s en el suelo y cada ${String(cy).replace(".", ",")} s golpea a todos los de su área con un ${pctLabel(Gk(t))} del golpe (también las columnas de Juicio divino)`,
      mod: () => {},
    },
  ],
  ruwach: [
    dmgMod(0.15),
    Rd("orbe"),
    {
      text: () =>
        `Adoramus: los orbes ciegan ${Ok} s a los que tocan y te curan un ${pi(Vk * 100, 1)}% de tu vida máxima por cada uno (como mucho un ${Math.round(Uk * 100)}% por segundo)`,
      mod: () => {},
    },
  ],
  decrease_agi: [
    pn(0.1),
    areaMod(0.15, 0.03),
    {
      text: (t) =>
        `Silentium: mientras están ralentizados, los enemigos hacen un ${pctLabel(df(t))} menos de daño y reciben un ${pctLabel(df(t))} más`,
      mod: () => {},
    },
  ],
  signum_crucis: [
    dmgMod(0.15),
    tr(0.2, 0.05),
    {
      text: (t) =>
        `Oratio: la marca da un ${pctLabel(Wk)} más, y el enemigo que muere marcado estalla en luz: hace ${String(Math.round(Kk(t) * 100) / 100).replace(".", ",")} veces el daño de un pulso a los de alrededor y los marca (a ${$k} como mucho por estallido, y cada estallido de la cadena hace un ${pctLabel(Yk)} del anterior)`,
      mod: () => {},
    },
  ],
  aqua_benedicta: [
    dmgMod(0.15),
    areaMod(0.1, 0.02),
    {
      text: (t) =>
        `Epiclesis: al secarse el charco brota un árbol de luz ${Xk} s (más con la duración del charco) que te cura un poco si estás cerca y cada segundo lanza rayos a ${Jk} enemigos (más con los objetivos extra) con un ${pctLabel(Qk(t))} del daño de un pulso`,
      mod: () => {},
    },
  ],
  blessing: [
    pn(0.12),
    tr(0.25, 0.25),
    { text: () => "Clementia: mientras dura Blessing, regeneras vida poco a poco", mod: () => {} },
  ],
  holy_smite: [
    dmgMod(0.2),
    {
      text: (t) =>
        `Duple Light: ${Zk} golpes bendecidos más, y en cada uno cae además una luz sagrada sobre el objetivo con un ${pctLabel(eT(t))} del golpe`,
      mod: () => {},
    },
  ],
  envenom: [
    dmgMod(0.2),
    {
      text: (t) =>
        `Toxina virulenta: cada puñalada de Envenom sobre un enemigo que ya tiene su veneno lo hace un ${pctLabel(h7(t))} más fuerte, hasta ${p7} veces`,
      mod: () => {},
    },
  ],
  poison_bomb: [
    dmgMod(0.15),
    areaMod(0.1, 0.02),
    {
      text: () =>
        `Nube tóxica: donde revienta el frasco queda una nube ${ny} s que envenena y ralentiza a los que la cruzan`,
      mod: () => {},
    },
  ],
  caltrops: [
    tr(0.2, 0.05),
    areaMod(0.48, 0.02),
    {
      text: (t) =>
        `Herida sin cerrar: cada golpe de los abrojos abre una herida que sangra un ${pctLabel(0.2 + 0.02 * t)} del golpe cada 3 s hasta que el monstruo muere (hasta ${tM(t)} heridas)`,
      mod: (t, e) => {
        t.hit.bleed = (t.hit.bleed ?? 0) + 0.2 + 0.02 * e;
        t.hit.woundMax = tM(e);
      },
    },
  ],
  sand_attack: [
    dmgMod(0.15),
    areaMod(0.1, 0.02),
    {
      text: () =>
        `Tormenta de arena: la arena se queda flotando ${ry} s delante de ti; ciega a los que la cruzan y los ralentiza un 50% durante ${yk} s`,
      mod: () => {},
    },
  ],
  double_strafe: [
    dmgMod(0.15),
    {
      text: (t) =>
        `Sharp Shooting: la última flecha de cada salva sale recta, con un ${pctLabel(_k())} del daño de una flecha y un ${pctLabel(xk)} más de crítico, y atraviesa a todos los que hay en línea hasta ${Sk} m detrás del objetivo (a los jefes, sin el crítico)`,
      mod: () => {},
    },
  ],
  arrow_repel: [
    dmgMod(0.15),
    areaMod(0.1, 0.02),
    {
      text: (t) =>
        `Vórtice: el disparo ya no empuja: arrastra consigo a los monstruos que pilla cerca (salvo jefes) durante ${Dk} m y al final estalla en un remolino que hace un ${pctLabel(aM(t))} de su daño a todos los de alrededor (a ${w7} como mucho)`,
      mod: (t, e) => (t.hit.vortex = aM(e)),
    },
  ],
  retreat: [
    dmgMod(0.15),
    {
      text: (t) =>
        `Wind Walk: al aterrizar, tus ${Ek} siguientes skills salen dos veces (doble casteo seguro) y vas un ${pctLabel(kk(t))} más rápido durante ${Pk} s`,
      mod: () => {},
    },
  ],
  concentration: [
    {
      text: () => `+${pctLabel(Ck)} de probabilidad de crítico mientras dura Improve Concentration`,
      mod: () => {},
    },
    {
      text: (t) =>
        `True Sight: mientras dura Improve Concentration, tus disparos tienen un ${pctLabel(Mk)} más de probabilidad de perforar y tus críticos hacen un ${pctLabel(Ak(t))} más de daño`,
      mod: () => {},
    },
  ],
  arcane_shot: [
    dmgMod(0.15),
    {
      text: (t) =>
        `Marca arcana: los monstruos que arrastra el pulso quedan marcados ${zk} s y reciben un ${pctLabel(Tk(t))} más de daño de todo`,
      mod: () => {},
    },
  ],
  fire_arrow: [
    dmgMod(0.15),
    areaMod(0.1, 0.02),
    {
      text: (t) =>
        `Contagio: el monstruo que muere por la Flecha ígnea (golpe o quemadura) estalla en llamas a ${x7} m con un ${pctLabel(_7(t))} de su vida máxima y prende a todos los que alcanza; los que mueren por el estallido no vuelven a estallar`,
      mod: () => {},
    },
  ],
  arrow_rain: [
    dmgMod(0.15),
    areaMod(0.1, 0.02),
    {
      text: (t) =>
        `Campo de flechas: al acabar la lluvia, las flechas se quedan clavadas ${iy} s; lo que cruce el área se ralentiza y recibe un ${pctLabel(wk(t))} del daño de un pulso cada ${String(ly).replace(".", ",")} s`,
      mod: () => {},
    },
  ],
  arrow_shower: [
    dmgMod(0.15),
    areaMod(0.1, 0.02),
    {
      text: (t) =>
        `Galerna: cada andanada suelta un eco de viento que llega un ${pctLabel(Rk - 1)} más lejos, hace un ${pctLabel(qk(t))} del daño de esa andanada y ralentiza ${String(Lk).replace(".", ",")} s`,
      mod: () => {},
    },
  ],
  throw_stone: [
    dmgMod(0.15),
    {
      text: () =>
        `Rebote: la piedra rebota a ${Fk} enemigos cercanos más con un ${pctLabel(Bk)} de su daño y también los aturde`,
      mod: () => {},
    },
  ],
  fan_of_knives: [
    dmgMod(0.15),
    Rd("pulso"),
    {
      text: () =>
        `Abanico mayor: los abanicos son un ${pctLabel(lf.area - 1)} más grandes de base y el primero pega ${pi(lf.first, 1)} veces más; los demás, que pegan menos que el anterior, suben con él`,
      mod: () => {},
    },
  ],
  hiding: [
    pn(0.12),
    { ...tr(0.25, 0.25), text: (t) => `${statText("duration", 0.25 + 0.25 * t)} del daño al salir` },
    {
      text: () =>
        `Bomba de humo: al ocultarte sueltas una nube de humo que ciega ${jk} s a los enemigos de alrededor y los aparta`,
      mod: () => {},
    },
  ],
  shadowstep: [
    pn(0.1),
    tr(0.2, 0.05),
    {
      text: () =>
        "Danza de sombras: al aparecer estalla una onda de sombra que aturde a todos los de alrededor",
      mod: () => {},
    },
  ],
  mammonite: [dmgMod(0.2), Jw],
  cart_revolution: [
    dmgMod(0.15),
    {
      text: () =>
        `Carro de rebote: al caer, el carro rebota a ${z1} enemigos más, buscando los más lejanos que aún no ha golpeado, y el primer bote hace un ${pctLabel(sy[0])} de su daño y el segundo un ${pctLabel(sy[1])} (un ${pctLabel(1 - pk)} menos a los que ya ha golpeado)`,
      mod: () => {},
    },
  ],
  zeny_rain: [
    {
      text: (t) =>
        `Pago por adelantado: la marca da un ${pctLabel(m7(t))} más a Mammonite (con Saldo, también a Cart Revolution) y los marcados que mueren sueltan zeny y le quitan 1 s de enfriamiento`,
      mod: () => {},
    },
  ],
  cart_rush: [
    dmgMod(0.15),
    { text: () => statText("reach", 0.2), mod: (t) => (t.reach += 0.2) },
    {
      text: () =>
        `Estampida: al frenar, el carro choca y suelta una onda con un ${pctLabel(fk)} de su daño; deja un rastro de polvo ${gk} s que ralentiza un ${pctLabel(d7)} a quien lo pise`,
      mod: () => {},
    },
  ],
  vending: [
    dmgMod(0.15),
    tr(0.15, 0.05),
    {
      text: () =>
        `Clientela: los monstruos van un ${pctLabel(rf.speed - 1)} más rápido hacia la máquina y los atrae desde un ${pctLabel(rf.lure - 1)} más lejos (el reventón no llega más lejos)`,
      mod: () => {},
    },
  ],
  crazy_uproar: [
    pn(0.12),
    {
      text: (t) =>
        `Grito de mercado: una carga más y las skills que gastan carga hacen un ${pctLabel(vk(t))} más de daño`,
      mod: () => {},
    },
  ],
  enlarge_weight: [
    pn(0.12),
    { text: () => statText("duration", 0.25), mod: (t) => (t.duration += 0.25) },
    {
      text: (t) =>
        `Carro acorazado: al saltar te cura un ${pctLabel(bk(t))} de tu vida máxima y, mientras dura, los que te golpean salen despedidos`,
      mod: () => {},
    },
  ],
  provoke: [
    pn(0.1),
    areaMod(0.12, 0.03),
    {
      text: () =>
        `Cadenas del campeón: Provoke arrastra hacia ti a los provocados (salvo jefes); los que mueren provocados te curan un ${pctLabel(n7)} de tu vida máxima`,
      mod: () => {},
    },
  ],
  endure: [
    pn(0.12),
    {
      text: (t) =>
        `Bastión: mientras dura Endure, una cúpula absorbe daño por un ${pctLabel(r7(t))} de tu vida máxima; al romperse o acabarse estalla, devuelve el doble de lo absorbido a los enemigos cercanos y lanza gratis un Demoralizing Shout y un Provoke`,
      mod: () => {},
    },
  ],
  hp_recovery: [
    pn(0.12),
    tr(0.25, 0.25),
    {
      text: () =>
        `Raíz de Yggdrasil: planta un círculo de vida donde la lanzas; dentro te curas el doble y recibes un ${pctLabel(i7)} menos de daño`,
      mod: () => {},
    },
  ],
  bash: [
    dmgMod(0.2),
    Jw,
    {
      text: () =>
        `Guardia del golpe: cada enemigo que golpea Bash te da ${pi(nf.secs, 1)} s de un ${pctLabel(nf.reduction)} menos de daño recibido (los de un mismo Bash se suman)`,
      mod: () => {},
    },
  ],
  magnum: [
    dmgMod(0.15),
    areaMod(0.12, 0.03),
    {
      text: () =>
        `Arma encendida: durante ${ru.buff} s tras cada Magnum Break, los golpes de tus ataques básicos y de tus otras skills queman un ${pctLabel(ru.burn)} de su daño en ${ru.time} s (con Magnum infernal, en ${ru.infernoTime} s)`,
      mod: () => {},
    },
  ],
  shield_bash: [
    dmgMod(0.1),
    { text: () => statText("projSpeed", 1), mod: (t) => (t.speed += 1) },
    {
      text: () =>
        "Muralla de escudos: lanza todos sus escudos (escudos por cada objetivo) a la vez en círculo a tu alrededor, repartidos por igual, sin apuntar a nadie",
      mod: () => {},
    },
  ],
  demoralizing_shout: [
    areaMod(0.12, 0.03),
    pn(0.1),
    {
      text: (t) =>
        `Robo de moral: cada enemigo desmoralizado te da +${pctLabel(t7)} de daño durante ${o7} s (hasta +${pctLabel(s7(t))})`,
      mod: () => {},
    },
  ],
  sword_dance: [
    dmgMod(0.15),
    areaMod(0.15, 0.03),
    {
      text: (t) =>
        `Al acabar el baile, el arma se carga de rayo ${hk} s: los ataques básicos hacen un ${pctLabel(Z8(t))} más de daño eléctrico, que salta a ${e7} enemigos más perdiendo un ${pctLabel(a7)} en cada salto`,
      mod: () => {},
    },
  ],
};
const iQ = 5;
const lQ = 2;
const nM = { pct: 0.1, r: 1.5 };
const E7 = Math.PI / 4;

export {
  $k,
  A7,
  Bk,
  C7,
  E7,
  F0,
  Fk,
  Gk,
  Hk,
  Ik,
  Jk,
  Kk,
  M7,
  Nk,
  Ok,
  Qk,
  Uk,
  Vk,
  Wk,
  Xk,
  Yk,
  Zk,
  aT,
  cy,
  df as df_2,
  dy,
  eT,
  iQ,
  jk,
  lQ,
  lf as lf_2,
  nM,
  oM,
  sM,
};
