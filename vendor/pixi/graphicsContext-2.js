import { ExtensionType, extensions } from "./ObservablePoint.js";
import { Is_2 as Is } from "./pixi-n119.js";
import { My } from "./renderGroup.js";
import { Q2 } from "./State.js";
import { bf, ky } from "./default.js";
import { Ry } from "./pixi-n522.js";

class VL {
  constructor() {
    this.isBatchable = !1;
  }
  reset() {
    ((this.isBatchable = !1),
      (this.context = null),
      this.graphicsData && (this.graphicsData.destroy(), (this.graphicsData = null)));
  }
  destroy() {
    this.reset();
  }
}
class UL {
  constructor() {
    this.instructions = new My();
  }
  init() {
    this.instructions.reset();
  }
  destroy() {
    (this.instructions.destroy(), (this.instructions = null));
  }
}
const CanvasGraphicsContextSystem = class Ov {
  constructor(e) {
    ((this._renderer = e),
      (this._managedContexts = new bf({ renderer: e, type: "resource", name: "graphicsContext" })));
  }
  init(e) {
    Ov.defaultOptions.bezierSmoothness =
      (e == null ? void 0 : e.bezierSmoothness) ?? Ov.defaultOptions.bezierSmoothness;
  }
  getContextRenderData(e) {
    return this.getGpuContext(e).graphicsData || this._initContextRenderData(e);
  }
  updateGpuContext(e) {
    const a = e._gpuData,
      o = !!a[this._renderer.uid],
      s = a[this._renderer.uid] || this._initContext(e);
    return ((e.dirty || !o) && (o && s.reset(), (s.isBatchable = !1), (e.dirty = !1)), s);
  }
  getGpuContext(e) {
    return e._gpuData[this._renderer.uid] || this._initContext(e);
  }
  _initContextRenderData(e) {
    const a = new UL(),
      o = this.getGpuContext(e);
    return ((o.graphicsData = a), a.init(), a);
  }
  _initContext(e) {
    const a = new VL();
    return ((a.context = e), (e._gpuData[this._renderer.uid] = a), this._managedContexts.add(e), a);
  }
  destroy() {
    (this._managedContexts.destroy(), (this._renderer = null));
  }
};
CanvasGraphicsContextSystem.extension = { type: [ExtensionType.CanvasSystem], name: "graphicsContext" };
CanvasGraphicsContextSystem.defaultOptions = { bezierSmoothness: 0.5 };
let WL = CanvasGraphicsContextSystem;
class CanvasGraphicsPipe {
  constructor(e, a) {
    ((this.state = Q2.for2d()),
      (this.renderer = e),
      (this._adaptor = a),
      this.renderer.runners.contextChange.add(this),
      (this._managedGraphics = new bf({ renderer: e, type: "renderable", priority: -1, name: "graphics" })));
  }
  contextChange() {
    this._adaptor.contextChange(this.renderer);
  }
  validateRenderable(e) {
    return !1;
  }
  addRenderable(e, a) {
    (this._managedGraphics.add(e), this.renderer.renderPipes.batch.break(a), a.add(e));
  }
  updateRenderable(e) {}
  execute(e) {
    e.isRenderable && this._adaptor.execute(this, e);
  }
  destroy() {
    (this._managedGraphics.destroy(),
      (this.renderer = null),
      this._adaptor.destroy(),
      (this._adaptor = null));
  }
}
CanvasGraphicsPipe.extension = { type: [ExtensionType.CanvasPipes], name: "graphics" };
function KL(t, e, a) {
  const o = ((t >> 24) & 255) / 255;
  ((e[a++] = ((t & 255) / 255) * o),
    (e[a++] = (((t >> 8) & 255) / 255) * o),
    (e[a++] = (((t >> 16) & 255) / 255) * o),
    (e[a++] = o));
}
class $L {
  constructor() {
    ((this.batches = []), (this.batched = !1));
  }
  destroy() {
    (this.batches.forEach((e) => {
      Is.return(e);
    }),
      (this.batches.length = 0));
  }
}
class GraphicsPipe {
  constructor(e, a) {
    ((this.state = Q2.for2d()),
      (this.renderer = e),
      (this._adaptor = a),
      this.renderer.runners.contextChange.add(this),
      (this._managedGraphics = new bf({ renderer: e, type: "renderable", priority: -1, name: "graphics" })));
  }
  contextChange() {
    this._adaptor.contextChange(this.renderer);
  }
  validateRenderable(e) {
    const a = e.context,
      o = !!e._gpuData,
      n = this.renderer.graphicsContext.updateGpuContext(a);
    return !!(n.isBatchable || o !== n.isBatchable);
  }
  addRenderable(e, a) {
    const s = this.renderer.graphicsContext.updateGpuContext(e.context);
    ((e.didViewUpdate || !e._gpuData[this.renderer.uid]) && this._rebuild(e),
      s.isBatchable ? this._addToBatcher(e, a) : (this.renderer.renderPipes.batch.break(a), a.add(e)));
  }
  updateRenderable(e) {
    const o = this._getGpuDataForRenderable(e).batches;
    for (let s = 0; s < o.length; s++) {
      const n = o[s];
      n._batcher.updateElement(n);
    }
  }
  execute(e) {
    if (!e.isRenderable) return;
    const a = this.renderer,
      o = e.context;
    if (!a.graphicsContext.getGpuContext(o).batches.length) return;
    const n = o.customShader || this._adaptor.shader;
    this.state.blendMode = e.groupBlendMode;
    const r = n.resources.localUniforms.uniforms;
    ((r.uTransformMatrix = e.groupTransform),
      (r.uRound = a._roundPixels | e._roundPixels),
      KL(e.groupColorAlpha, r.uColor, 0),
      this._adaptor.execute(this, e));
  }
  _rebuild(e) {
    const a = this._getGpuDataForRenderable(e),
      s = this.renderer.graphicsContext.updateGpuContext(e.context);
    (a.destroy(), s.isBatchable && this._updateBatchesForRenderable(e, a));
  }
  _addToBatcher(e, a) {
    const o = this.renderer.renderPipes.batch,
      s = this._getGpuDataForRenderable(e).batches;
    for (let n = 0; n < s.length; n++) {
      const r = s[n];
      o.addToBatch(r, a);
    }
  }
  _getGpuDataForRenderable(e) {
    return e._gpuData[this.renderer.uid] || this._initGpuDataForRenderable(e);
  }
  _initGpuDataForRenderable(e) {
    const a = new $L();
    return ((e._gpuData[this.renderer.uid] = a), this._managedGraphics.add(e), a);
  }
  _updateBatchesForRenderable(e, a) {
    const o = e.context,
      n = this.renderer.graphicsContext.getGpuContext(o),
      r = this.renderer._roundPixels | e._roundPixels;
    a.batches = n.batches.map((i) => {
      const l = Is.get(ky);
      return (i.copyTo(l), (l.renderable = e), (l.roundPixels = r), l);
    });
  }
  destroy() {
    (this._managedGraphics.destroy(),
      (this.renderer = null),
      this._adaptor.destroy(),
      (this._adaptor = null),
      (this.state = null));
  }
}
GraphicsPipe.extension = { type: [ExtensionType.WebGLPipes, ExtensionType.WebGPUPipes], name: "graphics" };
extensions.add(CanvasGraphicsPipe);
extensions.add(GraphicsPipe);
extensions.add(WL);
extensions.add(Ry);

export { KL };
