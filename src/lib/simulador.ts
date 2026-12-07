// Lógica del simulador "Te ayudamos".
// Funciones puras: reciben puntaje, ciudad y carrera soñada, y devuelven
// el resultado clasificado. El render a HTML también vive aquí, pero no
// toca el DOM: el cableado con la página está en src/scripts/simulador-client.ts.
import { CORTES } from "../data/cortes";
import { REVISAR } from "../data/revisar";
import { RANGOS } from "../data/rangos";
import { PARECIDAS } from "../data/parecidas";
import { CARRERAS_CATALOGO } from "../data/carreras";
import { BECAS_PUNTAJE } from "../data/becas-puntaje";
import type { BecaPuntaje } from "../data/becas-puntaje";
import { pensumDe } from "../data/pensum";
import type { Corte, Revision } from "../data/tipos";
import { esc } from "./formato";

/** URL pública del sitio (para compartir resultados). */
const URL_SITIO = "https://pagina-web.jerplay6.workers.dev";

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
  /** Carreras cuyo rango referencial nacional ya alcanza el puntaje, sin corte exacto publicado. */
  porRango: Array<{ carrera: string; rango: string }>;
  /** Becas por puntaje que el puntaje alcanza (umbral) o por puesto (sin mínimo fijo). */
  becas: BecaPuntaje[];
  consejos: string[];
  sinOpciones: boolean;
}

const MARGEN_CERCA = 40;

