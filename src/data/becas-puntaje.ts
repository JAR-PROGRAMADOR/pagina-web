// Becas con umbral de puntaje ICFES ya investigado y verificado
// (ver ~/workspace/investigacion-orientacion-universitaria.md y la
// página de Becas). Solo umbrales publicados: no se inventa ningún
// mínimo. Las becas por puesto (Andrés Bello, Mejores Saber 11) no
// tienen puntaje mínimo fijo: dependen del puesto del estudiante.
export interface BecaPuntaje {
  nombre: string;
  nombre_en?: string;
  nombre_fr?: string;
  /** Puntaje mínimo publicado. null = sin mínimo fijo (depende del puesto). */
  umbral: number | null;
  /** true = el mínimo es exclusivo ("más de X puntos"). */
  masDe?: boolean;
  texto: string;
  texto_en?: string;
  texto_fr?: string;
  /** Texto corto para la columna de la derecha. */
  etiqueta: string;
  etiqueta_en?: string;
  etiqueta_fr?: string;
}

export const BECAS_PUNTAJE: BecaPuntaje[] = [
  {
    nombre: "Becas en universidades privadas (Icesi)",
    "nombre_en": "Scholarships at private universities (Icesi)",
    "nombre_fr": "Bourses dans les universités privées (Icesi)",
    umbral: 285,
    texto:
      "Al menos 7 universidades privadas dan becas ligadas al Saber 11, con coberturas del 20% al 100% de la matrícula. La primera abre desde 285 puntos (Universidad Icesi, Cali). Cada universidad fija su propio mínimo y cobertura.",
      "texto_en": "At least 7 private universities offer scholarships linked to Saber 11, covering 20% to 100% of tuition. The first one starts at 285 points (Universidad Icesi, Cali). Each university sets its own minimum and coverage.",
      "texto_fr": "Au moins 7 universités privées offrent des bourses liées au Saber 11, couvrant de 20% à 100% des frais de scolarité. La première commence à 285 points (Universidad Icesi, Cali). Chaque université fixe son propre minimum et sa propre couverture.",
    etiqueta: "285 puntos",
    "etiqueta_en": "285 points",
    "etiqueta_fr": "285 points",
  },
  {
    nombre: "Bachilleres Ecopetrol",
    umbral: 350,
    masDe: true,
    texto: "Beca que exige puntaje superior a 350 puntos en el Saber 11.",
    "texto_en": "Scholarship that requires a score above 350 points on Saber 11.",
    "texto_fr": "Bourse qui exige un score supérieur à 350 points au Saber 11.",
    etiqueta: "más de 350",
    "etiqueta_en": "over 350",
    "etiqueta_fr": "plus de 350",
  },
  {
    nombre: "Becas en privadas de puntaje alto (Sergio Arboleda)",
    "nombre_en": "High-score scholarships at private universities (Sergio Arboleda)",
    "nombre_fr": "Bourses pour scores élevés dans les universités privées (Sergio Arboleda)",
    umbral: 380,
    masDe: true,
    texto:
      "Las becas por puntaje en universidades privadas llegan hasta más de 380 puntos (por ejemplo, Universidad Sergio Arboleda). Cobertura según la universidad.",
      "texto_en": "Score-based scholarships at private universities go up to more than 380 points (for example, Universidad Sergio Arboleda). Coverage depends on the university.",
      "texto_fr": "Les bourses sur score dans les universités privées vont jusqu'à plus de 380 points (par exemple, Universidad Sergio Arboleda). Couverture selon l'université.",
    etiqueta: "más de 380",
    "etiqueta_en": "over 380",
    "etiqueta_fr": "plus de 380",
  },
  {
    nombre: "Beca Andrés Bello",
    umbral: null,
    texto:
      "Reconoce a los 50 mejores estudiantes del país y a los 10 mejores bachilleres de zonas rurales y urbanas. No tiene un puntaje mínimo fijo: depende de tu puesto.",
      "texto_en": "It recognizes the 50 best students in the country and the 10 best graduates from rural and urban areas. It has no fixed minimum score: it depends on your rank.",
      "texto_fr": "Elle récompense les 50 meilleurs élèves du pays et les 10 meilleurs bacheliers des zones rurales et urbaines. Elle n'a pas de score minimum fixe : cela dépend de ton classement.",
    etiqueta: "Top 50 del país",
    "etiqueta_en": "Top 50 in the country",
    "etiqueta_fr": "Top 50 du pays",
  },
  {
    nombre: "Subsidio Mejores Resultados Saber 11 (ICETEX)",
    umbral: null,
    texto:
      "No es crédito: no se devuelve. Para los 10 mejores bachilleres de cada departamento registrados en el Sisbén. Cubre hasta el 100% de la matrícula por semestre + sostenimiento.",
      "texto_en": "It is not a loan: it is not repaid. For the 10 best graduates of each department registered in Sisbén. It covers up to 100% of tuition per semester + living expenses.",
      "texto_fr": "Ce n'est pas un crédit : il ne se rembourse pas. Pour les 10 meilleurs bacheliers de chaque département inscrits au Sisbén. Elle couvre jusqu'à 100% des frais de scolarité par semestre + les frais de subsistance.",
    etiqueta: "Top 10 del depto.",
    "etiqueta_en": "Top 10 in the department",
    "etiqueta_fr": "Top 10 du département",
  },
];
