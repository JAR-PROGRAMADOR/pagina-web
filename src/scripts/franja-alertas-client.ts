// Franja de alertas en la página principal: con la fecha de hoy del
// navegador, muestra si hay inscripciones que cierran pronto o abiertas
// ahora; si no hay ninguna, la franja queda oculta.
import { agruparAlertas, type EntradaCalendario } from "../lib/alertas";
import { t, idiomaPagina, localizar } from "../lib/i18n";

const datosEl = document.getElementById("datos-franja") as HTMLScriptElement | null;
const franja = document.getElementById("franja-alertas") as HTMLElement | null;
if (datosEl && franja) {
  const lang = idiomaPagina();
  const entradas = JSON.parse(datosEl.textContent ?? "[]") as EntradaCalendario[];
  const grupos = agruparAlertas(entradas, new Date());
  const nPronto = grupos.cierranPronto.length;
  const nAbiertas = grupos.abiertas.length;
  const hrefCal = localizar("/calendario", lang);
  if (nPronto > 0) {
    franja.innerHTML =
      `<p><b>${nPronto === 1 ? t("cal.franja.cierran1", lang) : t("cal.franja.cierranN", lang, { n: nPronto })}</b> ` +
      `${t("cal.franja.cierranTexto", lang)} <a href="${hrefCal}"><b>${t("cal.franja.verAlertas", lang)} <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p>`;
    franja.hidden = false;
  } else if (nAbiertas > 0) {
    franja.innerHTML =
      `<p><b>${nAbiertas === 1 ? t("cal.franja.abierta1", lang) : t("cal.franja.abiertaN", lang, { n: nAbiertas })}</b> ` +
      `${t("cal.franja.abiertaTexto", lang)} <a href="${hrefCal}"><b>${t("cal.franja.verCalendario", lang)} <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p>`;
    franja.hidden = false;
  }
}
