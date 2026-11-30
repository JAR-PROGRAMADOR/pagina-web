// Lógica del simulador "Te ayudamos".
// Funciones puras: reciben puntaje, ciudad y carrera soñada, y devuelven
// el resultado clasificado. El render a HTML también vive aquí, pero no
// toca el DOM: el cableado con la página está en src/scripts/simulador-client.ts.
import { CORTES } from "../data/cortes";
import { REVISAR } from "../data/revisar";
import { RANGOS } from "../data/rangos";
import { PARECIDAS } from "../data/parecidas";
import type { Corte, Revision } from "../data/tipos";
import { esc } from "./formato";

export interface Banda {
  texto: string;
  clase: "bajo" | "medio" | "bueno";
}

/** Banda orientativa del puntaje global (el promedio nacional es ~256). */
export function bandaPuntaje(puntaje: number): Banda {
  if (puntaje < 250) return { texto: "por debajo de la media nacional", clase: "bajo" };
  if (puntaje < 300) return { texto: "alrededor de la media nacional", clase: "medio" };
  if (puntaje < 350) return { texto: "por encima de la media nacional", clase: "medio" };
  if (puntaje < 400) return { texto: "muy por encima de la media nacional", clase: "bueno" };
  return { texto: "alto / excelente", clase: "bueno" };
}

export interface Veredicto {
  clase: "bueno" | "medio" | "bajo";
  titulo: string;
  texto: string;
}

export interface ResultadoSimulacion {
  puntaje: number;
  ciudad: string;
  sueno: string;
  veredicto: Veredicto;
  veredictoExtra: string;
  directas: Corte[];
  cerca: Corte[];
  revisar: Revision[];
  alternativas: Corte[];
  consejos: string[];
  sinOpciones: boolean;
}

const MARGEN_CERCA = 40;

