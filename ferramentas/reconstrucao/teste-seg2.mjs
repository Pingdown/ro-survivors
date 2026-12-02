import { analisar } from './analise.mjs';
import { simbolos } from './simbolos.mjs';
import { segmentar } from './segmentar.mjs';
import fs from 'fs';
const pasta = '/home/claude/m/celular/build';
const arqs = fs.readdirSync(pasta).filter(f => f.endsWith('.js'));
const ch = analisar(pasta, arqs); const { sym } = simbolos(ch);
for (const [min, max] of [[4000, 45000], [2500, 25000], [2000, 18000], [1500, 12000]]) {
  let tot = 0; const r = [];
  for (const [arq, faixas] of [['soul_linker-JI7_ZzFw.js', [644, 739, 1178, 1487]], ['main-B5fPZH1M.js', [3, 95]]]) {
    const c = ch[arq]; const iRo = c.itens.findIndex(it => /__roAdmin|function __ro|__roAff/.test(c.src.slice(it.start, it.start + 40)));
    const seg = segmentar(c, sym, { min, max, forcar: [...faixas, iRo - 1] });
    const app = seg.filter(s => arq.startsWith('main') ? s.a > 95 : (s.a > 644 && s.b <= 739) || s.a > 1487);
    tot += app.length; r.push(arq.slice(0, 4) + ':' + app.length);
  }
  console.log(`min ${min} max ${max}: modulos do jogo ${tot} (${r.join(' ')})`);
}
