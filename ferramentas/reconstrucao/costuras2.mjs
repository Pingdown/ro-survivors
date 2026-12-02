import { analisar } from './analise.mjs';
import { simbolos } from './simbolos.mjs';
import fs from 'fs';
const pasta = '/home/claude/m/celular/build';
const arqs = fs.readdirSync(pasta).filter(f => f.endsWith('.js'));
const ch = analisar(pasta, arqs);
const { sym } = simbolos(ch);
for (const alvo of ['main-B5fPZH1M.js', 'soul_linker-JI7_ZzFw.js']) {
  const c = ch[alvo], n = c.itens.length;
  for (const W of [20, 50, 100, 200]) {
    const fwd = new Int32Array(n + 1), must = new Int32Array(n + 1);
    for (const s of sym.values()) {
      if (s.chunk !== alvo || s.item < 0 || s.nome.startsWith('__ro')) continue;
      for (const r of s.refs) {
        if (r.chunk !== alvo || r.item === s.item) continue;
        if (r.item < s.item && s.item - r.item <= W) { fwd[r.item]++; fwd[s.item]--; }
        if (r.write) { const a = Math.min(r.item, s.item), b = Math.max(r.item, s.item); must[a]++; must[b]--; }
      }
    }
    let f = 0, m = 0; const cortes = [];
    for (let k = 0; k < n - 1; k++) { f += fwd[k]; m += must[k]; if (f === 0 && m === 0) cortes.push(k); }
    const tam = []; let ini = 0;
    for (const k of [...cortes, n - 1]) { tam.push(c.itens[k].end - c.itens[ini].start); ini = k + 1; }
    const big = tam.filter(t => t > 60000).length; tam.sort((a, b) => a - b);
    const q = p => tam[Math.floor(p * (tam.length - 1))];
    console.log(alvo.slice(0, 12), 'W', W, 'trechos', tam.length, 'mediana', q(.5), '90%', q(.9), 'max', q(1), '>60KB:', big);
  }
}
