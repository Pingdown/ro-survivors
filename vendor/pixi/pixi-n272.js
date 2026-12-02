import { ff_2 as ff } from "./pixi-n242.js";
import { Az_2 as Az } from "./pixi-n265.js";

function fg(t) {
  var u, m;
  const e = /(^|[^/])@(group|binding)\(\d+\)[^;]+;/g,
    a = /@group\((\d+)\)/,
    o = /@binding\((\d+)\)/,
    s = /var(<[^>]+>)? (\w+)/,
    n = /:\s*([\w<>]+)/,
    r = /struct\s+(\w+)\s*{([^}]+)}/g,
    i = /(\w+)\s*:\s*([\w\<\>]+)/g,
    l = /struct\s+(\w+)/,
    d =
      (u = t.match(e)) == null
        ? void 0
        : u.map((h) => {
            const p = h.match(s),
              f = (p == null ? void 0 : p[1]) ?? "";
            let v;
            return (
              f === "<uniform>" ? (v = "uniform") : f.startsWith("<storage") && (v = "storage"),
              {
                group: parseInt(h.match(a)[1], 10),
                binding: parseInt(h.match(o)[1], 10),
                name: p[2],
                accessMode: v,
                type: h.match(n)[1],
              }
            );
          });
  if (!d) return { groups: [], structs: [] };
  const c =
    ((m = t.match(r)) == null
      ? void 0
      : m
          .map((h) => {
            const p = h.match(l)[1],
              f = h.match(i).reduce((v, g) => {
                const [b, x] = g.split(":");
                return ((v[b.trim()] = x.trim()), v);
              }, {});
            return f ? { name: p, members: f } : null;
          })
          .filter(({ name: h }) => d.some((p) => p.type === h || p.type.includes(`<${h}>`)))) ?? [];
  return { groups: d, structs: c };
}
var lo = ((t) => (
  (t[(t.VERTEX = 1)] = "VERTEX"),
  (t[(t.FRAGMENT = 2)] = "FRAGMENT"),
  (t[(t.COMPUTE = 4)] = "COMPUTE"),
  t
))(lo || {});
function Em(t) {
  return t.endsWith("<u32>") ? "uint" : t.endsWith("<i32>") ? "sint" : "float";
}
function Ez({ groups: t }) {
  const e = [];
  for (let a = 0; a < t.length; a++) {
    const o = t[a];
    (e[o.group] || (e[o.group] = []),
      o.accessMode === "uniform"
        ? e[o.group].push({
            binding: o.binding,
            visibility: lo.VERTEX | lo.FRAGMENT,
            buffer: { type: "uniform" },
          })
        : o.accessMode === "storage"
          ? e[o.group].push({
              binding: o.binding,
              visibility: lo.VERTEX | lo.FRAGMENT,
              buffer: { type: "read-only-storage" },
            })
          : o.type === "sampler"
            ? e[o.group].push({
                binding: o.binding,
                visibility: lo.VERTEX | lo.FRAGMENT,
                sampler: { type: "filtering" },
              })
            : o.type === "sampler_comparison"
              ? e[o.group].push({
                  binding: o.binding,
                  visibility: lo.VERTEX | lo.FRAGMENT,
                  sampler: { type: "comparison" },
                })
              : o.type === "texture_2d" || o.type.startsWith("texture_2d<")
                ? e[o.group].push({
                    binding: o.binding,
                    visibility: lo.VERTEX | lo.FRAGMENT,
                    texture: { sampleType: Em(o.type), viewDimension: "2d", multisampled: !1 },
                  })
                : o.type === "texture_depth_2d"
                  ? e[o.group].push({
                      binding: o.binding,
                      visibility: lo.VERTEX | lo.FRAGMENT,
                      texture: { sampleType: "depth", viewDimension: "2d", multisampled: !1 },
                    })
                  : o.type === "texture_depth_2d_array"
                    ? e[o.group].push({
                        binding: o.binding,
                        visibility: lo.VERTEX | lo.FRAGMENT,
                        texture: { sampleType: "depth", viewDimension: "2d-array", multisampled: !1 },
                      })
                    : o.type === "texture_2d_array" || o.type.startsWith("texture_2d_array<")
                      ? e[o.group].push({
                          binding: o.binding,
                          visibility: lo.VERTEX | lo.FRAGMENT,
                          texture: { sampleType: Em(o.type), viewDimension: "2d-array", multisampled: !1 },
                        })
                      : o.type === "texture_3d" || o.type.startsWith("texture_3d<")
                        ? e[o.group].push({
                            binding: o.binding,
                            visibility: lo.VERTEX | lo.FRAGMENT,
                            texture: { sampleType: Em(o.type), viewDimension: "3d", multisampled: !1 },
                          })
                        : (o.type === "texture_cube" || o.type.startsWith("texture_cube<")) &&
                          e[o.group].push({
                            binding: o.binding,
                            visibility: lo.VERTEX | lo.FRAGMENT,
                            texture: { sampleType: Em(o.type), viewDimension: "cube", multisampled: !1 },
                          }));
  }
  for (let a = 0; a < e.length; a++) e[a] || (e[a] = []);
  return e;
}
function Pz({ groups: t }) {
  const e = [];
  for (let a = 0; a < t.length; a++) {
    const o = t[a];
    (e[o.group] || (e[o.group] = {}), (e[o.group][o.name] = o.binding));
  }
  return e;
}
function kz(t, e) {
  const a = new Set(),
    o = new Set(),
    s = [...t.structs, ...e.structs].filter((r) => (a.has(r.name) ? !1 : (a.add(r.name), !0))),
    n = [...t.groups, ...e.groups].filter((r) => {
      const i = `${r.name}-${r.binding}`;
      return o.has(i) ? !1 : (o.add(i), !0);
    });
  return { structs: s, groups: n };
}
const _c = Object.create(null);
class gf_2 {
  constructor(e) {
    var i, l;
    ((this._layoutKey = 0), (this._attributeLocationsKey = 0));
    const { fragment: a, vertex: o, layout: s, gpuLayout: n, name: r } = e;
    if (((this.name = r), (this.fragment = a), (this.vertex = o), a.source === o.source)) {
      const d = fg(a.source);
      this.structsAndGroups = d;
    } else {
      const d = fg(o.source),
        c = fg(a.source);
      this.structsAndGroups = kz(d, c);
    }
    ((this.layout = s ?? Pz(this.structsAndGroups)),
      (this.gpuLayout = n ?? Ez(this.structsAndGroups)),
      (this.autoAssignGlobalUniforms = ((i = this.layout[0]) == null ? void 0 : i.globalUniforms) !== void 0),
      (this.autoAssignLocalUniforms = ((l = this.layout[1]) == null ? void 0 : l.localUniforms) !== void 0),
      this._generateProgramKey());
  }
  _generateProgramKey() {
    const { vertex: e, fragment: a } = this,
      o = e.source + a.source + e.entryPoint + a.entryPoint;
    this._layoutKey = ff(o, "program");
  }
  get attributeData() {
    return (this._attributeData ?? (this._attributeData = Az(this.vertex)), this._attributeData);
  }
  destroy() {
    ((this.gpuLayout = null),
      (this.layout = null),
      (this.structsAndGroups = null),
      (this.fragment = null),
      (this.vertex = null),
      (_c[this._cacheKey] = null));
  }
  static from(e) {
    const a = `${e.vertex.source}:${e.fragment.source}:${e.fragment.entryPoint}:${e.vertex.entryPoint}`;
    return (_c[a] || ((_c[a] = new gf_2(e)), (_c[a]._cacheKey = a)), _c[a]);
  }
}

export { gf_2 };
