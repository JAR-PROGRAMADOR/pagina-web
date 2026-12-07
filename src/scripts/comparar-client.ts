// Cableado de "Comparar carreras": lee 2 o 3 carreras elegidas y
// dibuja una tabla comparativa con SOLO datos ya verificados
// (src/data/carreras.ts + src/data/cortes.ts, en el JSON de la página):
// área, rango referencial y cortes exactos con universidad y periodo.
// Sin corte publicado se muestra "sin corte publicado". No se agregan
// duración ni costos (no están verificados por carrera).
import type { CarreraCatalogo } from "../data/carreras";
import type { Corte } from "../data/cortes";

const datosEl = document.getElementById("datos-comparar") as HTMLElement;
const datos = JSON.parse(datosEl.textContent || "{}") as {
  carreras: CarreraCatalogo[];
  cortes: Record<string, Corte[]>;
};
const carreras = datos.carreras || [];
const cortes = datos.cortes || {};

const sel1 = document.getElementById("compCarrera1") as HTMLSelectElement;
const sel2 = document.getElementById("compCarrera2") as HTMLSelectElement;
const sel3 = document.getElementById("compCarrera3") as HTMLSelectElement;
const boton = document.getElementById("btnComparar") as HTMLButtonElement;
const error = document.getElementById("errorComparar") as HTMLElement;
const resultado = document.getElementById("resultadoComparar") as HTMLElement;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function comparar() {
  error.classList.add("oculto");
  resultado.innerHTML = "";
  const elegidas = [sel1.value, sel2.value, sel3.value].filter((v) => v !== "");
  if (elegidas.length < 2) {
    error.textContent = "Elige al menos 2 carreras para comparar.";
    error.classList.remove("oculto");
    return;
  }
  if (new Set(elegidas).size !== elegidas.length) {
    error.textContent = "Elige carreras distintas para comparar.";
    error.classList.remove("oculto");
    return;
  }
  const filas = elegidas.map((nombre) => ({
    nombre,
    catalogo: carreras.find((c) => c.carrera === nombre),
    cortes: cortes[nombre] || [],
  }));

  let html = '<div class="grupo-resultados"><h3>Comparación</h3><div class="tabla-scroll"><table><tr><th></th>';
  for (const f of filas) html += "<th>" + esc(f.nombre) + "</th>";
  html += "</tr>";

  html += "<tr><td><b>Área</b></td>";
  for (const f of filas) html += "<td>" + esc(f.catalogo?.area || "—") + "</td>";
  html += "</tr>";

  html += "<tr><td><b>Rango referencial</b></td>";
  for (const f of filas)
    html += "<td>" + (f.catalogo?.rango ? esc(f.catalogo.rango) : "Sin dato publicado") + "</td>";
  html += "</tr>";

  html += "<tr><td><b>Cortes exactos publicados</b></td>";
  for (const f of filas) {
    if (f.cortes.length === 0) {
      html += "<td>sin corte publicado</td>";
    } else {
      html +=
        "<td><ul class=\"lista-cortes\">" +
        f.cortes
          .map(
            (c) =>
              "<li><b>" +
              esc(c.universidad) +
              "</b> — " +
              c.corte +
              " (" +
              esc(c.periodo) +
              ")" +
              (c.nota ? "<br /><span class=\"fuente-corte\">" + esc(c.nota) + "</span>" : "") +
              "</li>",
          )
          .join("") +
        "</ul></td>";
    }
  }
  html += "</tr>";

  html += "<tr><td><b>Dónde estudiar</b></td>";
  for (const f of filas)
    html +=
      '<td><a href="/donde-estudiar?carrera=' +
      encodeURIComponent(f.nombre) +
      '"><b>Ver universidades <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></td>';
  html += "</tr></table></div></div>";

  html +=
    '<p class="nota-resultado">Rangos referenciales nacionales (escala global 0–500) y cortes exactos publicados. Los cortes cambian cada semestre: verifica siempre el portal de admisiones de la universidad.</p>' +
    '<p class="accion"><a href="/simulador"><b>Probar estas carreras en el simulador <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p>';
  resultado.innerHTML = html;
  resultado.scrollIntoView({ behavior: "smooth", block: "start" });
}

boton.addEventListener("click", comparar);
