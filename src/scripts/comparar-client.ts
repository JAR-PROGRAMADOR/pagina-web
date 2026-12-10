// Cableado de "Comparar carreras": lee 2 o 3 carreras elegidas y
// dibuja una tabla comparativa con SOLO datos ya verificados
// (src/data/carreras.ts + src/data/cortes.ts, en el JSON de la página):
// área, rango referencial y cortes exactos con universidad y periodo.
// Sin corte publicado se muestra "sin corte publicado". No se agregan
// duración ni costos (no están verificados por carrera).
// Textos en el idioma de la página (<html lang>); área y notas pasan por lp().
import type { CarreraCatalogo } from "../data/carreras";
import type { Corte } from "../data/cortes";
import { t, lp, idiomaPagina, localizar } from "../lib/i18n";

const lang = idiomaPagina();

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
    error.textContent = t("comp.errMin", lang);
    error.classList.remove("oculto");
    return;
  }
  if (new Set(elegidas).size !== elegidas.length) {
    error.textContent = t("comp.errDistintas", lang);
    error.classList.remove("oculto");
    return;
  }
  const filas = elegidas.map((nombre) => ({
    nombre,
    catalogo: carreras.find((c) => c.carrera === nombre),
    cortes: cortes[nombre] || [],
  }));

  let html = '<div class="grupo-resultados"><h3>' + esc(t("comp.res.titulo", lang)) + '</h3><div class="tabla-scroll"><table><tr><th></th>';
  for (const f of filas) html += "<th>" + esc(f.nombre) + "</th>";
  html += "</tr>";

  html += "<tr><td><b>" + esc(t("comp.res.area", lang)) + "</b></td>";
  for (const f of filas) html += "<td>" + esc(f.catalogo ? lp(f.catalogo, "area", lang) : "—") + "</td>";
  html += "</tr>";

  html += "<tr><td><b>" + esc(t("comp.res.rango", lang)) + "</b></td>";
  for (const f of filas)
    html += "<td>" + (f.catalogo?.rango ? esc(f.catalogo.rango) : esc(t("comp.res.sinDato", lang))) + "</td>";
  html += "</tr>";

  html += "<tr><td><b>" + esc(t("comp.res.cortes", lang)) + "</b></td>";
  for (const f of filas) {
    if (f.cortes.length === 0) {
      html += "<td>" + esc(t("comp.res.sinCorte", lang)) + "</td>";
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
              (c.nota ? "<br /><span class=\"fuente-corte\">" + esc(lp(c, "nota", lang)) + "</span>" : "") +
              "</li>",
          )
          .join("") +
        "</ul></td>";
    }
  }
  html += "</tr>";

  html += "<tr><td><b>" + esc(t("comp.res.donde", lang)) + "</b></td>";
  for (const f of filas)
    html +=
      '<td><a href="' + localizar("/donde-estudiar", lang) + "?carrera=" +
      encodeURIComponent(f.nombre) +
      '"><b>' + esc(t("comp.res.verUnis", lang)) + ' <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></td>';
  html += "</tr></table></div></div>";

  html +=
    '<p class="nota-resultado">' + esc(t("comp.res.nota", lang)) + "</p>" +
    '<p class="accion"><a href="' + localizar("/simulador", lang) + '"><b>' + esc(t("comp.res.simulador", lang)) + ' <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p>';
  resultado.innerHTML = html;
  resultado.scrollIntoView({ behavior: "smooth", block: "start" });
}

boton.addEventListener("click", comparar);
