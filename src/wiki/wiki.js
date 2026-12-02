import { MAX_REFINE, ic_2 as ic } from "../itens/refino.js";
import { Si, Wn, Wo, bi, gn, tl, un, vu } from "../pets/pets.js";
import { STAGES } from "../fases/fases.js";
import { Bi, Ew, Ga, nC } from "../conta/conta-e-personagens.js";
import { Fi } from "../fases/dificuldade.js";
import { monsterIconUrl } from "../fases/segredos.js";
import {
  A9,
  Do,
  Ls,
  Ng,
  T9,
  Wa,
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
} from "./textos.js";
import { itemIconUrl } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { BASE_JOBS, SECOND_JOBS, jobInfo, promotionsFor } from "../dados/classes.js";
import { MONSTERS } from "../dados/monstros.js";
import { CX, STAGE_SCRIPTS } from "../dados/fases-e-save.js";
import { XX, ZO_2 as ZO } from "../dados/bonus-de-status.js";
import { BP, aU_2 as aU, li } from "../entidades/atores.js";
import {
  OP,
  SJ,
  bJ,
  hU_2 as hU,
  mU_2 as mU,
  pU_2 as pU,
  sf,
  statCurve,
  vU,
  xJ,
} from "../regras/status-do-jogador.js";
import {
  GU,
  HU,
  NU_2 as NU,
  OU_2 as OU,
  QUALITIES,
  Rw,
  SKILL_SLOTS,
  jJ,
  ml_2 as ml,
} from "../itens/qualidades.js";
import { uk } from "../efeitos/pocoes.js";
import { POTIONS } from "../dados/pocoes.js";
import { dQ, kp_2, uQ } from "../regras/divindades.js";
import { SKILLS } from "../habilidades/registro.js";
import { EQ } from "../habilidades/vending-e-classes-extras.js";
import { Dp_2 as Dp, PQ, XT } from "../habilidades/conjuracao.js";
import { JT_2 as JT } from "../talentos/arvores.js";
import { $K, GQ, NQ, XK } from "../talentos/regras.js";

