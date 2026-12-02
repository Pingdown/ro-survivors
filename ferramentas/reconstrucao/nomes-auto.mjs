// Nomes automaticos: classes do three.js/pixi (pelos marcadores que as bibliotecas deixam), ajudantes do empacotador,
// e funcoes utilitarias repetidas (mesmo corpo em varios arquivos).
import fs from 'fs';
import { analisar } from './analise.mjs';
import { simbolos } from './simbolos.mjs';
const [build, saida] = process.argv.slice(2);
const arqs = fs.readdirSync(build).filter(f => f.endsWith('.js'));
const ch = analisar(build, arqs);
const { sym } = simbolos(ch);
const nomes = {}; // chunk -> local -> nome
const dar = (s, n, por) => { (nomes[s.chunk] ||= {}); if (!nomes[s.chunk][s.nome]) nomes[s.chunk][s.nome] = n; };
const cont = {};
const pixiClasses = [], threeClasses = [];
for (const s of sym.values()) {
  if (s.item < 0) continue;
  const c = ch[s.chunk], d = s.v.defs[0];
  const node = d.type === 'ClassName' ? d.node : d.type === 'Variable' && d.node.init && d.node.init.type === 'ClassExpression' ? d.node.init : null;
  const txt = node ? c.src.slice(node.start, node.end) : '';
  if (node) {
    // three.js: X.prototype.isY = !0 / this.isY = !0 / this.type = "Y" (no construtor desta classe)
    const ctor = node.body.body.find(m => m.kind === 'constructor');
    const ct = ctor ? c.src.slice(ctor.start, ctor.end) : '';
    const ehThree = s.chunk.startsWith('soul_linker') && s.item >= 740 && s.item <= 1487;
    let m = ehThree ? (/\.prototype\.is([A-Z]\w+)\s*=\s*!0/.exec(ct) || /this\.type\s*=\s*"([A-Z]\w+)"/.exec(ct) || /this\.is([A-Z]\w+)\s*=\s*!0/.exec(ct)) : null;
    // pixi: toString "[pixi.js/math:Point ..." , label padrao, nome de extensao
    let pixi = false;
    if (!m) { m = /toString\(\)\{return`\[pixi\.js(?:\/\w+)?:([A-Z][A-Za-z0-9]*?)[ \]$]/.exec(txt) || /super\(\{\s*label:\s*"([A-Z]\w+)"/.exec(txt); pixi = !!m; }
    if (m) { (pixi ? pixiClasses : threeClasses).push([s, m[1]]); cont.classe = (cont.classe || 0) + 1; continue; }
  }
}
// classes: as do three.js ficam com o nome original; as do pixi que colidem ganham o prefixo Pixi
const nomesThree = new Set(threeClasses.map(x => x[1]));
for (const [s, n] of threeClasses) dar(s, n);
for (const [s, n] of pixiClasses) dar(s, nomesThree.has(n) ? 'Pixi' + n : n);
// extensoes do pixi: X.extension = { type: [...Pipes|System], name: "graphics" }
for (const [arq, c] of Object.entries(ch)) for (const it of c.itens) {
  const t = c.src.slice(it.start, it.end);
  const m = /^([\w$]+)\.extension=\{type:\[?([^\]}]*)\]?,name:"([\w-]+)"/.exec(t);
  if (!m) continue;
  const s = sym.get(arq + ':' + m[1]); if (!s) continue;
  const base = m[3].replace(/(^|-)(\w)/g, (x, y, z) => z.toUpperCase());
  const suf = /Pipes/.test(m[2]) ? 'Pipe' : /System/.test(m[2]) ? 'System' : /Adaptor/.test(m[2]) ? 'Adaptor' : '';
  const gl = /WebGL/.test(m[2]), gpu = /WebGPU/.test(m[2]), cv = /Canvas/.test(m[2]);
  const pre = gl && !gpu && !cv ? 'Gl' : gpu && !gl && !cv ? 'Gpu' : cv && !gl && !gpu ? 'Canvas' : '';
  dar(s, (base.startsWith(pre) ? '' : pre) + base + suf); cont.ext = (cont.ext || 0) + 1;
}
// ajudantes do empacotador e enum/registro de extensoes do pixi
for (const [arq, c] of Object.entries(ch)) for (const it of c.itens) {
  const t = it.pre + c.src.slice(it.start, it.end);
  const m = /^(?:var|const|let) ([\w$]+)=(.*)$/s.exec(t); if (!m) continue;
  const s = sym.get(arq + ':' + m[1]); if (!s) continue;
  const corpo = m[2];
  if (corpo === 'Object.defineProperty') dar(s, '__defProp');
  else if (/^\([\w$,]+\)=>[\w$]+ in [\w$]+\?[\w$]+\([\w$]+,[\w$]+,\{enumerable:!0,configurable:!0,writable:!0,value:[\w$]+\}\)/.test(corpo)) dar(s, '__defNormalProp');
  else if (/^\([\w$,]+\)=>[\w$]+\([\w$]+,typeof [\w$]+!="symbol"\?[\w$]+\+"":[\w$]+,[\w$]+\)$/.test(corpo)) dar(s, '__publicField');
  else if (/^\(\w=>\(\w\.Application="application"/.test(corpo)) dar(s, 'ExtensionType');
  else if (/^\{_addHandlers:\{\},_removeHandlers:\{\}/.test(corpo)) dar(s, 'extensions');
  else if (/^function\(\w,\w,\w\)\{let \w=Promise\.resolve\(\);if\(\w&&\w\.length>0\)/.test(corpo)) dar(s, '__vitePreload');
}
// utilitarios repetidos: normaliza o corpo (nomes de parametros) e agrupa
const UTIL = [
  [/^\((\w)\)=>document\.getElementById\(\1\)$/, 'byId'],
  [/^\((\w)\)=>\1\.replace\(\/\[&<>"\]\/g,/, 'escapeHtml'],
  [/^\((\w)\)=>\1\.replace\(\/\[&<>"'\]\/g,/, 'escapeHtml'],
  [/^\((\w),(\w),(\w)\)=>Math\.max\(\2,Math\.min\(\3,\1\)\)$/, 'clamp'],
  [/^\((\w)\)=>Math\.max\(0,Math\.min\(1,\1\)\)$/, 'clamp01'],
  [/^\((\w),(\w)\)=>Math\.random\(\)\*\(\2-\1\)\+\1$/, 'randomRange'],
  [/^\((\w),(\w),(\w)\)=>\1\+\(\2-\1\)\*\3$/, 'lerp'],
];
for (const [arq, c] of Object.entries(ch)) for (const it of c.itens) {
  const t = c.src.slice(it.start, it.end);
  const m = /^([\w$]+)=(.*)$/s.exec(t); if (!m || !it.pre) continue;
  const s = sym.get(arq + ':' + m[1]); if (!s) continue;
  for (const [rx, n] of UTIL) if (rx.test(m[2].replace(/^(\w)=>/, '($1)=>'))) { dar(s, n); cont[n] = (cont[n] || 0) + 1; }
}
// const {chave: x, ...} = obj  ->  x recebe o nome da chave
for (const [arq, c] of Object.entries(ch)) for (const it of c.itens) {
  const m = /^\{([^{}\[\]]*)\}=[\w$.]+$/s.exec(c.src.slice(it.start, it.end)); if (!m || !it.pre) continue;
  for (const par of m[1].split(',')) {
    const k = /^([\w$]+):([\w$]+)$/.exec(par.trim()); if (!k) continue;
    const s = sym.get(arq + ':' + k[2]); if (s) { dar(s, k[1]); cont.desestruturacao = (cont.desestruturacao || 0) + 1; }
  }
}
fs.writeFileSync(saida, JSON.stringify(nomes, null, 1));
const total = Object.values(nomes).reduce((a, o) => a + Object.keys(o).length, 0);
console.log('nomes automaticos:', total, cont);
console.log('exemplos:', Object.entries(nomes['soul_linker-JI7_ZzFw.js'] || {}).slice(0, 40).map(([a, b]) => a + '=' + b).join(' '));
