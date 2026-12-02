import { GN } from "../efeitos/petalas.js";
import { groundTelegraph, impactFx, oi } from "../efeitos/brilhos.js";
import {
  D2,
  Dh,
  Fy,
  Na,
  O2,
  Qa,
  Za,
  _g,
  circleAttack,
  coneAttack,
  dO,
  faceToward,
  hr,
  kp,
  mO,
  pO,
  ph,
  summonAttack,
  ti,
  uO,
  wp,
  xp,
} from "../efeitos/golpes.js";
import {
  $F,
  $O,
  AF,
  AO,
  ARENA,
  BF,
  BO,
  CF,
  CO,
  DO,
  EF,
  FO,
  G2,
  GO,
  HO,
  IF,
  IO,
  JO,
  JT,
  KO,
  LO,
  MF,
  MO,
  NO,
  PF,
  PO,
  QO,
  SF,
  SO,
  TF,
  TO,
  U2,
  UO,
  V2,
  VO,
  W2,
  WO,
  WT,
  XO,
  YO,
  YT,
  ZO,
  _O,
  bO,
  bossSkill,
  cF,
  eF,
  es,
  fF,
  gF,
  hF,
  hv,
  iF,
  jO,
  kF,
  kO,
  mF,
  oF,
  pF,
  qF,
  qO,
  rF,
  uF,
  vO,
  wO,
  xF,
  yF,
  yO,
  zO,
} from "../fases/mecanicas.js";
import { GF, J2, KF, Tu, UF, XF, YF, fv } from "../efeitos/projeteis.js";
import { Container } from "../../vendor/pixi/pixi-n177.js";
import { assets, audio } from "../motor/recursos.js";
import { SheetSprite, yl } from "../motor/sprite-animado.js";
import { UG, mX } from "../efeitos/raios-desenho.js";
import { detAtan2, detCos, detSin, random } from "../motor/sprite-de-personagem.js";

