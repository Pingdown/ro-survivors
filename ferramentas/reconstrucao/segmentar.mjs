// Divide main e soul_linker em modulos (trechos continuos de declaracoes).
// Costura = ponto que nenhuma referencia para frente (de ate W declaracoes) nem escrita em variavel atravessa.
// Depois junta trechos vizinhos muito ligados, e os pequenos demais, ate tamanhos razoaveis.
export function segmentar(c, sym, { W = 100, perto = 30, min = 4000, max = 45000, forcar = [] } = {}) {
  const n = c.itens.length, alvo = c.arq;
  const fwd = new Int32Array(n + 1), must = new Int32Array(n + 1), afin = new Float64Array(n + 1);
  for (const s of sym.values()) {
    if (s.chunk !== alvo || s.item < 0) continue;
    const especial = s.nome.startsWith('__ro');
    for (const r of s.refs) {
      if (r.chunk !== alvo || r.item === s.item) continue;
      const a = Math.min(r.item, s.item), b = Math.max(r.item, s.item);
      if (!especial && r.item < s.item && s.item - r.item <= W) { fwd[a]++; fwd[b]--; }
      if (r.write) { must[a]++; must[b]--; }
      if (b - a <= perto) { afin[a] += 1; afin[b] -= 1; }
    }
  }
  const costura = new Uint8Array(n), afinidade = new Float64Array(n);
  let f = 0, m = 0, af = 0;
  for (let k = 0; k < n - 1; k++) { f += fwd[k]; m += must[k]; af += afin[k]; costura[k] = f === 0 && m === 0 ? 1 : 0; afinidade[k] = af; }
  for (const k of forcar) costura[k] = 1;
  // trechos iniciais
  let seg = []; let ini = 0;
  for (let k = 0; k < n; k++) if (k === n - 1 || costura[k]) { seg.push({ a: ini, b: k }); ini = k + 1; }
  const tam = s => c.itens[s.b].end - c.itens[s.a].start;
  const travado = new Set(forcar);
  // 1) junta vizinhos bem ligados (afinidade alta na costura) enquanto couber
  const juntar = (cond) => {
    let mudou = true;
    while (mudou) {
      mudou = false; const novo = [seg[0]];
      for (let i = 1; i < seg.length; i++) {
        const p = novo[novo.length - 1], s = seg[i], k = p.b;
        if (!travado.has(k) && tam(p) + tam(s) <= max && cond(p, s, afinidade[k])) { p.b = s.b; mudou = true; } else novo.push(s);
      }
      seg = novo;
    }
  };
  juntar((p, s, a) => a >= 3);
  // 2) pequenos: junta com o vizinho de maior afinidade
  for (let rodada = 0; rodada < 20; rodada++) {
    let mudou = false;
    for (let i = 0; i < seg.length; i++) {
      const s = seg[i]; if (tam(s) >= min) continue;
      const ant = seg[i - 1], prox = seg[i + 1];
      const aA = ant && !travado.has(ant.b) && tam(ant) + tam(s) <= max ? afinidade[ant.b] : -1;
      const aP = prox && !travado.has(s.b) && tam(prox) + tam(s) <= max ? afinidade[s.b] : -1;
      if (aA < 0 && aP < 0) continue;
      if (aA >= aP) { ant.b = s.b; seg.splice(i, 1); } else { s.b = prox.b; seg.splice(i + 1, 1); }
      mudou = true; i--;
    }
    if (!mudou) break;
  }
  return seg;
}