/** "min – max" → [min, max]; null si el texto no tiene ese formato. */
export function rangoMinMax(rango: string): [number, number] | null {
  const m = rango.match(/(\d+)\s*[–-]\s*(\d+)/);
  return m ? [Number(m[1]), Number(m[2])] : null;
}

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

  // Carreras con rango referencial nacional que el puntaje ya alcanza,
  // sin un corte exacto publicado que las ponga en "directas".
  const enDirectas = new Set(directas.map((o) => o.carrera));
  const porRango = Object.entries(RANGOS)
    .map(([carrera, rango]) => ({ carrera, rango, min: rangoMinMax(rango)?.[0] ?? null }))
    .filter((x) => x.min !== null && puntaje >= (x.min as number) && !enDirectas.has(x.carrera) && x.carrera !== sueno)
    .sort((a, b) => (b.min as number) - (a.min as number))
    .slice(0, 10)
    .map(({ carrera, rango }) => ({ carrera, rango }));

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
        titulo: "¡Tu carrera soñada está al alcance!",
        texto:
          `Con ${puntaje} puntos, tu puntaje ya supera el corte de referencia más bajo publicado para ${sueno}` +
          (ciudad !== "todas" ? ` en ${ciudad}` : "") +
          ` (${mejor} puntos).${notaMejor} Revisa las fechas de inscripción y preséntate: tienes una oportunidad real.`,
      };
    } else if (mejor !== null) {
      const falta = mejor - puntaje;
      veredicto = {
        clase: "medio",
        titulo: `${sueno} pide ${mejor} puntos y tú tienes ${puntaje}`,
        texto:
          `Te faltan ${falta} puntos para el corte de referencia más bajo.${notaMejor} ` +
          "Eso no significa que no puedas: el corte cambia cada semestre, puedes repetir el ICFES y hay rutas por etapas. " +
          "Abajo tienes las oportunidades que sí tienes hoy y qué hacer para llegar a tu meta.",
      };
    } else if (RANGOS[sueno]) {
      const mm = rangoMinMax(RANGOS[sueno]);
      const [min, max] = mm ?? [null, null];
      if (min !== null && puntaje >= min) {
        veredicto = {
          clase: puntaje >= (max as number) ? "bueno" : "medio",
          titulo: `Tu puntaje está dentro del rango referencial de ${sueno}`,
          texto:
            `El rango referencial nacional para ${sueno} es de ${min} a ${max} puntos y tú tienes ${puntaje}. ` +
            "No hay un corte exacto publicado para esta carrera, pero con ese puntaje hay universidades donde puedes entrar: " +
            "revisa los cortes publicados abajo y consulta el portal de admisiones de la universidad que te interese.",
        };
      } else if (min !== null) {
        veredicto = {
          clase: "medio",
          titulo: `${sueno} pide alrededor de ${min} puntos y tú tienes ${puntaje}`,
          texto:
            `Te faltan ${min - puntaje} puntos para entrar al rango referencial nacional de ${sueno} (${min}–${max}). ` +
            "Eso no significa que no puedas: el corte cambia cada semestre, puedes repetir el ICFES y hay rutas por etapas. " +
            "Abajo tienes las oportunidades que sí tienes hoy y qué hacer para llegar a tu meta.",
        };
      } else {
        veredicto = {
          clase: "medio",
          titulo: `${sueno} en ${ciudad === "todas" ? "el país" : ciudad}`,
          texto:
            "No encontramos un corte publicado en escala global 0–500 para esa carrera en esa ciudad " +
            "(muchas universidades admiten por ponderado o examen propio). Abajo te mostramos cómo te admiten " +
            "en cada universidad.",
        };
      }
    } else {
      veredicto = {
        clase: "medio",
        titulo: `${sueno} en ${ciudad === "todas" ? "el país" : ciudad}`,
        texto:
          "No hay un corte ni un rango referencial publicado para esa carrera. " +
          "Eso no quiere decir que no puedas estudiarla: muchas universidades admiten por ponderado o examen propio, " +
          "y cada universidad publica sus requisitos en su portal de admisiones. Abajo te mostramos las universidades " +
          "que la ofrecen y cómo te admiten.",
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

  // Becas por puntaje: las de umbral solo si el puntaje lo alcanza
  // (">" si el mínimo es exclusivo); las por puesto siempre aplican.
  const becas = BECAS_PUNTAJE.filter(
    (b) => b.umbral === null || (b.masDe ? puntaje > b.umbral : puntaje >= b.umbral),
  );

  const consejos: string[] = [];
  if (puntaje < 250) {
    consejos.push(
      "Tu puntaje está por debajo de la media, pero tienes puertas abiertas: el SENA es gratis y no exige puntaje ICFES, y hay licenciaturas en universidades regionales desde unos 157 puntos.",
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
    porRango,
    becas,
    consejos,
    sinOpciones: directas.length === 0 && cerca.length === 0 && porRango.length === 0,
  };
}

// ---------- Render a HTML (cadenas, sin tocar el DOM) ----------

/** Panel desplegable con el pensum de una carrera. Con ejemplo real si lo
 * tenemos (Medicina, Ingeniería de Sistemas, Derecho); si no, la estructura
 * general del pregrado y el enlace a la página Pensum. Nunca inventa un
 * pensum detallado. */
function panelPensum(carrera: string): string {
  const ejemplo = pensumDe(carrera);
  if (ejemplo) {
    return (
      '<div class="pensum-panel oculto"><h4>Pensum de ejemplo — ' + esc(ejemplo.carrera) + " en " + esc(ejemplo.universidad) + "</h4>" +
      '<p class="meta">' + esc(ejemplo.meta) + "</p><ul>" +
      ejemplo.periodos.map((s) => "<li><b>" + esc(s.titulo) + ":</b> " + esc(s.materias) + "</li>").join("") +
      '</ul><p class="nota-pie">El pensum cambia un poco entre universidades: revisa la malla curricular en la página oficial de la universidad.</p></div>'
    );
  }
  const area = CARRERAS_CATALOGO.find((c) => c.carrera === carrera)?.area;
  return (
    '<div class="pensum-panel oculto"><h4>Pensum de ' + esc(carrera) + "</h4>" +
    (area ? '<p class="meta">Área: ' + esc(area) + "</p>" : "") +
    "<p>Todavía no tenemos el pensum detallado de esta carrera. En general, un pregrado en Colombia dura entre 8 y 12 semestres, con 1 crédito = 48 horas de trabajo, y se organiza en fundamentación, formación disciplinar y libre elección.</p>" +
    '<p class="nota-pie">Antes de decidir, revisa la malla curricular en la página oficial de la universidad o mira <a href="/pensum"><b>cómo es un pensum</b></a>.</p></div>'
  );
}

function tarjetaOpcion(
  o: Corte,
  nivel: { clase: string; texto: string },
): string {
  return (
    '<div class="opcion"><div><h4>' +
    esc(o.carrera) + ' <span class="nivel ' + nivel.clase + '">' + nivel.texto + "</span></h4>" +
    "<p><b>" + esc(o.universidad) + "</b> · " + esc(o.ciudad) + " · " + esc(o.tipo) + "</p>" +
    (o.nota ? "<p>" + esc(o.nota) + "</p>" : "") +
    '<p class="fuente-corte">Corte ' + esc(o.periodo) + " · Fuente: " + esc(o.fuente) + "</p>" +
    '<button type="button" class="btn-pensum" data-pensum>Ver pensum</button>' +
    ' <button type="button" class="btn-fav" data-fav-tipo="carrera" data-fav-nombre="' + esc(o.carrera) + '" aria-label="Guardar ' + esc(o.carrera) + ' en favoritas" aria-pressed="false"><i class="ph ph-star" aria-hidden="true"></i></button>' +
    '</div><div class="corte"><b>' + esc(String(o.corte)) + "</b><span>puntaje de corte</span></div></div>" +
    panelPensum(o.carrera)
  );
}

export function renderResultados(r: ResultadoSimulacion): string {
  let html = "";

  html +=
    '<div class="veredicto ' + r.veredicto.clase + '"><h3>' + esc(r.veredicto.titulo) + "</h3><p>" +
    esc(r.veredicto.texto) + "</p></div>";
  if (r.veredictoExtra) {
    html += '<p class="texto-muted">' + esc(r.veredictoExtra) + "</p>";
  }

  if (r.directas.length) {
    html += '<div class="grupo-resultados"><h3>Oportunidades directas — tu puntaje ya alcanza (' + r.directas.length + ")</h3>";
    r.directas.forEach((o) => {
      const margen = r.puntaje - o.corte;
      const nivel = margen >= 20 ? { clase: "seguro", texto: "Alcance seguro" } : { clase: "posible", texto: "Alcance posible" };
      html += tarjetaOpcion(o, nivel);
    });
    html += "</div>";
  }

  if (r.cerca.length) {
    html +=
      '<div class="grupo-resultados"><h3>Cerca de lograrlo — a menos de 40 puntos</h3>' +
      '<p class="nota-resultado">El corte cambia cada semestre: si te presentas, puedes entrar. Y si repites el ICFES, lo más probable es que lo superes.</p>';
    r.cerca.forEach((o) => {
      html += tarjetaOpcion(o, { clase: "cerca", texto: "Te faltan " + (o.corte - r.puntaje) + " puntos" });
    });
    html += "</div>";
  }

  if (r.porRango.length) {
    html +=
      '<div class="grupo-resultados"><h3>También por rango referencial — sin corte exacto publicado</h3>' +
      '<p class="nota-resultado">Estas carreras no tienen un corte exacto publicado, pero tu puntaje ya está dentro de su rango referencial nacional. Confirma el corte y los requisitos en el portal de admisiones de cada universidad.</p>';
    r.porRango.forEach((o) => {
      html +=
        '<div class="opcion"><div><h4>' + esc(o.carrera) + "</h4>" +
        "<p>Rango referencial nacional: <b>" + esc(o.rango) + " puntos</b></p>" +
        '<button type="button" class="btn-pensum" data-pensum>Ver pensum</button>' +
        ' <button type="button" class="btn-fav" data-fav-tipo="carrera" data-fav-nombre="' + esc(o.carrera) + '" aria-label="Guardar ' + esc(o.carrera) + ' en favoritas" aria-pressed="false"><i class="ph ph-star" aria-hidden="true"></i></button></div>' +
        '<div class="corte"><b>' + esc(o.rango) + "</b><span>rango referencial</span></div></div>" +
        panelPensum(o.carrera);
    });
    html += "</div>";
  }

  if (r.sinOpciones) {
    html +=
      '<div class="veredicto bajo"><h3>Con ' + r.puntaje + " puntos no encontramos cortes publicados que alcances" +
      (r.ciudad !== "todas" ? " en " + esc(r.ciudad) : "") +
      "</h3><p>Pero eso no significa que no puedas estudiar. Mira las opciones de abajo: el SENA es gratis, la gratuidad no depende del puntaje y puedes repetir el ICFES para subirlo.</p></div>";
  }

  // Becas según el puntaje: por umbral (si lo alcanza) y por puesto.
  if (r.becas.length) {
    const conUmbral = r.becas.filter((b) => b.umbral !== null);
    html += '<div class="grupo-resultados"><h3>Becas según tu puntaje</h3>';
    if (conUmbral.length) {
      html +=
        '<p class="nota-resultado">Con ' + r.puntaje +
        " puntos, estas becas por puntaje podrían servirte. Cada universidad fija su propio mínimo y cobertura: confirma en su portal de admisiones.</p>";
    } else {
      html +=
        '<p class="nota-resultado">Con ' + r.puntaje +
        " puntos aún no alcanzas los mínimos de becas por puntaje (abren desde 285 puntos), pero estas dos no dependen de un puntaje fijo sino de tu puesto en el departamento o en el país.</p>";
    }
    r.becas.forEach((b) => {
      html +=
        '<div class="opcion"><div><h4>' + esc(b.nombre) + "</h4><p>" + esc(b.texto) + "</p></div>" +
        '<div class="corte"><b>' + esc(b.etiqueta) + "</b><span>" + (b.umbral === null ? "sin puntaje mínimo" : "puntaje mínimo") + "</span></div></div>";
    });
    html +=
      '<p class="nota-pie">Detalle de cada beca en la página <a href="/becas"><b>Becas y ayudas</b></a>.</p></div>';
  }

  if (r.revisar.length) {
    // Sin carrera soñada, la lista completa es enorme: se muestran las 10 primeras.
    const mostrar = r.sueno ? r.revisar : r.revisar.slice(0, 10);
    const resto = r.revisar.length - mostrar.length;
    html +=
      '<div class="grupo-resultados"><h3>También revisa en ' + (r.ciudad === "todas" ? "tu ciudad" : esc(r.ciudad)) + "</h3>" +
      '<p class="nota-resultado">Estas universidades no admiten por el puntaje global 0–500, así que tu puntaje no se compara directo con su corte. Te mostramos su mecanismo y su corte en su propia escala para que lo consultes en su portal de admisiones. Si ponderan por áreas, calcula tu ponderado en la <a href="/ponderado"><b>calculadora de ponderado</b></a>.</p>';
    mostrar.forEach((o) => {
      html +=
        '<div class="opcion"><div><h4>' + esc(o.carrera) + "</h4>" +
        "<p><b>" + esc(o.universidad) + "</b> · " + esc(o.ciudad) + " · " + esc(o.mecanismo) + "</p>" +
        (o.nota ? "<p>" + esc(o.nota) + "</p>" : "") +
        '<p class="fuente-corte">Corte ' + esc(o.periodo) + "</p>" +
        '<button type="button" class="btn-pensum" data-pensum>Ver pensum</button>' +
        ' <button type="button" class="btn-fav" data-fav-tipo="carrera" data-fav-nombre="' + esc(o.carrera) + '" aria-label="Guardar ' + esc(o.carrera) + ' en favoritas" aria-pressed="false"><i class="ph ph-star" aria-hidden="true"></i></button></div>' +
        '<div class="corte"><b>' + esc(o.corte) + "</b><span>corte en su escala</span></div></div>" +
        panelPensum(o.carrera);
    });
    if (resto > 0) {
      html += '<p class="texto-muted texto-sm">Y ' + resto + " más — elige una carrera soñada arriba para ver solo las de tu interés.</p>";
    }
    html += "</div>";
  }

  if (r.alternativas.length) {
    html +=
      '<div class="grupo-resultados"><h3>Carreras parecidas que sí alcanzas hoy</h3>' +
      '<p class="nota-resultado">Si te gusta ' + esc(r.sueno) +
      ", estas carreras van por el mismo camino y ya las puedes estudiar mientras preparas tu meta.</p>";
    r.alternativas.forEach((o) => {
      html += tarjetaOpcion(o, { clase: "seguro", texto: "Alcance seguro" });
    });
    html += "</div>";
  }

  html +=
    '<div class="motivacion"><p class="frase">“Tu puntaje es un punto de partida, no una sentencia.”</p><h3>Tu plan desde hoy</h3><ul>' +
    r.consejos.map((c) => "<li>" + esc(c) + "</li>").join("") +
    "</ul></div>";

  // Guía de rutas cuando hay pocas o ninguna opción (o la soñada no alcanza).
  if (r.sinOpciones || (r.sueno && r.veredicto.clase === "medio")) {
    html +=
      '<div class="compartir"><h3>¿Y si no me alcanza?</h3>' +
      "<p>Hay más de un camino para llegar a tu carrera: SENA gratis, tecnólogo y transferencia, repetir el ICFES, sedes regionales o pedir el cambio. Mira las rutas paso a paso.</p>" +
      '<a class="btn" href="/si-no-me-alcanza">Ver qué hacer si no me alcanza <i class="ph ph-arrow-right" aria-hidden="true"></i></a></div>';
  }

  html +=
    '<div class="compartir"><h3>Comparte tus oportunidades</h3>' +
    "<p>Envíale tu resultado a tu familia o guárdalo para ti: por WhatsApp llega con tu puntaje y tus mejores opciones.</p>" +
    '<a class="btn btn-whatsapp" href="https://wa.me/?text=' + encodeURIComponent(textoCompartir(r)) + '" target="_blank" rel="noopener">Compartir por WhatsApp</a></div>';

  html +=
    '<p class="nota-pie">Recuerda: los cortes son de referencia y cambian cada semestre. Verifica requisitos, fechas y costos en el portal de admisiones de cada universidad.</p>';

  return html;
}

/** Texto para compartir el resultado por WhatsApp: puntaje, las 3
 * mejores opciones directas y 2 por rango, más la URL del simulador. */
function textoCompartir(r: ResultadoSimulacion): string {
  const lineas: string[] = [`Mi puntaje ICFES es ${r.puntaje} puntos.`];
  if (r.directas.length) {
    const top = r.directas
      .slice(0, 3)
      .map((o) => `${o.carrera} en ${o.universidad} (corte ${o.corte})`);
    lineas.push("Puedo estudiar: " + top.join("; ") + ".");
  }
  if (r.porRango.length) {
    const top = r.porRango.slice(0, 2).map((o) => `${o.carrera} (${o.rango})`);
    lineas.push("También por rango referencial: " + top.join("; ") + ".");
  }
  if (r.sinOpciones) {
    lineas.push(
      "No encontré cortes publicados que alcance, pero hay rutas: el SENA es gratis, puedo repetir el ICFES y las sedes regionales tienen cortes más bajos.",
    );
  }
  lineas.push("Lo calculé en Tu Carrera Sí: " + URL_SITIO + "/simulador");
  return lineas.join(" ");
}
