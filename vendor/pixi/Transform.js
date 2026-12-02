import { ExtensionType, ObservablePoint, extensions } from "./ObservablePoint.js";
import { Matrix, Point } from "./Point.js";
import { PixiTexture, ct, ds } from "./EMPTY.js";
import { M2_2 as M2, mp } from "./renderGroup.js";
import { Cy_2, Q2, X2, kv_2 as kv } from "./State.js";
import { F__2 as F_ } from "./batch.js";
import { KR_2 as KR, Pu, qs_2 as qs } from "./pixi-n423.js";
import { mq, uq } from "./pixi-n450.js";
import { _q_2 as _q, bf, xq } from "./default.js";
import { KL } from "./graphicsContext-2.js";
import { l_2 } from "./CanvasPool.js";

const b5 = class v5 extends KR {
  constructor(...e) {
    let t = e[0] ?? {};
    (t instanceof Float32Array &&
      (ct(ds, "use new MeshGeometry({ positions, uvs, indices }) instead"),
      (t = { positions: t, uvs: e[1], indices: e[2] })),
      (t = { ...v5.defaultOptions, ...t }));
    const s = t.positions || new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]);
    let n = t.uvs;
    n || (t.positions ? (n = new Float32Array(s.length)) : (n = new Float32Array([0, 0, 1, 0, 1, 1, 0, 1])));
    const o = t.indices || new Uint32Array([0, 1, 2, 0, 2, 3]),
      i = t.shrinkBuffersToFit,
      r = new Pu({
        data: s,
        label: "attribute-mesh-positions",
        shrinkToFit: i,
        usage: qs.VERTEX | qs.COPY_DST,
      }),
      l = new Pu({ data: n, label: "attribute-mesh-uvs", shrinkToFit: i, usage: qs.VERTEX | qs.COPY_DST }),
      c = new Pu({ data: o, label: "index-mesh-buffer", shrinkToFit: i, usage: qs.INDEX | qs.COPY_DST });
    (super({
      attributes: {
        aPosition: { buffer: r, format: "float32x2", stride: 8, offset: 0 },
        aUV: { buffer: l, format: "float32x2", stride: 8, offset: 0 },
      },
      indexBuffer: c,
      topology: t.topology,
    }),
      (this.batchMode = "auto"));
  }
  get positions() {
    return this.attributes.aPosition.buffer.data;
  }
  set positions(e) {
    this.attributes.aPosition.buffer.data = e;
  }
  get uvs() {
    return this.attributes.aUV.buffer.data;
  }
  set uvs(e) {
    this.attributes.aUV.buffer.data = e;
  }
  get indices() {
    return this.indexBuffer.data;
  }
  set indices(e) {
    this.indexBuffer.data = e;
  }
};
b5.defaultOptions = { topology: "triangle-list", shrinkBuffersToFit: !1 };
let w5 = b5;
class Rq {
  constructor() {
    ((this.batcherName = "default"),
      (this.packAsQuad = !1),
      (this.indexOffset = 0),
      (this.attributeOffset = 0),
      (this.roundPixels = 0),
      (this._batcher = null),
      (this._batch = null),
      (this._textureMatrixUpdateId = -1),
      (this._uvUpdateId = -1));
  }
  get blendMode() {
    return this.renderable.groupBlendMode;
  }
  get topology() {
    return this._topology || this.geometry.topology;
  }
  set topology(e) {
    this._topology = e;
  }
  reset() {
    ((this.renderable = null),
      (this.texture = null),
      (this._batcher = null),
      (this._batch = null),
      (this.geometry = null),
      (this._uvUpdateId = -1),
      (this._textureMatrixUpdateId = -1));
  }
  setTexture(e) {
    this.texture !== e && ((this.texture = e), (this._textureMatrixUpdateId = -1));
  }
  get uvs() {
    const t = this.geometry.getBuffer("aUV"),
      s = t.data;
    let n = s;
    const o = this.texture.textureMatrix;
    return (
      o.isSimple ||
        ((n = this._transformedUvs),
        (this._textureMatrixUpdateId !== o._updateID || this._uvUpdateId !== t._updateID) &&
          ((!n || n.length < s.length) && (n = this._transformedUvs = new Float32Array(s.length)),
          (this._textureMatrixUpdateId = o._updateID),
          (this._uvUpdateId = t._updateID),
          o.multiplyUvs(s, n))),
      n
    );
  }
  get positions() {
    return this.geometry.positions;
  }
  get indices() {
    return this.geometry.indices;
  }
  get color() {
    return this.renderable.groupColorAlpha;
  }
  get groupTransform() {
    return this.renderable.groupTransform;
  }
  get attributeSize() {
    return this.geometry.positions.length / 2;
  }
  get indexSize() {
    return this.geometry.indices.length;
  }
}
class Transform {
  constructor({ matrix: e, observer: t } = {}) {
    ((this.dirty = !0),
      (this._matrix = e ?? new Matrix()),
      (this.observer = t),
      (this.position = new ObservablePoint(this, 0, 0)),
      (this.scale = new ObservablePoint(this, 1, 1)),
      (this.pivot = new ObservablePoint(this, 0, 0)),
      (this.skew = new ObservablePoint(this, 0, 0)),
      (this._rotation = 0),
      (this._cx = 1),
      (this._sx = 0),
      (this._cy = 0),
      (this._sy = 1));
  }
  get matrix() {
    const e = this._matrix;
    return (
      this.dirty &&
        ((e.a = this._cx * this.scale.x),
        (e.b = this._sx * this.scale.x),
        (e.c = this._cy * this.scale.y),
        (e.d = this._sy * this.scale.y),
        (e.tx = this.position.x - (this.pivot.x * e.a + this.pivot.y * e.c)),
        (e.ty = this.position.y - (this.pivot.x * e.b + this.pivot.y * e.d)),
        (this.dirty = !1)),
      e
    );
  }
  _onUpdate(e) {
    var t;
    ((this.dirty = !0),
      e === this.skew && this.updateSkew(),
      (t = this.observer) == null || t._onUpdate(this));
  }
  updateSkew() {
    ((this._cx = Math.cos(this._rotation + this.skew.y)),
      (this._sx = Math.sin(this._rotation + this.skew.y)),
      (this._cy = -Math.sin(this._rotation - this.skew.x)),
      (this._sy = Math.cos(this._rotation - this.skew.x)),
      (this.dirty = !0));
  }
  toString() {
    return `[pixi.js/math:Transform position=(${this.position.x}, ${this.position.y}) rotation=${this.rotation} scale=(${this.scale.x}, ${this.scale.y}) skew=(${this.skew.x}, ${this.skew.y}) ]`;
  }
  setFromMatrix(e) {
    (e.decompose(this), (this.dirty = !0));
  }
  get rotation() {
    return this._rotation;
  }
  set rotation(e) {
    this._rotation !== e && ((this._rotation = e), this._onUpdate(this.skew));
  }
}
const np = new Matrix();
const fo = new Matrix();
const In = [new Point(), new Point(), new Point(), new Point()];
class CanvasTilingSpritePipe {
  constructor(e) {
    this._renderer = e;
  }
  validateRenderable(e) {
    return !1;
  }
  addRenderable(e, t) {
    (this._renderer.renderPipes.batch.break(t), t.add(e));
  }
  updateRenderable(e) {}
  execute(e) {
    var L, T;
    const t = this._renderer,
      s = t.canvasContext,
      n = s.activeContext;
    (n.save(), s.setBlendMode(e.groupBlendMode));
    const o = ((L = t.globalUniforms.globalUniformData) == null ? void 0 : L.worldColor) ?? 4294967295,
      i = e.groupColorAlpha,
      r = ((o >>> 24) & 255) / 255,
      l = ((i >>> 24) & 255) / 255,
      c = ((T = t.filter) == null ? void 0 : T.alphaMultiplier) ?? 1,
      u = r * l * c;
    if (u <= 0) {
      n.restore();
      return;
    }
    n.globalAlpha = u;
    const h = o & 16777215,
      m = i & 16777215,
      f = mp(M2(m, h)),
      g = e.texture,
      y = l_2.getTintedPattern(g, f),
      p = e.width,
      b = e.height,
      v = e.groupTransform,
      x = g.source._resolution ?? g.source.resolution ?? 1;
    (fo.copyFrom(e._tileTransform.matrix),
      e.applyAnchorToTexture || fo.translate(-e.anchor.x * p, -e.anchor.y * b));
    const k = fo.tx,
      M = fo.ty;
    (fo.scale(1 / x, 1 / x), (fo.tx = k), (fo.ty = M), np.identity(), np.prepend(fo), np.prepend(v));
    const E = t._roundPixels | e._roundPixels;
    (s.setContextTransform(np, E === 1), (n.fillStyle = y));
    const $ = e.anchor.x * -p,
      C = e.anchor.y * -b;
    (In[0].set($, C), In[1].set($ + p, C), In[2].set($ + p, C + b), In[3].set($, C + b));
    for (let q = 0; q < 4; q++) fo.applyInverse(In[q], In[q]);
    (n.beginPath(), n.moveTo(In[0].x, In[0].y));
    for (let q = 1; q < 4; q++) n.lineTo(In[q].x, In[q].y);
    (n.closePath(), n.fill(), n.restore());
  }
  destroy() {
    this._renderer = null;
  }
}
CanvasTilingSpritePipe.extension = { type: [ExtensionType.CanvasPipes], name: "tilingSprite" };
const fm = {
  name: "local-uniform-bit",
  vertex: {
    header: `

            struct LocalUniforms {
                uTransformMatrix:mat3x3<f32>,
                uColor:vec4<f32>,
                uRound:f32,
            }

            @group(1) @binding(0) var<uniform> localUniforms : LocalUniforms;
        `,
    main: `
            vColor *= localUniforms.uColor;
            modelMatrix *= localUniforms.uTransformMatrix;
        `,
    end: `
            if(localUniforms.uRound == 1)
            {
                vPosition = vec4(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
            }
        `,
  },
};
const gW = { ...fm, vertex: { ...fm.vertex, header: fm.vertex.header.replace("group(1)", "group(2)") } };
const Dq = {
  name: "local-uniform-bit",
  vertex: {
    header: `

            uniform mat3 uTransformMatrix;
            uniform vec4 uColor;
            uniform float uRound;
        `,
    main: `
            vColor *= uColor;
            modelMatrix = uTransformMatrix;
        `,
    end: `
            if(uRound == 1.)
            {
                gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
            }
        `,
  },
};
const Nq = {
  name: "tiling-bit",
  vertex: {
    header: `
            struct TilingUniforms {
                uMapCoord:mat3x3<f32>,
                uClampFrame:vec4<f32>,
                uClampOffset:vec2<f32>,
                uTextureTransform:mat3x3<f32>,
                uSizeAnchor:vec4<f32>
            };

            @group(2) @binding(0) var<uniform> tilingUniforms: TilingUniforms;
            @group(2) @binding(1) var uTexture: texture_2d<f32>;
            @group(2) @binding(2) var uSampler: sampler;
        `,
    main: `
            uv = (tilingUniforms.uTextureTransform * vec3(uv, 1.0)).xy;

            position = (position - tilingUniforms.uSizeAnchor.zw) * tilingUniforms.uSizeAnchor.xy;
        `,
  },
  fragment: {
    header: `
            struct TilingUniforms {
                uMapCoord:mat3x3<f32>,
                uClampFrame:vec4<f32>,
                uClampOffset:vec2<f32>,
                uTextureTransform:mat3x3<f32>,
                uSizeAnchor:vec4<f32>
            };

            @group(2) @binding(0) var<uniform> tilingUniforms: TilingUniforms;
            @group(2) @binding(1) var uTexture: texture_2d<f32>;
            @group(2) @binding(2) var uSampler: sampler;
        `,
    main: `

            var coord = vUV + ceil(tilingUniforms.uClampOffset - vUV);
            coord = (tilingUniforms.uMapCoord * vec3(coord, 1.0)).xy;
            var unclamped = coord;
            coord = clamp(coord, tilingUniforms.uClampFrame.xy, tilingUniforms.uClampFrame.zw);

            var bias = 0.;

            if(unclamped.x == coord.x && unclamped.y == coord.y)
            {
                bias = -32.;
            }

            outColor = textureSampleBias(uTexture, uSampler, coord, bias);
        `,
  },
};
const Oq = {
  name: "tiling-bit",
  vertex: {
    header: `
            uniform mat3 uTextureTransform;
            uniform vec4 uSizeAnchor;

        `,
    main: `
            uv = (uTextureTransform * vec3(aUV, 1.0)).xy;

            position = (position - uSizeAnchor.zw) * uSizeAnchor.xy;
        `,
  },
  fragment: {
    header: `
            uniform sampler2D uTexture;
            uniform mat3 uMapCoord;
            uniform vec4 uClampFrame;
            uniform vec2 uClampOffset;
        `,
    main: `

        vec2 coord = vUV + ceil(uClampOffset - vUV);
        coord = (uMapCoord * vec3(coord, 1.0)).xy;
        vec2 unclamped = coord;
        coord = clamp(coord, uClampFrame.xy, uClampFrame.zw);

        outColor = texture(uTexture, coord, unclamped == coord ? 0.0 : -32.0);// lod-bias very negative to force lod 0

        `,
  },
};
let cy;
let dy;
class Fq extends Cy_2 {
  constructor() {
    (cy ?? (cy = uq({ name: "tiling-sprite-shader", bits: [fm, Nq, _q] })),
      dy ?? (dy = mq({ name: "tiling-sprite-shader", bits: [Dq, Oq, xq] })));
    const e = new X2({
      uMapCoord: { value: new Matrix(), type: "mat3x3<f32>" },
      uClampFrame: { value: new Float32Array([0, 0, 1, 1]), type: "vec4<f32>" },
      uClampOffset: { value: new Float32Array([0, 0]), type: "vec2<f32>" },
      uTextureTransform: { value: new Matrix(), type: "mat3x3<f32>" },
      uSizeAnchor: { value: new Float32Array([100, 100, 0.5, 0.5]), type: "vec4<f32>" },
    });
    super({
      glProgram: dy,
      gpuProgram: cy,
      resources: {
        localUniforms: new X2({
          uTransformMatrix: { value: new Matrix(), type: "mat3x3<f32>" },
          uColor: { value: new Float32Array([1, 1, 1, 1]), type: "vec4<f32>" },
          uRound: { value: 0, type: "f32" },
        }),
        tilingUniforms: e,
        uTexture: PixiTexture.EMPTY.source,
        uSampler: PixiTexture.EMPTY.source.style,
      },
    });
  }
  updateUniforms(e, t, s, n, o, i) {
    const r = this.resources.tilingUniforms,
      l = i.width,
      c = i.height,
      u = i.textureMatrix,
      h = r.uniforms.uTextureTransform;
    (h.set((s.a * l) / e, (s.b * l) / t, (s.c * c) / e, (s.d * c) / t, s.tx / e, s.ty / t),
      h.invert(),
      (r.uniforms.uMapCoord = u.mapCoord),
      (r.uniforms.uClampFrame = u.uClampFrame),
      (r.uniforms.uClampOffset = u.uClampOffset),
      (r.uniforms.uTextureTransform = h),
      (r.uniforms.uSizeAnchor[0] = e),
      (r.uniforms.uSizeAnchor[1] = t),
      (r.uniforms.uSizeAnchor[2] = n),
      (r.uniforms.uSizeAnchor[3] = o),
      i && ((this.resources.uTexture = i.source), (this.resources.uSampler = i.source.style)));
  }
}
class zq extends w5 {
  constructor() {
    super({
      positions: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
      uvs: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
      indices: new Uint32Array([0, 1, 2, 0, 2, 3]),
    });
  }
}
function Hq(a, e) {
  const t = a.anchor.x,
    s = a.anchor.y;
  ((e[0] = -t * a.width),
    (e[1] = -s * a.height),
    (e[2] = (1 - t) * a.width),
    (e[3] = -s * a.height),
    (e[4] = (1 - t) * a.width),
    (e[5] = (1 - s) * a.height),
    (e[6] = -t * a.width),
    (e[7] = (1 - s) * a.height));
}
function Gq(a, e, t, s) {
  let n = 0;
  const o = a.length / e,
    i = s.a,
    r = s.b,
    l = s.c,
    c = s.d,
    u = s.tx,
    h = s.ty;
  for (t *= e; n < o; ) {
    const m = a[t],
      f = a[t + 1];
    ((a[t] = i * m + l * f + u), (a[t + 1] = r * m + c * f + h), (t += e), n++);
  }
}
function Uq(a, e) {
  const t = a.texture,
    s = t.frame.width,
    n = t.frame.height;
  let o = 0,
    i = 0;
  (a.applyAnchorToTexture && ((o = a.anchor.x), (i = a.anchor.y)),
    (e[0] = e[6] = -o),
    (e[2] = e[4] = 1 - o),
    (e[1] = e[3] = -i),
    (e[5] = e[7] = 1 - i));
  const r = a._tileTransform.matrix,
    l = Matrix.shared;
  (l.set(
    (r.a * s) / a.width,
    (r.b * s) / a.height,
    (r.c * n) / a.width,
    (r.d * n) / a.height,
    r.tx / a.width,
    r.ty / a.height,
  ),
    l.invert(),
    Gq(e, 2, 0, l));
}
const gm = new zq();
class Kq {
  constructor() {
    ((this.canBatch = !0),
      (this.geometry = new w5({
        indices: gm.indices.slice(),
        positions: gm.positions.slice(),
        uvs: gm.uvs.slice(),
      })));
  }
  destroy() {
    var e;
    (this.geometry.destroy(), (e = this.shader) == null || e.destroy());
  }
}
class TilingSpritePipe {
  constructor(e) {
    ((this._state = Q2.default2d),
      (this._renderer = e),
      (this._managedTilingSprites = new bf({ renderer: e, type: "renderable", name: "tilingSprite" })));
  }
  validateRenderable(e) {
    const t = this._getTilingSpriteData(e),
      s = t.canBatch;
    this._updateCanBatch(e);
    const n = t.canBatch;
    if (n && n === s) {
      const { batchableMesh: o } = t;
      return !o._batcher.checkAndUpdateTexture(o, e.texture);
    }
    return s !== n;
  }
  addRenderable(e, t) {
    const s = this._renderer.renderPipes.batch;
    this._updateCanBatch(e);
    const n = this._getTilingSpriteData(e),
      { geometry: o, canBatch: i } = n;
    if (i) {
      n.batchableMesh || (n.batchableMesh = new Rq());
      const r = n.batchableMesh;
      (e.didViewUpdate &&
        (this._updateBatchableMesh(e),
        (r.geometry = o),
        (r.renderable = e),
        (r.transform = e.groupTransform),
        r.setTexture(e._texture)),
        (r.roundPixels = this._renderer._roundPixels | e._roundPixels),
        s.addToBatch(r, t));
    } else (s.break(t), n.shader || (n.shader = new Fq()), this.updateRenderable(e), t.add(e));
  }
  execute(e) {
    const t = this._renderer,
      { shader: s } = this._getTilingSpriteData(e);
    s.groups[0] = t.globalUniforms.bindGroup;
    const n = s.resources.localUniforms.uniforms;
    ((n.uTransformMatrix = e.groupTransform),
      (n.uRound = t._roundPixels | e._roundPixels),
      KL(e.groupColorAlpha, n.uColor, 0),
      (this._state.blendMode = F_(e.groupBlendMode, e.texture._source)),
      t.encoder.draw({ geometry: gm, shader: s, state: this._state }));
  }
  updateRenderable(e) {
    const t = this._getTilingSpriteData(e),
      { canBatch: s } = t;
    if (s) {
      const { batchableMesh: n } = t;
      (e.didViewUpdate && this._updateBatchableMesh(e), n._batcher.updateElement(n));
    } else if (e.didViewUpdate) {
      const { shader: n } = t;
      n.updateUniforms(e.width, e.height, e._tileTransform.matrix, e.anchor.x, e.anchor.y, e.texture);
    }
  }
  _getTilingSpriteData(e) {
    return e._gpuData[this._renderer.uid] || this._initTilingSpriteData(e);
  }
  _initTilingSpriteData(e) {
    const t = new Kq();
    return ((t.renderable = e), (e._gpuData[this._renderer.uid] = t), this._managedTilingSprites.add(e), t);
  }
  _updateBatchableMesh(e) {
    const t = this._getTilingSpriteData(e),
      { geometry: s } = t,
      n = e.texture.source.style;
    (n.addressMode !== "repeat" && ((n.addressMode = "repeat"), n.update()),
      Uq(e, s.uvs),
      Hq(e, s.positions));
  }
  destroy() {
    (this._managedTilingSprites.destroy(), (this._renderer = null));
  }
  _updateCanBatch(e) {
    const t = this._getTilingSpriteData(e),
      s = e.texture;
    let n = !0;
    return (
      this._renderer.type === kv.WEBGL && (n = this._renderer.context.supports.nonPowOf2wrapping),
      (t.canBatch = s.textureMatrix.isSimple && (n || s.source.isPowerOfTwo)),
      t.canBatch
    );
  }
}
TilingSpritePipe.extension = {
  type: [ExtensionType.WebGLPipes, ExtensionType.WebGPUPipes],
  name: "tilingSprite",
};
extensions.add(CanvasTilingSpritePipe);
extensions.add(TilingSpritePipe);

export { Dq, Transform, fm, gW };
