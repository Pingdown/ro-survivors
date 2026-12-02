import { analisar } from './analise.mjs';
import fs from 'fs';
const [arq, ...faixas] = process.argv.slice(2);
const pasta = '/home/claude/m/celular/build';
const ch = analisar(pasta, [arq]);
const c = ch[arq];
for (const f of faixas) { const [a, b] = f.split('-').map(Number);
  for (let i = a; i <= (b ?? a); i++) { const it = c.itens[i]; console.log(i, (it.end - it.start) + 'B', (it.comentario ? '[coment] ' : '') + it.pre + c.src.slice(it.start, Math.min(it.end, it.start + 150)).replace(/\s+/g, ' ')); } console.log('--'); }
