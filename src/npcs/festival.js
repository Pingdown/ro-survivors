import { loadAccount } from "../conta/conta-e-personagens.js";
import { BALLS, BALL_FRAGMENTS, FESTIVAL_CONFIG, Fc, Xs, ballCosmetics, ku } from "../interface/minimapa.js";
import { hidePanel, showPanel } from "../interface/escolha-de-cartas.js";
import { ll, tn } from "../partida/botim-do-grupo.js";
import { WY, YY, audio, fullItemName, itemIconUrl, itemName } from "../motor/recursos.js";
import { translate } from "../i18n/traducao.js";
import { STAGE_SCRIPTS, ownedCosmetics } from "../dados/fases-e-save.js";
import { QUALITIES, qualityColor } from "../itens/qualidades.js";
import { XJ } from "../itens/afixos.js";

const em = 9;
const byId = (a) => document.getElementById(a);
const escapeHtml = (a) =>
  a.replace(/[&<>"]/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e]);
const q0 = (a, e = "") => `<img class="gc-orb${e}" src="${itemIconUrl(Fc[a])}" alt="">`;
function openFestival(a, e, t = "gacha") {
  const s = () => {
    const materials = loadAccount().materials;
    return [
      materials[BALL_FRAGMENTS[0]] ?? 0,
      materials[BALL_FRAGMENTS[1]] ?? 0,
      materials[BALL_FRAGMENTS[2]] ?? 0,
    ];
  };
  let n = { balls: [0, 0, 0], frags: s(), incense: 0 },
    o = false;
  byId("fe-reveal").innerHTML = "";
  byId("fe-reveal").onclick = () => {
    if (!i) {
      byId("fe-reveal").innerHTML = "";
    }
  };
  let i = false,
    r = "",
    l = -1;
  const c = () => {
      const z = escapeHtml(translate("Fragmentos: con ellos se craftea incienso")),
        Y = BALLS.map(
          (A) =>
            `<span class="fe-frag" title="${z}"><img src="${itemIconUrl(BALL_FRAGMENTS[A])}" alt="">${n.frags[A]}</span>`,
        ).join(""),
        G = `<span class="fe-frag" title="${escapeHtml(translate("Incienso"))}"><img src="${itemIconUrl(ku)}" alt="">${n.incense}</span>`,
        O = BALLS.map(
          (A) =>
            `<div class="fe-cur" title="${escapeHtml(translate(Xs[A]))}">${q0(A, " small")}<b>${n.balls[A]}</b></div>`,
        ).join("");
      byId("fe-bar").innerHTML =
        `<div class="fe-frags">${Y}<i class="fe-sep"></i>${G}</div><i class="fe-sep"></i>${O}`;
      u();
    },
    u = () => {
      const festivalIncEl = byId("festival-inc");
      if ((festivalIncEl.classList.toggle("hidden", !a), !a)) return;
      if (o && !n.incense && a.lit()) {
        a.light(false);
      }
      const Y = a.lit();
      festivalIncEl.classList.toggle("on", Y);
      festivalIncEl.classList.toggle("off", !n.incense);
      festivalIncEl.innerHTML = `<input type="checkbox" id="festival-inc-cb"${Y ? " checked" : ""}${n.incense ? "" : " disabled"}><img src="${itemIconUrl(ku)}" alt=""><span>${translate("Encender incienso")} <b>${n.incense}</b></span>`;
      byId("festival-inc-cb").onchange = (G) => {
        a.light(G.target.checked && n.incense > 0);
        u();
      };
    },
    h = (z) => {
      const Y = n.balls[z],
        G = !i && !!a;
      return `<div class="gc-ball">
      ${q0(z, l === z ? " shake" : "")}
      <div class="gc-ball-info"><b>${translate(Xs[z])}</b></div>
      <div class="gc-ball-btns">
        <button class="ro-btn small${Y ? " primary" : ""}" data-open="${z}" data-n="1"${Y && G ? "" : " disabled"}>${translate("Abrir")}</button>
        <button class="ro-btn small${Y >= em ? " primary" : ""}" data-open="${z}" data-n="${em}"${Y >= em && G ? "" : " disabled"}>×${em}</button>
      </div>
    </div>`;
    },
    m = () => {
      byId("fe-gacha").innerHTML = `<div class="gc-balls">${BALLS.map(h).join("")}</div>
      <div class="gc-result">${r || `<span class="fe-hint">${translate("Cada bola da un cosmético de su colección y, muy pocas veces, la carta de un jefe del Festival. Un cosmético repetido da un fragmento de esa bola, que sirve para craftear incienso.")}</span>`}</div>`;
      byId("fe-gacha")
        .querySelectorAll("[data-open]")
        .forEach((el) => {
          el.onclick = () => void D(Number(el.dataset.open), Number(el.dataset.n) || 1);
        });
    };
  let f = "";
  const g = () => {
      var A, _;
      const z = !i && !!a,
        Y = BALLS.map((F) => {
          const V = FESTIVAL_CONFIG.incense[F],
            J = n.frags[F],
            ne = Math.floor(J / V);
          return `<div class="gc-ball">
        <img class="gc-orb" src="${itemIconUrl(BALL_FRAGMENTS[F])}" alt="">
        <div class="gc-ball-info"><b>${translate("{n} fragmentos", { n: V })}</b><small>${translate(Xs[F])} · ${translate("Tienes {n}", { n: J })}</small></div>
        <div class="gc-ball-btns">
          <button class="ro-btn small fe-frag-btn${ne ? " primary" : ""}" data-craft="${F}" data-n="1"${ne && z ? "" : " disabled"}><img src="${itemIconUrl(ku)}" alt="">${translate("Craftear")}</button>
          <button class="ro-btn small${ne > 1 ? " primary" : ""}" data-craft="${F}" data-n="${ne}"${ne > 1 && z ? "" : " disabled"}>×${Math.max(ne, 2)}</button>
        </div>
      </div>`;
        }).join(""),
        G = (F) => `${(Math.round(F * 1e3) / 10).toLocaleString(translate("es-ES"))} %`,
        O = translate(
          "Enciende el incienso con el check de encima de Jugar: se gasta uno al entrar y Evil Snake Lord sale en el {p} de las partidas (sin incienso, en el {q}). En grupo basta con el de uno.",
          {
            p: G(FESTIVAL_CONFIG.incenseChance),
            q: G(
              ((_ = (A = STAGE_SCRIPTS.louyang) == null ? undefined : A.rare) == null
                ? undefined
                : _.chance) ?? 0,
            ),
          },
        );
      byId("fe-inc").innerHTML =
        `<div class="gc-balls">${Y}</div><div class="gc-result">${f || `<span class="fe-hint">${O}</span>`}</div>`;
      byId("fe-inc")
        .querySelectorAll("[data-craft]")
        .forEach((el) => {
          el.onclick = () => void y(Number(el.dataset.craft), Number(el.dataset.n) || 1);
        });
    },
    y = async (z, Y) => {
      if (!(!a || i)) {
        i = true;
        g();
        try {
          const G = await a.craft(z, Y);
          n = { ...n, incense: G.incense, frags: G.frags };
          f = `<span class="fe-hint">${translate("+{n} incienso", { n: Y })}</span>`;
          audio.ui("ef_blessing", 0.45);
        } catch (err) {
          f = `<span class="err">${escapeHtml(err.message)}</span>`;
        }
        i = false;
        c();
        g();
      }
    },
    p = () => {
      const z = ownedCosmetics();
      byId("fe-col").innerHTML = BALLS.map((G) => {
        const O = ballCosmetics(G),
          len = O.filter((F) => z.has(F)).length,
          _ = O.map(
            (F) =>
              `<span class="gc-cos${z.has(F) ? " own" : ""}" data-cos="${F}" tabindex="0"><img src="${itemIconUrl(F)}" alt=""></span>`,
          ).join("");
        return `<div class="fe-col-ball"><div class="gc-col-head">${q0(G, " small")}<b>${translate(Xs[G])}</b><span>${translate("Colección {n}/{max}", { n: len, max: O.length })}</span></div><div class="gc-cos-grid">${_}</div></div>`;
      }).join("");
      const Y = `<div class="muted">${translate("Conseguido")}</div>`;
      tn(byId("fe-col"), "[data-cos]", (el) => {
        const O = el.classList.contains("own") ? Y : "",
          A = Number(el.dataset.cos);
        return `<div class="tip-item"><img class="tip-icon" src="${itemIconUrl(A)}" alt=""><div><b>${escapeHtml(itemName(A))}</b>${O}</div></div>`;
      });
    },
    b = 28,
    v = 3,
    x = 2,
    k = 0.18,
    M = (z, Y, G, O) => {
      const A = ballCosmetics(Y),
        _ = [];
      for (let Me = 0; Me < b - 1; Me++) {
        let fe = Me % 4 === 3 ? Fc[Y] : A[Math.floor(Math.random() * A.length)];
        if (fe === _[Me - 1]) {
          fe = A[(A.indexOf(fe) + 1) % A.length];
        }
        _.push(fe);
      }
      const itemId = z.kind === "gear" ? z.gear.itemId : z.id;
      _.push(itemId);
      for (let Me = 0; Me < 2; Me++) _.push(A[Math.floor(Math.random() * A.length)]);
      const quality = z.kind === "gear" ? z.gear.quality : -1,
        J = z.kind === "cosmetic" ? (z.dup ? " dup" : " new") : z.kind === "card" ? " card" : ` q${quality}`,
        ne =
          z.kind === "cosmetic"
            ? itemName(z.id)
            : z.kind === "card"
              ? fullItemName(z.id)
              : WY(z.gear.itemId, XJ(z.gear.affixes)),
        oe =
          z.kind === "cosmetic"
            ? z.dup
              ? translate("Repetido: +1 fragmento")
              : translate("¡Cosmético nuevo!")
            : z.kind === "card"
              ? translate("¡Carta!")
              : translate(QUALITIES[quality].name),
        Ie =
          z.kind === "gear" && quality > 0
            ? qualityColor(quality)
            : z.kind === "cosmetic" && !z.dup
              ? "#e2b23c"
              : z.kind === "card"
                ? "#ff5fa2"
                : "",
        rt = O ? G * k : 0;
      return `<div class="fe-slot${J}" style="--spin:${O ? x : v}s;--delay:${rt}s;--reel:${b - 1}${Ie ? `;--glow:${Ie}` : ""}">
      <div class="fe-reelbox"><div class="fe-reel"><div class="fe-strip">${_.map((Me, fe) => `<img src="${z.kind === "card" && fe === b - 1 ? YY(Me) : itemIconUrl(Me)}" alt="">`).join("")}</div></div>${z.kind === "cosmetic" && z.dup ? E(itemId, Y) : ""}</div>
      <b>${escapeHtml(ne)}</b><small>${escapeHtml(oe)}</small>${(z.kind === "cosmetic" && !z.dup) || z.kind === "card" ? "<i>★</i>" : ""}
    </div>`;
    },
    E = (z, Y) => {
      const G = itemIconUrl(z);
      return `<span class="fe-break" aria-hidden="true">${[0, 1, 2, 3].map((O) => `<img class="fe-shard s${O}" src="${G}" alt="">`).join("")}<img class="fe-gem" src="${itemIconUrl(BALL_FRAGMENTS[Y])}" alt=""></span>`;
    },
    $ = (z, Y) => {
      byId("fe-reveal").innerHTML =
        `<div class="fe-slots${z.length > 1 ? " multi" : ""}">${z.map((G, O) => M(G, Y, O, z.length > 1)).join("")}</div><small class="fe-tap" style="--done:${C(z.length) / 1e3}s">${translate("Toca para cerrar")}</small>`;
    },
    C = (z) => (z > 1 ? (x + k * (z - 1)) * 1e3 : v * 1e3),
    L = [],
    T = (z, Y) => L.push(window.setTimeout(Y, z)),
    q = () => {
      for (const z of L) window.clearTimeout(z);
      L.length = 0;
    },
    j = 0.45,
    N = (z) => {
      const len = z.length,
        G = C(len) * 0.9,
        O = b - 1;
      for (let A = 1; A <= O; A++) T(G * (1 - Math.cbrt(1 - A / O)), () => audio.ui("gc_roulette", 0.35));
      for (let A = 0; A < len; A++) {
        const _ = len > 1 ? x + k * A : v;
        T((_ * 1e3) | 0, () => audio.ui("ef_coin", 0.5));
        const F = z[A];
        if (F.kind === "cosmetic" && F.dup) {
          T(((_ + j) * 1e3) | 0, () => audio.ui("peco_egg_crash", 0.45));
        }
      }
    },
    D = async (z, Y = 1) => {
      if (!(!a || i)) {
        i = true;
        l = z;
        byId("fe-reveal").innerHTML = "";
        m();
        try {
          const [G] = await Promise.all([a.roll(z, Y), new Promise((A) => window.setTimeout(A, 600))]);
          n = { ...n, balls: G.balls, frags: G.frags };
          l = -1;
          c();
          $(G.got, z);
          N(G.got);
          m();
          r = "";
          await new Promise((A) => window.setTimeout(A, C(G.got.length)));
          if (
            G.got.some((A) => (A.kind === "cosmetic" && !A.dup) || (A.kind === "gear" && A.gear.quality >= 3))
          ) {
            audio.play("ef_angelus", 0.4);
          } else {
            audio.ui("ef_blessing", 0.45);
          }
        } catch (err) {
          r = `<span class="err">${escapeHtml(err.message)}</span>`;
        }
        i = false;
        l = -1;
        c();
        m();
      }
    },
    R = (z) => {
      t = z;
      ll();
      document
        .querySelectorAll("#festival .tab-btn")
        .forEach((el) => el.classList.toggle("active", el.dataset.fe === z));
      for (const Y of ["gacha", "col", "inc"]) byId(`fe-${Y}`).classList.toggle("hidden", Y !== z);
      c();
      if (z === "gacha") {
        m();
      } else {
        if (z === "inc") {
          g();
        } else {
          p();
        }
      }
    };
  document.querySelectorAll("#festival .tab-btn").forEach((el) => {
    el.onclick = () => R(el.dataset.fe);
  });
  const B = () => {
      window.removeEventListener("keydown", U);
      q();
      ll();
      hidePanel("festival");
    },
    U = (z) => {
      if (z.key === "Escape") {
        B();
      }
    };
  window.addEventListener("keydown", U);
  byId("festival-close").onclick = B;
  byId("festival-play").onclick = () => {
    B();
    e();
  };
  R(t);
  showPanel("festival");
  audio.ui("gc_roulette", 0);
  audio.ui("ef_coin", 0);
  if (a) {
    a.info()
      .then((z) => {
        n = { balls: z.balls, frags: s(), incense: z.incense ?? 0 };
        o = true;
        R(t);
      })
      .catch(() => {});
  }
}
function S9(a, e) {
  var t;
  return !e || !((t = STAGE_SCRIPTS[a]) != null && t.rare)
    ? ""
    : (e
        .info()
        .then((s) => {
          const tripIncEl = document.getElementById("trip-inc");
          if (!tripIncEl) return;
          const incense = s.incense ?? 0;
          if (!incense && e.lit()) {
            e.light(false);
          }
          const i = () => {
            const r = e.lit();
            tripIncEl.classList.toggle("on", r);
            tripIncEl.classList.toggle("off", !incense);
            tripIncEl.innerHTML = `<input type="checkbox"${r ? " checked" : ""}${incense ? "" : " disabled"}><img src="${itemIconUrl(ku)}" alt=""><span>${translate("Encender incienso")} <b>${incense}</b></span>`;
            tripIncEl.firstElementChild.onchange = (l) => {
              e.light(l.target.checked && incense > 0);
              i();
            };
          };
          i();
        })
        .catch(() => {
          var s;
          return (s = document.getElementById("trip-inc")) == null ? undefined : s.remove();
        }),
      `<br><label class="fe-inc trip-inc off" id="trip-inc"><input type="checkbox" disabled><img src="${itemIconUrl(ku)}" alt=""><span>${translate("Encender incienso")} <b>…</b></span></label>`);
}

export { S9, openFestival };
