// Converte sprites do Ragnarok (.spr + .act) para o formato que o jogo usa:
//   <nome>.png  atlas com todos os quadros ja montados (cada quadro do .act vira uma imagem so)
//   <nome>.json { image, frames: [[x, y, w, h, ox, oy]...], actions: { idle: { delay, dirs: [[[quadro, ax, ay]...] x8], sounds } ... } }
//   --parte: o .png guarda o indice da paleta no canal vermelho e sai junto um <nome>.pal.png (256x1),
//            como as cabecas, corpos e chapeus do jogo (assets/parts/...). Sem --parte: RGBA comum (monstros, efeitos).
// (ox, oy) = onde fica o "pe" (a origem do .act) dentro do quadro; (ax, ay) = ponto de encaixe (ancora) do quadro,
// que o jogo usa para prender cabeca/chapeu no corpo.
//
// uso: node spr-para-jogo.mjs <arquivo.spr> <arquivo.act> <saida sem extensao> [--parte]
//      node spr-para-jogo.mjs --teste
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';

// ---------- leitura ----------
export function lerSpr(buf) {
  if (buf.toString('latin1', 0, 2) !== 'SP') throw new Error('isto nao e um .spr');
  const ver = buf[3] + buf[2] / 10;
  let p = 4;
  const nPal = buf.readUInt16LE(p); p += 2;
  let nRgba = 0;
  if (ver >= 2) { nRgba = buf.readUInt16LE(p); p += 2; }
  const pal = [], rgba = [];
  for (let i = 0; i < nPal; i++) {
    const w = buf.readUInt16LE(p), h = buf.readUInt16LE(p + 2); p += 4;
    const idx = new Uint8Array(w * h);
    if (ver >= 2.1) { // RLE: 0x00 n = n zeros
      const fim = p + 2 + buf.readUInt16LE(p); p += 2;
      let k = 0;
      while (p < fim && k < idx.length) { const b = buf[p++]; if (b === 0) k += buf[p++] || 1; else idx[k++] = b; }
      p = fim;
    } else { idx.set(buf.subarray(p, p + w * h)); p += w * h; }
    pal.push({ w, h, idx });
  }
  for (let i = 0; i < nRgba; i++) { // ABGR, de baixo para cima
    const w = buf.readUInt16LE(p), h = buf.readUInt16LE(p + 2); p += 4;
    const px = new Uint8Array(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const s = p + ((h - 1 - y) * w + x) * 4, d = (y * w + x) * 4;
      px[d] = buf[s + 3]; px[d + 1] = buf[s + 2]; px[d + 2] = buf[s + 1]; px[d + 3] = buf[s];
    }
    p += w * h * 4;
    rgba.push({ w, h, px });
  }
  const paleta = new Uint8Array(1024); // 256 x RGBA (indice 0 = transparente)
  const crua = buf.subarray(buf.length - 1024);
  for (let i = 0; i < 256; i++) { paleta.set(crua.subarray(i * 4, i * 4 + 3), i * 4); paleta[i * 4 + 3] = i ? 255 : 0; }
  return { pal, rgba, paleta };
}

