import { __publicField_2 as __publicField } from "../../vendor/vite/ajudantes.js";
import {
  BufferGeometry,
  CircleGeometry,
  Color,
  Group,
  Mesh,
  OctahedronGeometry,
  PlaneGeometry,
  Points,
  ShaderMaterial,
  Te,
  Vector3,
  qa,
  ua,
} from "../../vendor/three/three.core.js";

const Rn = [
  { apothem: 205, h: 12 },
  { apothem: 165, h: 26 },
];
const Wl = 124;
const rh = 185;
const Rc = 26;
const qc = 130;
const Jn = 128;
const p0 = 60;
const Bb = 8;
const EN = Math.cos(Math.PI / Bb);
const PN = `
  attribute vec2 tile;
  attribute float shade;
  varying vec2 vTile;
  varying float vShade;
  varying vec3 vWorld;
  void main() {
    vTile = tile;
    vShade = shade;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;
const kN = (t) => `
  ${t}
  uniform sampler2D atlas;
  uniform vec4 rect; // hueco del atlas: u, v de la esquina y tamaño
  uniform float repeatTile; // 1 = se repite (piedra); 0 = una vez (círculo)
  uniform vec3 groundLight;
  varying vec2 vTile;
  varying float vShade;
  void main() {
    vec2 t = repeatTile > 0.5 ? fract(vTile) : clamp(vTile, 0.0, 1.0);
    // un poco hacia dentro del hueco: sin coger el borde del de al lado
    vec2 uv = rect.xy + (t * 0.96 + 0.02) * rect.zw;
    vec3 c = texture2D(atlas, uv).rgb * vShade * groundLight;
    gl_FragColor = vec4(atmos(c), 1.0);
  }`;
const zS = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const TN = `
  uniform sampler2D atlas;
  uniform vec4 rect;
  uniform vec3 color;
  uniform float time;
  varying vec2 vUv;
  void main() {
    vec2 uv = rect.xy + (vUv * 0.96 + 0.02) * rect.zw;
    vec3 t = texture2D(atlas, uv).rgb;
    float lum = max(t.r, max(t.g, t.b));
    float r = length(vUv - 0.5) * 2.0;
    float pulse = 0.65 + 0.35 * sin(time * 2.2);
    float a = smoothstep(0.55, 0.95, lum) * (1.0 - smoothstep(0.92, 1.0, r)) * pulse;
    // y un halo suave por el borde
    a += smoothstep(0.7, 0.9, r) * (1.0 - smoothstep(0.9, 1.0, r)) * 0.35 * pulse;
    gl_FragColor = vec4(color * a, a);
  }`;
const zN = `
  uniform vec3 color;
  uniform float time;
  varying vec2 vUv;
  void main() {
    float k = 0.75 + 0.25 * sin(time * 3.0);
    gl_FragColor = vec4(mix(color, vec3(1.0), 0.35) * k, 1.0);
  }`;
const RN = `
  uniform float time;
  attribute float seed;
  varying float vA;
  void main() {
    float life = fract(time * (0.18 + seed * 0.12) + seed * 7.0);
    vec3 p = position;
    p.y += life * 220.0;
    vA = sin(life * 3.14159) * (0.5 + seed * 0.5);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = (3.0 + seed * 4.0) * (1200.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;
const qN = `
  uniform vec3 color;
  varying float vA;
  void main() {
    float a = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5)) * vA;
    gl_FragColor = vec4(mix(color, vec3(1.0), 0.4) * a, a);
  }`;
class LN {
  constructor(e, a) {
    __publicField(this, "group", new Group());
    __publicField(this, "mats", []);
    __publicField(this, "ring");
    __publicField(this, "crystals", []);
    __publicField(this, "born", performance.now());
    __publicField(this, "x");
    __publicField(this, "z");
    __publicField(this, "ground");
    this.x = a.x;
    this.z = a.z;
    this.ground = a.ground;
    const color = new Color(11832575),
      s = (q, R) => {
        const shaderMaterial4 = new ShaderMaterial({
          vertexShader: PN,
          fragmentShader: kN(a.atmosGlsl),
          uniforms: {
            atlas: { value: a.atlas },
            rect: { value: q },
            repeatTile: { value: R },
            groundLight: a.groundLight,
            ...a.atmosUniforms,
          },
          side: ua,
        });
        this.mats.push(shaderMaterial4);
        return shaderMaterial4;
      },
      n = [],
      r = [],
      i = [],
      l = [],
      d = (q, R) => {
        const I = ((R + 0.5) / Bb) * Math.PI * 2,
          H = q / EN;
        return [Math.cos(I) * H, Math.sin(I) * H];
      },
      c = (q, R, I) => {
        const H = n.length / 3;
        for (let j = 0; j < 4; j++) {
          n.push(q[j][0], q[j][1], q[j][2]);
          r.push(R[j][0], R[j][1]);
          i.push(I);
        }
        l.push(H, H + 1, H + 2, H + 2, H + 1, H + 3);
      },
      u = (q, R) => [(this.x + q) / Jn, (this.z + R) / Jn];
    Rn.forEach((q, R) => {
      var j;
      const I = R ? Rn[R - 1].h : 0,
        H = ((j = Rn[R + 1]) == null ? undefined : j.apothem) ?? 0;
      for (let G = 0; G < Bb; G++) {
        const [N, W] = d(q.apothem, G),
          [ne, pe] = d(q.apothem, G + 1),
          Pe = Math.hypot(ne - N, pe - W) / Jn,
          Ue = (q.h - I) / Jn;
        c(
          [
            [N, q.h, W],
            [ne, q.h, pe],
            [N, I, W],
            [ne, I, pe],
          ],
          [
            [0, 0],
            [Pe, 0],
            [0, Ue],
            [Pe, Ue],
          ],
          0.62,
        );
        const [Z, ge] = H ? d(H, G) : [0, 0],
          [ke, we] = H ? d(H, G + 1) : [0, 0];
        c(
          [
            [N, q.h, W],
            [ne, q.h, pe],
            [Z, q.h, ge],
            [ke, q.h, we],
          ],
          [u(N, W), u(ne, pe), u(Z, ge), u(ke, we)],
          1,
        );
      }
    });
    for (let q = 0; q < 4; q++) {
      const R = Math.PI / 4 + (q * Math.PI) / 2,
        I = Math.cos(R) * rh,
        H = Math.sin(R) * rh,
        j = Rn[0].h,
        G = Rc / 2,
        N = j + qc,
        W = [
          [-G, -G],
          [G, -G],
          [G, G],
          [-G, G],
        ];
      for (let ne = 0; ne < 4; ne++) {
        const [pe, Pe] = W[ne],
          [Ue, Z] = W[(ne + 1) % 4];
        c(
          [
            [I + pe * 0.8, N, H + Pe * 0.8],
            [I + Ue * 0.8, N, H + Z * 0.8],
            [I + pe, j, H + Pe],
            [I + Ue, j, H + Z],
          ],
          [
            [0, 0],
            [Rc / Jn, 0],
            [0, qc / Jn],
            [Rc / Jn, qc / Jn],
          ],
          ne % 2 ? 0.7 : 0.85,
        );
        const ge = n.length / 3;
        n.push(I + pe * 0.8, N, H + Pe * 0.8, I + Ue * 0.8, N, H + Z * 0.8, I, N + 16, H);
        r.push(0, 0, Rc / Jn, 0, Rc / Jn / 2, 0.15);
        i.push(0.9, 0.9, 0.9);
        l.push(ge, ge + 1, ge + 2);
      }
    }
    const bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new Te(n, 3));
    bufferGeometry.setAttribute("tile", new Te(r, 2));
    bufferGeometry.setAttribute("shade", new Te(i, 1));
    bufferGeometry.setIndex(l);
    this.group.add(new Mesh(bufferGeometry, s(a.stone, 1)));
    const h = Rn[Rn.length - 1].h,
      circleGeometry = new CircleGeometry(Wl, 40);
    circleGeometry.rotateX(-Math.PI / 2);
    const attribute = circleGeometry.getAttribute("position"),
      v = [],
      g = [];
    for (let q = 0; q < attribute.count; q++) {
      v.push(attribute.getX(q) / (Wl * 2) + 0.5, 0.5 - attribute.getZ(q) / (Wl * 2));
      g.push(1.1);
    }
    circleGeometry.setAttribute("tile", new Te(v, 2));
    circleGeometry.setAttribute("shade", new Te(g, 1));
    const mesh = new Mesh(circleGeometry, s(a.circle, 0));
    mesh.position.y = h + 0.6;
    this.group.add(mesh);
    const shaderMaterial = new ShaderMaterial({
      vertexShader: zS,
      fragmentShader: TN,
      uniforms: {
        atlas: { value: a.atlas },
        rect: { value: a.circle },
        color: { value: new Vector3(color.r, color.g, color.b) },
        time: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      blending: qa,
    });
    this.mats.push(shaderMaterial);
    const planeGeometry = new PlaneGeometry(Wl * 2.1, Wl * 2.1);
    planeGeometry.rotateX(-Math.PI / 2);
    this.ring = new Mesh(planeGeometry, shaderMaterial);
    this.ring.position.y = h + 2;
    this.group.add(this.ring);
    const shaderMaterial2 = new ShaderMaterial({
      vertexShader: zS,
      fragmentShader: zN,
      uniforms: { color: { value: new Vector3(color.r, color.g, color.b) }, time: { value: 0 } },
    });
    this.mats.push(shaderMaterial2);
    const octahedronGeometry = new OctahedronGeometry(16);
    octahedronGeometry.scale(1, 1.6, 1);
    for (let q = 0; q < 4; q++) {
      const R = Math.PI / 4 + (q * Math.PI) / 2,
        mesh2 = new Mesh(octahedronGeometry, shaderMaterial2);
      mesh2.position.set(Math.cos(R) * rh, Rn[0].h + qc + 44, Math.sin(R) * rh);
      mesh2.userData.phase = q * 1.7;
      this.crystals.push(mesh2);
      this.group.add(mesh2);
    }
    const arr = new Float32Array(p0 * 3),
      arr2 = new Float32Array(p0);
    for (let q = 0; q < p0; q++) {
      const R = Math.random() * Math.PI * 2,
        I = Math.sqrt(Math.random()) * Wl * 0.9;
      arr[q * 3] = Math.cos(R) * I;
      arr[q * 3 + 1] = h + 4;
      arr[q * 3 + 2] = Math.sin(R) * I;
      arr2[q] = Math.random();
    }
    const bufferGeometry2 = new BufferGeometry();
    bufferGeometry2.setAttribute("position", new Te(arr, 3));
    bufferGeometry2.setAttribute("seed", new Te(arr2, 1));
    const shaderMaterial3 = new ShaderMaterial({
      vertexShader: RN,
      fragmentShader: qN,
      uniforms: { time: { value: 0 }, color: { value: new Vector3(color.r, color.g, color.b) } },
      transparent: true,
      depthWrite: false,
      blending: qa,
    });
    this.mats.push(shaderMaterial3);
    const points = new Points(bufferGeometry2, shaderMaterial3);
    points.frustumCulled = false;
    this.group.add(points);
    this.group.position.set(a.x, a.ground, a.z);
    e.add(this.group);
  }
  setGlow(e) {
    const color = new Color(e);
    for (const mat of this.mats) {
      if (mat.uniforms.color) {
        mat.uniforms.color.value.set(color.r, color.g, color.b);
      }
    }
  }
  update() {
    const e = (performance.now() - this.born) / 1e3;
    for (const mat of this.mats) {
      if (mat.uniforms.time) {
        mat.uniforms.time.value = e;
      }
    }
    this.ring.rotation.y = e * 0.12;
    for (const crystal of this.crystals) {
      crystal.rotation.y = e * 0.9 + crystal.userData.phase;
      crystal.position.y = Rn[0].h + qc + 44 + Math.sin(e * 1.6 + crystal.userData.phase) * 6;
    }
  }
  heightAt(e, a) {
    const o = Math.abs(e - this.x),
      s = Math.abs(a - this.z),
      n = Math.max(o, s, (o + s) * Math.SQRT1_2);
    for (let r = Rn.length - 1; r >= 0; r--) if (n <= Rn[r].apothem) return this.ground + Rn[r].h;
    return null;
  }
  dispose() {
    this.group.removeFromParent();
    this.group.traverse((e) => {
      var a;
      return (a = e.geometry) == null ? undefined : a.dispose();
    });
    for (const mat of this.mats) mat.dispose();
  }
}

export { LN };
