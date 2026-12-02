// Segunda passada: da nomes legiveis a variaveis locais (dentro de funcoes) dos modulos do jogo,
// so quando ha uma pista clara (chave da desestruturacao, byId("..."), new Classe, a.prop, for..of de lista...).
// Cada troca e checada contra sombreamento/captura com o eslint-scope. Tambem junta "chave: chave" em "chave".
// uso: node nomes-locais.mjs <pasta src> [--teste]
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire('/opt/node-tools/node_modules/');
const acorn = require('acorn');
const prettier = require('prettier');
const { analyze } = await import('/opt/node-tools/node_modules/eslint-scope/lib/index.js');

const RESERV = new Set(('break case catch class const continue debugger default delete do else enum export extends false finally for ' +
  'function if implements import in instanceof interface let new null package private protected public return static super switch ' +
  'this throw true try typeof var void while with yield await arguments eval undefined NaN Infinity then constructor prototype').split(' '));
const valido = n => n && /^[A-Za-z_$][\w$]*$/.test(n) && n.length >= 2 && !RESERV.has(n);
const camel = s => s.replace(/^[^A-Za-z]+/, '').replace(/[-_\s]+(\w)/g, (_, c) => c.toUpperCase());
const deCaixaAlta = n => /^[A-Z0-9_]+$/.test(n) && n.includes('_') ? camel(n.toLowerCase()) : n;
const limpo = n => n && deCaixaAlta(n.replace(/_\d+$/, ''));
const minuscula = n => n[0].toLowerCase() + n.slice(1);
function singular(n) {
  n = limpo(n); if (!n) return null;
  if (/children$/i.test(n)) return n.slice(0, -8) + (n.length > 8 ? 'Child' : 'child');
  if (/ies$/.test(n)) return n.slice(0, -3) + 'y';
  if (/(ss|us|is)$/.test(n) || n.length < 4) return null;
  if (/(ches|shes|xes|sses)$/.test(n)) return n.slice(0, -2);
  if (/s$/.test(n)) return n.slice(0, -1);
  if (/(List|list|Arr|arr)$/.test(n) && n.length > 4) return n.replace(/(List|list|Arr|arr)$/, '');
  return null;
}
const NEW = { Graphics: 'gfx', Image: 'img', Error: 'err', Float32Array: 'arr', Uint8Array: 'bytes', URLSearchParams: 'params', AbortController: 'ctrl' };
const METODO = { querySelector: 'el', querySelectorAll: 'els', getContext: 'ctx', getBoundingClientRect: 'rect', split: 'parts', indexOf: 'idx', findIndex: 'idx', toDataURL: 'dataUrl', match: 'match', exec: 'match', getImageData: 'imageData', closest: 'el' };
const MEMBRO = { length: 'len', size: 'size' };
// nome do "conteudo" de uma expressao (para listas e objetos)
function nomeDe(e) {
  if (!e) return null;
  if (e.type === 'Identifier') return /^[a-zA-Z$_][\w$]?(_\d+)?$/.test(e.name) ? null : limpo(e.name);
  if (e.type === 'MemberExpression' && !e.computed) return limpo(e.property.name);
  if (e.type === 'CallExpression' && e.callee.type === 'MemberExpression' && /^(filter|slice|concat|sort|reverse|flat)$/.test(e.callee.property.name)) return nomeDe(e.callee.object);
  if (e.type === 'CallExpression' && e.callee.type === 'MemberExpression' && e.callee.object.name === 'Object' && /^(values|keys)$/.test(e.callee.property.name)) return e.callee.property.name;
  if (e.type === 'ChainExpression') return nomeDe(e.expression);
  return null;
}
function doValorInicial(init) {
  if (!init) return null;
  if (init.type === 'AwaitExpression') return doValorInicial(init.argument);
  if (init.type === 'ChainExpression') return doValorInicial(init.expression);
  if (init.type === 'LogicalExpression' || init.type === 'ConditionalExpression') return doValorInicial(init.left ?? init.consequent);
  if (init.type === 'NewExpression' && init.callee.type === 'Identifier') {
    const c = init.callee.name.replace(/_\d+$/, '');
    if (/^[A-Z][a-z]\w+$/.test(c)) return NEW[c] ?? minuscula(c.replace(/^Pixi/, ''));
    return null;
  }
  if (init.type === 'MemberExpression' && !init.computed) { const p = init.property.name; return MEMBRO[p] ?? (p.length >= 3 ? p : null); }
  if (init.type !== 'CallExpression') return null;
  const cal = init.callee, a0 = init.arguments[0];
  const texto = a0 && a0.type === 'Literal' && typeof a0.value === 'string' ? a0.value : null;
  if (cal.type === 'Identifier') {
    if (/^byId(_\d+)?$/.test(cal.name) && texto) return camel(texto) + 'El';
    if (cal.name === 'fetch') return 'res';
    const m = /^(get|create|make|build|load|read|pick|new|compute|calc)([A-Z]\w*)$/.exec(cal.name.replace(/_\d+$/, ''));
    return m ? minuscula(m[2]) : null;
  }
  if (cal.type !== 'MemberExpression' || cal.computed) return null;
  const o = cal.object.name, p = cal.property.name;
  if (o === 'document' && p === 'createElement' && texto) return texto === 'a' ? 'link' : texto === 'b' ? 'bold' : camel(texto);
  if (p === 'getElementById' && texto) return camel(texto) + 'El';
  if (o === 'JSON') return p === 'parse' ? 'data' : 'json';
  if (o === 'Object' && /^(keys|values|entries)$/.test(p)) return p;
  if ((o === 'Date' || o === 'performance') && p === 'now') return 'now';
  if (o === 'Math') return p === 'atan2' ? 'angle' : p === 'hypot' ? 'dist' : null;
  if (p === 'json') return 'data';
  if (p === 'find') return singular(nomeDe(cal.object));
  if (METODO[p]) return METODO[p];
  const m = /^(get|create|make|build|load|read|pick|compute)([A-Z]\w*)$/.exec(p);
  return m ? minuscula(m[2]) : null;
}
// pistas pelo uso: v.preventDefault() -> ev, v.classList -> el ...
const USO = [
  [/^(preventDefault|stopPropagation|clientX|clientY|touches|changedTouches|pointerId|deltaY|currentTarget)$/, 'ev'],
  [/^(classList|textContent|innerHTML|appendChild|querySelector|querySelectorAll|dataset|setAttribute|insertAdjacentHTML)$/, 'el'],
  [/^(fillRect|fillStyle|strokeStyle|drawImage|beginPath|fillText|lineWidth|globalAlpha)$/, 'ctx'],
  [/^(addFx|fx3d|groundSprite|hurtPlayer)$/, 'game'],
];

