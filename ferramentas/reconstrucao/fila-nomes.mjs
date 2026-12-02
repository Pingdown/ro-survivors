// Lista os simbolos do jogo (src/) que ainda tem nome curto, ordenados por quantas vezes sao usados, com um trecho da definicao.
import fs from 'fs';
import { analisar } from './analise.mjs';
import { simbolos } from './simbolos.mjs';
const [cfgArq, saidaArq, n = '200', pular = '0'] = process.argv.slice(2);
const cfg = JSON.parse(fs.readFileSync(cfgArq, 'utf8'));
const arqs = Object.keys(cfg.chunks);
const ch = analisar(cfg.build, arqs);
const { sym } = simbolos(ch);
const nomes = JSON.parse(fs.readFileSync(cfg.saida + '/.nomes.json', 'utf8'));
const minif = n => /^[A-Za-z_$][\w$]{0,2}(_\d+)?$/.test(n);
const modulo = (s) => { const k = cfg.chunks[s.chunk]; const ms = k.modulos || [{ a: 0, b: 1e9, caminho: k.caminho }]; return ms.find(m => s.item >= m.a && s.item <= m.b).caminho; };
const fila = [];
for (const s of sym.values()) {
  if (s.item < 0) continue;
  const fin = nomes[s.id]; if (!fin || !minif(fin)) continue;
  const cam = modulo(s); if (!cam.startsWith('src/')) continue;
  const c = ch[s.chunk], it = c.itens[s.item];
  const def = (it.pre + c.src.slice(it.start, it.end)).replace(/\s+/g, ' ');
  fila.push({ id: s.id, fin, refs: s.refs.length, cam, def: def.slice(0, 230) });
}
fila.sort((a, b) => b.refs - a.refs);
console.log('simbolos do jogo com nome curto:', fila.length, '| usados 20+ vezes:', fila.filter(x => x.refs >= 20).length, '| 5+:', fila.filter(x => x.refs >= 5).length);
const fatia = fila.slice(+pular, +pular + +n);
fs.writeFileSync(saidaArq, fatia.map(x => `${x.id}\t${x.refs}\t${x.cam.replace('src/', '')}\t${x.def}`).join('\n'));