const q9 = {
  id: "damage",
  name: () =>
    byLang(
      "Daño: ATK y MATK",
      "Damage: ATK & MATK",
      "傷害：ATK 與 MATK",
      "Dano: ATQ e ATQM",
      "ダメージ：ATKとMATK",
    ),
  sub: () =>
    byLang(
      "Cómo se calcula cada golpe",
      "How every hit is computed",
      "每一擊如何計算",
      "Como cada golpe é calculado",
      "一撃ごとの計算方法",
    ),
  face: () => or("💥"),
  render: () => {
    const a = jv(),
      e = mU[1],
      t = [0, 30, 60, 90, 120, 150, 180, 240, 300].map((n) => [
        String(n),
        "×" + formatNumber(statCurve(n, 1), 2),
        "×" + formatNumber(statCurve(n, 2), 2),
        "×" + formatNumber(Math.sqrt(statCurve(n, 1)), 2),
      ]),
      s = [
        [
          byLang("Daño base", "Base damage", "基礎傷害", "Dano base", "基本ダメージ"),
          byLang(
            "el propio de la skill: no cambia en toda la partida",
            "the skill’s own value: it never changes during the run",
            "技能本身的數值：本局中不會改變",
            "o da própria habilidade: não muda durante a partida",
            "スキル固有の値：ラン中は変わりません",
          ),
        ],
        [
          byLang("× (1 + mejoras)", "× (1 + upgrades)", "× (1 + 強化)", "× (1 + melhorias)", "× (1 + 強化)"),
          byLang(
            "mejoras de daño de las cartas y talentos de la skill (se suman)",
            "damage upgrades from cards and the skill’s talents (additive)",
            "來自卡片與技能天賦的傷害強化（加算）",
            "melhorias de dano das cartas e talentos da habilidade (somam)",
            "カードとスキルのタレントによるダメージ強化（加算）",
          ),
        ],
        [
          byLang("× Poder", "× Power", "× 威力", "× Poder", "× 威力"),
          byLang(
            "ATK cuerpo a cuerpo, ATK a distancia o MATK, según la skill",
            "melee ATK, ranged ATK or MATK, depending on the skill",
            "依技能而定：近戰 ATK、遠程 ATK 或 MATK",
            "ATQ corpo a corpo, ATQ à distância ou ATQM, conforme a habilidade",
            "スキルに応じて近接ATK、遠距離ATK、またはMATK",
          ),
        ],
        [
          byLang("× Daño", "× Damage", "× 傷害", "× Dano", "× ダメージ"),
          byLang(
            "bonus de daño del equipo, cofres y talentos, × nivel de partida, × buffs",
            "damage bonuses from gear, chests and talents, × run level, × buffs",
            "來自裝備、寶箱與天賦的傷害加成，× 本局等級，× 增益",
            "bônus de dano do equipamento, baús e talentos, × nível de partida, × buffs",
            "装備・宝箱・タレントのダメージボーナス、× ランLv、× バフ",
          ),
        ],
        [
          byLang("× 90–110%", "× 90–110%", "× 90–110%", "× 90–110%", "× 90–110%"),
          byLang(
            "variación aleatoria de cada golpe",
            "random variance of every hit",
            "每一擊的隨機浮動",
            "variação aleatória de cada golpe",
            "一撃ごとのランダムな振れ幅",
          ),
        ],
        [
          byLang("× Crítico", "× Critical", "× 爆擊", "× Crítico", "× クリティカル"),
          byLang(
            `si es crítico: ×${formatNumber(bJ(BASE_JOBS[0]).critMult, 1)} de base, más el daño crítico que sumes`,
            `on a crit: ×${formatNumber(bJ(BASE_JOBS[0]).critMult, 1)} base, plus any critical damage you add`,
            `爆擊時：基礎 ×${formatNumber(bJ(BASE_JOBS[0]).critMult, 1)}，再加上你額外的爆擊傷害`,
            `se for crítico: ×${formatNumber(bJ(BASE_JOBS[0]).critMult, 1)} de base, mais o dano crítico que você somar`,
            `クリティカル時：基本×${formatNumber(bJ(BASE_JOBS[0]).critMult, 1)}、さらに追加したクリティカルダメージ分`,
          ),
        ],
        [
          byLang("× Objetivo", "× Target", "× 目標", "× Alvo", "× ターゲット"),
          byLang(
            "jefes, élites, no-muertos, marcados, envenenados, petrificados…",
            "bosses, elites, undead, marked, poisoned, petrified targets…",
            "頭目、菁英、不死族、被標記、中毒、石化的目標…",
            "chefes, elites, mortos-vivos, marcados, envenenados, petrificados…",
            "ボス、エリート、不死、マーク、毒、石化状態のターゲット…",
          ),
        ],
        [
          byLang("× Elemento", "× Element", "× 屬性", "× Elemento", "× 属性"),
          byLang(
            "×1,5 si el elemento de la skill le gana al del monstruo y ×0,75 si es el mismo (agua, fuego, tierra, viento o sagrado). Agua > Fuego > Tierra > Viento > Agua; Sagrado > Sombra y No muerto; Fantasma > Fantasma; lo neutro, siempre ×1. El número sale naranja si es eficaz y gris si lo resiste",
            "×1.5 if the skill’s element beats the monster’s and ×0.75 if it is the same (water, fire, earth, wind or holy). Water > Fire > Earth > Wind > Water; Holy > Shadow and Undead; Ghost > Ghost; neutral is always ×1. The number turns orange when effective and grey when resisted",
            "技能屬性剋制怪物屬性時 ×1.5，屬性相同時 ×0.75（水、火、地、風或神聖）。水 > 火 > 地 > 風 > 水；神聖 > 暗影與不死；念 > 念；無屬性一律 ×1。有效時數字為橘色，被抵抗時為灰色",
            "×1,5 se o elemento da skill vence o do monstro e ×0,75 se for o mesmo (água, fogo, terra, vento ou sagrado). Água > Fogo > Terra > Vento > Água; Sagrado > Sombra e Morto-vivo; Fantasma > Fantasma; o neutro, sempre ×1. O número fica laranja quando é eficaz e cinza quando é resistido",
            "スキルの属性がモンスターの属性に有利なら×1.5、同じ属性なら×0.75（水・火・地・風・聖）。水 > 火 > 地 > 風 > 水、聖 > 影と不死、念 > 念、無属性は常に×1。有効なら数字がオレンジ、耐性ならグレーになります",
          ),
        ],
      ];
    return `${wikiBanner(byLang("ATK, MATK y poder", "ATK, MATK and power", "ATK、MATK 與威力", "ATQ, ATQM e poder", "ATK、MATK、威力"), byLang("El mismo número decide el daño de cada skill", "One number scales every skill", "一個數字決定所有技能的強度", "O mesmo número decide o dano de cada habilidade", "ひとつの数値がすべてのスキルを強化"), byLang("Combate", "Combat", "戰鬥", "Combate", "戦闘"), { tone: "wk-tone-orange" })}
      ${wikiBox(byLang("La cadena del daño", "The damage chain", "傷害鏈", "A cadeia do dano", "ダメージの連鎖"), `<div class="wk-pipe">${s.map(([n, o]) => `<div class="wk-pipe-step"><b>${n}</b><small>${o}</small></div>`).join('<span class="wk-pipe-arrow">➜</span>')}</div>`)}
      ${wikiBox(
        byLang(
          "De dónde sale el ATK y el MATK",
          "Where ATK and MATK come from",
          "ATK 與 MATK 從何而來",
          "De onde vêm o ATQ e o ATQM",
          "ATKとMATKの出どころ",
        ),
        `<div class="wk-trio">
          <div class="wk-trio-c melee"><b>⚔️ ${byLang("Cuerpo a cuerpo", "Melee", "近戰", "Corpo a corpo", "近接")}</b>${Do(byLang("ATK equipo + 3 × STR", "Gear ATK + 3 × STR", "裝備 ATK + 3 × STR", "ATQ do equipamento + 3 × FOR", "装備ATK + 3 × STR"))}<small>${byLang("Bash, Mammonite, Envenom, golpes con arma…", "Bash, Mammonite, Envenom, weapon strikes…", "狂擊、金錢攻擊、施毒、武器打擊…", "Golpe Fulminante, Mammonita, Envenenar, golpes com arma…", "バッシュ、メマーナイト、インベナム、武器攻撃…")}</small></div>
          <div class="wk-trio-c ranged"><b>🏹 ${byLang("A distancia", "Ranged", "遠程", "À distância", "遠距離")}</b>${Do(byLang("ATK equipo + STR + 3 × DEX", "Gear ATK + STR + 3 × DEX", "裝備 ATK + STR + 3 × DEX", "ATQ do equipamento + FOR + 3 × DES", "装備ATK + STR + 3 × DEX"))}<small>${byLang("Double Strafe, flechas, shurikens, balas…", "Double Strafe, arrows, shuriken, bullets…", "二連矢、箭矢、手裡劍、子彈…", "Rajada de Flechas, flechas, shurikens, balas…", "ダブルストレイフィング、矢、手裏剣、弾丸…")}</small></div>
          <div class="wk-trio-c magic"><b>🔮 ${byLang("Mágico", "Magic", "魔法", "Mágico", "魔法")}</b>${Do(byLang("MATK equipo + 3 × INT", "Gear MATK + 3 × INT", "裝備 MATK + 3 × INT", "ATQM do equipamento + 3 × INT", "装備MATK + 3 × INT"))}<small>${byLang("Bolts, Soul Strike, Heal, Holy Light…", "Bolts, Soul Strike, Heal, Holy Light…", "箭術、聖靈召喚、治癒術、神聖之光…", "Lanças, Espíritos Anciões, Curar, Luz Divina…", "ボルト系、ソウルストライク、ヒール、ホーリーライト…")}</small></div>
        </div>` +
          wikiTip(
            byLang(
              "Lo que usa cada skill lo deciden sus etiquetas, no tu job: un Acolyte con STR pega con la maza igual de bien que con magia si la skill es física. Las skills híbridas (Arcane Shot, Flecha ígnea) suman el ATK a distancia y el MATK.",
              "What each skill uses is decided by its tags, not your job: an Acolyte with STR hits just as hard with a mace if the skill is physical. Hybrid skills (Arcane Shot, Fire Arrow) add ranged ATK and MATK together.",
              "技能使用哪種數值由技能標籤決定，而不是你的職業：若技能是物理的，有 STR 的服事拿鈍器一樣打得很痛。混合技能（奧術射擊、火焰箭）會把遠程 ATK 與 MATK 加總。",
              "O que cada habilidade usa é decidido pelas etiquetas dela, não pela sua classe: um Acolyte com FOR bate com a maça tão bem quanto com magia se a habilidade for física. As habilidades híbridas (Disparo Arcano, Flecha de Fogo) somam o ATQ à distância e o ATQM.",
              "各スキルが何を使うかは職業ではなくタグで決まります：物理スキルなら、STRのアコライトもメイスで同じだけ強く殴れます。ハイブリッドスキル（アルカナショット、ファイアーアロー）は遠距離ATKとMATKを合算します。",
            ),
          ) +
          wikiTip(
            byLang(
              "Pasado 50, cada punto de STR, INT o DEX suma menos ATK/MATK que el anterior (con 99 cuenta como unos 79), aunque nunca deja de sumar. El ATK y el MATK del equipo cuentan enteros.",
              "Past 50, each STR, INT or DEX point adds less ATK/MATK than the one before (99 counts as about 79), though it never stops adding. Gear ATK and MATK count in full.",
              "超過 50 後，每點 STR、INT 或 DEX 增加的 ATK/MATK 會比前一點少（99 點約等於 79 點），但永遠不會停止增加。裝備的 ATK 與 MATK 全額計算。",
              "Passado 50, cada ponto de FOR, INT ou DES soma menos ATQ/ATQM que o anterior (com 99 conta como uns 79), mas nunca deixa de somar. O ATQ e o ATQM do equipamento contam inteiros.",
              "50を超えると、STR・INT・DEXは1ポイントごとに増えるATK/MATKが前より少なくなります（99で約79相当）。ただし増加が止まることはありません。装備のATKとMATKはそのまま加算されます。",
            ),
          ),
      )}
      ${wikiBox(byLang("El poder: una curva que acelera", "Power: an accelerating curve", "威力：加速成長的曲線", "O poder: uma curva que acelera", "威力：加速する曲線"), wikiP(byLang("El ATK no suma daño plano: se convierte en un <b>multiplicador de poder</b>. Los primeros puntos apenas se notan y los últimos muchísimo. El 2nd job usa la misma curva y rinde ×1,1 lo que daría el 1st job con las mismas stats; además, algunas skills del 1st job pegan menos con ciertos 2nd jobs.", "ATK does not add flat damage: it becomes a <b>power multiplier</b>. The first points barely show and the last ones are huge. 2nd jobs use the same curve and yield ×1.1 what the 1st job would with the same stats; also, some 1st-job skills hit less with certain 2nd jobs.", "ATK 不是增加固定傷害，而是轉換成<b>威力倍率</b>。前幾點幾乎看不出差別，最後幾點則非常驚人。二轉職業使用相同的曲線，為同素質一轉職業的 ×1.1；此外，部分一轉技能在某些二轉職業下傷害較低。", "O ATQ não acrescenta dano fixo: ele se torna um <b>multiplicador de poder</b>. Os primeiros pontos têm pouco efeito, enquanto os últimos fazem uma grande diferença. As segundas classes usam a mesma curva e rendem ×1,1 o que a primeira classe renderia com os mesmos atributos; além disso, algumas habilidades da primeira classe causam menos dano com certas segundas classes.", "ATKはダメージに固定値を足すのではなく、<b>威力倍率</b>になります。最初のポイントはほとんど効果が見えず、最後のほうは絶大です。2次職も同じ曲線を使い、同じステータスで1次職の×1.1になります。また、一部の1次職スキルは特定の2次職ではダメージが下がります。")) + Do(`1st job: ${byLang("poder", "power", "威力", "poder", "威力")} = 1 + (ATK / 15,46)<sup>${hU[1]}</sup> × ${String(e).replace(".", ",")}<br>2nd job: ${byLang("poder", "power", "威力", "poder", "威力")} = ${String(pU).replace(".", ",")} × 1st job`) + `<div id="wk-power-chart"></div>${vs("wk-pw", byLang("ATK / MATK", "ATK / MATK", "ATK / MATK", "ATQ / ATQM", "ATK / MATK"), 0, 300, Math.round(a.atk))}<div id="wk-power-read" class="wk-read"></div>` + Wa(["ATK", "Skill 1st", "Skill 2nd", byLang("Básico 1st", "Basic 1st", "一轉基礎", "Básico 1ª", "1次職の通常攻撃")], t, "wk-compact"))}
      ${wikiBox(byLang("El ataque básico", "The basic attack", "普通攻擊", "O ataque básico", "通常攻撃"), wikiP(byLang("El básico pega muy a menudo, así que escala con la <b>raíz cuadrada</b> del poder para no eclipsar a las skills. El salto del 2nd job lo recibe entero, como las skills. Swordsman y Merchant (y sus 2nd jobs) hacen un <b>75% más</b> con el básico cuerpo a cuerpo con arma de una mano y un <b>125% más</b> con una a dos manos; el Thief, un <b>35%</b> y un <b>50% más</b>.", "The basic attack hits very often, so it scales with the <b>square root</b> of power so it doesn’t overshadow skills. It gets the full 2nd job jump, like skills. Swordsman and Merchant (and their 2nd jobs) deal <b>75% more</b> with a melee basic attack using a one-handed weapon and <b>125% more</b> with a two-handed one; the Thief, <b>35%</b> and <b>50% more</b>.", "普通攻擊打得非常頻繁，因此隨威力的<b>平方根</b>成長，以免蓋過技能。二轉的提升則與技能一樣完整套用。劍士與商人（及其二轉）使用單手武器的近戰普通攻擊傷害<b>多 75%</b>，雙手武器<b>多 125%</b>；盜賊分別<b>多 35%</b> 與<b>多 50%</b>。", "O básico bate com muita frequência, por isso escala com a <b>raiz quadrada</b> do poder para não ofuscar as habilidades. Recebe o salto da segunda classe inteiro, como as habilidades. Swordsman e Merchant (e as segundas classes deles) causam <b>75% a mais</b> com o básico corpo a corpo com arma de uma mão e <b>125% a mais</b> com uma de duas mãos; o Thief, <b>35%</b> e <b>50% a mais</b>.", "通常攻撃は非常に頻繁に当たるため、スキルを食わないよう威力の<b>平方根</b>で伸びます。2次職の伸びはスキルと同じく丸ごと受けます。ソードマンとマーチャント（とその2次職）は、近接の通常攻撃で片手武器なら<b>75%増</b>、両手武器なら<b>125%増</b>のダメージ。シーフは<b>35%増</b>と<b>50%増</b>です。")))}
      ${wikiBox(
        byLang(
          "Calculadora de golpe",
          "Hit calculator",
          "打擊計算機",
          "Calculadora de golpe",
          "ダメージ計算機",
        ),
        `<div class="wk-hit">
          <label class="wk-select"><span>${byLang("Skill", "Skill", "技能", "Habilidade", "スキル")}</span><select id="wk-hit-skill">${_9()
            .map((n) => `<option value="${n}">${SKILLS[n].name}</option>`)
            .join("")}</select></label>
          ${vs("wk-hit-up", byLang("Mejoras de daño (+%)", "Damage upgrades (+%)", "傷害強化（+%）", "Melhorias de dano (+%)", "ダメージ強化（+%）"), 0, 300, 0, 10)}
          ${vs("wk-hit-bonus", byLang("Bonus de daño (+%)", "Damage bonus (+%)", "傷害加成（+%）", "Bônus de dano (+%)", "ダメージボーナス（+%）"), 0, 200, 0, 5)}
          ${vs("wk-hit-runlv", byLang("Nivel de partida", "Run level", "本局等級", "Nível de partida", "ランLv"), 1, 60, 1)}
          <div id="wk-hit-out" class="wk-hit-out"></div>
        </div>` +
          wikiTip(
            byLang(
              "Usa las stats de la calculadora de la sección Estadísticas. Es una estimación: no cuenta marcas, buffs, talentos con efectos propios ni la vulnerabilidad del objetivo.",
              "Uses the stats from the Stats calculator. It is an estimate: it ignores marks, buffs, talents with special effects and target vulnerability.",
              "使用素質計算機中的素質。這只是估算：忽略標記、增益、具特殊效果的天賦與目標弱點。",
              "Usa os atributos da calculadora da seção Atributos. É uma estimativa: não conta marcas, buffs, talentos com efeitos próprios nem a vulnerabilidade do alvo.",
              "ステータス計算機のステータスを使います。目安の値です：マーク、バフ、特殊効果のあるタレント、ターゲットの弱点は考慮しません。",
            ),
          ),
      )}
      ${wikiBox(
        byLang(
          "Crítico y doble casteo",
          "Critical and double cast",
          "爆擊與雙重詠唱",
          "Crítico e conjuração dupla",
          "クリティカルとダブルキャスト",
        ),
        Ng([
          [
            byLang("Crítico base", "Base crit", "基礎爆擊", "Crítico base", "基本クリティカル率"),
            wikiPct(bJ(BASE_JOBS[0]).critChance),
          ],
          [
            byLang("Por punto de LUK", "Per LUK point", "每點 LUK", "Por ponto de SOR", "LUK1ポイントごと"),
            "+0,3%",
          ],
          [
            byLang(
              "Daño crítico base",
              "Base crit damage",
              "基礎爆擊傷害",
              "Dano crítico base",
              "基本クリティカルダメージ",
            ),
            "×" + formatNumber(bJ(BASE_JOBS[0]).critMult, 1),
          ],
          [
            byLang(
              "Doble casteo por DEX",
              "Double cast per DEX",
              "每點 DEX 雙重詠唱",
              "Conjuração dupla por DES",
              "DEXごとのダブルキャスト",
            ),
            "+0,1%",
          ],
          [
            byLang(
              "Doble casteo por LUK",
              "Double cast per LUK",
              "每點 LUK 雙重詠唱",
              "Conjuração dupla por SOR",
              "LUKごとのダブルキャスト",
            ),
            "+0,05%",
          ],
        ]) +
          wikiP(
            byLang(
              "El doble casteo hace que una skill o un ataque salga dos veces seguidas sin gastar otro enfriamiento.",
              "Double cast makes a skill or attack fire twice in a row without spending another cooldown.",
              "雙重詠唱讓技能或攻擊連續發動兩次，且不消耗額外冷卻。",
              "A conjuração dupla faz uma habilidade ou um ataque sair duas vezes seguidas sem gastar outra recarga.",
              "ダブルキャストは、クールタイムを消費せずにスキルや攻撃を2回連続で発動させます。",
            ),
          ),
      )}`;
  },
  bind: (el) => {
    const e = jv(),
      el2 = el.querySelector("#wk-power-chart"),
      el3 = el.querySelector("#wk-power-read"),
      el4 = el.querySelector("#wk-pw"),
      o = () => {
        const u = +el4.value;
        el.querySelector("#wk-pw-v").textContent = el4.value;
        el2.innerHTML = qr({
          series: [
            {
              fn: (h) => statCurve(h, 1),
              color: Ls.blue,
              label: byLang(
                "Skills 1st job",
                "1st job skills",
                "一轉技能",
                "Habilidades 1ª classe",
                "1次職のスキル",
              ),
            },
            {
              fn: (h) => statCurve(h, 2),
              color: Ls.orange,
              label: byLang(
                "Skills 2nd job",
                "2nd job skills",
                "二轉技能",
                "Habilidades 2ª classe",
                "2次職のスキル",
              ),
            },
            {
              fn: (h) => Math.sqrt(statCurve(h, 1)),
              color: Ls.green,
              label: byLang(
                "Básico 1st job",
                "1st job basic",
                "一轉普攻",
                "Básico 1ª classe",
                "1次職の通常攻撃",
              ),
              dash: true,
            },
          ],
          xMax: 300,
          yMax: Math.ceil(statCurve(300, 2) / 10) * 10,
          yFmt: (h) => "×" + formatNumber(h, 0),
          marker: u,
          xLabel: "ATK / MATK",
        });
        el3.innerHTML = `${byLang("Con", "With", "搭配", "Com", "条件")} <b>${u}</b>: 1st job <b>×${formatNumber(statCurve(u, 1), 2)}</b> · 2nd job <b>×${formatNumber(statCurve(u, 2), 2)}</b> · ${byLang("básico", "basic", "普攻", "básico", "通常")} <b>×${formatNumber(Math.sqrt(statCurve(u, 1)), 2)}</b>`;
      };
    el4.oninput = o;
    o();
    const el5 = el.querySelector("#wk-hit-skill"),
      r = ["wk-hit-up", "wk-hit-bonus", "wk-hit-runlv"],
      el6 = el.querySelector("#wk-hit-out"),
      c = () => {
        var x, k;
        for (const M of r) el.querySelector(`#${M}-v`).textContent = el.querySelector(`#${M}`).value;
        const u = (M) => +el.querySelector(`#${M}`).value,
          value = el5.value,
          m = SKILLS[value].create(),
          f = ((k = (x = m.cfg) == null ? undefined : x.dmg) == null ? undefined : k.call(x, 1)) ?? 0,
          tags = SKILLS[value].tags ?? [],
          powerHybrid = tags.includes("hybrid")
            ? e.powerHybrid
            : tags.includes("magic")
              ? e.powerMagic
              : tags.includes("physical")
                ? tags.includes("melee")
                  ? e.powerMelee
                  : e.powerRanged
                : 1,
          p =
            (1 + u("wk-hit-up") / 100) *
            powerHybrid *
            (m.dmgScale ?? 1) *
            (1 + u("wk-hit-bonus") / 100) *
            (1 + SJ * (u("wk-hit-runlv") - 1)),
          b = f * p,
          v = tags.includes("hybrid")
            ? byLang("híbrida", "hybrid", "混合", "híbrida", "ハイブリッド")
            : tags.includes("magic")
              ? "MATK"
              : tags.includes("melee")
                ? byLang("ATK cuerpo a cuerpo", "melee ATK", "近戰 ATK", "ATQ corpo a corpo", "近接ATK")
                : byLang("ATK a distancia", "ranged ATK", "遠程 ATK", "ATQ a distância", "遠距離ATK");
        el6.innerHTML = `<div class="wk-hit-big"><small>${byLang("Golpe normal", "Normal hit", "一般打擊", "Golpe normal", "通常ヒット")}</small><b>${formatNumber(b * 0.9, 0)} – ${formatNumber(b * 1.1, 0)}</b></div>
        <div class="wk-hit-big crit"><small>${byLang("Crítico", "Critical", "爆擊", "Crítico", "クリティカル")}</small><b>${formatNumber(b * 0.9 * e.critMult, 0)} – ${formatNumber(b * 1.1 * e.critMult, 0)}</b></div>
        <div class="wk-hit-note">${byLang("Base", "Base", "基礎", "Base", "基本")} ${formatNumber(f * (m.dmgScale ?? 1), 1)} · ${byLang("escala con", "scales with", "成長依據", "escala com", "伸びの元")} ${v} (×${formatNumber(powerHybrid, 2)})</div>`;
      };
    el5.onchange = c;
    for (const u of r) el.querySelector(`#${u}`).oninput = c;
    c();
  },
};
function _9() {
  return BASE_JOBS.filter(I1)
    .flatMap((baseJob) => XT[baseJob.id] ?? [])
    .filter((a) => {
      var t, s;
      const e = SKILLS[a];
      if (!(e != null && e.create) || e.type === "buff" || e.type === "control") return false;
      try {
        return (
          (((s = (t = e.create().cfg) == null ? undefined : t.dmg) == null ? undefined : s.call(t, 1)) ?? 0) >
          0
        );
      } catch {
        return false;
      }
    });
}
const I9 = {
  id: "curves",
  name: () =>
    byLang("Valores decrecientes", "Diminishing returns", "收益遞減", "Retornos decrescentes", "収穫逓減"),
  sub: () =>
    byLang(
      "Topes y curvas de cada bonus",
      "Caps and curves of every bonus",
      "各項加成的上限與曲線",
      "Limites e curvas de cada bônus",
      "各ボーナスの上限と曲線",
    ),
  face: () => or("📉"),
  render: () => {
    const a = [
      [
        byLang("Reducción de daño", "Damage reduction", "傷害減免", "Redução de dano", "ダメージ軽減"),
        "60%",
        byLang(
          "75% contando buffs temporales",
          "75% counting temporary buffs",
          "含暫時增益 75%",
          "75% contando buffs temporários",
          "一時バフ込みで75%",
        ),
      ],
      [
        "Flee",
        "50%",
        byLang(
          "AGI 0,2% y LUK 0,1% por punto",
          "AGI 0.2% and LUK 0.1% per point",
          "每點 AGI 0.2%、LUK 0.1%",
          "AGI 0,2% e SOR 0,1% por ponto",
          "1ポイントにつきAGI 0.2%、LUK 0.1%",
        ),
      ],
      [
        byLang("Robo de vida", "Lifesteal", "吸血", "Roubo de vida", "HP吸収"),
        byLang("3% de la vida/s", "3% of max HP/s", "每秒最大 HP 的 3%", "3% do HP/s", "最大HPの3%/秒"),
        byLang(
          "lo que pase no cura",
          "anything above heals nothing",
          "超出部分不會治療",
          "o que passar disso não cura",
          "超過分は回復しません",
        ),
      ],
      [
        byLang("Descuento de cofres", "Chest discount", "寶箱折扣", "Desconto nos baús", "宝箱の割引"),
        "60%",
        "",
      ],
      [
        byLang("Área", "Area", "範圍", "Área", "範囲"),
        "+200%",
        byLang(
          `lo de la partida: entera hasta +${Math.round(BP[0] * 100)}%, luego curva; el equipo y los talentos, enteros encima`,
          `from the run: full up to +${Math.round(BP[0] * 100)}%, then a curve; gear and talents add in full on top`,
          `本局所得：+${Math.round(BP[0] * 100)}% 以內全額，之後走曲線；裝備與天賦另外全額疊加`,
          `o da partida: inteira até +${Math.round(BP[0] * 100)}%, depois curva; equipamento e talentos somam inteiros por cima`,
          `ランで得た分：+${Math.round(BP[0] * 100)}%までは全額、その後は曲線。装備とタレントは上乗せで全額`,
        ),
      ],
      [
        byLang(
          "Alcance y velocidad",
          "Reach and speed",
          "攻擊範圍與速度",
          "Alcance e velocidade",
          "射程・速度",
        ),
        "+200%",
        byLang(
          "lo de la partida, curva suave; el equipo y los talentos, enteros encima",
          "from the run, soft curve; gear and talents add in full on top",
          "本局所得走平緩曲線；裝備與天賦另外全額疊加",
          "o da partida, curva suave; equipamento e talentos somam inteiros por cima",
          "ランで得た分は緩やかな曲線。装備とタレントは上乗せで全額",
        ),
      ],
      [
        byLang(
          "+Proyectiles por cartas",
          "+Projectiles from cards",
          "卡片帶來的 +投射物",
          "+Projéteis por cartas",
          "カードによる+弾数",
        ),
        `+${NU}`,
        byLang(
          "ataque básico a distancia y Arrow Repel; Deity, talentos y equipo aparte",
          "ranged basic attacks and Arrow Repel; Deity, talents and gear are separate",
          "遠程普通攻擊與衝鋒箭；神祇、天賦與裝備另計",
          "ataque básico à distância e Disparo Violento; Divindade, talentos e equipamento à parte",
          "遠距離の通常攻撃とアローリペル。神格・タレント・装備は別枠",
        ),
      ],
      [
        byLang(
          "+Pulsos por cartas",
          "+Pulses from cards",
          "卡片帶來的 +脈衝",
          "+Pulsos por cartas",
          "カードによる+パルス",
        ),
        `+${GU}`,
        byLang(
          "skills con pulsos o andanadas (Arrow Shower, Arrow Rain, Zeny Rain…); talentos, Deity y mejoras de la Endless Tower aparte",
          "skills with pulses or volleys (Arrow Shower, Arrow Rain, Zeny Rain…); talents, Deity and Endless Tower upgrades are separate",
          "有脈衝或齊射的技能（Arrow Shower、Arrow Rain、金幣雨……）；天賦、神祇與無盡之塔強化另計",
          "habilidades com pulsos ou salvas (Arrow Shower, Arrow Rain, Chuva de Zeny…); talentos, Divindade e melhorias da Torre sem Fim à parte",
          "パルスや斉射のあるスキル（アローシャワー、アローレイン、ゼニーレイン…）。タレント・神格・エンドレスタワーの強化は別枠",
        ),
      ],
      [
        byLang(
          "+Objetivos por cartas",
          "+Targets from cards",
          "卡片帶來的 +目標",
          "+Alvos por cartas",
          "カードによる+ターゲット",
        ),
        `+${Rw} (${byLang("ataque básico cuerpo a cuerpo", "melee basic attack", "近戰普通攻擊", "ataque básico corpo a corpo", "近接の通常攻撃")} +${OU})`,
        byLang(
          "todas las skills; talentos, Deity y mejoras de la Endless Tower aparte",
          "all skills; talents, Deity and Endless Tower upgrades are separate",
          "所有技能；天賦、神祇與無盡之塔強化另計",
          "todas as habilidades; talentos, Divindade e melhorias da Torre sem Fim à parte",
          "すべてのスキル。タレント・神格・エンドレスタワーの強化は別枠",
        ),
      ],
      [
        byLang("Perforación", "Pierce", "貫穿", "Perfuração", "貫通"),
        byLang(
          "75% (8 enemigos más)",
          "75% (8 extra enemies)",
          "75%（多 8 個敵人）",
          "75% (mais 8 inimigos)",
          "75%（追加で敵8体）",
        ),
        byLang(
          "es una probabilidad por enemigo: 2–10% por carta, 10% el Deity, 20% el Archer con arco",
          "a chance per enemy: 2–10% per card, 10% from Deity, 20% for Archer with a bow",
          "每個敵人一次機率：每張卡片 2–10%，神祇 10%，弓箭手持弓 20%",
          "é uma chance por inimigo: 2–10% por carta, 10% a Divindade, 20% o Archer com arco",
          "敵ごとの確率：カード1枚につき2–10%、神格で10%、弓装備のアーチャーは20%",
        ),
      ],
      [
        byLang("Enfriamiento", "Cooldown", "冷卻", "Recarga", "クールタイム"),
        byLang("nunca 0", "never 0", "永遠不會是 0", "nunca 0", "0にはなりません"),
        byLang(
          "cada punto rinde menos",
          "each point is worth less",
          "每一點的價值遞減",
          "cada ponto rende menos",
          "1ポイントごとの価値が下がります",
        ),
      ],
    ];
    return `${wikiBanner(byLang("Valores decrecientes", "Diminishing returns", "收益遞減", "Retornos decrescentes", "収穫逓減"), byLang("Apilar un solo bonus rinde cada vez menos", "Stacking a single bonus gets less and less effective", "只堆單一加成，效果會越來越差", "Acumular um só bônus rende cada vez menos", "ひとつのボーナスを積むほど効果が薄れます"), byLang("Mecánicas", "Mechanics", "機制", "Mecânicas", "仕組み"), { tone: "wk-tone-violet" })}
      ${wikiTip(byLang("Muchas estadísticas no suman en línea recta: los primeros puntos rinden mucho y los siguientes cada vez menos. Así ninguna build puede romper el juego apilando una sola cosa, y repartir suele salir a cuenta.", "Many stats don’t add up linearly: the first points are worth a lot and the next ones less and less. No build can break the game by stacking one thing, so spreading out usually pays off.", "許多數值並非線性相加：前幾點很值錢，後面越來越少。沒有任何配置能靠堆一種東西破壞遊戲，所以平均分配通常比較划算。", "Muitos atributos não somam em linha reta: os primeiros pontos rendem muito e os seguintes cada vez menos. Assim nenhuma build quebra o jogo acumulando uma só coisa, e distribuir costuma compensar.", "多くのステータスは直線的には伸びません：最初のポイントは価値が高く、その後は少しずつ下がります。ひとつだけを積んでゲームを壊せるビルドはないので、分散させるのが得策です。"))}
      ${wikiBox(
        byLang(
          "Curvas interactivas",
          "Interactive curves",
          "互動曲線",
          "Curvas interativas",
          "インタラクティブな曲線",
        ),
        `<div class="tabs wk-curve-tabs">
          <button class="tab-btn active" data-curve="haste">${byLang("Celeridad", "Haste", "冷卻縮減", "Aceleração", "ヘイスト")}</button>
          <button class="tab-btn" data-curve="soft">${byLang("Área · alcance · velocidad", "Area · reach · speed", "範圍 · 攻擊範圍 · 速度", "Área · alcance · velocidade", "範囲 · 射程 · 速度")}</button>
          <button class="tab-btn" data-curve="def">DEF</button>
          <button class="tab-btn" data-curve="disc">${byLang("Descubrimiento", "Discovery", "尋寶率", "Descoberta", "発見")}</button>
          <button class="tab-btn" data-curve="exp">EXP</button>
        </div>
        <div id="wk-curve"></div>${vs("wk-cv", "", 0, 300, 100)}<div id="wk-curve-read" class="wk-read"></div><div id="wk-curve-note"></div>`,
      )}
      ${wikiBox(byLang("Topes", "Caps", "上限", "Limites", "上限"), Wa([byLang("Estadística", "Stat", "素質", "Atributo", "ステータス"), byLang("Tope", "Cap", "上限", "Limite", "上限"), byLang("Notas", "Notes", "備註", "Notas", "備考")], a))}
      ${wikiBox(byLang("Lo que se suma y lo que se encadena", "What adds and what chains", "哪些相加、哪些相乘", "O que soma e o que se encadeia", "加算されるものと乗算されるもの"), wikiP(byLang("Los bonus de daño, de crítico, de vida o de área de distintas fuentes se <b>suman</b> entre sí antes de aplicarse. La Celeridad y la rapidez de casteo también se suman, pero luego pasan por su curva. Las piezas de cofre de enfriamiento se encadenan: dos de −16% y −12% dejan el enfriamiento en el 74%, no en el 72%.", "Damage, crit, HP or area bonuses from different sources are <b>added</b> together before being applied. Haste and cast speed also add up, but then go through their curve. Cooldown chest items chain: −16% and −12% leave cooldown at 74%, not 72%.", "來自不同來源的傷害、爆擊、HP 或範圍加成會先<b>相加</b>再套用。冷卻縮減與詠唱速度也會相加，但之後會經過其曲線。冷卻類寶箱道具會連乘：−16% 與 −12% 讓冷卻變成 74%，而不是 72%。", "Os bônus de dano, crítico, HP ou área de fontes diferentes se <b>somam</b> entre si antes de serem aplicados. A Aceleração e a velocidade de conjuração também se somam, mas depois passam pela curva delas. As peças de baú de recarga se encadeiam: duas de −16% e −12% deixam a recarga em 74%, não em 72%.", "異なる出どころのダメージ、クリティカル、HP、範囲のボーナスは、適用前に<b>加算</b>されます。ヘイストと詠唱速度も加算されますが、その後で曲線を通ります。宝箱アイテムのクールタイム短縮は乗算されます：−16%と−12%でクールタイムは72%ではなく74%になります。")))}
      ${wikiBox(byLang("Ganancia decreciente", "Diminishing returns", "收益遞減", "Ganho decrescente", "収穫逓減"), wikiP(byLang("Lo que suma la partida cuenta entero hasta un umbral; pasado él, cada punto rinde menos y el total se acerca al techo sin llegar nunca. Las cartas de cada skill cuentan juntas; cada carta de cofre y cada pasiva, por separado, con su propia curva; el equipo, los talentos y la Deity cuentan siempre enteros. El área va aparte: todo lo que da la partida (cofres, pasivas, cartas y Deity) pasa junto por una sola curva, y el equipo y los talentos se suman enteros encima.", "What the run adds counts in full up to a threshold; past it, each point gives less and the total approaches the ceiling without ever reaching it. Each skill's level-up cards count together; each chest card and each passive counts on its own, with its own curve; gear, talents and the Deity always count in full. Area is separate: everything the run gives (chests, passives, cards and Deity) goes together through a single curve, and gear and talents add in full on top.", "本局獲得的加成在門檻以內全額計算；超過門檻後，每一點效果遞減，總值會接近上限但永遠不會到達。各技能的升級卡片合併計算；每張寶箱卡片與每個被動技能各自單獨計算，各有自己的曲線；裝備、天賦與 Deity 永遠全額計算。範圍另外計算：本局所得（寶箱、被動技能、卡片與 Deity）合計後只經過一條曲線，裝備與天賦則另外全額疊加。", "O que a partida soma conta inteiro até um limiar; depois dele, cada ponto rende menos e o total se aproxima do teto sem nunca chegar. As cartas de cada skill contam juntas; cada carta de baú e cada passiva conta separada, com a própria curva; equipamento, talentos e a Deity sempre contam inteiros. A área é à parte: tudo o que a partida dá (baús, passivas, cartas e Deity) passa junto por uma única curva, e equipamento e talentos somam inteiros por cima.", "ランで得た分はしきい値までは全額で計算されます。超えると1ポイントごとの効果が減り、合計は上限に近づきますが決して届きません。各スキルのレベルアップカードはまとめて計算し、宝箱のカードとパッシブは1枚ずつ別々の曲線で計算されます。装備・タレント・Deityは常に全額です。範囲は別枠で、ランで得た分（宝箱・パッシブ・カード・Deity）の合計が一本の曲線を通り、装備とタレントはその上に全額で加わります。")) + Wa([byLang("Fuente", "Source", "來源", "Fonte", "出どころ"), byLang("Estadística", "Stat", "素質", "Atributo", "ステータス"), byLang("Entera hasta", "Full up to", "全額至", "Inteiro até", "全額まで"), byLang("Techo", "Ceiling", "上限", "Teto", "上限")], A9()))}`;
  },
  bind: (el) => {
    const el2 = el.querySelector("#wk-curve"),
      el3 = el.querySelector("#wk-cv"),
      el4 = el3.parentElement.querySelector("span"),
      el5 = el.querySelector("#wk-curve-read"),
      el6 = el.querySelector("#wk-curve-note"),
      i = (m) => m / (1 + m / 2),
      r = (m) => li(m, BP);
    let l = "haste";
    const c = {
        haste: {
          max: 300,
          label: byLang("Celeridad", "Haste", "冷卻縮減", "Aceleração", "ヘイスト"),
          draw: (m) =>
            qr({
              series: [
                {
                  fn: (f) => sf(f / 100) * 100,
                  color: Ls.blue,
                  label: byLang(
                    "Enfriamiento que queda",
                    "Remaining cooldown",
                    "剩餘冷卻",
                    "Recarga que fica",
                    "残るクールタイム",
                  ),
                },
              ],
              xMax: 300,
              yMax: 100,
              yFmt: (f) => formatNumber(f, 0) + "%",
              marker: m,
              xLabel: byLang(
                "puntos de Celeridad",
                "Haste points",
                "冷卻縮減點數",
                "pontos de Aceleração",
                "ヘイストポイント",
              ),
            }),
          read: (m) =>
            `${m} ${byLang("de Celeridad", "Haste", "冷卻縮減", "de Aceleração", "ヘイスト")} → ${byLang("enfriamiento al", "cooldown at", "冷卻為", "recarga em", "クールタイム")} <b>${wikiPct(sf(m / 100), 1)}</b> (−${wikiPct(1 - sf(m / 100), 1)}) · ${byLang("equivale a", "equals", "等於", "equivale a", "相当")} <b>${formatNumber(m / (aU * 100), 0)}</b> AGI`,
          note:
            Do(
              byLang(
                "enfriamiento = base × 1 / (1 + Celeridad / 100)",
                "cooldown = base × 1 / (1 + Haste / 100)",
                "冷卻 = 基礎 × 1 / (1 + 冷卻縮減 / 100)",
                "recarga = base × 1 / (1 + Aceleração / 100)",
                "クールタイム = 基本 × 1 / (1 + ヘイスト / 100)",
              ),
            ) +
            wikiP(
              byLang(
                `Viene de la AGI (${formatNumber(aU * 100, 2)} por punto), de las mejoras de enfriamiento de cada skill (+6 por mejora común), de pociones, bendiciones, equipo y buffs. 100 puntos dejan el enfriamiento a la mitad; 300, a la cuarta parte. La rapidez de casteo funciona igual, después de que la DEX haya recortado el casteo (instantáneo con ${OP.single} DEX a un objetivo y ${OP.area} DEX en zonales).`,
                `It comes from AGI (${formatNumber(aU * 100, 2)} per point), each skill’s cooldown upgrades (+6 per common upgrade), potions, blessings, gear and buffs. 100 points halve cooldowns; 300 leave a quarter. Cast speed works the same way, after DEX has trimmed the cast (instant at ${OP.single} DEX for single target and ${OP.area} DEX for area skills).`,
                `來源有 AGI（每點 ${formatNumber(aU * 100, 2)}）、每個技能的冷卻強化（每個普通強化 +6）、藥水、祝福、裝備與增益。100 點讓冷卻減半；300 點剩下四分之一。詠唱速度的運作方式相同，在 DEX 縮短詠唱之後套用（單體技能 ${OP.single} DEX、範圍技能 ${OP.area} DEX 時瞬發）。`,
                `Vem da AGI (${formatNumber(aU * 100, 2)} por ponto), das melhorias de recarga de cada habilidade (+6 por melhoria comum), de poções, bênçãos, equipamento e buffs. 100 pontos deixam a recarga pela metade; 300, em um quarto. A velocidade de conjuração funciona igual, depois que a DES cortou a conjuração (instantânea com ${OP.single} de DES em alvo único e ${OP.area} de DES nas de área).`,
                `AGI（1ポイントにつき${formatNumber(aU * 100, 2)}）、各スキルのクールタイム強化（コモン強化1回で+6）、ポーション、祝福、装備、バフから得られます。100ポイントでクールタイムが半分、300で4分の1になります。詠唱速度も同じ仕組みで、DEXで詠唱が短縮された後に適用されます（単体はDEX ${OP.single}、範囲スキルはDEX ${OP.area}で無詠唱）。`,
              ),
            ),
        },
        soft: {
          max: 400,
          label: byLang("Bonus (+%)", "Bonus (+%)", "加成（+%）", "Bônus (+%)", "ボーナス（+%）"),
          draw: (m) =>
            qr({
              series: [
                {
                  fn: (f) => r(f / 100) * 100,
                  color: Ls.blue,
                  label: byLang("Área", "Area", "範圍", "Área", "範囲"),
                },
                {
                  fn: (f) => i(f / 100) * 100,
                  color: Ls.orange,
                  label: byLang(
                    "Alcance y velocidad",
                    "Reach and speed",
                    "攻擊範圍與速度",
                    "Alcance e velocidade",
                    "射程・速度",
                  ),
                },
                {
                  fn: (f) => f,
                  color: Ls.sky,
                  label: byLang("Sin curva", "Without curve", "不經曲線", "Sem curva", "曲線なし"),
                  dash: true,
                },
              ],
              xMax: 400,
              yMax: 220,
              yFmt: (f) => "+" + formatNumber(f, 0) + "%",
              marker: m,
              xLabel: byLang("bonus sumado", "summed bonus", "加總加成", "bônus somado", "ボーナス合計"),
            }),
          read: (m) =>
            `+${m}% → ${byLang("área", "area", "範圍", "área", "範囲")} <b>+${formatNumber(r(m / 100) * 100, 0)}%</b> · ${byLang("alcance y velocidad", "reach and speed", "攻擊範圍與速度", "alcance e velocidade", "射程・速度")} <b>+${formatNumber(i(m / 100) * 100, 0)}%</b>`,
          note:
            Do(
              byLang(
                "alcance y velocidad: aplicado = bonus / (1 + bonus / 2)",
                "reach and speed: applied = bonus / (1 + bonus / 2)",
                "攻擊範圍與速度：套用 = 加成 / (1 + 加成 / 2)",
                "alcance e velocidade: aplicado = bônus / (1 + bônus / 2)",
                "射程・速度：適用値 = ボーナス / (1 + ボーナス / 2)",
              ),
            ) +
            wikiP(
              byLang(
                "El área suma todas sus fuentes (equipo, cofres, pasivas, talentos, cartas de la skill y Deity) y pasa una sola vez por su curva: entera hasta +70% y, luego, cada punto rinde menos hasta acercarse a +200%. El alcance de los golpes cuerpo a cuerpo y la velocidad de movimiento rinden menos desde el primer punto, también con tope en +200%.",
                "Area adds up all its sources (gear, chests, passives, talents, the skill’s cards and Deity) and goes through its curve once: full up to +70%, then each point gives less as it approaches +200%. Melee reach and movement speed give less from the first point, also capped at +200%.",
                "範圍會加總所有來源（裝備、寶箱、被動、天賦、技能卡片與 Deity），只經過一次曲線：+70% 以內全額，之後每一點效果遞減，逐漸接近 +200%。近戰攻擊範圍與移動速度從第一點起就會遞減，上限同樣為 +200%。",
                "A área soma todas as fontes (equipamento, baús, passivas, talentos, cartas da habilidade e Deity) e passa uma única vez pela curva: inteira até +70% e, depois, cada ponto rende menos até se aproximar de +200%. O alcance corpo a corpo e a velocidade de movimento rendem menos desde o primeiro ponto, também com limite de +200%.",
                "範囲はすべての出どころ（装備、宝箱、パッシブ、タレント、スキルのカード、Deity）を合計し、曲線を一度だけ通ります。+70%までは全額、その後は1ポイントごとの効果が減り+200%に近づきます。近接の射程と移動速度は最初の1ポイントから効果が減り、上限は同じく+200%です。",
              ),
            ),
        },
        def: {
          max: 200,
          label: "DEF",
          draw: (m) =>
            qr({
              series: [
                {
                  fn: (f) => xJ(f) * 100,
                  color: Ls.green,
                  label: byLang(
                    "Daño que quita",
                    "Damage removed",
                    "減少的傷害",
                    "Dano que tira",
                    "軽減されるダメージ",
                  ),
                },
              ],
              xMax: 200,
              yMax: 80,
              yFmt: (f) => formatNumber(f, 0) + "%",
              marker: m,
              xLabel: byLang("DEF del equipo", "gear DEF", "裝備 DEF", "DEF do equipamento", "装備DEF"),
            }),
          read: (m) =>
            `${m} DEF → <b>−${wikiPct(xJ(m), 1)}</b> ${byLang("de cada golpe", "of every hit", "每一擊的", "de cada golpe", "（一撃ごと）")}`,
          note:
            Do(`DEF / (DEF + ${vU})`) +
            wikiP(
              byLang(
                "La DEF del equipo (y su refine) funciona como la hard DEF de RO: quita un porcentaje de cada golpe y cada punto rinde algo menos que el anterior. Se multiplica con las demás reducciones, no se suma a su tope.",
                "Gear DEF (and its refine) works like RO hard DEF: it removes a percentage of every hit and each point is worth a bit less. It multiplies with other reductions instead of counting towards their cap.",
                "裝備 DEF（及其精煉）如同 RO 的硬 DEF：減少每一擊一定比例的傷害，每點價值略為遞減。它與其他減免相乘，而不計入其上限。",
                "A DEF dos equipamentos (e de seu refino) funciona como a defesa física de equipamentos de RO: reduz uma porcentagem de cada golpe, e cada ponto adicional tem um efeito um pouco menor. Ela se multiplica com as outras reduções, em vez de contar para o limite delas.",
                "装備DEF（と精錬）はROの除算DEFのように働きます：一撃ごとに一定割合を軽減し、1ポイントごとの価値は少しずつ下がります。他の軽減とは乗算され、その上限には含まれません。",
              ),
            ),
        },
        disc: {
          max: 300,
          label: byLang(
            "Descubrimiento (+%)",
            "Discovery (+%)",
            "尋寶率（+%）",
            "Descoberta (+%)",
            "発見（+%）",
          ),
          draw: (m) =>
            qr({
              series: QUALITIES.slice(2).map((f, g) => ({
                fn: (y) => D$(y / 100)[g + 2] * 100,
                color: ["#2f7bff", "#a040ff", "#ff9a2e"][g],
                label: f.name,
              })),
              xMax: 300,
              yMax: 40,
              yFmt: (f) => formatNumber(f, 0) + "%",
              marker: m,
              xLabel: byLang("descubrimiento", "discovery", "尋寶率", "descoberta", "発見"),
            }),
          read: (m) =>
            QUALITIES.slice(0, ml + 1)
              .map((f, g) => `<span class="wk-q ${f.cls}">${f.name} ${wikiPct(D$(m / 100)[g], 1)}</span>`)
              .join(" "),
          note: wikiP(
            byLang(
              "El descubrimiento hace que cada calidad pese más cuanto más alta es (mejoras de skill, objetos de cofre y botín). Rinde cada vez menos: d / (1 + d), y nunca llega a doblar el peso de cada escalón.",
              "Discovery makes higher qualities weigh more (skill upgrades, chest items and loot). It has diminishing returns: d / (1 + d), and never quite doubles each step’s weight.",
              "尋寶率讓較高品質的權重更高（技能強化、寶箱道具與戰利品）。收益遞減：d / (1 + d)，每一階的權重永遠不會完全翻倍。",
              "A descoberta faz cada qualidade pesar mais quanto mais alta ela é (melhorias de habilidade, itens de baú e saque). Rende cada vez menos: d / (1 + d), e nunca chega a dobrar o peso de cada degrau.",
              "発見は、高い品質（スキル強化、宝箱アイテム、戦利品）が出やすくなる効果です。収穫逓減があり d / (1 + d)、各段階の重みが2倍に届くことはありません。",
            ),
          ),
        },
        exp: {
          max: 8,
          label: byLang(
            "Niveles por encima del monstruo",
            "Levels above the monster",
            "高於怪物的等級",
            "Níveis acima do monstro",
            "モンスターとのレベル差",
          ),
          draw: (m) =>
            qr({
              series: [
                {
                  fn: (f) => GQ(Math.round(f) + 10, 10) * 100,
                  color: Ls.violet,
                  label: byLang("EXP que da", "EXP granted", "獲得經驗", "EXP que dá", "獲得EXP"),
                },
              ],
              xMax: 8,
              yMax: 100,
              yFmt: (f) => formatNumber(f, 0) + "%",
              marker: m,
              xLabel: byLang("niveles de más", "levels above", "高出等級", "níveis a mais", "レベル上"),
            }),
          read: (m) =>
            `+${m} ${byLang("niveles", "levels", "等級", "níveis", "レベル")} → <b>${wikiPct(GQ(m + 10, 10), 1)}</b> ${byLang("de la EXP", "of the EXP", "的經驗", "da EXP", "のEXP")}`,
          note: wikiP(
            byLang(
              `Por cada nivel que tu Base Lv supere al del monstruo, su EXP (base y de job) se queda en el ${wikiPct($K)}, nunca por debajo del 1%. Los monstruos de más nivel dan su EXP entera. Por eso cada stage solo sirve para subir hasta poco más del nivel de sus monstruos.`,
              `For every level your Base Lv is above the monster, its EXP (base and job) is multiplied by ${wikiPct($K)}, never below 1%. Higher-level monsters give full EXP. That’s why each stage only levels you up to a little past its monsters.`,
              `你的基本 Lv 每比怪物高一級，牠的經驗（基本與職業）就乘以 ${wikiPct($K)}，最低 1%。等級更高的怪物給完整經驗。所以每個關卡只會讓你升到比其怪物稍高一點。`,
              `Para cada nível que seu Nv de Base passar do monstro, a EXP dele (de base e de classe) fica em ${wikiPct($K)}, nunca abaixo de 1%. Monstros de nível maior dão a EXP inteira. Por isso cada fase só serve para subir até um pouco acima do nível dos monstros dela.`,
              `ベースLvがモンスターより1上がるごとに、そのEXP（ベースとジョブ）は${wikiPct($K)}倍になります（最低1%）。自分よりレベルの高いモンスターからは満額のEXPが得られます。そのため、各ステージで上がるレベルはモンスターより少し上までです。`,
            ),
          ),
        },
      },
      u = () => {
        const m = c[l],
          f = +el3.value;
        el4.textContent = m.label;
        el.querySelector("#wk-cv-v").textContent = el3.value;
        el2.innerHTML = m.draw(f);
        el5.innerHTML = m.read(f);
      },
      h = (m) => {
        l = m;
        const f = c[m];
        el3.max = String(f.max);
        el3.value = String(Math.round(f.max / 3));
        el6.innerHTML = f.note;
        el.querySelectorAll("[data-curve]").forEach((el7) =>
          el7.classList.toggle("active", el7.dataset.curve === m),
        );
        u();
      };
    el.querySelectorAll("[data-curve]").forEach((el7) => (el7.onclick = () => h(el7.dataset.curve)));
    el3.oninput = u;
    h("haste");
  },
};
function D$(a) {
  const e = a / (1 + a),
    t = QUALITIES.map((n, o) => n.weight * Math.pow(1 + e, o)),
    s = t.reduce((n, o) => n + o, 0);
  return t.map((n) => n / s);
}
const R9 = {
  id: "survival",
  name: () =>
    byLang("Defensa y estados", "Defense & statuses", "防禦與狀態", "Defesa e estados", "防御と状態異常"),
  sub: () =>
    byLang(
      "Daño recibido, curación, estados",
      "Damage taken, healing, statuses",
      "受到傷害、治療、狀態",
      "Dano recebido, cura, estados",
      "被ダメージ、回復、状態異常",
    ),
  face: () => or("🛡️"),
  render: () => {
    const a = [
      [
        "💫",
        byLang("Aturdir", "Stun", "暈眩", "Atordoar", "スタン"),
        byLang(
          "El monstruo se queda quieto sin atacar. Los jefes no se aturden.",
          "The monster stands still without attacking. Bosses can’t be stunned.",
          "怪物停在原地不攻擊。頭目無法被暈眩。",
          "O monstro fica parado sem atacar. Os chefes não ficam atordoados.",
          "モンスターがその場で止まり、攻撃しなくなります。ボスはスタンしません。",
        ),
      ],
      [
        "❄️",
        byLang("Congelar", "Freeze", "冰凍", "Congelar", "凍結"),
        byLang(
          "Lo deja helado sin moverse. Los jefes no se congelan. Algunas skills pegan más a los congelados.",
          "Frozen solid in place. Bosses can’t be frozen. Some skills deal extra damage to frozen targets.",
          "被凍在原地。頭目無法被冰凍。部分技能對冰凍目標造成額外傷害。",
          "Fica congelado sem se mexer. Os chefes não congelam. Algumas habilidades batem mais nos congelados.",
          "その場で凍りつきます。ボスは凍結しません。凍結したターゲットに追加ダメージを与えるスキルもあります。",
        ),
      ],
      [
        "🐢",
        byLang("Ralentizar", "Slow", "緩速", "Lentidão", "鈍足"),
        byLang(
          "Anda más despacio. Funciona también con los jefes.",
          "Moves slower. Works on bosses too.",
          "移動變慢。對頭目也有效。",
          "Anda mais devagar. Funciona também nos chefes.",
          "移動が遅くなります。ボスにも効きます。",
        ),
      ],
      [
        "🌫️",
        byLang("Cegar", "Blind", "致盲", "Cegar", "暗闇"),
        byLang(
          "Se desorienta y deja de perseguirte bien.",
          "Gets disoriented and can’t chase you properly.",
          "迷失方向，無法好好追你。",
          "Fica desorientado e para de perseguir você direito.",
          "方向感覚を失い、うまく追ってこられなくなります。",
        ),
      ],
      [
        "☠️",
        byLang("Veneno", "Poison", "毒", "Veneno", "毒"),
        byLang(
          "Daño en el tiempo. Los venenos de skills distintas no se suman: solo hace daño el más fuerte, salvo con talentos que digan lo contrario. El de las skills físicas sale de su daño y su ATK, y cada punto de INT repartido le suma un 2 % (la INT del equipo no cuenta): repartir STR e INT rinde más que ir solo a STR.",
          "Damage over time. Poisons from different skills don’t stack: only the strongest ticks, unless a talent says otherwise. Poison from physical skills comes from their damage and ATK, and each allocated INT point adds 2% (gear INT doesn’t count): splitting STR and INT beats going full STR.",
          "持續傷害。不同技能的毒不會疊加：只有最強的會生效，除非天賦另有說明。物理技能的毒取決於技能傷害與 ATK，每分配 1 點 INT 再 +2%（裝備的 INT 不算）：STR 與 INT 混點比全點 STR 更強。",
          "Dano contínuo. Os venenos de habilidades diferentes não se somam: só o mais forte causa dano, a não ser que um talento diga o contrário. O das habilidades físicas vem do dano e do ATQ delas, e cada ponto de INT distribuído soma 2% (a INT do equipamento não conta): dividir STR e INT rende mais do que ir só de STR.",
          "継続ダメージ。別のスキルの毒は重なりません：タレントに記載がない限り、最も強いものだけがダメージを与えます。物理スキルの毒はスキルのダメージとATKで決まり、振ったINT 1ポイントごとに+2%（装備のINTは含まない）：STRとINTを振り分ける方がSTR極より強くなります。",
        ),
      ],
      [
        "🔥",
        byLang("Quemadura", "Burn", "燃燒", "Queimadura", "火傷"),
        byLang(
          "Daño de fuego en el tiempo durante 10 s.",
          "Fire damage over 10 s.",
          "10 秒內持續造成火焰傷害。",
          "Dano de fogo contínuo por 10 s.",
          "10秒間かけて火属性ダメージ。",
        ),
      ],
      [
        "🩸",
        byLang("Sangrado", "Bleed", "流血", "Sangramento", "出血"),
        byLang(
          "Reparte parte del daño del golpe en 3 s.",
          "Spreads part of the hit’s damage over 3 s.",
          "將該擊的部分傷害分攤在 3 秒內。",
          "Espalha parte do dano do golpe em 3 s.",
          "ヒットのダメージの一部を3秒かけて与えます。",
        ),
      ],
      [
        "🗿",
        byLang("Petrificar", "Petrify", "石化", "Petrificar", "石化"),
        byLang(
          "Lo convierte en piedra; con talentos, los petrificados reciben más daño.",
          "Turns it to stone; with talents, petrified targets take extra damage.",
          "使目標石化；搭配天賦時，石化目標會受到額外傷害。",
          "Transforma em pedra; com talentos, os petrificados recebem mais dano.",
          "石に変えます。タレントがあれば、石化したターゲットは追加ダメージを受けます。",
        ),
      ],
      [
        "↔️",
        byLang("Empujar", "Knockback", "擊退", "Empurrar", "ノックバック"),
        byLang(
          "Lo aparta de ti. Los jefes no se empujan.",
          "Pushes it away. Bosses can’t be pushed.",
          "把目標推開。頭目無法被推開。",
          "Afasta o monstro de você. Os chefes não são empurrados.",
          "押し返します。ボスは押し返せません。",
        ),
      ],
    ];
    return `${wikiBanner(byLang("Aguantar la horda", "Holding the horde", "撐住怪物群", "Aguentar a horda", "大群を食い止める"), byLang("Cómo se reduce el daño que recibes", "How incoming damage is reduced", "受到的傷害如何減免", "Como o dano que você recebe é reduzido", "被ダメージの軽減方法"), byLang("Mecánicas", "Mechanics", "機制", "Mecânicas", "仕組み"), { tone: "wk-tone-green" })}
      ${wikiBox(byLang("Daño que recibes", "Damage you take", "你受到的傷害", "Dano que você recebe", "受けるダメージ"), Do(byLang("daño = máx(1, (golpe − armadura) × (1 − reducción) × (1 − DEF%))", "damage = max(1, (hit − armor) × (1 − reduction) × (1 − DEF%))", "傷害 = max(1, (打擊 − 護甲) × (1 − 減免) × (1 − DEF%))", "dano = máx(1, (golpe − armadura) × (1 − redução) × (1 − DEF%))", "ダメージ = max(1, (攻撃 − アーマー) × (1 − 軽減) × (1 − DEF%))")) + wikiP(byLang("Antes de nada se tira el <b>Flee</b>: si esquivas, el golpe no hace nada (verás «Miss»). Después la <b>armadura</b> resta un número fijo a cada golpe (muy fuerte contra monstruos débiles), la <b>reducción</b> quita un porcentaje (tope 60%) y la <b>DEF</b> del equipo otro porcentaje aparte.", "First <b>Flee</b> is rolled: if you dodge, the hit does nothing (you’ll see “Miss”). Then <b>armor</b> subtracts a flat amount from every hit (great against weak monsters), <b>reduction</b> removes a percentage (60% cap) and gear <b>DEF</b> removes another percentage on top.", "首先判定<b>迴避</b>：閃避成功時該擊無效（會看到「Miss」）。接著<b>護甲</b>從每一擊扣除固定數值（對付弱怪很有效），<b>減免</b>扣除一定比例（上限 60%），裝備 <b>DEF</b> 再額外扣除一定比例。", "Primeiro é feita a verificação de <b>Esquiva</b>: se você se esquivar, o golpe não causa efeito (aparece “Miss”). Depois, a <b>armadura</b> subtrai um valor fixo de cada golpe (muito eficaz contra monstros fracos), a <b>redução</b> remove uma porcentagem (limite de 60%) e a <b>DEF</b> dos equipamentos remove outra porcentagem separadamente.", "まず<b>Flee</b>の判定：回避すれば攻撃は無効です（「Miss」と表示）。次に<b>アーマー</b>がすべての攻撃から固定値を差し引き（弱いモンスターに強力）、<b>軽減</b>が割合で減らし（上限60%）、さらに装備の<b>DEF</b>が割合で減らします。")) + `<div class="wk-hit">${vs("wk-d-hit", byLang("Golpe del monstruo", "Monster hit", "怪物打擊", "Golpe do monstro", "モンスターの攻撃"), 5, 400, 80)}${vs("wk-d-arm", byLang("Armadura", "Armor", "護甲", "Armadura", "アーマー"), 0, 30, 2)}${vs("wk-d-red", byLang("Reducción (%)", "Reduction (%)", "減免（%）", "Redução (%)", "軽減（%）"), 0, 60, 10)}${vs("wk-d-def", "DEF", 0, 150, 20)}${vs("wk-d-flee", "Flee (%)", 0, 50, 5)}<div id="wk-d-out" class="wk-hit-out"></div></div>`)}
      ${wikiBox(
        byLang("Curarse", "Healing", "治療", "Curar-se", "回復"),
        Wa(
          [
            byLang("Fuente", "Source", "來源", "Fonte", "出どころ"),
            byLang("Cómo", "How", "方式", "Como", "方法"),
          ],
          [
            [
              byLang("Regeneración", "Regeneration", "回復", "Regeneração", "自然回復"),
              byLang(
                "0,1 HP/s por punto de VIT, más la de equipo y cofres (algunas solo quieto o solo moviéndote)",
                "0.1 HP/s per VIT point, plus gear and chests (some only while standing still or moving)",
                "每點 VIT 0.1 HP/秒，加上裝備與寶箱（部分僅限站立或移動時）",
                "0,1 HP/s por ponto de VIT, mais a do equipamento e dos baús (algumas só parado ou só em movimento)",
                "VIT1ポイントにつき0.1 HP/秒、加えて装備と宝箱（一部は静止中または移動中のみ）",
              ),
            ],
            [
              byLang("Carne", "Meat", "肉", "Carne", "肉"),
              byLang(
                "Cura un 15% de la vida máxima (mínimo 30). La sueltan un 1,5% de los monstruos, las élites siempre y los jefes una doble. Si llevas 45 s sin carne y vas mal de vida, la siguiente muerte la suelta seguro.",
                "Heals 15% of max HP (min 30). Dropped by 1.5% of monsters, always by elites and doubled by bosses. After 45 s without meat at low HP, the next kill is guaranteed to drop one.",
                "回復最大 HP 的 15%（至少 30）。1.5% 的怪物會掉落，菁英必定掉落，頭目掉落兩份。低 HP 且 45 秒沒吃到肉時，下一次擊殺必定掉落。",
                "Cura 15% do HP máximo (mínimo 30). Cai de 1,5% dos monstros, das elites sempre e dos chefes em dobro. Se você passar 45 s sem carne e estiver mal de HP, a próxima morte a solta com certeza.",
                "最大HPの15%を回復（最低30）。モンスターの1.5%がドロップし、エリートは必ず、ボスは2倍ドロップします。HPが低いまま45秒肉がないと、次に倒した敵が必ずドロップします。",
              ),
            ],
            [
              byLang("Subir de nivel", "Level up", "升級", "Suba de nível", "レベルアップ"),
              byLang(
                "Cada nivel de partida cura un 30% de la vida máxima.",
                "Each run level heals 30% of max HP.",
                "每升一級本局等級回復最大 HP 的 30%。",
                "Cada nível de partida cura 30% do HP máximo.",
                "ランLvが上がるたびに最大HPの30%を回復します。",
              ),
            ],
            [
              byLang("Robo de vida", "Lifesteal", "吸血", "Roubo de vida", "HP吸収"),
              byLang(
                "Cura una parte del daño que haces, hasta un 3% de tu vida por segundo.",
                "Heals part of the damage you deal, up to 3% of your HP per second.",
                "回復部分造成的傷害，每秒最多回復 HP 的 3%。",
                "Cura uma parte do dano que você causa, até 3% do seu HP por segundo.",
                "与えたダメージの一部を回復します。上限は毎秒HPの3%です。",
              ),
            ],
            [
              byLang("Revivir", "Revive", "復活", "Reviver", "復活"),
              byLang(
                "Algunos objetos y talentos te levantan con toda la vida una vez por partida.",
                "Some items and talents bring you back at full HP once per run.",
                "部分道具與天賦能讓你每局滿血復活一次。",
                "Alguns itens e talentos levantam você com todo o HP uma vez por partida.",
                "一部のアイテムやタレントは、ランごとに1回、HP全快で復活させてくれます。",
              ),
            ],
          ],
        ) +
          wikiTip(
            byLang(
              "La VIT también sube la curación de la carne un 2% por punto.",
              "VIT also increases healing from meat by 2% per point.",
              "VIT 也會讓肉的治療量每點提高 2%。",
              "A VIT também aumenta a cura da carne em 2% por ponto.",
              "VITは1ポイントにつき肉の回復量も2%増やします。",
            ),
          ),
      )}
      ${wikiBox(byLang("Estados alterados", "Status effects", "狀態效果", "Estados alterados", "状態異常"), `<div class="wk-grid3">${a.map(([e, t, s]) => `<div class="wk-mini"><span>${e}</span><b>${t}</b><small>${s}</small></div>`).join("")}</div>`)}
      ${wikiBox(byLang("Los jefes avisan", "Bosses telegraph", "頭目會預告", "Os chefes avisam", "ボスの予兆"), wikiP(byLang("Las skills de los minijefes y MVP marcan en el suelo la zona roja que van a golpear y la rellenan desde dentro: cuando se llena, golpea a quien siga dentro. Los monstruos a distancia hacen lo mismo con un círculo a tus pies, y las flechas se esquivan saliendo de su línea.", "Mini boss and MVP skills mark the red area they will hit and fill it from the inside: when it’s full, it hits anyone still inside. Ranged monsters do the same with a circle at your feet, and arrows can be dodged by stepping out of their line.", "小頭目與 MVP 的技能會標示即將命中的紅色區域，並從內部逐漸填滿：填滿時仍在裡面的人會被擊中。遠程怪物會在你腳下標示圓圈，箭矢則可以走出其射線來閃避。", "As habilidades dos minichefes e MVPs marcam no chão a zona vermelha que vão atingir e a preenchem de dentro para fora: quando enche, atinge quem continuar dentro. Os monstros à distância fazem o mesmo com um círculo nos seus pés, e as flechas se esquivam saindo da linha delas.", "ミニボスとMVPのスキルは、攻撃する範囲を赤く示し、内側から満たしていきます：満タンになると、まだ中にいる者に命中します。遠距離モンスターも足元に円を出して同じことをし、矢はその射線から外れれば避けられます。")))}
      ${wikiBox(byLang("Resistencia de los jefes", "Boss resistance", "頭目抗性", "Resistência dos chefes", "ボスの耐性"), wikiP(byLang("Los minijefes y MVP resisten parte del daño de estas skills, también el de sus talentos y su Deity. También resisten los ataques básicos de abajo; las demás skills y el resto de básicos les pegan entero.", "Mini bosses and MVPs resist part of the damage from these skills, including their talents and their Deity. They also resist the basic attacks listed below; other skills and all other basic attacks deal full damage.", "小頭目與 MVP 會抵抗以下技能的部分傷害，包括其天賦與 Deity。也會抵抗下列的普通攻擊；其他技能與其餘普通攻擊造成完整傷害。", "Minichefes e MVPs resistem a parte do dano destas habilidades, incluindo seus talentos e sua Deity. Também resistem aos ataques básicos abaixo; as demais habilidades e os outros ataques básicos causam dano total.", "ミニボスとMVPは、以下のスキルのダメージ（タレント、Deityを含む）を一部軽減します。下記の通常攻撃も軽減します。その他のスキルと通常攻撃は全ダメージを与えます。")) + T9())}`;
  },
  bind: (el) => {
    const e = ["wk-d-hit", "wk-d-arm", "wk-d-red", "wk-d-def", "wk-d-flee"],
      el2 = el.querySelector("#wk-d-out"),
      s = () => {
        const n = (r) => +el.querySelector(`#${r}`).value;
        for (const r of e) el.querySelector(`#${r}-v`).textContent = String(n(r));
        const o = Math.max(
            1,
            Math.round((n("wk-d-hit") - n("wk-d-arm")) * (1 - n("wk-d-red") / 100) * (1 - xJ(n("wk-d-def")))),
          ),
          i = o * (1 - n("wk-d-flee") / 100);
        el2.innerHTML = `<div class="wk-hit-big"><small>${byLang("Por golpe que entra", "Per landed hit", "每次命中", "Por golpe que entra", "命中1回あたり")}</small><b>${o}</b></div><div class="wk-hit-big good"><small>${byLang("Media contando el Flee", "Average with Flee", "計入迴避的平均", "Média contando a Esquiva", "Flee込みの平均")}</small><b>${formatNumber(i, 1)}</b></div><div class="wk-hit-note">${byLang("Te quitas", "You avoid", "你閃避了", "Você tira", "回避できるのは")} ${wikiPct(1 - i / n("wk-d-hit"), 0)} ${byLang("del daño", "of the damage", "的傷害", "do dano", "のダメージ")}</div>`;
      };
    for (const n of e) el.querySelector(`#${n}`).oninput = s;
    s();
  },
};
let _0 = "swordsman";
const B9 = {
  id: "skills",
  name: () => byLang("Skills", "Skills", "技能", "Habilidades", "スキル"),
  sub: () =>
    byLang(
      "Tipos, mejoras y todas las skills",
      "Types, upgrades and every skill",
      "類型、強化與所有技能",
      "Tipos, melhorias e todas as habilidades",
      "種類、強化、全スキル",
    ),
  face: () => imgTag(lo(SKILLS.bash.icon)),
  render: () => {
    const a = {
        dmg: byLang("daño", "damage", "傷害", "dano", "ダメージ"),
        cd: byLang("enfriamiento", "cooldown", "冷卻", "recarga", "クールタイム"),
        area: byLang("área", "area", "範圍", "área", "範囲"),
        reach: byLang("alcance", "reach", "攻擊範圍", "alcance", "射程"),
        count: byLang("cantidad", "count", "數量", "quantidade", "数"),
        targets: byLang("objetivos", "targets", "目標", "alvos", "ターゲット数"),
        pierce: byLang(
          "probabilidad de perforar",
          "pierce chance",
          "貫穿機率",
          "chance de perfurar",
          "貫通確率",
        ),
        speed: byLang("velocidad", "speed", "速度", "velocidade", "速度"),
        duration: byLang("duración", "duration", "持續時間", "duração", "持続時間"),
        effect: byLang("efecto", "effect", "效果", "efeito", "効果"),
      },
      e = Object.entries(HU).map(([, value]) => [
        `<b>${translate(value.label)}</b>`,
        value.aspects.map((aspect) => a[aspect]).join(" · "),
      ]),
      t = Gs([...BASE_JOBS, ...SECOND_JOBS]);
    return `${wikiBanner(byLang("Skills", "Skills", "技能", "Habilidades", "スキル"), byLang("Se consiguen y se mejoran subiendo de nivel en la partida", "Earned and upgraded by leveling up during the run", "在本局中升級時取得並強化", "São obtidas e melhoradas subindo de nível na partida", "ラン中のレベルアップで習得・強化"), byLang("Combate", "Combat", "戰鬥", "Combate", "戦闘"), { tone: "wk-tone-blue" })}
      ${wikiBox(byLang("Cómo funcionan", "How they work", "運作方式", "Como funcionam", "仕組み"), wikiP(byLang(`Cada partida empiezas solo con el ataque básico de tu arma. Al subir de nivel salen skills de tu job hasta llenar <b>${SKILL_SLOTS} huecos</b> (${SKILL_SLOTS + 1} en 2nd job); a partir de ahí, las cartas mejoran las que tienes. Las skills no tienen nivel máximo: cada carta de mejora que coges sube un aspecto de la skill (daño, enfriamiento, área…) según la calidad de la carta, y como el daño no tiene tope, siempre hay algo que mejorar. La skill emblemática de tu job sale en la primera elección.`, `Each run you start with just your weapon’s basic attack. Leveling up offers your job’s skills until <b>${SKILL_SLOTS} slots</b> are full (${SKILL_SLOTS + 1} as a 2nd job); after that, cards upgrade the ones you have. Skills have no max level: each upgrade card you take improves one aspect of the skill (damage, cooldown, area…) according to the card’s quality, and since damage has no cap, there is always something to improve. Your job’s signature skill appears in the first pick.`, `每局一開始你只有武器的普通攻擊。升級時會提供你職業的技能，直到 <b>${SKILL_SLOTS} 個欄位</b>填滿（二轉 ${SKILL_SLOTS + 1} 個）；之後卡片會強化你已有的技能。技能沒有等級上限：每張強化卡片會依卡片品質提升技能的一個面向（傷害、冷卻、範圍……），而且傷害沒有上限，所以永遠有東西可以強化。你職業的招牌技能會出現在第一次選擇中。`, `Cada partida começa só com o ataque básico da sua arma. Ao subir de nível aparecem habilidades da sua classe até encher <b>${SKILL_SLOTS} espaços</b> (${SKILL_SLOTS + 1} na segunda classe); a partir daí, as cartas melhoram as que você tem. As habilidades não têm nível máximo: cada carta de melhoria que você pega aumenta um aspecto da habilidade (dano, recarga, área…) conforme a qualidade da carta, e como o dano não tem limite, sempre há algo a melhorar. A habilidade característica da sua classe aparece na primeira escolha.`, `どのランも武器の通常攻撃だけで始まります。レベルアップすると、<b>${SKILL_SLOTS}スロット</b>（2次職は${SKILL_SLOTS + 1}）が埋まるまで職業のスキルが提示され、その後はカードで所持スキルを強化します。スキルに最大レベルはありません：強化カードを取るたびに、カードの品質に応じてスキルの一要素（ダメージ、クールタイム、範囲…）が上がります。ダメージには上限がないので、強化できるものは常にあります。職業の代表スキルは最初の選択に出てきます。`)) + wikiP(byLang("Las skills se lanzan solas cuando se enfrían y tienen un objetivo. Las que tienen casteo marcan a su objetivo (o un círculo en el suelo si son zonales) mientras cargan. Las élites y los jefes tienen prioridad: las skills van a por ellos primero si están a su alcance.", "Skills fire on their own when off cooldown and a target is available. Skills with a cast lock onto their target (or show a ground circle for area skills) while charging. Elites and bosses take priority: skills go for them first when in range.", "技能冷卻結束且有目標時會自動施放。需要詠唱的技能在蓄力時會鎖定目標（範圍技能會在地面顯示圓圈）。菁英與頭目優先：在射程內時技能會先打牠們。", "As habilidades saem sozinhas quando a recarga termina e há um alvo. As que têm conjuração marcam o alvo (ou um círculo no chão se forem de área) enquanto carregam. As elites e os chefes têm prioridade: as habilidades vão atrás deles primeiro se estiverem ao alcance.", "スキルはクールタイムが明けてターゲットがいれば自動で発動します。詠唱のあるスキルは、詠唱中にターゲットをロックオンします（範囲スキルは地面に円を表示）。エリートとボスが優先され、射程内にいればスキルはまずそちらを狙います。")))}
      ${wikiBox(byLang("Mejoras según el tipo de skill", "Upgrades by skill type", "依技能類型的強化", "Melhorias por tipo de habilidade", "スキル種類別の強化"), Wa([byLang("Tipo", "Type", "類型", "Tipo", "種類"), byLang("Qué puede mejorar", "What can improve", "可強化的項目", "O que pode melhorar", "強化できる項目")], e) + wikiP(byLang("Además, muchas skills mejoran sus efectos propios: la congelación de Frost Diver, el daño del veneno de Envenom, la fuerza de un buff…", "Many skills also improve their own effects: Frost Diver’s freeze, Envenom’s poison damage, a buff’s strength…", "許多技能也會強化自身的效果：冰凍術的冰凍時間、施毒的毒傷、增益的強度…", "Além disso, muitas habilidades melhoram os próprios efeitos: o congelamento de Rajada Congelante, o dano do veneno de Envenenar, a força de um buff…", "多くのスキルは固有の効果も強化されます：フロストダイバーの凍結、インベナムの毒ダメージ、バフの強さ…")) + wikiTip(byLang(`<b>Proyectiles:</b> el ataque básico a distancia (arco, vara, instrumento…) y Arrow Repel tienen como mucho <b>+${NU} proyectiles por cartas</b>, que salen de uno en uno y siempre en carta blanca. El ataque infusionado del Mage no tiene cartas de +proyectil. Los +objetivos de las cartas también tienen tope: <b>+${Rw}</b>. Los Deity, los talentos y el equipo van aparte y siempre suman por encima.<br><b>Perforación:</b> es una probabilidad. Cada carta da del 2% (común) al 10% (legendaria) y el Archer con arco tiene un 20% de base. Cada enemigo atravesado es otra tirada, así que un disparo puede atravesar a varios seguidos. Sumándolo todo, la probabilidad tiene un tope del 75%. Las skills que ya atraviesan a todos no cambian.`, `<b>Projectiles:</b> ranged basic attacks (bow, rod, instrument…) and Arrow Repel get at most <b>+${NU} projectiles from cards</b>, one at a time and always as a common card. The Mage’s infused attack has no +projectile cards. +Targets from cards are capped too: <b>+${Rw}</b>. Deity, talents and gear are separate and always add on top.<br><b>Pierce:</b> it is a chance. Each card gives 2% (common) to 10% (legendary) and Archer with a bow has 20% base. Every enemy pierced is a new roll, so one shot can pass through several in a row. With everything added up, the chance is capped at 75%. Skills that already pass through everything are unchanged.`, `<b>投射物：</b>遠程普通攻擊（弓、法杖、樂器……）與衝鋒箭從卡片最多只能獲得 <b>+${NU} 投射物</b>，每次一個，永遠是普通卡片。魔法師的附魔攻擊沒有 +投射物 卡片。卡片帶來的 +目標 也有上限：<b>+${Rw}</b>。神祇、天賦與裝備另計，永遠可以再往上疊加。<br><b>貫穿：</b>是機率。每張卡片提供 2%（普通）到 10%（傳說），持弓的弓箭手基礎有 20%。每貫穿一個敵人都會重新判定，所以一發射擊可以連續穿過好幾個敵人。全部加總後機率上限為 75%。本來就會穿過一切的技能不變。`, `<b>Projéteis:</b> o ataque básico à distância (arco, cajado, instrumento…) e Disparo Violento têm no máximo <b>+${NU} projéteis por cartas</b>, que saem de um em um e sempre em carta branca. O ataque infundido do Mage não tem cartas de +projétil. Os +alvos das cartas também têm limite: <b>+${Rw}</b>. As Divindades, os talentos e o equipamento ficam à parte e sempre somam por cima.<br><b>Perfuração:</b> é uma chance. Cada carta dá de 2% (comum) a 10% (lendária) e o Archer com arco tem 20% de base. Cada inimigo atravessado é outro sorteio, então um disparo pode atravessar vários seguidos. Somando tudo, a chance tem limite de 75%. As habilidades que já atravessam todos não mudam.`, `<b>弾数：</b>遠距離の通常攻撃（弓、ロッド、楽器…）とアローリペルは、<b>カードによる弾数増加が最大+${NU}</b>までで、1つずつ、必ずコモンのカードとして出ます。マジシャンの付与攻撃には弾数増加カードがありません。カードによる+ターゲットにも上限があり、<b>+${Rw}</b>までです。神格・タレント・装備は別枠で、いつでも上乗せできます。<br><b>貫通：</b>確率です。カード1枚で2%（コモン）〜10%（レジェンダリー）、弓装備のアーチャーは基本20%です。貫通した敵ごとに判定し直すので、1発で何体も続けて貫くことがあります。すべて合計しても確率の上限は75%です。もともとすべてを貫通するスキルは変わりません。`)))}
      ${wikiBox(byLang("Todas las skills", "Every skill", "所有技能", "Todas as habilidades", "全スキル"), `<div class="wk-jobpick">${t.map((s) => `<button class="wk-jobbtn${s.key === _0 ? " sel" : ""}${s.job.rank === 2 ? " dev" : ""}" data-sjob="${s.key}" title="${s.name}">${imgTag(s.icon)}<small>${s.name}</small></button>`).join("")}</div><div id="wk-skill-list" class="wk-skill-list"></div>`)}`;
  },
  bind: (el) => {
    const el2 = el.querySelector("#wk-skill-list"),
      t = () => {
        const s = s3(_0),
          job = s.job,
          o = XT[job.id] ?? Dp[job.id] ?? [];
        el2.innerHTML = o.length
          ? o
              .map((i) => {
                const r = SKILLS[i];
                if (!r) return "";
                const l = (r.tags ?? [])
                    .filter((u) => u !== "basic")
                    .map((u) => `<span class="wk-tag">${translate(jJ[u] ?? u)}</span>`)
                    .join(""),
                  c = PQ(i, bJ(job));
                return `<div class="wk-skill" data-sk="${i}">
                <div class="wk-skill-head">${imgTag(lo(r.icon))}<div><b>${r.name}</b><small>${r.type ? translate(HU[r.type].label) : ""}${c ? " · " + c : ""}</small></div></div>
                <div class="wk-tags">${l}</div>
                <div class="wk-skill-desc">${r.desc(1)}</div>${J9(i)}
              </div>`;
              })
              .join("")
          : `<div class="stg-empty">${byLang("Este job aún no tiene skills propias.", "This job has no skills of its own yet.", "此職業目前還沒有專屬技能。", "Esta classe ainda não tem habilidades próprias.", "この職業にはまだ固有のスキルがありません。")}</div>`;
        if (job.base) {
          el2.insertAdjacentHTML(
            "afterbegin",
            wikiTip(
              `${Gf()} ${byLang(`${s.name} conserva todas las skills de ${jobInfo(job.base).name} y aprende estas en sus árboles de talentos. Los 2nd jobs aún están en desarrollo: sus skills pueden cambiar.`, `${s.name} keeps every ${jobInfo(job.base).name} skill and learns these from its talent trees. 2nd jobs are still in development: their skills may change.`, `${s.name}保留${jobInfo(job.base).name}的所有技能，並從天賦樹學會以下技能。二轉仍在開發中：其技能可能會調整。`, `${s.name} mantém todas as habilidades de ${jobInfo(job.base).name} e aprende estas nas árvores de talentos. As segundas classes ainda estão em desenvolvimento: as habilidades delas podem mudar.`, `${s.name}は${jobInfo(job.base).name}のスキルをすべて引き継ぎ、タレントツリーからこれらを習得します。2次職はまだ開発中で、スキルが変わる可能性があります。`)}`,
            ),
          );
        }
      };
    el.querySelectorAll("[data-sjob]").forEach((el3) => {
      el3.onclick = () => {
        _0 = el3.dataset.sjob;
        el.querySelectorAll("[data-sjob]").forEach((el4) => el4.classList.toggle("sel", el4 === el3));
        t();
      };
    });
    t();
  },
};
function N$(a) {
  var e;
  return lo(`job_${a.id}`) || lo(((e = SKILLS[a.start]) == null ? undefined : e.icon) ?? "");
}
const I1 = (a) => a.tier !== "extended";
function Gs(a) {
  return a.filter(I1).flatMap((e) => {
    const t = { key: e.id, job: e, name: e.name, icon: N$(e), desc: e.desc };
    return e.nameF
      ? [
          {
            ...t,
            desc: byLang(
              "Con personaje chico. Canciones con instrumento que te refuerzan y desconciertan a la horda. Comparte skills y árboles con la Dancer.",
              "For male characters. Songs played on an instrument that empower you and confuse the horde. Shares skills and trees with the Dancer.",
              "男性角色專用。以樂器演奏歌曲，強化你並迷惑怪物群。與舞孃共用技能與天賦樹。",
              "Com personagem masculino. Canções com instrumento que fortalecem você e desnorteiam a horda. Compartilha habilidades e árvores com a Dancer.",
              "男性キャラクター用。楽器で奏でる歌で自分を強化し、大群を混乱させます。スキルとツリーはダンサーと共通です。",
            ),
          },
          {
            key: "dancer",
            job: e,
            name: e.nameF,
            icon: lo("job_dancer") || N$(e),
            desc: byLang(
              "Con personaje chica. Danzas con látigo que te refuerzan y desconciertan a la horda. Comparte skills y árboles con el Bard.",
              "For female characters. Whip dances that empower you and confuse the horde. Shares skills and trees with the Bard.",
              "女性角色專用。以鞭子跳舞，強化你並迷惑怪物群。與吟遊詩人共用技能與天賦樹。",
              "Com personagem feminino. Danças com chicote que fortalecem você e desnorteiam a horda. Compartilha habilidades e árvores com o Bard.",
              "女性キャラクター用。鞭の踊りで自分を強化し、大群を混乱させます。スキルとツリーはバードと共通です。",
            ),
          },
        ]
      : [t];
  });
}
const s3 = (a) => Gs([...BASE_JOBS, ...SECOND_JOBS]).find((e) => e.key === a) ?? Gs(BASE_JOBS)[0];
const D9 = (a) => Gs(promotionsFor(a.id)).map((e) => e.name);
const Gf = () =>
  `<span class="wk-dev">🛠️ ${byLang("En desarrollo", "In development", "開發中", "Em desenvolvimento", "開発中")}</span>`;
