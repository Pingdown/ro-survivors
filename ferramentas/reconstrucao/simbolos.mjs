// Tabela de simbolos do programa inteiro (todos os chunks), resolvendo os imports entre chunks.
import { itemEm } from './analise.mjs';
export function simbolos(chunks) {
  const sym = new Map();   // id -> {id, chunk, nome, item, tipo, refs:[{chunk,start,end,item,write}]}
  const alias = {};        // chunk -> nomeLocal -> {de, nome}
  const norm = (de) => de.replace(/^\.\//, '');
  for (const [arq, c] of Object.entries(chunks)) {
    alias[arq] = {};
    for (const v of c.mod.variables) {
      const d = v.defs[0];
      if (!d) continue;
      if (d.type === 'ImportBinding') { alias[arq][v.name] = { de: norm(c.imports[v.name].de), nome: c.imports[v.name].nome }; continue; }
      sym.set(arq + ':' + v.name, { id: arq + ':' + v.name, chunk: arq, nome: v.name, item: itemEm(c, d.name.start), tipo: d.type === 'Variable' ? d.parent.kind : d.type, refs: [], v });
    }
  }
  const resolver = (arq, nome, n = 0) => {
    const a = alias[arq][nome];
    if (!a) return sym.get(arq + ':' + nome);
    const local = chunks[a.de].exports[a.nome];
    if (!local) throw new Error(`export ${a.nome} nao existe em ${a.de}`);
    return resolver(a.de, local, n + 1);
  };
  const ocorrencias = {}; // chunk -> [{start,end,sym}]
  for (const [arq, c] of Object.entries(chunks)) {
    ocorrencias[arq] = [];
    for (const v of c.mod.variables) {
      if (!v.defs[0]) continue;
      const s = resolver(arq, v.name);
      if (!s) throw new Error('nao resolvi ' + arq + ':' + v.name);
      const ids = new Map();
      for (const id of v.identifiers) if (v.defs[0].type !== 'ImportBinding') ids.set(id.start, { id, write: false, decl: true });
      for (const r of v.references) ids.set(r.identifier.start, { id: r.identifier, write: r.isWrite() && !(v.defs[0].type !== 'ImportBinding' && v.identifiers.includes(r.identifier)), decl: false, from: r.from });
      // class X {...}: dentro do corpo, "X" e uma variavel propria do escopo da classe; precisa do mesmo nome
      if (v.defs[0].type === 'ClassName') {
        const interna = c.sm.acquire(v.defs[0].node)?.set.get(v.name);
        if (interna) for (const r of interna.references) ids.set(r.identifier.start, { id: r.identifier, write: false, decl: false, from: r.from });
      }
      for (const [p, o] of ids) {
        const item = itemEm(c, p);
        if (item < 0) continue; // dentro de import/export
        const oc = { chunk: arq, start: p, end: o.id.end, item, write: o.write, decl: o.decl, from: o.from, sym: s };
        ocorrencias[arq].push(oc);
        s.refs.push(oc);
      }
    }
  }
  return { sym, alias, resolver, ocorrencias };
}