export function simular(puntaje: number, ciudad: string, sueno: string): ResultadoSimulacion {
  const enCiudad = (o: { ciudad: string }) => ciudad === "todas" || o.ciudad === ciudad;
  const banda = bandaPuntaje(puntaje);

  const directas = CORTES.filter((o) => enCiudad(o) && puntaje >= o.corte).sort(
    (a, b) => b.corte - a.corte,
  );
  const cerca = CORTES.filter(
    (o) => enCiudad(o) && puntaje < o.corte && puntaje >= o.corte - MARGEN_CERCA,
  ).sort((a, b) => a.corte - b.corte);
  const revisar = REVISAR.filter((o) => enCiudad(o) && (!sueno || o.carrera === sueno));

  let veredicto: Veredicto;
  let veredictoExtra = "";

  if (sueno) {
    const deSueno = CORTES.filter((o) => o.carrera === sueno && enCiudad(o));
    const mejor = deSueno.length ? Math.min(...deSueno.map((o) => o.corte)) : null;
    const mejorEntry = mejor !== null ? deSueno.find((o) => o.corte === mejor) : undefined;
    const notaMejor = mejorEntry && mejorEntry.nota ? " " + mejorEntry.nota : "";

    if (mejor !== null && puntaje >= mejor) {
      veredicto = {
        clase: "bueno",
        titulo: "🎉 ¡Tu carrera soñada está al alcance!",
        texto:
          `Con ${puntaje} puntos, tu puntaje ya supera el corte de referencia más bajo publicado para ${sueno}` +
          (ciudad !== "todas" ? ` en ${ciudad}` : "") +
          ` (${mejor} puntos).${notaMejor} Revisa las fechas de inscripción y preséntate: tienes una oportunidad real.`,
      };
    } else if (mejor !== null) {
      const falta = mejor - puntaje;
      veredicto = {
        clase: "medio",
        titulo: `💪 ${sueno} pide ${mejor} puntos y tú tienes ${puntaje}`,
        texto:
          `Te faltan ${falta} puntos para el corte de referencia más bajo.${notaMejor} ` +
          "Eso no significa que no puedas: el corte cambia cada semestre, puedes repetir el ICFES y hay rutas por etapas. " +
          "Abajo tienes las oportunidades que sí tienes hoy y qué hacer para llegar a tu meta.",
      };
    } else {
      veredicto = {
        clase: "medio",
        titulo: `🔎 ${sueno} en ${ciudad === "todas" ? "el país" : ciudad}`,
        texto:
          "No encontramos un corte publicado en escala global 0–500 para esa carrera en esa ciudad " +
          "(muchas universidades admiten por ponderado o examen propio). Abajo te mostramos cómo te admiten " +
          `en cada universidad y el rango referencial nacional: ${RANGOS[sueno] ?? ""}.`,
      };
    }
    if (deSueno.length === 0 && ciudad !== "todas") {
      veredictoExtra = `Prueba con “Cualquier ciudad” para ver todas las opciones del país para ${sueno}.`;
    }
  } else {
    veredicto = {
      clase: banda.clase,
      titulo: `Tu puntaje: ${puntaje} puntos — ${banda.texto}`,
      texto:
        "El promedio nacional es de unos 256 puntos. Esto es lo que puedes estudiar con ese puntaje" +
        (ciudad !== "todas" ? ` en ${ciudad}` : " en Colombia") +
        ".",
    };
  }

  const alternativas: Corte[] = [];
  if (sueno && PARECIDAS[sueno]) {
    const parecidas = PARECIDAS[sueno];
    CORTES.forEach((o) => {
      if (parecidas.includes(o.carrera) && enCiudad(o) && puntaje >= o.corte) {
        alternativas.push(o);
      }
    });
  }

  const consejos: string[] = [];
  if (puntaje < 250) {
    consejos.push(
      "Tu puntaje está por debajo de la media, pero tienes puertas abiertas: el SENA es gratis y no exige puntaje ICFES, y hay licenciaturas en universidades regionales desde unos 242 puntos.",
    );
  } else if (puntaje < 300) {
    consejos.push(
      "Ya estás alrededor de la media nacional. Con este puntaje puedes entrar a Administración, Contaduría, Comunicación, Psicología y varias ingenierías en públicas regionales.",
    );
  }
  consejos.push("Repite el ICFES si tu carrera soñada pide más: las universidades toman tu mejor resultado.");
  consejos.push(
    "Revisa si te cubre Puedo Estudiar: la gratuidad en universidades públicas no depende de tu puntaje, sino de tu Sisbén o estrato.",
  );
  consejos.push(
    "Mira las sedes regionales: los cortes suelen ser más bajos que en la sede principal y el título es el mismo.",
  );
  if (puntaje >= 285) {
    consejos.push(
      "Con 285 puntos o más ya puedes aspirar a becas en universidades privadas (por ejemplo, Icesi desde 285). Con más de 350, a Bachilleres Ecopetrol.",
    );
  }
  if (sueno === "Medicina") {
    consejos.push(
      "Ruta por etapas para Medicina: empieza por Enfermería o una tecnología en salud en el SENA y luego preséntate a Medicina con más preparación.",
    );
  }

  return {
    puntaje,
    ciudad,
    sueno,
    veredicto,
    veredictoExtra,
    directas,
    cerca,
    revisar,
    alternativas,
    consejos,
    sinOpciones: directas.length === 0 && cerca.length === 0,
  };
}

// ---------- Render a HTML (cadenas, sin tocar el DOM) ----------

function tarjetaOpcion(
  o: Corte,
  nivel: { clase: string; texto: string },
  icono: string,
): string {
  return (
    '<div class="opcion"><div class="icono">' + icono + '</div><div><h4>' +
    esc(o.carrera) + ' <span class="nivel ' + nivel.clase + '">' + nivel.texto + "</span></h4>" +
    "<p><b>" + esc(o.universidad) + "</b> · " + esc(o.ciudad) + " · " + esc(o.tipo) + "</p>" +
    (o.nota ? "<p>" + esc(o.nota) + "</p>" : "") +
    '<p style="font-size:.82rem;color:var(--muted)">Corte ' + esc(o.periodo) + " · Fuente: " + esc(o.fuente) + "</p>" +
    '</div><div class="corte"><b>' + esc(String(o.corte)) + "</b><span>puntaje de corte</span></div></div>"
  );
}

