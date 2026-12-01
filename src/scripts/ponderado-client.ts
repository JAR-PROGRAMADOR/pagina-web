// Cableado de la calculadora de puntaje ponderado: lee los 5 puntajes
// por área, la universidad y el programa, y calcula el ponderado 0–100
// con los pesos verificados del programa. No contiene los datos: vienen
// en el JSON de la página (src/data/ponderado.ts).
import type { ProgramaPonderado, UniversidadPonderado } from "../data/ponderado";

const datosEl = document.getElementById("datos-ponderado") as HTMLElement;
const datos = JSON.parse(datosEl.textContent || "{}") as {
  programas: ProgramaPonderado[];
  metas: UniversidadPonderado[];
};
const programas = datos.programas || [];
const metas = datos.metas || [];

const lcInput = document.getElementById("pondLc") as HTMLInputElement;
const matInput = document.getElementById("pondMat") as HTMLInputElement;
const socInput = document.getElementById("pondSoc") as HTMLInputElement;
const cnInput = document.getElementById("pondCn") as HTMLInputElement;
const ingInput = document.getElementById("pondIng") as HTMLInputElement;
const uniSelect = document.getElementById("pondUni") as HTMLSelectElement;
const progSelect = document.getElementById("pondProg") as HTMLSelectElement;
const boton = document.getElementById("btnPonderado") as HTMLButtonElement;
const error = document.getElementById("errorPonderado") as HTMLElement;
const resultado = document.getElementById("resultadoPonderado") as HTMLElement;

const AREAS = [
  { clave: "lc", nombre: "Lectura Crítica" },
  { clave: "mat", nombre: "Matemáticas" },
  { clave: "soc", nombre: "Sociales y Ciudadanas" },
  { clave: "cn", nombre: "Ciencias Naturales" },
  { clave: "ing", nombre: "Inglés" },
] as const;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toString().replace(".", ",");
}

function poblarProgramas() {
  const lista = programas
    .filter((p) => p.universidad === uniSelect.value)
    .sort((a, b) => a.programa.localeCompare(b.programa, "es"));
  progSelect.innerHTML =
    '<option value="">Elige un programa</option>' +
    lista.map((p) => `<option value="${esc(p.programa)}">${esc(p.programa)}</option>`).join("");
}

function leerArea(input: HTMLInputElement): number | null {
  const v = parseInt(input.value, 10);
  return isNaN(v) || v < 0 || v > 100 ? null : v;
}

