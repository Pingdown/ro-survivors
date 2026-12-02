import fs from 'fs'; import path from 'path';
const raiz = process.argv[2], filtro = new RegExp(process.argv[3] || '.');
const arqs = [];
for (const d of ['src/jogo', 'src/nucleo']) for (const f of fs.readdirSync(path.join(raiz, d))) if (/^[nj]\d+\.js$/.test(f)) arqs.push(d + '/' + f);
arqs.sort((a, b) => (a[4] === b[4] ? 0 : a.includes('nucleo') ? -1 : 1) || +a.match(/(\d+)\.js/)[1] - +b.match(/(\d+)\.js/)[1]);
const minif = n => /^[A-Za-z_$][\w$]{0,2}(_\d+)?$/.test(n);
for (const a of arqs.filter(x => filtro.test(x))) {
  const t = fs.readFileSync(path.join(raiz, a), 'utf8'), corpo = t.replace(/^import .*\n/gm, '');
  const decl = [...corpo.matchAll(/^(?:export )?(?:async )?(?:function\*? |class |const |let |var )([\w$]+)/gm)].map(m => m[1]);
  const nomes = decl.filter(n => !minif(n)).slice(0, 6);
  const cls = [...corpo.matchAll(/^class ([\w$]+)(?: extends ([\w$.]+))?/gm)].map(m => m[1] + (m[2] ? '<' + m[2] : '')).slice(0, 3);
  const met = [...new Set([...corpo.matchAll(/^  (?:static |async |get |set )?([a-zA-Z_]\w{3,})\(/gm)].map(m => m[1]))].filter(x => !['constructor', 'update', 'dispose', 'destroy'].includes(x)).slice(0, 6);
  const ids = [...new Set([...corpo.matchAll(/(?:byId|getElementById|querySelector)\(\s*"#?([\w-]+)"/g)].map(m => m[1]))].slice(0, 5);
  let strs = [...new Set([...corpo.matchAll(/\bt(?:_2)?\(\s*"([^"]{6,60})"/g)].map(m => m[1]))].slice(0, 3);
  if (!strs.length) strs = [...new Set([...corpo.matchAll(/"([^"\n]{6,45})"/g)].map(m => m[1]).filter(x => /[a-z]{3}/.test(x) && !/^(position|canvas|mesh|color|function|string|number|object|undefined)$/.test(x)))].slice(0, 4);
  const nl = t.split('\n').length;
  console.log(`${a.replace('src/', '')} ${nl}L ${decl.length}d | ${nomes.join(',')} | ${cls.join(',')}${met.length ? ' :' + met.join(',') : ''} | ${ids.join(',')} | ${strs.map(x => x.slice(0, 45)).join(' / ')}`.slice(0, 330));
}
