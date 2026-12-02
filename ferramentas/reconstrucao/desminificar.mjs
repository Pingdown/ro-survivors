// Desfaz atalhos do minificador nos modulos do jogo (so mudancas de forma, mesmo comportamento):
//   a(), b(), c();         -> a(); b(); c();
//   x && f();  x || f();   -> if (x) { f(); }   if (!x) { f(); }
//   x ? f() : g();         -> if (x) { f(); } else { g(); }
//   return (a(), b);       -> a(); return b;
//   !0 / !1 / void 0       -> true / false / undefined
// uso: node desminificar.mjs <pasta src> | --teste
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire('/opt/node-tools/node_modules/');
const acorn = require('acorn');
const prettier = require('prettier');

const LISTA = new Set(['Program', 'BlockStatement', 'StaticBlock']); // pais onde cabem varias instrucoes sem chaves
const SIMPLES = new Set(['Identifier', 'MemberExpression', 'Literal', 'CallExpression', 'ThisExpression']);
const INVERSO = { '==': '!=', '!=': '==', '===': '!==', '!==': '===' };

function passada(src) {
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module' });
  const txt = n => src.slice(n.start, n.end);
  const par = n => (SIMPLES.has(n.type) ? txt(n) : `(${txt(n)})`);
  const expr = e => { const t = txt(e); return /^(\{|function\b|class\b|let\s*\[|async\s+function\b)/.test(t) ? `(${t});` : t + ';'; };
  const cond = (e, neg) => {
    if (!neg) return txt(e);
    if (e.type === 'UnaryExpression' && e.operator === '!') return txt(e.argument);
    if (e.type === 'BinaryExpression' && INVERSO[e.operator]) return `${par(e.left)} ${INVERSO[e.operator]} ${par(e.right)}`;
    return `!(${txt(e)})`;
  };
  const bloco = l => `{ ${l.join(' ')} }`;
  const stmts = e => {
    if (e.type === 'SequenceExpression') return e.expressions.flatMap(stmts);
    if (e.type === 'LogicalExpression' && (e.operator === '&&' || e.operator === '||')) return [`if (${cond(e.left, e.operator === '||')}) ${bloco(stmts(e.right))}`];
    if (e.type === 'ConditionalExpression') return [`if (${txt(e.test)}) ${bloco(stmts(e.consequent))} else ${bloco(stmts(e.alternate))}`];
    return [expr(e)];
  };
  const edits = [];
  (function walk(n, pai) {
    if (n.type === 'ExpressionStatement' && !n.directive) {
      const e = n.expression;
      if (e.type === 'SequenceExpression' || (e.type === 'LogicalExpression' && e.operator !== '??') || e.type === 'ConditionalExpression') {
        const l = stmts(e);
        const solto = LISTA.has(pai.type) || pai.type === 'SwitchCase' || (pai.type === 'IfStatement' && pai.alternate === n && l.length === 1); // else if
        edits.push([n.start, n.end, solto ? l.join(' ') : bloco(l)]);
        return;
      }
    }
    if (n.type === 'ReturnStatement' && n.argument?.type === 'SequenceExpression') {
      const ex = n.argument.expressions;
      const l = [...ex.slice(0, -1).flatMap(stmts), `return ${txt(ex.at(-1))};`];
      edits.push([n.start, n.end, LISTA.has(pai.type) || pai.type === 'SwitchCase' ? l.join(' ') : bloco(l)]);
      return;
    }
    if (n.type === 'UnaryExpression' && n.operator === '!' && n.argument.type === 'Literal' && (n.argument.value === 0 || n.argument.value === 1)) {
      edits.push([n.start, n.end, n.argument.value === 0 ? 'true' : 'false']); return;
    }
    if (n.type === 'UnaryExpression' && n.operator === 'void' && n.argument.type === 'Literal' && n.argument.value === 0) { edits.push([n.start, n.end, 'undefined']); return; }
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && walk(x, n)); else if (v && typeof v.type === 'string' && k !== 'loc') walk(v, n); }
  })(ast, null);
  edits.sort((a, b) => b[0] - a[0]);
  let out = src;
  for (const [a, b, t] of edits) out = out.slice(0, a) + t + out.slice(b);
  return [out, edits.length];
}

async function processar(arq) {
  let src = fs.readFileSync(arq, 'utf8');
  if (/\bundefined\s*[=,;)]/.test(src.replace(/=== undefined|!== undefined|== undefined|!= undefined/g, '')) && /(let|var|const|function)\s+undefined\b/.test(src)) throw new Error('undefined redefinido em ' + arq);
  let total = 0;
  for (let i = 0; i < 12; i++) { const [o, n] = passada(src); src = o; total += n; if (!n) break; }
  if (total) fs.writeFileSync(arq, await prettier.format(src, { parser: 'acorn', printWidth: 110 }));
  return total;
}

const [pasta] = process.argv.slice(2);
if (pasta === '--teste') {
  const tmp = fs.mkdtempSync('/tmp/dm-') + '/a.js';
  const casos = 'export function f(x,y,o){const r=[];if(x)r.push(1),r.push(2);else y&&r.push(3);for(const v of[1,2])v>1?r.push(v):(r.push(-v),r.push(0));(o=y)==null||r.push(o);x||r.push(!0,!1,void 0);switch(x){case 1:r.push(7),r.push(8)}return r.push(9),(function(){r.push(5)})(),r}';
  fs.writeFileSync(tmp, casos);
  const antes = await import(tmp + '?a');
  await processar(tmp);
  const depois = await import(tmp + '?b');
  console.log(fs.readFileSync(tmp, 'utf8'));
  for (const args of [[1, 0], [0, 1], [0, 0], [1, 1]]) {
    const a = JSON.stringify(antes.f(...args)), b = JSON.stringify(depois.f(...args));
    if (a !== b) { console.error('FALHOU', args, a, b); process.exit(1); }
  }
  if (/\(\(|, r\.push/.test(fs.readFileSync(tmp, 'utf8').replace(/\(\(o = y\)|\(\(\) =>|\(function/g, ''))) { console.error('sobrou virgula'); process.exit(1); }
  console.log('auto-teste ok');
} else {
  const lista = []; (function ls(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) ls(p); else if (f.endsWith('.js')) lista.push(p); } })(pasta);
  let t = 0; for (const a of lista) t += await processar(a);
  console.log('trocas de forma:', t, 'em', lista.length, 'arquivos');
}
