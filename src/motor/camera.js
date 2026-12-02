const CE = new Set();
function dr(t) {
  CE.add(t);
  return t;
}
function JH() {
  for (const t of CE) t.dispose();
}
const AE = (40 * Math.PI) / 180;
const wS = Math.sin(AE);
const MS = Math.cos(AE);
const PX_PER_METER = 60;
const $p = { dist: 1250, pitch: (58 * Math.PI) / 180 };
const EE = { dist: 5 * PX_PER_METER, pitch: (14 * Math.PI) / 180 };
const cameraRig = { yaw: 0, zoom: 0.2, targetYaw: 0, targetZoom: 0.2, rig: null };
function PE(t = cameraRig.zoom) {
  return $p.dist * Math.pow(EE.dist / $p.dist, t);
}
function QH(t = cameraRig.zoom) {
  const e = Math.pow(Math.max(0, Math.min(1, t)), 1.4);
  return $p.pitch + (EE.pitch - $p.pitch) * e;
}
const kE = 45;
const CS = 10;
function TE(t = cameraRig.zoom) {
  const e = Math.max(0, Math.min(1, t / 0.7));
  return CS + (kE - CS) * e * e * (3 - 2 * e);
}
function ZH(t = cameraRig.zoom) {
  const e = (a) => (a * Math.PI) / 360;
  return (PE(t) * Math.tan(e(kE))) / Math.tan(e(TE(t)));
}
function XY(t) {
  const e = 1 - Math.exp(-t * 6);
  cameraRig.yaw += (cameraRig.targetYaw - cameraRig.yaw) * e;
  cameraRig.zoom += (cameraRig.targetZoom - cameraRig.zoom) * e;
  if (Math.abs(cameraRig.targetYaw - cameraRig.yaw) < 1e-4) {
    cameraRig.yaw = cameraRig.targetYaw;
  }
}
function eN(t, e) {
  const a = Math.cos(cameraRig.yaw),
    o = Math.sin(cameraRig.yaw);
  return [t * a - e * o, t * o + e * a];
}
function JY(t, e) {
  const a = Math.cos(cameraRig.yaw),
    o = Math.sin(cameraRig.yaw);
  return [t * a + e * o, -t * o + e * a];
}

export { JH as JH_2, JY, MS as MS_2, PE, PX_PER_METER, QH, TE, XY, ZH, cameraRig, dr, eN, wS as wS_2 };
