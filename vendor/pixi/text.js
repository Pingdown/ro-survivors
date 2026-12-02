import { Wq } from "./pixi-j68.js";
import { ExtensionType, extensions } from "./ObservablePoint.js";
import { Rectangle } from "./Point.js";
import { Ds_2 as Ds, ct, ds, h3, s_, up } from "./EMPTY.js";
import { Fr, qt_2 } from "./pixi-n110.js";
import { P2 } from "./renderGroup.js";
import { Vo } from "./Sprite.js";
import { bf } from "./default.js";
import { R } from "./CanvasPool.js";
import { Dt, Ot, Qt, qt } from "./TextStyle.js";
import { i_2 } from "./getPo2TextureFromSource.js";

function Xq(a, e) {
  let t = a[0] ?? {};
  return (
    (typeof t == "string" || a[1]) &&
      (ct(ds, `use new ${e}({ text: "hi!", style }) instead`), (t = { text: t, style: a[1] })),
    t
  );
}
let lr = null;
let To = null;
function Yq(a, e) {
  (lr ||
    ((lr = Vo.get().createCanvas(256, 128)),
    (To = lr.getContext("2d", { willReadFrequently: !0 })),
    (To.globalCompositeOperation = "copy"),
    (To.globalAlpha = 1)),
    (lr.width < a || lr.height < e) && ((lr.width = s_(a)), (lr.height = s_(e))));
}
function Wk(a, e, t) {
  for (let s = 0, n = 4 * t * e; s < e; ++s, n += 4) if (a[n + 3] !== 0) return !1;
  return !0;
}
function Xk(a, e, t, s, n) {
  const o = 4 * e;
  for (let i = s, r = s * o + 4 * t; i <= n; ++i, r += o) if (a[r + 3] !== 0) return !1;
  return !0;
}
function Jq(...a) {
  let e = a[0];
  e.canvas || (e = { canvas: a[0], resolution: a[1] });
  const { canvas: t } = e,
    s = Math.min(e.resolution ?? 1, 1),
    n = e.width ?? t.width,
    o = e.height ?? t.height;
  let i = e.output;
  if ((Yq(n, o), !To)) throw new TypeError("Failed to get canvas 2D context");
  To.drawImage(t, 0, 0, n, o, 0, 0, n * s, o * s);
  const l = To.getImageData(0, 0, n, o).data;
  let c = 0,
    u = 0,
    h = n - 1,
    m = o - 1;
  for (; u < o && Wk(l, n, u); ) ++u;
  if (u === o) return Rectangle.EMPTY;
  for (; Wk(l, n, m); ) --m;
  for (; Xk(l, n, c, u, m); ) ++c;
  for (; Xk(l, n, h, u, m); ) --h;
  return (
    ++h,
    ++m,
    (To.globalCompositeOperation = "source-over"),
    To.strokeRect(c, u, h - c, m - u),
    (To.globalCompositeOperation = "copy"),
    i ?? (i = new Rectangle()),
    i.set(c / s, u / s, (h - c) / s, (m - u) / s),
    i
  );
}
const Yk = new Rectangle();
function Sl(a) {
  let e = 0;
  for (let t = 0; t < a.length; t++) a.charCodeAt(t) === 32 && e++;
  return e;
}
class Qq {
  getCanvasAndContext(e) {
    const { text: t, style: s, resolution: n = 1 } = e,
      o = s._getFinalPadding(),
      i = qt.measureText(t || " ", s),
      r = Math.ceil(Math.ceil(Math.max(1, i.width) + o * 2) * n),
      l = Math.ceil(Math.ceil(Math.max(1, i.height) + o * 2) * n),
      c = R.getOptimalCanvasAndContext(r, l);
    this._renderTextToCanvas(s, o, n, c, i);
    const u = s.trim
      ? Jq({ canvas: c.canvas, width: r, height: l, resolution: 1, output: Yk })
      : Yk.set(0, 0, r, l);
    return { canvasAndContext: c, frame: u };
  }
  returnCanvasAndContext(e) {
    R.returnCanvasAndContext(e);
  }
  _renderTextToCanvas(e, t, s, n, o) {
    var M, E, $;
    if (o.runsByLine && o.runsByLine.length > 0) {
      this._renderTaggedTextToCanvas(o, e, t, s, n);
      return;
    }
    const { canvas: i, context: r } = n,
      l = Ot(e),
      c = o.lines,
      u = o.lineHeight,
      h = o.lineWidths,
      m = o.maxLineWidth,
      f = o.fontProperties,
      g = i.height;
    if (
      (r.resetTransform(),
      r.scale(s, s),
      (r.textBaseline = e.textBaseline),
      (M = e._stroke) != null && M.width)
    ) {
      const C = e._stroke;
      ((r.lineWidth = C.width), (r.miterLimit = C.miterLimit), (r.lineJoin = C.join), (r.lineCap = C.cap));
    }
    r.font = l;
    let y, p;
    const b = e.dropShadow ? 2 : 1,
      x = (((E = e._stroke) == null ? void 0 : E.width) ?? 0) / 2;
    let k = (u - f.fontSize) / 2;
    u - f.fontSize < 0 && (k = 0);
    for (let C = 0; C < b; ++C) {
      const L = e.dropShadow && C === 0,
        T = L ? Math.ceil(Math.max(1, g) + t * 2) : 0,
        q = T * s;
      if (L) this._setupDropShadow(r, e, s, q);
      else {
        const j = e._gradientBounds,
          N = e._gradientOffset;
        if (j) {
          const D = { width: j.width, height: j.height, lineHeight: j.height, lines: o.lines };
          this._setFillAndStrokeStyles(
            r,
            e,
            D,
            t,
            x,
            (N == null ? void 0 : N.x) ?? 0,
            (N == null ? void 0 : N.y) ?? 0,
          );
        } else
          N
            ? this._setFillAndStrokeStyles(r, e, o, t, x, N.x, N.y)
            : this._setFillAndStrokeStyles(r, e, o, t, x);
        r.shadowColor = "rgba(0,0,0,0)";
      }
      for (let j = 0; j < c.length; j++) {
        ((y = x), (p = x + j * u + f.ascent + k), (y += this._getAlignmentOffset(h[j], m, e.align)));
        let N = 0;
        if (e.align === "justify" && e.wordWrap && j < c.length - 1) {
          const D = Sl(c[j]);
          D > 0 && (N = (m - h[j]) / D);
        }
        (($ = e._stroke) != null && $.width && this._drawLetterSpacing(c[j], e, n, y + t, p + t - T, !0, N),
          e._fill !== void 0 && this._drawLetterSpacing(c[j], e, n, y + t, p + t - T, !1, N));
      }
    }
  }
  _renderTaggedTextToCanvas(e, t, s, n, o) {
    var x, k, M;
    const { canvas: i, context: r } = o,
      { runsByLine: l, lineWidths: c, maxLineWidth: u, lineAscents: h, lineHeights: m, hasDropShadow: f } = e,
      g = i.height;
    (r.resetTransform(), r.scale(n, n), (r.textBaseline = t.textBaseline));
    const y = f ? 2 : 1;
    let p = ((x = t._stroke) == null ? void 0 : x.width) ?? 0;
    for (const E of l)
      for (const $ of E) {
        const C = ((k = $.style._stroke) == null ? void 0 : k.width) ?? 0;
        C > p && (p = C);
      }
    const b = p / 2,
      v = [];
    for (let E = 0; E < l.length; E++) {
      const $ = l[E],
        C = [];
      for (const L of $) {
        const T = Ot(L.style);
        ((r.font = T), C.push({ width: qt._measureText(L.text, L.style.letterSpacing, r), font: T }));
      }
      v.push(C);
    }
    for (let E = 0; E < y; ++E) {
      const $ = f && E === 0,
        C = $ ? Math.ceil(Math.max(1, g) + s * 2) : 0,
        L = C * n;
      $ || (r.shadowColor = "rgba(0,0,0,0)");
      let T = b;
      for (let q = 0; q < l.length; q++) {
        const j = l[q],
          N = c[q],
          D = h[q],
          R = m[q],
          B = v[q];
        let U = b;
        U += this._getAlignmentOffset(N, u, t.align);
        let z = 0;
        if (t.align === "justify" && t.wordWrap && q < l.length - 1) {
          let O = 0;
          for (const A of j) O += Sl(A.text);
          O > 0 && (z = (u - N) / O);
        }
        const Y = T + D;
        let G = U + s;
        for (let O = 0; O < j.length; O++) {
          const A = j[O],
            { width: _, font: F } = B[O];
          if (
            ((r.font = F), (r.textBaseline = A.style.textBaseline), (M = A.style._stroke) != null && M.width)
          ) {
            const J = A.style._stroke;
            if (
              ((r.lineWidth = J.width),
              (r.miterLimit = J.miterLimit),
              (r.lineJoin = J.join),
              (r.lineCap = J.cap),
              $)
            )
              if (A.style.dropShadow) this._setupDropShadow(r, A.style, n, L);
              else {
                const ne = Sl(A.text);
                G += _ + ne * z;
                continue;
              }
            else {
              const ne = qt.measureFont(F),
                oe = A.style.lineHeight || ne.fontSize,
                Ie = { width: _, height: oe, lineHeight: oe, lines: [A.text] };
              r.strokeStyle = Qt(J, r, Ie, s * 2, G - s, T);
            }
            this._drawLetterSpacing(A.text, A.style, o, G, Y + s - C, !0, z);
          }
          const V = Sl(A.text);
          G += _ + V * z;
        }
        G = U + s;
        for (let O = 0; O < j.length; O++) {
          const A = j[O],
            { width: _, font: F } = B[O];
          if (((r.font = F), (r.textBaseline = A.style.textBaseline), A.style._fill !== void 0)) {
            if ($)
              if (A.style.dropShadow) this._setupDropShadow(r, A.style, n, L);
              else {
                const J = Sl(A.text);
                G += _ + J * z;
                continue;
              }
            else {
              const J = qt.measureFont(F),
                ne = A.style.lineHeight || J.fontSize,
                oe = { width: _, height: ne, lineHeight: ne, lines: [A.text] };
              r.fillStyle = Qt(A.style._fill, r, oe, s * 2, G - s, T);
            }
            this._drawLetterSpacing(A.text, A.style, o, G, Y + s - C, !1, z);
          }
          const V = Sl(A.text);
          G += _ + V * z;
        }
        T += R;
      }
    }
  }
  _setFillAndStrokeStyles(e, t, s, n, o, i = 0, r = 0) {
    var l;
    if (
      ((e.fillStyle = t._fill ? Qt(t._fill, e, s, n * 2, i, r) : null), (l = t._stroke) != null && l.width)
    ) {
      const c = o + n * 2;
      e.strokeStyle = Qt(t._stroke, e, s, c, i, r);
    }
  }
  _setupDropShadow(e, t, s, n) {
    ((e.fillStyle = "black"), (e.strokeStyle = "black"));
    const o = t.dropShadow,
      i = o.color,
      r = o.alpha;
    e.shadowColor = Fr.shared.setValue(i).setAlpha(r).toRgbaString();
    const l = o.blur * s,
      c = o.distance * s;
    ((e.shadowBlur = l),
      (e.shadowOffsetX = Math.cos(o.angle) * c),
      (e.shadowOffsetY = Math.sin(o.angle) * c + n));
  }
  _getAlignmentOffset(e, t, s) {
    return s === "right" ? t - e : s === "center" ? (t - e) / 2 : 0;
  }
  _drawLetterSpacing(e, t, s, n, o, i = !1, r = 0) {
    const { context: l } = s,
      c = t.letterSpacing;
    let u = !1;
    if (
      (qt.experimentalLetterSpacingSupported &&
        (qt.experimentalLetterSpacing
          ? ((l.letterSpacing = `${c}px`), (l.textLetterSpacing = `${c}px`), (u = !0))
          : ((l.letterSpacing = "0px"), (l.textLetterSpacing = "0px"))),
      (c === 0 || u) && r === 0)
    ) {
      i ? l.strokeText(e, n, o) : l.fillText(e, n, o);
      return;
    }
    if (r !== 0 && (c === 0 || u)) {
      const y = e.split(" ");
      let p = n;
      const b = l.measureText(" ").width;
      for (let v = 0; v < y.length; v++)
        (i ? l.strokeText(y[v], p, o) : l.fillText(y[v], p, o), (p += l.measureText(y[v]).width + b + r));
      return;
    }
    let h = n;
    const m = qt.graphemeSegmenter(e);
    let f = l.measureText(e).width,
      g = 0;
    for (let y = 0; y < m.length; ++y) {
      const p = m[y];
      i ? l.strokeText(p, h, o) : l.fillText(p, h, o);
      let b = "";
      for (let v = y + 1; v < m.length; ++v) b += m[v];
      ((g = l.measureText(b).width), (h += f - g + c), p === " " && (h += r), (f = g));
    }
  }
}
const oc = new Qq();
let Jk = !1;
function Zq(a) {
  if (Jk) return;
  const e = new up({ scaleMode: a.scaleMode });
  a._resourceId !== e._resourceId &&
    ((Jk = !0),
    qt_2("Text textureStyle: only scaleMode is applied to a text texture, the other fields are ignored"));
}
function e_(a, e) {
  const { texture: t, bounds: s } = a,
    n = e._style._getFinalPadding();
  h3(s, e._anchor, t);
  const o = e._anchor._x * n * 2,
    i = e._anchor._y * n * 2;
  ((s.minX -= n - o), (s.minY -= n - i), (s.maxX -= n - o), (s.maxY -= n - i));
}
class t_ {
  constructor() {
    ((this.batcherName = "default"),
      (this.topology = "triangle-list"),
      (this.attributeSize = 4),
      (this.indexSize = 6),
      (this.packAsQuad = !0),
      (this.roundPixels = 0),
      (this._attributeStart = 0),
      (this._batcher = null),
      (this._batch = null));
  }
  get blendMode() {
    return this.renderable.groupBlendMode;
  }
  get color() {
    return this.renderable.groupColorAlpha;
  }
  reset() {
    ((this.renderable = null),
      (this.texture = null),
      (this._batcher = null),
      (this._batch = null),
      (this.bounds = null));
  }
  destroy() {
    this.reset();
  }
}
class a_ extends t_ {}
class TextPipe {
  constructor(e) {
    ((this._renderer = e),
      e.runners.resolutionChange.add(this),
      e.runners.contextChange.add(this),
      (this._managedTexts = new bf({
        renderer: e,
        type: "renderable",
        onUnload: this.onTextUnload.bind(this),
        name: "canvasText",
      })));
  }
  resolutionChange() {
    for (const e in this._managedTexts.items) {
      const t = this._managedTexts.items[e];
      t != null && t._autoResolution && t.onViewUpdate();
    }
  }
  contextChange() {
    var e;
    for (const t in this._managedTexts.items) (e = this._managedTexts.items[t]) == null || e.unload();
  }
  validateRenderable(e) {
    const t = this._getGpuText(e),
      s = e.styleKey;
    return t.currentKey !== s ? !0 : e._didTextUpdate;
  }
  addRenderable(e, t) {
    const s = this._getGpuText(e);
    if (e._didTextUpdate || s.currentKey !== e.styleKey) {
      const n = e._autoResolution ? this._renderer.resolution : e.resolution;
      ((s.currentKey !== e.styleKey || e._resolution !== n) && this._updateGpuText(e),
        (e._didTextUpdate = !1),
        e_(s, e));
    }
    this._renderer.renderPipes.batch.addToBatch(s, t);
  }
  updateRenderable(e) {
    const t = this._getGpuText(e);
    t._batcher.updateElement(t);
  }
  _updateGpuText(e) {
    const t = this._getGpuText(e);
    (t.texture && this._renderer.canvasText.decreaseReferenceCount(t.currentKey),
      (e._resolution = e._autoResolution ? this._renderer.resolution : e.resolution),
      (t.texture = this._renderer.canvasText.getManagedTexture(e)),
      (t.currentKey = e.styleKey));
  }
  _getGpuText(e) {
    return e._gpuData[this._renderer.uid] || this.initGpuText(e);
  }
  initGpuText(e) {
    const t = new a_();
    return (
      (t.currentKey = "--"),
      (t.renderable = e),
      (t.transform = e.groupTransform),
      (t.bounds = { minX: 0, maxX: 1, minY: 0, maxY: 0 }),
      (t.roundPixels = this._renderer._roundPixels | e._roundPixels),
      (e._gpuData[this._renderer.uid] = t),
      this._managedTexts.add(e),
      t
    );
  }
  onTextUnload(e) {
    const t = e._gpuData[this._renderer.uid];
    if (!t) return;
    const { canvasText: s } = this._renderer;
    s.getReferenceCount(t.currentKey) > 0
      ? s.decreaseReferenceCount(t.currentKey)
      : t.texture && s.returnTexture(t.texture);
  }
  destroy() {
    (this._managedTexts.destroy(), (this._renderer = null));
  }
}
TextPipe.extension = {
  type: [ExtensionType.WebGLPipes, ExtensionType.WebGPUPipes, ExtensionType.CanvasPipes],
  name: "text",
};
class $5 {
  constructor(e, t) {
    ((this._activeTextures = {}), (this._renderer = e), (this._retainCanvasContext = t));
  }
  getTexture(e, t, s, n) {
    (typeof e == "string" &&
      (ct("8.0.0", "CanvasTextSystem.getTexture: Use object TextOptions instead of separate arguments"),
      (e = { text: e, style: s, resolution: t })),
      e.style instanceof Dt || (e.style = new Dt(e.style)),
      typeof e.text != "string" && (e.text = e.text.toString()));
    const { text: o, style: i, textureStyle: r, autoGenerateMipmaps: l } = e,
      c = e.resolution ?? this._renderer.resolution,
      { frame: u, canvasAndContext: h } = oc.getCanvasAndContext({ text: o, style: i, resolution: c }),
      m = i_2(h.canvas, u.width, u.height, c, l, r == null ? void 0 : r.scaleMode);
    if ((i.trim && (u.pad(i.padding), m.frame.copyFrom(u), m.frame.scale(1 / c), m.updateUvs()), i.filters)) {
      const f = this._applyFilters(m, i.filters);
      return (this.returnTexture(m), oc.returnCanvasAndContext(h), f);
    }
    return (
      this._renderer.texture.initSource(m._source),
      this._retainCanvasContext || oc.returnCanvasAndContext(h),
      m
    );
  }
  returnTexture(e) {
    const t = e.source,
      s = t.resource;
    if (this._retainCanvasContext && s != null && s.getContext) {
      const n = s.getContext("2d");
      n && oc.returnCanvasAndContext({ canvas: s, context: n });
    }
    ((t.resource = null),
      (t.uploadMethodId = "unknown"),
      (t.alphaMode = "no-premultiply-alpha"),
      P2.returnTexture(e));
  }
  renderTextToCanvas() {
    ct(
      "8.10.0",
      "CanvasTextSystem.renderTextToCanvas: no longer supported, use CanvasTextSystem.getTexture instead",
    );
  }
  getManagedTexture(e) {
    e._resolution = e._autoResolution ? this._renderer.resolution : e.resolution;
    const t = e.styleKey;
    if (this._activeTextures[t]) return (this._increaseReferenceCount(t), this._activeTextures[t].texture);
    const s = this.getTexture({
      text: e.text,
      style: e.style,
      resolution: e._resolution,
      textureStyle: e.textureStyle,
      autoGenerateMipmaps: e.autoGenerateMipmaps,
    });
    return ((this._activeTextures[t] = { texture: s, usageCount: 1 }), s);
  }
  decreaseReferenceCount(e) {
    const t = this._activeTextures[e];
    t &&
      (t.usageCount--,
      t.usageCount === 0 && (this.returnTexture(t.texture), (this._activeTextures[e] = null)));
  }
  getReferenceCount(e) {
    var t;
    return ((t = this._activeTextures[e]) == null ? void 0 : t.usageCount) ?? 0;
  }
  _increaseReferenceCount(e) {
    this._activeTextures[e].usageCount++;
  }
  _applyFilters(e, t) {
    const s = this._renderer.renderTarget.renderTarget,
      n = this._renderer.filter.generateFilteredTexture({ texture: e, filters: t });
    return (this._renderer.renderTarget.bind({ target: s, clear: !1 }), n);
  }
  destroy() {
    this._renderer = null;
    for (const e in this._activeTextures)
      this._activeTextures[e] && this.returnTexture(this._activeTextures[e].texture);
    this._activeTextures = null;
  }
}
class CanvasTextSystem extends $5 {
  constructor(e) {
    super(e, !0);
  }
}
CanvasTextSystem.extension = { type: [ExtensionType.CanvasSystem], name: "canvasText" };
class CanvasTextSystem_2 extends $5 {
  constructor(e) {
    super(e, !1);
  }
}
CanvasTextSystem_2.extension = {
  type: [ExtensionType.WebGLSystem, ExtensionType.WebGPUSystem],
  name: "canvasText",
};
extensions.add(CanvasTextSystem);
extensions.add(CanvasTextSystem_2);
extensions.add(TextPipe);
class pw extends Wq {
  constructor(...e) {
    const t = Xq(e, "Text");
    (super(t, Dt),
      (this.renderPipeId = "text"),
      t.textureStyle &&
        ((this.textureStyle = t.textureStyle instanceof up ? t.textureStyle : new up(t.textureStyle)),
        Zq(this.textureStyle)),
      (this.autoGenerateMipmaps = t.autoGenerateMipmaps ?? Ds.defaultOptions.autoGenerateMipmaps));
  }
  updateBounds() {
    const e = this._bounds,
      t = this._anchor;
    let s = 0,
      n = 0;
    if (this._style.trim) {
      const { frame: o, canvasAndContext: i } = oc.getCanvasAndContext({
        text: this.text,
        style: this._style,
        resolution: 1,
      });
      (oc.returnCanvasAndContext(i), (s = o.width), (n = o.height));
    } else {
      const o = qt.measureText(this._text, this._style);
      ((s = o.width), (n = o.height));
    }
    ((e.minX = -t._x * s), (e.maxX = e.minX + s), (e.minY = -t._y * n), (e.maxY = e.minY + n));
  }
}

export { pw, t_ };