const N9 = {
  id: "quality",
  name: () => byLang("Calidades", "Qualities", "品質", "Qualidades", "品質"),
  sub: () =>
    byLang(
      "De común a legendario",
      "From common to legendary",
      "從普通到傳說",
      "Do comum ao lendário",
      "コモンからレジェンダリーまで",
    ),
  face: () => `<span class="wk-qdots">${QUALITIES.map((a) => `<i class="${a.cls}"></i>`).join("")}</span>`,
  render: () => {
    const a = QUALITIES.reduce((e, t) => e + t.weight, 0);
    return `${wikiBanner(byLang("Calidades", "Qualities", "品質", "Qualidades", "品質"), byLang("Los mismos cinco colores para todo lo que sale", "The same five colours for everything you find", "你找到的所有東西都使用相同的五種顏色", "As mesmas cinco cores para tudo o que aparece", "見つけるものすべてに共通の5色"), byLang("Botín", "Loot", "戰利品", "Saque", "戦利品"), { tone: "wk-tone-violet" })}
      ${wikiBox(
        byLang("Las cinco calidades", "The five qualities", "五種品質", "As cinco qualidades", "5つの品質"),
        `<div class="wk-qrow">${QUALITIES.slice(0, ml + 1)
          .map(
            (e) =>
              `<div class="wk-qcard ${e.cls}"><b>${e.name}</b><span class="wk-qbar"><i style="width:${(e.weight / QUALITIES[0].weight) * 100}%"></i></span><small>${byLang("Probabilidad", "Chance", "機率", "Chance", "確率")} <b>${wikiPct(e.weight / a, 1)}</b></small><small>${byLang("Mejora de skill", "Skill upgrade", "技能強化", "Melhoria de habilidade", "スキル強化")} <b>×${formatNumber(e.mult, 2)}</b></small><small>${byLang("ATK/MATK del arma", "Weapon ATK/MATK", "武器 ATK/MATK", "ATQ/ATQM da arma", "武器ATK/MATK")} <b>×${formatNumber(e.baseMult, 2)}</b></small></div>`,
          )
          .join("")}</div>`,
      )}
      ${wikiBox(
        byLang("Dónde se usan", "Where they apply", "適用範圍", "Onde são usadas", "適用対象"),
        Wa(
          [
            byLang("Qué", "What", "項目", "O quê", "対象"),
            byLang(
              "Qué cambia la calidad",
              "What quality changes",
              "品質會改變什麼",
              "O que a qualidade muda",
              "品質で変わるもの",
            ),
          ],
          [
            [
              byLang(
                "Mejoras de skill",
                "Skill upgrades",
                "技能強化",
                "Melhorias de habilidade",
                "スキル強化",
              ),
              byLang(
                "Multiplica lo que sube la mejora. Las legendarias son dos mejoras a la vez (una épica y otra rara). En lo que va por unidades (objetivos, proyectiles): +1, +2 en épica y +3 en legendaria, salvo los +proyectiles con tope, que siempre salen de uno en uno en carta blanca. La probabilidad de perforar va del 2% en común al 10% en legendaria.",
                "Multiplies how much the upgrade adds. Legendary ones are two upgrades at once (one epic and one rare). For whole numbers (targets, projectiles): +1, +2 for epic and +3 for legendary, except capped +projectiles, which always come one at a time as a common card. Pierce chance goes from 2% at common to 10% at legendary.",
                "讓強化的加成倍增。傳說強化等於一次兩個強化（一個史詩加一個稀有）。整數類（目標、投射物）：普通 +1、史詩 +2、傳說 +3；但有上限的 +投射物例外，永遠以普通卡片一次 +1。貫穿機率從普通的 2% 到傳說的 10%。",
                "Multiplica o valor acrescentado pela melhoria. As lendárias equivalem a duas melhorias ao mesmo tempo (uma épica e uma rara). Para números inteiros (alvos e projéteis): +1, +2 nas épicas e +3 nas lendárias, exceto os bônus de projéteis sujeitos a limite, que sempre vêm um por vez em cartas comuns. A chance de perfuração vai de 2% nas comuns a 10% nas lendárias.",
                "強化で上がる量に倍率がかかります。レジェンダリーは強化2つ分（エピック1つとレア1つ）です。ターゲット数や弾数などの整数値は、エピックで+1、+2、レジェンダリーで+3。ただし上限のある弾数+は、常にコモンのカードとして1つずつ出ます。貫通確率はコモンの2%からレジェンダリーの10%まで上がります。",
              ),
            ],
            [
              byLang("Objetos de cofre", "Chest items", "寶箱道具", "Itens de baú", "宝箱のアイテム"),
              byLang(
                "Dentro del rango de cada objeto, común da el mínimo y legendario el máximo.",
                "Within each item’s range, common gives the minimum and legendary the maximum.",
                "在各道具的範圍內，普通給最小值，傳說給最大值。",
                "Dentro da faixa de cada item, a comum dá o mínimo e a lendária o máximo.",
                "各アイテムの範囲内で、コモンは最小値、レジェンダリーは最大値になります。",
              ),
            ],
            [
              byLang("Equipo", "Gear", "裝備", "Equipamento", "装備"),
              byLang(
                "Más affixes (ver Equipo) y algo más de ATK/MATK en las armas.",
                "More affixes (see Gear) and slightly more ATK/MATK on weapons.",
                "更多詞綴（見「裝備」），武器的 ATK/MATK 也略高。",
                "Mais afixos (veja Equipamento) e um pouco mais de ATQ/ATQM nas armas.",
                "付与効果が増え（「装備」を参照）、武器のATK/MATKが少し上がります。",
              ),
            ],
          ],
        ) +
          wikiTip(
            byLang(
              "Los jefes nunca sueltan piezas comunes.",
              "Bosses never drop common pieces.",
              "頭目永遠不會掉落普通品質的裝備。",
              "Os chefes nunca soltam peças comuns.",
              "ボスはコモンの装備をドロップしません。",
            ),
          ),
      )}`;
  },
};
const O9 = {
  id: "run",
  name: () => byLang("La partida", "The run", "本局", "A partida", "ラン"),
  sub: () =>
    byLang(
      "Élites, hordas, cofres y dificultad",
      "Elites, hordes, chests and difficulty",
      "菁英、怪物群、寶箱與難度",
      "Elites, hordas, baús e dificuldade",
      "エリート、包囲、宝箱、難易度",
    ),
  face: () => or("🎁"),
  render: () => {
    const a = (s) => Math.round(30 + 25 * s + 1.5 * s * s),
      e = (s) =>
        uQ.melee.includes(s)
          ? `<em class="wk-build">${byLang("Solo con golpes cuerpo a cuerpo", "Melee builds only", "僅限近戰配置", "Só com golpes corpo a corpo", "近接ビルド限定")}</em>`
          : uQ.dot.includes(s)
            ? `<em class="wk-build">${byLang("Solo si ya has envenenado, quemado o hecho sangrar", "Only after poisoning, burning or bleeding", "需先造成中毒、燃燒或流血", "Só se você já envenenou, queimou ou fez sangrar", "毒・燃焼・出血を与えた後のみ")}</em>`
            : "",
      t = uk
        .filter((s) => s.id !== "deity" && s.id !== "skill")
        .map((s) => {
          const n = Object.values(POTIONS).filter((value) => value.slot === s.id);
          return wikiBox(
            `${s.name} <span class="wk-count">${n.length}</span>`,
            `<div class="wk-items">${n.map((o) => `<div class="wk-item">${imgTag(o.img ? new URL(`assets/${o.img}`, document.baseURI).href : itemIconUrl(o.icon))}<div><b>${translate(o.name)}</b><small>${o.text(o.range[0])} → ${o.text(o.range[1])}</small>${e(o.id)}</div></div>`).join("")}</div>`,
            "wk-slot-box",
          );
        });
    return `${wikiBanner(byLang("Dentro de la partida", "Inside a run", "本局之中", "Dentro da partida", "ランの中で"), byLang("Lo que pasa durante los minutos de cada stage", "What happens during each stage’s minutes", "每個關卡的那幾分鐘內會發生什麼", "O que acontece durante os minutos de cada fase", "各ステージの時間内に起こること"), byLang("Partida", "Run", "本局", "Partida", "ラン"), { art: xs("payon"), tone: "" })}
      ${wikiBox(
        byLang("El ritmo", "The rhythm", "節奏", "O ritmo", "流れ"),
        `<div class="wk-grid3">
        <div class="wk-mini"><span>⭐</span><b>${byLang("Élites cada 45 s", "Elites every 45 s", "每 45 秒出現菁英", "Elites a cada 45 s", "45秒ごとにエリート")}</b><small>${byLang("Monstruos más grandes y duros. Siempre sueltan un cofre y carne.", "Bigger, tougher monsters. They always drop a chest and meat.", "更大更強的怪物。必定掉落寶箱與肉。", "Monstros maiores e mais duros. Sempre soltam um baú e carne.", "大きくて手強いモンスター。必ず宝箱と肉をドロップします。")}</small></div>
        <div class="wk-mini"><span>🌀</span><b>${byLang("Hordas cada 2 min", "Hordes every 2 min", "每 2 分鐘出現怪物群", "Hordas a cada 2 min", "2分ごとに包囲")}</b><small>${byLang("Un círculo de monstruos te rodea y se cierra despacio: ábrete paso antes de que te atrape.", "A ring of monsters surrounds you and closes in slowly: break out before it catches you.", "一圈怪物包圍你並慢慢收攏：在被困住前突圍。", "Um círculo de monstros cerca você e se fecha devagar: abra caminho antes que ele pegue você.", "モンスターの輪に囲まれ、ゆっくり迫ってきます。捕まる前に突破しましょう。")}</small></div>
        <div class="wk-mini"><span>👑</span><b>${byLang("Jefes", "Bosses", "頭目", "Chefes", "ボス")}</b><small>${byLang("Minijefes a su minuto y el MVP al final. Sueltan equipo, cartas y huevos de pet.", "Mini bosses on schedule and the MVP at the end. They drop gear, cards and pet eggs.", "小頭目按時出現，MVP 在最後登場。會掉落裝備、卡片與寵物蛋。", "Minichefes no minuto deles e o MVP no final. Soltam equipamento, cartas e ovos de mascote.", "決まった時間に中ボス、最後にMVP。装備、カード、ペットのタマゴをドロップします。")}</small></div>
        <div class="wk-mini"><span>🧲</span><b>${byLang("Imán", "Magnet", "磁鐵", "Ímã", "マグネット")}</b><small>${byLang("Atrae todas las gemas y los cofres del mapa. Muy raro en monstruos normales; las élites, un 10%.", "Pulls every gem and chest on the map. Very rare from normal monsters; elites drop it 10% of the time.", "吸取地圖上所有寶石和寶箱。一般怪物極少掉落；菁英有 10% 機率。", "Atrai todas as gemas e baús do mapa. Muito raro nos monstros normais; as elites, 10%.", "マップ上のジェムと宝箱をすべて引き寄せます。通常モンスターからはごくまれ、エリートは10%の確率でドロップします。")}</small></div>
        <div class="wk-mini"><span>💰</span><b>Zeny</b><small>${byLang("Lo sueltan los monstruos y solo sirve dentro de la partida: para abrir cofres.", "Dropped by monsters and only used inside the run: to open chests.", "由怪物掉落，只在本局中使用：用來開寶箱。", "Cai dos monstros e só serve dentro da partida: para abrir baús.", "モンスターがドロップし、ランの中でのみ使います。宝箱を開けるためのものです。")}</small></div>
        <div class="wk-mini"><span>📈</span><b>${byLang("Más vida con el tiempo", "More HP over time", "血量隨時間成長", "Mais HP com o tempo", "時間とともにHP上昇")}</b><small>${byLang("Los monstruos normales doblan su vida cada pocos minutos: tu build tiene que crecer al mismo ritmo.", "Normal monsters double their HP every few minutes: your build has to grow at the same pace.", "一般怪物每隔幾分鐘血量就會翻倍：你的配置也得以相同速度成長。", "Os monstros normais dobram o HP a cada poucos minutos: sua build tem que crescer no mesmo ritmo.", "通常モンスターは数分ごとにHPが2倍になります。ビルドも同じペースで強くする必要があります。")}</small></div>
      </div>`,
      )}
      ${wikiBox(byLang("Cofres", "Chests", "寶箱", "Baús", "宝箱"), wikiP(byLang("Al abrir un cofre salen tres opciones de huecos distintos. Si el hueco está vacío puede salir cualquiera de sus objetos; si ya tiene uno, solo ese, para refinarlo (sin tope). Cada cofre cuesta más que el anterior:", "Opening a chest offers three options from different slots. An empty slot can offer any of its items; a filled slot only offers that item again, to refine it (no cap). Each chest costs more than the last:", "開啟寶箱會提供三個不同欄位的選項。空欄位可能出現該欄位的任何道具；已有道具的欄位只會再次出現該道具，用來精煉（無上限）。每個寶箱都比上一個貴：", "Ao abrir um baú aparecem três opções de espaços diferentes. Se o espaço estiver vazio, pode sair qualquer item dele; se já tiver um, só esse, para refiná-lo (sem limite). Cada baú custa mais que o anterior:", "宝箱を開けると、異なるスロットから3つの選択肢が出ます。空きスロットはどのアイテムも出ますが、埋まっているスロットは精錬用に同じアイテムのみ出ます（上限なし）。宝箱は開けるたびに高くなります：")) + Do(byLang("coste = 30 + 25·n + 1,5·n² zeny (n = cofres ya abiertos)", "cost = 30 + 25·n + 1.5·n² zeny (n = chests already opened)", "費用 = 30 + 25·n + 1.5·n² 金幣（n = 已開啟的寶箱數）", "custo = 30 + 25·n + 1,5·n² zeny (n = baús já abertos)", "費用 = 30 + 25·n + 1.5·n² Zeny（n = 開けた宝箱の数）")) + Ng([1, 2, 3, 5, 10, 15, 20].map((s) => [`#${s}`, `${a(s - 1).toLocaleString(qs())} z`])) + wikiTip(byLang("Las élites sueltan cofre siempre y los monstruos normales, muy de vez en cuando (0,25%).", "Elites always drop a chest and normal monsters very rarely do (0.25%).", "菁英必定掉落寶箱，一般怪物極少掉落（0.25%）。", "As elites sempre soltam baú e os monstros normais, muito de vez em quando (0,25%).", "エリートは必ず宝箱をドロップし、通常モンスターはごくまれ（0.25%）です。")) + wikiTip(byLang("Si llevas zeny para abrirlo, el cofre que entra en tu radio de recogida (el mismo de las gemas) vuela hacia ti y se abre al llegar. Sin zeny se queda donde está.", "If you have the zeny to open it, a chest that enters your pickup radius (the same one as gems) flies to you and opens when it arrives. Without zeny it stays where it is.", "如果你有足夠的金幣，進入拾取範圍（和寶石相同）的寶箱會飛向你，抵達時打開。金幣不夠時寶箱會留在原地。", "Se você tiver zeny para abrir, o baú que entra no seu raio de coleta (o mesmo das gemas) voa até você e abre ao chegar. Sem zeny ele fica onde está.", "開けるZenyがあれば、拾得範囲（ジェムと同じ）に入った宝箱は自分のところへ飛んできて、届くと開きます。Zenyが足りないとその場に残ります。")) + wikiTip(byLang("El cofre no ofrece lo que no te sirve: el alcance solo sale si tu ataque básico o alguna skill pega cuerpo a cuerpo, el daño en el tiempo solo cuando en la partida ya has envenenado, quemado o hecho sangrar a alguien, la rapidez de casteo solo si alguna skill que llevas castea, la STR solo con daño físico y la INT solo con magia o curas.", "Chests don’t offer what you can’t use: reach only shows up if your basic attack or a skill hits in melee, damage over time only once you have poisoned, burned or bled something this run, cast speed only if one of your skills has a cast time, STR only with physical damage and INT only with magic or healing.", "寶箱不會提供你用不到的東西：只有當普通攻擊或某技能是近戰時才會出現攻擊範圍，持續傷害只在本局中你已造成中毒、燃燒或流血後才會出現，詠唱速度只在你有需要詠唱的技能時出現，STR 只在有物理傷害時出現，INT 只在有魔法或治療時出現。", "O baú não oferece o que não serve para você: o alcance só aparece se seu ataque básico ou alguma habilidade bater corpo a corpo, o dano contínuo só depois que na partida você já envenenou, queimou ou fez sangrar alguém, a velocidade de conjuração só se alguma habilidade sua tiver conjuração, a FOR só com dano físico e a INT só com magia ou cura.", "宝箱は使えないものを出しません。射程は通常攻撃かスキルが近接で当たる場合のみ、持続ダメージはこのランで毒・燃焼・出血を与えた後のみ、詠唱速度は詠唱時間のあるスキルを持つ場合のみ、STRは物理ダメージ、INTは魔法か回復がある場合のみ出ます。"), "good"))}
      ${wikiBox(byLang("Elegir cartas y piezas", "Picking cards and pieces", "選擇卡片與道具", "Escolher cartas e peças", "カードとアイテムの選択"), wikiP(byLang(`Los botones «${translate("Auto skills")}» y «${translate("Auto cofres")}» van por separado: el primero elige al azar las cartas de cada nivel y el segundo las piezas de los cofres, sin enseñar el panel. Al elegir a mano una carta de nivel o una pieza del cofre, una burbuja sagrada te deja 0,5 s sin recibir daño; con «Auto» no sale.`, `The «${translate("Auto skills")}» and «${translate("Auto cofres")}» buttons are separate: the first picks each level’s cards at random and the second the chest pieces, without showing the panel. When you pick a level card or a chest piece by hand, a holy bubble keeps you from taking damage for 0.5 s; with «Auto» it doesn’t appear.`, `「${translate("Auto skills")}」與「${translate("Auto cofres")}」是兩個獨立的按鈕：前者隨機選擇每次升級的卡片，後者隨機選擇寶箱的道具，不會顯示面板。親手選擇升級卡片或寶箱道具時，神聖泡泡會讓你 0.5 秒內不受傷害；使用自動時不會出現。`, `Os botões «${translate("Auto skills")}» e «${translate("Auto cofres")}» são separados: o primeiro escolhe ao acaso as cartas de cada nível e o segundo as peças dos baús, sem mostrar o painel. Ao escolher à mão uma carta de nível ou uma peça do baú, uma bolha sagrada deixa você 0,5 s sem receber dano; com o automático ela não aparece.`, `「${translate("Auto skills")}」と「${translate("Auto cofres")}」は別々のボタンです：前者はレベルアップのカードを、後者は宝箱のアイテムを、パネルを出さずにランダムで選びます。レベルアップのカードや宝箱のアイテムを自分で選ぶと、聖なる泡で0.5秒間ダメージを受けません。自動のときは出ません。`)))}
      ${t.join("")}
      ${wikiBox('Deity <span class="wk-count">★</span>', wikiP(byLang("La Deity transforma una skill que llevas en la partida: cambia cómo funciona. No sale en los cofres: al llegar a Nv 20 eliges una entre todas tus skills y sube un rango cada 10 niveles, sin tope. Va en su propio hueco; con «Auto skills» o «Auto cofres» se pone sola en la skill con más mejoras.", "A Deity transforms a skill you carry this run: it changes how it works. It doesn’t come from chests: at Lv 20 you pick one among all your skills and it goes up a rank every 10 levels, with no cap. It has its own slot; with “Auto skills” or “Auto chests” it goes on its own to the skill with the most upgrades.", "神祇會改造你本局攜帶的一個技能：改變其運作方式。它不會從寶箱出現：達到 Lv 20 時從你所有技能中選一個，之後每 10 級提升一級，沒有上限。它有自己的欄位；開啟「自動技能」或「自動寶箱」時，會自動放在升級次數最多的技能上。", "A Divindade transforma uma habilidade que você leva na partida: muda como ela funciona. Não sai dos baús: ao chegar ao Nv 20 você escolhe uma entre todas as suas habilidades e ela sobe um grau a cada 10 níveis, sem limite. Tem o próprio espaço; com «Auto skills» ou «Auto baús» ela vai sozinha para a habilidade com mais melhorias.", "神格は、このランで持っているスキルを1つ変化させ、仕組みを変えます。宝箱からは出ません：Lv 20 に到達すると全スキルから1つを選び、以後10レベルごとにランクが上がります（上限なし）。専用スロットに入り、「自動スキル」か「自動宝箱」中は、強化回数が最も多いスキルに自動で付きます。")), "wk-deity")}
      ${wikiBox(byLang("Mejoras del roll (Cronista)", "Roll perks (Chronicler)", "抽卡特權（事蹟記錄者）", "Melhorias do sorteio (Cronista)", "カード選択の特典（記録者）"), `<div class="wk-items">${Bi.map((s) => `<div class="wk-item"><span class="wk-emoji sm">${j9[s.id] ?? "✨"}</span><div><b>${translate(s.name)}</b><small>${translate(s.desc)} ${byLang(`Hasta ${s.cost.length} ${s.cost.length > 1 ? "usos" : "uso"} por partida.`, `Up to ${s.cost.length} ${s.cost.length > 1 ? "uses" : "use"} per run.`, `每局最多 ${s.cost.length} 次。`, `Até ${s.cost.length} ${s.cost.length > 1 ? "usos" : "uso"} por partida.`, `1回のランにつき最大${s.cost.length}回使用できます。`)}${Ew.has(s.id) ? " " + byLang("Una vez comprada, se puede desactivar en el Cronista.", "Once bought, it can be turned off at the Chronicler.", "購買後可在事蹟記錄者處關閉。", "Depois de comprada, pode ser desativada no Cronista.", "購入後は記録者のところでオフにできます。") : ""}</small></div></div>`).join("")}</div>`)}
      ${wikiBox(
        byLang("Dificultad", "Difficulty", "難度", "Dificuldade", "難易度"),
        wikiP(
          byLang(
            "Antes de salir puedes subir la dificultad. Cada control endurece un aspecto de los monstruos y se lleva una parte igual del premio: con todo al máximo, el botín se dobla. Jugando solo, los controles llegan más lejos y el botín sube hasta ×2,5; en grupo, hasta ×2.",
            "Before leaving you can raise the difficulty. Each slider toughens one aspect of the monsters and gives an equal share of the reward: with everything maxed, loot is doubled. Playing solo, the sliders go further and loot goes up to ×2.5; in a party, up to ×2.",
            "出發前可以提高難度。每個滑桿強化怪物的一個面向，並平均分配獎勵：全部拉滿時，戰利品加倍。單人遊玩時，滑桿可以拉得更高，戰利品最高 ×2.5；組隊時最高 ×2。",
            "Antes de sair você pode aumentar a dificuldade. Cada controle endurece um aspecto dos monstros e leva uma parte igual do prêmio: com tudo no máximo, o saque dobra. Jogando sozinho, os controles vão mais longe e o saque sobe até ×2,5; em grupo, até ×2.",
            "出発前に難易度を上げられます。各スライダーはモンスターの一面を強化し、同じ割合で報酬が増えます。すべて最大にすると戦利品は2倍。ソロではスライダーをさらに上げられ、戦利品は最大×2.5、パーティでは最大×2です。",
          ),
        ) +
          Wa(
            [
              byLang("Control", "Slider", "滑桿", "Controle", "スライダー"),
              byLang("Rango", "Range", "範圍", "Faixa", "範囲"),
              byLang(
                "Botín extra al máximo",
                "Extra loot at max",
                "拉滿時的額外戰利品",
                "Saque extra no máximo",
                "最大時の追加戦利品",
              ),
            ],
            Fi.map((s) => [
              s.name,
              `×${formatNumber(s.min, 1)} – ×${formatNumber(s.max, 1)} (${byLang("solo", "solo", "單人", "sozinho", "ソロ")} ×${formatNumber(s.soloMax, 2)})`,
              "+" +
                wikiPct(1 / Fi.length) +
                ` (${byLang("solo", "solo", "單人", "sozinho", "ソロ")} +${wikiPct(1.5 / Fi.length)})`,
            ]),
          ),
      )}
      ${wikiBox(byLang("Subidas acumuladas", "Saved-up level-ups", "累積升級", "Níveis acumulados", "レベルアップの保留"), wikiP(byLang("Antes de salir eliges también cómo subes de nivel. «Al momento»: la partida se para en cada nivel y cada cofre. «Acumular»: los niveles y los cofres se guardan sin parar la partida y el botón «Subidas» (tecla B) dice cuántos llevas; al pulsarlo eliges todos seguidos, primero los cofres y luego los niveles, y no se cierra hasta el último. Los cofres se pagan al cogerlos (con su posibilidad de salir gratis) y sus cartas salen al abrirlos; la cura de cada nivel llega al subir. Si caes con subidas guardadas, se pierden. En grupo lo elige el líder y es él quien las abre, a la vez para todos (cada uno elige las suyas); si se va, las abre el siguiente líder. En las historias y en la Endless Tower se sube nivel a nivel.", "Before heading out you also choose how you level up. «Right away»: the run stops at every level and every chest. «Save up»: levels and chests are stored without stopping the run and the «Level-ups» button (B key) shows how many you have; press it to pick them all in a row, chests first and then levels, and it does not close until the last one. Chests are paid when you pick them up (with their chance to be free) and their cards are rolled when you open them; the heal for each level happens when you level up. If you die with level-ups saved, they are lost. In a party the leader chooses and is the one who opens them, for everyone at once (each player picks their own); if they leave, the next leader opens them. Stories and the Endless Tower level up one level at a time.", "出發前也要選擇升級方式。「立即」：每次升級和每個寶箱都會暫停關卡。「累積」：升級和寶箱會存起來而不暫停關卡，「升級」按鈕（B 鍵）會顯示你累積了多少；按下後依序選完全部，先寶箱再等級，選到最後一個才會關閉。寶箱在撿起時付款（仍有機會免費），卡片在打開時才抽出；每次升級的回復在升級時立即生效。若帶著累積的升級倒下，它們就會消失。組隊時由隊長決定，並由隊長替所有人同時打開（每個人選自己的）；隊長離開時，由下一位隊長打開。劇情與無盡之塔仍然一級一級升。", "Antes de sair você também escolhe como sobe de nível. «Na hora»: a partida para a cada nível e a cada baú. «Acumular»: os níveis e os baús ficam guardados sem parar a partida e o botão «Níveis» (tecla B) mostra quantos você tem; ao apertar, você escolhe todos em sequência, primeiro os baús e depois os níveis, e ele não fecha até o último. Os baús são pagos ao pegar (com a chance de sair grátis) e as cartas saem ao abrir; a cura de cada nível chega ao subir. Se você cair com níveis guardados, eles se perdem. Em grupo quem escolhe é o líder, e é ele quem abre, ao mesmo tempo para todos (cada um escolhe os seus); se ele sair, o próximo líder abre. Nas histórias e na Endless Tower você sobe nível a nível.", "出発前にレベルアップの方法も選べます。「すぐに」：レベルアップと宝箱のたびにランが止まります。「ためる」：ランを止めずにレベルと宝箱をためておき、「レベルアップ」ボタン（Bキー）に数が表示されます。押すと宝箱、レベルの順にまとめて選べ、最後の1つまで閉じません。宝箱は拾った時に支払い（無料になる確率あり）、カードは開けた時に決まります。レベルごとの回復はレベルアップした時に行われます。ためたまま倒れると失われます。パーティではリーダーが選び、全員分をまとめて開けます（選ぶのは各自）。リーダーが抜けると次のリーダーが開けます。ストーリーとエンドレスタワーでは1レベルずつ上がります。")))}`;
  },
};
let I0 = "swordsman";
const F9 = {
  id: "jobs",
  name: () => byLang("Jobs", "Jobs", "職業", "Classes", "職業"),
  sub: () =>
    byLang(
      `${Gs([...BASE_JOBS, ...SECOND_JOBS]).length} jobs: 1st y 2nd job`,
      `${Gs([...BASE_JOBS, ...SECOND_JOBS]).length} jobs: 1st and 2nd`,
      `${Gs([...BASE_JOBS, ...SECOND_JOBS]).length} 種職業：一轉與二轉`,
      `${Gs([...BASE_JOBS, ...SECOND_JOBS]).length} classes: primeira e segunda classe`,
      `${Gs([...BASE_JOBS, ...SECOND_JOBS]).length}職業：一次職と二次職`,
    ),
  face: () => imgTag(lo("job_knight")),
  render: () => {
    const a = (e) =>
      `<button class="wk-job${e.key === I0 ? " sel" : ""}${e.job.rank === 2 ? " dev" : ""}" data-job="${e.key}">${e.job.rank === 2 ? `<span class="wk-dev-tag">${byLang("En desarrollo", "In development", "開發中", "Em desenvolvimento", "開発中")}</span>` : ""}${imgTag(e.icon)}<b>${e.name}</b><small>${O$(e.job)}</small></button>`;
    return `${wikiBanner(byLang("Jobs", "Jobs", "職業", "Classes", "職業"), byLang("Del 1st job al 2nd job en el Castillo de Prontera", "From 1st job to 2nd job at Prontera Castle", "在普隆德拉城從一轉晉升二轉", "Da primeira à segunda classe no Castelo de Prontera", "一次職からプロンテラ城で二次職へ"), byLang("Personaje", "Character", "角色", "Personagem", "キャラクター"), { art: xs("prt_castle") })}
      ${wikiBox(byLang("1st jobs", "1st jobs", "一轉職業", "Primeiras classes", "一次職"), `<div class="wk-jobs">${Gs(BASE_JOBS).map(a).join("")}</div>`)}
      ${wikiBox(`${byLang("2nd jobs", "2nd jobs", "二轉職業", "Segundas classes", "二次職")} ${Gf()}`, wikiTip(byLang("Los 2nd jobs están en desarrollo: sus skills, talentos y valores pueden cambiar antes de publicarse.", "2nd jobs are in development: their skills, talents and values may change before release.", "二轉職業仍在開發中：技能、天賦與數值在正式推出前可能變動。", "As segundas classes estão em desenvolvimento: habilidades, talentos e valores podem mudar antes de serem lançados.", "二次職は開発中です。スキル、タレント、数値はリリース前に変わる可能性があります。"), "warn") + `<div class="wk-jobs">${Gs(SECOND_JOBS).map(a).join("")}</div>` + wikiP(byLang(`Con <b>Job Lv ${XK[1]}</b> se abre la historia del Castillo de Prontera, donde se asciende a 2nd job. Cada 1st job puede elegir entre dos. Bard y Dancer son el mismo job: Bard con personaje chico y Dancer con chica. El 2nd job conserva el árbol y las skills de su 1st job, suma sus propios árboles con ${XK[2]} puntos más, tiene entre ×2 y ×3 la vida y un hueco de skill más, y su ATK/MATK rinde un poco más (×1,1).`, `At <b>Job Lv ${XK[1]}</b> the Prontera Castle story opens, where you advance to a 2nd job. Each 1st job chooses between two. Bard and Dancer are the same job: Bard for male characters and Dancer for female ones. The 2nd job keeps its 1st job’s tree and skills, adds its own trees with ${XK[2]} more points, has ×2 to ×3 the HP and one more skill slot, and its ATK/MATK is worth a little more (×1.1).`, `<b>職業 Lv ${XK[1]}</b> 時會開放普隆德拉城的劇情，在那裡完成二轉。每個一轉職業可以在兩個之間選擇。吟遊詩人與舞孃是同一個職業：男性角色為吟遊詩人，女性角色為舞孃。二轉保留一轉的天賦樹與技能，加入自己的天賦樹並多 ${XK[2]} 點，HP 為 ×2 到 ×3，多一個技能欄位，ATK/MATK 的價值也稍高一些（×1.1）。`, `Com <b>Nv de Classe ${XK[1]}</b> abre-se a história do Castelo de Prontera, onde se sobe para a segunda classe. Cada primeira classe pode escolher entre duas. Bard e Dancer são a mesma classe: Bard com personagem masculino e Dancer com feminino. A segunda classe mantém a árvore e as habilidades da primeira, soma as próprias árvores com mais ${XK[2]} pontos, tem entre ×2 e ×3 o HP e mais um espaço de habilidade, e seu ATQ/ATQM rende um pouco mais (×1,1).`, `<b>ジョブLv ${XK[1]}</b>でプロンテラ城のストーリーが開き、二次職に転職できます。一次職ごとに2つから選びます。バードとダンサーは同じ職業で、男性キャラクターはバード、女性キャラクターはダンサーになります。二次職は一次職のツリーとスキルを引き継ぎ、さらに${XK[2]}ポイント分の専用ツリーが加わります。HPは×2〜×3、スキルスロットが1つ増え、ATK/MATKも少し高くなります（×1.1）。`)))}
      <div id="wk-job-detail"></div>`;
  },
  bind: (el) => {
    const el2 = el.querySelector("#wk-job-detail"),
      t = () => {
        var c;
        const s = s3(I0),
          job = s.job,
          o = [...(job.base ? (XT[job.base] ?? []) : []), ...(XT[job.id] ?? Dp[job.id] ?? [])],
          i = Math.max(...[...BASE_JOBS, ...SECOND_JOBS].filter(I1).map((u) => u.hp)),
          r = (u, h, m, f) =>
            `<div class="wk-bar"><span>${u}</span><i><em style="width:${Math.min(100, (h / m) * 100)}%"></em></i><b>${f}</b></div>`,
          l = D9(job);
        el2.innerHTML = wikiBox(
          `${s.name}${job.rank === 2 ? " " + Gf() : ""}`,
          `<div class="wk-jobd">
          <div class="wk-jobd-face">${imgTag(s.icon)}</div>
          <div class="wk-jobd-info"><p class="wk-p">${s.desc}</p>
            ${r(byLang("Vida", "HP", "HP", "HP", "HP"), job.hp, i, String(job.hp))}
            ${r(byLang("Velocidad", "Speed", "速度", "Velocidade", "速度"), job.speed, 180, String(job.speed))}
            ${r(byLang("Armadura", "Armor", "護甲", "Armadura", "アーマー"), job.armor, 2, String(job.armor))}
            ${Ng([[byLang("Escala con", "Scales with", "成長依據", "Escala com", "依存"), O$(job)], [byLang("Skill inicial", "Starting skill", "初始技能", "Habilidade inicial", "初期スキル"), ((c = SKILLS[job.start]) == null ? undefined : c.name) ?? "—"], ...(job.base ? [[byLang("Viene de", "Comes from", "轉職自", "Vem de", "転職元"), jobInfo(job.base).name]] : []), ...(l.length ? [[byLang("Asciende a", "Advances to", "晉升為", "Promove para", "転職先"), l.join(" / ")]] : []), ...(job.mount ? [[byLang("Montura", "Mount", "坐騎", "Montaria", "騎乗"), "Peco Peco"]] : [])])}
          </div>
        </div>
        <div class="wk-skillicons">${o.map((u) => (SKILLS[u] ? `<span title="${SKILLS[u].name}">${imgTag(lo(SKILLS[u].icon))}<small>${SKILLS[u].name}</small></span>` : "")).join("")}</div>`,
          "wk-job-box",
        );
      };
    el.querySelectorAll("[data-job]").forEach((el3) => {
      el3.onclick = () => {
        I0 = el3.dataset.job;
        el.querySelectorAll("[data-job]").forEach((el4) => el4.classList.toggle("sel", el4 === el3));
        t();
        el2.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
    });
    t();
  },
};
function O$(a) {
  return a.scaling === "melee"
    ? byLang("Cuerpo a cuerpo · STR", "Melee · STR", "近戰 · STR", "Corpo a corpo · FOR", "近接 · STR")
    : a.scaling === "ranged"
      ? byLang("A distancia · DEX", "Ranged · DEX", "遠程 · DEX", "À distância · DES", "遠距離 · DEX")
      : byLang("Mágico · INT", "Magic · INT", "魔法 · INT", "Mágico · INT", "魔法 · INT");
}
const z9 = {
  id: "progress",
  name: () =>
    byLang("Niveles y talentos", "Levels & talents", "等級與天賦", "Níveis e talentos", "レベルとタレント"),
  sub: () =>
    byLang(
      "Base Lv, Job Lv y árboles",
      "Base Lv, Job Lv and trees",
      "基本等級、職業等級與天賦樹",
      "Nv de Base, Nv de Classe e árvores",
      "ベースLv、ジョブLv、ツリー",
    ),
  face: () => or("🌳"),
  render: () => {
    const a = [1, 5, 10, 15, 20, 30, 40, 50, 70, 98].map((t) => [String(t), NQ(t).toLocaleString(qs())]),
      e = STAGES.filter((t) => {
        var s;
        return ((s = STAGE_SCRIPTS[t.id]) == null ? undefined : s.jobCap) && !t.storyOnly;
      }).map((t) => [t.name, `Job Lv ${STAGE_SCRIPTS[t.id].jobCap}`]);
    return `${wikiBanner(byLang("Crecer con el personaje", "Growing your character", "培養你的角色", "Crescer com o personagem", "キャラクターの成長"), byLang("Lo que se queda entre partidas", "What stays between runs", "局與局之間保留的東西", "O que fica entre partidas", "ランをまたいで残るもの"), byLang("Progreso", "Progress", "成長", "Progresso", "成長"), { tone: "wk-tone-green" })}
      ${wikiBox(
        byLang(
          "Dos niveles distintos",
          "Two different levels",
          "兩種不同的等級",
          "Dois níveis diferentes",
          "2種類のレベル",
        ),
        `<div class="wk-trio">
        <div class="wk-trio-c melee"><b>🧍 Base Lv</b><small>${byLang("Hasta 99. Da puntos de estado para STR, AGI, VIT, INT, DEX y LUK. Su EXP crece de forma exponencial, como en RO.", "Up to 99. Grants status points for STR, AGI, VIT, INT, DEX and LUK. Its EXP grows exponentially, like RO.", "最高 99。提供 STR、AGI、VIT、INT、DEX 與 LUK 的素質點數。所需經驗呈指數成長，與 RO 相同。", "Até 99. Dá pontos de atributo para FOR, AGI, VIT, INT, DES e SOR. A EXP cresce de forma exponencial, como no RO.", "最大99。STR、AGI、VIT、INT、DEX、LUKのステータスポイントを得ます。必要EXPはROと同じく指数的に増えます。")}</small></div>
        <div class="wk-trio-c ranged"><b>🎓 Job Lv</b><small>${byLang(`Hasta ${XK[1]}. Cada nivel da un punto de talento. Sube a más del doble de ritmo que la base.`, `Up to ${XK[1]}. Each level grants one talent point. It rises more than twice as fast as Base Lv.`, `最高 ${XK[1]}。每一級給一點天賦點數。升級速度是基本 Lv 的兩倍以上。`, `Até ${XK[1]}. Cada nível dá um ponto de talento. Sobe mais que o dobro do ritmo da base.`, `最大${XK[1]}。レベルごとにタレントポイントを1得ます。ベースLvの2倍以上の速さで上がります。`)}</small></div>
        <div class="wk-trio-c magic"><b>⚡ ${byLang("Nivel de partida", "Run level", "本局等級", "Nível de partida", "ランレベル")}</b><small>${byLang("Empieza en 1 cada partida y se pierde al acabar. Da las cartas de skills y mejoras.", "Starts at 1 every run and is lost at the end. Grants skill and upgrade cards.", "每局從 1 開始，結束時歸零。提供技能與強化卡片。", "Começa em 1 em cada partida e se perde ao acabar. Dá as cartas de habilidades e melhorias.", "毎回1から始まり、ラン終了で失われます。スキルと強化のカードを得ます。")}</small></div>
      </div>`,
      )}
      ${wikiBox(byLang("EXP de Base Lv", "Base Lv EXP", "基本等級經驗", "EXP do Nv de Base", "ベースLvのEXP"), `<div class="wk-two">${qr({ series: [{ fn: (t) => Math.log10(NQ(Math.min(98, Math.max(1, Math.round(t))))), color: Ls.blue, label: byLang("EXP para el siguiente nivel (escala log)", "EXP to next level (log scale)", "升到下一級所需經驗（對數刻度）", "EXP para o próximo nível (escala log)", "次のレベルまでのEXP（対数目盛）") }], xMax: 100, yMax: 9, yTicks: 3, yFmt: (t) => (t >= 6 ? formatNumber(10 ** t / 1e6, 0) + "M" : t >= 3 ? formatNumber(10 ** t / 1e3, 0) + "k" : formatNumber(10 ** t, 0)), xLabel: "Base Lv" })}${Wa(["Lv", "EXP"], a, "wk-compact")}</div>` + wikiTip(byLang("Los monstruos que estén por debajo de tu Base Lv dan cada vez menos EXP (la mitad por cada nivel de diferencia): para subir hay que ir a stages más altos.", "Monsters below your Base Lv give less and less EXP (half per level of difference): to keep leveling you have to move to higher stages.", "等級低於你基本等級的怪物給的經驗越來越少（每差一級減半）：想繼續升級就得前往更高的關卡。", "Os monstros abaixo do seu Nv de Base dão cada vez menos EXP (metade a cada nível de diferença): para subir é preciso ir a fases mais altas.", "ベースLvより低いモンスターほどEXPが減ります（レベル差1ごとに半分）。レベルを上げ続けるには上のステージへ進みましょう。")))}
      ${wikiBox(byLang("Hasta dónde sube el Job Lv en cada stage", "How far Job Lv rises in each stage", "各關卡能把職業等級練到多高", "Até onde sobe o Nv de Classe em cada fase", "各ステージでジョブLvが上がる目安"), Wa(["Stage", byLang("Sube bien hasta", "Rises well until", "順利成長至", "Sobe bem até", "よく上がる上限")], e, "wk-compact") + wikiP(byLang("Pasado ese Job Lv, el stage apenas da EXP de job: hay que pasar al siguiente. El último tramo hasta 50 pide repetir la Cueva de Payon.", "Past that Job Lv, the stage barely gives job EXP: move on to the next one. The last stretch to 50 means repeating Payon Cave.", "超過該職業等級後，關卡幾乎不再給職業經驗：請前往下一個關卡。最後衝到 50 需要反覆刷斐揚洞穴。", "Passado esse Nv de Classe, a fase quase não dá EXP de classe: é preciso passar para a seguinte. O último trecho até 50 pede repetir a Caverna de Payon.", "そのジョブLvを超えると、そのステージではジョブEXPがほとんど入りません。次のステージへ進みましょう。50までの最後はフェイヨン洞窟の周回になります。")))}
      ${wikiBox(byLang("Árboles de talentos", "Talent trees", "天賦樹", "Árvores de talentos", "タレントツリー"), wikiP(byLang(`Cada job tiene tres árboles de talentos permanentes. Cada fila pide <b>${JT} puntos</b> gastados en ese árbol por cada fila anterior, y algunos talentos piden otro al máximo (la flecha del árbol). Los talentos mejoran skills concretas (más daño, más objetivos, conos, efectos nuevos) o tus estadísticas, y los de las últimas filas transforman cómo juega una skill.`, `Each job has three permanent talent trees. Each row needs <b>${JT} points</b> spent in that tree per previous row, and some talents need another one maxed first (the tree’s arrow). Talents improve specific skills (more damage, more targets, cones, new effects) or your stats, and the ones in the last rows transform how a skill plays.`, `每個職業有三棵永久的天賦樹。每一列需要在該樹中每前一列投入 <b>${JT} 點</b>，有些天賦需要先把另一個點滿（樹上的箭頭）。天賦會強化特定技能（更多傷害、更多目標、錐形、新效果）或你的數值，最後幾列的天賦會改變技能的玩法。`, `Cada classe tem três árvores de talentos permanentes. Cada fileira pede <b>${JT} pontos</b> gastos nessa árvore por fileira anterior, e alguns talentos pedem outro no máximo (a seta da árvore). Os talentos melhoram habilidades específicas (mais dano, mais alvos, cones, efeitos novos) ou seus atributos, e os das últimas fileiras transformam como uma habilidade joga.`, `各職業には永続のタレントツリーが3つあります。各行を開くには、前の行ごとにそのツリーで<b>${JT}ポイント</b>使う必要があり、別のタレントを最大にしないと取れないものもあります（ツリーの矢印）。タレントは特定のスキル（ダメージ、ターゲット数、扇状範囲、新しい効果）やステータスを強化し、最後の行のタレントはスキルの使い方そのものを変えます。`)) + wikiP(byLang("En 2nd job, de sus tres ramas solo se ponen puntos en una: tu especialización. Los puntos del 1st job se quedan con lo que gastaste al ascender. Se elige con el botón «Especializarse en…» de su rama y se puede reiniciar en el mismo panel por 200 Puntos Kafra.", "As a 2nd job, only one of its three branches can receive points: your specialization. Your 1st job points stay as you spent them when you advanced. You choose it with the «Specialize in…» button on its branch and can reset it in the same panel for 200 Kafra Points.", "二轉時，三個分支中只有一個能投入點數：你的專精。一轉的點數維持轉職時的分配。用分支上的「專精…」按鈕選擇，並可在同一面板花 200 卡普拉點數重置。", "Na segunda classe, dos três ramos só se põem pontos em um: a sua especialização. Os pontos da primeira classe ficam como você gastou ao promover. Ela é escolhida com o botão «Especializar em…» do ramo e pode ser redefinida no mesmo painel por 200 Pontos Kafra.", "二次職では、3つのツリーのうち1つにしかポイントを振れません。それが専門です。一次職のポイントは転職時のまま残ります。ツリーの「…に専門化」ボタンで選び、同じパネルで200カプラポイントでリセットできます。")) + `<a class="ro-btn wk-link" href="talents.html" target="_blank" rel="noopener">🌳 ${byLang("Ver todos los árboles de talentos", "Browse every talent tree", "瀏覽所有天賦樹", "Ver todas as árvores de talentos", "すべてのタレントツリーを見る")}</a>` + wikiTip(byLang("Puedes reiniciar los talentos desde el panel del personaje.", "You can reset talents from the character panel.", "你可以在角色面板重置天賦。", "Você pode redefinir os talentos pelo painel do personagem.", "タレントはキャラクターパネルからリセットできます。")))}`;
  },
};
const H9 = {
  id: "gear",
  name: () => byLang("Equipo y refine", "Gear & refine", "裝備與精煉", "Equipamento e refino", "装備と精錬"),
  sub: () =>
    byLang(
      "Tiers, affixes, cartas, herrero",
      "Tiers, affixes, cards, smith",
      "階級、詞綴、卡片、鐵匠",
      "Categorias, afixos, cartas, ferreiro",
      "Tier、付与効果、カード、鍛冶屋",
    ),
  face: () => imgTag(itemIconUrl(1201)),
  render: () => {
    const a = [
        [
          "🪖",
          byLang(
            "Cabeza (arriba, medio, abajo)",
            "Head (upper, middle, lower)",
            "頭部（上、中、下）",
            "Cabeça (topo, meio, baixo)",
            "頭（上段・中段・下段）",
          ),
        ],
        ["👕", byLang("Armadura", "Armor", "護甲", "Armadura", "鎧")],
        ["🗡️", byLang("Arma", "Weapon", "武器", "Arma", "武器")],
        ["🛡️", byLang("Escudo", "Shield", "盾牌", "Escudo", "盾")],
        ["🧣", byLang("Capa", "Garment", "披肩", "Capa", "肩")],
        ["👢", byLang("Calzado", "Shoes", "鞋子", "Calçado", "靴")],
        ["💍", byLang("Accesorios", "Accessories", "飾品", "Acessórios", "アクセサリー")],
      ],
      e = (r) =>
        r <= 4
          ? "Phracon"
          : r <= 7
            ? "Emveretarcon"
            : byLang(
                "Oridecon (armas) · Elunium (resto)",
                "Oridecon (weapons) · Elunium (others)",
                "神之金屬（武器）· 鋁（其他）",
                "Oridecon (armas) · Elunium (resto)",
                "オリデオコン（武器）· エルニウム（その他）",
              ),
      t = [0.04, 0.04, 0.04, 0.04, 0.06, 0.06, 0.06, 0.12, 0.12, 0.12];
    let s = 1;
    const n = Array.from({ length: MAX_REFINE }, (r, l) => {
        s += t[l];
        const c = ic(l + 1);
        return [
          `+${l + 1}`,
          e(l + 1),
          `<span class="wk-chance"><i style="width:${c}%;background:${c >= 100 ? Ls.green : c >= 60 ? Ls.orange : Ls.red}"></i><b>${c}%</b></span>`,
          `×${formatNumber(s, 2)}`,
        ];
      }),
      o = byLang(
        "Durante la partida, lo que suelta un monstruo cae al suelo: la pieza, con el haz de su calidad, o la carta. Se recoge sola al acercarte, desde bastante lejos y sin que la partida se pare, y te dice qué es. Aunque no la recojas, ya es tuya. Si la partida no se puede cobrar al terminar (se cierra el juego o se corta la conexión), lo suyo entra en tu cuenta cuando vuelves a entrar. En grupo, cada uno ve y recoge la suya, y al final se reparte todo.",
        "During the run, what a monster drops falls on the ground: the piece, with the beam of its quality, or the card. It comes to you when you get close, from quite far away and without pausing the run, and tells you what it is. Even if you do not pick it up, it is already yours. If the run cannot be claimed when it ends (the game closes or the connection drops), its loot goes into your account when you come back in. In a group, everyone sees and picks up their own, and everything is shared out at the end.",
        "關卡中，怪物掉落的東西會落在地上：裝備（帶有其品質的光柱）或卡片。靠近時會自己飛過來，距離很遠也行，關卡不會暫停，並告訴你那是什麼。即使沒有撿，也已經是你的了。如果結束時無法領取（遊戲關閉或連線中斷），戰利品會在你重新進入時放進你的帳號。組隊時，每個人都能看到並撿起自己的那一份，結束時再全部分配。",
        "Durante a partida, o que um monstro solta cai no chão: a peça, com o feixe da sua qualidade, ou a carta. Ela vem até você quando você se aproxima, de bem longe e sem pausar a partida, e diz o que é. Mesmo que você não a pegue, ela já é sua. Se a partida não puder ser recebida ao terminar (o jogo fecha ou a conexão cai), o saque dela entra na sua conta quando você entrar de novo. Em grupo, cada um vê e pega a sua, e no final tudo é dividido.",
        "ラン中にモンスターがドロップしたものは地面に落ちます。装備なら品質の光の柱つき、またはカードです。近づくとかなり遠くからでも、ランを止めずに引き寄せられ、何かを教えてくれます。拾わなくてもすでにあなたのものです。ラン終了時に受け取れなかった場合（ゲームが閉じた、接続が切れたなど）、戦利品は次に入った時にアカウントへ入ります。パーティでは各自が自分の分を見て拾い、最後にすべて分配されます。",
      ),
      i = [
        [
          `<span class="wk-q r0">${QUALITIES[0].name}</span>`,
          byLang("Nada", "Nothing", "無", "Nada", "なし"),
        ],
        [
          `<span class="wk-q r1">${QUALITIES[1].name}</span>`,
          byLang(
            "Una stat principal",
            "One primary stat",
            "一項主要素質",
            "Um atributo principal",
            "基本ステータス1つ",
          ),
        ],
        [
          `<span class="wk-q r2">${QUALITIES[2].name}</span>`,
          byLang(
            "Una stat principal + crítico, Celeridad o área (o perforación en armaduras y armas a distancia)",
            "One primary stat + crit, Haste or area (or pierce on armor and ranged weapons)",
            "一項主要素質 + 爆擊、冷卻縮減或範圍（防具與遠程武器則可能是貫穿）",
            "Um atributo principal + crítico, Aceleração ou área (ou perfuração em armaduras e armas à distância)",
            "基本ステータス1つ + クリティカル、ヘイスト、範囲のいずれか（鎧と遠距離武器は貫通も）",
          ),
        ],
        [
          `<span class="wk-q r3">${QUALITIES[3].name}</span>`,
          byLang(
            "Dos stats principales + crítico/Celeridad/área + vida/armadura/velocidad/Flee",
            "Two primary stats + crit/Haste/area + HP/armor/speed/Flee",
            "兩項主要素質 + 爆擊／冷卻縮減／範圍 + HP／護甲／速度／迴避",
            "Dois atributos principais + crítico/Aceleração/área + HP/armadura/velocidade/Esquiva",
            "基本ステータス2つ + クリティカル/ヘイスト/範囲 + HP/アーマー/速度/Flee",
          ),
        ],
        [
          `<span class="wk-q r4">${QUALITIES[4].name}</span>`,
          byLang(
            "Todo lo de la épica y +10–20% de daño a una skill: hasta el tier 3, de un 1st job que puede usar la pieza; desde el tier 4, de un 2nd job que puede usarla. En su lugar puede traer +5% de daño de los ataques básicos por tier (+5% en el tier 1, +10% en el 2...): el básico cuenta como una skill más entre las que puede traer la pieza, todas igual de probables.",
            "Everything from epic and +10–20% damage to a skill: up to tier 3, a skill of a 1st job that can use the item; from tier 4, a skill of a 2nd job that can use it. Instead it can bring +5% basic attack damage per tier (+5% at tier 1, +10% at tier 2...): basic attacks count as one more skill among those the item can roll, all equally likely.",
            "史詩的全部效果，再加上對某一技能 +10–20% 傷害：第 3 階級以前為能使用這件裝備的一轉職業技能；第 4 階級起為能使用它的二轉職業技能。也可能改為每階級 +5% 普通攻擊傷害（第 1 階級 +5%，第 2 階級 +10%……）：普通攻擊算作這件裝備可抽到的技能之一，機率都一樣。",
            "Tudo da qualidade épica e +10–20% de dano para uma habilidade: até a categoria 3, de uma primeira classe que pode usar a peça; a partir da categoria 4, de uma segunda classe que pode usá-la. No lugar, pode trazer +5% de dano dos ataques básicos por categoria (+5% na categoria 1, +10% na 2...): o ataque básico conta como mais uma habilidade entre as que a peça pode trazer, todas igualmente prováveis.",
            "エピックのすべて + スキル1つのダメージ+10〜20%：Tier 3まではそのアイテムを使える一次職のスキル、Tier 4からはそのアイテムを使える二次職のスキル。代わりにTierごとに通常攻撃のダメージ+5%（Tier 1で+5%、Tier 2で+10%…）が付くこともあります。通常攻撃はそのアイテムに付きうるスキルの1つとして数え、どれも同じ確率です。",
          ),
        ],
        [
          `<span class="wk-q r5">${QUALITIES[5].name}</span>`,
          byLang(
            "Todo lo de la legendaria, pero la mejora es de una de las skills activas que llevabas en la partida o de los ataques básicos, todas igual de probables (solo las skills que una legendaria podría traer en esa pieza).",
            "Everything from legendary, but the bonus goes to one of the active skills you had in that run or to basic attacks, all equally likely (only skills a legendary could roll on that item).",
            "傳說的全部效果，但加成會落在你那一局帶著的其中一個主動技能或普通攻擊上，機率都一樣（只限傳說在這件裝備上可能出現的技能）。",
            "Tudo da lendária, mas o bônus vai para uma das habilidades ativas que você tinha na partida ou para os ataques básicos, todas com a mesma chance (só as habilidades que uma lendária poderia trazer nessa peça).",
            "レジェンダリーのすべて。ただしボーナスはそのランで持っていたアクティブスキルのどれか、または通常攻撃に付き、どれも同じ確率です（そのアイテムでレジェンダリーに付きうるスキルのみ）。",
          ),
        ],
      ];
    return `${wikiBanner(byLang("Equipo", "Gear", "裝備", "Equipamento", "装備"), byLang("Lo que sueltan los jefes y lo que hace el herrero", "What bosses drop and what the smith does", "頭目會掉落什麼，以及鐵匠能做什麼", "O que os chefes soltam e o que o ferreiro faz", "ボスのドロップと鍛冶屋の仕事"), byLang("Botín", "Loot", "戰利品", "Saque", "戦利品"), { art: xs("sewer"), face: imgTag(monsterIconUrl("npc_smith", 2)) })}
      ${wikiBox(byLang("Huecos de equipo", "Equipment slots", "裝備欄位", "Espaços de equipamento", "装備スロット"), `<div class="wk-grid4">${a.map(([r, l]) => `<div class="wk-mini small"><span>${r}</span><b>${l}</b></div>`).join("")}</div>` + wikiP(byLang(`El equipo cae de los monstruos (los drops de RO de cada uno) y es de la cuenta: lo comparten todos tus personajes. Al morir no se pierde nada de lo que ya llevabas. ${o} Los monstruos normales y las élites sueltan como mucho ${ZO} piezas por partida con la dificultad más baja y hasta ${XX(2)} con todo al máximo; cada jefe, una como mucho, aparte.`, `Gear drops from monsters (each one’s RO drops) and belongs to the account: all your characters share it. Dying never costs you what you already had. ${o} Regular monsters and elites drop at most ${ZO} pieces per run at the lowest difficulty and up to ${XX(2)} with everything maxed; each boss drops at most one, on top of that.`, `裝備由怪物掉落（各自在 RO 中的掉落物），屬於帳號：你所有的角色共用。死亡永遠不會讓你失去已經擁有的東西。${o}一般怪物與菁英在最低難度時每局最多掉落 ${ZO} 件，全部拉滿時最多 ${XX(2)} 件；每隻首領另外最多掉落一件。`, `O equipamento cai dos monstros (os drops de RO de cada um) e é da conta: todos os seus personagens o compartilham. Ao morrer você não perde nada do que já tinha. ${o} Os monstros normais e as elites soltam no máximo ${ZO} peças por partida na dificuldade mais baixa e até ${XX(2)} com tudo no máximo; cada chefe, no máximo uma, à parte.`, `装備はモンスター（それぞれのROのドロップ）から手に入り、アカウントのものです。全キャラクターで共有します。倒れても手持ちのものは失いません。${o} 通常モンスターとエリートがドロップする装備は、1回のランで最低難易度なら最大${ZO}個、すべて最大なら最大${XX(2)}個。ボスはそれとは別に各1個までです。`)))}
      ${wikiBox(byLang("Tiers y poder base", "Tiers and base power", "階級與基礎強度", "Categorias e poder base", "Tierと基本性能"), wikiP(byLang(`El poder de una pieza no depende de su nombre de RO, sino del <b>tier</b> del stage donde cayó. Un arma de tier 1 tiene entre ${CX[0]} y ${CX[1]} de ATK (o MATK, si es vara o libro), y cada tier sube un 10%. Dentro de eso, el tipo de arma la coloca como en RO: dagas, nudillos y látigos abajo; espadas y mazas en medio; hachas y lanzas algo más; las de dos manos arriba. La DEF de las armaduras y el valor de los affixes se multiplican por el tier (tier 2 = ×2).`, `A piece’s power doesn’t depend on its RO name but on the <b>tier</b> of the stage where it dropped. A tier 1 weapon has ${CX[0]}–${CX[1]} ATK (or MATK for rods and books), and each tier adds 10%. Within that, the weapon type places it like RO: daggers, knuckles and whips at the bottom; swords and maces in the middle; axes and spears a bit higher; two-handers at the top. Armor DEF and affix values are multiplied by the tier (tier 2 = ×2).`, `一件裝備的威力不取決於它在 RO 中的名稱，而是取決於掉落關卡的<b>階級</b>。第 1 階級的武器有 ${CX[0]}–${CX[1]} ATK（法杖與書為 MATK），每一階級多 10%。在這個範圍內，武器類型的定位和 RO 一樣：短劍、拳套與鞭子在最下面；劍與鈍器在中間；斧與矛稍高；雙手武器在最上面。防具 DEF 與詞綴數值會乘以階級（第 2 階級 = ×2）。`, `O poder de uma peça não depende do nome dela no RO, mas da <b>categoria</b> da fase onde caiu. Uma arma de categoria 1 tem entre ${CX[0]} e ${CX[1]} de ATQ (ou ATQM, se for cajado ou livro), e cada categoria soma 10%. Dentro disso, o tipo de arma a coloca como no RO: adagas, soqueiras e chicotes embaixo; espadas e maças no meio; machados e lanças um pouco acima; as de duas mãos no topo. A DEF das armaduras e o valor dos afixos são multiplicados pela categoria (categoria 2 = ×2).`, `装備の強さはROの名前ではなく、ドロップしたステージの<b>Tier</b>で決まります。Tier 1の武器はATK ${CX[0]}〜${CX[1]}（ロッドと本はMATK）で、Tierごとに10%上がります。その中で武器の種類によってROと同じように位置が決まります。短剣、ナックル、鞭が下、剣と鈍器が中間、斧と槍がやや上、両手武器が最上位です。鎧のDEFと付与効果の値はTier倍になります（Tier 2 = ×2）。`)))}
      ${wikiBox(byLang("Affixes según la calidad", "Affixes by quality", "依品質的詞綴", "Afixos conforme a qualidade", "品質ごとの付与効果"), Wa([byLang("Calidad", "Quality", "品質", "Qualidade", "品質"), byLang("Affixes", "Affixes", "詞綴", "Afixos", "付与効果")], i) + wikiP(byLang("La pieza toma el nombre de su stat principal más alta: «Knife of Strength».", "The piece is named after its highest primary stat: “Knife of Strength”.", "裝備以其最高的主要素質命名：「力量之短劍」。", "A peça leva o nome do atributo principal mais alto dela: «Faca da Força».", "装備名は一番高い基本ステータスから付きます：「力のナイフ」。")) + wikiP(byLang("Las piezas que caen en una partida salen <b>sin identificar</b>: ves su calidad, pero sus affixes se revelan al terminar, cuando el servidor cobra la partida.", "Gear that drops during a run is <b>unidentified</b>: you see its quality, but its affixes are revealed when the run ends and the server claims it.", "關卡中掉落的裝備是<b>未鑑定</b>的：可以看到品質，但詞綴要等關卡結束、伺服器結算後才會揭曉。", "As peças que caem numa fase vêm <b>não identificadas</b>: você vê a qualidade, mas os afixos só aparecem ao fim, quando o servidor conclui a fase.", "ラン中にドロップした装備は<b>未鑑定</b>です。品質はわかりますが、付与効果はラン終了時にサーバーが受け取った時点で判明します。")))}
      ${wikiBox(byLang("Refine (Herrero Hollgrehenn)", "Refine (Hollgrehenn the Blacksmith)", "精煉（鐵匠忽克連）", "Refino (Ferreiro Hollgrehenn)", "精錬（鍛冶屋ホルグレン）"), Wa([byLang("Nivel", "Level", "等級", "Nível", "レベル"), byLang("Mineral", "Ore", "礦石", "Minério", "鉱石"), byLang("Éxito", "Success", "成功率", "Sucesso", "成功率"), byLang("Poder total", "Total power", "總強度", "Poder total", "合計性能")], n) + wikiTip(byLang("Si un refine falla, la pieza se rompe y se pierde con sus cartas. Hasta +4 es seguro. Los minerales se compran al Vendedor de minerales con Puntos Kafra. Accesorios, cabeza media o baja y el equipo inicial no se refinan. Al venderla, cada nivel de refine suma la mitad de lo que costó su mineral.", "If a refine fails, the piece breaks and is lost with its cards. Up to +4 is safe. Ores are bought from the Ore Merchant with Kafra Points. Accessories, middle/lower headgear and starter gear can’t be refined. When you sell it, each refine level adds half of what its ore cost.", "精煉失敗時，裝備會連同卡片一起損毀消失。+4 以內安全。礦石可用卡普拉點數向礦石商人購買。飾品、中／下頭飾與初始裝備無法精煉。賣出時，每個精煉等級會加上該等級礦石價格的一半。", "Se um refino falhar, a peça quebra e se perde com as cartas. Até +4 é seguro. Os minérios são comprados com o Mercador de Minérios usando Pontos Kafra. Acessórios, cabeça do meio ou de baixo e o equipamento inicial não são refinados. Ao vender, cada nível de refino soma metade do que custou o seu minério.", "精錬に失敗すると装備は壊れ、刺さっていたカードごと失われます。+4までは安全です。鉱石は鉱石商人からカプラポイントで買えます。アクセサリー、中段・下段の頭装備、初期装備は精錬できません。売却時は精錬レベルごとに鉱石の値段の半分が加算されます。"), "warn"))}
      ${wikiBox(byLang("Cartas", "Cards", "卡片", "Cartas", "カード"), wikiP(byLang("Cada monstruo puede soltar su carta de RO (muy rara; más probable en los jefes). Se encajan en los huecos de las piezas desde el panel del personaje y dan sus bonus mientras lleves la pieza puesta.", "Every monster can drop its RO card (very rare; more likely from bosses). Socket them into gear slots from the character panel; they grant their bonuses while you wear the piece.", "每種怪物都可能掉落其 RO 卡片（非常稀有；頭目機率較高）。在角色面板將卡片插入裝備的插槽；穿著該裝備時即可獲得卡片加成。", "Cada monstro pode deixar sua carta de RO (muito raro; mais provável nos chefes). Insira as cartas nos espaços dos equipamentos pelo painel do personagem; elas concedem seus bônus enquanto você usa a peça.", "すべてのモンスターがROのカードをドロップすることがあります（ごくまれ。ボスは出やすい）。キャラクターパネルから装備のスロットに挿すと、その装備を着けている間ボーナスを得ます。")))}
      ${wikiBox("Gearscore", wikiP(byLang("Un número para comparar de un vistazo lo que vale una pieza o una carta <b>para tu job</b>: +STR vale mucho para un Swordsman y poco para un Mage. Cada pieza suma además por su tier y su calidad. Un arma a dos manos cuenta ×1,6 (con sus cartas), porque no deja llevar escudo. Los stages piden un gearscore mínimo con lo que llevas puesto (tu pet también cuenta).", "A number to compare at a glance what a piece or card is worth <b>for your job</b>: +STR is great for a Swordsman and poor for a Mage. Each piece also adds by tier and quality. A two-handed weapon counts ×1.6 (with its cards), since it leaves no room for a shield. Stages require a minimum gearscore from what you wear (your pet counts too).", "一個數字，讓你一眼比較裝備或卡片<b>對你的職業</b>的價值：+STR 對劍士很棒，對魔法師則很差。每件裝備也會依階級與品質加分。雙手武器（連同卡片）算 ×1.6，因為無法裝備盾牌。關卡要求你身上裝備的最低裝備分數（寵物也算）。", "Um número para comparar de relance o que uma peça ou carta vale <b>para a sua classe</b>: +FOR vale muito para um Swordsman e pouco para um Mage. Cada peça também soma pela categoria e pela qualidade. Uma arma de duas mãos conta ×1,6 (com suas cartas), porque não deixa usar escudo. As fases pedem um gearscore mínimo com o que você está usando (seu mascote também conta).", "装備やカードが<b>自分の職業にとって</b>どれだけ価値があるかをひと目で比べる数値です。STR+はソードマンには有用ですがマジシャンにはあまり役立ちません。装備ごとにTierと品質の分も加算されます。両手武器は盾を装備できないため、カード込みで×1.6として数えます。ステージには、装備中のもの（ペットも含む）による最低ギアスコアが必要です。")))}
      ${wikiBox(byLang("Puntos Kafra", "Kafra Points", "卡普拉點數", "Pontos Kafra", "カプラポイント"), wikiP(byLang("La moneda de la cuenta. Se consiguen vendiendo equipo y cartas al Vendedor de minerales y sirven para comprar minerales, accesorios de pet y más. Los que ganas desde que llegó el comercio equitativo son comerciables: se pueden dar en un comercio, también los que recibes. Los de antes no, y se gastan primero.", "The account currency. Earn them by selling gear and cards to the Ore Merchant and spend them on ores, pet accessories and more. The ones you have earned since fair trading arrived are tradable: they can be given in a trade, including those you receive. Older ones cannot, and they are spent first.", "帳號共用的貨幣。把裝備與卡片賣給礦石商人即可賺取，可用來購買礦石、寵物配件等。公平交易上線後賺到的點數可以交易，也能在交易中給出（包括收到的點數）。之前的點數不行，而且會先被花掉。", "A moeda da conta. São obtidos vendendo equipamento e cartas ao Mercador de Minérios e servem para comprar minérios, acessórios de mascote e mais. Os que você ganha desde a chegada da troca equilibrada são negociáveis: podem ser dados numa troca, inclusive os que você recebe. Os antigos não, e são gastos primeiro.", "アカウントの通貨です。鉱石商人に装備やカードを売って稼ぎ、鉱石やペットのアクセサリーなどに使います。等価取引の導入以降に得たポイントは取引可能で、受け取ったものも含めて取引で渡せます。それ以前のポイントは渡せず、先に使われます。")))}`;
  },
};
const G9 = {
  id: "stages",
  name: () => byLang("Stages", "Stages", "關卡", "Fases", "ステージ"),
  sub: () =>
    byLang(
      "Los mapas, sus jefes y requisitos",
      "Maps, bosses and requirements",
      "地圖、頭目與條件",
      "Os mapas, seus chefes e requisitos",
      "マップ、ボス、条件",
    ),
  face: () => imgTag(monsterIconUrl("mastering", 0.6)),
  render: () => {
    const a = STAGES.filter((e) => !e.season)
      .map((e, t) => {
        const s = STAGE_SCRIPTS[e.id],
          n = !!e.map,
          o = MONSTERS[e.mvp.id],
          i = [];
        if (t > 0 && !e.season) {
          i.push(
            byLang(
              `MVP de ${STAGES[t - 1].name}`,
              `${STAGES[t - 1].name} MVP`,
              `${STAGES[t - 1].name}的 MVP`,
              `MVP de ${STAGES[t - 1].name}`,
              `${STAGES[t - 1].name}のMVP`,
            ),
          );
        }
        if (e.gsMin) {
          i.push(`GS ${e.gsMin}`);
        }
        if (e.jobLvMin) {
          i.push(`Job Lv ${e.jobLvMin}`);
        }
        const r = e.minis
          .map((l) =>
            MONSTERS[l.id]
              ? `<span class="wk-boss" title="${translate(MONSTERS[l.id].name)}">${imgTag(monsterIconUrl(l.id, 1))}</span>`
              : "",
          )
          .join("");
        return `<div class="wk-stage${n ? "" : " soon"}" style="--art:url('${xs(e.id)}')">
        <div class="wk-stage-top"><span class="stg-banner-lv">Nv ${e.levels}</span><span class="wk-stage-tier">Tier ${e.tier}</span>${e.story || e.storyOnly ? `<span class="wk-stage-story">📜 ${byLang("Historia", "Story", "劇情", "História", "ストーリー")}</span>` : ""}${n ? "" : `<span class="wk-stage-story soon">${byLang("Próximamente", "Coming soon", "即將推出", "Em breve", "近日公開")}</span>`}</div>
        <div class="wk-stage-mvp">${imgTag(monsterIconUrl(e.mvp.id, 1.4))}</div>
        <div class="wk-stage-body"><b>${e.name}</b><small>${e.place}${s && n && !e.storyOnly ? ` · ${formatNumber(s.runLength / 60, 0)} min` : ""}</small>
          <div class="wk-stage-row"><span class="wk-mvp-name">👑 ${o ? translate(o.name) : e.mvp.id}</span>${r}</div>
          <div class="wk-stage-row">${i.map((l) => `<span class="stg-req">${l}</span>`).join("") || `<span class="stg-req ok">${byLang("Abierto desde el principio", "Open from the start", "一開始就開放", "Aberta desde o início", "最初から開放")}</span>`}</div>
        </div>
      </div>`;
      })
      .join("");
    return `${wikiBanner(byLang("Stages", "Stages", "關卡", "Fases", "ステージ"), byLang("Cada uno se abre al vencer al MVP del anterior", "Each one opens by beating the previous MVP", "擊敗前一個 MVP 即可開啟", "Cada uma abre ao vencer o MVP da anterior", "前のMVPを倒すと開放"), byLang("Mundo", "World", "世界", "Mundo", "ワールド"), { art: xs("payon_cave") })}
      ${wikiBox(byLang("Requisitos", "Requirements", "條件", "Requisitos", "条件"), wikiP(byLang("Para entrar en un stage hace falta haber vencido al MVP del anterior <b>con ese personaje</b> y llegar a su gearscore mínimo con lo que llevas puesto. El Castillo de Prontera pide además Job Lv 50: es la historia del ascenso a 2nd job y se juega una sola vez.", "To enter a stage you need to have beaten the previous MVP <b>with that character</b> and meet its minimum gearscore with what you wear. Prontera Castle also needs Job Lv 50: it’s the 2nd job advancement story and is played only once.", "要進入關卡，你必須<b>用該角色</b>擊敗前一個 MVP，且身上裝備達到最低裝備分數。普隆德拉城還需要職業等級 50：這是二轉的劇情，只能玩一次。", "Para entrar numa fase é preciso ter vencido o MVP da anterior <b>com esse personagem</b> e chegar ao gearscore mínimo dela com o que você está usando. O Castelo de Prontera pede também Nv de Classe 50: é a história da promoção para a segunda classe e é jogada uma só vez.", "ステージに入るには、<b>そのキャラクターで</b>前のMVPを倒し、装備中のもので最低ギアスコアを満たす必要があります。プロンテラ城はさらにジョブLv 50が必要です。二次職転職のストーリーで、プレイできるのは1回だけです。")) + wikiTip(byLang("Las partidas empiezan siempre a nivel 1 de partida, así que en los stages altos los monstruos salen rebajados al principio y alcanzan su fuerza completa en los primeros minutos. Los jefes salen siempre con toda su fuerza.", "Runs always start at run level 1, so in higher stages monsters start weakened and reach full strength over the first minutes. Bosses always come at full strength.", "每局都從本局等級 1 開始，因此在高等關卡中，怪物一開始較弱，前幾分鐘內才達到完整強度。頭目永遠以完整強度登場。", "As partidas sempre começam no nível de partida 1, então nas fases altas os monstros aparecem enfraquecidos no começo e chegam à força total nos primeiros minutos. Os chefes sempre aparecem com toda a força.", "ランは常にランレベル1から始まるため、上のステージではモンスターが弱った状態で始まり、最初の数分で本来の強さになります。ボスは常に本来の強さで出ます。")) + wikiTip(byLang("En los stages normales salen todos sus monstruos desde el primer minuto, mezclados, con la vida, el daño y la EXP que tocan a esa altura de la partida: no hace falta esperar al final para cazar a los últimos (ni sus cartas). Las historias y la Endless Tower van por oleadas.", "In normal stages all of their monsters show up from the first minute, mixed together, with the HP, damage and EXP that fit that point of the run: there’s no need to wait until the end to hunt the last ones (or their cards). Stories and the Endless Tower go by waves.", "一般關卡從第一分鐘起就會混合出現所有怪物，血量、傷害與經驗值依本局進行到的時間而定：不必等到最後才能獵殺最後登場的怪物（或取得牠們的卡片）。劇情與無盡之塔仍按波次出現。", "Nas fases normais todos os monstros aparecem desde o primeiro minuto, misturados, com o HP, o dano e a EXP que cabem naquele momento da partida: não é preciso esperar o final para caçar os últimos (nem as cartas deles). As histórias e a Endless Tower seguem por ondas.", "通常のステージでは、最初の1分からすべてのモンスターが混ざって出現し、HP・ダメージ・EXPはランのその時点に合わせたものになります。最後のモンスター（とそのカード）を狙うのに終盤まで待つ必要はありません。ストーリーとエンドレスタワーはウェーブ順です。")))}
      <div class="wk-stages">${a}</div>`;
  },
};
const U9 = {
  id: "plaza",
  name: () =>
    byLang("La plaza de Prontera", "Prontera plaza", "普隆德拉廣場", "A praça de Prontera", "プロンテラ広場"),
  sub: () => byLang("Quién es quién", "Who is who", "誰是誰", "Quem é quem", "人物紹介"),
  face: () => imgTag(monsterIconUrl("npc_knight", 0.7)),
  render: () => {
    const a = [
      [
        "npc_knight",
        translate("Capitán de expediciones"),
        byLang(
          "Elige stage, dificultad y sal de expedición. Una «!» avisa de un stage recién abierto.",
          "Pick a stage and difficulty and head out. A “!” marks a newly unlocked stage.",
          "選擇關卡與難度後出發。「!」表示新解鎖的關卡。",
          "Escolha fase e dificuldade e saia em expedição. Um «!» avisa de uma fase recém-aberta.",
          "ステージと難易度を選んで出発します。「!」は新しく開放されたステージの印です。",
        ),
      ],
      [
        "npc_vendor",
        translate("Vendedor de minerales"),
        byLang(
          "Compra tu equipo y cartas a cambio de Puntos Kafra y vende los minerales de refine.",
          "Buys your gear and cards for Kafra Points and sells refining ores.",
          "用卡普拉點數收購你的裝備與卡片，並販售精煉礦石。",
          "Compre seu equipamento e cartas em troca de Pontos Kafra e venda os minérios de refino.",
          "装備とカードをカプラポイントで買い取り、精錬用の鉱石を売ります。",
        ),
      ],
      [
        "npc_weapons",
        translate("Armero"),
        byLang(
          "Vende las armas de inicio por 60 Puntos Kafra: las que puede llevar tu personaje, y quedan suyas.",
          "Sells the starting weapons for 60 Kafra Points: the ones your character can use, and they stay theirs.",
          "以 60 卡普拉點數販售初始武器：只賣你的角色能裝備的，買下後屬於該角色。",
          "Vende as armas iniciais por 60 Pontos Kafra: as que seu personagem pode usar, e elas ficam dele.",
          "初期武器を60カプラポイントで売ります。キャラクターが使えるものだけで、そのキャラクターのものになります。",
        ),
      ],
      [
        "npc_smith",
        translate("Herrero Hollgrehenn"),
        byLang(
          "Refina el equipo hasta +10 con minerales. Cuidado: a partir de +5 puede romperse.",
          "Refines gear up to +10 with ores. Careful: from +5 it can break.",
          "用礦石將裝備精煉到 +10。小心：+5 起可能會損毀。",
          "Refina o equipamento até +10 com minérios. Cuidado: a partir de +5 pode quebrar.",
          "鉱石で装備を+10まで精錬します。注意：+5からは壊れることがあります。",
        ),
      ],
      [
        "npc_minister",
        translate("Cronista de hazañas"),
        byLang(
          "Apunta los logros de la cuenta y, con sus puntos, vende mejoras del roll de cartas (Reroll, Banish, Focus…).",
          "Records account achievements and, with their points, sells card-roll perks (Reroll, Banish, Focus…).",
          "記錄帳號成就，並用其點數販售抽卡特權（重抽、放逐、專注…）。",
          "Registra as conquistas da conta e, com os pontos delas, vende melhorias do sorteio de cartas (Reroll, Banish, Focus…).",
          "アカウントの実績を記録し、そのポイントでカード選択の特典（リロール、除外、集中…）を売ります。",
        ),
      ],
      [
        "npc_petkeeper",
        translate("Cuidadora de pets"),
        byLang(
          "Vende los accesorios de tus pets y los hace evolucionar.",
          "Sells your pets’ accessories and evolves them.",
          "販售寵物配件並讓寵物進化。",
          "Vende os acessórios dos seus mascotes e os faz evoluir.",
          "ペットのアクセサリーを売り、ペットを進化させます。",
        ),
      ],
      [
        "npc_postman",
        translate("Cartero"),
        byLang(
          "El correo del juego: avisos y regalos del equipo, y lo que recuperemos de tu cuenta. Lo que llega adjunto se recoge aquí. Una «!» avisa de carta nueva. Solo con cuenta.",
          "The game’s mail: notices and gifts from the team, and anything we recover for your account. Attached items are collected here. A “!” means new mail. Account only.",
          "遊戲信件：團隊的通知與禮物，以及我們為你的帳號找回的物品。附件在這裡領取。「!」表示有新信件。需要帳號。",
          "O correio do jogo: avisos e presentes da equipe, e o que recuperarmos da sua conta. O que chega anexado é recolhido aqui. Um «!» avisa de carta nova. Só com conta.",
          "ゲーム内の郵便です。運営からのお知らせやプレゼント、アカウントのために復旧したものが届きます。添付アイテムはここで受け取ります。「!」は新着の印です。アカウント限定。",
        ),
      ],
      [
        "npc_kafra",
        translate("Kafra de presets"),
        byLang(
          "Guarda en 3 presets por personaje sus stats, talentos, equipo con sus cartas, cosméticos, tinte y pet, y te los vuelve a poner con un clic. Solo con cuenta.",
          "Saves 3 presets per character with their stats, talents, gear with its cards, cosmetics, dye and pet, and puts them back on with one click. Account only.",
          "每個角色可儲存 3 組預設組合：素質、天賦、裝備與其卡片、外觀、染色與寵物，一鍵即可換回。需要帳號。",
          "Guarda 3 presets por personagem com atributos, talentos, equipamento com suas cartas, cosméticos, tintura e mascote, e os coloca de volta com um clique. Só com conta.",
          "キャラクターごとに3つのプリセットで、ステータス、タレント、カード付きの装備、コスチューム、染料、ペットを保存し、ワンクリックで元に戻します。アカウント限定。",
        ),
      ],
      [
        "npc_stylist",
        translate("Estilista"),
        byLang(
          "Cambia peinado, color de pelo y tinte de ropa gratis.",
          "Changes hairstyle, hair colour and clothing dye for free.",
          "免費更換髮型、髮色與服裝染色。",
          "Muda penteado, cor do cabelo e tintura da roupa de graça.",
          "髪型、髪の色、服の染料を無料で変更します。",
        ),
      ],
      [
        "npc_librarian",
        translate("Bibliotecario"),
        byLang(
          "Yo mismo: esta wiki.",
          "Me: this wiki.",
          "我：就是這個 Wiki。",
          "Eu mesmo: esta wiki.",
          "わたし：このウィキです。",
        ),
      ],
    ];
    a.push([
      "npc_lantern_girl",
      translate("Anfitriona del Festival"),
      byLang(
        "Te lleva al Festival de los Faroles, el stage de temporada, abierto hasta el 7 de diciembre: sus monstruos sueltan su equipo y sus cartas y cada jefe, además, una bola del gacha (cosméticos y cartas de jefe). Desde su panel también abres las bolas y ves tu colección.",
        "Takes you to the Lantern Festival, the seasonal stage, open until December 7: its monsters drop their gear and cards, and each boss also drops a gacha ball (cosmetics and boss cards). From her panel you can also open your balls and see your collection.",
        "帶你前往季節關卡燈籠節（開放至 12 月 7 日）：那裡的怪物會掉落自己的裝備和卡片，每個頭目還會掉一顆扭蛋（造型和頭目卡片）。從她的面板也可以打開扭蛋、查看收藏。",
        "Leva você ao Festival das Lanternas, a fase de temporada, aberta até 7 de dezembro: os monstros soltam seus equipamentos e cartas, e cada chefe também solta uma bola do gacha (cosméticos e cartas de chefe). No painel dela você também abre as bolas e vê sua coleção.",
        "季節のステージ、灯籠祭り（12月7日まで）へ案内します。モンスターは装備とカードを落とし、ボスはさらにガチャ玉（コスチュームとボスのカード）を落とします。彼女のパネルから玉を開けたり、コレクションを見たりもできます。",
      ),
    ]);
    a.push([
      "npc_jeweler",
      translate("Joyero"),
      byLang(
        "Rompe gemas por gem dust, craftea gemas nuevas y las engarza en el equipo de tier 3. Más en la sección Gemas.",
        "Breaks jewels into gem dust, crafts new ones and sockets them into tier 3 gear. More in the Jewels section.",
        "把寶石粉碎成寶石粉、製作新寶石，並鑲嵌到第 3 階裝備上。詳見「寶石」章節。",
        "Quebra gemas em gem dust, cria gemas novas e as engasta no equipamento do tier 3. Mais na seção Gemas.",
        "宝石を粉に砕き、新しい宝石を作り、Tier 3の装備にはめます。詳しくは「宝石」の項目へ。",
      ),
    ]);
    a.push([
      "npc_tower",
      translate("Guardián de la Torre"),
      byLang(
        "La puerta de la Endless Tower: oleadas sin fin con clasificación mensual.",
        "The Endless Tower gate: endless waves with a monthly ladder.",
        "魔物終結塔的入口：無盡波次與每月排行榜。",
        "A porta da Torre sem Fim: ondas sem fim com ranking mensal.",
        "エンドレスタワーの門：終わりのないウェーブと月間ランキング。",
      ),
    ]);
    return `${wikiBanner(byLang("La plaza de la fuente", "The fountain plaza", "噴泉廣場", "A Praça da Fonte", "噴水広場"), byLang("Tu punto de partida y de vuelta", "Where every journey begins and ends", "每段旅程的起點與終點", "Seu ponto de partida e de volta", "すべての旅が始まり、終わる場所"), byLang("Mundo", "World", "世界", "Mundo", "ワールド"), { art: xs("prontera"), face: imgTag(monsterIconUrl("npc_kafra", 2)) })}
      ${wikiBox(byLang("NPCs", "NPCs", "NPC", "NPCs", "NPC"), `<div class="wk-npcs">${a.map(([e, t, s]) => `<div class="wk-npc"><span class="wk-npc-face">${imgTag(monsterIconUrl(e, 1))}</span><div><b>${t}</b><small>${s}</small></div></div>`).join("")}</div>`)}
      ${wikiBox(byLang("Tu personaje", "Your character", "你的角色", "Seu personagem", "あなたのキャラクター"), wikiP(byLang("El botón de tu personaje abre su panel: equipo, cartas, stats, talentos, pet y récords. Desde ahí también se reinician stats y talentos. El inventario, las cartas sueltas, los minerales y los Puntos Kafra son de la cuenta: los comparten todos tus personajes.", "Your character button opens their panel: gear, cards, stats, talents, pet and records. Stats and talents are reset from there too. Inventory, loose cards, ores and Kafra Points belong to the account: all your characters share them.", "角色按鈕會開啟角色面板：裝備、卡片、素質、天賦、寵物與紀錄。素質與天賦也在那裡重置。背包、未插的卡片、礦石與卡普拉點數屬於帳號：所有角色共用。", "O botão do seu personagem abre o painel dele: equipamento, cartas, atributos, talentos, mascote e recordes. Por ali também se redefinem atributos e talentos. O inventário, as cartas soltas, os minérios e os Pontos Kafra são da conta: todos os seus personagens os compartilham.", "キャラクターボタンでパネルが開きます：装備、カード、ステータス、タレント、ペット、記録。ステータスとタレントのリセットもここからです。インベントリ、カード、鉱石、カプラポイントはアカウントのもので、全キャラクターで共有します。")))}`;
  },
};
const K9 = {
  id: "pets",
  name: () => byLang("Pets", "Pets", "寵物", "Mascotes", "ペット"),
  sub: () =>
    byLang(
      `${bi.length} compañeros con bonus`,
      `${bi.length} companions with bonuses`,
      `${bi.length} 隻有加成的夥伴`,
      `${bi.length} companheiros com bônus`,
      `ボーナスつきの仲間${bi.length}匹`,
    ),
  face: () => imgTag(monsterIconUrl("poring_pet", 1) || monsterIconUrl("poring", 1)),
  render: () => {
    const a = bi
      .map((e) => {
        var n, o, i, r, l, c;
        const t = monsterIconUrl(Wo(e.id), 1) || monsterIconUrl(e.id, 1),
          s = e.from
            ? byLang(
                `Evoluciona de ${translate(((n = MONSTERS[e.from]) == null ? undefined : n.name) ?? e.from)}`,
                `Evolves from ${((o = MONSTERS[e.from]) == null ? undefined : o.name) ?? e.from}`,
                `由${((i = MONSTERS[e.from]) == null ? undefined : i.name) ?? e.from}進化`,
                `Evolui de ${translate(((r = MONSTERS[e.from]) == null ? undefined : r.name) ?? e.from)}`,
                `${((l = MONSTERS[e.from]) == null ? undefined : l.name) ?? e.from}から進化`,
              )
            : byLang("Huevo", "Egg", "蛋", "Ovo", "タマゴ");
        return `<div class="wk-pet${e.from ? " evo" : ""}"><span class="wk-pet-face">${imgTag(t)}</span><b>${translate(((c = MONSTERS[e.id]) == null ? undefined : c.name) ?? e.id)}</b><small class="wk-pet-how">${e.from ? "✨ " : `${imgTag(itemIconUrl(e.egg), "wk-egg")} `}${s}</small><small>${vu(e.id, 1).join(" · ")}</small></div>`;
      })
      .join("");
    return `${wikiBanner(byLang("Pets", "Pets", "寵物", "Mascotes", "ペット"), byLang("Te siguen en partida y te dan su bonus", "They follow you in runs and grant their bonus", "在遊戲中跟著你並提供加成", "Acompanham você na partida e dão o bônus deles", "ランについてきてボーナスをくれます"), byLang("Compañeros", "Companions", "夥伴", "Companheiros", "仲間"), { tone: "wk-tone-green", face: imgTag(monsterIconUrl("poring_pet", 2.4) || monsterIconUrl("poring", 2)) })}
      ${wikiBox(
        byLang("Cómo se consiguen", "How to get them", "取得方式", "Como conseguir", "入手方法"),
        wikiP(
          byLang(
            `Su huevo cae de su monstruo, como las cartas: ${wikiPct(un(false), 2)} en monstruos normales y ${wikiPct(un(true), 1)} en los jefes y minijefes. Un pet que ya tienes no vuelve a soltar huevo. Los pets evolucionados no salen de huevo: se consiguen evolucionando el pet de antes.`,
            `Their egg drops from their monster, like cards: ${wikiPct(un(false), 2)} from normal monsters and ${wikiPct(un(true), 1)} from bosses and mini-bosses. A pet you already own won’t drop again. Evolved pets don’t hatch from eggs: you get them by evolving the previous pet.`,
            `牠們的蛋和卡片一樣由對應的怪物掉落：一般怪物 ${wikiPct(un(false), 2)}，首領與小首領 ${wikiPct(un(true), 1)}。已經擁有的寵物不會再掉落。進化後的寵物不是從蛋孵化：要讓前一隻寵物進化才能取得。`,
            `O ovo cai do monstro dele, como as cartas: ${wikiPct(un(false), 2)} nos monstros normais e ${wikiPct(un(true), 1)} nos chefes e minichefes. Um mascote que você já tem não solta ovo de novo. Os mascotes evoluídos não saem de ovo: são obtidos evoluindo o mascote anterior.`,
            `タマゴはカードと同じく、そのモンスターからドロップします。通常モンスターから${wikiPct(un(false), 2)}、ボスとミニボスから${wikiPct(un(true), 1)}。すでに持っているペットはドロップしません。進化したペットはタマゴからは孵らず、前のペットを進化させて手に入れます。`,
          ),
        ) +
          Wa(
            [
              byLang("Intimidad", "Intimacy", "親密度", "Intimidade", "親密度"),
              byLang("Desde", "From", "來源", "A partir de", "元"),
              byLang("Bonus", "Bonus", "加成", "Bônus", "ボーナス"),
            ],
            tl.map((e) => [translate(e.name), String(e.min), wikiPct(e.mult)]),
          ) +
          wikiP(
            byLang(
              `La intimidad sube jugando partidas con el pet (unas 3 partidas largas hasta Leal). En Cordial, la Cuidadora vende su accesorio por ${Wn} Puntos Kafra: el bonus sube ×${formatNumber(gn, 1)}. Para evolucionar hace falta el pet en Leal y haber vencido ${Si} veces a su jefe (con cualquier personaje de la cuenta).`,
              `Intimacy rises by playing runs with the pet (about 3 long runs to Loyal). At Cordial, the Pet Keeper sells its accessory for ${Wn} Kafra Points: the bonus goes ×${formatNumber(gn, 1)}. Evolving needs the pet at Loyal and its boss beaten ${Si} times (by any character on the account).`,
              `和寵物一起遊玩就會提升親密度（大約 3 場長時間的遊戲達到忠誠）。達到親密時，寵物飼育員會以 ${Wn} 卡普拉點數販賣牠的配件：加成變為 ×${formatNumber(gn, 1)}。進化需要寵物達到忠誠，並擊敗其首領 ${Si} 次（帳號中任何角色都可以）。`,
              `A intimidade sobe jogando partidas com o mascote (umas 3 partidas longas até Leal). Em Cordial, a Cuidadora vende o acessório dele por ${Wn} Pontos Kafra: o bônus sobe ×${formatNumber(gn, 1)}. Para evoluir é preciso o mascote em Leal e ter vencido ${Si} vezes o chefe dele (com qualquer personagem da conta).`,
              `親密度はペットと一緒にランをすると上がります（長いランで約3回で忠誠）。親しいになると、ペット飼育係がアクセサリーを${Wn}カプラポイントで売ってくれます。ボーナスが×${formatNumber(gn, 1)}になります。進化には、ペットが忠誠で、そのボスを${Si}回倒していること（アカウントのどのキャラクターでも可）が必要です。`,
            ),
          ) +
          wikiP(
            byLang(
              "Jugando solo, tu pet comenta la partida: te saluda al empezar, se preocupa con la vida baja, te anima en las rachas y lo siente si caes (como mucho una frase cada medio minuto). En grupo no dice nada.",
              "When you play solo, your pet comments on the run: it greets you at the start, worries when your HP is low, cheers you on during streaks and is sad if you fall (at most one line every half minute). In a party it stays quiet.",
              "單人遊玩時，寵物會對關卡發表意見：開始時跟你打招呼、生命值低時擔心你、連續擊殺時替你加油、倒下時會難過（最多每半分鐘一句）。組隊時不會說話。",
              "Jogando sozinho, seu mascote comenta a partida: cumprimenta você no começo, se preocupa com a vida baixa, anima você nas sequências e fica triste se você cair (no máximo uma frase a cada meio minuto). Em grupo ele não fala nada.",
              "ソロでプレイすると、ペットがランについて話します。開始時にあいさつし、HPが低いと心配し、連続撃破中は応援し、倒れると悲しみます（最大30秒に1回）。パーティ中は静かにしています。",
            ),
          ),
      )}
      ${wikiBox(byLang("Todos los pets (bonus en Leal, sin accesorio)", "Every pet (Loyal bonus, no accessory)", "所有寵物（忠誠加成、無配件）", "Todos os mascotes (bônus em Leal, sem acessório)", "全ペット（忠誠時のボーナス、アクセサリーなし）"), `<div class="wk-pets">${a}</div>`)}`;
  },
};
const V9 = {
  id: "more",
  name: () =>
    byLang(
      "Logros e historia",
      "Achievements & story",
      "成就與劇情",
      "Conquistas e história",
      "実績とストーリー",
    ),
  sub: () =>
    byLang(
      "Cronista y modo historia",
      "Chronicler and story mode",
      "事蹟記錄者與劇情模式",
      "Cronista e modo história",
      "記録者とストーリーモード",
    ),
  face: () => imgTag(monsterIconUrl("npc_minister", 0.7)),
  render: () => {
    const a = nC.map((e) => [
      translate(e.name),
      String(Ga.filter((t) => t.cat === e.id).length),
      String(Ga.filter((t) => t.cat === e.id).reduce((t, s) => t + s.points, 0)),
    ]);
    return `${wikiBanner(byLang("Hazañas e historias", "Deeds and stories", "事蹟與故事", "Feitos e histórias", "功績と物語"), byLang("Lo que cuenta para toda la cuenta", "What counts for the whole account", "整個帳號共用的紀錄", "O que conta para a conta inteira", "アカウント全体で数えるもの"), byLang("Cuenta", "Account", "帳號", "Conta", "アカウント"), { art: xs("sunken") })}
      ${wikiBox(byLang("Logros", "Achievements", "成就", "Conquistas", "実績"), wikiP(byLang("Los logros son hitos de toda la cuenta: stages superados, 2nd jobs, MVPs vencidos, monstruos cazados… Cada uno da Puntos de hazaña la primera vez, y el Cronista los cambia por rangos de las mejoras del roll de cartas: cada rango es un uso más por partida.", "Achievements are account-wide milestones: stages cleared, 2nd jobs, MVPs defeated, monsters hunted… Each grants Deed Points the first time, and the Chronicler trades them for card-roll perk ranks: each rank is one more use per run.", "成就是帳號共用的里程碑：通關關卡、二轉、擊敗 MVP、狩獵怪物… 每個成就首次達成時給予事蹟點數，事蹟記錄者可用點數兌換抽卡特權等級：每一級為每局多一次使用次數。", "As conquistas são marcos da conta inteira: fases concluídas, segundas classes, MVPs vencidos, monstros caçados… Cada uma dá Pontos de feito na primeira vez, e o Cronista os troca por graus das melhorias do sorteio de cartas: cada grau é mais um uso por partida.", "実績はアカウント全体の目標です：ステージクリア、二次職、MVP撃破、モンスター討伐…。初回達成時に功績ポイントを得て、記録者のところでカード選択の特典ランクと交換できます。ランク1つにつき、1回のランでの使用回数が1回増えます。")) + wikiP(byLang("Matar 200 veces a cada jefe de los stages da además su cosmético, para todos tus personajes (pestaña Cosméticos).", "Defeating each stage boss 200 times also gives its cosmetic, for all your characters (Cosmetics tab).", "擊敗每個關卡首領 200 次還會獲得它的外觀，所有角色都能使用（「外觀」分頁）。", "Derrotar cada chefe das fases 200 vezes também dá o seu cosmético, para todos os seus personagens (aba Cosméticos).", "各ステージのボスを200回倒すと、そのコスチュームも全キャラクター分手に入ります（コスチュームタブ）。")) + Wa([byLang("Categoría", "Category", "分類", "Categoria", "カテゴリー"), byLang("Logros", "Achievements", "成就", "Conquistas", "実績"), byLang("Puntos", "Points", "點數", "Pontos", "ポイント")], a, "wk-compact"))}
      ${wikiBox(
        byLang("Modo historia", "Story mode", "劇情模式", "Modo história", "ストーリーモード"),
        wikiP(
          byLang(
            "Algunos stages tienen una versión con historia, con diálogos y cinemáticas. En ellas no hay dificultad ni botín: la recompensa se elige en cartas al terminar. La historia se juega antes que la versión normal del stage, que no se abre hasta vencer a su MVP en la historia.",
            "Some stages have a story version with dialogue and cutscenes. They have no difficulty settings or loot: the reward is chosen from cards at the end. The story is played before the stage’s normal version, which only opens after beating its MVP in the story.",
            "部分關卡有包含對話與過場動畫的劇情版本。劇情版沒有難度設定也沒有戰利品：結束時從卡片中選擇獎勵。劇情要先於關卡的一般版本遊玩，一般版本要在劇情中擊敗其 MVP 後才會開啟。",
            "Algumas fases têm uma versão com história, com diálogos e cinemáticas. Nelas não há dificuldade nem saque: a recompensa é escolhida em cartas ao terminar. A história é jogada antes da versão normal da fase, que só abre depois de vencer o MVP dela na história.",
            "一部のステージには、会話とカットシーンのあるストーリー版があります。難易度設定や戦利品はなく、報酬は最後にカードから選びます。ストーリーはステージの通常版より先にプレイし、通常版はストーリーでMVPを倒すと開放されます。",
          ),
        ) +
          `<div class="wk-grid3">
          <div class="wk-mini"><span>⚓</span><b>${byLang("Barco hundido", "Sunken Ship", "失事輪", "Navio Naufragado", "沈没船")}</b><small>${byLang("Tu primera misión oficial junto a los hermanos Lain y Haru, a las órdenes de Selene.", "Your first official mission with siblings Lain and Haru, under Selene’s command.", "你和萊恩、哈魯兄妹在瑟蕾娜指揮下的第一個正式任務。", "Sua primeira missão oficial ao lado dos irmãos Lain e Haru, sob o comando de Selene.", "セレーネの指揮のもと、レインとハルの兄妹と挑む初めての正式任務。")}</small></div>
          <div class="wk-mini"><span>🏰</span><b>${byLang("Castillo de Prontera", "Prontera Castle", "普隆德拉城", "Castelo de Prontera", "プロンテラ城")}</b><small>${byLang("La boda real, el asalto orco y tu ascenso a 2nd job.", "The royal wedding, the orc assault and your 2nd job advancement.", "皇家婚禮、獸人襲擊與你的二轉晉升。", "O casamento real, o ataque orc e a sua promoção para a segunda classe.", "王家の結婚式、オークの襲撃、そして二次職への転職。")}</small></div>
        </div>`,
      )}`;
  },
};
const W9 = {
  id: "online",
  name: () =>
    byLang("Jugar con otros", "Playing with others", "與其他人一起玩", "Jogar com outros", "みんなで遊ぶ"),
  sub: () =>
    byLang(
      "Grupo, trade, chat y amigos",
      "Party, trade, chat and friends",
      "組隊、交易、聊天與好友",
      "Grupo, troca, chat e amigos",
      "パーティ、取引、チャット、フレンド",
    ),
  face: () => or("🤝"),
  render:
    () => `${wikiBanner(byLang("Jugar con otros", "Playing with others", "與其他人一起玩", "Jogar com outros", "みんなで遊ぶ"), byLang("La plaza está llena de aventureros", "The plaza is full of adventurers", "廣場上滿是冒險者", "A praça está cheia de aventureiros", "広場は冒険者でいっぱい"), byLang("Online", "Online", "線上", "Online", "オンライン"), { art: xs("byalan") })}
      ${wikiBox(
        byLang("Grupo", "Party", "隊伍", "Grupo", "パーティ"),
        `<div class="wk-grid3">
        <div class="wk-mini"><span>👥</span><b>${byLang("Hasta 3", "Up to 3", "最多 3 人", "Até 3", "最大3人")}</b><small>${byLang("El líder es el anfitrión: elige el stage y lleva los monstruos. Si se va, otro del grupo sigue la partida.", "The leader is the host: picks the stage and runs the monsters. If they leave, another member takes the run over.", "隊長是主機：選擇關卡並負責運算怪物。隊長離開時，由隊伍中的另一人接手繼續。", "O líder é o anfitrião: escolhe a fase e conduz os monstros. Se ele sair, outro do grupo continua a partida.", "リーダーがホストです。ステージを選び、モンスターを動かします。リーダーが抜けると、別のメンバーがランを引き継ぎます。")}</small></div>
        <div class="wk-mini"><span>💎</span><b>${byLang("EXP compartida", "Shared EXP", "共享經驗", "EXP compartilhada", "EXP共有")}</b><small>${byLang("La EXP, el nivel de partida y el zeny son de todos. La carne, de quien la coge.", "EXP, run level and zeny are shared. Meat goes to whoever picks it up.", "經驗、本局等級與金幣共享。肉歸撿到的人。", "A EXP, o nível de partida e o zeny são de todos. A carne, de quem a pegar.", "EXP、ランレベル、Zenyは共有されます。肉は拾った人のものです。")}</small></div>
        <div class="wk-mini"><span>⏸️</span><b>${byLang("Todos eligen", "Everyone picks", "每個人都要選", "Todos escolhem", "全員が選ぶ")}</b><small>${byLang("Al subir de nivel o abrir un cofre, la partida espera a que elijan todos (10 s cada uno; el líder puede subirlo hasta 20 s al proponer la salida).", "On level up or chest opening, the run waits for everyone to choose (10 s each; the leader can raise it to 20 s when proposing the trip).", "升級或開寶箱時，遊戲會等所有人選完（每人 10 秒；隊長提議出發時可提高到 20 秒）。", "Ao subir de nível ou abrir um baú, a partida espera todos escolherem (10 s cada um; o líder pode aumentar para 20 s ao propor a saída).", "レベルアップや宝箱を開けた時は、全員が選ぶまでランが待ちます（各10秒。リーダーは出発の提案時に20秒まで延ばせます）。")}</small></div>
        <div class="wk-mini"><span>🎲</span><b>Need / Greed</b><small>${byLang("Al terminar, todo el botín del grupo sale a la vez en la pantalla final y cada uno elige Need, Greed o Pasar: gana el dado más alto de Need; si nadie pide Need, el de Greed. Cada uno tiene 2 Need por partida, y solo para lo que su job puede llevar; quien no elige a tiempo va a Greed. Aunque salgan más monstruos, caen las mismas cartas y huevos que jugando solo.", "When the run ends, all the party loot shows up at once on the summary screen and everyone picks Need, Greed or Pass: the highest Need roll wins; if nobody needs it, the highest Greed. Each player has 2 Needs per run, only for what their job can wear; whoever does not pick in time goes Greed. Even with more monsters, the same cards and eggs drop as when playing solo.", "結束時，隊伍的所有戰利品會一次列在結算畫面上，每個人選擇 Need、Greed 或放棄：Need 骰最高者獲得；若沒人選 Need，則 Greed 骰最高者獲得。每人每局有 2 次 Need，只能用在自己職業能穿戴的物品上；沒有及時選擇的人視為 Greed。即使怪物更多，掉落的卡片與蛋也和單人遊玩時一樣多。", "Ao terminar, todo o saque do grupo aparece de uma vez na tela final e cada um escolhe Need, Greed ou Passar: ganha o dado mais alto de Need; se ninguém pedir Need, o de Greed. Cada um tem 2 Need por partida, e só para o que o seu job pode usar; quem não escolher a tempo vai de Greed. Mesmo com mais monstros, caem as mesmas cartas e ovos que jogando solo.", "ラン終了時、パーティの戦利品がすべて結果画面に表示され、各自がニード、グリード、パスを選びます。ニードの最高値が獲得し、ニードがいなければグリードの最高値です。ニードは1回のランで1人2回まで、自分の職業が装備できるものに限られます。時間内に選ばないとグリードになります。モンスターが多くても、カードとタマゴのドロップ数はソロと同じです。")}</small></div>
        <div class="wk-mini"><span>📜</span><b>${byLang("Historias en solitario", "Stories are solo", "劇情為單人", "Histórias são solo", "ストーリーはソロ")}</b><small>${byLang("Las historias no se pueden jugar en grupo: sal del grupo para jugarlas. Si otro personaje de tu cuenta ya la ha superado, puedes saltarla y llevarte su recompensa (sin EXP).", "Stories cannot be played in a party: leave the party to play them. If another character on your account already cleared one, you can skip it and get its reward (no EXP).", "劇情無法組隊遊玩：請先離開隊伍再遊玩。若帳號中的其他角色已通關，可以跳過並獲得獎勵（沒有經驗值）。", "As histórias não podem ser jogadas em grupo: saia do grupo para jogá-las. Se outro personagem da sua conta já a concluiu, você pode pulá-la e receber a recompensa (sem EXP).", "ストーリーはパーティではプレイできません。パーティを抜けてからプレイしてください。アカウントの別キャラクターがすでにクリアしていれば、スキップして報酬を受け取れます（EXPなし）。")}</small></div>
        <div class="wk-mini"><span>👑</span><b>${byLang("Jefes", "Bosses", "頭目", "Chefes", "ボス")}</b><small>${byLang("Van a por el jugador más cercano.", "They target the nearest player.", "牠們會攻擊最近的玩家。", "Vão atrás do jogador mais próximo.", "一番近いプレイヤーを狙います。")}</small></div>
        <div class="wk-mini"><span>🔌</span><b>${byLang("Si se cae el juego", "If the game crashes", "如果遊戲當掉", "Se o jogo cair", "ゲームが落ちたら")}</b><small>${byLang("Si el juego se cierra o se recarga en mitad de la partida del grupo, en el primer minuto puedes volver a ella desde la plaza en la misma pestaña, con tus skills y mejoras, si tu grupo sigue jugando.", "If the game closes or reloads in the middle of a party run, within the first minute you can go back to it from the plaza in the same tab, with your skills and upgrades, if your party is still playing.", "如果遊戲在隊伍關卡中途關閉或重新載入，只要隊伍還在遊玩，一分鐘內可以在同一個分頁從廣場回到關卡，並保留你的技能與強化。", "Se o jogo fechar ou recarregar no meio da partida do grupo, no primeiro minuto você pode voltar para ela pela praça na mesma aba, com suas habilidades e melhorias, se seu grupo ainda estiver jogando.", "パーティのラン中にゲームが閉じたり再読み込みされたりしても、パーティがまだプレイ中なら、最初の1分以内は同じタブの広場から、スキルと強化をそのままに復帰できます。")}</small></div>
      </div>`,
      )}
      ${wikiBox(
        byLang("En la plaza", "In the plaza", "在廣場", "Na praça", "広場で"),
        Wa(
          [byLang("Qué", "What", "項目", "O quê", "内容"), byLang("Cómo", "How", "方式", "Como", "方法")],
          [
            [
              byLang(
                "Chat y emotes",
                "Chat and emotes",
                "聊天與表情",
                "Chat e emotes",
                "チャットとエモーション",
              ),
              byLang(
                "Escribe en el chat. Los emotes de RO salen con sus comandos (/lv, /$, /thx…) o desde el botón de emotes. Para frenar el spam: 3 mensajes seguidos y como mucho 15 por minuto, sin repetir el mismo mensaje en 60 s (3 min en Comercio); si se insiste, el chat se silencia solo 1, 5 y luego 15 min.",
                "Type in chat. RO emotes work with their commands (/lv, /$, /thx…) or from the emote button. To stop spam: 3 messages in a row and at most 15 per minute, no repeating the same message within 60 s (3 min in Trade); if you keep at it, chat mutes itself for 1, 5 and then 15 min.",
                "在聊天框輸入。RO 表情可用指令（/lv、/$、/thx…）或表情按鈕使用。為防止洗頻：最多連續 3 則、每分鐘最多 15 則，60 秒內不能重複相同訊息（交易頻道 3 分鐘）；持續洗頻會自動禁言 1、5、再 15 分鐘。",
                "Escreva no chat. Os emotes de RO saem com os comandos deles (/lv, /$, /thx…) ou pelo botão de emotes. Contra o spam: 3 mensagens seguidas e no máximo 15 por minuto, sem repetir a mesma mensagem em 60 s (3 min no Comércio); se insistir, o chat se silencia sozinho por 1, 5 e depois 15 min.",
                "チャットに入力します。ROのエモーションはコマンド（/lv、/$、/thx…）かエモーションボタンで使えます。スパム防止：連続3件、1分に15件まで。同じメッセージは60秒以内に繰り返せません（取引チャンネルは3分）。続けるとチャットが1分、5分、15分と自動でミュートされます。",
              ),
            ],
            [
              byLang(
                "Enlazar en el chat",
                "Linking in chat",
                "在聊天中連結",
                "Linkar no chat",
                "チャットにリンク",
              ),
              byLang(
                `Shift+clic en una pieza tuya o en una carta (inventario, tienda, trade…) la pone en el mensaje; como mucho 3 por mensaje. En el móvil, con el botón «${translate("Al chat")}» del detalle de la pieza. Sale con el color de su calidad y su ficha al pasar el ratón (al tocarla, en el móvil), tal como la tienes guardada.`,
                `Shift+click one of your pieces or a card (inventory, shop, trade…) to put it in your message; 3 per message at most. On mobile, use the «${translate("Al chat")}» button in the piece’s details. It shows in its quality color with its tooltip on hover (on tap, on mobile), exactly as you have it saved.`,
                `按住 Shift 點擊自己的裝備或卡片（背包、商店、交易…）即可放入訊息；每則訊息最多 3 個。手機上可用裝備詳情中的「${translate("Al chat")}」按鈕。連結會以品質的顏色顯示，滑鼠移上去（手機上點擊）會看到它的資訊，內容就是你存檔中的樣子。`,
                `Shift+clique numa peça sua ou numa carta (inventário, loja, troca…) para colocá-la na mensagem; no máximo 3 por mensagem. No celular, com o botão «${translate("Al chat")}» no detalhe da peça. Ela aparece com a cor da qualidade e a ficha ao passar o mouse (ao tocar, no celular), do jeito que está salva.`,
                `自分の装備やカード（インベントリ、ショップ、取引…）をShift+クリックするとメッセージに入ります。1件につき3つまで。スマホでは装備の詳細にある「${translate("Al chat")}」ボタンで。品質の色で表示され、マウスを乗せると（スマホではタップで）保存されているとおりの詳細が見られます。`,
              ),
            ],
            [
              byLang("Inventario", "Inventory", "背包", "Inventário", "インベントリ"),
              byLang(
                `Se puede ordenar por puntuación, calidad, tier o llegada, y la casilla «${translate("Solo lo nuevo")}» deja solo lo que acaba de entrar.`,
                `It can be sorted by score, quality, tier or arrival, and the «${translate("Solo lo nuevo")}» box leaves only what just came in.`,
                `可依分數、品質、階級或取得順序排序，勾選「${translate("Solo lo nuevo")}」只顯示剛取得的物品。`,
                `Dá para ordenar por pontuação, qualidade, categoria ou chegada, e a caixa «${translate("Solo lo nuevo")}» deixa só o que acabou de entrar.`,
                `スコア、品質、Tier、入手順で並べ替えられ、「${translate("Solo lo nuevo")}」にチェックすると入ったばかりのものだけが表示されます。`,
              ),
            ],
            [
              byLang(
                "Menú de un jugador",
                "Player menu",
                "玩家選單",
                "Menu de um jogador",
                "プレイヤーメニュー",
              ),
              byLang(
                "Tócale para susurrar, inspeccionar su equipo, comerciar, invitarle al grupo o añadirle de amigo. Las piezas con la etiqueta «No comerciable» (el equipo inicial y lo ligado a tu cuenta, como lo que conseguiste jugando de invitado) no se pueden dar, y tampoco una pieza con cartas encajadas. Las cartas sueltas que no se pueden dar también llevan la etiqueta (o cuántas se pueden dar, si son solo algunas). Una cuenta silenciada no puede comerciar mientras dure el silencio.",
                "Tap them to whisper, inspect their gear, trade, invite to party or add as a friend. Pieces tagged “Not tradable” (starter gear and anything bound to your account, like what you got while playing as a guest) can't be given away, and neither can a piece with cards slotted in it. Loose cards that can't be given also carry the tag (or how many can be given, if only some). A muted account can't trade while the mute lasts.",
                "點擊玩家即可密語、查看裝備、交易、邀請組隊或加為好友。標有「不可交易」的裝備（初始裝備與綁定帳號的物品，例如以訪客身分取得的）無法給予他人；鑲有卡片的裝備也無法給予。無法給予的卡片同樣會標示（若只有部分可交易，則顯示可交易的張數）。被禁言的帳號在禁言期間無法交易。",
                "Toque nele para sussurrar, inspecionar o equipamento, negociar, convidar para o grupo ou adicionar como amigo. As peças com a etiqueta «Não negociável» (o equipamento inicial e o que está ligado à sua conta, como o que você conseguiu jogando como convidado) não podem ser dadas, nem uma peça com cartas encaixadas. As cartas soltas que não podem ser dadas também levam a etiqueta (ou quantas podem ser dadas, se forem só algumas). Uma conta silenciada não pode negociar enquanto durar o silêncio.",
                "タップすると、耳打ち、装備の確認、取引、パーティ招待、フレンド追加ができます。「取引不可」の装備（初期装備や、ゲスト時に手に入れたものなどアカウントに紐付けされたもの）は渡せず、カードを挿した装備も渡せません。渡せないカードにもこの表示が付きます（一部だけ渡せる場合はその数）。ミュート中のアカウントは、ミュートの間取引できません。",
              ),
            ],
            [
              byLang("Trade", "Trade", "交易", "Troca", "取引"),
              byLang(
                "Equipo, cartas y Puntos Kafra, con chat entre los dos. Hace falta OK y confirmación de ambos. Las dos cuentas tienen que tener al menos 3 días y cada una puede hacer 5 comercios al día. El comercio es equitativo: cada cosa vale 1,7 veces lo que paga por ella el vendedor (una pieza, también sus cartas encajadas) y cada Punto Kafra vale 1, y solo se cierra si lo que da cada uno vale lo mismo, con un 10 % de diferencia como mucho. Se comercia lo conseguido en partidas desde las reglas nuevas que nunca te has puesto: al equiparte una pieza queda ligada a tu cuenta. Las legendarias también, con balance como lo demás. Afinidad: con un amigo, cada día que jugáis juntos un stage en grupo y cae el MVP suma 1 punto (hasta 30) y, si pasan 3 días sin hacerlo, resta 1 por día; borrar al amigo la pierde. Con puntos, el comercio entre los dos no pide balance: equipo común a los 2, poco común a los 4, raro a los 8, cartas de monstruos normales a los 12, equipo épico a los 15, cartas de minis a los 18, equipo legendario a los 25 y cartas de MVP a los 30. Los Puntos Kafra cuentan siempre. Lo que recibes en un comercio ya no se puede volver a dar, y los minerales no se intercambian.",
                "Gear, cards and Kafra Points, with a private chat. Both players must OK and confirm. Both accounts must be at least 3 days old, and each can make 5 trades a day. Trades are fair: everything is worth 1.7 times what the merchant pays for it (a piece also counts its socketed cards) and each Kafra Point is worth 1, and a trade only goes through if what each side gives is worth the same, with a 10% difference at most. You can trade what you've earned in runs since the new rules and never worn: equipping a piece binds it to your account. Legendaries too, balanced like everything else. Affinity: with a friend, each day you play a stage together in a party and the MVP falls adds 1 point (up to 30), and after 3 days without it, it takes 1 away each day; removing the friend loses it. With points, trades between you two need no balance: common gear at 2, uncommon at 4, rare at 8, normal monster cards at 12, epic gear at 15, mini-boss cards at 18, legendary gear at 25 and MVP cards at 30. Kafra Points always count. What you receive in a trade can't be given again, and ores can't be traded.",
                "裝備、卡片與卡普拉點數，附私人聊天。雙方都必須按 OK 並確認。雙方帳號都需建立滿 3 天，每個帳號每天可交易 5 次。交易必須公平：每樣東西的價值是商人收購價的 1.7 倍（裝備也包含鑲嵌的卡片），每點卡普拉點數價值 1，只有雙方給出的價值相等（差距最多 10%）時才能成交。可以交易的是新規則實施後在關卡中取得、且從未穿戴過的物品：裝備後就會綁定帳號。傳說裝備也一樣，和其他物品一樣需要價值平衡。親密度：和好友每天一起組隊打一次關卡、MVP 倒下，就 +1 點（最多 30），連續 3 天沒有做到，之後每天 −1；移除好友就會失去親密度。有了點數，兩人之間的交易就不需平衡價值：2 點普通裝備、4 點優良、8 點稀有、12 點一般怪物卡片、15 點史詩裝備、18 點小頭目卡片、25 點傳說裝備、30 點 MVP 卡片。卡普拉點數一律計入。透過交易取得的物品無法再次給出，礦石無法交易。",
                "Equipamento, cartas e Pontos Kafra, com chat entre os dois. É preciso o OK e a confirmação dos dois. As duas contas precisam ter pelo menos 3 dias e cada uma pode fazer 5 trocas por dia. A troca é equilibrada: cada coisa vale 1,7 vezes o que o mercador paga por ela (um equipamento conta também as cartas encaixadas) e cada Ponto Kafra vale 1, e a troca só é feita se o que cada um dá vale o mesmo, com no máximo 10% de diferença. Pode trocar o que conseguiu em partidas desde as novas regras e nunca equipou: equipar uma peça a vincula à sua conta. Lendários também, com equilíbrio como o resto. Afinidade: com um amigo, cada dia em que vocês jogam uma fase juntos em grupo e o MVP cai soma 1 ponto (até 30), e, depois de 3 dias sem isso, tira 1 por dia; remover o amigo a perde. Com pontos, as trocas entre os dois não pedem equilíbrio: equipamento comum aos 2, incomum aos 4, raro aos 8, cartas de monstros normais aos 12, equipamento épico aos 15, cartas de mini-chefes aos 18, equipamento lendário aos 25 e cartas de MVP aos 30. Os Pontos Kafra sempre contam. O que você recebe numa troca não pode ser dado de novo, e os minérios não são negociados.",
                "装備・カード・カプラポイントを、専用チャットつきで取引します。両者がOKして確定する必要があります。両アカウントとも作成から3日以上経っている必要があり、1日5回まで取引できます。取引は等価です：それぞれ商人の買取価格の1.7倍の価値（装備ははめたカードも含む）、カプラポイントは1ポイント＝1として、お互いが出すものの価値が同じ（差は最大10%）ときだけ成立します。取引できるのは、新しいルール以降にステージで手に入れ、一度も装備していないものです：装備するとアカウントにバインドされます。レジェンダリーも、ほかと同じく価値の釣り合いが必要です。親密度：フレンドと毎日いっしょにパーティーでステージを遊び、MVPが倒れると1ポイント（最大30）、3日間できないと、その後は1日ごとに1減ります。フレンドを削除すると失われます。ポイントがあると、2人の取引は釣り合い不要になります：2でコモン装備、4でアンコモン、8でレア、12で通常モンスターのカード、15でエピック装備、18でミニボスのカード、25でレジェンダリー装備、30でMVPのカード。カプラポイントは常に数えます。取引で受け取ったものは再び渡せず、鉱石は取引できません。",
              ),
            ],
            [
              byLang("Amigos", "Friends", "好友", "Amigos", "フレンド"),
              byLang(
                "Lista con dónde está cada uno (canal, partida o desconectado). Es de la cuenta: la misma en todos tus personajes, y cada amigo sale con el personaje con el que juega o el último que usó. Solo con cuenta registrada.",
                "List showing where each friend is (channel, in a run or offline). It belongs to your account: the same on all your characters, and each friend shows the character they are playing or the last one they used. Registered accounts only.",
                "顯示每位好友所在位置的清單（頻道、遊戲中或離線）。好友清單屬於帳號：你所有角色都相同，每位好友會顯示他正在使用或最後使用的角色。僅限註冊帳號。",
                "Lista com onde cada um está (canal, partida ou desconectado). É da conta: a mesma em todos os seus personagens, e cada amigo aparece com o personagem que está usando ou o último que usou. Só com conta registrada.",
                "フレンドの居場所（チャンネル、ラン中、オフライン）を表示するリストです。アカウントのもので全キャラクター共通、各フレンドにはプレイ中か最後に使ったキャラクターが表示されます。登録済みアカウント限定。",
              ),
            ],
            [
              byLang("Lobbies", "Lobbies", "大廳", "Lobbies", "ロビー"),
              byLang(
                "La plaza se reparte en lobbies con nombre (Asgard, Midgard…), cada uno con sus canales, su chat y sus grupos. Eliges uno al entrar en Prontera (normal, concurrido o lleno) y puedes cambiar desde el cartel de arriba. Tus amigos, los susurros y la Endless Tower son comunes a todos; a un amigo de otro lobby puedes invitarle al grupo desde la lista de amigos y, si acepta, se cambia al tuyo.",
                "The plaza is split into named lobbies (Asgard, Midgard…), each with its own channels, chat and parties. You pick one when you enter Prontera (normal, crowded or full) and can switch from the label at the top. Friends, whispers and the Endless Tower are shared by all of them; you can invite a friend from another lobby to your party from the friends list and, if they accept, they move to yours.",
                "廣場分成幾個有名字的大廳（阿斯嘉特、米德加爾特…），每個都有自己的頻道、聊天和隊伍。進入普隆德拉時選擇一個（正常、擁擠或已滿），也可以從上方的標示切換。好友、悄悄話和無盡之塔在所有大廳都共用；可以從好友清單邀請其他大廳的好友加入隊伍，對方接受後會換到你的大廳。",
                "A praça se divide em lobbies com nome (Asgard, Midgard…), cada um com seus canais, seu chat e seus grupos. Você escolhe um ao entrar em Prontera (normal, movimentado ou cheio) e pode trocar pelo letreiro de cima. Seus amigos, os sussurros e a Torre sem Fim são comuns a todos; um amigo de outro lobby pode ser convidado para o grupo pela lista de amigos e, se aceitar, ele muda para o seu.",
                "広場は名前つきのロビー（アスガルド、ミッドガルド…）に分かれ、それぞれにチャンネル、チャット、パーティがあります。プロンテラに入る時に選び（通常、混雑、満員）、上部の表示から切り替えられます。フレンド、耳打ち、エンドレスタワーは全ロビー共通です。フレンドリストから別ロビーのフレンドをパーティに招待でき、承諾すると相手があなたのロビーに移ります。",
              ),
            ],
            [
              byLang("Canales", "Channels", "頻道", "Canais", "チャンネル"),
              byLang(
                "Cada lobby tiene varios canales; puedes ir al de un amigo desde su menú.",
                "Each lobby has several channels; you can jump to a friend’s from their menu.",
                "每個大廳有多個頻道；可從好友的選單直接跳到其頻道。",
                "Cada lobby tem vários canais; você pode ir para o de um amigo pelo menu dele.",
                "各ロビーには複数のチャンネルがあります。フレンドのメニューからそのチャンネルへ移動できます。",
              ),
            ],
          ],
        ),
      )}`,
};
const X9 = {
  id: "tower",
  name: () => "Endless Tower",
  sub: () =>
    byLang(
      "Oleadas sin fin y ladder",
      "Endless waves and ladder",
      "無盡波次與排行榜",
      "Andares sem fim e ranking",
      "終わりのないウェーブとランキング",
    ),
  face: () => imgTag(monsterIconUrl("npc_tower", 0.7)),
  render:
    () => `${wikiBanner("Endless Tower", byLang("Mata sin parar y sube en la clasificación", "Keep killing and climb the ladder", "不停擊殺，爬上排行榜", "Mate sem parar e suba no ranking", "倒し続けてランキングを駆け上がれ"), "Endgame", { art: xs("endless"), face: imgTag(monsterIconUrl("npc_tower", 2)) })}
    ${wikiBox(byLang("La torre", "The tower", "塔", "A torre", "タワー"), wikiP(byLang("Solo para personajes con 2nd job. Pisos de un minuto, cada vez más duros, con monstruos que no paran de salir: para superar cada uno hay que llegar a sus puntos mínimos y, si tiene jefes, matarlos antes de que acabe el tiempo; si no, se acaba la partida. Los pisos 10, 20, 30... duran dos minutos y solo sale el MVP del bloque, que llama a 30 monstruos cada 15 segundos: hay que matarlo a tiempo. Al empezar eliges la Deity de una de tus skills (sube un rango cada 10 pisos) y antes de cada piso eliges una de las cartas de mejora común que salen, una para el ataque básico y otra por cada skill que llevas (+3% de daño y +0,5% de vida, como al subir de nivel); tras los pisos 5 y 10 de cada bloque, las cartas son épicas. Superar el piso 50 desbloquea el tinte Blood Savage para todos tus personajes (se pone en el Estilista). Una partida se puede guardar y retomar una sola vez, desde el principio del piso en el que ibas. Las mejoras y skills de la torre se compran con sus propios puntos en el Guardián. Necesita cuenta registrada: el servidor comprueba cada partida para la clasificación mensual.", "2nd job characters only. One-minute floors that keep getting harder, with monsters that never stop coming: to clear each one you must reach its minimum points and, if it has bosses, kill them before time runs out; otherwise the run ends. Floors 10, 20, 30... last two minutes and only the MVP of the block shows up, summoning 30 monsters every 15 seconds: you have to kill it in time. At the start you pick the Deity of one of your skills (it goes up a rank every 10 floors) and before each floor you pick one of the common upgrade cards on offer, one for your basic attack and one for each skill you carry (+3% damage and +0.5% HP, like a level-up); after floors 5 and 10 of each block, the cards are epic. Clearing floor 50 unlocks the Blood Savage dye for all your characters (put it on at the Stylist). A run can be saved and resumed only once, from the start of the floor you were on. Tower upgrades and skills are bought with its own points at the Guardian. Needs a registered account: the server verifies every run for the monthly ladder.", "僅限二轉角色。每層一分鐘、越來越難，怪物源源不絕：要通過每一層，必須達到最低分數，若有首領還要在時間內擊殺；否則本局結束。第 10、20、30……層持續兩分鐘，只有該區段的 MVP 出現，每 15 秒召喚 30 隻怪物：你必須及時擊殺牠。開始時選擇你某個技能的神祇（每 10 層提升一級），每層開始前從提供的普通強化卡片中選一張，一張給普通攻擊，你攜帶的每個技能各一張（傷害 +3%、HP +0.5%，就像升級一樣）；每個區段第 5 與第 10 層之後，卡片為史詩。通過第 50 層會為你所有角色解鎖 Blood Savage 染料（到造型師那裡換上）。每局只能儲存並繼續一次，從所在樓層的起點開始。塔的強化與技能用塔自己的點數向守護者購買。需要已註冊的帳號：伺服器會驗證每一局以列入每月排行榜。", "Só para personagens com segunda classe. Andares de um minuto, cada vez mais duros, com monstros que não param de surgir: para concluir cada um é preciso chegar aos pontos mínimos dele e, se tiver chefes, matá-los antes que o tempo acabe; senão, a partida acaba. Os andares 10, 20, 30... duram dois minutos e só aparece o MVP do bloco, que chama 30 monstros a cada 15 segundos: é preciso matá-lo a tempo. Ao começar você escolhe a Divindade de uma das suas habilidades (sobe um grau a cada 10 andares) e antes de cada andar escolhe uma das cartas de melhoria comum que aparecem, uma para o ataque básico e outra para cada habilidade que você leva (+3% de dano e +0,5% de HP, como ao subir de nível); depois dos andares 5 e 10 de cada bloco, as cartas são épicas. Concluir o andar 50 desbloqueia a tintura Selvagem Sangrento para todos os seus personagens (aplicada no Estilista). Uma partida pode ser salva e retomada uma só vez, do começo do andar em que você estava. As melhorias e habilidades da torre são compradas com os próprios pontos dela no Guardião. Precisa de conta registrada: o servidor verifica cada partida para o ranking mensal.", "二次職のキャラクター限定。1分ごとの階がどんどん難しくなり、モンスターは途切れず押し寄せます。各階をクリアするには最低ポイントに届き、ボスがいれば時間内に倒す必要があります。できなければランは終了です。10階、20階、30階…は2分間で、そのブロックのMVPだけが出現し、15秒ごとにモンスターを30体召喚します。時間内に倒しましょう。開始時に自分のスキル1つの神格を選び（10階ごとにランクアップ）、各階の前に提示されたコモンの強化カードを、通常攻撃用と持っている各スキル用に1枚ずつ選びます（ダメージ+3%、HP+0.5%、レベルアップと同様）。各ブロックの5階と10階の後はエピックのカードになります。50階をクリアすると全キャラクターでブラッドサベージの染料が開放されます（スタイリストで適用）。ランは一度だけ保存して、いた階の最初から再開できます。タワーの強化とスキルは、守護者のところで専用ポイントで買えます。登録済みアカウントが必要です：月間ランキングのため、サーバーがすべてのランを検証します。")) + wikiP(byLang("Los pisos 55, 60 y 65 dan el yelmo, el parche y la bufanda Blood Savage (cosméticos, en la pestaña Cosméticos del personaje).", "Floors 55, 60 and 65 give the Blood Savage helm, eyepatch and scarf (cosmetics, in the Cosmetics tab of the character).", "第 55、60、65 層會解鎖 Blood Savage 頭盔、眼罩與圍巾（外觀，在角色的「外觀」分頁換上）。", "Os andares 55, 60 e 65 dão o elmo, o tapa-olho e o cachecol Selvagem Sangrento (cosméticos, na aba Cosméticos do personagem).", "55階、60階、65階でブラッドサベージの兜、眼帯、スカーフ（キャラクターのコスチュームタブのコスチューム）が手に入ります。")) + wikiP(byLang("En los pisos que ese personaje ya tiene superados puedes acelerar la partida a x2 o x4 con el botón de velocidad del marcador (o la tecla V); mientras va acelerada, los gráficos bajan al mínimo. Al llegar a un piso que aún no has superado vuelve sola a la velocidad normal y a tus gráficos. Cuenta igual que a velocidad normal.", "On floors that character has already cleared you can speed the run up to x2 or x4 with the speed button on the scoreboard (or the V key); while it is sped up, graphics drop to the minimum. When you reach a floor you have not cleared yet it goes back to normal speed and your graphics on its own. It counts the same as at normal speed.", "在該角色已經通過的樓層，可以用計分板上的速度按鈕（或 V 鍵）把遊戲加速到 x2 或 x4；加速時畫面會降到最低。到達尚未通過的樓層時，會自動回到正常速度與你的畫面設定。計分方式與正常速度相同。", "Nos andares que esse personagem já concluiu você pode acelerar a partida para x2 ou x4 com o botão de velocidade do placar (ou a tecla V); enquanto estiver acelerada, os gráficos caem para o mínimo. Ao chegar a um andar que você ainda não concluiu, ela volta sozinha à velocidade normal e aos seus gráficos. Conta igual à velocidade normal.", "そのキャラクターがクリア済みの階では、スコアボードの速度ボタン（またはVキー）でランをx2かx4に加速できます。加速中はグラフィックが最低になります。未クリアの階に着くと、自動で通常速度とあなたのグラフィック設定に戻ります。通常速度と同じように記録されます。")))}
    ${wikiBox(byLang("Modo por pisos", "Floor-by-floor mode", "逐層模式", "Modo por andares", "1階ずつモード"), wikiP(byLang("Para subir con calma: empiezas en el piso en el que te quedaste, con tu Deity y las cartas que ya llevabas (las de skills que ya no llevas no cuentan), y sigues piso a piso como en la otra partida. Antes de entrar puedes volver a elegirlo todo: la Deity y una carta por piso hasta ese, con su calidad. Si caes, no cumples un piso o sales, la próxima vez vuelves al piso en el que estabas, con las cartas hasta el último que superaste. No da puntuación ni cuenta para el ladder, pero cada piso superado da sus puntos de la torre y cuenta para tu mejor piso: la velocidad x2/x4 de la partida por puntuación, los tintes y los cosméticos de la torre. «Empezar de nuevo» te devuelve al piso 1 sin cartas; el mejor piso, los puntos y lo desbloqueado se quedan.", "To climb at your own pace: you start on the floor where you left off, with your Deity and the cards you already had (cards for skills you no longer carry do not count), and keep going floor by floor as in the other run. Before going in you can pick everything again: the Deity and one card per floor up to that one, with its quality. If you fall, fail a floor or leave, next time you go back to the floor you were on, with the cards up to the last one you cleared. It gives no score and does not count for the ladder, but every floor you clear gives its tower points and counts toward your best floor: the x2/x4 speed of the score mode, and the tower dyes and cosmetics. «Start over» takes you back to floor 1 with no cards; your best floor, your points and everything you unlocked stay.", "讓你慢慢往上爬：從你上次停下的樓層開始，帶著你的神祇和已有的卡片（已經不攜帶的技能的卡片不算），像另一種模式一樣一層一層往上。進入前也可以全部重新選擇：神祇以及到該層為止每層一張卡片，品質照舊。倒下、沒達成某層目標或離開時，下次會回到你所在的樓層，帶著到最後通關那層為止的卡片。這個模式沒有分數，也不計入排行榜，但每通關一層都會獲得該層的塔點數，並計入你的最佳樓層：計分模式的 x2/x4 速度，以及塔的染料和外觀。「重新開始」會讓你回到第 1 層、沒有卡片；最佳樓層、點數和已解鎖的內容都會保留。", "Para subir com calma: você começa no andar onde parou, com sua Divindade e as cartas que já tinha (as de habilidades que você não leva mais não contam), e segue andar por andar como na outra partida. Antes de entrar, pode escolher tudo de novo: a Divindade e uma carta por andar até esse, com sua qualidade. Se cair, não cumprir um andar ou sair, da próxima vez volta ao andar em que estava, com as cartas até o último que concluiu. Não dá pontuação nem conta para o ranking, mas cada andar concluído dá seus pontos da torre e conta para o seu melhor andar: a velocidade x2/x4 da partida por pontuação, as tinturas e os cosméticos da torre. «Começar de novo» leva você de volta ao andar 1 sem cartas; o melhor andar, os pontos e o que você desbloqueou continuam.", "あわてずに登るためのモード：前回止まった階から、神格とすでに持っているカード（もう持っていないスキルのカードは数えません）を持って始まり、もう一方のランと同じように1階ずつ進みます。入る前にすべて選び直すこともできます：神格と、その階までの各階のカード1枚（品質はそのまま）。倒れたり、階の条件を満たせなかったり、退出したりすると、次はその階に戻り、最後にクリアした階までのカードを持っています。スコアもラダーもありませんが、クリアした階ごとに塔ポイントがもらえ、最高到達階に数えられます：スコアモードのx2/x4速度、塔の染料とコスメ。「最初からやり直す」でカードなしの1階に戻ります。最高到達階、ポイント、解放したものはそのまま残ります。")))}`,
};
const R1 = (a, e) =>
  `<div class="tabs wk-ptabs">${a.map(([t, s]) => `<button class="tab-btn${t === e ? " active" : ""}" data-pane-tab="${t}">${s}</button>`).join("")}</div>`;
const B1 = (a, e, t) => `<div class="wk-pane${a === e ? " on" : ""}" data-pane="${a}">${t}</div>`;
function Y9(el, e) {
  el.querySelectorAll("[data-pane-tab]").forEach((el2) =>
    el2.classList.toggle("active", el2.dataset.paneTab === e),
  );
  el.querySelectorAll("[data-pane]").forEach((el2) => el2.classList.toggle("on", el2.dataset.pane === e));
  return e;
}
const D1 = (el, e) =>
  el
    .querySelectorAll("[data-pane-tab]")
    .forEach((el2) => (el2.onclick = () => e(Y9(el, el2.dataset.paneTab))));
let Xd = "swordsman";
let sm = 1;
const F$ = new Map();
function Og(a) {
  var t, s;
  let e = F$.get(a);
  if (e === undefined) {
    try {
      e = ((s = (t = SKILLS[a]) == null ? undefined : t.create) == null ? undefined : s.call(t)) ?? null;
    } catch {
      e = null;
    }
    F$.set(a, e);
  }
  return e;
}
const Ol = (a) => {
  var e;
  return ((e = Og(a)) == null ? undefined : e.targetCardMax()) ?? 0;
};
function J9(a) {
  var s;
  const e = a in EQ ? EQ[a] : (((s = Og(a)) == null ? undefined : s.targetInfo()) ?? null);
  if (!e) return "";
  const t =
    e === "area"
      ? byLang(
          "todos los enemigos de su área, sin tope",
          "every enemy in its area, no cap",
          "範圍內所有敵人，無上限",
          "todos os inimigos da área, sem limite",
          "範囲内の敵すべて（上限なし）",
        )
      : e === "pierce"
        ? byLang(
            "atraviesa a todos los que encuentra a su paso, sin tope",
            "passes through every enemy in its path, no cap",
            "貫穿路徑上的所有敵人，無上限",
            "atravessa todos os inimigos no caminho, sem limite",
            "進路上の敵をすべて貫通（上限なし）",
          )
        : e.grows
          ? Ol(a) > 0
            ? byLang(
                `<b>${e.n}</b> al aprenderla; las cartas suman hasta +${Ol(a)} y los talentos, aparte`,
                `<b>${e.n}</b> when learned; cards add up to +${Ol(a)}, talents add on top`,
                `習得時 <b>${e.n}</b> 個；卡片最多 +${Ol(a)}，天賦另計`,
                `<b>${e.n}</b> ao aprender; cartas somam até +${Ol(a)} e talentos, à parte`,
                `習得時<b>${e.n}</b>、カードで最大+${Ol(a)}（タレントは別枠）`,
              )
            : byLang(
                `<b>${e.n}</b> al aprenderla; los talentos suman más (las cartas no)`,
                `<b>${e.n}</b> when learned; talents add more (cards don’t)`,
                `習得時 <b>${e.n}</b> 個；天賦可再增加（卡片不會）`,
                `<b>${e.n}</b> ao aprender; talentos somam mais (as cartas não)`,
                `習得時<b>${e.n}</b>、タレントで増加（カードでは増えません）`,
              )
          : byLang(
              `<b>${e.n}</b> (las cartas no suman más)`,
              `<b>${e.n}</b> (cards don’t add more)`,
              `<b>${e.n}</b> 個（卡片不會增加）`,
              `<b>${e.n}</b> (as cartas não somam mais)`,
              `<b>${e.n}</b>（カードでは増えません）`,
            );
  return `<div class="wk-skill-tgt">🎯 ${byLang("Objetivos", "Targets", "目標", "Alvos", "ターゲット数")}: ${t}</div>`;
}
const z$ = (a) => (XT[a.id] ?? Dp[a.id] ?? []).filter((e) => dQ(e) && Og(e));
const H$ = (a, e) => (kp_2.deityTexts(Og(a), e) ?? []).map((t) => `<li>${t}</li>`).join("");
const Q9 = {
  id: "deity",
  name: () => byLang("Deity por job", "Deity by job", "各職業神祇", "Divindade por classe", "職業ごとの神格"),
  sub: () =>
    byLang(
      "Lo que hace la Deity de cada skill",
      "What each skill’s Deity does",
      "每個技能的神祇效果",
      "O que a Divindade de cada habilidade faz",
      "各スキルの神格の効果",
    ),
  face: () => imgTag(itemIconUrl(1530)),
  render: () => {
    var n;
    const a = Gs([...BASE_JOBS, ...SECOND_JOBS]).filter((o) => o.key !== "dancer" && z$(o.job).length);
    if (!a.some((o) => o.key === Xd)) {
      Xd = ((n = a[0]) == null ? undefined : n.key) ?? "";
    }
    const e = Object.values(POTIONS).filter((value) => value.slot === "deity"),
      t = a
        .map((o) => {
          const job = o.job,
            r = z$(job)
              .map(
                (c) =>
                  `<div class="wk-deity-sk"><div class="wk-deity-hd">${imgTag(lo(SKILLS[c].icon))}<b>${SKILLS[c].name} Deity</b></div><ul data-dsk="${c}">${H$(c, sm)}</ul></div>`,
              )
              .join(""),
            l = job.base
              ? wikiP(
                  byLang(
                    `Además, todas las Deity del ${jobInfo(job.base).name}: el ${o.name} conserva sus skills.`,
                    `Plus every ${jobInfo(job.base).name} Deity: the ${o.name} keeps those skills.`,
                    `另外還有${jobInfo(job.base).name}的所有神祇：${o.name}保留那些技能。`,
                    `Além disso, todas as Divindades do ${jobInfo(job.base).name}: o ${o.name} mantém as habilidades dele.`,
                    `さらに${jobInfo(job.base).name}の神格もすべて：${o.name}はそれらのスキルを引き継ぎます。`,
                  ),
                )
              : "";
          return B1(
            o.key,
            Xd,
            wikiBox(
              `${imgTag(o.icon, "wk-inline-ic")} ${o.name}${job.rank === 2 ? " " + Gf() : ""}`,
              `<div class="wk-deity-list">${r}</div>${l}`,
            ),
          );
        })
        .join(""),
      s = (o) => (o.job.nameF ? `${o.job.name} / ${o.job.nameF}` : o.name);
    return `${wikiBanner(byLang("Deity", "Deity", "神祇", "Divindade", "神格"), byLang("Se elige a Nv 20: transforma una skill", "Picked at Lv 20: it transforms a skill", "於 Lv 20 選擇：改造一個技能", "Escolhida no Nv 20: transforma uma habilidade", "Lv 20 で選択：スキルを変化させる"), byLang("Partida", "Run", "本局", "Partida", "ラン"), { art: xs("prt_castle"), tone: "wk-tone-violet" })}
      ${wikiBox(byLang("Cómo funcionan", "How they work", "運作方式", "Como funcionam", "仕組み"), wikiP(byLang("Al llegar a Nv 20 en un stage eliges la Deity de una de tus skills (todas las que llevas). Entra con rango 1 y sube un rango cada 10 niveles (Nv 30, 40, 50…), sin tope: los números de abajo crecen con él. Ya no sale en los cofres; su hueco es aparte del de los Artefactos. En la Endless Tower eliges una al empezar y sube un rango cada 10 pisos.", "When you reach Lv 20 in a stage you pick the Deity of one of your skills (any you carry). It starts at rank 1 and goes up a rank every 10 levels (Lv 30, 40, 50…), with no cap: the numbers below grow with it. It no longer comes from chests; its slot is separate from the Artifacts. In the Endless Tower you pick one at the start and it goes up a rank every 10 floors.", "在關卡中達到 Lv 20 時，你可以為一個技能選擇神祇（任何你攜帶的技能）。它從 1 級開始，每 10 級提升一級（Lv 30、40、50…），沒有上限：下方的數字會隨之成長。它不再從寶箱出現；它的欄位與神器分開。在無盡之塔中，你會在開始時選一個，每 10 層提升一級。", "Ao chegar ao Nv 20 em um estágio, você escolhe a Divindade de uma das suas habilidades (qualquer uma que leve). Ela começa no grau 1 e sobe um grau a cada 10 níveis (Nv 30, 40, 50…), sem limite: os números abaixo crescem com ela. Não sai mais dos baús; o espaço dela é separado do dos Artefatos. Na Torre sem Fim você escolhe uma ao começar e ela sobe um grau a cada 10 andares.", "ステージでLv 20に到達すると、持っているスキルから1つ選んで神格を得ます。ランク1から始まり、10レベルごと（Lv 30、40、50…）に上限なくランクが上がり、下の数値も伸びます。宝箱からはもう出ず、スロットは神器とは別です。エンドレスタワーでは開始時に1つ選び、10階ごとにランクが上がります。")) + vs("wk-deity-rank", byLang("Rango", "Rank", "等級", "Faixa", "ランク"), 1, 10, sm))}
      ${wikiBox(`${byLang("Artefactos", "Artifacts", "神器", "Artefatos", "神器")} <span class="wk-count">${e.length}</span>`, `<div class="wk-items">${e.map((o) => `<div class="wk-item">${imgTag(itemIconUrl(o.icon))}<div><b>${translate(o.name)}</b><small>${o.text(o.range[0])} → ${o.text(o.range[1])}</small></div></div>`).join("")}</div>` + wikiP(byLang("Salen en los cofres, en su propio hueco. Valen para cualquier job. Cada refinado suma otra tirada.", "They come from chests, in their own slot. They work for any job. Each refine adds another roll.", "從寶箱取得，放在自己的欄位。任何職業都適用。每次精煉再加一次數值。", "Saem dos baús, no próprio espaço. Valem para qualquer classe. Cada refino soma outro sorteio.", "宝箱から出て、専用スロットに入ります。どの職業でも有効です。精錬するたびに効果が1つ追加されます。")))}
      ${R1(
        a.map((o) => [o.key, `${imgTag(o.icon, "wk-tab-ic")}${s(o)}`]),
        Xd,
      )}
      ${t}`;
  },
  bind: (el) => {
    D1(el, (s) => (Xd = s));
    const el2 = el.querySelector("#wk-deity-rank"),
      el3 = el.querySelector("#wk-deity-rank-v");
    el2.oninput = () => {
      sm = +el2.value;
      el3.textContent = el2.value;
      el.querySelectorAll("[data-dsk]").forEach((el4) => (el4.innerHTML = H$(el4.dataset.dsk, sm)));
    };
  },
};

export { B1, B9, D1, F9, G9, H9, I9, K9, N9, O9, Q9, R1, R9, U9, V9, W9, X9, q9, z9 };
