// Mostra trechos de uso de simbolos (para decidir nomes). uso: node usos.mjs config.json fila.txt de ate [ctx]
import fs from 'fs';
import { analisar } from './analise.mjs';
import { simbolos } from './simbolos.mjs';
const [cfgArq, filaArq, de = '0', ate = '40', ctx = '70'] = process.argv.slice(2);
const cfg = JSON.parse(fs.readFileSync(cfgArq, 'utf8'));
const ch = analisar(cfg.build, Object.keys(cfg.chunks));
const { sym } = simbolos(ch);
const ids = fs.readFileSync(filaArq, 'utf8').split('\n').slice(+de, +ate).map(l => l.split('\t')[0]);
for (const id of ids) {
  const s = sym.get(id); if (!s) continue;
  const c = ch[s.chunk];
  const vistos = new Set(), trechos = [];
  for (const r of s.refs) {
    if (trechos.length >= 3) break;
    const p = r.start ?? r.id?.start; if (p == null) continue;
    const k = Math.floor(p / 400); if (vistos.has(k)) continue; vistos.add(k);
    trechos.push(ch[r.chunk].src.slice(Math.max(0, p - +ctx), p + +ctx).replace(/\s+/g, ' '));
  }
  console.log(`== ${id} (${s.refs.length})\n   ` + trechos.join('\n   '));
}
