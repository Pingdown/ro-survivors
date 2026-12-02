import { analisar } from './analise.mjs';
import { simbolos } from './simbolos.mjs';
import { segmentar } from './segmentar.mjs';
import fs from 'fs';
const pasta = '/home/claude/m/celular/build';
const arqs = fs.readdirSync(pasta).filter(f => f.endsWith('.js'));
const ch = analisar(pasta, arqs);
const { sym } = simbolos(ch);
for (const alvo of ['main-B5fPZH1M.js', 'soul_linker-JI7_ZzFw.js']) {
  const c = ch[alvo];
  const forcar = [];
  const iRo = c.itens.findIndex(it => /__roAdmin|function __ro|__roAff/.test(c.src.slice(it.start, it.start + 40)));
  if (iRo > 0) forcar.push(iRo - 1);
  const seg = segmentar(c, sym, { forcar });
  const t = seg.map(s => c.itens[s.b].end - c.itens[s.a].start).sort((a, b) => a - b);
  const q = p => t[Math.floor(p * (t.length - 1))];
  console.log(alvo, 'modulos', seg.length, 'tamanhos min/10/50/90/max', q(0), q(.1), q(.5), q(.9), q(1), '| <4KB:', t.filter(x => x < 4000).length, '>45KB:', t.filter(x => x > 45000).length, '| __ro em', iRo);
  fs.writeFileSync('/home/claude/fonte/seg-' + alvo + '.json', JSON.stringify(seg));
}