export function lerAct(buf) {
  if (buf.toString('latin1', 0, 2) !== 'AC') throw new Error('isto nao e um .act');
  const ver = buf[3] + buf[2] / 10;
  let p = 4;
  const nAcoes = buf.readUInt16LE(p); p += 2 + 10;
  const acoes = [];
  for (let a = 0; a < nAcoes; a++) {
    const nQuadros = buf.readUInt32LE(p); p += 4;
    const quadros = [];
    for (let f = 0; f < nQuadros; f++) {
      p += 32; // retangulos antigos, sem uso
      const nCamadas = buf.readUInt32LE(p); p += 4;
      const camadas = [];
      for (let l = 0; l < nCamadas; l++) {
        const c = { x: buf.readInt32LE(p), y: buf.readInt32LE(p + 4), spr: buf.readInt32LE(p + 8), espelho: buf.readInt32LE(p + 12) !== 0, cor: [255, 255, 255, 255], sx: 1, sy: 1, ang: 0, tipo: 0 };
        p += 16;
        if (ver >= 2) {
          c.cor = [...buf.subarray(p, p + 4)]; p += 4;
          c.sx = c.sy = buf.readFloatLE(p); p += 4;
          if (ver >= 2.4) { c.sy = buf.readFloatLE(p); p += 4; }
          c.ang = buf.readInt32LE(p); c.tipo = buf.readInt32LE(p + 4); p += 8;
          if (ver >= 2.5) p += 8; // largura/altura (repetidas do .spr)
        }
        camadas.push(c);
      }
      const q = { camadas, som: -1, ancoras: [] };
      if (ver >= 2) { q.som = buf.readInt32LE(p); p += 4; }
      if (ver >= 2.3) {
        const n = buf.readInt32LE(p); p += 4;
        for (let i = 0; i < n; i++) { q.ancoras.push([buf.readInt32LE(p + 4), buf.readInt32LE(p + 8)]); p += 16; }
      }
      quadros.push(q);
    }
    acoes.push({ quadros, delay: 100 });
  }
  const sons = [];
  if (ver >= 2.1) { const n = buf.readInt32LE(p); p += 4; for (let i = 0; i < n; i++) { sons.push(buf.toString('latin1', p, p + 40).replace(/\0[\s\S]*$/, '')); p += 40; } }
  if (ver >= 2.2) for (const a of acoes) { a.delay = Math.round(buf.readFloatLE(p) * 25); p += 4; }
  return { acoes, sons };
}

// ---------- montagem de um quadro (todas as camadas numa imagem so) ----------
function corMaisPerto(paleta, r, g, b) {
  let melhor = 1, dist = Infinity;
  for (let i = 1; i < 256; i++) { const d = (paleta[i * 4] - r) ** 2 + (paleta[i * 4 + 1] - g) ** 2 + (paleta[i * 4 + 2] - b) ** 2; if (d < dist) { dist = d; melhor = i; } }
  return melhor;
}
function montarQuadro(q, spr, parte) {
  const camadas = [];
  for (const c of q.camadas) {
    const img = c.spr < 0 ? null : c.tipo === 1 ? spr.rgba[c.spr] : spr.pal[c.spr];
    if (!img || c.cor[3] === 0) continue;
    const sx = Math.abs(c.sx) || 1, sy = Math.abs(c.sy) || 1, rad = (c.ang * Math.PI) / 180;
    const hw = (img.w * sx) / 2, hh = (img.h * sy) / 2, cos = Math.cos(rad), sin = Math.sin(rad);
    const ex = Math.abs(hw * cos) + Math.abs(hh * sin), ey = Math.abs(hw * sin) + Math.abs(hh * cos);
    camadas.push({ c, img, sx, sy, cos, sin, x0: Math.floor(c.x - ex), y0: Math.floor(c.y - ey), x1: Math.ceil(c.x + ex), y1: Math.ceil(c.y + ey) });
  }
  if (!camadas.length) return { w: 1, h: 1, ox: 0, oy: 0, px: new Uint8Array(4) };
  const X0 = Math.min(...camadas.map(l => l.x0)), Y0 = Math.min(...camadas.map(l => l.y0));
  const W = Math.max(...camadas.map(l => l.x1)) - X0, H = Math.max(...camadas.map(l => l.y1)) - Y0;
  const px = new Uint8Array(W * H * 4);
  for (const { c, img, sx, sy, cos, sin, x0, y0, x1, y1 } of camadas) {
    const espelho = c.espelho !== (c.sx < 0);
    for (let Y = y0; Y < y1; Y++) for (let X = x0; X < x1; X++) {
      const dx = X + 0.5 - c.x, dy = Y + 0.5 - c.y; // centro do pixel, relativo ao centro da camada
      let iu = Math.floor((dx * cos + dy * sin) / sx + img.w / 2);
      const iv = Math.floor((-dx * sin + dy * cos) / sy + img.h / 2);
      if (espelho) iu = img.w - 1 - iu;
      if (iu < 0 || iv < 0 || iu >= img.w || iv >= img.h) continue;
      const d = ((Y - Y0) * W + (X - X0)) * 4;
      let r, g, b, a;
      if (img.idx) { const k = img.idx[iv * img.w + iu]; if (!k) continue; [r, g, b, a] = parte ? [k, 0, 0, 255] : [...spr.paleta.subarray(k * 4, k * 4 + 4)]; }
      else {
        const s = (iv * img.w + iu) * 4; [r, g, b, a] = img.px.subarray(s, s + 4);
        if (a < 128 && parte) continue;
        if (parte) [r, g, b, a] = [corMaisPerto(spr.paleta, r, g, b), 0, 0, 255]; // shortcut: RGBA vira a cor mais perto da paleta (perde tinta/transparencia)
      }
      if (!parte) { r = (r * c.cor[0]) / 255; g = (g * c.cor[1]) / 255; b = (b * c.cor[2]) / 255; a = (a * c.cor[3]) / 255; }
      if (parte || a >= 255 || !px[d + 3]) { px[d] = r; px[d + 1] = g; px[d + 2] = b; px[d + 3] = a; continue; }
      const t = a / 255; // "por cima" de camada semi-transparente
      px[d] = r * t + px[d] * (1 - t); px[d + 1] = g * t + px[d + 1] * (1 - t); px[d + 2] = b * t + px[d + 2] * (1 - t); px[d + 3] = Math.min(255, a + px[d + 3] * (1 - t));
    }
  }
  // corta a borda vazia
  let mx0 = W, my0 = H, mx1 = -1, my1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3]) { mx0 = Math.min(mx0, x); my0 = Math.min(my0, y); mx1 = Math.max(mx1, x); my1 = Math.max(my1, y); }
  if (mx1 < 0) return { w: 1, h: 1, ox: 0, oy: 0, px: new Uint8Array(4) };
  const w = mx1 - mx0 + 1, h = my1 - my0 + 1, out = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) out.set(px.subarray(((y + my0) * W + mx0) * 4, ((y + my0) * W + mx0 + w) * 4), y * w * 4);
  return { w, h, ox: -(X0 + mx0), oy: -(Y0 + my0), px: out };
}

