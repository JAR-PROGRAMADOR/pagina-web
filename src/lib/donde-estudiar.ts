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
  mecanismo_en?: string;
  mecanismo_fr?: string;
  /** Corte en su escala (número global o texto del ponderado/examen). */
  corte: string;
  corte_en?: string;
  corte_fr?: string;
  periodo: string;
  fuente?: string;
  nota?: string;
  nota_en?: string;
  nota_fr?: string;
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
      nota_en: c.nota_en || undefined,
      nota_fr: c.nota_fr || undefined,
    });
  }
  for (const r of REVISAR) {
    (indice[r.carrera] ??= []).push({
      universidad: r.universidad,
      ciudad: r.ciudad,
      mecanismo: r.mecanismo,
      mecanismo_en: r.mecanismo_en || undefined,
      mecanismo_fr: r.mecanismo_fr || undefined,
      corte: r.corte,
      corte_en: r.corte_en || undefined,
      corte_fr: r.corte_fr || undefined,
      periodo: r.periodo,
      nota: r.nota || undefined,
      nota_en: r.nota_en || undefined,
      nota_fr: r.nota_fr || undefined,
    });
  }
  for (const lista of Object.values(indice)) {
    lista.sort((a, b) => a.universidad.localeCompare(b.universidad, "es"));
  }
  return indice;
}