async function processar(arq) {
  const src = fs.readFileSync(arq, 'utf8');
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', ranges: true });
  const sm = analyze(ast, { ecmaVersion: 2022, sourceType: 'module' });
  const pai = new Map();
  (function walk(n, p) {
    pai.set(n, p);
    for (const k in n) { if (k === 'range') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && walk(x, n)); else if (v && typeof v.type === 'string') walk(v, n); }
  })(ast, null);
  const novo = new Map(); // variable -> nome
  const nomeAtual = v => novo.get(v) ?? v.name;
  const nomeRef = r => r.resolved ? nomeAtual(r.resolved) : r.identifier.name;
  const seguro = (S, V, N) => {
    if (S.variables.some(v => v !== V && nomeAtual(v) === N)) return false;
    if (S.through.some(r => nomeRef(r) === N)) return false;
    for (let sc = S.upper; sc; sc = sc.upper) if (sc.variables.some(v => nomeAtual(v) === N)) return false; // sem sombrear nomes de fora (legibilidade)
    for (const r of V.references) for (let sc = r.from; sc && sc !== S; sc = sc.upper) if (sc.variables.some(v => nomeAtual(v) === N)) return false;
    return true;
  };
  const sugerir = (V) => {
    const def = V.defs[0], id = V.identifiers[0];
    if (!def || !id) return null;
    if (def.type === 'CatchClause') return 'err';
    const p = pai.get(id);
    // chave da desestruturacao: {texto: e} ou {texto: e = 1}
    const prop = p?.type === 'Property' ? p : p?.type === 'AssignmentPattern' && pai.get(p)?.type === 'Property' ? pai.get(p) : null;
    if (prop && !prop.computed && prop.key.type === 'Identifier' && (prop.value === id || prop.value === p)) return prop.key.name;
    if (def.type === 'Variable' && def.node.id === id) {
      const decl = pai.get(def.node), laco = pai.get(decl);
      if (laco && (laco.type === 'ForOfStatement') && laco.left === decl) return singular(nomeDe(laco.right)) ?? (nomeDe(laco.right) === 'entries' ? 'entry' : null);
      if (laco && laco.type === 'ForInStatement' && laco.left === decl) return 'key';
      const s = doValorInicial(def.node.init); if (s) return s;
    }
    // [k, v] de Object.entries(...)
    if (p?.type === 'ArrayPattern') {
      const dono = pai.get(p); let lista = null;
      if (def.type === 'Variable' && dono === def.node.id) lista = def.node.init; // const [a,b] = ...
      const laco = pai.get(pai.get(dono));
      if (dono?.type === 'VariableDeclarator' && laco?.type === 'ForOfStatement') lista = laco.right;
      const fn = def.type === 'Parameter' ? def.node : null;
      if (fn && fn.params[0] === p) { const call = pai.get(fn); if (call?.type === 'CallExpression' && call.callee.type === 'MemberExpression') lista = call.callee.object; }
      if (lista?.type === 'CallExpression' && lista.callee.type === 'MemberExpression' && /^entries$/.test(lista.callee.property.name) && p.elements.length === 2)
        return p.elements[0] === id ? 'key' : 'value';
    }
    if (def.type === 'Parameter') {
      const fn = def.node, call = pai.get(fn);
      if (fn.params[0] === id && call?.type === 'CallExpression' && call.arguments[0] === fn && call.callee.type === 'MemberExpression' &&
        /^(map|filter|forEach|find|findIndex|findLast|some|every|flatMap)$/.test(call.callee.property.name)) {
        const s = singular(nomeDe(call.callee.object)); if (s) return s;
      }
    }
    for (const r of V.references) {
      const m = pai.get(r.identifier);
      if (m?.type === 'MemberExpression' && m.object === r.identifier && !m.computed)
        for (const [rx, n] of USO) if (rx.test(m.property.name)) return n;
    }
    return null;
  };
  let trocas = 0;
  for (const S of sm.scopes) {
    if (S.type === 'module' || S.type === 'global' || S.type === 'class' || S.type === 'function-expression-name') continue;
    for (const V of S.variables) {
      if (V.name === 'arguments' || !V.defs.length || V.defs[0].type === 'ClassName' || V.defs[0].type === 'ImportBinding') continue;
      if (!/^[a-zA-Z$_][\w$]?$/.test(V.name)) continue; // so nomes de 1-2 letras (os do minificador)
      const base = sugerir(V); if (!valido(base)) continue;
      for (let k = 1; k < 10; k++) { const N = k === 1 ? base : base + k; if (seguro(S, V, N)) { novo.set(V, N); trocas++; break; } }
    }
  }
  // edicoes
  const edits = [];
  const feito = new Set();
  const finalDe = id => { for (const [V, N] of novo) if (V.identifiers.includes(id) || V.references.some(r => r.identifier === id)) return N; return null; };
  const idNovo = new Map();
  for (const [V, N] of novo) { for (const id of V.identifiers) idNovo.set(id.start, N); for (const r of V.references) idNovo.set(r.identifier.start, N); }
  const nomeFinal = id => idNovo.get(id.start) ?? id.name;
  (function walk(n) {
    if (n.type === 'Property' && !n.computed && !n.method && n.kind === 'init' && n.key.type === 'Identifier') {
      const val = n.value.type === 'AssignmentPattern' ? n.value.left : n.value;
      if (val.type === 'Identifier') {
        const fin = nomeFinal(val);
        if (n.shorthand) { if (fin !== n.key.name) { edits.push([val.start, val.end, `${n.key.name}: ${fin}`]); feito.add(val.start); } }
        else if (fin === n.key.name) { edits.push([n.key.start, val.end, fin]); feito.add(val.start); }
      }
    }
    for (const k in n) { if (k === 'range') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && walk(x)); else if (v && typeof v.type === 'string') walk(v); }
  })(ast);
  for (const [p, N] of idNovo) if (!feito.has(p)) { const end = p + src.slice(p).match(/^[\w$]+/)[0].length; edits.push([p, end, N]); }
  if (!edits.length) return 0;
  edits.sort((a, b) => b[0] - a[0]);
  let out = src;
  for (let i = 0; i < edits.length; i++) {
    const [a, b, t] = edits[i];
    if (i && b > edits[i - 1][0]) throw new Error(`edicoes sobrepostas em ${arq} @${a}`);
    out = out.slice(0, a) + t + out.slice(b);
  }
  out = await prettier.format(out, { parser: 'acorn', printWidth: 110 });
  fs.writeFileSync(arq, out);
  return trocas;
}

