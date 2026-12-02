import { settings } from "../config/preferencias.js";
import { isTouchDevice } from "../motor/controle-por-toque.js";

const RA = 1500;
const hi = 40;
const fG = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const gG = `precision mediump float;
uniform vec2 uRes;
uniform vec4 uBox;
uniform vec2 uC;
uniform float uT, uS, uMaxR;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float sdBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float t = uT;
  float fade = 1.0 - smoothstep(0.72, 1.0, t);
  // anillo de la nova: sale del centro deprisa y frena (como la curva de los talentos), con el borde irregular
  vec2 d = p - uC;
  float r = length(d);
  float ang = atan(d.y, d.x);
  float R = uMaxR * (1.0 - pow(1.0 - t, 3.0));
  float n = noise(vec2(ang * 5.0 + 3.0, t * 5.0));
  float w = mix(9.0, 30.0, t) * uS;
  float ring = exp(-pow((r - R) / w, 2.0)) * (1.0 - smoothstep(0.45, 0.95, t)) * (0.75 + 0.5 * n);
  // estela tenue por dentro del anillo
  float wake = smoothstep(R, R * 0.35, r) * step(r, R) * 0.1 * (1.0 - smoothstep(0.15, 0.55, t));
  // rayos que salen del centro al principio
  float rays = pow(max(0.0, sin(ang * 9.0 + n * 2.5)), 10.0) * exp(-r / (uMaxR * 0.45)) * (1.0 - smoothstep(0.0, 0.45, t)) * 0.9;
  // destello del centro
  float core = exp(-r / (34.0 * uS)) * (1.0 - smoothstep(0.0, 0.32, t)) * 1.6;
  // halo del borde: se enciende cuando el anillo llega y lo recorren dos estelas
  float sd = sdBox(p - uBox.xy, uBox.zw, 12.0 * uS);
  float edge = exp(-abs(sd) / (3.5 * uS)) + 0.45 * exp(-abs(sd) / (14.0 * uS));
  vec2 q = (p - uBox.xy) / uBox.zw;
  float pa = atan(q.y, q.x) / 6.2831853;
  float run = t * 1.25;
  float c1 = pow(0.5 + 0.5 * cos(6.2831853 * (pa - run)), 26.0);
  float c2 = pow(0.5 + 0.5 * cos(6.2831853 * (pa + 0.5 - run)), 26.0);
  float shimmer = 0.55 + 0.45 * noise(vec2(pa * 60.0, t * 9.0));
  float halo = edge * smoothstep(0.18, 0.4, t) * fade * (0.5 * shimmer + 1.8 * (c1 + c2));
  // chispas dentro del árbol, que titilan cuando pasa el anillo
  vec2 g = p / (20.0 * uS);
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5 - (vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5) * 0.6;
  float h = hash(id);
  float tc = clamp(length((id + 0.5) * 20.0 * uS - uC) / uMaxR, 0.0, 1.0);
  float hitT = 1.0 - pow(1.0 - tc, 1.0 / 3.0);
  float tw = smoothstep(0.0, 0.05, t - hitT) * (1.0 - smoothstep(0.05, 0.3, t - hitT));
  float star = exp(-length(f) * 16.0) + 0.6 * exp(-abs(f.x) * 40.0 - abs(f.y) * 6.0) + 0.6 * exp(-abs(f.y) * 40.0 - abs(f.x) * 6.0);
  float spark = star * tw * step(0.8, h) * step(sd, 0.0) * 1.3;
  // la nova se queda dentro del árbol (con un poco de resplandor fuera del borde); el halo y las chispas ya van en él
  float inside = smoothstep(14.0 * uS, -2.0 * uS, sd);
  float I = (ring + wake + rays + core) * inside + halo + spark;
  // azul claro por fuera y blanco donde hay más luz: se ve sobre los fondos claros del panel
  vec3 col = mix(vec3(0.33, 0.58, 1.0), vec3(1.0), clamp(I * 0.75, 0.0, 1.0));
  float a = clamp(I, 0.0, 1.0);
  gl_FragColor = vec4(col * a, a);
}`;
let $s = null;
let gl = null;
let v0 = false;
let w0 = 0;
const Er = {};
function yG() {
  if (gl) return true;
  if (v0) return false;
  $s = document.createElement("canvas");
  $s.className = "spec-nova";
  gl = $s.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
  const a = gl == null ? undefined : gl.createProgram();
  if (!gl || !a) return !(v0 = true);
  for (const [t, s] of [
    [gl.VERTEX_SHADER, fG],
    [gl.FRAGMENT_SHADER, gG],
  ]) {
    const shader = gl.createShader(t);
    if (
      (gl.shaderSource(shader, s),
      gl.compileShader(shader),
      !gl.getShaderParameter(shader, gl.COMPILE_STATUS))
    ) {
      console.warn("specfx:", gl.getShaderInfoLog(shader));
      gl = null;
      return !(v0 = true);
    }
    gl.attachShader(a, shader);
  }
  gl.linkProgram(a);
  gl.useProgram(a);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const attribLocation = gl.getAttribLocation(a, "a");
  gl.enableVertexAttribArray(attribLocation);
  gl.vertexAttribPointer(attribLocation, 2, gl.FLOAT, false, 0, 0);
  for (const t of ["uRes", "uBox", "uC", "uT", "uS", "uMaxR"]) Er[t] = gl.getUniformLocation(a, t);
  gl.clearColor(0, 0, 0, 0);
  return true;
}
function bG() {
  return settings.fxQuality !== "low" && yG();
}
function vG(a, e) {
  return (1 - Math.cbrt(Math.max(0, 1 - a / e))) * (RA / 1e3);
}
function wG(a, el, t, s) {
  const n = bG(),
    rect = a.getBoundingClientRect(),
    rect2 = el.getBoundingClientRect(),
    r = Math.hypot(Math.max(t, rect.width - t), Math.max(s, rect.height - s)) * 1.12;
  if (!n || !gl || !$s) return r;
  const l = isTouchDevice ? 1 : Math.min(window.devicePixelRatio || 1, 1.5),
    c = rect.width + 2 * hi,
    u = rect.height + 2 * hi;
  $s.width = Math.round(c * l);
  $s.height = Math.round(u * l);
  $s.style.cssText = `left:${rect.left - rect2.left + el.scrollLeft - hi}px;top:${rect.top - rect2.top + el.scrollTop - hi}px;width:${c}px;height:${u}px`;
  el.appendChild($s);
  gl.viewport(0, 0, $s.width, $s.height);
  gl.uniform2f(Er.uRes, $s.width, $s.height);
  gl.uniform4f(
    Er.uBox,
    (hi + rect.width / 2) * l,
    (hi + rect.height / 2) * l,
    (rect.width / 2) * l,
    (rect.height / 2) * l,
  );
  gl.uniform2f(Er.uC, (hi + t) * l, (hi + s) * l);
  gl.uniform1f(Er.uS, l);
  gl.uniform1f(Er.uMaxR, r * l);
  cancelAnimationFrame(w0);
  const h = gl,
    m = $s,
    now = performance.now(),
    g = (y) => {
      const p = (y - now) / RA;
      if (p >= 1 || !m.isConnected || !a.isConnected) {
        m.remove();
        return;
      }
      h.uniform1f(Er.uT, p);
      h.clear(h.COLOR_BUFFER_BIT);
      h.drawArrays(h.TRIANGLE_STRIP, 0, 4);
      w0 = requestAnimationFrame(g);
    };
  w0 = requestAnimationFrame(g);
  return r;
}

export { vG, wG };
