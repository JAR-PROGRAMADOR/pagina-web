// Alertas de inscripciones: estado en vivo de cada universidad según la
// fecha de hoy del navegador (NO del build: el build congelaría la fecha).
// Todas las funciones son puras y reciben `hoy` como parámetro, para
// poder probarlas con fechas fijas. Las fechas ISO se interpretan en la
// zona horaria local del usuario: "2026-12-10" es el 10 de diciembre
// donde esté, no la medianoche UTC (que en Colombia sería el 9 por la
// noche). Datos en src/data/calendario.ts (apertura/cierre ISO).
// Idioma: las funciones de texto aceptan un `lang` opcional que por
// defecto es "es" (el test jsdom las llama con un solo argumento y
// espera español).
import type { EntradaCalendario } from "../data/calendario";
import { t, MESES_CORTO, MESES_LARGO, type Lang } from "./i18n";

export type EstadoInscripcion = "abierta" | "por-abrir" | "cerrada" | "sin-fechas";

const MS_POR_DIA = 24 * 60 * 60 * 1000;

/** Parsea "YYYY-MM-DD" como fecha local a medianoche; null si no es válida. */
export function parseFechaISO(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const fecha = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (fecha.getFullYear() !== Number(m[1]) || fecha.getMonth() !== Number(m[2]) - 1 || fecha.getDate() !== Number(m[3])) return null;
  return fecha;
}

/** La fecha local de `fecha` (o de hoy) a medianoche: el día, sin la hora. */
export function inicioDelDia(fecha: Date = new Date()): Date {
  return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
}

/** Días enteros desde `hoy` (a medianoche) hasta la fecha ISO. Negativo si ya pasó. */
export function diasHasta(hoy: Date, iso: string): number | null {
  const fecha = parseFechaISO(iso);
  if (!fecha) return null;
  return Math.round((fecha.getTime() - inicioDelDia(hoy).getTime()) / MS_POR_DIA);
}

/** Días que faltan para que cierre la inscripción; null si no hay cierre. */
export function diasParaCierre(e: EntradaCalendario, hoy: Date): number | null {
  return e.cierre ? diasHasta(hoy, e.cierre) : null;
}

/** Días que faltan para que abra la inscripción; null si no hay apertura. */
export function diasParaApertura(e: EntradaCalendario, hoy: Date): number | null {
  return e.apertura ? diasHasta(hoy, e.apertura) : null;
}

/**
 * Estado de una entrada según la fecha de hoy:
 * - "abierta": hoy entre apertura y cierre (o hoy ≤ cierre si no hay apertura).
 * - "por-abrir": hoy < apertura.
 * - "cerrada": hoy > cierre.
 * - "sin-fechas": sin cierre publicado.
 */
export function estadoInscripcion(e: EntradaCalendario, hoy: Date): EstadoInscripcion {
  const cierre = diasParaCierre(e, hoy);
  if (cierre === null) return "sin-fechas";
  if (cierre < 0) return "cerrada";
  const apertura = diasParaApertura(e, hoy);
  if (apertura !== null && apertura > 0) return "por-abrir";
  return "abierta";
}

/** "10 dic 2026" en español, desde una fecha ISO. "" si no es válida. */
export function formatearFecha(iso: string, lang: Lang = "es"): string {
  const fecha = parseFechaISO(iso);
  if (!fecha) return "";
  return `${fecha.getDate()} ${MESES_CORTO[lang][fecha.getMonth()]} ${fecha.getFullYear()}`;
}

/** "1 de diciembre de 2026" en español, desde una fecha. */
export function formatearFechaLarga(fecha: Date, lang: Lang = "es"): string {
  const d = inicioDelDia(fecha);
  return t("cal.fechaLarga", lang, {
    dia: d.getDate(),
    mes: MESES_LARGO[lang][d.getMonth()],
    ano: d.getFullYear(),
  });
}

/** "cierra hoy" / "cierra mañana" / "faltan N días" (N = días para el cierre). */
export function textoCierre(dias: number, lang: Lang = "es"): string {
  if (dias === 0) return t("cal.cierre.hoy", lang);
  if (dias === 1) return t("cal.cierre.manana", lang);
  return t("cal.cierre.dias", lang, { n: dias });
}

