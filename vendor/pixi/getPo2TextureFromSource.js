import { Bounds } from "./Bounds.js";
import { P2 } from "./renderGroup.js";

const p = new Bounds();
function i_2(r, u, a, o, h = !1, d) {
  const t = p;
  ((t.minX = 0), (t.minY = 0), (t.maxX = (r.width / o) | 0), (t.maxY = (r.height / o) | 0));
  const e = P2.getOptimalTexture({
    width: t.width,
    height: t.height,
    resolution: o,
    autoGenerateMipmaps: h,
    scaleMode: d,
  });
  return (
    (e.source.uploadMethodId = "image"),
    (e.source.resource = r),
    (e.source.alphaMode = "premultiply-alpha-on-upload"),
    (e.frame.width = u / o),
    (e.frame.height = a / o),
    e.source.emit("update", e.source),
    e.updateUvs(),
    e
  );
}

export { i_2 };
