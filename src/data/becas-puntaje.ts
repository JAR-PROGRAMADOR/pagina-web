// Becas con umbral de puntaje ICFES ya investigado y verificado
// (ver ~/workspace/investigacion-orientacion-universitaria.md y la
// página de Becas). Solo umbrales publicados: no se inventa ningún
// mínimo. Las becas por puesto (Andrés Bello, Mejores Saber 11) no
// tienen puntaje mínimo fijo: dependen del puesto del estudiante.
export interface BecaPuntaje {
  nombre: string;
  /** Puntaje mínimo publicado. null = sin mínimo fijo (depende del puesto). */
  umbral: number | null;
  /** true = el mínimo es exclusivo ("más de X puntos"). */
  masDe?: boolean;
  texto: string;
  /** Texto corto para la columna de la derecha. */
  etiqueta: string;
}

export const BECAS_PUNTAJE: BecaPuntaje[] = [
  {
    nombre: "Becas en universidades privadas (Icesi)",
    umbral: 285,
    texto:
      "Al menos 7 universidades privadas dan becas ligadas al Saber 11, con coberturas del 20% al 100% de la matrícula. La primera abre desde 285 puntos (Universidad Icesi, Cali). Cada universidad fija su propio mínimo y cobertura.",
    etiqueta: "285 puntos",
  },
  {
    nombre: "Bachilleres Ecopetrol",
    umbral: 350,
    masDe: true,
    texto: "Beca que exige puntaje superior a 350 puntos en el Saber 11.",
    etiqueta: "más de 350",
  },
  {
    nombre: "Becas en privadas de puntaje alto (Sergio Arboleda)",
    umbral: 380,
    masDe: true,
    texto:
      "Las becas por puntaje en universidades privadas llegan hasta más de 380 puntos (por ejemplo, Universidad Sergio Arboleda). Cobertura según la universidad.",
    etiqueta: "más de 380",
  },
  {
    nombre: "Beca Andrés Bello",
    umbral: null,
    texto:
      "Reconoce a los 50 mejores estudiantes del país y a los 10 mejores bachilleres de zonas rurales y urbanas. No tiene un puntaje mínimo fijo: depende de tu puesto.",
    etiqueta: "Top 50 del país",
  },
  {
    nombre: "Subsidio Mejores Resultados Saber 11 (ICETEX)",
    umbral: null,
    texto:
      "No es crédito: no se devuelve. Para los 10 mejores bachilleres de cada departamento registrados en el Sisbén. Cubre hasta el 100% de la matrícula por semestre + sostenimiento.",
    etiqueta: "Top 10 del depto.",
  },
];
