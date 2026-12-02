import {
  JEWEL_BREAK_DUST,
  JEWEL_CRAFT_DUST,
  JEWEL_CRAFT_KAFRA,
  JEWEL_QUALITY_ODDS,
  Kl,
  Vl,
  _s,
} from "../joias/joias.js";
import { STAGES } from "../fases/fases.js";
import { BALLS, BALL_BOSS_CARDS, BALL_GEAR_QUALITY, Fc, Xs } from "../interface/minimapa.js";
import { hidePanel, showPanel } from "../interface/escolha-de-cartas.js";
import { monsterIconUrl } from "../fases/segredos.js";
import { byId_5 as byId } from "../npcs/carteiro.js";
import {
  a3,
  byLang,
  formatNumber,
  imgTag,
  lo,
  qs,
  wikiBanner,
  wikiBox,
  wikiP,
  wikiPct,
  xs,
} from "./textos.js";
import { P9 } from "./calculadora.js";
import { B1, B9, D1, F9, G9, H9, I9, K9, N9, O9, Q9, R1, R9, U9, V9, W9, X9, q9, z9 } from "./wiki.js";
import { YY, fullItemName, itemIconUrl, itemName } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { MONSTERS } from "../dados/monstros.js";
import { STAGE_SCRIPTS } from "../dados/fases-e-save.js";
import { EQUIP_SLOTS, ITEMS, OX } from "../dados/itens.js";
import { CARDS, MONSTER_CARD } from "../dados/cartas.js";
import { $X, DROP_TABLES } from "../dados/drops.js";
import { YX } from "../dados/bonus-de-status.js";
import { QUALITIES } from "../itens/qualidades.js";

let Yd = "weapon";
const Z9 = ["weapon", "shield", "head_top", "head_mid", "head_low", "armor", "garment", "shoes", "acc"];
const Jd = {
  단검: () => byLang("Dagas", "Daggers", "短劍", "Adagas", "短剣"),
  검: () => byLang("Espadas", "Swords", "單手劍", "Espadas", "片手剣"),
  양손검: () =>
    byLang("Espadas a dos manos", "Two-handed swords", "雙手劍", "Espadas de duas mãos", "両手剣"),
  카타르: () => "Katar",
  창: () => byLang("Lanzas", "Spears", "單手矛", "Lanças", "片手槍"),
  양손창: () => byLang("Lanzas a dos manos", "Two-handed spears", "雙手矛", "Lanças de duas mãos", "両手槍"),
  도끼: () => byLang("Hachas", "Axes", "單手斧", "Machados", "片手斧"),
  양손도끼: () =>
    byLang("Hachas a dos manos", "Two-handed axes", "雙手斧", "Machados de duas mãos", "両手斧"),
  클럽: () => byLang("Mazas", "Maces", "鈍器", "Maças", "鈍器"),
  너클: () => byLang("Nudillos", "Knuckles", "拳套", "Soqueiras", "ナックル"),
  롯드: () => byLang("Varas", "Rods", "法杖", "Cajados", "ロッド"),
  책: () => byLang("Libros", "Books", "書", "Livros", "本"),
  활: () => byLang("Arcos", "Bows", "弓", "Arcos", "弓"),
  악기: () => byLang("Instrumentos", "Instruments", "樂器", "Instrumentos", "楽器"),
  채찍: () => byLang("Látigos", "Whips", "鞭子", "Chicotes", "鞭"),
  권총: () => byLang("Pistolas", "Pistols", "手槍", "Pistolas", "ハンドガン"),
  라이플: () => byLang("Rifles", "Rifles", "步槍", "Rifles", "ライフル"),
  샷건: () => byLang("Escopetas", "Shotguns", "散彈槍", "Espingardas", "ショットガン"),
  수리검: () => "Huuma",
};
const n3 = (a, e) =>
  `<img class="wk-orb" src="${itemIconUrl(Fc[a])}" alt="">${translate(Xs[a])}${e ? ` <small>(${BALL_GEAR_QUALITY[a].map(([t]) => QUALITIES[t].nameF).join("/")})</small>` : ""}`;
