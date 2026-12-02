import { maxJobLevel, vg } from "../conta/conta-e-personagens.js";
import { Xs } from "./minimapa.js";
import { fC, xR } from "./painel-de-dano.js";
import { byId, hidePanel, npcDialog, od, showPanel } from "./escolha-de-cartas.js";
import { WY, YY, fullItemName, itemIconUrl, itemName } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { QUALITIES, qualityColor } from "../itens/qualidades.js";
import { XJ } from "../itens/afixos.js";
import { MAX_BASE_LEVEL } from "../talentos/arvores.js";
import { NQ, VQ } from "../talentos/regras.js";

function DC(a, e, t, s, n, o = null) {
  byId("go-title").textContent = translate(e ? "¡Has sobrevivido!" : "Has muerto");
  const i = Math.floor(a.time),
    r = a.runLoot
      .map(
        (f) =>
          `<img class="q${f.quality}" src="${itemIconUrl(f.id)}" title="${WY(f.id, XJ(f.affixes))} (${QUALITIES[f.quality].name})">`,
      )
      .join(""),
    l = a.runCards
      .map((runCard) => `<img class="cardimg" src="${YY(runCard)}" title="${fullItemName(runCard)}">`)
      .join(""),
    c = (f, g, y, p = false) =>
      `<div class="bar exp${p ? " job" : ""}" style="margin:4px 0"><div style="width:${y ? 100 : (f / g) * 100}%"></div></div>`,
    u = t
      ? `${translate("EXP base")}: <b>+${t.exp}</b> · Base Lv <b>${s.level}</b><br>${t.levelsGained > 0 ? `<span class="levelup-msg">${translate("¡Subes a Base Lv {lv}!", { lv: t.newLevel })} ${translate("+{n} puntos de estado", { n: t.statPoints })}</span><br>` : ""}${c(s.exp, NQ(s.level), s.level >= MAX_BASE_LEVEL)}${translate("EXP de job")}: <b>+${t.jobExp}</b> · Job Lv <b>${vg(s)}</b><br>${t.jobLevelsGained > 0 ? `<span class="levelup-msg">${translate("¡Subes a Job Lv {lv}!", { lv: t.newJobLevel })} ${translate(t.talentPoints > 1 ? "+{n} puntos de talento" : "+{n} punto de talento", { n: t.talentPoints })}</span><br>` : ""}${s.promotion ? c(0, 1, false, true) : c(s.jobExp, VQ(s.jobLevel), s.jobLevel >= maxJobLevel(s.job), true)}`
      : "",
    h = (f, g, y = "") =>
      `<section class="go-box"><div class="go-box-title"><span>${f}</span>${y}</div>${g}</section>`,
    m = (f, g) => `<div class="go-chip"><span>${f}</span><b>${g}</b></div>`;
  byId("go-stats").innerHTML =
    h(
      translate("Partida"),
      `<div class="go-chips">${m("Job", a.jobLabel || a.classDef.name)}${m(translate("Tiempo"), `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`)}${m(translate("Nv en partida"), a.level)}${m(translate("Monstruos"), a.kills)}${m(translate("Jefes"), a.bossKills)}</div>`,
    ) +
    (u ? h(translate("Experiencia"), `<div class="go-exp">${u}</div>`) : "") +
    (o
      ? h(
          translate(o === "group" ? "Botín del grupo" : "Botín obtenido"),
          `<div id="go-server-loot" class="go-loot-wait${o === "group" ? " group" : ""}"><p class="go-loot-note">${translate("Repartiendo el botín…")}</p></div>`,
        )
      : r || l
        ? `<div class="go-loot">${r ? h(translate("Botín obtenido"), `<div class="go-items">${r}</div>`) : ""}${l ? h(translate("Cartas obtenidas"), `<div class="go-cards">${l}</div>`) : ""}</div>`
        : "") +
    h(
      translate("Daño de la partida"),
      `<div class="dps-list go-dps">${fC(a, true)}</div>`,
      `<b>${xR(a)}</b>`,
    );
  byId("btn-restart").onclick = () => {
    hidePanel("gameover");
    n();
  };
  showPanel("gameover");
}
function g4(a) {
  var n;
  const e = (o) => o.replace(/[&<>"]/g, (i) => `&#${i.charCodeAt(0)};`),
    t = [];
  for (const { granted } of a) {
    for (const i of granted.gear)
      t.push(
        `<li style="color:${qualityColor(i.quality)}">${e(((n = QUALITIES[i.quality]) == null ? undefined : n.name) ?? "")}: ${e(itemName(i.itemId))}</li>`,
      );
    for (const card of granted.cards) t.push(`<li>${e(fullItemName(card))}</li>`);
    for (const egg of granted.eggs) t.push(`<li>${e(itemName(egg))}</li>`);
    for (const i of granted.balls ?? []) {
      if (Xs[i]) {
        t.push(`<li>${e(translate(Xs[i]))}</li>`);
      }
    }
  }
  if (!t.length) return;
  npcDialog(
    translate("Tu última partida"),
    `<p>${translate("Esta partida no se pudo cobrar al terminar. Ya está en tu cuenta:")}</p><ul class="pending-loot">${t.join("")}</ul>`,
    [{ label: translate("Aceptar"), primary: true }],
  );
  const npcDialogEl = document.getElementById("npc-dialog");
  if (npcDialogEl != null) {
    npcDialogEl.classList.add("over-splash");
  }
  od().then(() => (npcDialogEl == null ? undefined : npcDialogEl.classList.remove("over-splash")));
}

export { DC, g4 };