export function renderResultados(r: ResultadoSimulacion): string {
  let html = "";

  html +=
    '<div class="veredicto ' + r.veredicto.clase + '"><h3>' + esc(r.veredicto.titulo) + "</h3><p>" +
    esc(r.veredicto.texto) + "</p></div>";
  if (r.veredictoExtra) {
    html += '<p style="color:var(--muted)">' + esc(r.veredictoExtra) + "</p>";
  }

  if (r.directas.length) {
    html += '<div class="grupo-resultados"><h3>✅ Oportunidades directas — tu puntaje ya alcanza</h3>';
    r.directas.forEach((o) => {
      const margen = r.puntaje - o.corte;
      const nivel = margen >= 20 ? { clase: "seguro", texto: "Alcance seguro" } : { clase: "posible", texto: "Alcance posible" };
      html += tarjetaOpcion(o, nivel, "🎓");
    });
    html += "</div>";
  }

  if (r.cerca.length) {
    html +=
      '<div class="grupo-resultados"><h3>🎯 Cerca de lograrlo — a menos de 40 puntos</h3>' +
      '<p style="color:var(--muted);font-size:.93rem;margin-bottom:12px">El corte cambia cada semestre: si te presentas, puedes entrar. Y si repites el ICFES, lo más probable es que lo superes.</p>';
    r.cerca.forEach((o) => {
      html += tarjetaOpcion(o, { clase: "cerca", texto: "Te faltan " + (o.corte - r.puntaje) + " puntos" }, "📌");
    });
    html += "</div>";
  }

  if (r.sinOpciones) {
    html +=
      '<div class="veredicto bajo"><h3>Con ' + r.puntaje + " puntos no encontramos cortes publicados que alcances" +
      (r.ciudad !== "todas" ? " en " + esc(r.ciudad) : "") +
      "</h3><p>Pero eso no significa que no puedas estudiar. Mira las opciones de abajo: el SENA es gratis, la gratuidad no depende del puntaje y puedes repetir el ICFES para subirlo.</p></div>";
  }

  if (r.revisar.length) {
    html +=
      '<div class="grupo-resultados"><h3>🔍 También revisa en ' + (r.ciudad === "todas" ? "tu ciudad" : esc(r.ciudad)) + "</h3>" +
      '<p style="color:var(--muted);font-size:.93rem;margin-bottom:12px">Estas universidades no admiten por el puntaje global 0–500, así que tu puntaje no se compara directo con su corte. Te mostramos su mecanismo y su corte en su propia escala para que lo consultes en su portal de admisiones.</p>';
    r.revisar.forEach((o) => {
      html +=
        '<div class="opcion"><div class="icono">🏛️</div><div><h4>' + esc(o.carrera) + "</h4>" +
        "<p><b>" + esc(o.universidad) + "</b> · " + esc(o.ciudad) + " · " + esc(o.mecanismo) + "</p>" +
        (o.nota ? "<p>" + esc(o.nota) + "</p>" : "") +
        '<p style="font-size:.82rem;color:var(--muted)">Corte ' + esc(o.periodo) + "</p></div>" +
        '<div class="corte"><b>' + esc(o.corte) + "</b><span>corte en su escala</span></div></div>";
    });
    html += "</div>";
  }

  if (r.alternativas.length) {
    html +=
      '<div class="grupo-resultados"><h3>💡 Carreras parecidas que sí alcanzas hoy</h3>' +
      '<p style="color:var(--muted);font-size:.93rem;margin-bottom:12px">Si te gusta ' + esc(r.sueno) +
      ", estas carreras van por el mismo camino y ya las puedes estudiar mientras preparas tu meta.</p>";
    r.alternativas.forEach((o) => {
      html += tarjetaOpcion(o, { clase: "seguro", texto: "Alcance seguro" }, "🌱");
    });
    html += "</div>";
  }

  html +=
    '<div class="motivacion"><p class="frase">“Tu puntaje es un punto de partida, no una sentencia.”</p><h3>Tu plan desde hoy</h3><ul>' +
    r.consejos.map((c) => "<li>" + esc(c) + "</li>").join("") +
    "</ul></div>";

  html +=
    '<p style="color:var(--muted);font-size:.85rem;margin-top:16px">Recuerda: los cortes son de referencia y cambian cada semestre. Verifica requisitos, fechas y costos en el portal de admisiones de cada universidad.</p>';

  return html;
}