let R0 = null;
function eK() {
  if (R0) return R0;
  const map = new Map(),
    e = (t, s) => {
      const n = ITEMS[t];
      if (!n || $X(t) || n.starter) return;
      let o = map.get(t);
      if (!o) {
        map.set(t, (o = []));
      }
      if (!o.some((i) => i.stage === s.stage && i.mob === s.mob && i.ball === s.ball)) {
        o.push(s);
      }
    };
  STAGES.forEach((t, s) => {
    var o;
    if (!t.map) return;
    for (const monster of t.monsters)
      for (const r of DROP_TABLES[monster] ?? []) e(r.id, { stage: s, mob: monster, boss: false });
    for (const i of [...t.minis.map((r) => r.id), t.mvp.id])
      for (const r of DROP_TABLES[i] ?? []) e(r.id, { stage: s, mob: i, boss: true });
    const n = (o = STAGE_SCRIPTS[t.id]) == null ? undefined : o.reward;
    if (n) {
      e(n, { stage: s, mob: null, boss: false });
    }
  });
  return (R0 = map);
}
const tK = {
  id: "equip",
  name: () =>
    byLang("Equipo por pieza", "Gear by slot", "各部位裝備", "Equipamento por espaço", "スロット別装備"),
  sub: () =>
    byLang(
      "Su ★ y dónde cae",
      "Its ★ and where it drops",
      "★ 屬性與掉落處",
      "A ★ dela e onde cai",
      "★とドロップ場所",
    ),
  face: () => imgTag(itemIconUrl(2302)),
  render: () => {
    const a = eK(),
      e = (r) => EQUIP_SLOTS.find((equipSlot) => equipSlot.gear === r).name,
      t = (r) =>
        r.ball !== undefined
          ? n3(r.ball, true)
          : r.mob
            ? `${r.boss ? "👑 " : ""}${MONSTERS[r.mob] ? translate(MONSTERS[r.mob].name) : r.mob}`
            : `🎁 ${byLang("Recompensa del stage", "Stage reward", "關卡獎勵", "Recompensa da fase", "ステージ報酬")}`,
      s = (r) => {
        const l = r[0],
          c = r.flatMap((g) => a.get(g)),
          u = [...new Set(c.map((g) => STAGES[g.stage].tier))].sort((g, y) => g - y),
          h = u
            .map((g) => {
              const y = [...new Set(r.flatMap((p) => YX(p, g).map((b) => b.text(1))))];
              return y.length
                ? `<span class="wk-star">${u.length > 1 ? `<em>T${g}</em>` : ""}${y.join(" · ")}</span>`
                : "";
            })
            .join(""),
          m = [...new Set(c.map((g) => g.stage))]
            .sort((g, y) => g - y)
            .map((g) => {
              const y = STAGES[g];
              return `<li><b>${y.name}</b> <em>T${y.tier}</em>: ${[...new Set(c.filter((p) => p.stage === g).map(t))].join(", ")}</li>`;
            })
            .join(""),
          f = ITEMS[l].season ? ` <small class="wk-fest">🏮 ${translate("Festival")}</small>` : "";
        return `<div class="wk-gear">${imgTag(itemIconUrl(l))}<div><b>${escapeHtml(itemName(l))}${f}</b>${h || `<small class="wk-nostar">${byLang("Sin ★: solo su tier y sus affixes", "No ★: only its tier and affixes", "無 ★：只有階級與詞綴", "Sem ★: só a categoria e os afixos", "★なし：Tierと付与効果のみ")}</small>`}<ul>${m}</ul></div></div>`;
      },
      n = [...a.keys()].sort((r, l) => r - l),
      o = (r) => {
        const map = new Map();
        for (const c of r) {
          const u = ITEMS[c].season ? `${itemName(c)}\0${ITEMS[c].season}` : itemName(c),
            h = map.get(u);
          if (h) {
            h.push(c);
          } else {
            map.set(u, [c]);
          }
        }
        return [...map.values()];
      },
      i = Z9.map((r) => {
        const l = o(n.filter((u) => ITEMS[u].slot === r));
        let c;
        if (r === "weapon") {
          c = [...new Set(l.map((h) => ITEMS[h[0]].wtype ?? ""))]
            .sort((h, m) => Object.keys(Jd).indexOf(h) - Object.keys(Jd).indexOf(m))
            .map((h) => {
              var f;
              const m = l.filter((g) => (ITEMS[g[0]].wtype ?? "") === h);
              return wikiBox(
                `${((f = Jd[h]) == null ? undefined : f.call(Jd)) ?? byLang("Otras", "Other", "其他", "Outras", "その他")} <span class="wk-count">${m.length}</span>`,
                `<div class="wk-gears">${m.map(s).join("")}</div>`,
              );
            })
            .join("");
        } else {
          c = wikiBox(
            `${e(r)} <span class="wk-count">${l.length}</span>`,
            `<div class="wk-gears">${l.map(s).join("")}</div>`,
          );
        }
        return [r, l.length, B1(r, Yd, c)];
      }).filter((r) => r[1]);
    if (!i.some((r) => r[0] === Yd)) {
      Yd = i[0][0];
    }
    return `${wikiBanner(byLang("Equipo por pieza", "Gear by slot", "各部位裝備", "Equipamento por espaço", "スロット別装備"), byLang("Todo lo que cae en los stages", "Everything that drops in the stages", "關卡中掉落的一切", "Tudo o que cai nas fases", "ステージでドロップするすべて"), byLang("Botín", "Loot", "戰利品", "Saque", "戦利品"), { art: xs("sewer"), tone: "wk-tone-green" })}
      ${wikiBox(byLang("La ★ de cada pieza", "Each piece’s ★", "每件裝備的 ★", "A ★ de cada peça", "各装備の★"), wikiP(byLang("Muchas piezas traen algo propio, sacado de lo que dan en RO: la <b>★</b> de la ficha. Sale en todas las calidades, aparte de los affixes, y su valor se multiplica por el tier del stage donde cae (tier 2 = ×2) y por el refine. 👑 = minijefe o MVP: sueltan su equipo mucho más a menudo que los monstruos normales.", "Many pieces carry something of their own, taken from what they give in RO: the <b>★</b> on the tooltip. It comes at every quality, on top of the affixes, and its value is multiplied by the tier of the stage where it drops (tier 2 = ×2) and by refine. 👑 = mini boss or MVP: they drop their gear much more often than normal monsters.", "許多裝備帶有自己的屬性，取自它們在 RO 中的效果：說明中的 <b>★</b>。它在所有品質都會出現，與詞綴分開，數值會乘以掉落關卡的階級（第 2 階級 = ×2）與精煉。👑 = 小頭目或 MVP：牠們掉落裝備的機率比一般怪物高得多。", "Muitas peças trazem algo próprio, tirado do que dão no RO: a <b>★</b> da ficha. Aparece em todas as qualidades, à parte dos afixos, e o valor dela é multiplicado pela categoria da fase onde cai (categoria 2 = ×2) e pelo refino. 👑 = minichefe ou MVP: soltam o equipamento deles muito mais vezes que os monstros normais.", "多くの装備には、ROでの効果をもとにした固有の効果があります。ツールチップの<b>★</b>です。どの品質でも付与効果に加えて付き、その値はドロップしたステージのTier（Tier 2 = ×2）と精錬で倍増します。👑 = 中ボスかMVP：通常モンスターよりはるかに高い確率で装備をドロップします。")) + wikiP(byLang("🏮 = equipo del Festival de los Faroles: lo sueltan sus monstruos. Muchas son homónimas de piezas normales con otro ★.", "🏮 = Lantern Festival gear: dropped by its monsters. Many share a name with normal pieces but have a different ★.", "🏮 = 燈籠節裝備：由燈籠節的怪物掉落。許多與一般裝備同名，但 ★ 不同。", "🏮 = equipamento do Festival das Lanternas: cai dos monstros dele. Muitas têm o mesmo nome de peças normais, mas outra ★.", "🏮 = 灯籠祭りの装備：祭りのモンスターがドロップします。多くは通常装備と同名ですが★が異なります。")))}
      ${R1(
        i.map(([r, l]) => [r, `${e(r)} <small>${l}</small>`]),
        Yd,
      )}
      ${i.map((r) => r[2]).join("")}`;
  },
  bind: (a) => D1(a, (e) => (Yd = e)),
};
let Qd = "weapon";
const aK = ["weapon", "shield", "headgear", "armor", "garment", "shoes", "accessory"];
const G$ = {
  weapon: () => byLang("Arma", "Weapon", "武器", "Arma", "武器"),
  shield: () => byLang("Escudo", "Shield", "盾牌", "Escudo", "盾"),
  headgear: () => byLang("Casco", "Headgear", "頭飾", "Chapéu", "頭装備"),
  armor: () => byLang("Armadura", "Armor", "護甲", "Armadura", "鎧"),
  garment: () => byLang("Capa", "Garment", "披肩", "Capa", "肩"),
  shoes: () => byLang("Calzado", "Shoes", "鞋子", "Calçado", "靴"),
  accessory: () => byLang("Accesorio", "Accessory", "飾品", "Acessório", "アクセサリー"),
};
let B0 = null;
function sK() {
  if (B0) return B0;
  const map = new Map(),
    e = (s, n) => {
      let o = map.get(s);
      if (!o) {
        map.set(s, (o = []));
      }
      if (!o.some((i) => i.stage === n.stage && i.mob === n.mob && i.ball === n.ball)) {
        o.push(n);
      }
    },
    t = (s, n, o) => {
      const i = MONSTER_CARD[s];
      if (i) {
        e(i, { stage: n, mob: s, boss: o });
      }
    };
  STAGES.forEach((s, n) => {
    if (s.map) {
      if (s.season) {
        for (const monster of s.monsters) t(monster, n, false);
        for (const o of BALLS)
          for (const i of BALL_BOSS_CARDS[o]) {
            if (CARDS[i]) {
              e(i, { stage: n, mob: null, boss: false, ball: o });
            }
          }
        return;
      }
      for (const monster of s.monsters) t(monster, n, false);
      for (const o of s.minis) t(o.id, n, true);
      t(s.mvp.id, n, true);
    }
  });
  return (B0 = map);
}
const nK = {
  id: "cards",
  name: () =>
    byLang("Cartas por pieza", "Cards by slot", "各部位卡片", "Cartas por espaço", "スロット別カード"),
  sub: () =>
    byLang(
      "Sus bonus y quién las suelta",
      "Their bonuses and who drops them",
      "加成與掉落怪物",
      "Os bônus e quem as deixa cair",
      "ボーナスとドロップするモンスター",
    ),
  face: () => imgTag(itemIconUrl(4001)),
  render: () => {
    const a = sK(),
      e = (o) => (MONSTERS[o] ? translate(MONSTERS[o].name) : o),
      t = (o) => Math.min(...a.get(o).map((i) => i.stage)),
      s = (o) => {
        const i = a.get(o),
          r = [...new Set(i.map((c) => c.stage))]
            .sort((c, u) => c - u)
            .map((c) => {
              const u = STAGES[c];
              return `<li><b>${u.name}</b> <em>T${u.tier}</em>: ${i
                .filter((h) => h.stage === c)
                .map((h) => (h.ball !== undefined ? n3(h.ball, false) : `${h.boss ? "👑 " : ""}${e(h.mob)}`))
                .join(", ")}</li>`;
            })
            .join(""),
          l = OX(CARDS[o].bonuses).join(" · ");
        return `<div class="wk-gear wk-card"><img src="${YY(o)}" alt="" loading="lazy"><div><b>${escapeHtml(fullItemName(o))}</b><span class="wk-star">${l}</span><ul>${r}</ul></div></div>`;
      },
      n = aK
        .map((o) => {
          const i = [...a.keys()]
            .filter((r) => CARDS[r].compound === o)
            .sort((r, l) => t(r) - t(l) || fullItemName(r).localeCompare(fullItemName(l)));
          return [
            o,
            i.length,
            B1(
              o,
              Qd,
              wikiBox(
                `${G$[o]()} <span class="wk-count">${i.length}</span>`,
                `<div class="wk-gears">${i.map(s).join("")}</div>`,
              ),
            ),
          ];
        })
        .filter((o) => o[1]);
    if (!n.some((o) => o[0] === Qd)) {
      Qd = n[0][0];
    }
    return `${wikiBanner(byLang("Cartas por pieza", "Cards by slot", "各部位卡片", "Cartas por espaço", "スロット別カード"), byLang("Todas las que caen en los stages", "Every card that drops in the stages", "關卡中掉落的所有卡片", "Todas as que caem nas fases", "ステージでドロップするすべてのカード"), byLang("Botín", "Loot", "戰利品", "Saque", "戦利品"), { art: xs("payon_cave"), tone: "wk-tone-violet" })}
      ${wikiBox(byLang("Cómo funcionan", "How they work", "運作方式", "Como funcionam", "仕組み"), wikiP(byLang("Cada carta solo se encaja en un tipo de pieza (las de casco valen para las tres partes de la cabeza). Cada monstruo suelta la suya, muy de vez en cuando; los jefes (👑) bastante más. Su bonus crece con el tier de la carta (el del stage más bajo donde cae su monstruo) y con la clase del monstruo: las de minijefe dan un 25% más y las de MVP un 50% más; si una carta da dos cosas, cada una se queda en el 60%. El refine de la pieza no lo cambia.", "Each card only fits one kind of piece (headgear cards fit all three head slots). Every monster drops its own, very rarely; bosses (👑) a lot more often. Its bonus grows with the card’s tier (that of the lowest stage where its monster drops) and with the monster’s class: mini-boss cards give 25% more and MVP cards 50% more; if a card gives two things, each one stays at 60%. The piece’s refine doesn’t change it.", "每張卡片只能插入一種裝備（頭飾卡片適用於頭部的三個部位）。每種怪物都會掉落自己的卡片，機率非常低；頭目（👑）高得多。卡片加成會隨卡片的階級（其怪物掉落的最低關卡的階級）與怪物類型提高：小頭目卡片多 25%，MVP 卡片多 50%；若一張卡片有兩種效果，每種只有 60%。裝備精煉不影響卡片加成。", "Cada carta só encaixa em um tipo de peça (as de chapéu servem para as três partes da cabeça). Cada monstro deixa cair a sua, muito raramente; os chefes (👑) bem mais. O bônus cresce com a categoria da carta (a da fase mais baixa onde o monstro dela cai) e com a classe do monstro: as de minichefe dão 25% a mais e as de MVP 50% a mais; se uma carta dá duas coisas, cada uma fica em 60%. O refino da peça não muda o bônus.", "各カードは1種類の装備にしか挿せません（頭装備のカードは頭の3スロットすべてに可）。各モンスターが自分のカードをごくまれにドロップし、ボス（👑）はずっと高い確率でドロップします。ボーナスはカードのTier（そのモンスターが出る一番低いステージのTier）とモンスターの種類で大きくなります：中ボスのカードは25%、MVPのカードは50%多く、効果が2つあるカードはそれぞれ60%になります。装備の精錬では変わりません。")) + wikiP(byLang("En el Festival de los Faroles, las de los monstruos normales caen de ellos; las de los jefes no: salen, muy pocas veces, de sus bolas en la máquina de la plaza.", "In the Lantern Festival, regular monsters drop their cards; bosses don’t: their cards come, very rarely, from its balls at the machine in the plaza.", "在燈籠節，一般怪物會掉落自己的卡片；頭目不會：頭目的卡片只會極少數地從廣場機器的扭蛋中開出。", "No Festival das Lanternas, os monstros normais soltam suas cartas; os chefes não: as deles saem, muito raramente, das bolas na máquina da praça.", "灯籠祭りでは、通常モンスターは自分のカードを落とします。ボスは落とさず、そのカードは広場のマシンの玉からごくまれに出ます。")))}
      ${R1(
        n.map(([o, i]) => [o, `${G$[o]()} <small>${i}</small>`]),
        Qd,
      )}
      ${n.map((o) => o[2]).join("")}`;
  },
  bind: (a) => D1(a, (e) => (Qd = e)),
};
const oK = {
  id: "jewels",
  name: () => byLang("Gemas", "Jewels", "寶石", "Gemas", "宝石"),
  sub: () =>
    byLang(
      "El Joyero y los huecos del tier 3",
      "The Jeweler and tier 3 sockets",
      "珠寶商與第 3 階的寶石孔",
      "O Joalheiro e os encaixes do tier 3",
      "宝石商とTier 3のソケット",
    ),
  face: () => imgTag(lo(_s.g.icon)),
  render: () => {
    const a = ["g", "r", "y", "o", "b"],
      e = {
        g: byLang(
          "Cualquier pieza: STR, AGI, VIT, INT, DEX o LUK.",
          "Any piece: STR, AGI, VIT, INT, DEX or LUK.",
          "任何裝備：STR、AGI、VIT、INT、DEX 或 LUK。",
          "Qualquer peça: STR, AGI, VIT, INT, DEX ou LUK.",
          "どの装備でも：STR、AGI、VIT、INT、DEX、LUK。",
        ),
        r: byLang(
          "Arma y escudo: daño de una skill de tu job o del ataque básico (este vale para cualquier job).",
          "Weapon and shield: damage of one skill of your job or of the basic attack (that one works for any job).",
          "武器與盾牌：你職業的某個技能或普通攻擊的傷害（普通攻擊的適用於任何職業）。",
          "Arma e escudo: dano de uma habilidade do seu job ou do ataque básico (este vale para qualquer job).",
          "武器と盾：自分の職業のスキル1つ、または通常攻撃のダメージ（通常攻撃のものはどの職業でも有効）。",
        ),
        y: byLang(
          "Accesorio: una utilidad de una skill de tu job, a elegir entre las que le sirven (celeridad, área, alcance o perforación).",
          "Accessory: one utility for a skill of your job, chosen among the ones it uses (haste, area, reach or pierce).",
          "飾品：你職業某個技能的一種效用，從該技能適用的效用中選擇（急速、範圍、距離或穿透）。",
          "Acessório: uma utilidade de uma habilidade do seu job, escolhida entre as que servem a ela (celeridade, área, alcance ou perfuração).",
          "アクセサリー：自分の職業のスキル1つの効果を、そのスキルに合うもの（ヘイスト、範囲、射程、貫通）から選びます。",
        ),
        o: byLang(
          "Casco (las tres partes): crítico, celeridad, área o daño crítico.",
          "Headgear (all three parts): crit, haste, area or crit damage.",
          "頭飾（三個部位）：暴擊、急速、範圍或暴擊傷害。",
          "Chapéu (as três partes): crítico, celeridade, área ou dano crítico.",
          "頭装備（3部位とも）：クリティカル、ヘイスト、範囲、クリティカルダメージ。",
        ),
        b: byLang(
          "Armadura, capa y zapatos: HP máximo, regeneración o reducción de daño.",
          "Armour, garment and shoes: max HP, regeneration or damage reduction.",
          "鎧甲、披肩與鞋子：最大 HP、回復或減傷。",
          "Armadura, capa e sapatos: HP máximo, regeneração ou redução de dano.",
          "鎧、肩、靴：最大HP、回復、ダメージ軽減。",
        ),
      },
      t = a
        .map(
          (i) =>
            `<li><img src="${lo(_s[i].icon)}" alt="" style="width:20px;height:20px;vertical-align:middle"> <b style="color:${_s[i].css}">${translate(_s[i].name)}</b>: ${e[i]}</li>`,
        )
        .join(""),
      s = (i) => {
        var r;
        return ((r = QUALITIES[i]) == null ? undefined : r.name) ?? "";
      },
      n = JEWEL_BREAK_DUST.map((i, r) => `${s(r)} ${i}`).join(" · "),
      o = JEWEL_QUALITY_ODDS.map((jewelQualityOdd, r) => `${s(r)} ${formatNumber(jewelQualityOdd)}%`).join(
        " · ",
      );
    return `${wikiBanner(byLang("Gemas", "Jewels", "寶石", "Gemas", "宝石"), byLang("Un hueco más en el equipo de tier 3", "One more socket on tier 3 gear", "第 3 階裝備多一個孔", "Um encaixe a mais no equipamento do tier 3", "Tier 3装備にもう1つのソケット"), byLang("Botín", "Loot", "戰利品", "Saque", "戦利品"), { art: xs("geffen"), face: imgTag(monsterIconUrl("npc_jeweler", 2)) })}
      ${wikiBox(byLang("Los huecos", "Sockets", "寶石孔", "Os encaixes", "ソケット"), wikiP(byLang(`Las piezas de los stages de tier 3 tienen un hueco de gema, aparte de los de cartas; las Relic, dos. El equipo de tier 1 y 2 no tiene. En un arma a dos manos las gemas rinden ×${Vl}, porque no deja llevar escudo. Las gemas también suben el GS.`, `Gear from tier 3 stages has one jewel socket, besides its card slots; Relics have two. Tier 1 and 2 gear has none. On a two-handed weapon jewels give ×${Vl}, since it doesn’t allow a shield. Jewels also raise GS.`, `第 3 階關卡的裝備除了卡片孔外還有一個寶石孔；Relic 有兩個。第 1、2 階裝備沒有。雙手武器上的寶石效果 ×${Vl}，因為不能裝備盾牌。寶石也會提高 GS。`, `As peças das fases do tier 3 têm um encaixe de gema, além dos de cartas; as Relic, dois. O equipamento do tier 1 e 2 não tem. Numa arma de duas mãos as gemas rendem ×${Vl}, porque não deixa usar escudo. As gemas também aumentam o GS.`, `Tier 3ステージの装備にはカードスロットとは別に宝石のソケットが1つ、Relicには2つあります。Tier 1・2の装備にはありません。両手武器では盾が持てないため、宝石の効果が×${Vl}になります。宝石はGSも上げます。`)) + `<ul>${t}</ul>`)}
      ${wikiBox(byLang("De dónde salen", "Where they come from", "來源", "De onde saem", "入手方法"), wikiP(byLang(`Cada jefe y minijefe de un stage de tier 3 suelta una esmeralda (verde) al morir, con su haz en el suelo; en modo fácil, el ${wikiPct(Kl)} de las veces. En grupo cae una para cada jugador, fuera del Need/Greed; si no estabas al repartir, te llega por el Cartero. Su calidad sale como la del equipo, con el descubrimiento y la dificultad. Las demás gemas se craftean en el Joyero.`, `Every boss and mini-boss in a tier 3 stage drops an emerald (green) when it dies, with its light beam on the ground; in easy mode, ${wikiPct(Kl)} of the time. In a group one drops for each player, outside Need/Greed; if you weren’t there for the share-out, it reaches you through the Postman. Its quality rolls like gear, with discovery and difficulty. The other jewels are crafted at the Jeweler.`, `第 3 階關卡的每個頭目和小頭目死亡時都會掉落一顆綠寶石（綠色），地上會有光柱；簡單模式下機率為 ${wikiPct(Kl)}。組隊時每位玩家各掉一顆，不參與 Need/Greed；分配時不在場的話，會透過郵差寄給你。品質與裝備一樣，受發現率和難度影響。其他寶石在珠寶商製作。`, `Cada chefe e minichefe de uma fase do tier 3 solta uma esmeralda (verde) ao morrer, com seu feixe de luz no chão; no modo fácil, ${wikiPct(Kl)} das vezes. Em grupo cai uma para cada jogador, fora do Need/Greed; se você não estava na divisão, ela chega pelo Carteiro. A qualidade sai como a do equipamento, com a descoberta e a dificuldade. As outras gemas são criadas no Joalheiro.`, `Tier 3ステージのボスと中ボスは倒れるとエメラルド（緑）を1つ、光の柱と一緒に落とします。イージーモードでは${wikiPct(Kl)}の確率です。パーティーではNeed/Greedとは別に各プレイヤーに1つずつ落ち、分配の時にいなかった場合は郵便屋さんから届きます。品質は装備と同じく発見率と難易度で決まります。ほかの宝石は宝石商で作ります。`)))}
      ${wikiBox(translate("Joyero"), wikiP(byLang(`En la plaza de Prontera. Tiene tres pestañas. Romper: cada gema da gem dust según su calidad (${n}). Craftear: ${JEWEL_CRAFT_DUST} de gem dust y ${JEWEL_CRAFT_KAFRA.toLocaleString(qs())} Puntos Kafra por una gema del color que elijas, con su stat o una skill de tu job; la calidad es fija (${o}). Engarzar: pones la gema en una pieza de tier 3.`, `In the Prontera plaza. Three tabs. Break: each jewel gives gem dust by quality (${n}). Craft: ${JEWEL_CRAFT_DUST} gem dust and ${JEWEL_CRAFT_KAFRA.toLocaleString(qs())} Kafra Points for a jewel of the colour you pick, with its stat or a skill of your job; the quality odds are fixed (${o}). Socket: you put the jewel in a tier 3 piece.`, `在普隆德拉廣場。有三個分頁。粉碎：每顆寶石依品質給寶石粉（${n}）。製作：${JEWEL_CRAFT_DUST} 寶石粉和 ${JEWEL_CRAFT_KAFRA.toLocaleString(qs())} 卡普拉點數換一顆你選擇顏色的寶石，附帶其素質或你職業的某個技能；品質機率固定（${o}）。鑲嵌：把寶石鑲到第 3 階裝備上。`, `Na praça de Prontera. Três abas. Quebrar: cada gema dá gem dust conforme a qualidade (${n}). Criar: ${JEWEL_CRAFT_DUST} de gem dust e ${JEWEL_CRAFT_KAFRA.toLocaleString(qs())} Pontos Kafra por uma gema da cor que escolher, com seu atributo ou uma habilidade do seu job; a qualidade é fixa (${o}). Engastar: você coloca a gema numa peça do tier 3.`, `プロンテラ広場にいます。タブは3つ。砕く：宝石は品質に応じて宝石の粉になります（${n}）。作る：宝石の粉${JEWEL_CRAFT_DUST}と${JEWEL_CRAFT_KAFRA.toLocaleString(qs())}カプラポイントで、選んだ色の宝石を、そのステータスか自分の職業のスキル付きで作ります。品質の確率は固定です（${o}）。はめる：宝石をTier 3の装備にはめます。`)) + wikiP(byLang("Las gemas son de la cuenta, en su propio saco, y no se comercian. Una pieza con gema queda ligada para siempre, aunque se la quites. Quitar una gema la rompe sin dar gem dust. Si el refine rompe la pieza, sus gemas se pierden con ella. La misma skill en dos piezas suma.", "Jewels belong to the account, in their own bag, and can’t be traded. A piece with a jewel stays bound forever, even if you take it out. Removing a jewel breaks it without giving gem dust. If refining breaks the piece, its jewels are lost with it. The same skill on two pieces stacks.", "寶石屬於帳號，放在專屬的袋子裡，不能交易。鑲過寶石的裝備會永久綁定，即使取下寶石也一樣。取下寶石會使其碎掉且不給寶石粉。精煉使裝備損毀時，寶石也會一起消失。同一技能的寶石在兩件裝備上會疊加。", "As gemas são da conta, em seu próprio saco, e não podem ser trocadas. Uma peça com gema fica vinculada para sempre, mesmo que você a tire. Tirar uma gema a quebra sem dar gem dust. Se o refino quebrar a peça, as gemas se perdem com ela. A mesma habilidade em duas peças se soma.", "宝石はアカウントのもので専用の袋に入り、取引できません。宝石をはめた装備は、外しても永久にアカウントに紐づきます。宝石を外すとダストにならずに砕けます。精錬で装備が壊れると、宝石も一緒に失われます。同じスキルの宝石を2つの装備にはめると効果が重なります。")))}`;
  },
};
function D0() {
  return [a3, P9, q9, I9, R9, B9, N9, O9, Q9, F9, z9, H9, tK, nK, oK, G9, U9, K9, V9, W9, X9];
}
let Ei = null;
let nm = "start";
function o3() {
  if (Ei != null) {
    Ei();
  }
}
function i3() {
  o3();
  const wkNavEl = byId("wk-nav"),
    wkDetailEl = byId("wk-detail"),
    wkSearchEl = byId("wk-search");
  wkSearchEl.value = "";
  wkSearchEl.placeholder = byLang(
    "Buscar en la wiki…",
    "Search the wiki…",
    "搜尋 Wiki…",
    "Pesquisar na wiki…",
    "ウィキを検索…",
  );
  let s = "";
  const n = () => {
      const u = D0();
      wkNavEl.innerHTML = u
        .map(
          (h) =>
            `<button class="stg-card wk-nav-card${h.id === nm && !s ? " sel" : ""}" data-sec="${h.id}"><span class="stg-face wk-face">${h.face()}</span><span class="stg-card-info"><b>${h.name()}</b><small>${h.sub()}</small></span></button>`,
        )
        .join("");
      wkNavEl.querySelectorAll("[data-sec]").forEach((el) => (el.onclick = () => o(el.dataset.sec)));
    },
    o = (u, h = "") => {
      var f, g;
      const m = D0().find((y) => y.id === u) ?? a3;
      if (
        ((nm = m.id),
        s && !h && ((s = ""), (wkSearchEl.value = "")),
        (wkDetailEl.innerHTML = m.render()),
        (wkDetailEl.scrollTop = 0),
        (f = m.bind) == null || f.call(m, wkDetailEl),
        n(),
        requestAnimationFrame(() => {
          var y;
          return (y = wkNavEl.querySelector(".sel")) == null
            ? undefined
            : y.scrollIntoView({ block: "nearest" });
        }),
        h)
      ) {
        iK(wkDetailEl, h);
        const el = wkDetailEl.querySelector(".wk-mark-hit"),
          el2 = el == null ? undefined : el.closest("[data-pane]");
        if (el && el2 && !el2.classList.contains("on")) {
          if ((g = wkDetailEl.querySelector(`[data-pane-tab="${el2.dataset.pane}"]`)) != null) {
            g.click();
          }
          el.scrollIntoView({ block: "center" });
        }
      }
    },
    i = () => {
      const u = Lc(s),
        h = [],
        div = document.createElement("div");
      for (const f of D0()) {
        div.innerHTML = f.render().replace(/</g, " <");
        const g = (div.textContent ?? "").replace(/\s+/g, " "),
          y = Lc(g);
        let p = 0;
        for (let idx = y.indexOf(u); idx >= 0; idx = y.indexOf(u, idx + u.length)) p++;
        if (!p && !Lc(f.name()).includes(u)) continue;
        const b = Math.max(0, y.indexOf(u)),
          v = Math.max(0, b - 60),
          x = g.slice(v, b + u.length + 90),
          k = b - v,
          M = `${v > 0 ? "…" : ""}${escapeHtml(x.slice(0, k))}<mark>${escapeHtml(x.slice(k, k + u.length))}</mark>${escapeHtml(x.slice(k + u.length))}…`;
        h.push({ s: f, snip: M, n: p });
      }
      h.sort((f, g) => g.n - f.n);
      wkDetailEl.innerHTML = `${wikiBanner(byLang("Búsqueda", "Search", "搜尋", "Pesquisa", "検索"), `«${escapeHtml(s)}»`, byLang(`${h.length} secciones`, `${h.length} sections`, `${h.length} 個章節`, `${h.length} seções`, `${h.length}件のセクション`), { tone: "wk-tone-blue" })}
      ${h.length ? h.map((f) => `<button class="wk-result" data-res="${f.s.id}"><span class="stg-face wk-face">${f.s.face()}</span><span><b>${f.s.name()}</b><small>${f.snip}</small></span><em>${f.n}</em></button>`).join("") : `<div class="info-panel">${byLang("No encuentro nada con eso. Prueba con otra palabra: «crítico», «refine», «AGI»…", "Nothing found. Try another word: “critical”, “refine”, “AGI”…", "找不到結果。試試其他關鍵字：「爆擊」「精煉」「AGI」…", "Não encontrei nada com isso. Tente outra palavra: «crítico», «refino», «AGI»…", "見つかりませんでした。別の言葉で試してください：「クリティカル」、「精錬」、「AGI」…")}</div>`}`;
      wkDetailEl.querySelectorAll("[data-res]").forEach((el) => (el.onclick = () => o(el.dataset.res, s)));
      wkNavEl.querySelectorAll(".sel").forEach((el) => el.classList.remove("sel"));
    };
  let r = 0;
  wkSearchEl.oninput = () => {
    clearTimeout(r);
    r = window.setTimeout(() => {
      s = wkSearchEl.value.trim();
      if (s.length >= 2) {
        i();
      } else {
        o(nm);
      }
    }, 160);
  };
  const l = (ev) => {
      if (ev.key === "Escape") {
        ev.stopPropagation();
        c();
      } else {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.stopImmediatePropagation();
        }
      }
    },
    c = () => {
      if (Ei != null) {
        Ei();
      }
    };
  Ei = () => {
    Ei = null;
    clearTimeout(r);
    window.removeEventListener("keydown", l, true);
    hidePanel("wiki");
  };
  window.addEventListener("keydown", l, true);
  byId("wk-close").onclick = c;
  showPanel("wiki");
  o(nm);
}
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const Lc = (a) => a.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
function iK(a, e) {
  var i;
  const t = Lc(e),
    treeWalker = document.createTreeWalker(a, NodeFilter.SHOW_TEXT),
    n = [];
  for (let r = treeWalker.nextNode(); r; r = treeWalker.nextNode()) {
    if (
      Lc(r.nodeValue ?? "").includes(t) &&
      !((i = r.parentElement) != null && i.closest("svg, option, script"))
    ) {
      n.push(r);
    }
  }
  let o = null;
  for (const r of n) {
    const nodeValue = r.nodeValue,
      idx = Lc(nodeValue).indexOf(t);
    if (idx < 0) continue;
    const u = r.splitText(idx);
    u.splitText(e.length);
    const mark = document.createElement("mark");
    mark.className = "wk-mark-hit";
    u.parentNode.replaceChild(mark, u);
    mark.appendChild(u);
    o ?? (o = mark);
  }
  if (o != null) {
    o.scrollIntoView({ block: "center" });
  }
}

export { i3, o3 };
