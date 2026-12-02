// Monta a raiz do projeto: paginas HTML apontando para o codigo-fonte, CSS em estilos/, arquivos estaticos.
// Uso: node montar-raiz.mjs <jogo compilado> <projeto> [--link]  (--link: liga as pastas grandes em vez de copiar)
import fs from 'fs';
import path from 'path';
const [jogo, proj, modo] = process.argv.slice(2);
const css = fs.readdirSync(path.join(jogo, 'build')).find(f => f.endsWith('.css'));
fs.mkdirSync(path.join(proj, 'estilos'), { recursive: true });
fs.copyFileSync(path.join(jogo, 'build', css), path.join(proj, 'estilos', 'jogo.css'));
const trocar = (s, a, b) => { if (!s.includes(a)) throw new Error('nao achei: ' + a.slice(0, 80)); return s.replace(a, b); };
let index = fs.readFileSync(path.join(jogo, 'index.html'), 'utf8');
index = index.replace(/\s*<link rel="modulepreload"[^>]*>/g, '');
index = trocar(index, `href="./build/${css}"`, 'href="./estilos/jogo.css"');
index = index.replace(/<script type="module" crossorigin src="\.\/build\/main-[\w]+\.js"><\/script>/, '<script type="module" src="./src/main.js"></script>');
index = index.replace(/fetch\('build\/main-[\w]+\.js'/, "fetch('src/main.js'");
fs.writeFileSync(path.join(proj, 'index.html'), index);
let tal = fs.readFileSync(path.join(jogo, 'talents.html'), 'utf8');
tal = tal.replace(/\s*<link rel="modulepreload"[^>]*>/g, '').replace(/<script type="module" crossorigin src="\.\/build\/talents-[\w]+\.js"><\/script>/, '<script type="module" src="./src/paginas/talentos.js"></script>');
tal = tal.replace(/href="\.\/build\/[\w-]+\.css"/, 'href="./estilos/jogo.css"');
fs.writeFileSync(path.join(proj, 'talents.html'), tal);
for (const f of ['credits.html', 'legal.html', 'app-manifest.json', 'favicon.ico', 'robots.txt', 'status.json', 'sw.js']) if (fs.existsSync(path.join(jogo, f))) fs.copyFileSync(path.join(jogo, f), path.join(proj, f));
for (const d of ['assets', 'fonts', 'app-icons', 'splash', 'admin']) {
  const de = path.join(jogo, d), para = path.join(proj, d);
  if (!fs.existsSync(de)) continue;
  fs.rmSync(para, { recursive: true, force: true });
  if (modo === '--link' && d !== 'admin') fs.symlinkSync(de, para); else fs.cpSync(de, para, { recursive: true });
}
console.log('raiz montada em', proj, '| scripts no index:', (index.match(/<script[^>]*src="[^"]*"/g) || []).join(' '));
