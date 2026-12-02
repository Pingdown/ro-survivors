var __defProp = Object.defineProperty;
var __defNormalProp = (t, e, a) =>
  e in t ? __defProp(t, e, { enumerable: !0, configurable: !0, writable: !0, value: a }) : (t[e] = a);
var __publicField = (t, e, a) => __defNormalProp(t, typeof e != "symbol" ? e + "" : e, a);
(function () {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) o(s);
  new MutationObserver((s) => {
    for (const n of s)
      if (n.type === "childList")
        for (const r of n.addedNodes) r.tagName === "LINK" && r.rel === "modulepreload" && o(r);
  }).observe(document, { childList: !0, subtree: !0 });
  function a(s) {
    const n = {};
    return (
      s.integrity && (n.integrity = s.integrity),
      s.referrerPolicy && (n.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (n.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (n.credentials = "omit")
          : (n.credentials = "same-origin"),
      n
    );
  }
  function o(s) {
    if (s.ep) return;
    s.ep = !0;
    const n = a(s);
    fetch(s.href, n);
  }
})();
const K5 = "modulepreload";
const $5 = function (t, e) {
  return new URL(t, e).href;
};
const a_ = {};
const __vitePreload = function (e, a, o) {
  let s = Promise.resolve();
  if (a && a.length > 0) {
    let r = function (c) {
      return Promise.all(
        c.map((u) =>
          Promise.resolve(u).then(
            (m) => ({ status: "fulfilled", value: m }),
            (m) => ({ status: "rejected", reason: m }),
          ),
        ),
      );
    };
    const i = document.getElementsByTagName("link"),
      l = document.querySelector("meta[property=csp-nonce]"),
      d = (l == null ? void 0 : l.nonce) || (l == null ? void 0 : l.getAttribute("nonce"));
    s = r(
      a.map((c) => {
        if (((c = $5(c, o)), c in a_)) return;
        a_[c] = !0;
        const u = c.endsWith(".css"),
          m = u ? '[rel="stylesheet"]' : "";
        if (!!o)
          for (let f = i.length - 1; f >= 0; f--) {
            const v = i[f];
            if (v.href === c && (!u || v.rel === "stylesheet")) return;
          }
        else if (document.querySelector(`link[href="${c}"]${m}`)) return;
        const p = document.createElement("link");
        if (
          ((p.rel = u ? "stylesheet" : K5),
          u || (p.as = "script"),
          (p.crossOrigin = ""),
          (p.href = c),
          d && p.setAttribute("nonce", d),
          document.head.appendChild(p),
          u)
        )
          return new Promise((f, v) => {
            (p.addEventListener("load", f),
              p.addEventListener("error", () => v(new Error(`Unable to preload CSS for ${c}`))));
          });
      }),
    );
  }
  function n(r) {
    const i = new Event("vite:preloadError", { cancelable: !0 });
    if (((i.payload = r), window.dispatchEvent(i), !i.defaultPrevented)) throw r;
  }
  return s.then((r) => {
    for (const i of r || []) i.status === "rejected" && n(i.reason);
    return e().catch(n);
  });
};

export { __publicField as __publicField_2, __vitePreload };
