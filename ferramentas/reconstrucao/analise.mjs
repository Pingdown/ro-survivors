// Analise de um jogo compilado pelo Vite/Rollup: declaracoes de topo ("itens"), simbolos, referencias e imports entre chunks.
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire('/opt/node-tools/node_modules/');
const acorn = require('acorn');
const { analyze } = await import('/opt/node-tools/node_modules/eslint-scope/lib/index.js');

export function analisar(pastaBuild, arquivos) {
  const chunks = {};
  for (const arq of arquivos) {
    const src = fs.readFileSync(path.join(pastaBuild, arq), 'utf8');
    const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', ranges: true });
    const sm = analyze(ast, { ecmaVersion: 2022, sourceType: 'module' });
    const mod = sm.scopes.find(s => s.type === 'module');
    const c = { arq, src, ast, sm, mod, itens: [], imports: {}, exports: {}, dinamicos: [] };
    let fimAnterior = 0;
    for (const st of ast.body) {
      const gap = src.slice(fimAnterior, st.start);
      const comentario = /\/\*/.test(gap) ? gap.trim() : '';
      fimAnterior = st.end;
      if (st.type === 'ImportDeclaration') {
        for (const sp of st.specifiers) c.imports[sp.local.name] = { de: st.source.value, nome: sp.type === 'ImportSpecifier' ? sp.imported.name : sp.type === 'ImportDefaultSpecifier' ? 'default' : '*' };
        if (!st.specifiers.length) c.dinamicos.push({ efeito: st.source.value });
        continue;
      }
      if (st.type === 'ExportNamedDeclaration' && !st.declaration) {
        if (st.source) throw new Error('reexport de outro arquivo nao suportado: ' + arq);
        for (const sp of st.specifiers) c.exports[sp.exported.name] = sp.local.name;
        continue;
      }
      if (st.type.startsWith('Export')) throw new Error('export inesperado em ' + arq + ': ' + st.type);
      if (st.type === 'VariableDeclaration' && st.declarations.length > 1) {
        st.declarations.forEach((d, k) => c.itens.push({ start: d.start, end: d.end, pre: st.kind + ' ', pos: ';', comentario: k ? '' : comentario, tipo: st.kind }));
      } else {
        const semi = st.type === 'VariableDeclaration' ? ';' : '';
        // para declaracoes de variavel usamos o declarador (sem o ';' final) para manter o formato
        if (st.type === 'VariableDeclaration') c.itens.push({ start: st.declarations[0].start, end: st.declarations[0].end, pre: st.kind + ' ', pos: ';', comentario, tipo: st.kind });
        else c.itens.push({ start: st.start, end: st.end, pre: '', pos: '', comentario, tipo: st.type });
      }
    }
    c.itens.forEach((it, i) => { it.i = i; it.chunk = arq; });
    c.starts = c.itens.map(it => it.start);
    chunks[arq] = c;
  }
  return chunks;
}

// item que contem a posicao p (busca binaria)
export function itemEm(c, p) {
  let lo = 0, hi = c.itens.length - 1, r = -1;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (c.itens[m].start <= p) { r = m; lo = m + 1; } else hi = m - 1; }
  return r >= 0 && p < c.itens[r].end ? r : -1;
}
