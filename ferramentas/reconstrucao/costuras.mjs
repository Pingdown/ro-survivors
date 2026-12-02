// Procura as "costuras" (fronteiras entre arquivos originais) num chunk: lugares que nenhuma referencia para frente atravessa.
import { analisar } from './analise.mjs';
import { simbolos } from './simbolos.mjs';
import fs from 'fs';
const pasta = '/home/claude/m/celular/build';
const arqs = fs.readdirSync(pasta).filter(f => f.endsWith('.js'));
const ch = analisar(pasta, arqs);
const { sym } = simbolos(ch);
for (const alvo of ['main-B5fPZH1M.js', 'soul_linker-JI7_ZzFw.js']) {
  const c = ch[alvo], n = c.itens.length;
  const fwd = new Int32Array(n + 1);   // diferencas: arestas para frente (u < d) cobrem gaps u..d-1
  const must = new Int32Array(n + 1);  // intervalos que nao podem ser cortados (escritas)
  for (const s of sym.values()) {
    if (s.chunk !== alvo || s.item < 0) continue;
    for (const r of s.refs) {
      if (r.chunk !== alvo || r.item === s.item) continue;
      if (r.item < s.item) { fwd[r.item]++; fwd[s.item]--; }
      if (r.write) { const a = Math.min(r.item, s.item), b = Math.max(r.item, s.item); must[a]++; must[b]--; }
    }
  }
  let f = 0, m = 0, cortes = [];
  for (let k = 0; k < n - 1; k++) { f += fwd[k]; m += must[k]; if (f === 0 && m === 0) cortes.push(k); }
  const tam = []; let ini = 0;
  for (const k of [...cortes, n - 1]) { tam.push(c.itens[k].end - c.itens[ini].start); ini = k + 1; }
  tam.sort((a, b) => a - b);
  const q = p => tam[Math.floor(p * (tam.length - 1))];
  console.log(alvo, 'itens', n, 'costuras', cortes.length, 'trechos', tam.length, 'tamanho (bytes) min/25%/50%/75%/90%/max', q(0), q(.25), q(.5), q(.75), q(.9), q(1));
  fs.writeFileSync('/home/claude/fonte/costuras-' + alvo + '.json', JSON.stringify(cortes));
}
