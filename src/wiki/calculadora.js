import {
  L9,
  Wa,
  byLang,
  formatNumber,
  jv,
  or,
  qs,
  vs,
  wikiBanner,
  wikiBox,
  wikiP,
  wikiPct,
  wikiTip,
  ys,
} from "./textos.js";
import {
  GP,
  NP,
  STAT_DEFS,
  VP,
  dU_2 as dU,
  iU_2 as iU,
  lU_2 as lU,
  rU_2 as rU,
  sf,
} from "../regras/status-do-jogador.js";

const P9 = {
  id: "stats",
  name: () => byLang("Estadísticas", "Stats", "素質", "Atributos", "ステータス"),
  sub: () => "STR · AGI · VIT · INT · DEX · LUK",
  face: () => or("📊"),
  render: () => {
    const a = { str: "💪", agi: "💨", vit: "❤️", int: "🔮", dex: "🎯", luk: "🍀" },
      e = STAT_DEFS.map(
        (statDef) =>
          `<div class="wk-stat wk-stat-${statDef.id}"><span class="wk-stat-e">${a[statDef.id]}</span><b>${statDef.name}</b><small>${statDef.desc}</small></div>`,
      ).join(""),
      t = [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 98].map((s) => [
        `${s} → ${s + 1}`,
        String(NP(s)),
        String(lU(s + 1)),
      ]);
    return `${wikiBanner(byLang("Estadísticas de RO", "RO stats", "RO 素質", "Atributos de RO", "ROのステータス"), byLang("Se reparten fuera de partida y cuentan en todas", "Spent outside runs, they apply to every run", "在局外分配，適用於每一局", "Distribuídos fora das partidas, aplicam-se a todas elas", "ラン外で振り、すべてのランに適用"), byLang("Personaje", "Character", "角色", "Personagem", "キャラクター"), { tone: "wk-tone-blue" })}
      ${wikiBox(byLang("Qué hace cada una", "What each one does", "各素質的作用", "O que cada um faz", "それぞれの効果"), `<div class="wk-stats">${e}</div>`)}
      ${wikiBox(
        byLang(
          "Calculadora de stats",
          "Stat calculator",
          "素質計算機",
          "Calculadora de atributos",
          "ステータス計算機",
        ),
        `<div class="wk-calc">
          <div class="wk-calc-in">
            ${STAT_DEFS.map((statDef) => vs(`wk-s-${statDef.id}`, statDef.name, 1, rU, ys.stats[statDef.id])).join("")}
            ${vs("wk-eqatk", byLang("ATK del equipo", "Gear ATK", "裝備 ATK", "ATQ dos equipamentos", "装備ATK"), 0, 400, ys.eqAtk)}
            ${vs("wk-eqmatk", byLang("MATK del equipo", "Gear MATK", "裝備 MATK", "ATQM dos equipamentos", "装備MATK"), 0, 400, ys.eqMatk)}
            <div class="tabs wk-rank"><button class="tab-btn${ys.rank === 1 ? " active" : ""}" data-rank="1">${byLang("1st job", "1st job", "一轉", "Primeira classe", "1次職")}</button><button class="tab-btn${ys.rank === 2 ? " active" : ""}" data-rank="2">${byLang("2nd job", "2nd job", "二轉", "Segunda classe", "2次職")}</button></div>
          </div>
          <div class="wk-calc-out" id="wk-calc-out"></div>
        </div>`,
      )}
      ${wikiBox(byLang("Puntos de estado", "Status points", "素質點數", "Pontos de atributo", "ステータスポイント"), wikiP(byLang(`Empiezas con <b>${iU}</b> puntos al crear el personaje y cada Base Lv te da <b>floor(nivel / 5) + 3</b> más: <b>${dU(99).toLocaleString(qs())}</b> en total a nivel 99. Subir una stat cuesta más cuanto más alta está, como en RO:`, `You start with <b>${iU}</b> points at character creation and every Base Lv grants <b>floor(level / 5) + 3</b> more: <b>${dU(99).toLocaleString(qs())}</b> in total at level 99. Raising a stat costs more the higher it is, just like RO:`, `建立角色時你有 <b>${iU}</b> 點，每個基本 Lv 再給 <b>floor(等級 / 5) + 3</b> 點：99 級時共 <b>${dU(99).toLocaleString(qs())}</b> 點。素質越高，提升所需的點數越多，就像在 RO 裡：`, `Você começa com <b>${iU}</b> pontos ao criar o personagem e cada Nv de Base dá mais <b>floor(nível / 5) + 3</b>: <b>${dU(99).toLocaleString(qs())}</b> no total no nível 99. Subir um atributo custa mais quanto mais alto ele está, como no RO:`, `キャラクター作成時に<b>${iU}</b>ポイントを持って始まり、ベースLvが上がるたびに<b>floor(レベル / 5) + 3</b>ポイント増えます：Lv 99で合計<b>${dU(99).toLocaleString(qs())}</b>です。ROと同じく、ステータスは高いほど上げるコストが増えます：`)) + Wa([byLang("Subida", "Raise", "提升", "Subida", "上昇"), byLang("Cuesta", "Cost", "花費", "Custo", "コスト"), byLang("Total gastado", "Total spent", "總花費", "Total gasto", "合計消費")], t, "wk-compact") + wikiTip(byLang("Puedes reiniciar las stats desde el panel del personaje cuando quieras.", "You can reset your stats from the character panel at any time.", "你隨時可以在角色面板重置素質。", "Você pode redefinir seus atributos pelo painel do personagem a qualquer momento.", "ステータスはキャラクターパネルからいつでもリセットできます。")))}`;
  },
  bind: (el) => {
    const el2 = el.querySelector("#wk-calc-out"),
      t = () => {
        const s = jv(),
          n = STAT_DEFS.reduce((l, c) => l + lU(ys.stats[c.id]), 0);
        let o = 1;
        for (; o < 99 && dU(o) < n; ) o++;
        const i = dU(o) >= n,
          r = (l, c, u = "") =>
            `<div class="wk-out-row"><span>${l}${u ? `<small>${u}</small>` : ""}</span><b>${c}</b></div>`;
        el2.innerHTML = `
        <div class="wk-out-group"><div class="wk-out-h">⚔️ ${byLang("Ataque", "Attack", "攻擊", "Ataque", "攻撃")}</div>
          ${r(byLang("ATK cuerpo a cuerpo", "Melee ATK", "近戰 ATK", "ATQ corpo a corpo", "近接ATK"), formatNumber(s.atk, 0), byLang("equipo + 3×STR", "gear + 3×STR", "裝備 + 3×STR", "equipamento + 3×FOR", "装備 + 3×STR"))}
          ${r(byLang("ATK a distancia", "Ranged ATK", "遠程 ATK", "ATQ a distância", "遠距離ATK"), formatNumber(s.atkRanged, 0), byLang("equipo + STR + 3×DEX", "gear + STR + 3×DEX", "裝備 + STR + 3×DEX", "equipamento + FOR + 3×DES", "装備 + STR + 3×DEX"))}
          ${r("MATK", formatNumber(s.matk, 0), byLang("equipo + 3×INT", "gear + 3×INT", "裝備 + 3×INT", "equipamento + 3×INT", "装備 + 3×INT"))}
          ${r(byLang("Poder de skills cuerpo a cuerpo", "Melee skill power", "近戰技能威力", "Poder das habilidades corpo a corpo", "近接スキル威力"), "×" + formatNumber(s.powerMelee, 2))}
          ${r(byLang("Poder de skills a distancia", "Ranged skill power", "遠程技能威力", "Poder das habilidades a distância", "遠距離スキル威力"), "×" + formatNumber(s.powerRanged, 2))}
          ${r(byLang("Poder de skills mágicas", "Magic skill power", "魔法技能威力", "Poder das habilidades mágicas", "魔法スキル威力"), "×" + formatNumber(s.powerMagic, 2))}
          ${r(byLang("Ataque básico cuerpo a cuerpo", "Melee basic attack", "近戰普通攻擊", "Ataque básico corpo a corpo", "近接の通常攻撃"), "×" + formatNumber(L9(s.powerMelee, s.jumpMelee, s), 2), byLang("raíz del poder", "square root of power", "威力的平方根", "raiz quadrada do poder", "威力の平方根"))}
        </div>
        <div class="wk-out-group"><div class="wk-out-h">⏱️ ${byLang("Ritmo", "Tempo", "節奏", "Ritmo", "テンポ")}</div>
          ${r(byLang("Celeridad", "Haste", "冷卻縮減", "Aceleração", "ヘイスト"), formatNumber(s.haste * 100, 1), byLang("AGI × 0,67", "AGI × 0.67", "AGI × 0.67", "AGI × 0,67", "AGI × 0.67"))}
          ${r(byLang("Enfriamiento de las skills", "Skill cooldowns", "技能冷卻", "Recarga das habilidades", "スキルのクールタイム"), "−" + wikiPct(1 - sf(s.haste), 1))}
          ${r(byLang("Casteo a un objetivo", "Single-target cast", "單體詠唱", "Conjuração em alvo único", "単体詠唱"), formatNumber(VP(GP.single, "single", s), 2) + " s", `${byLang("base", "base", "基礎", "base", "基本")} ${GP.single} s`)}
          ${r(byLang("Casteo zonal", "Area cast", "範圍詠唱", "Conjuração em área", "範囲詠唱"), formatNumber(VP(GP.area, "area", s), 2) + " s", `${byLang("base", "base", "基礎", "base", "基本")} ${GP.area} s`)}
          ${r(byLang("Doble casteo", "Double cast", "雙重詠唱", "Conjuração dupla", "ダブルキャスト"), wikiPct(s.doubleChance, 1))}
        </div>
        <div class="wk-out-group"><div class="wk-out-h">🛡️ ${byLang("Supervivencia", "Survival", "生存", "Sobrevivência", "生存")}</div>
          ${r(byLang("Vida máxima", "Max HP", "最大 HP", "HP máximo", "最大HP"), "+" + wikiPct(0.02 * ys.stats.vit, 0))}
          ${r(byLang("Regeneración", "Regeneration", "回復", "Regeneração", "自然回復"), formatNumber(s.regen, 1) + " HP/s")}
          ${r(byLang("Curación de la carne", "Meat heal", "肉的治療量", "Cura da carne", "肉の回復量"), "×" + formatNumber(s.potionMult, 2))}
          ${r("Flee", wikiPct(Math.min(0.5, s.flee), 1), byLang("tope 50%", "cap 50%", "上限 50%", "limite de 50%", "上限50%"))}
          ${r(byLang("Crítico", "Critical", "爆擊", "Crítico", "クリティカル"), wikiPct(s.critChance, 1), byLang("3% + 0,3% por LUK", "3% + 0.3% per LUK", "3% + 每點 LUK 0.3%", "3% + 0,3% por SOR", "3% + LUK1につき0.3%"))}
        </div>
        <div class="wk-out-foot ${i ? "" : "bad"}">${byLang(`Esta build gasta <b>${n}</b> puntos de estado: hace falta <b>Base Lv ${o}</b>.`, `This build spends <b>${n}</b> status points: it needs <b>Base Lv ${o}</b>.`, `這個配置花費 <b>${n}</b> 素質點數：需要 <b>基本 Lv ${o}</b>。`, `Esta build gasta <b>${n}</b> pontos de atributo: é preciso <b>Nv de Base ${o}</b>.`, `このビルドは<b>${n}</b>ステータスポイントを使います：<b>ベースLv ${o}</b>が必要です。`)}${i ? "" : " " + byLang("(¡No llega ni a nivel 99!)", "(Not even level 99 is enough!)", "（連 99 級都不夠！）", "(Não chega nem ao nível 99!)", "（Lv 99でも足りません！）")}</div>`;
      };
    for (const statDef of STAT_DEFS) {
      const el3 = el.querySelector(`#wk-s-${statDef.id}`);
      el3.oninput = () => {
        ys.stats[statDef.id] = +el3.value;
        el.querySelector(`#wk-s-${statDef.id}-v`).textContent = el3.value;
        t();
      };
    }
    for (const [s, n] of [
      ["wk-eqatk", "eqAtk"],
      ["wk-eqmatk", "eqMatk"],
    ]) {
      const el3 = el.querySelector(`#${s}`);
      el3.oninput = () => {
        ys[n] = +el3.value;
        el.querySelector(`#${s}-v`).textContent = el3.value;
        t();
      };
    }
    el.querySelectorAll("[data-rank]").forEach((el3) => {
      el3.onclick = () => {
        ys.rank = +el3.dataset.rank;
        el.querySelectorAll("[data-rank]").forEach((el4) => el4.classList.toggle("active", el4 === el3));
        t();
      };
    });
    t();
  },
};

export { P9 };
