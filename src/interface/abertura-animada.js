import { __publicField } from "../../vendor/vite/ajudantes-jogo.js";

const IK = "/splash/geffen.jpg";
const RK = "/splash/geffen-mask.svg";
const z0 = 1584;
const H0 = 672;
const Y$ = [1048, 60];
const BK = 560;
const DK = "(max-width: 820px), (max-height: 560px) and (max-width: 1100px)";
const NK = matchMedia(DK);
const u3 = 32;
const O1 = { ms: u3 };
const OK = 4;
const J$ = 0.3;
const FK = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const zK = `precision mediump float;
uniform sampler2D uImg, uMask;
uniform vec2 uRes, uPos, uImgSize, uCenter;
uniform float uRadius, uTime, uSec;
vec2 rot(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  // del píxel del lienzo al de la imagen, como background-size: cover y background-position
  float s = max(uRes.x / uImgSize.x, uRes.y / uImgSize.y);
  vec2 img = (p - (uRes - uImgSize * s) * uPos) / s;
  vec2 d = (img - uCenter) * vec2(1.0, 2.0);
  float r = length(d) / uRadius;
  float fall = 1.0 - smoothstep(0.0, 1.0, r);
  fall *= fall;
  // dos fases desfasadas que se funden: gira sin parar y la imagen nunca se retuerce
  float t1 = fract(uTime), t2 = fract(uTime + 0.5);
  vec2 d1 = rot(d, -t1 * ${J$.toFixed(3)} * fall) * vec2(1.0, 0.5);
  vec2 d2 = rot(d, -t2 * ${J$.toFixed(3)} * fall) * vec2(1.0, 0.5);
  vec4 c1 = texture2D(uImg, (uCenter + d1) / uImgSize);
  vec4 c2 = texture2D(uImg, (uCenter + d2) / uImgSize);
  vec3 col = mix(c1.rgb, c2.rgb, abs(1.0 - 2.0 * t1));
  // un brillo morado que late despacio en el ojo del remolino
  col += vec3(0.16, 0.06, 0.24) * fall * (0.55 + 0.45 * sin(uSec * 0.9));
  // solo dentro del remolino y fuera de la torre (la máscara es opaca salvo en ella)
  float a = (1.0 - smoothstep(0.75, 1.0, r)) * texture2D(uMask, img / uImgSize).a;
  gl_FragColor = vec4(col * a, a);
}`;
function Q$(a) {
  return new Promise((e, t) => {
    const img = new Image();
    img.onload = () => e(img);
    img.onerror = t;
    img.src = a;
  });
}
class HK {
  constructor(el) {
    __publicField(this, "canvas");
    __publicField(this, "gl");
    __publicField(this, "uni", {});
    __publicField(this, "ready", false);
    __publicField(this, "raf", 0);
    __publicField(this, "t0", performance.now());
    __publicField(this, "drawn", 0);
    __publicField(this, "frame", (e) => {
      if (((this.raf = requestAnimationFrame(this.frame)), e - this.drawn < O1.ms)) return;
      this.drawn = e;
      const t = this.gl;
      if (!t || !this.ready) return;
      const s = Math.max(1, Math.round(this.canvas.clientWidth / 2)),
        n = Math.max(1, Math.round(this.canvas.clientHeight / 2));
      if (this.canvas.width !== s || this.canvas.height !== n) {
        this.canvas.width = s;
        this.canvas.height = n;
        t.viewport(0, 0, s, n);
      }
      t.uniform2f(this.uni.uRes, s, n);
      t.uniform2f(this.uni.uPos, NK.matches ? 0.66 : 0.8, 0.5);
      const o = (e - this.t0) / 1e3;
      t.uniform1f(this.uni.uTime, o / OK);
      t.uniform1f(this.uni.uSec, o % ((200 * Math.PI) / 0.9));
      t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
    });
    this.canvas = document.createElement("canvas");
    this.canvas.className = "sp-swirl";
    el.appendChild(this.canvas);
    this.gl = this.canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (this.gl) {
      this.init(this.gl).catch(() => this.canvas.remove());
    } else {
      this.canvas.remove();
    }
  }
  async init(e) {
    const [t, s] = await Promise.all([Q$(IK), Q$(RK)]),
      canvas = document.createElement("canvas");
    canvas.width = z0;
    canvas.height = H0;
    canvas.getContext("2d").drawImage(s, 0, 0, z0, H0);
    const o = (c, u) => {
        const shader = e.createShader(c);
        if (
          (e.shaderSource(shader, u),
          e.compileShader(shader),
          !e.getShaderParameter(shader, e.COMPILE_STATUS))
        )
          throw new Error(e.getShaderInfoLog(shader) ?? "shader");
        return shader;
      },
      program = e.createProgram();
    if (
      (e.attachShader(program, o(e.VERTEX_SHADER, FK)),
      e.attachShader(program, o(e.FRAGMENT_SHADER, zK)),
      e.linkProgram(program),
      !e.getProgramParameter(program, e.LINK_STATUS))
    )
      throw new Error("link");
    e.useProgram(program);
    e.bindBuffer(e.ARRAY_BUFFER, e.createBuffer());
    e.bufferData(e.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), e.STATIC_DRAW);
    const attribLocation = e.getAttribLocation(program, "a");
    e.enableVertexAttribArray(attribLocation);
    e.vertexAttribPointer(attribLocation, 2, e.FLOAT, false, 0, 0);
    const l = (c, u) => {
      e.activeTexture(e.TEXTURE0 + c);
      e.bindTexture(e.TEXTURE_2D, e.createTexture());
      e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE);
      e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
      e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR);
      e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR);
      e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, u);
    };
    l(0, t);
    l(1, canvas);
    for (const c of ["uImg", "uMask", "uRes", "uPos", "uImgSize", "uCenter", "uRadius", "uTime", "uSec"])
      this.uni[c] = e.getUniformLocation(program, c);
    e.uniform1i(this.uni.uImg, 0);
    e.uniform1i(this.uni.uMask, 1);
    e.uniform2f(this.uni.uImgSize, z0, H0);
    e.uniform2f(this.uni.uCenter, Y$[0], Y$[1]);
    e.uniform1f(this.uni.uRadius, BK);
    this.ready = true;
  }
  start() {
    if (!this.raf) {
      this.raf = requestAnimationFrame(this.frame);
    }
  }
  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
}

export { HK, O1, u3 };
