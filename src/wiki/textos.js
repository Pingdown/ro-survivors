import { monsterIconUrl } from "../fases/segredos.js";
import { settings } from "../config/preferencias.js";
import { assets } from "../motor/recursos.js";
import { jE, translate } from "../i18n/traducao.js";
import { BASE_JOBS, jobInfo } from "../dados/classes.js";
import { Ap_2 as Ap, BP, pd } from "../entidades/atores.js";
import { MJ, SJ, bJ, wJ } from "../regras/status-do-jogador.js";
import { SKILL_SLOTS } from "../itens/qualidades.js";
import { SKILLS } from "../habilidades/registro.js";
import { AQ, CQ, MQ, nK, rK, sK } from "../habilidades/vending-e-classes-extras.js";

const byLang = (a, e, t, s, n) =>
  settings.lang === "es"
    ? translate(a)
    : settings.lang === "zh-TW" && t
      ? t
      : settings.lang === "pt-BR" && s
        ? s
        : settings.lang === "ja" && n
          ? n
          : e;
const qs = () => (settings.lang === "es" ? "es-ES" : settings.lang === "en" ? "en-US" : settings.lang);
const wikiPct = (a, e = 0) => `${(a * 100).toFixed(e).replace(".", jE() ? "," : ".")}%`;
const formatNumber = (a, e = 1) => (Math.round(a * 10 ** e) / 10 ** e).toLocaleString(qs());
const lo = (a) => assets.icons.get(a) ?? "";
const imgTag = (a, e = "") => (a ? `<img src="${a}" alt=""${e ? ` class="${e}"` : ""}>` : "");
const xs = (a) => new URL(`assets/stages/${a}.jpg`, document.baseURI).href;
const T9 = () => {
  const map = new Map();
  for (const [key, value] of Object.entries(MQ)) {
    if (SKILLS[key]) {
      map.set(value, [...(map.get(value) ?? []), SKILLS[key].name]);
    }
  }
  const e = (n, o) => map.set(n, [...(map.get(n) ?? []), o]);
  e(
    CQ.sword,
    byLang(
      "ataque básico de las líneas del Swordsman y del Archer",
      "Swordsman- and Archer-line basic attacks",
      "劍士系與弓箭手系的普通攻擊",
      "ataque básico das linhas do Espadachim e do Arqueiro",
      "剣士系とアーチャー系の通常攻撃",
    ),
  );
  e(
    rK,
    byLang(
      `cápsulas de ${SKILLS.vending.name}`,
      `${SKILLS.vending.name} capsules`,
      `${SKILLS.vending.name}的膠囊`,
      `cápsulas de ${SKILLS.vending.name}`,
      `${SKILLS.vending.name}のカプセル`,
    ),
  );
  e(
    AQ,
    byLang(
      "todo el veneno, de cualquier skill",
      "all poison, from any skill",
      "所有中毒傷害（任何技能）",
      "todo veneno, de qualquer habilidade",
      "すべての毒（どのスキルでも）",
    ),
  );
  const t = translate("Sombra errante");
  e(
    CQ.shadow,
    byLang(
      `ataque básico con ${t}`,
      `basic attacks during ${t}`,
      `${t}期間的普通攻擊`,
      `ataque básico durante ${t}`,
      `${t}中の通常攻撃`,
    ),
  );
  e(
    nK,
    byLang(
      "flechas de más del ataque básico con arco (todas menos la primera de cada objetivo)",
      "extra arrows of bow basic attacks (all but the first per target)",
      "弓普通攻擊的額外箭矢（每個目標第一支以外）",
      "flechas extras do ataque básico com arco (todas menos a primeira de cada alvo)",
      "弓の通常攻撃の追加の矢（各ターゲットの最初の1本以外）",
    ),
  );
  const name = SKILLS.shield_bash.name;
  e(
    sK.shield_bash,
    byLang(
      `${name} sin Deity, al jefe al que apunta`,
      `${name} without Deity, on the boss it aims at`,
      `${name}（無Deity）對其瞄準的首領`,
      `${name} sem Deity, no chefe que é o alvo`,
      `${name}（Deityなし、狙ったボスに）`,
    ),
  );
  return [...map]
    .sort((n, o) => n[0] - o[0])
    .map(([n, o]) =>
      wikiP(`<b>${n > 1 ? "+" : "−"}${Math.round(Math.abs(1 - n) * 100)}%</b> ${o.join(", ")}`),
    )
    .join("");
};
const wikiBox = (a, e, t = "") =>
  `<div class="stg-sec wk-box ${t}"><div class="box-title">${a}</div>${e}</div>`;
