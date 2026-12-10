// Cableado de la calculadora de puntaje ponderado: lee los 5 puntajes
// por área, la universidad y el programa, y calcula el ponderado 0–100
// con los pesos verificados del programa. No contiene los datos: vienen
// en el JSON de la página (src/data/ponderado.ts).
// Textos en el idioma de la página (<html lang>); el separador decimal
// es "," en español/francés y "." en inglés.
import type { ProgramaPonderado, UniversidadPonderado } from "../data/ponderado";
import { t, lp, idiomaPagina, sepDecimal, localizar } from "../lib/i18n";

const lang = idiomaPagina();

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
  { clave: "lc", nombre: t("areas.lc", lang) },
  { clave: "mat", nombre: t("areas.mat", lang) },
  { clave: "soc", nombre: t("areas.soc", lang) },
  { clave: "cn", nombre: t("areas.cn", lang) },
  { clave: "ing", nombre: t("areas.ing", lang) },
] as const;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmt(n: number): string {
  return (Math.round(n * 100) / 100).toString().replace(".", sepDecimal(lang));
}

function poblarProgramas() {
  const lista = programas
    .filter((p) => p.universidad === uniSelect.value)
    .sort((a, b) => a.programa.localeCompare(b.programa, "es"));
  progSelect.innerHTML =
    `<option value="">${esc(t("pond.phProg", lang))}</option>` +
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
    error.textContent = t("pond.errAreas", lang);
    error.classList.remove("oculto");
    return;
  }
  const prog = programas.find(
    (p) => p.universidad === uniSelect.value && p.programa === progSelect.value,
  );
  if (!prog) {
    error.textContent = t("pond.errProg", lang);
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
    html += 'medio"><h3>' + esc(t("pond.res.pe.titulo", lang, { ponderado: fmt(ponderado), peso: fmt(pesoIcfes) })) + "</h3><p>";
    texto = t("pond.res.pe.texto", lang, { pe: prog.pruebaEspecifica });
    html += esc(texto) + "</p></div>";
  } else if (prog.corte !== undefined) {
    if (ponderado >= prog.corte) {
      html += 'bueno"><h3>' + esc(t("pond.res.alcanza", lang, { ponderado: fmt(ponderado) })) + "</h3><p>";
      texto = t("pond.res.alcanzaTexto", lang, {
        programa: prog.programa,
        corte: fmt(prog.corte),
        periodo: prog.periodoCorte || "",
        ponderado: fmt(ponderado),
      });
    } else {
      html += 'medio"><h3>' + esc(t("pond.res.faltan", lang, { ponderado: fmt(ponderado), falta: fmt(prog.corte - ponderado) })) + "</h3><p>";
      texto = t("pond.res.faltanTexto", lang, {
        programa: prog.programa,
        corte: fmt(prog.corte),
        periodo: prog.periodoCorte || "",
        falta: fmt(prog.corte - ponderado),
      });
    }
    html += esc(texto) + "</p></div>";
  } else if (prog.referencia !== undefined) {
    html += 'medio"><h3>' + esc(t("pond.res.referencia", lang, { ponderado: fmt(ponderado) })) + "</h3><p>";
    texto = t("pond.res.referenciaTexto", lang, {
      programa: prog.programa,
      periodo: prog.periodoReferencia || "",
      referencia: fmt(prog.referencia),
    });
    html += esc(texto) + "</p></div>";
  } else {
    html += 'medio"><h3>' + esc(t("pond.res.sinCorte", lang, { ponderado: fmt(ponderado) })) + "</h3><p>";
    texto = t("pond.res.sinCorteTexto", lang, { programa: prog.programa, ponderado: fmt(ponderado) });
    html += esc(texto) + "</p></div>";
  }

  // En programas con prueba específica, la tabla suma una fila para la
  // prueba (peso PE%, aporte pendiente) para que el total de pesos sea
  // 100% de verdad y el total sea solo la parte del ICFES.
  const filaPE =
    pe > 0
      ? "<tr><td>" + esc(t("pond.res.tabla.pe", lang)) + "</td><td>—</td><td>" + pe + "%</td><td>—</td></tr>"
      : "";
  const etiquetaTotal = pe > 0 ? t("pond.res.tabla.totalPe", lang) : t("pond.res.tabla.total", lang);
  html +=
    '<div class="grupo-resultados"><h3>' + esc(t("pond.res.tabla.titulo", lang, { programa: prog.programa })) + "</h3>" +
    '<div class="tabla-scroll"><table><tr><th>' + esc(t("pond.res.tabla.thArea", lang)) + "</th><th>" + esc(t("pond.res.tabla.thPuntaje", lang)) + "</th><th>" + esc(t("pond.res.tabla.thPeso", lang)) + "</th><th>" + esc(t("pond.res.tabla.thAporte", lang)) + "</th></tr>" +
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
    '<tr><td><b>' + esc(etiquetaTotal) + '</b></td><td></td><td><b>100%</b></td><td><b>' +
    fmt(ponderado) +
    "</b></td></tr></table></div>";
  if (prog.corte !== undefined && !(prog.pruebaEspecifica && prog.pruebaEspecifica > 0)) {
    html +=
      '<p class="nota-resultado">' + esc(t("pond.res.corteNota", lang, {
        periodo: prog.periodoCorte || "",
        corte: fmt(prog.corte),
        periodoPesos: meta?.periodo || "",
      })) + "</p>";
  }
  if (prog.nota) {
    html += '<p class="nota-resultado">' + esc(lp(prog, "nota", lang)) + "</p>";
  }
  if (meta?.minimoGlobal) {
    html += '<p class="nota-resultado">' + esc(t("pond.res.minimo", lang, { minimo: meta.minimoGlobal })) + "</p>";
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

// ---------- Calculadora de puntaje global ----------
// Fórmula oficial del ICFES:
// global = (3·Lectura + 3·Matemáticas + 3·Sociales + 3·Ciencias + 1·Inglés) ÷ 13 × 5
// Áreas 0–100, resultado 0–500. Las bandas son orientativas: el ICFES no
// publica bandas oficiales para el puntaje global.
const globLcInput = document.getElementById("globLc") as HTMLInputElement;
const globMatInput = document.getElementById("globMat") as HTMLInputElement;
const globSocInput = document.getElementById("globSoc") as HTMLInputElement;
const globCnInput = document.getElementById("globCn") as HTMLInputElement;
const globIngInput = document.getElementById("globIng") as HTMLInputElement;
const btnGlobal = document.getElementById("btnGlobal") as HTMLButtonElement;
const errorGlobal = document.getElementById("errorGlobal") as HTMLElement;
const resultadoGlobal = document.getElementById("resultadoGlobal") as HTMLElement;

const PESOS_GLOBAL = [
  { clave: "lc", nombre: t("areas.lc", lang), peso: 3 },
  { clave: "mat", nombre: t("areas.mat", lang), peso: 3 },
  { clave: "soc", nombre: t("areas.soc", lang), peso: 3 },
  { clave: "cn", nombre: t("areas.cn", lang), peso: 3 },
  { clave: "ing", nombre: t("areas.ing", lang), peso: 1 },
] as const;

function bandaGlobal(global: number): { clase: string; nombre: string; texto: string } {
  if (global < 250)
    return {
      clase: "bajo",
      nombre: t("pond.glob.banda.bajo.nombre", lang),
      texto: t("pond.glob.banda.bajo.texto", lang),
    };
  if (global < 300)
    return {
      clase: "medio",
      nombre: t("pond.glob.banda.medio1.nombre", lang),
      texto: t("pond.glob.banda.medio1.texto", lang),
    };
  if (global < 350)
    return {
      clase: "medio",
      nombre: t("pond.glob.banda.medio2.nombre", lang),
      texto: t("pond.glob.banda.medio2.texto", lang),
    };
  if (global < 400)
    return {
      clase: "bueno",
      nombre: t("pond.glob.banda.bueno1.nombre", lang),
      texto: t("pond.glob.banda.bueno1.texto", lang),
    };
  return {
    clase: "bueno",
    nombre: t("pond.glob.banda.alto.nombre", lang),
    texto: t("pond.glob.banda.alto.texto", lang),
  };
}

function calcularGlobal() {
  errorGlobal.classList.add("oculto");
  resultadoGlobal.innerHTML = "";
  const areas = {
    lc: leerArea(globLcInput),
    mat: leerArea(globMatInput),
    soc: leerArea(globSocInput),
    cn: leerArea(globCnInput),
    ing: leerArea(globIngInput),
  };
  if (Object.values(areas).some((v) => v === null)) {
    errorGlobal.textContent = t("pond.errAreas", lang);
    errorGlobal.classList.remove("oculto");
    return;
  }
  const aportes = PESOS_GLOBAL.map((a) => ({
    nombre: a.nombre,
    puntaje: areas[a.clave] as number,
    peso: a.peso,
    aporte: (((areas[a.clave] as number) * a.peso) / 13) * 5,
  }));
  const exacto = aportes.reduce((n, a) => n + a.aporte, 0);
  const global = Math.round(exacto);
  const banda = bandaGlobal(global);

  let html =
    '<div class="veredicto ' +
    banda.clase +
    '"><h3>' + esc(t("pond.glob.titulo", lang, { global, banda: banda.nombre })) + "</h3><p>" +
    esc(banda.texto) +
    "</p><p>" + t("pond.glob.orientativa.html", lang) + "</p></div>";
  html +=
    '<div class="grupo-resultados"><h3>' + esc(t("pond.glob.tabla.titulo", lang)) + "</h3>" +
    '<div class="tabla-scroll"><table><tr><th>' + esc(t("pond.res.tabla.thArea", lang)) + "</th><th>" + esc(t("pond.res.tabla.thPuntaje", lang)) + "</th><th>" + esc(t("pond.res.tabla.thPeso", lang)) + "</th><th>" + esc(t("pond.res.tabla.thAporte", lang)) + "</th></tr>" +
    aportes
      .map(
        (a) =>
          "<tr><td>" +
          esc(a.nombre) +
          "</td><td>" +
          a.puntaje +
          "</td><td>× " +
          a.peso +
          "</td><td>" +
          fmt(a.aporte) +
          "</td></tr>",
      )
      .join("") +
    '<tr><td><b>' + esc(t("pond.glob.tabla.total", lang)) + '</b></td><td></td><td><b>÷ 13 × 5</b></td><td><b>' +
    global +
    "</b></td></tr></table></div>" +
    '<p class="nota-resultado">' + esc(t("pond.glob.formulaNota", lang)) + "</p>" +
    '<p class="accion"><a href="' + localizar("/simulador", lang) + '"><b>' + esc(t("pond.glob.simulador", lang)) + ' <i class="ph ph-arrow-right" aria-hidden="true"></i></b></a></p></div>';
  resultadoGlobal.innerHTML = html;
  resultadoGlobal.scrollIntoView({ behavior: "smooth", block: "start" });
}

btnGlobal.addEventListener("click", calcularGlobal);
[globLcInput, globMatInput, globSocInput, globCnInput, globIngInput].forEach((input) => {
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") calcularGlobal();
  });
});
