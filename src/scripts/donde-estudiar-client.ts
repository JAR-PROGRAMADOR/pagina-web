// Cableado de "¿Dónde puedo estudiar esta carrera?": al elegir una
// carrera en el selector, muestra las universidades con dato publicado
// para ella (índice inverso de src/lib/donde-estudiar.ts, en el JSON
// de la página). Acepta ?carrera= en la URL para enlazar directo.
import type { OfertaCarrera } from "../lib/donde-estudiar";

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

function mostrar() {
  const carrera = select.value;
  if (!carrera || !indice[carrera]) {
    resultado.innerHTML =
      '<p class="texto-muted">Elige una carrera arriba para ver dónde se ofrece con dato publicado.</p>';
    return;
  }
  const ofertas = indice[carrera];
  let html =
    '<div class="grupo-resultados"><h3>' +
    esc(carrera) +
    " — " +
    ofertas.length +
    (ofertas.length === 1
      ? " universidad con dato publicado</h3>"
      : " universidades con dato publicado</h3>");
  for (const o of ofertas) {
    const esGlobal = o.mecanismo.startsWith("Corte global");
    html +=
      '<div class="opcion"><div><h4>' +
      esc(o.universidad) +
      "</h4><p><b>" +
      esc(o.ciudad) +
      "</b>" +
      (o.tipo ? " · " + esc(o.tipo) : "") +
      " · " +
      esc(o.mecanismo) +
      "</p>" +
      (o.nota ? "<p>" + esc(o.nota) + "</p>" : "") +
      '<p class="fuente-corte">Corte ' +
      esc(o.periodo) +
      (o.fuente ? " · Fuente: " + esc(o.fuente) : "") +
      "</p></div>" +
      '<div class="corte"><b>' +
      esc(o.corte) +
      "</b><span>" +
      (esGlobal ? "puntaje de corte" : "corte en su escala") +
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
