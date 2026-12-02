import { ExtensionType } from "./ObservablePoint.js";
import { ct, r3 } from "./EMPTY.js";
import { Is_2 as Is } from "./pixi-n119.js";
import { My } from "./renderGroup.js";
import { LR } from "./PolygoncloseStroke.js";
import { bf, wq } from "./default.js";
import { Gq } from "./pixi-n482.js";

class Uq {
  constructor() {
    ((this.batches = []), (this.geometryData = { vertices: [], uvs: [], indices: [] }));
  }
  reset() {
    (this.batches &&
      this.batches.forEach((e) => {
        Is.return(e);
      }),
      this.graphicsData && Is.return(this.graphicsData),
      (this.isBatchable = !1),
      (this.context = null),
      (this.batches.length = 0),
      (this.geometryData.indices.length = 0),
      (this.geometryData.vertices.length = 0),
      (this.geometryData.uvs.length = 0),
      (this.graphicsData = null));
  }
  destroy() {
    (this.reset(), (this.batches = null), (this.geometryData = null));
  }
}
class Wq {
  constructor() {
    this.instructions = new My();
  }
  init(e) {
    const a = e.maxTextures;
    (this.batcher ? this.batcher._updateMaxTextures(a) : (this.batcher = new wq({ maxTextures: a })),
      this.instructions.reset());
  }
  get geometry() {
    return (
      ct(r3, "GraphicsContextRenderData#geometry is deprecated, please use batcher.geometry instead."),
      this.batcher.geometry
    );
  }
  destroy() {
    (this.batcher.destroy(), this.instructions.destroy(), (this.batcher = null), (this.instructions = null));
  }
}
const GraphicsContextSystem = class Iv {
  constructor(e) {
    ((this._renderer = e),
      (this._managedContexts = new bf({ renderer: e, type: "resource", name: "graphicsContext" })));
  }
  init(e) {
    Iv.defaultOptions.bezierSmoothness =
      (e == null ? void 0 : e.bezierSmoothness) ?? Iv.defaultOptions.bezierSmoothness;
  }
  getContextRenderData(e) {
    return e._gpuData[this._renderer.uid].graphicsData || this._initContextRenderData(e);
  }
  updateGpuContext(e) {
    const a = !!e._gpuData[this._renderer.uid],
      o = e._gpuData[this._renderer.uid] || this._initContext(e);
    if (e.dirty || !a) {
      (a && o.reset(), Gq(e, o));
      const s = e.batchMode;
      (e.customShader || s === "no-batch"
        ? (o.isBatchable = !1)
        : s === "auto"
          ? (o.isBatchable = o.geometryData.vertices.length < 400)
          : (o.isBatchable = !0),
        (e.dirty = !1));
    }
    return o;
  }
  getGpuContext(e) {
    return e._gpuData[this._renderer.uid] || this._initContext(e);
  }
  _initContextRenderData(e) {
    const a = Is.get(Wq, { maxTextures: this._renderer.limits.maxBatchableTextures }),
      o = e._gpuData[this._renderer.uid],
      { batches: s, geometryData: n } = o;
    o.graphicsData = a;
    const r = n.vertices.length,
      i = n.indices.length;
    for (let u = 0; u < s.length; u++) s[u].applyTransform = !1;
    const l = a.batcher;
    (l.ensureAttributeBuffer(r), l.ensureIndexBuffer(i), l.begin());
    for (let u = 0; u < s.length; u++) {
      const m = s[u];
      l.add(m);
    }
    l.finish(a.instructions);
    const d = l.geometry;
    (d.indexBuffer.setDataWithSize(l.indexBuffer, l.indexSize, !0),
      d.buffers[0].setDataWithSize(l.attributeBuffer.float32View, l.attributeSize, !0));
    const c = l.batches;
    for (let u = 0; u < l.batchIndex; u++) {
      const m = c[u];
      m.bindGroup = LR(m.textures.textures, m.textures.count, this._renderer.limits.maxBatchableTextures);
    }
    return a;
  }
  _initContext(e) {
    const a = new Uq();
    return ((a.context = e), (e._gpuData[this._renderer.uid] = a), this._managedContexts.add(e), a);
  }
  destroy() {
    (this._managedContexts.destroy(), (this._renderer = null));
  }
};
GraphicsContextSystem.extension = {
  type: [ExtensionType.WebGLSystem, ExtensionType.WebGPUSystem],
  name: "graphicsContext",
};
GraphicsContextSystem.defaultOptions = { bezierSmoothness: 0.5 };

export { GraphicsContextSystem };