// ---------- PNG (RGBA 8 bits) ----------
const CRC = new Int32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc32 = b => { let c = -1; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
export function png(w, h, px) {
  const linhas = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) linhas.set(px.subarray(y * w * 4, (y + 1) * w * 4), y * (w * 4 + 1) + 1);
  const pedaco = (tipo, dados) => {
    const b = Buffer.alloc(12 + dados.length);
    b.writeUInt32BE(dados.length); b.write(tipo, 4, 'latin1'); dados.copy(b, 8);
    b.writeUInt32BE(crc32(b.subarray(4, 8 + dados.length)), 8 + dados.length);
    return b;
  };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), pedaco('IHDR', ihdr), pedaco('IDAT', zlib.deflateSync(linhas)), pedaco('IEND', Buffer.alloc(0))]);
}

// ---------- conversao ----------
const ACOES_PERSONAGEM = ['idle', 'walk', 'sit', 'pickup', 'ready', 'attack', 'hurt', 'freeze', 'dead', 'freeze2', 'attack2', 'attack3', 'cast'];
const ACOES_MONSTRO = ['idle', 'walk', 'attack', 'hurt', 'die'];
export function converter(sprBuf, actBuf, nome, parte) {
  const spr = lerSpr(sprBuf), act = lerAct(actBuf);
  const quadros = [], porChave = new Map();
  const indice = q => {
    const m = montarQuadro(q, spr, parte);
    const chave = `${m.w},${m.h},${m.ox},${m.oy},` + crypto.createHash('sha1').update(m.px).digest('hex');
    if (!porChave.has(chave)) { porChave.set(chave, quadros.length); quadros.push(m); }
    return porChave.get(chave);
  };
  const n = act.acoes.length, grupos = n % 8 === 0 ? n / 8 : n, porGrupo = n % 8 === 0 ? 8 : 1;
  const nomes = grupos === 13 ? ACOES_PERSONAGEM : grupos === 5 ? ACOES_MONSTRO : [];
  const actions = {};
  for (let g = 0; g < grupos; g++) {
    const dirs = [], sounds = {};
    for (let d = 0; d < porGrupo; d++) {
      const a = act.acoes[g * porGrupo + d];
      dirs.push(a.quadros.map((q, i) => {
        const som = act.sons[q.som];
        if (d === 0 && som && som !== 'atk') sounds[i] = path.basename(som).replace(/\.\w+$/, '').toLowerCase();
        return [indice(q), ...(q.ancoras[0] ?? [0, 0])];
      }));
    }
    actions[nomes[g] ?? `a${g}`] = { delay: act.acoes[g * porGrupo].delay, dirs, sounds };
  }
  // atlas: prateleiras de ate 1024 px, 1 px de folga entre quadros
  const ordem = quadros.map((q, i) => i).sort((a, b) => quadros[b].h - quadros[a].h);
  const largura = Math.max(1024, ...quadros.map(q => q.w + 1));
  let x = 0, y = 0, alturaLinha = 0;
  const pos = [];
  for (const i of ordem) {
    const q = quadros[i];
    if (x + q.w > largura) { x = 0; y += alturaLinha + 1; alturaLinha = 0; }
    pos[i] = [x, y]; x += q.w + 1; alturaLinha = Math.max(alturaLinha, q.h);
  }
  const W = Math.max(...quadros.map((q, i) => pos[i][0] + q.w)), H = y + alturaLinha;
  const atlas = new Uint8Array(W * H * 4);
  quadros.forEach((q, i) => { for (let r = 0; r < q.h; r++) atlas.set(q.px.subarray(r * q.w * 4, (r + 1) * q.w * 4), ((pos[i][1] + r) * W + pos[i][0]) * 4); });
  const base = path.basename(nome);
  const json = { image: base + '.png', ...(parte ? { palette: base + '.pal.png', palettes: 1 } : {}), frames: quadros.map((q, i) => [...pos[i], q.w, q.h, q.ox, q.oy]), actions };
  return { json, png: png(W, H, atlas), pal: parte ? png(256, 1, spr.paleta) : null };
}

