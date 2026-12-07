// Franja de alertas en la página principal: con la fecha de hoy del
// navegador, muestra si hay inscripciones que cierran pronto o abiertas
// ahora; si no hay ninguna, la franja queda oculta.
import { agruparAlertas, type EntradaCalendario } from "../lib/alertas";
import { esc } from "../lib/formato";

const datosEl = document.getElementById("datos-franja") as HTMLScriptElement | null;
const franja = document.getElementById("franja-alertas") as HTMLElement | null;
if (datosEl && franja) {
  const entradas = JSON.parse(datosEl.textContent ?? "[]") as EntradaCalendario[];
  const grupos = agruparAlertas(entradas, new Date());
  const nPronto = grupos.cierranPronto.length;
  const nAbiertas = grupos.abiertas.length;
  if (nPronto > 0) {
    franja.innerHTML =
      `<p><b>${nPronto === 1 ? "1 inscripción cierra" : `${nPronto} inscripciones cierran`} en los próximos 7 días.</b> ` +
      `No te quedes por fuera: revisa las fechas y sigue a tu universidad. <a href="/calendario"><b>Ver las alertas <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p>`;
    franja.hidden = false;
  } else if (nAbiertas > 0) {
    franja.innerHTML =
      `<p><b>${nAbiertas === 1 ? "1 inscripción abierta ahora" : `${nAbiertas} inscripciones abiertas ahora`}.</b> ` +
      `Revisa las fechas y sigue a tu universidad para que no se te pase. <a href="/calendario"><b>Ver el calendario <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p>`;
    franja.hidden = false;
  }
}
