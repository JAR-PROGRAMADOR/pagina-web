// Comparar carreras: agrupa los cortes exactos ya verificados
// (src/data/cortes.ts) por carrera. No inventa nada: solo aparecen
// los cortes publicados; una carrera sin cortes publicados no tiene
// entrada en el mapa y la tabla muestra "sin corte publicado".
import { CORTES, type Corte } from "../data/cortes";

export function cortesPorCarrera(): Record<string, Corte[]> {
  const mapa: Record<string, Corte[]> = {};
  for (const c of CORTES) {
    (mapa[c.carrera] ??= []).push(c);
  }
  for (const lista of Object.values(mapa)) {
    lista.sort((a, b) => a.universidad.localeCompare(b.universidad, "es"));
  }
  return mapa;
}