const wikiP = (a) => `<p class="wk-p">${a}</p>`;
const wikiTip = (a, e = "info") => `<div class="wk-tip ${e}">${a}</div>`;
const Do = (a) => `<div class="wk-formula">${a}</div>`;
const Ng = (a) =>
  `<div class="wk-chips">${a.map(([e, t]) => `<span class="wk-chip"><small>${e}</small><b>${t}</b></span>`).join("")}</div>`;
const Wa = (a, e, t = "") =>
  `<div class="wk-table-wrap"><table class="wk-table ${t}"><thead><tr>${a.map((s) => `<th>${s}</th>`).join("")}</tr></thead><tbody>${e.map((s) => `<tr>${s.map((n) => `<td>${n}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
function A9() {
  const a = (l) => `+${Math.round(l * 100)}%`,
    e = (l) => `${Math.round(l * 100)}`,
    t = byLang(
      "Cartas de nivel de cada skill",
      "Each skill's level-up cards",
      "各技能的升級卡片",
      "Cartas de nível de cada skill",
      "各スキルのレベルアップカード",
    ),
    s = byLang(
      "Cofres y pasivas",
      "Chests and passives",
      "寶箱與被動技能",
      "Baús e passivas",
      "宝箱とパッシブ",
    ),
    n = byLang("Daño", "Damage", "傷害", "Dano", "ダメージ"),
    o = byLang("Área", "Area", "範圍", "Área", "範囲"),
    i = byLang("Celeridad", "Haste", "冷卻縮減", "Aceleração", "ヘイスト");
  return [
    [t, n, Ap.dmg, a],
    [t, byLang("Daño del veneno", "Poison damage", "毒傷害", "Dano do veneno", "毒ダメージ"), Ap.poison, a],
    [t, i, Ap.cd, e],
    [s, n, pd.damageMult, a],
    [
      s,
      byLang("Daño crítico", "Critical damage", "爆擊傷害", "Dano crítico", "クリティカルダメージ"),
      pd.critMult,
      a,
    ],
    [s, i, pd.haste, e],
    [s, "EXP", pd.expMult, a],
    [s, byLang("Vida máxima", "Max HP", "最大 HP", "HP máximo", "最大HP"), pd.maxHp, a],
    [
      byLang(
        "Todo lo de la partida junto",
        "Everything from the run together",
        "本局所有來源合計",
        "Tudo da partida junto",
        "ランで得た分の合計",
      ),
      o,
      BP,
      a,
    ],
  ].map(([l, c, u, h]) => [l, c, h(u[0]), h(u[1])]);
}
const wikiBanner = (
  a,
  e,
  t,
  s = {},
) => `<div class="stg-banner wk-banner ${s.tone ?? ""}"${s.art ? ` style="--art:url('${s.art}')"` : ""}>
    <span class="stg-banner-lv">${t}</span>
    ${s.face ? `<span class="stg-banner-mvp">${s.face}</span>` : ""}
    <div class="stg-banner-text"><b>${a}</b><small>${e}</small></div>
  </div>`;
const vs = (a, e, t, s, n, o = 1) =>
  `<label class="wk-slider"><span>${e}</span><input type="range" id="${a}" min="${t}" max="${s}" step="${o}" value="${n}"><output id="${a}-v">${n}</output></label>`;
function qr(a) {
  const xMin = a.xMin ?? 0,
    yMin = a.yMin ?? 0,
    c = (v) => 46 + ((v - xMin) / (a.xMax - xMin)) * 502,
    u = (v) => 12 + (1 - (Math.min(a.yMax, Math.max(yMin, v)) - yMin) / (a.yMax - yMin)) * 178,
    xFmt = a.xFmt ?? ((v) => formatNumber(v, 0)),
    yFmt = a.yFmt ?? ((v) => formatNumber(v, 1));
  let f = "";
  const yTicks = a.yTicks ?? 4;
  for (let v = 0; v <= yTicks; v++) {
    const x = yMin + ((a.yMax - yMin) * v) / yTicks;
    f += `<line x1="46" x2="548" y1="${u(x)}" y2="${u(x)}" class="wk-grid"/><text x="40" y="${u(x) + 4}" text-anchor="end" class="wk-axis">${yFmt(x)}</text>`;
  }
  for (let v = 0; v <= 5; v++) {
    const x = xMin + ((a.xMax - xMin) * v) / 5;
    f += `<text x="${c(x)}" y="210" text-anchor="middle" class="wk-axis">${xFmt(x)}</text>`;
  }
  const y = a.series
    .map((sery) => {
      const x = [];
      for (let k = 0; k <= 120; k++) {
        const M = xMin + ((a.xMax - xMin) * k) / 120;
        x.push(`${c(M).toFixed(1)},${u(sery.fn(M)).toFixed(1)}`);
      }
      return `<polyline points="${x.join(" ")}" fill="none" stroke="${sery.color}" stroke-width="2.5" stroke-linejoin="round"${sery.dash ? ' stroke-dasharray="6 5"' : ""}/>`;
    })
    .join("");
  let p = "";
  if (a.marker !== undefined) {
    const v = c(Math.min(a.xMax, Math.max(xMin, a.marker)));
    p = `<line x1="${v}" x2="${v}" y1="12" y2="190" class="wk-mark"/>`;
    for (const sery of a.series)
      p += `<circle cx="${v}" cy="${u(sery.fn(a.marker))}" r="4.5" fill="#fff" stroke="${sery.color}" stroke-width="2.5"/>`;
  }
  const b = a.series
    .map((sery) => `<span><i style="background:${sery.color}"></i>${sery.label}</span>`)
    .join("");
  return `<div class="wk-chart"><svg viewBox="0 0 560 220" preserveAspectRatio="xMidYMid meet">${f}<line x1="46" x2="46" y1="12" y2="190" class="wk-axisline"/><line x1="46" x2="548" y1="190" y2="190" class="wk-axisline"/>${y}${p}</svg><div class="wk-legend">${b}${a.xLabel ? `<em>${a.xLabel}</em>` : ""}</div></div>`;
}
const Ls = {
  blue: "#3a5bb4",
  sky: "#6f8fd8",
  orange: "#f08a20",
  green: "#3cb65a",
  violet: "#9b5fe0",
  red: "#d9534f",
};
const ys = { stats: { str: 40, agi: 30, vit: 20, int: 1, dex: 30, luk: 10 }, rank: 1, eqAtk: 30, eqMatk: 0 };
function jv() {
  const a = bJ(jobInfo("swordsman"));
  Object.assign(a, ys.stats);
  a.atk = ys.eqAtk;
  a.matk = ys.eqMatk;
  MJ(a, ys.rank);
  return a;
}
function L9(a, e, t) {
  return Math.pow(a / e, Math.min(1, 0.5 + t.basicExpBonus)) * e;
}
const j9 = { reroll: "🔄", reroll_card: "🃏", banish: "🚫", banish_up: "✂️", focus: "🎯", deity: "🌟" };
const or = (a) => `<span class="wk-emoji">${a}</span>`;
const a3 = {
  id: "start",
  name: () => byLang("Cómo se juega", "How to play", "怎麼玩", "Como jogar", "遊び方"),
  sub: () =>
    byLang(
      "El ciclo de una partida",
      "The loop of a run",
      "一局遊戲的循環",
      "O ciclo de uma partida",
      "ランの流れ",
    ),
  face: () => or("📖"),
  render: () => {
    const a = [
      [
        "🏰",
        byLang("La plaza", "The plaza", "廣場", "A praça", "広場"),
        byLang(
          "Prontera es tu base. Aquí hablas con los NPCs, repartes stats y talentos, equipas lo que has conseguido y quedas con otros jugadores.",
          "Prontera is your base. Talk to the NPCs, spend stats and talents, equip your loot and meet other players.",
          "普隆德拉是你的基地。和 NPC 交談、分配素質與天賦、裝備戰利品，並認識其他玩家。",
          "Prontera é sua base. Converse com os NPCs, distribua pontos de atributo e talento, equipe os itens obtidos e encontre outros jogadores.",
          "プロンテラが拠点です。NPCと話し、ステータスとタレントを振り、戦利品を装備して、他のプレイヤーと交流しましょう。",
        ),
      ],
      [
        "🗺️",
        byLang("La expedición", "The expedition", "遠征", "A expedição", "遠征"),
        byLang(
          "El Capitán de expediciones te lleva a un stage. Cada partida empieza a nivel 1 de partida, sin skills salvo el ataque básico.",
          "The Expedition Captain sends you to a stage. Every run starts at run level 1 with only your basic attack.",
          "遠征隊長會派你前往關卡。每局都從本局等級 1 開始，只有普通攻擊。",
          "O Capitão de Expedições leva você a uma fase. Cada partida começa no nível de partida 1, sem habilidades além do ataque básico.",
          "遠征隊長がステージへ送り出してくれます。どのランもランLv 1、通常攻撃だけの状態から始まります。",
        ),
      ],
      [
        "⚔️",
        byLang("Sobrevivir", "Survive", "生存", "Sobreviva", "生き残る"),
        byLang(
          "Solo te mueves: el ataque básico y las skills se lanzan solos en cuanto están listos y tienen a alguien a su alcance.",
          "You only move: your basic attack and skills fire on their own as soon as they are ready and have a target in range.",
          "你只需要移動：普通攻擊與技能只要準備好、射程內有目標就會自動施放。",
          "Você só precisa se mover: seu ataque básico e suas habilidades são usados automaticamente assim que estão prontos e há um alvo ao alcance.",
          "操作は移動だけ。通常攻撃とスキルは、準備ができて射程内にターゲットがいれば自動で発動します。",
        ),
      ],
      [
        "💎",
        byLang("Subir de nivel", "Level up", "升級", "Suba de nível", "レベルアップ"),
        byLang(
          `Los monstruos sueltan gemas de EXP. Cada nivel de partida eliges una de 3 cartas: una skill nueva (hasta ${SKILL_SLOTS} huecos en 1st job, ${SKILL_SLOTS + 1} en 2nd job) o una mejora de las que ya tienes.`,
          `Monsters drop EXP gems. Every run level you pick one of 3 cards: a new skill (up to ${SKILL_SLOTS} slots as a 1st job, ${SKILL_SLOTS + 1} as a 2nd job) or an upgrade to one you own.`,
          `怪物會掉落經驗寶石。本局每升一級就從 3 張卡片中選一張：新技能（一轉最多 ${SKILL_SLOTS} 個欄位，二轉 ${SKILL_SLOTS + 1} 個）或已有技能的強化。`,
          `Os monstros soltam gemas de EXP. A cada nível de partida, você escolhe uma de 3 cartas: uma habilidade nova (até ${SKILL_SLOTS} espaços na primeira classe, ${SKILL_SLOTS + 1} na segunda) ou uma melhoria das que já tem.`,
          `モンスターはEXPジェムをドロップします。ランLvが上がるたびに3枚のカードから1枚を選びます：新しいスキル（1次職は最大${SKILL_SLOTS}スロット、2次職は${SKILL_SLOTS + 1}スロット）か、所持スキルの強化です。`,
        ),
      ],
      [
        "🎁",
        byLang("Cofres", "Chests", "寶箱", "Baús", "宝箱"),
        byLang(
          "Las élites sueltan cofres. Abrirlos cuesta zeny y te dan piezas de partida (pociones, elixires, bendiciones, platos y Artefactos).",
          "Elites drop chests. Opening them costs zeny and grants run items (potions, elixirs, blessings, dishes and Artifacts).",
          "菁英會掉落寶箱。開啟需要金幣，可獲得本局道具（藥水、秘藥、祝福、料理與神器）。",
          "As elites soltam baús. Abri-los custa zeny e dá peças de partida (poções, elixires, bênçãos, pratos e Artefatos).",
          "エリートは宝箱をドロップします。開けるにはZenyが必要で、ラン用アイテム（ポーション、エリクサー、祝福、料理、神器）が手に入ります。",
        ),
      ],
      [
        "👑",
        byLang("Jefes y MVP", "Bosses and MVP", "頭目與 MVP", "Chefes e MVPs", "ボスとMVP"),
        byLang(
          "Los minijefes salen a su minuto y el MVP al final. Vencer al MVP abre el siguiente stage para ese personaje.",
          "Mini bosses arrive on schedule and the MVP at the end. Beating the MVP unlocks the next stage for that character.",
          "小頭目會按時出現，MVP 在最後登場。擊敗 MVP 會為該角色解鎖下一個關卡。",
          "Os minichefes aparecem no minuto deles e o MVP no final. Vencer o MVP abre a fase seguinte para esse personagem.",
          "ミニボスは決まった時間に、MVPは最後に現れます。MVPを倒すと、そのキャラクターで次のステージが解放されます。",
        ),
      ],
      [
        "📈",
        byLang("Progreso", "Progress", "成長", "Progresso", "成長"),
        byLang(
          "Al acabar te llevas EXP de personaje (Base Lv y Job Lv), el equipo y las cartas que hayas cogido. Eso es lo que te hace más fuerte para el siguiente intento.",
          "When the run ends you keep character EXP (Base Lv and Job Lv), gear and cards. That is what makes you stronger for the next attempt.",
          "一局結束後，你保留角色經驗（基本等級與職業等級）、裝備與卡片。這就是讓你在下一次挑戰變得更強的東西。",
          "Ao terminar a partida, você mantém a EXP do personagem (nível de base e de classe), os equipamentos e as cartas. Isso fortalece você para a próxima tentativa.",
          "ランが終わっても、キャラクターのEXP（ベースLvとジョブLv）、装備、カードは残ります。それが次の挑戦での強さになります。",
        ),
      ],
    ];
    return `${wikiBanner(byLang("Bienvenido a la Biblioteca", "Welcome to the Library", "歡迎來到圖書館", "Bem-vindo à Biblioteca", "図書館へようこそ"), byLang("Todo lo que necesitas saber para sobrevivir a la horda", "Everything you need to survive the horde", "在怪物群中生存所需的一切知識", "Tudo o que você precisa para sobreviver à horda", "大群を生き抜くためのすべて"), byLang("Wiki", "Wiki", "Wiki", "Wiki", "Wiki"), { art: xs("prontera"), face: imgTag(monsterIconUrl("npc_librarian", 2)) })}
      ${wikiBox(byLang("El ciclo del juego", "The game loop", "遊戲循環", "O ciclo do jogo", "ゲームの流れ"), `<div class="wk-steps">${a.map(([e, t, s], n) => `<div class="wk-step"><span class="wk-step-n">${n + 1}</span><span class="wk-step-e">${e}</span><b>${t}</b><small>${s}</small></div>`).join("")}</div>`)}
      ${wikiBox(
        byLang(
          "En cada nivel de partida",
          "Every run level",
          "每個本局等級",
          "A cada nível de partida",
          "ランLvごと",
        ),
        Ng([
          [byLang("Daño", "Damage", "傷害", "Dano", "ダメージ"), `+${wikiPct(SJ)}`],
          [byLang("Vida máxima", "Max HP", "最大 HP", "HP máximo", "最大HP"), `+${wikiPct(wJ, 1)}`],
          [
            byLang(
              "Curación al subir",
              "Heal on level up",
              "升級時治療",
              "Cura ao subir de nível",
              "レベルアップ時の回復",
            ),
            wikiPct(bJ(BASE_JOBS[0]).levelUpHeal),
          ],
          [
            byLang("Cartas a elegir", "Cards to choose", "可選卡片", "Cartas para escolher", "選べるカード"),
            "3",
          ],
        ]) +
          wikiP(
            byLang(
              "Estos bonus se multiplican sobre todo lo demás: a nivel 30 de partida pegas un 87% más que a nivel 1 con las mismas cartas.",
              "These bonuses multiply on top of everything else: at run level 30 you hit 87% harder than at level 1 with the same cards.",
              "這些加成會乘在其他所有加成之上：本局等級 30 時，同樣的卡片打出的傷害比等級 1 高 87%。",
              "Esses bônus são multiplicados sobre todos os demais: no nível de partida 30, você causa 87% mais dano do que no nível 1 com as mesmas cartas.",
              "これらのボーナスは他のすべてに乗算されます：同じカードでも、ランLv 30ではLv 1より87%強く攻撃できます。",
            ),
          ),
      )}
      ${wikiBox(
        byLang("Controles", "Controls", "操作", "Controles", "操作"),
        Wa(
          [
            byLang("Acción", "Action", "動作", "Ação", "アクション"),
            byLang(
              "Teclado y ratón",
              "Keyboard & mouse",
              "鍵盤與滑鼠",
              "Teclado e mouse",
              "キーボード＆マウス",
            ),
            byLang(
              "Móvil / mando",
              "Mobile / gamepad",
              "手機／手把",
              "Celular / controle",
              "モバイル / ゲームパッド",
            ),
          ],
          [
            [
              byLang("Moverse", "Move", "移動", "Mover-se", "移動"),
              "WASD · " +
                byLang("flechas", "arrows", "方向鍵", "setas", "矢印キー") +
                " · " +
                byLang("clic", "click", "點擊", "clique", "クリック"),
              byLang(
                "joystick táctil · stick izquierdo",
                "touch joystick · left stick",
                "觸控搖桿 · 左搖桿",
                "controle virtual por toque · analógico esquerdo",
                "タッチジョイスティック · 左スティック",
              ),
            ],
            [
              byLang("Medidor de daño", "Damage meter", "傷害統計", "Medidor de dano", "ダメージメーター"),
              "K",
              byLang(
                "botón del minimapa",
                "minimap button",
                "小地圖按鈕",
                "botão do minimapa",
                "ミニマップのボタン",
              ),
            ],
            [
              byLang(
                "Pausa / cerrar ventanas",
                "Pause / close windows",
                "暫停／關閉視窗",
                "Pausar / fechar janelas",
                "ポーズ / ウィンドウを閉じる",
              ),
              "Esc",
              "Start · B",
            ],
            [
              byLang("Elegir carta", "Pick a card", "選擇卡片", "Escolher uma carta", "カードを選ぶ"),
              byLang("clic", "click", "點擊", "clique", "クリック"),
              byLang("toque · A", "tap · A", "點擊 · A", "toque · A", "タップ · A"),
            ],
          ],
        ),
      )}
      ${wikiP(byLang("El mando se puede apagar en Opciones › Controles › Usar mando (solo en ese navegador). Con un mando genérico, si L2 y R2 mueven además un eje, el juego lo nota al pulsarlos y los trata como LT/RT.", "The controller can be turned off in Options › Controls › Use controller (only in that browser). With a generic controller, if L2 and R2 also move an axis, the game notices when you press them and treats them as LT/RT.", "手把可在「選項 › 操作 › 使用手把」中關閉（僅限該瀏覽器）。使用通用手把時，如果 L2 和 R2 同時會移動一個軸，遊戲會在按下時察覺，並把它們當成 LT/RT。", "O controle pode ser desligado em Opções › Controles › Usar controle (só nesse navegador). Com um controle genérico, se L2 e R2 também movem um eixo, o jogo percebe ao apertá-los e os trata como LT/RT.", "コントローラーは 設定 › 操作 › コントローラーを使う でオフにできます（そのブラウザのみ）。汎用コントローラーでL2とR2が軸も動かす場合、押したときにゲームが検知してLT/RTとして扱います。"))}
      ${wikiTip(byLang("Consejo: al principio de cada partida hay un arranque suave de 30 segundos en el que salen menos monstruos y más despacio. Aprovéchalo para coger tu primera skill.", "Tip: every run starts with a 30-second soft opening with fewer, slower monsters. Use it to grab your first skill.", "提示：每局開頭有 30 秒的緩衝期，怪物較少也較慢。趁這段時間拿到你的第一個技能。", "Dica: toda partida começa com 30 segundos mais tranquilos, com menos monstros e mais lentos. Aproveite para obter sua primeira habilidade.", "ヒント：どのランも最初の30秒は、モンスターが少なく遅い助走の時間です。その間に最初のスキルを手に入れましょう。"), "good")}`;
  },
};

export {
  A9,
  Do,
  L9,
  Ls,
  Ng,
  T9,
  Wa,
  a3,
  byLang,
  formatNumber,
  imgTag,
  j9,
  jv,
  lo,
  or,
  qr,
  qs,
  vs,
  wikiBanner,
  wikiBox,
  wikiP,
  wikiPct,
  wikiTip,
  xs,
  ys,
};
