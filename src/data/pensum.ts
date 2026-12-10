// Ejemplos reales de pensum, con su fuente. Una sola fuente de verdad:
// la usa la página Pensum y el panel "Ver pensum" de los resultados del simulador.
// El pensum cambia un poco entre universidades: cada ejemplo indica de qué
// universidad es, y el panel lo aclara.
export interface PensumPeriodo {
  titulo: string;
  titulo_en?: string;
  titulo_fr?: string;
  materias: string;
}

export interface PensumEjemplo {
  carrera: string;
  universidad: string;
  meta: string;
  meta_en?: string;
  meta_fr?: string;
  periodos: PensumPeriodo[];
}

export const PENSUM_EJEMPLOS: PensumEjemplo[] = [
  {
    carrera: "Medicina",
    universidad: "Univ. Nacional (Bogotá)",
    meta: "12 semestres · 256 créditos · Acuerdo 17 de 2025",
    "meta_en": "12 semesters · 256 credits · Acuerdo 17 de 2025",
    "meta_fr": "12 semestres · 256 crédits · Acuerdo 17 de 2025",
    periodos: [
      { titulo: "Sem. 1", materias: "Embriología, Histología I, Química básica para la salud, Introducción a la fisiología, Salud y sociedad." },
      { titulo: "Sem. 2", materias: "Histología II, Anatomía I, Bioquímica I, Fisiología I, Medicina y sociedad." },
      { titulo: "Sem. 3–4", materias: "Anatomía II, Genética, Biología molecular, Fisiología II, Inmunología, Patología general." },
      { titulo: "Sem. 5", materias: "Microbiología, Parasitología, Epidemiología, Patología especial, Introducción a la medicina interna." },
      { titulo: "Sem. 11–12", materias: "Internado rotatorio (Cirugía, Pediatría, Medicina Interna, Ginecología, Urgencias) y trabajo de grado." },
    ],
  },
  {
    carrera: "Ingeniería de Sistemas",
    universidad: "Univ. Nacional",
    meta: "10 semestres · 165 créditos (Bogotá) / 168 (Medellín)",
    "meta_en": "10 semesters · 165 credits (Bogotá) / 168 (Medellín)",
    "meta_fr": "10 semestres · 165 crédits (Bogotá) / 168 (Medellín)",
    periodos: [
      { titulo: "Sem. 1", materias: "Fundamentos de Programación, Matemáticas Discretas, Introducción a la Ingeniería de Sistemas, Competencias Comunicativas." },
      { titulo: "Sem. 2", materias: "Programación Orientada a Objetos, Cálculo Diferencial, Álgebra Lineal." },
      { titulo: "Sem. 3", materias: "Estructuras de Datos, Física I, Proyecto Integrador." },
      { titulo: "Sem. 4–5", materias: "Bases de Datos, Ingeniería de Software, Programación Web, Estadística." },
      { titulo: "Sem. 6–10", materias: "Análisis de Datos, electivas, Práctica Profesional y Proyecto de Grado." },
    ],
  },
  {
    carrera: "Derecho",
    universidad: "UNAD",
    meta: "10 periodos · 169 créditos · SNIES 110569",
    "meta_en": "10 terms · 169 credits · SNIES 110569",
    "meta_fr": "10 périodes · 169 crédits · SNIES 110569",
    periodos: [
      { titulo: "Periodo 1", "titulo_en": "Term 1", "titulo_fr": "Période 1", materias: "Introducción al Derecho, Historia de las Ideas Políticas, Sujetos de Derecho." },
      { titulo: "Periodo 2", "titulo_en": "Term 2", "titulo_fr": "Période 2", materias: "Sociología Jurídica, Derecho Constitucional General, Derechos Humanos." },
      { titulo: "Periodo 3–4", "titulo_en": "Terms 3–4", "titulo_fr": "Périodes 3–4", materias: "Filosofía del Derecho, Derecho Constitucional Colombiano, Derecho Penal Básico." },
      { titulo: "Periodo 5–6", "titulo_en": "Terms 5–6", "titulo_fr": "Périodes 5–6", materias: "Derecho Procesal, Derecho Administrativo, Derecho de Familia, Mecanismos Alternativos de Solución de Conflictos." },
      { titulo: "Periodo 7–10", "titulo_en": "Terms 7–10", "titulo_fr": "Périodes 7–10", materias: "Consultorios Jurídicos (Laboral, Penal, Privado y Público) e Investigación Jurídica." },
    ],
  },
];

/** Ejemplo real de pensum para una carrera, si lo tenemos. */
export function pensumDe(carrera: string): PensumEjemplo | undefined {
  return PENSUM_EJEMPLOS.find((p) => p.carrera === carrera);
}
