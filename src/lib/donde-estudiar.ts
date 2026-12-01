// Índice inverso para "¿Dónde puedo estudiar esta carrera?": a partir
// de los datos YA verificados (cortes.ts + revisar.ts), agrupa por
// carrera las universidades con dato publicado. No inventa nada: solo
// aparecen las universidades con corte o mecanismo publicado.
import { CORTES } from "../data/cortes";
import { REVISAR } from "../data/revisar";

export interface OfertaCarrera {
  universidad: string;
  ciudad: string;
  tipo?: string;
  /** "Corte global ICFES (0–500)" o el mecanismo de la universidad. */
  mecanismo: string;
  /** Corte en su escala (número global o texto del ponderado/examen). */
  corte: string;
  periodo: string;
  fuente?: string;
  nota?: string;
}

export function indiceDondeEstudiar(): Record<string, OfertaCarrera[]> {
  const indice: Record<string, OfertaCarrera[]> = {};
  for (const c of CORTES) {
    (indice[c.carrera] ??= []).push({
      universidad: c.universidad,
      ciudad: c.ciudad,
      tipo: c.tipo,
      mecanismo: "Corte global ICFES (0–500)",
      corte: String(c.corte),
      periodo: c.periodo,
      fuente: c.fuente,
      nota: c.nota || undefined,
    });
  }
  for (const r of REVISAR) {
    (indice[r.carrera] ??= []).push({
      universidad: r.universidad,
      ciudad: r.ciudad,
      mecanismo: r.mecanismo,
      corte: r.corte,
      periodo: r.periodo,
      nota: r.nota || undefined,
    });
  }
  for (const lista of Object.values(indice)) {
    lista.sort((a, b) => a.universidad.localeCompare(b.universidad, "es"));
  }
  return indice;
}
