import { CanvasTexture } from "../../vendor/three/three.core.js";
import { dr } from "../motor/camera.js";

const DN = {
  stone: {
    ring: [1, 0.93, 0.8],
    stain: [0.22, 0.17, 0.13],
    cracks: true,
    bits: {
      tex: NN,
      colors: [
        [0.55, 0.48, 0.4],
        [0.42, 0.36, 0.3],
        [0.66, 0.6, 0.52],
      ],
      perR: 0.1,
      min: 8,
      size: 79,
      up: 300,
      out: 1.3,
      spin: false,
    },
    motes: { tex: Ny, colors: [[0.86, 0.8, 0.7]], n: 6, size: 288, rise: 40, fall: false },
  },
  peach: {
    ring: [1, 0.78, 0.86],
    stain: [0.85, 0.35, 0.45],
    cracks: false,
    bits: {
      tex: Td,
      colors: [
        [1, 0.62, 0.7],
        [1, 0.82, 0.62],
        [1, 0.9, 0.92],
      ],
      perR: 0.12,
      min: 8,
      size: 50,
      up: 340,
      out: 1.2,
      spin: false,
    },
    motes: {
      tex: lu,
      colors: [
        [1, 0.72, 0.82],
        [1, 0.86, 0.9],
      ],
      n: 8,
      size: 79,
      rise: 160,
      fall: true,
    },
  },
  wood: {
    ring: [0.9, 1, 0.78],
    stain: [0.25, 0.2, 0.12],
    cracks: true,
    bits: {
      tex: ON,
      colors: [
        [0.62, 0.42, 0.24],
        [0.48, 0.32, 0.18],
        [0.75, 0.56, 0.34],
      ],
      perR: 0.1,
      min: 8,
      size: 79,
      up: 320,
      out: 1.3,
      spin: true,
    },
    motes: {
      tex: lu,
      colors: [
        [0.45, 0.75, 0.3],
        [0.6, 0.85, 0.35],
      ],
      n: 6,
      size: 72,
      rise: 140,
      fall: true,
    },
  },
  flour: {
    ring: [1, 1, 0.96],
    stain: [0.95, 0.93, 0.88],
    cracks: false,
    bits: {
      tex: Td,
      colors: [
        [1, 1, 1],
        [0.96, 0.93, 0.86],
      ],
      perR: 0.08,
      min: 6,
      size: 58,
      up: 260,
      out: 1.1,
      spin: false,
    },
    motes: { tex: Ny, colors: [[1, 0.99, 0.95]], n: 9, size: 352, rise: 55, fall: false },
  },
  rose: {
    ring: [1, 0.86, 0.9],
    stain: [0.95, 0.42, 0.55],
    cracks: true,
    bits: {
      tex: lu,
      colors: [
        [0.9, 0.18, 0.3],
        [1, 0.45, 0.55],
        [1, 0.75, 0.8],
      ],
      perR: 0.2,
      min: 12,
      size: 120,
      up: 320,
      out: 1.3,
      spin: false,
    },
    motes: {
      tex: lu,
      colors: [
        [0.95, 0.3, 0.42],
        [1, 0.7, 0.78],
      ],
      n: 14,
      size: 110,
      rise: 190,
      fall: true,
    },
  },
  venom: {
    ring: [0.8, 1, 0.6],
    stain: [0.28, 0.55, 0.12],
    cracks: false,
    bits: {
      tex: Td,
      colors: [
        [0.45, 0.95, 0.2],
        [0.6, 0.25, 0.8],
        [0.75, 1, 0.45],
      ],
      perR: 0.14,
      min: 10,
      size: 60,
      up: 330,
      out: 1.2,
      spin: false,
    },
    motes: { tex: Ny, colors: [[0.55, 0.9, 0.35]], n: 6, size: 240, rise: 50, fall: false },
  },
  ink: {
    ring: [0.55, 0.35, 0.65],
    stain: [0.09, 0.04, 0.13],
    cracks: false,
    bits: {
      tex: Td,
      colors: [
        [0.12, 0.05, 0.16],
        [0.3, 0.12, 0.4],
        [0.32, 0.62, 0.2],
      ],
      perR: 0.14,
      min: 10,
      size: 55,
      up: 320,
      out: 1.3,
      spin: false,
    },
    motes: null,
  },
  jelly: {
    ring: [1, 0.8, 0.9],
    stain: [0.95, 0.45, 0.62],
    cracks: false,
    bits: {
      tex: Td,
      colors: [
        [1, 0.55, 0.72],
        [1, 0.72, 0.85],
        [0.75, 0.88, 1],
      ],
      perR: 0.12,
      min: 8,
      size: 65,
      up: 380,
      out: 1.1,
      spin: false,
    },
    motes: null,
  },
};
const I2 = new Map();
function Ih(a, e, t) {
  let s = I2.get(a);
  if (s) return s;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = e;
  t(canvas.getContext("2d"), e);
  s = dr(new CanvasTexture(canvas));
  I2.set(a, s);
  return s;
}
function NN() {
  return Ih("rock", 32, (ctx) => {
    const e = [
      [16, 4],
      [26, 9],
      [28, 20],
      [19, 28],
      [8, 26],
      [4, 15],
      [9, 7],
    ];
    ctx.beginPath();
    e.forEach(([s, n], o) => (o ? ctx.lineTo(s, n) : ctx.moveTo(s, n)));
    ctx.closePath();
    const linearGradient = ctx.createLinearGradient(6, 6, 26, 26);
    linearGradient.addColorStop(0, "#ffffff");
    linearGradient.addColorStop(0.55, "#c8c8c8");
    linearGradient.addColorStop(1, "#6e6e6e");
    ctx.fillStyle = linearGradient;
    ctx.fill();
    ctx.strokeStyle = "rgba(40,40,40,0.8)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
}
function Td() {
  return Ih("drop", 32, (ctx) => {
    const radialGradient = ctx.createRadialGradient(12, 11, 1, 16, 16, 13);
    radialGradient.addColorStop(0, "#ffffff");
    radialGradient.addColorStop(0.5, "#e6e6e6");
    radialGradient.addColorStop(1, "#9a9a9a");
    ctx.fillStyle = radialGradient;
    ctx.beginPath();
    ctx.arc(16, 16, 12, 0, Math.PI * 2);
    ctx.fill();
  });
}
function lu() {
  return Ih("petal", 32, (ctx) => {
    ctx.translate(16, 16);
    ctx.rotate(0.6);
    const linearGradient = ctx.createLinearGradient(-12, 0, 12, 0);
    linearGradient.addColorStop(0, "#d8d8d8");
    linearGradient.addColorStop(1, "#ffffff");
    ctx.fillStyle = linearGradient;
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
  });
}
function ON() {
  return Ih("splinter", 32, (ctx) => {
    ctx.translate(16, 16);
    ctx.rotate(-0.7);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(-14, -1.5);
    ctx.lineTo(13, -3);
    ctx.lineTo(14, 1);
    ctx.lineTo(-13, 3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(-12, 1, 24, 1.5);
  });
}
function Ny() {
  return Ih("soft", 64, (ctx) => {
    const radialGradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    radialGradient.addColorStop(0, "rgba(255,255,255,0.55)");
    radialGradient.addColorStop(0.6, "rgba(255,255,255,0.2)");
    radialGradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = radialGradient;
    ctx.fillRect(0, 0, 64, 64);
  });
}

export { DN, lu };
