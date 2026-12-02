import { analisar } from './analise.mjs';
import { simbolos } from './simbolos.mjs';
import { classificar } from './classificar.mjs';
import fs from 'fs';
const pasta = '/home/claude/m/celular/build';
const arqs = fs.readdirSync(pasta).filter(f => f.endsWith('.js'));
const ch = analisar(pasta, arqs);
const { sym } = simbolos(ch);
for (const arq of ['soul_linker-JI7_ZzFw.js', 'main-B5fPZH1M.js']) {
  const c = ch[arq]; const { cls, lic } = classificar(ch, sym, arq);
  const cont = {}; cls.forEach(x => cont[x] = (cont[x] || 0) + 1);
  console.log(arq, cont, 'licencas', lic);
  // trechos
  const runs = []; let cur = null;
  cls.forEach((x, i) => { if (!cur || cur.x !== x) { cur = { x, a: i, b: i }; runs.push(cur); } else cur.b = i; });
  const linhas = runs.map(r => `${r.x}${r.a}-${r.b}(${((c.itens[r.b].end - c.itens[r.a].start) / 1024).toFixed(1)}K)`);
  console.log('trechos:', runs.length); console.log(linhas.join(' ').slice(0, 3500));
}