/** "abre hoy" / "abre mañana" / "abre en N días" (N = días para la apertura). */
export function textoApertura(dias: number, lang: Lang = "es"): string {
  if (dias === 0) return t("cal.apertura.hoy", lang);
  if (dias === 1) return t("cal.apertura.manana", lang);
  return t("cal.apertura.dias", lang, { n: dias });
}

export interface EntradaConEstado {
  entrada: EntradaCalendario;
  estado: EstadoInscripcion;
  /** Días para el cierre (null si no hay cierre). Negativo si ya cerró. */
  diasCierre: number | null;
  /** Días para la apertura (null si no hay apertura). Negativo si ya abrió. */
  diasApertura: number | null;
}

export interface GruposAlertas {
  /** Abiertas que cierran en ≤ 7 días (incluido hoy), de la más urgente a la menos. */
  cierranPronto: EntradaConEstado[];
  /** Abiertas que cierran en más de 7 días, de la que cierra antes a la de después. */
  abiertas: EntradaConEstado[];
  /** Por abrir en ≤ 14 días, de la que abre antes a la de después. */
  abrenPronto: EntradaConEstado[];
  /** Ya cerradas, de la que cerró más reciente a la más antigua. */
  cerradas: EntradaConEstado[];
  /** Sin fecha de cierre publicada. */
  sinFechas: EntradaConEstado[];
}

function conEstado(e: EntradaCalendario, hoy: Date): EntradaConEstado {
  return {
    entrada: e,
    estado: estadoInscripcion(e, hoy),
    diasCierre: diasParaCierre(e, hoy),
    diasApertura: diasParaApertura(e, hoy),
  };
}

/** Agrupa las entradas por estado y urgencia, con el orden de cada grupo. */
export function agruparAlertas(entradas: EntradaCalendario[], hoy: Date): GruposAlertas {
  const grupos: GruposAlertas = { cierranPronto: [], abiertas: [], abrenPronto: [], cerradas: [], sinFechas: [] };
  for (const e of entradas) {
    const c = conEstado(e, hoy);
    if (c.estado === "sin-fechas") {
      grupos.sinFechas.push(c);
    } else if (c.estado === "cerrada") {
      grupos.cerradas.push(c);
    } else if (c.estado === "por-abrir") {
      if (c.diasApertura !== null && c.diasApertura <= 14) grupos.abrenPronto.push(c);
    } else if (c.diasCierre !== null && c.diasCierre <= 7) {
      grupos.cierranPronto.push(c);
    } else {
      grupos.abiertas.push(c);
    }
  }
  // La más urgente primero: menos días para el cierre.
  grupos.cierranPronto.sort((a, b) => (a.diasCierre ?? 0) - (b.diasCierre ?? 0));
  grupos.abiertas.sort((a, b) => (a.diasCierre ?? 0) - (b.diasCierre ?? 0));
  // La que abre antes primero.
  grupos.abrenPronto.sort((a, b) => (a.diasApertura ?? 0) - (b.diasApertura ?? 0));
  // La que cerró más reciente primero (menos días desde el cierre).
  grupos.cerradas.sort((a, b) => (b.diasCierre ?? 0) - (a.diasCierre ?? 0));
  return grupos;
}

// ---------- Seguir universidades ("Mis alertas") ----------
// Se guarda solo en el navegador (localStorage, clave "tu-carrera-alertas"):
// la lista de nombres de universidad seguidos. Mismo patrón que
// src/lib/favoritas.ts. Las funciones puras no tocan el DOM.

export const CLAVE_ALERTAS = "tu-carrera-alertas";

/** Lee las universidades seguidas; [] si no hay nada o el dato está roto. */
export function leerSeguidas(): string[] {
  try {
    const raw = localStorage.getItem(CLAVE_ALERTAS);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as unknown[]).filter((n): n is string => typeof n === "string" && !!n);
  } catch {
    return [];
  }
}

export function guardarSeguidas(nombres: string[]): void {
  try {
    localStorage.setItem(CLAVE_ALERTAS, JSON.stringify(nombres));
  } catch {
    // Navegador sin almacenamiento: el botón simplemente no persiste.
  }
}

export function esSeguida(seguidas: string[], nombre: string): boolean {
  return seguidas.includes(nombre);
}

/** Agrega el nombre si no está, o lo quita si ya está. Devuelve la lista nueva. */
export function alternarSeguida(seguidas: string[], nombre: string): string[] {
  if (esSeguida(seguidas, nombre)) return seguidas.filter((n) => n !== nombre);
  return [...seguidas, nombre];
}