// ---------- linha de comando ----------
const aqui = import.meta.url === `file://${process.argv[1]}` || import.meta.url.endsWith(path.basename(process.argv[1] ?? ''));
if (aqui && process.argv[2] === '--teste') await autoTeste();
else if (aqui) {
  const [sprArq, actArq, saida, flag] = process.argv.slice(2);
  if (!sprArq || !actArq || !saida) { console.log('uso: node spr-para-jogo.mjs <arquivo.spr> <arquivo.act> <saida sem extensao> [--parte]'); process.exit(1); }
  const r = converter(fs.readFileSync(sprArq), fs.readFileSync(actArq), saida, flag === '--parte');
  fs.mkdirSync(path.dirname(path.resolve(saida)), { recursive: true });
  fs.writeFileSync(saida + '.json', JSON.stringify(r.json));
  fs.writeFileSync(saida + '.png', r.png);
  if (r.pal) fs.writeFileSync(saida + '.pal.png', r.pal);
  console.log(`ok: ${saida}.json (${r.json.frames.length} quadros, acoes: ${Object.keys(r.json.actions).join(', ')})`);
}

// Monta um .spr 2.1 e um .act 2.5 pequenos na mao, converte e confere pixel a pixel.
async function autoTeste() {
  const u16 = n => { const b = Buffer.alloc(2); b.writeUInt16LE(n); return b; };
  const i32 = n => { const b = Buffer.alloc(4); b.writeInt32LE(n); return b; };
  const f32 = n => { const b = Buffer.alloc(4); b.writeFloatLE(n); return b; };
  // imagem 0: 3x2 indexada  [5 0 6 / 0 0 7]  (RLE: 5, 00 2, 6, 00 2... ) ; imagem RGBA 1x1 vermelha
  const rle = Buffer.from([5, 0, 1, 6, 0, 2, 7]);
  const paleta = Buffer.alloc(1024); paleta.set([255, 0, 255, 0], 0); paleta.set([10, 20, 30, 0], 20); paleta.set([40, 50, 60, 0], 24); paleta.set([70, 80, 90, 0], 28); paleta.set([250, 0, 0, 0], 36);
  const spr = Buffer.concat([Buffer.from('SP'), Buffer.from([1, 2]), u16(1), u16(1), u16(3), u16(2), u16(rle.length), rle, u16(1), u16(1), Buffer.from([255, 0, 0, 255]), paleta]);
  const camada = (x, y, s, esp, tipo) => Buffer.concat([i32(x), i32(y), i32(s), i32(esp), Buffer.from([255, 255, 255, 255]), f32(1), f32(1), i32(0), i32(tipo), i32(3), i32(2)]);
  const quadro = (camadas, anc) => Buffer.concat([Buffer.alloc(32), i32(camadas.length), ...camadas, i32(-1), i32(anc ? 1 : 0), ...(anc ? [Buffer.alloc(4), i32(anc[0]), i32(anc[1]), i32(0)] : [])]);
  const acoes = [];
  for (let g = 0; g < 5; g++) for (let d = 0; d < 8; d++) {
    const qs = g === 0 && d === 0 ? [quadro([camada(0, -10, 0, 0, 0)], [0, -50]), quadro([camada(0, -10, 0, 1, 0), camada(2, -10, 0, 0, 1)], null)] : [quadro([], null)];
    acoes.push(Buffer.concat([i32(qs.length), ...qs]));
  }
  const act = Buffer.concat([Buffer.from('AC'), Buffer.from([5, 2]), u16(40), Buffer.alloc(10), ...acoes, i32(0), ...Array(40).fill(f32(4))]);
  const r = converter(spr, act, 'teste', false);
  const ok = (c, m) => { if (!c) { console.error('FALHOU:', m); process.exit(1); } };
  ok(Object.keys(r.json.actions).join() === 'idle,walk,attack,hurt,die', 'nomes das acoes');
  const idle = r.json.actions.idle;
  ok(idle.delay === 100 && idle.dirs.length === 8 && idle.dirs[0].length === 2, 'idle: 8 direcoes, 2 quadros, 100ms');
  ok(idle.dirs[0][0][1] === 0 && idle.dirs[0][0][2] === -50, 'ancora do quadro');
  const [x, y, w, h, ox, oy] = r.json.frames[idle.dirs[0][0][0]];
  ok(w === 3 && h === 2 && ox === 2 && oy === 11, `quadro 1: tamanho/origem ${[w, h, ox, oy]}`); // centro em (0,-10): canto em (-1.5,-11) -> (-2,-11)
  // confere os pixels decodificando o PNG
  const dados = r.png, ihdr = dados.subarray(16, 24), W = ihdr.readUInt32BE(0);
  const idat = dados.subarray(dados.indexOf('IDAT') + 4, dados.indexOf('IEND') - 8);
  const cru = zlib.inflateSync(idat);
  const pix = (px, py) => [...cru.subarray(py * (W * 4 + 1) + 1 + px * 4, py * (W * 4 + 1) + 1 + px * 4 + 4)];
  ok(String(pix(x, y)) === '10,20,30,255' && pix(x + 1, y)[3] === 0 && String(pix(x + 2, y + 1)) === '70,80,90,255', 'pixels do quadro 1 (paleta aplicada)');
  const [x2, y2, w2] = r.json.frames[idle.dirs[0][1][0]];
  ok(w2 === 4 && String(pix(x2, y2)) === '40,50,60,255' && String(pix(x2 + 2, y2)) === '10,20,30,255' && String(pix(x2 + 3, y2)) === '255,0,0,255', 'quadro 2: espelhado + camada RGBA');
  const p = converter(spr, act, 'teste', true);
  const fp = p.json.frames[p.json.actions.idle.dirs[0][0][0]];
  ok(p.json.palette === 'teste.pal.png' && p.pal && fp[2] === 3, 'modo --parte');
  console.log('auto-teste ok');
}
