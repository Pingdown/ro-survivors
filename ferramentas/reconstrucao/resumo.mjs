// Resumo de cada modulo do jogo (para dar nome as pastas/arquivos).
import fs from 'fs'; import path from 'path';
const raiz = process.argv[2];
const saidaArq = process.argv[3];
const arquivos = [];
const andar = d => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) andar(p); else if (/\/src\/(jogo|nucleo)\/[nj]\d+.*\.js$/.test(p)) arquivos.push(p); } };
andar(path.join(raiz, 'src'));
arquivos.sort();
const minif = n => /^[A-Za-z_$][\w$]{0,2}(_\d+)?$/.test(n);
const linhas = [];
for (const p of arquivos) {
  const t = fs.readFileSync(p, 'utf8');
  const corpo = t.replace(/^import .*$/gm, '');
  const decl = [...corpo.matchAll(/^(?:export )?(?:async )?(?:function\*? |class |const |let |var )([\w$]+)/gm)].map(m => m[1]);
  const nomes = decl.filter(n => !minif(n)).slice(0, 8);
  const classes = [...corpo.matchAll(/^class ([\w$]+)(?: extends ([\w$.]+))?/gm)].map(m => m[1] + (m[2] ? '<' + m[2] : '')).slice(0, 4);
  const ids = [...new Set([...corpo.matchAll(/(?:byId|getElementById|querySelector)\(\s*"#?([\w-]+)"/g)].map(m => m[1]))].slice(0, 8);
  const strs = [...new Set([...corpo.matchAll(/\bt\(\s*"([^"]{6,70})"/g)].map(m => m[1]))].slice(0, 4);
  const strs2 = strs.length ? [] : [...new Set([...corpo.matchAll(/"([^"\n]{8,50}[áéíóúñ][^"\n]{0,30})"/g)].map(m => m[1]))].slice(0, 3);
  const chaves = [...new Set([...corpo.matchAll(/"(ro-survivors[\w.:-]*)"/g)].map(m => m[1]))].slice(0, 3);
  const nl = t.split('\n').length;
  linhas.push(`${path.relative(raiz, p)} | ${nl}L ${decl.length}d | ${nomes.join(',')} | cls:${classes.join(',')} | ids:${ids.join(',')} | "${[...strs, ...strs2].join('" "')}" ${chaves.join(',')}`);
}
fs.writeFileSync(saidaArq, linhas.join('\n'));
console.log(linhas.length, 'modulos');