const [pasta, flag] = process.argv.slice(2);
if (flag === '--teste') {
  const tmp = fs.mkdtempSync('/tmp/nl-');
  fs.writeFileSync(tmp + '/a.js', 'import{byId}from"./b.js";export function f(t,e){const a=byId("npc-options"),{text:o,apply:s=1}=e,n=t.items.find(i=>i.ok);for(const r of t.monsters)r.hp--;const l=new Map;try{}catch(d){}return{text:o,s,a,n,l,item:9}}export const g=(x)=>{const item=1;return [1].map(c=>c+item)};');
  fs.writeFileSync(tmp + '/b.js', 'export const byId=x=>x;');
  await processar(tmp + '/a.js');
  const r = fs.readFileSync(tmp + '/a.js', 'utf8');
  console.log(r);
  for (const esperado of ['const npcOptionsEl = byId("npc-options")', '{ text, apply = 1 } = e', 'item = t.items.find((item2) => item2.ok)', 'for (const monster of t.monsters) monster.hp--', 'const map = new Map()', 'catch (err)', 'return { text, s: apply, a: npcOptionsEl, n: item, l: map, item: 9 }'])
    if (!r.includes(esperado)) { console.error('FALHOU:', esperado); process.exit(1); }
  const m = await import(tmp + '/a.js'); if (m.f({ items: [{ ok: 1 }], monsters: [{ hp: 2 }] }, { text: 'x' }).text !== 'x') process.exit(1);
  console.log('auto-teste ok');
} else {
  let total = 0, arqs = 0;
  const lista = []; (function ls(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) ls(p); else if (f.endsWith('.js')) lista.push(p); } })(pasta);
  for (const a of lista) { const n = await processar(a); total += n; if (n) arqs++; }
  console.log('variaveis locais renomeadas:', total, 'em', arqs, 'arquivos');
}
