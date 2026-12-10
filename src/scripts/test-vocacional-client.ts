// Cableado del test vocacional: dibuja las 9 preguntas, registra la
// opción elegida en cada una, suma los puntos por área del catálogo y
// muestra las 3 áreas con más puntos, con 3–4 carreras de ejemplo de
// cada una tomadas del catálogo (con su rango) y enlaces al simulador
// y a /donde-estudiar. Los datos vienen en el JSON de la página
// (src/data/test-vocacional.ts + src/data/carreras.ts). Es orientación,
// no un examen ni un diagnóstico.
// Textos en el idioma de la página (<html lang>); las preguntas,
// opciones, áreas y descripciones pasan por lp().
import type { AreaTest, PreguntaTest } from "../data/test-vocacional";
import type { CarreraCatalogo } from "../data/carreras";
import { t, lp, idiomaPagina, localizar } from "../lib/i18n";

const lang = idiomaPagina();

const datosEl = document.getElementById("datos-test") as HTMLElement;
const datos = JSON.parse(datosEl.textContent || "{}") as {
  areas: AreaTest[];
  preguntas: PreguntaTest[];
  catalogo: CarreraCatalogo[];
  conDato: string[];
};
const areas = datos.areas || [];
const preguntas = datos.preguntas || [];
const catalogo = datos.catalogo || [];
const conDato = new Set(datos.conDato || []);

const contenedor = document.getElementById("preguntasTest") as HTMLElement;
const progreso = document.getElementById("progresoTest") as HTMLElement;
const boton = document.getElementById("btnTest") as HTMLButtonElement;
const error = document.getElementById("errorTest") as HTMLElement;
const resultado = document.getElementById("resultadoTest") as HTMLElement;

// Respuesta elegida por pregunta (índice de opción, o null).
const respuestas: (number | null)[] = preguntas.map(() => null);

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function dibujarPreguntas() {
  contenedor.innerHTML = preguntas
    .map(
      (p, i) =>
        '<div class="pregunta-test"><h3>' +
        (i + 1) +
        ". " +
        esc(lp(p, "pregunta", lang)) +
        "</h3><div class=\"opciones-test\">" +
        p.opciones
          .map(
            (o, j) =>
              '<button type="button" class="opcion-test" data-pregunta="' +
              i +
              '" data-opcion="' +
              j +
              '">' +
              esc(lp(o, "texto", lang)) +
              "</button>",
          )
          .join("") +
        "</div></div>",
    )
    .join("");
  contenedor.querySelectorAll(".opcion-test").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number((btn as HTMLElement).dataset.pregunta);
      const j = Number((btn as HTMLElement).dataset.opcion);
      respuestas[i] = j;
      contenedor
        .querySelectorAll('.opcion-test[data-pregunta="' + i + '"]')
        .forEach((b) => b.classList.remove("seleccionada"));
      btn.classList.add("seleccionada");
      actualizarProgreso();
    });
  });
}

function actualizarProgreso() {
  const n = respuestas.filter((r) => r !== null).length;
  progreso.textContent = t("test.progreso", lang, { n, total: preguntas.length });
}

function calcular() {
  error.classList.add("oculto");
  resultado.innerHTML = "";
  const faltan = respuestas.filter((r) => r === null).length;
  if (faltan > 0) {
    error.textContent = faltan === 1
      ? t("test.errFaltan1", lang)
      : t("test.errFaltanN", lang, { n: faltan });
    error.classList.remove("oculto");
    return;
  }
  const puntos: Record<string, number> = {};
  for (const a of areas) puntos[a.area] = 0;
  respuestas.forEach((r, i) => {
    const opcion = preguntas[i].opciones[r as number];
    for (const [area, p] of Object.entries(opcion.puntos)) {
      puntos[area] = (puntos[area] || 0) + p;
    }
  });
  // Top 3 áreas: por puntos; el empate se rompe por el orden del
  // catálogo (determinista).
  const top = [...areas]
    .map((a, i) => ({ ...a, puntos: puntos[a.area] || 0, orden: i }))
    .sort((a, b) => b.puntos - a.puntos || a.orden - b.orden)
    .slice(0, 3);

  let html =
    '<div class="veredicto bueno"><h3>' +
    esc(t("test.res.titulo", lang, { areas: top.map((a) => lp(a, "area", lang)).join(", ") })) +
    "</h3><p>" + esc(t("test.res.texto", lang)) + "</p></div>";
  for (const [pos, a] of top.entries()) {
    const ejemplos = catalogo.filter((c) => c.area === a.area).slice(0, 4);
    html +=
      '<div class="grupo-resultados"><h3>' +
      (pos + 1) +
      ". " +
      esc(lp(a, "area", lang)) +
      " — " +
      esc(t("test.res.puntos", lang, { puntos: a.puntos })) +
      "</h3><p>" +
      esc(lp(a, "descripcion", lang)) +
      "</p>";
    for (const c of ejemplos) {
      html +=
        '<div class="opcion"><div><h4>' +
        esc(c.carrera) +
        "</h4><p>" +
        t("test.res.rango", lang, { rango: esc(c.rango) }) +
        "</p></div>" +
        '<div class="corte">' +
        (conDato.has(c.carrera)
          ? '<a href="' + localizar("/donde-estudiar", lang) + "?carrera=" +
            encodeURIComponent(c.carrera) +
            '"><b>' + esc(t("test.res.donde", lang)) + ' <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a>'
          : "<span>" + esc(t("test.res.sinDato", lang)) + "</span>") +
        "</div></div>";
    }
    html += "</div>";
  }
  html +=
    '<p class="accion"><a href="' + localizar("/simulador", lang) + '"><b>' + esc(t("test.res.simulador", lang)) + ' <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p>' +
    '<p class="accion"><a href="' + localizar("/donde-estudiar", lang) + '"><b>' + esc(t("test.res.dondeLink", lang)) + ' <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p>' +
    '<p class="nota-resultado">' + t("test.res.nota.html", lang, { href: localizar("/puntajes", lang) }) + "</p>" +
    '<button class="btn btn-claro" id="btnRepetir" type="button">' + esc(t("test.res.repetir", lang)) + "</button>";
  resultado.innerHTML = html;
  const btnRepetir = document.getElementById("btnRepetir") as HTMLButtonElement;
  btnRepetir.addEventListener("click", () => {
    respuestas.fill(null);
    dibujarPreguntas();
    actualizarProgreso();
    resultado.innerHTML = "";
    contenedor.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  resultado.scrollIntoView({ behavior: "smooth", block: "start" });
}

boton.addEventListener("click", calcular);
dibujarPreguntas();
actualizarProgreso();