function calcular() {
  error.classList.add("oculto");
  resultado.innerHTML = "";
  const areas = {
    lc: leerArea(lcInput),
    mat: leerArea(matInput),
    soc: leerArea(socInput),
    cn: leerArea(cnInput),
    ing: leerArea(ingInput),
  };
  if (Object.values(areas).some((v) => v === null)) {
    error.textContent = "Escribe tus 5 puntajes por área, cada uno un número entre 0 y 100.";
    error.classList.remove("oculto");
    return;
  }
  const prog = programas.find(
    (p) => p.universidad === uniSelect.value && p.programa === progSelect.value,
  );
  if (!prog) {
    error.textContent = "Elige un programa para calcular tu ponderado.";
    error.classList.remove("oculto");
    return;
  }
  const meta = metas.find((m) => m.universidad === prog.universidad);
  const w = prog.pesos;
  const aportes = AREAS.map((a) => ({
    nombre: a.nombre,
    puntaje: areas[a.clave] as number,
    peso: w[a.clave],
    aporte: ((areas[a.clave] as number) * w[a.clave]) / 100,
  }));
  const ponderado = aportes.reduce((n, a) => n + a.aporte, 0);
  // Peso total del ICFES: 100 salvo en programas con prueba específica,
  // donde el resto (pruebaEspecifica) no es ICFES. La parte del ICFES
  // tiene como máximo ese peso, no 100.
  const pe = prog.pruebaEspecifica && prog.pruebaEspecifica > 0 ? prog.pruebaEspecifica : 0;
  const pesoIcfes = AREAS.reduce((n, a) => n + (w[a.clave] as number), 0);

  let html = '<div class="veredicto ';
  let titulo = "";
  let texto = "";
  if (pe > 0) {
    html += 'medio"><h3>Tu parte del ICFES es ' + fmt(ponderado) + " de " + fmt(pesoIcfes) + "</h3><p>";
    texto =
      "Este programa exige además una prueba específica que vale el " +
      prog.pruebaEspecifica +
      "% del puntaje, así que el ponderado del ICFES es solo una parte de tu puntaje final. No se puede comparar solo con un corte: consulta el proceso completo en el portal de admisiones de la universidad.";
    html += esc(texto) + "</p></div>";
  } else if (prog.corte !== undefined) {
    if (ponderado >= prog.corte) {
      html += 'bueno"><h3>¡Alcanzas el corte de referencia: ' + fmt(ponderado) + " sobre 100!</h3><p>";
      texto =
        "El último admitido en " +
        prog.programa +
        " tuvo un ponderado de " +
        fmt(prog.corte) +
        " (" +
        (prog.periodoCorte || "") +
        "). Con " +
        fmt(ponderado) +
        " estás por encima: tienes una oportunidad real. Recuerda que el corte cambia cada semestre.";
    } else {
      html += 'medio"><h3>Tu ponderado es ' + fmt(ponderado) + " sobre 100 — te faltan " + fmt(prog.corte - ponderado) + " puntos</h3><p>";
      texto =
        "El último admitido en " +
        prog.programa +
        " tuvo un ponderado de " +
        fmt(prog.corte) +
        " (" +
        (prog.periodoCorte || "") +
        "). Te faltan " +
        fmt(prog.corte - ponderado) +
        " puntos para ese corte de referencia. El corte cambia cada semestre y puedes subir tus áreas más débiles repitiendo el ICFES.";
    }
    html += esc(texto) + "</p></div>";
  } else if (prog.referencia !== undefined) {
    html += 'medio"><h3>Tu ponderado es ' + fmt(ponderado) + " sobre 100</h3><p>";
    texto =
      "Esta universidad no publica cortes oficiales. Como referencia, los primeros admitidos en " +
      prog.programa +
      " (" +
      (prog.periodoReferencia || "") +
      ") tenían ponderado alrededor de " +
      fmt(prog.referencia) +
      ". Compáralo con tu resultado y consulta el portal de admisiones.";
    html += esc(texto) + "</p></div>";
  } else {
    html += 'medio"><h3>Tu ponderado es ' + fmt(ponderado) + " sobre 100</h3><p>";
    texto =
      "No hay corte publicado para " +
      prog.programa +
      " en el periodo de referencia. Tu ponderado es " +
      fmt(ponderado) +
      ": consúltalo en el portal de admisiones de la universidad.";
    html += esc(texto) + "</p></div>";
  }

  // En programas con prueba específica, la tabla suma una fila para la
  // prueba (peso PE%, aporte pendiente) para que el total de pesos sea
  // 100% de verdad y el total sea solo la parte del ICFES.
  const filaPE =
    pe > 0
      ? "<tr><td>Prueba específica</td><td>—</td><td>" + pe + "%</td><td>—</td></tr>"
      : "";
  const etiquetaTotal = pe > 0 ? "Parte del ICFES" : "Ponderado";
  html +=
    '<div class="grupo-resultados"><h3>Cómo se calculó — ' + esc(prog.programa) + "</h3>" +
    '<div class="tabla-scroll"><table><tr><th>Área</th><th>Tu puntaje</th><th>Peso</th><th>Aporte</th></tr>' +
    aportes
      .map(
        (a) =>
          "<tr><td>" +
          esc(a.nombre) +
          "</td><td>" +
          a.puntaje +
          "</td><td>" +
          a.peso +
          "%</td><td>" +
          fmt(a.aporte) +
          "</td></tr>",
      )
      .join("") +
    filaPE +
    '<tr><td><b>' + etiquetaTotal + '</b></td><td></td><td><b>100%</b></td><td><b>' +
    fmt(ponderado) +
    "</b></td></tr></table></div>";
  if (prog.corte !== undefined && !(prog.pruebaEspecifica && prog.pruebaEspecifica > 0)) {
    html +=
      '<p class="nota-resultado">Corte de referencia ' +
      (prog.periodoCorte || "") +
      ": <b>" +
      fmt(prog.corte) +
      "</b> (último admitido). Periodo de los pesos: " +
      esc(meta?.periodo || "") +
      ".</p>";
  }
  if (prog.nota) {
    html += '<p class="nota-resultado">' + esc(prog.nota) + "</p>";
  }
  if (meta?.minimoGlobal) {
    html += '<p class="nota-resultado">Mínimo para inscribirse: <b>' + esc(meta.minimoGlobal) + "</b>.</p>";
  }
  html += "</div>";

  resultado.innerHTML = html;
  resultado.scrollIntoView({ behavior: "smooth", block: "start" });
}

uniSelect.addEventListener("change", poblarProgramas);
boton.addEventListener("click", calcular);
[lcInput, matInput, socInput, cnInput, ingInput].forEach((input) => {
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") calcular();
  });
});
poblarProgramas();
