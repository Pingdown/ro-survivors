// Classifica cada declaracao: J (jogo), P (pixi.js), T (three.js), R (ajudante do empacotador, usado pelos dois).
// Regra: biblioteca nunca usa codigo do jogo.
export function classificar(ch, sym, arq) {
  const c = ch[arq], n = c.itens.length;
  const txt = i => c.src.slice(c.itens[i].start, c.itens[i].end);
  const cls = new Array(n).fill('?');
  const refsDe = Array.from({ length: n }, () => new Set()); // item -> itens (deste chunk) que ele usa
  const usadoPor = Array.from({ length: n }, () => new Set());
  const externoJogo = new Array(n).fill(false); // usa simbolo de jogo de outro chunk
  for (const s of sym.values()) {
    if (s.item < 0) continue;
    for (const r of s.refs) {
      if (r.chunk !== arq || r.item === s.item && s.chunk === arq) continue;
      if (s.chunk === arq) { refsDe[r.item].add(s.item); usadoPor[s.item].add(r.item); }
    }
  }
  const lic = [...c.src.matchAll(/@license[\s\S]{0,80}Three\.js/g)].map(m => m.index);
  const RX_J = /ro-survivors|"[^"\n]*[áéíóúñ¿¡ãõç][^"\n]*"|`[^`\n]*[áéíóúñ¿¡ãõç][^`\n]*`/;
  const RX_P = /pixi\.js|PixiJS|__PIXI|ExtensionType|\.extension=\{|renderPipes|uploadMethodId|autoGenerateMipmaps|\._renderer\b/;
  const RX_T = /isVector3|isMatrix4|isObject3D|isMaterial|isBufferGeometry|THREE\.|isQuaternion|isColor=!0|isScene|isCamera|isMesh\b|WebGLRenderTarget/;
  for (let i = 0; i < n; i++) { const t = txt(i); if (RX_J.test(t)) cls[i] = 'J'; }
  // fecho do jogo: quem usa algo do jogo e jogo
  let fila = cls.map((x, i) => x === 'J' ? i : -1).filter(i => i >= 0);
  while (fila.length) { const i = fila.pop(); for (const u of usadoPor[i]) if (cls[u] !== 'J') { cls[u] = 'J'; fila.push(u); } }
  // alcance das bibliotecas: o que o codigo marcado usa
  const alcance = (rx) => { const vis = new Uint8Array(n); const f = []; for (let i = 0; i < n; i++) if (cls[i] !== 'J' && rx.test(txt(i))) { vis[i] = 1; f.push(i); }
    while (f.length) { const i = f.pop(); for (const d of refsDe[i]) if (!vis[d] && cls[d] !== 'J') { vis[d] = 1; f.push(d); } } return vis; };
  const P = alcance(RX_P), T = alcance(RX_T);
  // three.js entre as licencas: tudo que nao e jogo
  for (let i = 0; i < n; i++) if (cls[i] !== 'J') cls[i] = P[i] && T[i] ? 'R' : P[i] ? 'P' : T[i] ? 'T' : '?';
  return { cls, lic, refsDe, usadoPor };
}
