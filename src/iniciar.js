import { LV, loader } from "./jogo.js";
import { translate } from "./i18n/traducao.js";

LV().catch((a) => {
  console.error(a);
  if (loader != null) {
    loader.fail(translate("No se pudo cargar el juego. Pulsa para reintentar."));
  }
});
