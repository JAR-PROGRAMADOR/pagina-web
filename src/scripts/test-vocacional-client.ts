// Cableado del test vocacional: dibuja las 9 preguntas, registra la
// opción elegida en cada una, suma los puntos por área del catálogo y
// muestra las 3 áreas con más puntos, con 3–4 carreras de ejemplo de
// cada una tomadas del catálogo (con su rango) y enlaces al simulador
// y a /donde-estudiar. Los datos vienen en el JSON de la página
// (src/data/test-vocacional.ts + src/data/carreras.ts). Es orientación,
// no un examen ni un diagnóstico.
import type { AreaTest, PreguntaTest } from "../data/test-vocacional";
import type { CarreraCatalogo } from "../data/carreras";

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
        esc(p.pregunta) +
        "</h3><div class=\"opciones-test\">" +
        p.opciones
          .map(
            (o, j) =>
              '<button type="button" class="opcion-test" data-pregunta="' +
              i +
              '" data-opcion="' +
              j +
              '">' +
              esc(o.texto) +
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
  progreso.textContent = "Respondiste " + n + " de " + preguntas.length + " preguntas";
}

function calcular() {
  error.classList.add("oculto");
  resultado.innerHTML = "";
  const faltan = respuestas.filter((r) => r === null).length;
  if (faltan > 0) {
    error.textContent =
      "Te faltan " + faltan + (faltan === 1 ? " pregunta" : " preguntas") + " por responder.";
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
    '<div class="veredicto bueno"><h3>Tus áreas son: ' +
    top.map((a) => esc(a.area)).join(", ") +
    "</h3><p>Según tus respuestas, estas 3 áreas van más contigo. Explora sus carreras de ejemplo y comprueba con tu puntaje en el simulador cuáles te quedan al alcance.</p></div>";
  for (const [pos, a] of top.entries()) {
    const ejemplos = catalogo.filter((c) => c.area === a.area).slice(0, 4);
    html +=
      '<div class="grupo-resultados"><h3>' +
      (pos + 1) +
      ". " +
      esc(a.area) +
      " — " +
      a.puntos +
      " puntos</h3><p>" +
      esc(a.descripcion) +
      "</p>";
    for (const c of ejemplos) {
      html +=
        '<div class="opcion"><div><h4>' +
        esc(c.carrera) +
        "</h4><p>Rango referencial: <b>" +
        esc(c.rango) +
        "</b> (escala global 0–500)</p></div>" +
        '<div class="corte">' +
        (conDato.has(c.carrera)
          ? '<a href="/donde-estudiar?carrera=' +
            encodeURIComponent(c.carrera) +
            '"><b>Dónde estudiar <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a>'
          : "<span>Sin dato publicado</span>") +
        "</div></div>";
    }
    html += "</div>";
  }
  html +=
    '<p class="accion"><a href="/simulador"><b>Probar estas carreras en el simulador <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p>' +
    '<p class="accion"><a href="/donde-estudiar"><b>Ver dónde se estudia cada carrera <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p>' +
    '<p class="nota-resultado">Recuerda: esto es solo una orientación, no un examen ni un diagnóstico. Si ninguna de estas áreas te convence, explora el catálogo completo en <a href="/puntajes"><b>Puntajes</b></a>.</p>' +
    '<button class="btn btn-claro" id="btnRepetir" type="button">Volver a hacer el test</button>';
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