const Ec = {
  eclipse: [
    bossSkill("Salto lunar", 7, 460, Na(95, 1300, 2.2)),
    bossSkill("Embestida", 8, 420, Qa(420, 80, 1100, 2)),
    bossSkill("Luna llena", 11, 650, Za(5, 62, 1050, 0.35, 140, 1.6, "holy")),
  ],
  vocal: [
    bossSkill("Canto ensordecedor", 9, 210, circleAttack(175, 1500, 2.2, "sound")),
    bossSkill("Saltos de grillo", 10, 460, es(3, 1.05, Na(78, 900, 1.6))),
    bossSkill("Chirrido", 7, 330, coneAttack(320, 0.42, 1100, 2, "sound")),
  ],
  toad: [
    bossSkill("Chorro de burbujas", 8, 420, es(2, 1.35, uO(420, 0.32, 900, 1.6))),
    bossSkill("Salto del sapo", 10, 480, es(2, 1.15, Na(90, 950, 1.9, "water"))),
    bossSkill("Croar", 11, 210, circleAttack(185, 1400, 2.2, "sound")),
    bossSkill("¡Ranas!", 18, 700, summonAttack("roda_frog", 4)),
  ],
  dragon_fly: [
    bossSkill("Picado", 9, 480, es(3, 0.85, Qa(400, 70, 750, 1.6))),
    bossSkill("Zumbido", 10, 200, circleAttack(175, 1300, 2.1, "sound")),
    bossSkill("Aguijonazo", 7, 280, coneAttack(260, 0.45, 850, 1.9)),
    bossSkill("Enjambre", 16, 700, summonAttack("chonchon", 6)),
  ],
  mastering: [
    bossSkill("Rebote gelatinoso", 8, 480, es(3, 1.1, Na(92, 1e3, 1.9))),
    bossSkill("Lluvia de Porings", 10, 650, Za(8, 60, 1100, 0.2, 180, 1.6, "jelly")),
    bossSkill("Aplastamiento", 7, 200, circleAttack(160, 1400, 2.4)),
    bossSkill("Gran salto", 11, 650, Na(140, 1500, 2.8)),
    bossSkill("Ondas de gelatina", 14, 600, Fy([160, 320, 480], 1.3, 2400, 2.2)),
    bossSkill("¡Me parto en Porings!", 20, 700, summonAttack("poring", 8)),
  ],
  tarou_bite: [
    bossSkill("Mordisco", 5, 220, coneAttack(200, 0.5, 700, 1.5, "slash")),
    bossSkill("Carrera rabiosa", 9, 480, es(3, 0.9, Qa(420, 80, 800, 1.7))),
  ],
  tarou_plague: [
    bossSkill("Mordisco", 5, 220, coneAttack(200, 0.5, 700, 1.5, "slash")),
    bossSkill("Peste de cloaca", 9, 650, O2(4, 75, 1e3, 0.35, 160, 1.4, 6, 0.3)),
  ],
  tarou_burrow: [
    bossSkill("Mordisco", 5, 220, coneAttack(200, 0.5, 700, 1.5, "slash")),
    bossSkill("Madriguera", 11, 650, hr(xp(2, 85, 950, 1.8, false))),
    bossSkill("¡Ratas!", 16, 700, summonAttack("tarou", 3)),
  ],
  golden_thief_bug: [
    bossSkill("Excavación dorada", 14, 650, hr(xp(3, 95, 1100, 2.2))),
    bossSkill("Caparazón de oro", 18, 700, hr(bO(4.5, 230, 2.6))),
    bossSkill("Codicia", 13, 650, vO(5, 95, 1e3, 1.05, 1.6)),
    bossSkill("Embestida dorada", 10, 520, es(3, 1.25, Qa(480, 100, 900, 2, "gold", { streak: true }))),
    bossSkill("Mandíbulas de oro", 6, 250, coneAttack(235, 0.65, 900, 2.4, "gold")),
    bossSkill("Enjambre", 22, 700, summonAttack("thief_bug", 4)),
  ],
  angeling: [
    bossSkill("Luz sagrada", 8, 650, Za(4, 72, 1e3, 0.6, 0, 1.8, "holy")),
    bossSkill("Salto angelical", 8, 460, Na(95, 1200, 2.2, "holy")),
    bossSkill("Juicio del cielo", 11, 210, circleAttack(170, 1500, 2.4, "holy")),
  ],
  deviling: [
    bossSkill("Bola oscura", 8, 650, Za(6, 64, 1050, 0.25, 160, 1.7, "dark")),
    bossSkill("Salto diabólico", 8, 460, Na(95, 1150, 2.2, "dark")),
    bossSkill("Carga infernal", 9, 460, Qa(460, 90, 1e3, 2.2, "dark")),
  ],
  ghostring: [
    bossSkill("Lamento", 9, 220, circleAttack(185, 1500, 2.3, "dark")),
    bossSkill("Toque fantasma", 9, 650, Za(5, 66, 1e3, 0.3, 150, 1.7, "dark")),
    bossSkill("Desvanecerse", 8, 650, wp(150, 1100, 2.2, "dark")),
  ],
  penomena: [
    bossSkill("Tentáculos", 7, 650, Za(5, 70, 1e3, 0.3, 160, 1.7, "water")),
    bossSkill("Raíces del fondo", 11, 650, hr(xp(3, 95, 1e3, 2))),
    bossSkill("Marea venenosa", 10, 600, Fy([180, 360, 540], 1.4, 2600, 2)),
    bossSkill("Brotes de Hydra", 18, 700, summonAttack("hydra", 4)),
  ],
  drake: [
    bossSkill("Sablazo", 6, 500, coneAttack(480, 0.5, 750, 2.4)),
    bossSkill("Remolino", 16, 680, Fy([170, 340, 510, 680], 1.6, 3300, 2.6)),
    bossSkill("Oleaje", 13, 720, D2(4, 700, 3, 1500, 2.2)),
    bossSkill("¡A mí la tripulación!", 18, 700, summonAttack("pirate_skel", 4)),
  ],
  deviace: [
    bossSkill("Mordisco voraz", 5, 230, coneAttack(210, 0.5, 750, 1.6, "water")),
    bossSkill("Embestida abisal", 9, 480, es(3, 0.9, Qa(420, 80, 800, 1.7, "water"))),
    bossSkill("Remolino", 11, 220, circleAttack(190, 1400, 2.2, "water")),
  ],
  strouf: [
    bossSkill("Coletazo", 6, 260, coneAttack(240, 0.65, 900, 2, "water")),
    bossSkill("Thunderstorm", 9, 650, Za(3, 105, 1100, 0.35, 230, 2, "thunder")),
    bossSkill("Marejada", 13, 650, D2(3, 620, 3, 1500, 2)),
    bossSkill("¡Banco de peces!", 18, 700, summonAttack("phen", 4)),
  ],
  king_dramoh: [
    bossSkill("Pinzazo", 6, 260, coneAttack(250, 0.6, 950, 2.2, "water")),
    bossSkill("Carga del rey", 9, 520, Qa(500, 100, 1e3, 2.2, "water")),
    bossSkill("Burbujas", 10, 650, Za(6, 64, 1050, 0.3, 160, 1.7, "water")),
    bossSkill("Pinzas de hierro", 12, 240, circleAttack(215, 1500, 2.4, "water")),
    bossSkill("¡Mis súbditos!", 18, 700, summonAttack("vadon", 4)),
  ],
  kraken: [
    bossSkill("Hileras de tentáculos", 8, 700, pO(3, 0.4, 6, 95, 52, 0.18, 900, 1.8)),
    bossSkill("Latigazo cruzado", 7, 650, mO(760, 90, 1100, 0.7, 2.2)),
    bossSkill("Nube de tinta", 12, 650, O2(4, 80, 1e3, 0.35, 170, 1.4, 6, 0.3, true)),
    bossSkill("Abrazo del Kraken", 13, 650, yO(95, 230, 1300, 900, 2)),
    bossSkill("Vórtice del abismo", 17, 600, WT(3.2, 650, 110, 230, 3)),
    bossSkill("¡Tentáculos del Kraken!", 22, 700, summonAttack("kraken_leg", 3)),
  ],
  vagabond_wolf: [
    bossSkill("Dentelladas", 6, 230, es(3, 0.5, coneAttack(210, 0.5, 650, 1.3))),
    bossSkill("Salto del lobo", 9, 480, es(2, 1.1, Na(90, 1e3, 2.2))),
    bossSkill("Carrera salvaje", 9, 520, Qa(520, 90, 900, 2.2)),
    bossSkill("Golpe de tierra", 11, 230, circleAttack(210, 1400, 2.4)),
    bossSkill("Aullido de la manada", 18, 700, summonAttack("wolf", 4)),
  ],
  skeleton_general: [
    bossSkill("Tajo del general", 6, 250, coneAttack(240, 0.6, 900, 2.2)),
    bossSkill("¡A la carga!", 9, 500, Qa(500, 90, 1e3, 2.2)),
    bossSkill("¡Arqueros, disparad!", 11, 650, Za(7, 60, 1100, 0.2, 170, 1.5, "dust")),
    bossSkill("¡A formar!", 18, 700, summonAttack("skel_soldier", 3)),
    bossSkill("¡Arqueros, a mí!", 22, 700, summonAttack("skel_archer", 2)),
  ],
  cat_o_nine_tail: [
    bossSkill("Zarpazos", 6, 240, es(2, 0.55, coneAttack(220, 0.55, 700, 1.5, "blaze"))),
    bossSkill("Fuego de zorro", 10, 650, kp(6, 60, 1050, 0.25, 170, 1.5, 2, 520)),
    bossSkill("Paso de zorro", 9, 650, wp(150, 1e3, 2.2, "blaze")),
    bossSkill("Nueve colas", 12, 240, circleAttack(220, 1400, 2.4, "blaze")),
    bossSkill("¡Hermanas!", 20, 700, summonAttack("nine_tail", 3)),
  ],
  hyegun: [
    bossSkill("Saltos del vampiro", 9, 520, es(4, 0.9, Na(80, 850, 1.7, "dark"))),
    bossSkill("Talismanes", 10, 650, Za(5, 66, 1e3, 0.35, 150, 1.6, "dark")),
    bossSkill("Abrazo de la muerte", 10, 220, circleAttack(190, 1300, 2.4, "dark")),
    bossSkill("Gran salto", 8, 480, Na(110, 1200, 2.4, "dark")),
    bossSkill("¡Despertad!", 18, 700, summonAttack("bon_gun", 4)),
  ],
  moonlight: [
    bossSkill("Fuego fatuo", 10, 650, kp(7, 66, 1100, 0.24, 190, 1.7, 2.5, 600)),
    bossSkill("Paso de la luna", 9, 650, wp(160, 1050, 2.4, "blaze")),
    bossSkill("Danza lunar", 13, 650, es(3, 1.1, wp(130, 900, 1.8, "blaze"))),
    bossSkill("Abanico de llamas", 7, 280, coneAttack(280, 0.6, 1e3, 2.4, "blaze")),
    bossSkill("Luna de fuego", 12, 260, circleAttack(250, 1600, 2.7, "blaze")),
    bossSkill("Las nueve colas", 20, 700, summonAttack("nine_tail", 3)),
  ],
  dancing_dragon: [
    bossSkill("Danza del dragón", 9, 520, dO(4, 230, 0.75, 80, 1400, 220, 1.8)),
    bossSkill("Petardos", 10, 650, Za(8, 60, 1e3, 0.18, 210, 1.5, "fire")),
    bossSkill("Aliento de fuego", 6, 270, coneAttack(260, 0.5, 900, 2, "blaze")),
    bossSkill("Coletazo", 11, 260, circleAttack(240, 1200, 2, "blaze")),
    bossSkill(
      "Red de petardos",
      15,
      750,
      wO(
        [
          { dir: "v", shift: 0 },
          { dir: "h", shift: 0 },
          { dir: "v", shift: 0.5 },
        ],
        240,
        90,
        1e3,
        1100,
        1.1,
        1.8,
      ),
    ),
  ],
  live_peach_tree: [
    bossSkill(
      "Raíces en estrella",
      9,
      650,
      YT(
        6,
        560,
        70,
        900,
        [
          { rot: 0, at: 0 },
          { rot: Math.PI / 6, at: 1.3 },
        ],
        0.09,
        1.8,
      ),
    ),
    bossSkill("Espiral de melocotones", 11, 650, kO(2, 12, 58, 900, 0.16, 38, 0.5, 1.6)),
    bossSkill("Sombra del melocotonero", 16, 600, MO(4, 85, 560, 2600, 2.35)),
    bossSkill("Bombardeo de melocotones", 12, 700, SO(6, 8, 100, 50, 2e3, 1.9)),
    bossSkill("¡Brotad!", 18, 700, summonAttack("leaf_cat", 4)),
  ],
  wanderer: [
    bossSkill("Mil cortes", 9, 650, $O(5, 760, 60, 900, 0.12, 0.28, 1.6)),
    bossSkill("Sombras errantes", 11, 650, hr(CO(3, 190, 260, 0.45, 900, 0.5, 1.8))),
    bossSkill("Desenvaine", 13, 300, TO(110, 430, 1500, 1.9)),
    bossSkill("Cruz giratoria", 8, 650, AO(900, 70, 900, 0.75, 1.8)),
  ],
  wooden_golem: [
    bossSkill("Salto del tronco", 8, 900, Na(130, 1100, 2.4, "wood")),
    bossSkill("Raíces que te siguen", 10, 900, LO(9, 70, 800, 0.32, 1.6)),
    bossSkill("Terremoto por cuadrantes", 13, 500, jO(2, 480, 1e3, 0.45, 2.2)),
    bossSkill("Tronco rodante", 9, 850, PO(820, 120, 1e3, 420, 0.55, 2.2)),
    bossSkill("Corteza espinosa", 18, 600, hr(qO(5, 1.2, 230, 700, 1.6))),
  ],
  rice_cake_boy: [
    bossSkill("Mochitsuki", 10, 320, IO(4, 170, 390, 750, 0.8, 2)),
    bossSkill("Mochi pegajoso", 11, 700, BO(5, 85, 1100, 0.18, 230, 5, 0.45, 1.6)),
    bossSkill("Lluvia de pasteles", 9, 650, Za(7, 62, 1e3, 0.2, 200, 1.6, "flour")),
    bossSkill("Pase de mochi", 12, 900, NO(3, 110, 1e3, 0.9, 2)),
  ],
  spring_rabbit: [
    bossSkill("Saltos de primavera", 9, 650, DO(5, 95, 900, 0.32, 1.8)),
    bossSkill("Madriguera", 12, 700, hr(xp(3, 90, 900, 1.9, false))),
    bossSkill("Patada giratoria", 7, 260, circleAttack(220, 900, 1.8)),
  ],
  bacsojin: [
    bossSkill("Abanico de jade", 7, 420, FO(3, 360, 0.45, 800, 0.4, 2.2)),
    bossSkill("Grullas de papel", 12, 800, zO([0, Math.PI / 4, Math.PI / 2], 230, 85, 900, 1e3, 1.25, 2)),
    bossSkill("Reflejo del lago", 10, 420, HO(430, 900, 0.65, 2.4)),
    bossSkill("Flor de loto", 13, 650, GO(3, 55, 900, 0.5, 2)),
    bossSkill("¡Guardias!", 20, 700, summonAttack("chung_e", 4)),
  ],
  dark_snake_lord: [
    bossSkill("Trazos venenosos", 10, 800, KO(3, 430, 230, 85, 900, 450, 6e3, 0.7, 2, 0.25)),
    bossSkill("Caligrafía de la serpiente", 14, 800, VO(300, 70, 1100, 260, 0.33, 900, 2.2)),
    bossSkill("Pinceladas serpenteantes", 10, 800, WO(3, 4, 230, 10, 100, 70, 75, 900, 700, 3e3, 2.2, 0.2)),
    bossSkill("Pintura viviente", 16, 800, XO(3, 220)),
    bossSkill("Sellos de tinta", 22, 800, YO(4, 230, 70, 8, 1.5, 0.025, 1.8)),
    bossSkill("Tinta en los ojos", 15, 700, JO(150, 900, 10, 0.12)),
  ],
  eddga: [
    bossSkill("Zarpazo ígneo", 6, 260, coneAttack(240, 0.7, 900, 2.4, "blaze")),
    bossSkill(
      "Embestida ardiente",
      9,
      560,
      Qa(560, 100, 1e3, 2.4, "fire", { trailFire: { secs: 3.5, mult: 0.35 } }),
    ),
    bossSkill("Salto del tigre", 9, 480, Na(115, 1200, 2.6, "blaze")),
    bossSkill("Rugido infernal", 12, 250, circleAttack(245, 1600, 2.6, "blaze")),
    bossSkill("Lluvia de brasas", 13, 700, kp(8, 72, 1300, 0.22, 220, 1.8, 3)),
    bossSkill("¡A mí, Bigfoot!", 20, 700, summonAttack("bigfoot", 3)),
  ],
  gef_dragon_fly: [
    bossSkill("Picado", 8, 480, es(3, 0.8, Qa(420, 75, 700, 1.7))),
    bossSkill("Zumbido", 9, 210, circleAttack(185, 1250, 2.2, "sound")),
    bossSkill("Aguijonazo", 6, 280, coneAttack(270, 0.45, 800, 2)),
    bossSkill("Vuelo rasante", 12, 620, Qa(620, 90, 950, 2.2, "dust", { streak: true })),
    bossSkill("Sombra en picado", 11, 650, oF(1900, 700, 110, 2.6)),
    bossSkill("Aleteo", 9, 320, iF(320, 0.62, 750, 300, 0.6)),
  ],
  gef_argiope: [
    bossSkill("Mordisco tóxico", 6, 280, kF(2, 260, 0.55, 750, 400, 2.2, 0.15, 3)),
    bossSkill("Escupitajo venenoso", 9, 600, xF(3, 95, 75, 1e3, 5, 2, 0.25)),
    bossSkill("Telaraña", 11, 600, SF(3, 0.35, 80, 1300, 4, 0.35)),
    bossSkill("Saco de huevos", 18, 700, MF(3, 0.012, 8, 2, 130, 1.8)),
  ],
  kobold_axe: [
    bossSkill("Hachazo", 5, 240, coneAttack(230, 0.55, 750, 1.8)),
    bossSkill("Grieta", 9, 600, $F(9, 70, 64, 260, 0.35, 450, 1.9)),
    bossSkill("Carga en formación", 14, 600, EF(600, 90, 75, 950, 2)),
  ],
  kobold_hammer: [
    bossSkill("Martillazo", 6, 230, coneAttack(220, 0.5, 850, 2)),
    bossSkill("Ondas sísmicas", 10, 400, CF(3, 105, 70, 0.55, 900, 0.6, 2)),
  ],
  kobold_mace: [
    bossSkill("Mazazo", 5, 240, coneAttack(230, 0.55, 750, 1.8)),
    bossSkill("Guardia", 11, 300, TF(3, 200, 650, 2.6)),
    bossSkill("¡Arqueros!", 16, 700, summonAttack("kobold_archer", 3)),
  ],
  kobold_leader: [
    bossSkill("Gran tajo", 7, 480, AF(3, 470, 0.32, 750, 0.55, 2.2)),
    bossSkill("Torbellino de acero", 12, 420, PF(3, 95, 120, 700, 0.5, 1.4)),
    bossSkill("Triple corte", 9, 520, qF(3, 520, 60, 0.38, 850, 2.2)),
    bossSkill("Espada giratoria", 11, 620, cF(520, 56, 900, 480, 650, 8, 300, 700, 450, 2)),
    bossSkill("Estandarte de la tribu", 25, 900, uF(0.03, 650, 0.3, 0.004)),
    bossSkill("¡A mí, kobolds!", 20, 700, summonAttack("kobold", 4)),
  ],
  t3_caster: [
    bossSkill("Tormenta chamánica", 9, 4e3, kp(9, 115, 1400, 0.25, 600, 0.25, 0, 800, true)),
    bossSkill("Racimo chamánico", 7, 4e3, Za(10, 95, 1250, 0.1, 340, 0.15, "shaman")),
    bossSkill(
      "Rejilla chamánica",
      8,
      4e3,
      JT([Math.PI / 4, -Math.PI / 4], 220, 80, 1e3, 1200, 0.9, 0.35, true),
    ),
  ],
  goblin_steamrider: [
    bossSkill(
      "Embestida de vapor",
      7,
      560,
      es(2, 1, Qa(560, 100, 900, 2.3, "fire", { trailFire: { secs: 3, mult: 0.3 } })),
    ),
    bossSkill("Derrape", 12, 650, mF(230, 14, 80, 1100, 110, 3.5, 2)),
    bossSkill("Tablero de vapor", 11, 650, fF(130, 1e3, 0.85, 4, 2.1)),
  ],
  goblin_leader: [
    bossSkill("Lanza giratoria", 8, 260, IF(250, 40, 800, 1300, 2.4)),
    bossSkill("Garfio", 9, 520, gF(520, 46, 750, 450, 150, 750, 0.8, 2.6)),
    bossSkill("Red de captura", 12, 600, yF(95, 950, 1.3, 115, 0.6, 2.6)),
    bossSkill("Lanzas arrojadizas", 10, 650, BF(3, 75, 750, 0.45, 2)),
    bossSkill("¡A mí, goblins!", 18, 700, summonAttack("goblin_1", 4)),
  ],
  goblin_king: [
    bossSkill("Tridente relámpago", 8, 560, V2(500, 54, 850, 3, 150, 80, 600, 0.45, 2.2, 1.8)),
    bossSkill("Tridente giratorio", 13, 650, G2(3, 330, 48, 1e3, 3.2, 1.15, 0.5, 1.6)),
    bossSkill("Tesoro del rey", 12, 700, U2(16, 1.75, 30, 260, 62, 1e3, 0.13, 2.2)),
    bossSkill("Cerco real", 14, 700, W2(260, 44, 130, 900, 2500, 2.4)),
    bossSkill("¡A mí, arqueros!", 20, 700, summonAttack("goblin_archer", 4)),
    bossSkill("Barrido del tridente", 3.5, 270, J2(250, 0.6, 750, 1.5)),
  ],
  goblin_king_t: [
    bossSkill("Barrido del tridente", 3.5, 270, J2(250, 0.6, 750, 1.5)),
    bossSkill("Tridente relámpago", 8, 560, V2(500, 54, 850, 3, 150, 80, 600, 0.45, 2.2, 1.8)),
    bossSkill("Tridente giratorio", 13, 650, G2(3, 330, 48, 1e3, 3.2, 1.15, 0.5, 1.6)),
    bossSkill("Tesoro del rey", 12, 700, U2(16, 1.75, 30, 260, 62, 1e3, 0.13, 2.2)),
    bossSkill("Cerco real", 14, 700, W2(260, 44, 130, 900, 2500, 2.4)),
    bossSkill("Estocadas del rey", 9, 520, GF(3, 340, 70, 650, 0.15, 2.3)),
    bossSkill("Foso electrificado", 16, 2e3, UF(4, 1100, 1.4, 2.4)),
    bossSkill("Tormenta real", 15, 2e3, KF(7, 0.55, 75, 900, 2)),
    bossSkill("Furia del rey", 18, 2e3, XF(5, 2.8, 196, 56, 0.9, 2.6)),
  ],
  orc_hero: [
    bossSkill("Hachazo", 6, 270, coneAttack(260, 0.6, 1e3, 2.6)),
    bossSkill("Grito de guerra", 11, 260, circleAttack(230, 1600, 2.4, "sound")),
    bossSkill("Carga orca", 8, 520, Qa(520, 110, 1e3, 2.4)),
    bossSkill("Salto del héroe", 9, 480, Na(110, 1300, 2.6)),
  ],
  osiris: [
    bossSkill("Maldición de la momia", 9, 650, Za(8, 66, 1100, 0.22, 200, 1.7, "dark")),
    bossSkill("Arenas del desierto", 11, 260, circleAttack(225, 1600, 2.4)),
    bossSkill("Teletransporte", 8, 480, Na(100, 1100, 2.4, "dark")),
  ],
  baphomet: [
    bossSkill("Tormenta oscura", 10, 700, Za(12, 76, 1200, 0.15, 250, 1.8, "thunder")),
    bossSkill("Guadaña", 6, 290, coneAttack(280, 0.75, 950, 2.8)),
    bossSkill("Embestida", 8, 560, Qa(560, 110, 1e3, 2.6)),
    bossSkill("Terremoto", 12, 290, circleAttack(260, 1700, 2.8)),
  ],
};
const Uy = {
  bacsojin: (game, e) =>
    game.fx3d(e.x, e.y, new GN({ r: 120, follow: () => (e.dead || e.removed ? null : e) })),
  kobold_axe: rF(0.9, 0.6),
  goblin_king_t: YF(),
};
const JF = new Set(["festival"]);
const QF = {
  kobold_leader: [
    { at: 0.6, name: "Llamada a las armas", run: hF(4, 3, 720, 165, 0.4, 0.05, 6) },
    { at: 0.3, name: "Duelo del líder", run: pF(20, 340, 1), haste: 0.6 },
  ],
  wooden_golem: [{ at: 0.5, name: "Bosque caído", run: _O(5, 820, 110, 1200, 0.45, 2.2), haste: 0.6 }],
  wanderer: [
    {
      at: 0.5,
      name: "Espíritu errante",
      run: JT([Math.PI / 4, -Math.PI / 4], 230, 70, 950, 1100, 1.3, 2),
      haste: 0.6,
    },
  ],
  live_peach_tree: [
    {
      at: 0.5,
      name: "Floración",
      run: YT(
        4,
        600,
        80,
        800,
        Array.from({ length: 8 }, (a, e) => ({ rot: e * 0.32, at: e * 0.45 })),
        0,
        1.8,
      ),
      haste: 0.6,
    },
  ],
  kraken: [{ at: 0.5, name: "Furia del abismo", run: summonAttack("kraken_leg", 5) }],
  bacsojin: [
    { at: 0.66, name: "Remolino del lago", run: WT(3.2, 620, 100, 220, 2.6, "rose") },
    { at: 0.33, name: "Crecida del lago", run: UO([760, 600, 450, 300], 1e3, 0.7, 2.6), haste: 0.6 },
  ],
  dark_snake_lord: [
    { at: 0.66, name: "Marco de tinta", run: QO(15, 760, 380, 0.35) },
    { at: 0.33, name: "Obra maestra", run: ZO(2), haste: 0.6 },
    { at: 0.1, name: "Último trazo", run: eF(7, 150, 165, 420, 0.5) },
  ],
  moonlight: [
    { at: 0.66, name: "Campana de la luna", run: hv(9) },
    {
      at: 0.33,
      name: "Campana sellada",
      run: _g(hv(23, { id: "cat_o_nine_tail", secs: 20, hp: 175e3 }), "cat_o_nine_tail"),
    },
  ],
};
const ZF = { moonlight: [{ at: 0.5, name: "Campana de la luna", run: hv(10) }] };
const aA = (a, e) => (a.endless ? ZF[e] : undefined) ?? QF[e] ?? [];
function ez(a) {
  for (const e of Ec[a] ?? []) if (ph.has(e.run)) return Dh.get(e.run) ?? null;
  return null;
}
const Ql = 0.3;
const Tm = bossSkill("Asalto combinado", 16, 650, iz(170, 64, 150, 1500, 900, Ql));
Tm.can = (a) => a.time >= (sA.get(a) ?? 0);
const S1 = {
  gef_argiope: [bossSkill("Lluvia de arañitas", 15, 650, sz(5, 95, 1100, 0.3, 240, Ql))],
  kobold_axe: [Tm],
  kobold_hammer: [Tm],
  kobold_mace: [Tm],
  kobold_leader: [bossSkill("Tajo del caudillo", 14, 700, rz(720, 26, 1500, Ql))],
  goblin_leader: [bossSkill("Carga goblin", 15, 700, lz(5, 120, 1500, 1300, 0.12, 1100, Ql))],
  goblin_king: [bossSkill("Rayos en cadena", 13, 700, dz(4, 260, 95, 54, 1200, 0.35, Ql))],
  goblin_king_t: [bossSkill("Guardia real", 16, 2e3, uz(110, 1500, 0.7, Ql))],
};
const tz = new Set(Object.values(S1).flat());
function Bg(game, e, t, s, n, o, i, r) {
  const l = new oi({ len: n, w: o, angle: s, reveal: 140, fade: 520, shaman: true });
  game.fx3d(e, t, l);
  if (r !== undefined) {
    l.mesh.position.y = r + 1;
  }
  if (i) {
    audio.play("ef_bash", 0.4, 3);
    game.shake(0.15, 3);
  }
}
const az = [6957784, 12160255, 15919359];
function sz(a, e, t, s, n, o) {
  return (i, r, l) => {
    const c = l.aim();
    faceToward(r, c.x, c.y);
    r.setState("attack");
    for (let u = 0; u < a; u++)
      i.schedule(u * s, () => {
        if (r.dead) return;
        const h = l.rnd() * Math.PI * 2,
          m = u === 0 ? 0 : n * (0.4 + 0.6 * l.rnd()),
          f = l.aim(),
          g = f.x + detCos(h) * m,
          y = f.y + detSin(h) * m;
        groundTelegraph(
          i,
          r,
          { kind: "circle", x: g, y, r: e, purple: true },
          t,
          () => ti(i, r, o),
          () => {
            impactFx(i, "shaman", g, y, e, u > 0);
            nz(i, g, y, e, 0.9);
          },
        );
      });
    return t / 1e3 + a * s;
  };
}
function nz(game, e, t, s, n) {
  if (!game.fxRoom(true)) return;
  const o = assets.fxTextures.get("tex_spiderweb"),
    i = o ? game.groundSprite(o, false, false) : null;
  if (!i) return;
  i.x = e;
  i.y = t;
  i.size = 2.2 * s;
  i.rotation = random() * Math.PI * 2;
  i.tint = 14203135;
  let r = 0;
  game.addFx({
    view: new Container(),
    update(l) {
      r += l;
      return r >= n * 1e3 ? (i.dispose(), true) : ((i.alpha = 1 - r / (n * 1e3)), false);
    },
  });
}
const oz = new Set(["kobold_axe", "kobold_hammer", "kobold_mace"]);
const sA = new WeakMap();
function iz(a, e, t, s, n, o) {
  return (i, r, l) => {
    sA.set(i, i.time + 16);
    const { x: c, y: u } = l.aim();
    for (const enemy of i.enemies) {
      if (!(enemy.dead || !oz.has(enemy.def.id))) {
        faceToward(enemy, c, u);
        enemy.setState("attack");
      }
    }
    const h = l.rnd() * Math.PI * 2,
      m = 2 * Math.sqrt(3) * a,
      f = Math.floor(l.rnd() * 3);
    for (let g = 0; g < 3; g++) {
      const y = h + (g * Math.PI * 2) / 3,
        p = c + detCos(y) * a,
        b = u + detSin(y) * a,
        v = y + Math.PI / 2,
        x =
          g === f
            ? [
                [-m / 2, -t / 2],
                [t / 2, m / 2],
              ]
            : [[-m / 2, m / 2]];
      for (const [k, M] of x) {
        const E = p + detCos(v) * k,
          $ = b + detSin(v) * k,
          C = M - k;
        groundTelegraph(
          i,
          r,
          { kind: "line", x: E, y: $, ang: v, len: C, w: e, purple: true },
          s,
          () => ti(i, r, o),
          () => Bg(i, E, $, v, C, e, g === 0 && k === x[0][0]),
        );
      }
    }
    groundTelegraph(
      i,
      r,
      { kind: "circle", x: c, y: u, r: a, purple: true },
      s + n,
      () => ti(i, r, o),
      () => impactFx(i, "shaman", c, u, a),
    );
    return (s + n) / 1e3 + 0.3;
  };
}
function rz(a, e, t, s) {
  return (n, o, i) => {
    const r = i.aim(),
      l = detAtan2(r.y - o.y, r.x - o.x);
    faceToward(o, r.x, r.y);
    o.setState("attack");
    const c = (e * Math.PI) / 180,
      u = l + (i.rnd() - 0.5) * (Math.PI - c - 0.5),
      h = l - Math.PI / 2,
      m = l + Math.PI / 2;
    for (const [f, g] of [
      [h, u - c / 2],
      [u + c / 2, m],
    ]) {
      const y = (g - f) / 2,
        p = f + y;
      groundTelegraph(
        n,
        o,
        { kind: "cone", x: o.x, y: o.y, ang: p, r: a, half: y, purple: true },
        t,
        () => ti(n, o, s),
        () => {
          for (let b = 0; b < 3; b++) {
            const v = f + ((b + 0.5) * (g - f)) / 3;
            impactFx(n, "shaman", o.x + detCos(v) * a * 0.6, o.y + detSin(v) * a * 0.6, a * 0.22, b > 0);
          }
        },
      );
    }
    return t / 1e3 + 0.4;
  };
}
function lz(a, e, t, s, n, o, i) {
  return (r, l, c) => {
    const u = c.aim(),
      h = c.rnd() * Math.PI * 2,
      m = -detSin(h),
      f = detCos(h),
      g = Math.floor(c.rnd() * a);
    faceToward(l, u.x, u.y);
    l.setState("attack");
    for (let y = 0; y < a; y++) {
      if (y === g) continue;
      const p = (y - (a - 1) / 2) * e,
        b = u.x + m * p - (detCos(h) * t) / 2,
        v = u.y + f * p - (detSin(h) * t) / 2;
      groundTelegraph(
        r,
        l,
        { kind: "line", x: b, y: v, ang: h, len: t, w: e, purple: true },
        s + y * n * 1e3,
        () => ti(r, l, i),
        () => {
          Bg(r, b, v, h, t, e, y === 0);
          cz(r, b, v, h, t, o, e);
        },
      );
    }
    return s / 1e3 + a * n + 0.3;
  };
}
function Q2(a, e, t) {
  const s = detCos(t),
    n = detSin(t);
  let o = 1 / 0;
  if (s > 1e-6) {
    o = Math.min(o, (ARENA.x + ARENA.r - a) / s);
  } else {
    if (s < -1e-6) {
      o = Math.min(o, (ARENA.x - ARENA.r - a) / s);
    }
  }
  if (n > 1e-6) {
    o = Math.min(o, (ARENA.y + ARENA.r - e) / n);
  } else {
    if (n < -1e-6) {
      o = Math.min(o, (ARENA.y - ARENA.r - e) / n);
    }
  }
  return Math.max(0, Number.isFinite(o) ? o : 0);
}
function cz(game, e, t, s, n, o, i, r = 3, l = "goblin") {
  if (!game.fxRoom(true)) return;
  const c = -detSin(s),
    u = detCos(s);
  for (let h = 0; h < r; h++) {
    const sheetSprite = new SheetSprite(assets.sheet(l), "walk");
    sheetSprite.dir = yl(detCos(s), detSin(s));
    sheetSprite.tint = 14203135;
    const container = new Container();
    container.addChild(sheetSprite);
    const g = (h - (r - 1) / 2) * i * 0.3,
      y = { x: e + c * g, y: t + u * g };
    let p = -h * 60;
    game.addFx({
      view: container,
      upright: true,
      anchor: y,
      update(b) {
        p += (b / 1e3) * o;
        sheetSprite.update(b);
        const v = Math.max(0, p);
        y.x = e + c * g + detCos(s) * v;
        y.y = t + u * g + detSin(s) * v;
        sheetSprite.alpha = Math.min(1, 1 - (v - n * 0.85) / (n * 0.15));
        return v >= n;
      },
    });
  }
}
function dz(a, e, t, s, n, o, i) {
  return (r, l, c) => {
    const u = c.aim();
    faceToward(l, u.x, u.y);
    l.setState("attack");
    const h = [{ x: u.x, y: u.y }];
    for (let m = 1; m < a; m++) {
      const f = c.rnd() * Math.PI * 2;
      h.push({ x: h[m - 1].x + detCos(f) * e, y: h[m - 1].y + detSin(f) * e });
    }
    for (let m = 0; m < a; m++) {
      const f = h[m];
      r.schedule(m * o, () => {
        if (
          l.dead ||
          (groundTelegraph(
            r,
            l,
            { kind: "circle", x: f.x, y: f.y, r: t, purple: true },
            n,
            () => ti(r, l, i),
            () => {
              impactFx(r, "shaman", f.x, f.y, t, m > 0);
              UG(r, { x: f.x, y: f.y - 260 }, f, 1.2);
            },
          ),
          m === 0)
        )
          return;
        const g = h[m - 1],
          y = detAtan2(f.y - g.y, f.x - g.x);
        groundTelegraph(
          r,
          l,
          { kind: "line", x: g.x, y: g.y, ang: y, len: e, w: s, purple: true },
          n,
          () => ti(r, l, i),
          () => mX(r, g, f, 380, az),
        );
      });
    }
    return n / 1e3 + a * o + 0.3;
  };
}
function uz(a, e, t, s) {
  return (n, o, i) => {
    const r = i.aim();
    faceToward(o, r.x, r.y);
    o.setState("attack");
    const l = Math.PI / 4 + (i.rnd() - 0.5) * 0.5;
    for (let c = 0; c < 4; c++) {
      const u = c >= 2,
        h = l + ((c % 2) * Math.PI) / 2 + (u ? Math.PI / 4 : 0),
        m = Q2(r.x, r.y, h + Math.PI) + Tu,
        f = Q2(r.x, r.y, h) + Tu,
        g = m + f,
        y = r.x - detCos(h) * m,
        p = r.y - detSin(h) * m,
        b = r.x + detCos(h) * f,
        v = r.y + detSin(h) * f,
        x = n.world3d.heightAt(ARENA.x, ARENA.y);
      groundTelegraph(
        n,
        o,
        { kind: "line", x: y, y: p, ang: h, len: g, w: a, purple: true, floor: x },
        e + (u ? t * 1e3 : 0),
        () => ti(n, o, s),
        () => {
          Bg(n, y, p, h, g, a, c % 2 === 0, x);
          fv(n, y, p, h, g, "goblin", 0, 14203135);
          fv(n, b, v, h + Math.PI, g, "goblin", 0, 14203135);
        },
      );
    }
    return e / 1e3 + t + 0.4;
  };
}

export { Bg, Ec, JF, S1, Uy, aA, ez, tz };
