// Cableado de "¿Dónde puedo estudiar esta carrera?": al elegir una
// carrera en el selector, muestra las universidades con dato publicado
// para ella (índice inverso de src/lib/donde-estudiar.ts, en el JSON
// de la página). Acepta ?carrera= en la URL para enlazar directo.
// Textos en el idioma de la página (<html lang>); mecanismo, corte y
// nota pasan por lp() (el mecanismo global se reconoce por su valor
// en español y se traduce con el diccionario).
import type { OfertaCarrera } from "../lib/donde-estudiar";
import { t, lp, idiomaPagina } from "../lib/i18n";

const lang = idiomaPagina();

const datosEl = document.getElementById("datos-donde") as HTMLElement;
const indice = JSON.parse(datosEl.textContent || "{}") as Record<string, OfertaCarrera[]>;
const select = document.getElementById("carreraDonde") as HTMLSelectElement;
const resultado = document.getElementById("resultadoDonde") as HTMLElement;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** "Corte global ICFES (0–500)" es un valor fijo del lib en español:
 * se traduce con el diccionario; los demás mecanismos pasan por lp(). */
function mecanismoTraducido(o: OfertaCarrera): string {
  if (o.mecanismo.startsWith("Corte global")) return t("donde.res.mecanismoGlobal", lang);
  return lp(o, "mecanismo", lang);
}

function mostrar() {
  const carrera = select.value;
  if (!carrera || !indice[carrera]) {
    resultado.innerHTML =
      '<p class="texto-muted">' + esc(t("donde.inicial", lang)) + "</p>";
    return;
  }
  const ofertas = indice[carrera];
  let html =
    '<div class="grupo-resultados"><h3>' +
    esc(carrera) +
    " — " +
    ofertas.length +
    (ofertas.length === 1
      ? esc(t("donde.res.uni1", lang)) + "</h3>"
      : esc(t("donde.res.uniN", lang)) + "</h3>");
  for (const o of ofertas) {
    const esGlobal = o.mecanismo.startsWith("Corte global");
    html +=
      '<div class="opcion"><div><h4>' +
      esc(o.universidad) +
      "</h4><p><b>" +
      esc(o.ciudad) +
      "</b>" +
      (o.tipo ? " · " + esc(t(o.tipo === "Pública" ? "uniitem.sector.publica" : "uniitem.sector.privada", lang)) : "") +
      " · " +
      esc(mecanismoTraducido(o)) +
      "</p>" +
      (o.nota ? "<p>" + esc(lp(o, "nota", lang)) + "</p>" : "") +
      '<p class="fuente-corte">' +
      esc(o.fuente
        ? t("donde.res.fuente", lang, { periodo: o.periodo, fuente: o.fuente })
        : t("donde.res.fuenteSin", lang, { periodo: o.periodo })) +
      "</p></div>" +
      '<div class="corte"><b>' +
      esc(lp(o, "corte", lang)) +
      "</b><span>" +
      esc(esGlobal ? t("donde.res.corteGlobal", lang) : t("donde.res.corteEscala", lang)) +
      "</span></div></div>";
  }
  html += "</div>";
  resultado.innerHTML = html;
}

select.addEventListener("change", mostrar);
const inicial = new URLSearchParams(window.location.search).get("carrera");
if (inicial && indice[inicial]) {
  select.value = inicial;
}
mostrar();
