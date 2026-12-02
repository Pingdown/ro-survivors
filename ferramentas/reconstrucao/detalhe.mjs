import fs from 'fs';
const raiz = '/home/claude/fonte/projeto/';
for (const m of process.argv.slice(2)) {
  const p = raiz + (m.startsWith('j') ? 'src/jogo/' : 'src/nucleo/') + m + '.js';
  const t = fs.readFileSync(p, 'utf8');
  const corpo = t.replace(/^import .*\n/gm, '');
  const decl = [...corpo.matchAll(/^(?:export )?(?:async )?(?:function\*? |class |const |let |var )([\w$]+)/gm)].map(m => m[1]);
  const metodos = [...new Set([...corpo.matchAll(/^  (?:static |async |get |set )?([a-zA-Z_]\w{2,})\(/gm)].map(m => m[1]))].slice(0, 25);
  const props = Object.entries([...corpo.matchAll(/this\.([a-zA-Z_]\w{2,})\s*=/g)].reduce((o, m) => (o[m[1]] = (o[m[1]] || 0) + 1, o), {})).sort((a, b) => b[1] - a[1]).slice(0, 15).map(x => x[0]);
  const strs = [...new Set([...corpo.matchAll(/"([a-zA-Z_][\w ./:-]{3,40})"/g)].map(m => m[1]))].slice(0, 15);
  console.log(`== ${m} decl(${decl.length}): ${decl.slice(0, 14).join(' ')}\n   metodos: ${metodos.join(' ')}\n   this.: ${props.join(' ')}\n   strings: ${strs.join(' | ')}`);
}
