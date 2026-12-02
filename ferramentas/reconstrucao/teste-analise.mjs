import { analisar, itemEm } from './analise.mjs';
import fs from 'fs';
const pasta = '/home/claude/m/celular/build';
const arqs = fs.readdirSync(pasta).filter(f => f.endsWith('.js'));
const t0 = Date.now();
const ch = analisar(pasta, arqs);
for (const a of arqs) {
  const c = ch[a];
  const vars = c.mod.variables;
  const imp = vars.filter(v => v.defs[0]?.type === 'ImportBinding').length;
  let semItem = 0;
  for (const v of vars) if (v.defs[0] && v.defs[0].type !== 'ImportBinding' && itemEm(c, v.defs[0].name.start) < 0) semItem++;
  console.log(a.padEnd(36), 'itens', String(c.itens.length).padStart(5), 'vars', String(vars.length).padStart(5), 'imports', imp, 'exports', Object.keys(c.exports).length, 'decl-fora-de-item', semItem, 'globais', new Set(c.mod.through.map(r => r.identifier.name)).size);
}
console.log('tempo', Date.now() - t0, 'ms');
