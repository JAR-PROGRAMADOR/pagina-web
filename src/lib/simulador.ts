// Lógica del simulador "Te ayudamos".
// Funciones puras: reciben puntaje, ciudad y carrera soñada, y devuelven
// el resultado clasificado. El render a HTML también vive aquí, pero no
// toca el DOM: el cableado con la página está en src/scripts/simulador-client.ts.
// Idioma: `simular` y `renderResultados` aceptan un `lang` opcional que
// por defecto es "es" (español byte-idéntico al original). Los campos de
// datos se traducen con lp() (hermanos _en/_fr en src/data/*).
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
import { t, lp, localizar, type Lang } from "./i18n";

/** URL pública del sitio (para compartir resultados). */
const URL_SITIO = "https://pagina-web.jerplay6.workers.dev";

export interface Banda {
  texto: string;
  clase: "bajo" | "medio" | "bueno";
}

/** Banda orientativa del puntaje global (el promedio nacional es ~256). */
export function bandaPuntaje(puntaje: number, lang: Lang = "es"): Banda {
  if (puntaje < 250) return { texto: t("sim.banda.bajo", lang), clase: "bajo" };
  if (puntaje < 300) return { texto: t("sim.banda.medio1", lang), clase: "medio" };
  if (puntaje < 350) return { texto: t("sim.banda.medio2", lang), clase: "medio" };
  if (puntaje < 400) return { texto: t("sim.banda.bueno1", lang), clase: "bueno" };
  return { texto: t("sim.banda.bueno2", lang), clase: "bueno" };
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

export function simular(puntaje: number, ciudad: string, sueno: string, lang: Lang = "es"): ResultadoSimulacion {
  const enCiudad = (o: { ciudad: string }) => ciudad === "todas" || o.ciudad === ciudad;
  const banda = bandaPuntaje(puntaje, lang);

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
    const notaMejor = mejorEntry && mejorEntry.nota ? " " + lp(mejorEntry, "nota", lang) : "";
    const lugar = ciudad === "todas" ? t("sim.lugar.pais", lang) : ciudad;

    if (mejor !== null && puntaje >= mejor) {
      veredicto = {
        clase: "bueno",
        titulo: t("sim.v.alcanza.titulo", lang),
        texto:
          t("sim.v.alcanza.t1", lang, { puntaje, sueno }) +
          (ciudad !== "todas" ? t("sim.v.alcanza.en", lang, { ciudad }) : "") +
          t("sim.v.alcanza.t2", lang, { mejor }) + notaMejor +
          t("sim.v.alcanza.t3", lang),
      };
    } else if (mejor !== null) {
      const falta = mejor - puntaje;
      veredicto = {
        clase: "medio",
        titulo: t("sim.v.faltan.titulo", lang, { sueno, mejor, puntaje }),
        texto:
          t("sim.v.faltan.t1", lang, { falta }) + notaMejor +
          t("sim.v.faltan.t2", lang),
      };
    } else if (RANGOS[sueno]) {
      const mm = rangoMinMax(RANGOS[sueno]);
      const [min, max] = mm ?? [null, null];
      if (min !== null && puntaje >= min) {
        veredicto = {
          clase: puntaje >= (max as number) ? "bueno" : "medio",
          titulo: t("sim.v.rangoDentro.titulo", lang, { sueno }),
          texto:
            t("sim.v.rangoDentro.t1", lang, { sueno, min, max, puntaje }) +
            t("sim.v.rangoDentro.t2", lang),
        };
      } else if (min !== null) {
        veredicto = {
          clase: "medio",
          titulo: t("sim.v.rangoFuera.titulo", lang, { sueno, min, puntaje }),
          texto:
            t("sim.v.rangoFuera.t1", lang, { falta: min - puntaje, sueno, min, max }) +
            t("sim.v.faltan.t2", lang),
        };
      } else {
        veredicto = {
          clase: "medio",
          titulo: t("sim.v.sinCorte.titulo", lang, { sueno, lugar }),
          texto: t("sim.v.sinCorte.t1", lang),
        };
      }
    } else {
      veredicto = {
        clase: "medio",
        titulo: t("sim.v.sinRango.titulo", lang, { sueno, lugar }),
        texto: t("sim.v.sinRango.t1", lang),
      };
    }
    if (deSueno.length === 0 && ciudad !== "todas") {
      veredictoExtra = t("sim.v.extra", lang, { sueno });
    }
  } else {
    veredicto = {
      clase: banda.clase,
      titulo: t("sim.v.sinSueno.titulo", lang, { puntaje, banda: banda.texto }),
      texto:
        t("sim.v.sinSueno.t1", lang) +
        (ciudad !== "todas" ? t("sim.v.sinSueno.enCiudad", lang, { ciudad }) : t("sim.v.sinSueno.enPais", lang)) +
        t("sim.v.sinSueno.t2", lang),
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
    consejos.push(t("sim.consejo.bajo", lang));
  } else if (puntaje < 300) {
    consejos.push(t("sim.consejo.medio", lang));
  }
  consejos.push(t("sim.consejo.repetir", lang));
  consejos.push(t("sim.consejo.gratuidad", lang));
  consejos.push(t("sim.consejo.regionales", lang));
  if (puntaje >= 285) {
    consejos.push(t("sim.consejo.becas285", lang));
  }
  if (sueno === "Medicina") {
    consejos.push(t("sim.consejo.medicina", lang));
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
function panelPensum(carrera: string, lang: Lang = "es"): string {
  const ejemplo = pensumDe(carrera);
  if (ejemplo) {
    return (
      '<div class="pensum-panel oculto"><h4>' + esc(t("sim.pensum.tituloEjemplo", lang, { carrera: ejemplo.carrera, universidad: ejemplo.universidad })) + "</h4>" +
      '<p class="meta">' + esc(lp(ejemplo, "meta", lang)) + "</p><ul>" +
      ejemplo.periodos.map((s) => "<li><b>" + esc(lp(s, "titulo", lang)) + ":</b> " + esc(s.materias) + "</li>").join("") +
      '</ul><p class="nota-pie">' + esc(t("sim.pensum.nota", lang)) + "</p></div>"
    );
  }
  const carreraObj = CARRERAS_CATALOGO.find((c) => c.carrera === carrera);
  const area = carreraObj?.area;
  return (
    '<div class="pensum-panel oculto"><h4>' + esc(t("sim.pensum.titulo", lang, { carrera })) + "</h4>" +
    (area && carreraObj ? '<p class="meta">' + esc(t("sim.pensum.area", lang, { area: lp(carreraObj, "area", lang) })) + "</p>" : "") +
    "<p>" + esc(t("sim.pensum.sinDetalle", lang)) + "</p>" +
    '<p class="nota-pie">' + esc(t("sim.pensum.notaLink1", lang)) + ' <a href="' + localizar("/pensum", lang) + '"><b>' + esc(t("sim.pensum.notaLink2", lang)) + "</b></a>" + esc(t("sim.pensum.notaFin", lang)) + "</p></div>"
  );
}

function tarjetaOpcion(
  o: Corte,
  nivel: { clase: string; texto: string },
  lang: Lang = "es",
): string {
  return (
    '<div class="opcion"><div><h4>' +
    esc(o.carrera) + ' <span class="nivel ' + nivel.clase + '">' + nivel.texto + "</span></h4>" +
    "<p><b>" + esc(o.universidad) + "</b> · " + esc(o.ciudad) + " · " + esc(t(o.tipo === "Pública" ? "uniitem.sector.publica" : "uniitem.sector.privada", lang)) + "</p>" +
    (o.nota ? "<p>" + esc(lp(o, "nota", lang)) + "</p>" : "") +
    '<p class="fuente-corte">' + esc(t("sim.nivel.fuente", lang, { periodo: o.periodo, fuente: o.fuente })) + "</p>" +
    '<button type="button" class="btn-pensum" data-pensum>' + esc(t("sim.pensum.ver", lang)) + "</button>" +
    ' <button type="button" class="btn-fav" data-fav-tipo="carrera" data-fav-nombre="' + esc(o.carrera) + '" aria-label="' + esc(t("fav.aria.guardar", lang, { nombre: o.carrera })) + '" aria-pressed="false"><i class="ph ph-star" aria-hidden="true"></i></button>' +
    '</div><div class="corte"><b>' + esc(String(o.corte)) + "</b><span>" + esc(t("sim.nivel.corte", lang)) + "</span></div></div>" +
    panelPensum(o.carrera, lang)
  );
}

export function renderResultados(r: ResultadoSimulacion, lang: Lang = "es"): string {
  let html = "";

  html +=
    '<div class="veredicto ' + r.veredicto.clase + '"><h3>' + esc(r.veredicto.titulo) + "</h3><p>" +
    esc(r.veredicto.texto) + "</p></div>";
  if (r.veredictoExtra) {
    html += '<p class="texto-muted">' + esc(r.veredictoExtra) + "</p>";
  }

  if (r.directas.length) {
    html += '<div class="grupo-resultados"><h3>' + esc(t("sim.r.directas", lang, { n: r.directas.length })) + "</h3>";
    r.directas.forEach((o) => {
      const margen = r.puntaje - o.corte;
      const nivel = margen >= 20 ? { clase: "seguro", texto: t("sim.nivel.seguro", lang) } : { clase: "posible", texto: t("sim.nivel.posible", lang) };
      html += tarjetaOpcion(o, nivel, lang);
    });
    html += "</div>";
  }

  if (r.cerca.length) {
    html +=
      '<div class="grupo-resultados"><h3>' + esc(t("sim.r.cerca.titulo", lang)) + "</h3>" +
      '<p class="nota-resultado">' + esc(t("sim.r.cerca.nota", lang)) + "</p>";
    r.cerca.forEach((o) => {
      html += tarjetaOpcion(o, { clase: "cerca", texto: t("sim.nivel.cerca", lang, { n: o.corte - r.puntaje }) }, lang);
    });
    html += "</div>";
  }

  if (r.porRango.length) {
    html +=
      '<div class="grupo-resultados"><h3>' + esc(t("sim.r.porRango.titulo", lang)) + "</h3>" +
      '<p class="nota-resultado">' + esc(t("sim.r.porRango.nota", lang)) + "</p>";
    r.porRango.forEach((o) => {
      html +=
        '<div class="opcion"><div><h4>' + esc(o.carrera) + "</h4>" +
        "<p>" + esc(t("sim.nivel.rangoNacional", lang, { rango: o.rango })) + "</p>" +
        '<button type="button" class="btn-pensum" data-pensum>' + esc(t("sim.pensum.ver", lang)) + "</button>" +
        ' <button type="button" class="btn-fav" data-fav-tipo="carrera" data-fav-nombre="' + esc(o.carrera) + '" aria-label="' + esc(t("fav.aria.guardar", lang, { nombre: o.carrera })) + '" aria-pressed="false"><i class="ph ph-star" aria-hidden="true"></i></button></div>' +
        '<div class="corte"><b>' + esc(o.rango) + "</b><span>" + esc(t("sim.nivel.rangoRef", lang)) + "</span></div></div>" +
        panelPensum(o.carrera, lang);
    });
    html += "</div>";
  }

  if (r.sinOpciones) {
    html +=
      '<div class="veredicto bajo"><h3>' + esc(t("sim.r.sinOpciones.titulo", lang, { puntaje: r.puntaje })) +
      (r.ciudad !== "todas" ? esc(t("sim.r.sinOpciones.en", lang, { ciudad: r.ciudad })) : "") +
      "</h3><p>" + esc(t("sim.r.sinOpciones.texto", lang)) + "</p></div>";
  }

  // Becas según el puntaje: por umbral (si lo alcanza) y por puesto.
  if (r.becas.length) {
    const conUmbral = r.becas.filter((b) => b.umbral !== null);
    html += '<div class="grupo-resultados"><h3>' + esc(t("sim.r.becas.titulo", lang)) + "</h3>";
    if (conUmbral.length) {
      html += '<p class="nota-resultado">' + esc(t("sim.r.becas.notaCon", lang, { puntaje: r.puntaje })) + "</p>";
    } else {
      html += '<p class="nota-resultado">' + esc(t("sim.r.becas.notaSin", lang, { puntaje: r.puntaje })) + "</p>";
    }
    r.becas.forEach((b) => {
      html +=
        '<div class="opcion"><div><h4>' + esc(lp(b, "nombre", lang)) + "</h4><p>" + esc(lp(b, "texto", lang)) + "</p></div>" +
        '<div class="corte"><b>' + esc(lp(b, "etiqueta", lang)) + "</b><span>" + esc(t(b.umbral === null ? "sim.nivel.sinMinimo" : "sim.nivel.conMinimo", lang)) + "</span></div></div>";
    });
    html +=
      '<p class="nota-pie">' + esc(t("sim.r.becas.pie", lang)) + ' <a href="' + localizar("/becas", lang) + '"><b>' + esc(t("sim.r.becas.pieLink", lang)) + "</b></a>.</p></div>";
  }

  if (r.revisar.length) {
    // Sin carrera soñada, la lista completa es enorme: se muestran las 10 primeras.
    const mostrar = r.sueno ? r.revisar : r.revisar.slice(0, 10);
    const resto = r.revisar.length - mostrar.length;
    html +=
      '<div class="grupo-resultados"><h3>' + esc(t("sim.r.revisar.titulo", lang, { lugar: r.ciudad === "todas" ? t("sim.r.revisar.tuCiudad", lang) : r.ciudad })) + "</h3>" +
      '<p class="nota-resultado">' + esc(t("sim.r.revisar.nota", lang)) + ' <a href="' + localizar("/ponderado", lang) + '"><b>' + esc(t("sim.r.revisar.notaLink", lang)) + "</b></a>.</p>";
    mostrar.forEach((o) => {
      html +=
        '<div class="opcion"><div><h4>' + esc(o.carrera) + "</h4>" +
        "<p><b>" + esc(o.universidad) + "</b> · " + esc(o.ciudad) + " · " + esc(lp(o, "mecanismo", lang)) + "</p>" +
        (o.nota ? "<p>" + esc(lp(o, "nota", lang)) + "</p>" : "") +
        '<p class="fuente-corte">' + esc(t("sim.nivel.fuenteSin", lang, { periodo: o.periodo })) + "</p>" +
        '<button type="button" class="btn-pensum" data-pensum>' + esc(t("sim.pensum.ver", lang)) + "</button>" +
        ' <button type="button" class="btn-fav" data-fav-tipo="carrera" data-fav-nombre="' + esc(o.carrera) + '" aria-label="' + esc(t("fav.aria.guardar", lang, { nombre: o.carrera })) + '" aria-pressed="false"><i class="ph ph-star" aria-hidden="true"></i></button></div>' +
        '<div class="corte"><b>' + esc(lp(o, "corte", lang)) + "</b><span>" + esc(t("sim.nivel.corteEscala", lang)) + "</span></div></div>" +
        panelPensum(o.carrera, lang);
    });
    if (resto > 0) {
      html += '<p class="texto-muted texto-sm">' + esc(t("sim.r.revisar.resto", lang, { n: resto })) + "</p>";
    }
    html += "</div>";
  }

  if (r.alternativas.length) {
    html +=
      '<div class="grupo-resultados"><h3>' + esc(t("sim.r.alternativas.titulo", lang)) + "</h3>" +
      '<p class="nota-resultado">' + esc(t("sim.r.alternativas.nota", lang, { sueno: r.sueno })) + "</p>";
    r.alternativas.forEach((o) => {
      html += tarjetaOpcion(o, { clase: "seguro", texto: t("sim.nivel.seguro", lang) }, lang);
    });
    html += "</div>";
  }

  html +=
    '<div class="motivacion"><p class="frase">' + esc(t("sim.r.plan.frase", lang)) + '</p><h3>' + esc(t("sim.r.plan.titulo", lang)) + "</h3><ul>" +
    r.consejos.map((c) => "<li>" + esc(c) + "</li>").join("") +
    "</ul></div>";

  // Guía de rutas cuando hay pocas o ninguna opción (o la soñada no alcanza).
  if (r.sinOpciones || (r.sueno && r.veredicto.clase === "medio")) {
    html +=
      '<div class="compartir"><h3>' + esc(t("sim.r.guia.titulo", lang)) + "</h3>" +
      "<p>" + esc(t("sim.r.guia.texto", lang)) + "</p>" +
      '<a class="btn" href="' + localizar("/si-no-me-alcanza", lang) + '">' + esc(t("sim.r.guia.btn", lang)) + ' <i class="ph ph-arrow-right" aria-hidden="true"></i></a></div>';
  }

  html +=
    '<div class="compartir"><h3>' + esc(t("sim.r.compartir.titulo", lang)) + "</h3>" +
    "<p>" + esc(t("sim.r.compartir.texto", lang)) + "</p>" +
    '<a class="btn btn-whatsapp" href="https://wa.me/?text=' + encodeURIComponent(textoCompartir(r, lang)) + '" target="_blank" rel="noopener">' + esc(t("sim.r.compartir.btn", lang)) + "</a></div>";

  html +=
    '<p class="nota-pie">' + esc(t("sim.r.notaPie", lang)) + "</p>";

  return html;
}

/** Texto para compartir el resultado por WhatsApp: puntaje, las 3
 * mejores opciones directas y 2 por rango, más la URL del simulador. */
function textoCompartir(r: ResultadoSimulacion, lang: Lang = "es"): string {
  const lineas: string[] = [t("sim.wa.puntaje", lang, { puntaje: r.puntaje })];
  if (r.directas.length) {
    const top = r.directas
      .slice(0, 3)
      .map((o) => `${o.carrera} en ${o.universidad} (corte ${o.corte})`);
    lineas.push(t("sim.wa.directas", lang, { lista: top.join("; ") }));
  }
  if (r.porRango.length) {
    const top = r.porRango.slice(0, 2).map((o) => `${o.carrera} (${o.rango})`);
    lineas.push(t("sim.wa.rango", lang, { lista: top.join("; ") }));
  }
  if (r.sinOpciones) {
    lineas.push(t("sim.wa.sinOpciones", lang));
  }
  lineas.push(t("sim.wa.cierre", lang, { url: URL_SITIO + localizar("/simulador", lang) }));
  return lineas.join(" ");
}
