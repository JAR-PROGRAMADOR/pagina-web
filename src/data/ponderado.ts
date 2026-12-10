// Calculadora de puntaje ponderado: pesos por área del Saber 11 y cortes
// (último admitido) verificados. Detalle y fuentes en
// ~/workspace/investigacion-ponderado.md y en
// investigacion-ponderado-{univalle,distrital,cordoba,cartagena}.md.
// Reglas: los pesos de cada programa suman 100; el ponderado va en
// escala 0–100; el corte cambia cada semestre (se etiqueta el periodo).
// Programas con prueba específica (PE > 0) no se comparan con el corte:
// el ponderado del ICFES es solo una parte de su puntaje.
// Cartagena NO tiene pesos publicados: solo aparece como tarjeta
// informativa (ver PONDERADO_SIN_PESOS), no como opción calculable.

export interface PesosPonderado {
  lc: number;
  mat: number;
  soc: number;
  cn: number;
  ing: number;
}

export interface ProgramaPonderado {
  universidad: string;
  programa: string;
  pesos: PesosPonderado;
  /** Corte ponderado 0–100 publicado (último admitido). */
  corte?: number;
  periodoCorte?: string;
  /** % de prueba específica (0 si no aplica). Si > 0, el ICFES no basta. */
  pruebaEspecifica?: number;
  /** Referencia (primer admitido) cuando no hay corte oficial. */
  referencia?: number;
  periodoReferencia?: string;
  periodoReferencia_en?: string;
  periodoReferencia_fr?: string;
  nota?: string;
  nota_en?: string;
  nota_fr?: string;
}

export const PROGRAMAS_PONDERADO: ProgramaPonderado[] = [
  { universidad: "Universidad del Valle", programa: "Administración Pública (diurna)", pesos: { lc: 25.0, mat: 20.0, soc: 25.0, cn: 10.0, ing: 20.0 }, corte: 59.45, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Administración Turística (diurna)", pesos: { lc: 20.0, mat: 20.0, soc: 30.0, cn: 10.0, ing: 20.0 }, corte: 58.8, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Administración de Empresas (diurna)", pesos: { lc: 30.0, mat: 30.0, soc: 20.0, cn: 10.0, ing: 10.0 }, corte: 65.9, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Administración de Empresas (nocturna)", pesos: { lc: 30.0, mat: 30.0, soc: 20.0, cn: 10.0, ing: 10.0 }, corte: 63.0, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Arquitectura (diurna)", pesos: { lc: 15.0, mat: 15.0, soc: 10.0, cn: 10.0, ing: 0.0 }, pruebaEspecifica: 50.0 },
  { universidad: "Universidad del Valle", programa: "Biología (diurna)", pesos: { lc: 30.0, mat: 40.0, soc: 5.0, cn: 15.0, ing: 10.0 }, corte: 68.95, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Comercio Exterior (diurna)", pesos: { lc: 20.0, mat: 35.0, soc: 20.0, cn: 15.0, ing: 10.0 }, corte: 70.75, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Comunicación Social – Periodismo (diurna)", pesos: { lc: 35.0, mat: 30.0, soc: 25.0, cn: 10.0, ing: 0.0 }, corte: 67.55, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Construcción (diurna)", pesos: { lc: 10.0, mat: 20.0, soc: 10.0, cn: 10.0, ing: 0.0 }, pruebaEspecifica: 50.0 },
  { universidad: "Universidad del Valle", programa: "Contaduría Pública (diurna)", pesos: { lc: 20.0, mat: 35.0, soc: 20.0, cn: 15.0, ing: 10.0 }, corte: 66.1, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Derecho (diurna)", pesos: { lc: 40.0, mat: 20.0, soc: 20.0, cn: 10.0, ing: 10.0 }, corte: 70.2, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Diseño Gráfico (diurna)", pesos: { lc: 5.0, mat: 5.0, soc: 5.0, cn: 5.0, ing: 0.0 }, pruebaEspecifica: 80.0 },
  { universidad: "Universidad del Valle", programa: "Diseño Industrial (diurna)", pesos: { lc: 5.0, mat: 5.0, soc: 5.0, cn: 5.0, ing: 0.0 }, pruebaEspecifica: 80.0 },
  { universidad: "Universidad del Valle", programa: "Economía (diurna)", pesos: { lc: 30.0, mat: 30.0, soc: 25.0, cn: 5.0, ing: 10.0 }, corte: 63.8, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Estadística (diurna)", pesos: { lc: 25.0, mat: 40.0, soc: 10.0, cn: 20.0, ing: 5.0 }, corte: 50.35, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Estudios Políticos y Resolución de Conflictos (diurna)", pesos: { lc: 40.0, mat: 10.0, soc: 40.0, cn: 0.0, ing: 10.0 }, corte: 60.8, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Finanzas y Banca (diurna)", pesos: { lc: 20.0, mat: 35.0, soc: 20.0, cn: 10.0, ing: 15.0 }, corte: 66.4, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Física (diurna)", pesos: { lc: 30.0, mat: 40.0, soc: 5.0, cn: 20.0, ing: 5.0 }, corte: 64.1, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Geografía (diurna)", pesos: { lc: 20.0, mat: 15.0, soc: 35.0, cn: 30.0, ing: 0.0 }, corte: 42.5, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Gestión del Emprendimiento y la Innovación (diurna)", pesos: { lc: 15.0, mat: 15.0, soc: 20.0, cn: 10.0, ing: 15.0 }, pruebaEspecifica: 25.0 },
  { universidad: "Universidad del Valle", programa: "Historia (diurna)", pesos: { lc: 40.0, mat: 10.0, soc: 40.0, cn: 10.0, ing: 0.0 }, corte: 48.6, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. Agrícola (diurna)", pesos: { lc: 15.0, mat: 35.0, soc: 20.0, cn: 25.0, ing: 5.0 }, corte: 60.75, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. Civil (diurna)", pesos: { lc: 25.0, mat: 40.0, soc: 10.0, cn: 25.0, ing: 0.0 }, corte: 73.05, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. Electrónica (diurna)", pesos: { lc: 25.0, mat: 40.0, soc: 5.0, cn: 20.0, ing: 10.0 }, corte: 72.4, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. Eléctrica (diurna)", pesos: { lc: 20.0, mat: 50.0, soc: 5.0, cn: 20.0, ing: 5.0 }, corte: 67.75, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. Geomática (diurna)", pesos: { lc: 25.0, mat: 35.0, soc: 15.0, cn: 20.0, ing: 5.0 }, corte: 60.2, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. Industrial (diurna)", pesos: { lc: 20.0, mat: 40.0, soc: 15.0, cn: 25.0, ing: 0.0 }, corte: 70.05, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. Mecánica (diurna)", pesos: { lc: 25.0, mat: 40.0, soc: 10.0, cn: 20.0, ing: 5.0 }, corte: 71.2, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. Química (diurna)", pesos: { lc: 15.0, mat: 40.0, soc: 8.0, cn: 25.0, ing: 12.0 }, corte: 74.5, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. Sanitaria y Ambiental (diurna)", pesos: { lc: 15.0, mat: 40.0, soc: 15.0, cn: 25.0, ing: 5.0 }, corte: 57.75, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. de Alimentos (diurna)", pesos: { lc: 15.0, mat: 35.0, soc: 15.0, cn: 30.0, ing: 5.0 }, corte: 62.95, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. de Materiales (diurna)", pesos: { lc: 15.0, mat: 30.0, soc: 15.0, cn: 30.0, ing: 10.0 }, corte: 62.15, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Ing. de Sistemas (diurna)", pesos: { lc: 21.0, mat: 26.0, soc: 15.0, cn: 15.0, ing: 23.0 }, corte: 78.6, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Lic. en Ciencias Naturales y Educación Ambiental (diurna)", pesos: { lc: 25.0, mat: 20.0, soc: 20.0, cn: 35.0, ing: 0.0 }, corte: 51.95, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Lic. en Ciencias Sociales (vespertina)", pesos: { lc: 35.0, mat: 15.0, soc: 35.0, cn: 10.0, ing: 5.0 }, corte: 43.15, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Lic. en Educación Física y Deporte (diurna)", pesos: { lc: 20.0, mat: 20.0, soc: 20.0, cn: 30.0, ing: 10.0 }, corte: 60.7, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Lic. en Educación Infantil – Sede Oriente (vespertina)", pesos: { lc: 35.0, mat: 10.0, soc: 35.0, cn: 10.0, ing: 10.0 }, corte: 55.15, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Lic. en Educación Popular (vespertina)", pesos: { lc: 40.0, mat: 10.0, soc: 40.0, cn: 5.0, ing: 5.0 }, corte: 38.55, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Lic. en Español y Filología (diurna)", pesos: { lc: 50.0, mat: 10.0, soc: 20.0, cn: 0.0, ing: 20.0 }, corte: 52.2, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Lic. en Filosofía (diurna)", pesos: { lc: 40.0, mat: 20.0, soc: 15.0, cn: 10.0, ing: 15.0 }, corte: 40.6, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Lic. en Física (diurna)", pesos: { lc: 25.0, mat: 25.0, soc: 20.0, cn: 30.0, ing: 0.0 } },
  { universidad: "Universidad del Valle", programa: "Lic. en Lenguas Extranjeras con énfasis en Inglés y Francés (diurna)", pesos: { lc: 40.0, mat: 10.0, soc: 20.0, cn: 0.0, ing: 30.0 } },
  { universidad: "Universidad del Valle", programa: "Lic. en Literatura (vespertina)", pesos: { lc: 50.0, mat: 10.0, soc: 20.0, cn: 10.0, ing: 10.0 }, corte: 49.8, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Lic. en Matemáticas (diurna)", pesos: { lc: 30.0, mat: 30.0, soc: 20.0, cn: 20.0, ing: 0.0 }, corte: 43.4, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Matemáticas (diurna)", pesos: { lc: 30.0, mat: 40.0, soc: 5.0, cn: 20.0, ing: 5.0 }, corte: 40.9, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Primera Infancia (diurna)", pesos: { lc: 30.0, mat: 10.0, soc: 5.0, cn: 5.0, ing: 0.0 }, pruebaEspecifica: 50.0 },
  { universidad: "Universidad del Valle", programa: "Profesional en Filosofía (diurna)", pesos: { lc: 40.0, mat: 20.0, soc: 15.0, cn: 10.0, ing: 15.0 } },
  { universidad: "Universidad del Valle", programa: "Psicología (diurna)", pesos: { lc: 30.0, mat: 20.0, soc: 25.0, cn: 25.0, ing: 0.0 }, corte: 71.25, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Química (diurna)", pesos: { lc: 30.0, mat: 40.0, soc: 5.0, cn: 15.0, ing: 10.0 }, corte: 67.0, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Recreación (diurna)", pesos: { lc: 40.0, mat: 10.0, soc: 35.0, cn: 5.0, ing: 10.0 }, corte: 39.35, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Sociología (diurna)", pesos: { lc: 25.0, mat: 25.0, soc: 25.0, cn: 15.0, ing: 10.0 }, corte: 51.75, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Tec. de Procesamiento de Alimentos (nocturna)", pesos: { lc: 15.0, mat: 35.0, soc: 5.0, cn: 40.0, ing: 5.0 }, corte: 39.5, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Tec. en Atención Prehospitalaria (nocturna)", pesos: { lc: 15.0, mat: 20.0, soc: 30.0, cn: 30.0, ing: 5.0 }, corte: 63.95, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Tec. en Desarrollo de Software (nocturna)", pesos: { lc: 21.0, mat: 26.0, soc: 15.0, cn: 15.0, ing: 23.0 }, corte: 67.84, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Tec. en Ecología y Manejo Ambiental (nocturna)", pesos: { lc: 15.0, mat: 30.0, soc: 15.0, cn: 35.0, ing: 5.0 } },
  { universidad: "Universidad del Valle", programa: "Tec. en Electrónica Industrial (nocturna)", pesos: { lc: 25.0, mat: 25.0, soc: 15.0, cn: 25.0, ing: 10.0 }, corte: 57.65, periodoCorte: "2026-1" },
  { universidad: "Universidad del Valle", programa: "Tec. en Manejo y Conservación de Suelos y Aguas (vespertina)", pesos: { lc: 15.0, mat: 30.0, soc: 10.0, cn: 35.0, ing: 10.0 } },
  { universidad: "Universidad del Valle", programa: "Trabajo Social (diurna)", pesos: { lc: 40.0, mat: 10.0, soc: 40.0, cn: 10.0, ing: 0.0 }, corte: 59.9, periodoCorte: "2026-1" },

  // Medicina Univalle: pesos y corte 2026-2 (no se oferta todos los
  // semestres; no está en 2027-1). Corte 2025-2: 92,20.
  { universidad: "Universidad del Valle", programa: "Medicina (diurna)", pesos: { lc: 20, mat: 21, soc: 19, cn: 30, ing: 10 }, corte: 93.1, periodoCorte: "2026-2", nota: "No se oferta todos los semestres. Corte 2025-2: 92,20. No está en la oferta 2027-1.", "nota_en": "Not offered every semester. Cutoff 2025-2: 92,20. Not in the 2027-1 offer.", "nota_fr": "Non proposé chaque semestre. Seuil 2025-2 : 92,20. Absent de l'offre 2027-1." },
  // Enfermería Univalle 2025-2: pesos y corte de fuente secundaria
  // (miacademia.ai, cita fuente universitaria).
  { universidad: "Universidad del Valle", programa: "Enfermería (diurna)", pesos: { lc: 28, mat: 20, soc: 20, cn: 27, ing: 5 }, corte: 75.95, periodoCorte: "2025-2", nota: "Pesos y corte de fuente secundaria (miacademia.ai, cita a la universidad).", "nota_en": "Weights and cutoff from a secondary source (miacademia.ai, citing the university).", "nota_fr": "Pondérations et seuil d'une source secondaire (miacademia.ai, citant l'université)." },

  // ---- Universidad Distrital (Bogotá) ----
  // Ingenierías con ponderación por áreas (0–100). La universidad no
  // publica cortes oficiales: la referencia es el primer admitido del
  // listado oficial 2025-1 (no es un corte).
  { universidad: "Universidad Distrital", programa: "Ingeniería de Sistemas", pesos: { lc: 15, mat: 35, soc: 10, cn: 35, ing: 5 }, referencia: 73.65, periodoReferencia: "2025-1 (primer admitido)", "periodoReferencia_en": "2025-1 (first admitted student)", "periodoReferencia_fr": "2025-1 (premier admis)", nota: "Mínimo global 280 para inscribirse. La universidad no publica cortes oficiales.", "nota_en": "Global minimum of 280 to apply. The university does not publish official cutoffs.", "nota_fr": "Score global minimum de 280 pour s'inscrire. L'université ne publie pas de seuils officiels." },
  { universidad: "Universidad Distrital", programa: "Ingeniería Electrónica", pesos: { lc: 15, mat: 35, soc: 10, cn: 35, ing: 5 }, nota: "Mínimo global 280 para inscribirse. La universidad no publica cortes oficiales.", "nota_en": "Global minimum of 280 to apply. The university does not publish official cutoffs.", "nota_fr": "Score global minimum de 280 pour s'inscrire. L'université ne publie pas de seuils officiels." },
  { universidad: "Universidad Distrital", programa: "Ingeniería Eléctrica", pesos: { lc: 15, mat: 35, soc: 10, cn: 35, ing: 5 }, referencia: 64.25, periodoReferencia: "2025-1 (primer admitido)", "periodoReferencia_en": "2025-1 (first admitted student)", "periodoReferencia_fr": "2025-1 (premier admis)", nota: "Mínimo global 280 para inscribirse. La universidad no publica cortes oficiales.", "nota_en": "Global minimum of 280 to apply. The university does not publish official cutoffs.", "nota_fr": "Score global minimum de 280 pour s'inscrire. L'université ne publie pas de seuils officiels." },
  { universidad: "Universidad Distrital", programa: "Ingeniería Industrial", pesos: { lc: 15, mat: 35, soc: 10, cn: 35, ing: 5 }, referencia: 68.05, periodoReferencia: "2025-1 (primer admitido)", "periodoReferencia_en": "2025-1 (first admitted student)", "periodoReferencia_fr": "2025-1 (premier admis)", nota: "Mínimo global 280 para inscribirse. La universidad no publica cortes oficiales.", "nota_en": "Global minimum of 280 to apply. The university does not publish official cutoffs.", "nota_fr": "Score global minimum de 280 pour s'inscrire. L'université ne publie pas de seuils officiels." },
  { universidad: "Universidad Distrital", programa: "Ingeniería Catastral y Geodesia", pesos: { lc: 15, mat: 35, soc: 15, cn: 30, ing: 5 }, referencia: 60.35, periodoReferencia: "2025-1 (primer admitido)", "periodoReferencia_en": "2025-1 (first admitted student)", "periodoReferencia_fr": "2025-1 (premier admis)", nota: "Mínimo global 280 para inscribirse. La universidad no publica cortes oficiales.", "nota_en": "Global minimum of 280 to apply. The university does not publish official cutoffs.", "nota_fr": "Score global minimum de 280 pour s'inscrire. L'université ne publie pas de seuils officiels." },
  // Tecnologías (Facultad Tecnológica): mismos pesos, pero el total suma
  // puntos por localidad (máx. 140). Aquí solo se calcula la parte del
  // Saber 11 (0–100).
  { universidad: "Universidad Distrital", programa: "Tecnología en Electrónica Industrial", pesos: { lc: 15, mat: 35, soc: 10, cn: 35, ing: 5 }, nota: "El total final suma puntos por localidad de residencia y del colegio (máximo 140): este cálculo es solo la parte del Saber 11 (0–100).", "nota_en": "The final total adds points for the locality of residence and of the school (maximum 140): this calculation is only the Saber 11 part (0–100).", "nota_fr": "Le total final ajoute des points pour la localité de résidence et du lycée (maximum 140) : ce calcul ne couvre que la partie Saber 11 (0–100)." },
  { universidad: "Universidad Distrital", programa: "Tecnología en Electricidad de Media y Baja Tensión", pesos: { lc: 15, mat: 35, soc: 10, cn: 35, ing: 5 }, nota: "El total final suma puntos por localidad de residencia y del colegio (máximo 140): este cálculo es solo la parte del Saber 11 (0–100).", "nota_en": "The final total adds points for the locality of residence and of the school (maximum 140): this calculation is only the Saber 11 part (0–100).", "nota_fr": "Le total final ajoute des points pour la localité de résidence et du lycée (maximum 140) : ce calcul ne couvre que la partie Saber 11 (0–100)." },
  { universidad: "Universidad Distrital", programa: "Tecnología en Construcciones Civiles", pesos: { lc: 15, mat: 35, soc: 10, cn: 35, ing: 5 }, nota: "El total final suma puntos por localidad de residencia y del colegio (máximo 140): este cálculo es solo la parte del Saber 11 (0–100).", "nota_en": "The final total adds points for the locality of residence and of the school (maximum 140): this calculation is only the Saber 11 part (0–100).", "nota_fr": "Le total final ajoute des points pour la localité de résidence et du lycée (maximum 140) : ce calcul ne couvre que la partie Saber 11 (0–100)." },
  { universidad: "Universidad Distrital", programa: "Tecnología en Gestión de la Producción Industrial", pesos: { lc: 15, mat: 35, soc: 10, cn: 35, ing: 5 }, nota: "El total final suma puntos por localidad de residencia y del colegio (máximo 140): este cálculo es solo la parte del Saber 11 (0–100).", "nota_en": "The final total adds points for the locality of residence and of the school (maximum 140): this calculation is only the Saber 11 part (0–100).", "nota_fr": "Le total final ajoute des points pour la localité de résidence et du lycée (maximum 140) : ce calcul ne couvre que la partie Saber 11 (0–100)." },
  { universidad: "Universidad Distrital", programa: "Tecnología en Mecánica Industrial", pesos: { lc: 15, mat: 35, soc: 10, cn: 35, ing: 5 }, nota: "El total final suma puntos por localidad de residencia y del colegio (máximo 140): este cálculo es solo la parte del Saber 11 (0–100).", "nota_en": "The final total adds points for the locality of residence and of the school (maximum 140): this calculation is only the Saber 11 part (0–100).", "nota_fr": "Le total final ajoute des points pour la localité de résidence et du lycée (maximum 140) : ce calcul ne couvre que la partie Saber 11 (0–100)." },
  { universidad: "Universidad Distrital", programa: "Tecnología en Sistematización de Datos", pesos: { lc: 15, mat: 35, soc: 10, cn: 35, ing: 5 }, nota: "El total final suma puntos por localidad de residencia y del colegio (máximo 140): este cálculo es solo la parte del Saber 11 (0–100).", "nota_en": "The final total adds points for the locality of residence and of the school (maximum 140): this calculation is only the Saber 11 part (0–100).", "nota_fr": "Le total final ajoute des points pour la localité de résidence et du lycée (maximum 140) : ce calcul ne couvre que la partie Saber 11 (0–100)." },

  // ---- Universidad de Córdoba (Montería) ----
  // Pesos verificados en el documento oficial "Modificación Acuerdo 011
  // de 2017" (23-ene-2024). Cortes 2026-1 oficiales (último admitido,
  // puntaje publicado / 5). La universidad publica el puntaje como
  // ponderado × 5 (0–500): el corte 0–100 de aquí es el publicado / 5.
  { universidad: "Universidad de Córdoba", programa: "Geografía", pesos: { lc: 45, mat: 20, soc: 15, cn: 15, ing: 5 }, corte: 59.4, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Biología", pesos: { lc: 30, mat: 15, soc: 15, cn: 30, ing: 10 }, corte: 65.2, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Física", pesos: { lc: 30, mat: 35, soc: 0, cn: 35, ing: 0 }, corte: 46.65, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Química", pesos: { lc: 20, mat: 20, soc: 0, cn: 50, ing: 10 }, corte: 62.4, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Matemáticas", pesos: { lc: 30, mat: 70, soc: 0, cn: 0, ing: 0 }, corte: 63.0, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Estadística", pesos: { lc: 30, mat: 70, soc: 0, cn: 0, ing: 0 }, corte: 54.2, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Enfermería", pesos: { lc: 30, mat: 10, soc: 15, cn: 35, ing: 10 }, corte: 70.75, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Bacteriología", pesos: { lc: 20, mat: 10, soc: 20, cn: 40, ing: 10 }, corte: 71.2, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Administración en Salud", pesos: { lc: 30, mat: 20, soc: 30, cn: 10, ing: 10 }, corte: 60.0, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Tecnología en Regencia de Farmacia", pesos: { lc: 30, mat: 15, soc: 15, cn: 25, ing: 15 }, corte: 57.1, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Ingeniería Industrial", pesos: { lc: 15, mat: 40, soc: 10, cn: 20, ing: 15 }, corte: 75.45, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Ingeniería de Sistemas", pesos: { lc: 20, mat: 35, soc: 15, cn: 10, ing: 20 }, corte: 74.95, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Ingeniería de Sistemas (Lorica)", pesos: { lc: 20, mat: 35, soc: 15, cn: 10, ing: 20 }, corte: 62.05, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Ingeniería Ambiental", pesos: { lc: 19, mat: 30, soc: 10, cn: 25, ing: 16 }, corte: 68.2, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Ingeniería de Alimentos", pesos: { lc: 17.5, mat: 30, soc: 5, cn: 30, ing: 17.5 }, corte: 58.8, periodoCorte: "2026-1" },
  { universidad: "Universidad de Córdoba", programa: "Ingeniería Mecánica", pesos: { lc: 20, mat: 40, soc: 15, cn: 15, ing: 10 }, corte: 71.2, periodoCorte: "2026-1" },
  // Pesos de fuente secundaria (miacademia.ai, cita a la universidad):
  // coinciden con los oficiales en todos los programas verificables.
  { universidad: "Universidad de Córdoba", programa: "Derecho", pesos: { lc: 45, mat: 20, soc: 15, cn: 10, ing: 10 }, corte: 70.25, periodoCorte: "2026-1", nota: "Pesos de fuente secundaria (miacademia.ai, cita a la universidad).", "nota_en": "Weights from a secondary source (miacademia.ai, citing the university).", "nota_fr": "Pondérations d'une source secondaire (miacademia.ai, citant l'université)." },
  { universidad: "Universidad de Córdoba", programa: "Medicina Veterinaria y Zootecnia", pesos: { lc: 25, mat: 20, soc: 15, cn: 30, ing: 10 }, corte: 66.35, periodoCorte: "2026-1", nota: "Pesos de fuente secundaria (miacademia.ai, cita a la universidad).", "nota_en": "Weights from a secondary source (miacademia.ai, citing the university).", "nota_fr": "Pondérations d'une source secondaire (miacademia.ai, citant l'université)." },
  { universidad: "Universidad de Córdoba", programa: "Licenciatura en Ciencias Naturales y Educación Ambiental", pesos: { lc: 20, mat: 20, soc: 10, cn: 35, ing: 15 }, corte: 60.95, periodoCorte: "2026-1", nota: "Pesos de fuente secundaria (miacademia.ai, cita a la universidad).", "nota_en": "Weights from a secondary source (miacademia.ai, citing the university).", "nota_fr": "Pondérations d'une source secondaire (miacademia.ai, citant l'université)." },
  { universidad: "Universidad de Córdoba", programa: "Licenciatura en Lengua Castellana", pesos: { lc: 60, mat: 10, soc: 15, cn: 5, ing: 10 }, corte: 64.25, periodoCorte: "2026-1", nota: "Pesos de fuente secundaria (miacademia.ai, cita a la universidad).", "nota_en": "Weights from a secondary source (miacademia.ai, citing the university).", "nota_fr": "Pondérations d'une source secondaire (miacademia.ai, citant l'université)." },
  { universidad: "Universidad de Córdoba", programa: "Licenciatura en Educación Infantil (Sahagún)", pesos: { lc: 30, mat: 23, soc: 22, cn: 10, ing: 15 }, corte: 47.9, periodoCorte: "2026-1", nota: "Pesos de fuente secundaria (miacademia.ai, cita a la universidad).", "nota_en": "Weights from a secondary source (miacademia.ai, citing the university).", "nota_fr": "Pondérations d'une source secondaire (miacademia.ai, citant l'université)." },
];

/** Universidades que admiten por ponderado pero SIN pesos por área
 * publicados: no se pueden calcular, solo informar. */
export interface PonderadoSinPesos {
  universidad: string;
  mecanismo: string;
  mecanismo_en?: string;
  mecanismo_fr?: string;
  minimo: string;
  minimo_en?: string;
  minimo_fr?: string;
  texto: string;
  texto_en?: string;
  texto_fr?: string;
  enlace: string;
  enlaceTexto: string;
  enlaceTexto_en?: string;
  enlaceTexto_fr?: string;
}

export const PONDERADO_SIN_PESOS: PonderadoSinPesos[] = [
  {
    universidad: "Universidad de Cartagena",
    mecanismo: "ICFES convertido a escala 0–100 (sin ponderación por área publicada)",
    "mecanismo_en": "ICFES converted to a 0–100 scale (no published weighting by area)",
    "mecanismo_fr": "ICFES converti sur une échelle de 0 à 100 (sans pondération par matière publiée)",
    minimo: "40/100 presencial · 30/100 a distancia",
    "minimo_en": "40/100 in person · 30/100 at a distance",
    "minimo_fr": "40/100 en présentiel · 30/100 à distance",
    texto:
      "Cartagena no publica pesos por área ni la fórmula de conversión: convierte tu puntaje dentro de su simulador oficial. Con tu puntaje convertido, compáralo con los cortes de referencia 2026-2: Medicina 89,2; Ing. de Sistemas 70,4; Odontología 70; Enfermería 65,2; Ing. Civil 53,8.",
      "texto_en": "Cartagena does not publish weights by area or the conversion formula: convert your score in its official simulator. With your converted score, compare it with the 2026-2 reference cutoffs: Medicina 89,2; Ing. de Sistemas 70,4; Odontología 70; Enfermería 65,2; Ing. Civil 53,8.",
      "texto_fr": "Cartagena ne publie pas de pondérations par matière ni la formule de conversion : convertis ton score dans son simulateur officiel. Avec ton score converti, compare-le aux seuils de référence 2026-2 : Medicina 89,2 ; Ing. de Sistemas 70,4 ; Odontología 70 ; Enfermería 65,2 ; Ing. Civil 53,8.",
    enlace: "http://resultados-admisiones.unicartagena.edu.co/",
    enlaceTexto: "Simulador oficial de Cartagena",
    "enlaceTexto_en": "Cartagena's official simulator",
    "enlaceTexto_fr": "Simulateur officiel de Cartagena",
  },
];

/** Metadatos por universidad para la calculadora. */
export interface UniversidadPonderado {
  universidad: string;
  sede: string;
  periodo: string;
  minimoGlobal?: string;
  minimoGlobal_en?: string;
  minimoGlobal_fr?: string;
  nota?: string;
  nota_en?: string;
  nota_fr?: string;
}

export const UNIVERSIDADES_PONDERADO: UniversidadPonderado[] = [
  {
    universidad: "Universidad del Valle",
    sede: "Cali",
    periodo: "2026-1 (Medicina: 2026-2)",
    minimoGlobal: "190 puntos globales para inscribirse",
    "minimoGlobal_en": "190 global points to apply",
    "minimoGlobal_fr": "190 points globaux pour s'inscrire",
    nota: "Los pesos y cortes cambian cada semestre: verifica siempre el portal de Admisiones.",
    "nota_en": "Weights and cutoffs change every semester: always check the Admissions portal.",
    "nota_fr": "Les pondérations et les seuils changent chaque semestre : vérifie toujours le portail des admissions.",
  },
  {
    universidad: "Universidad Distrital",
    sede: "Bogotá",
    periodo: "Pesos vigentes; referencias 2025-1",
    minimoGlobal: "280 puntos globales para inscribirse (ingenierías)",
    "minimoGlobal_en": "280 global points to apply (engineering programs)",
    "minimoGlobal_fr": "280 points globaux pour s'inscrire (programmes d'ingénierie)",
    nota: "La universidad no publica cortes oficiales: las referencias son del primer admitido, no del último.",
    "nota_en": "The university does not publish official cutoffs: the references are from the first admitted student, not the last.",
    "nota_fr": "L'université ne publie pas de seuils officiels : les références sont celles du premier admis, pas du dernier.",
  },
  {
    universidad: "Universidad de Córdoba",
    sede: "Montería",
    periodo: "2026-1",
    nota: "La universidad publica el puntaje como ponderado × 5 (0–500): el corte 0–100 de aquí es el publicado dividido entre 5. Sin puntaje mínimo para inscribirse.",
    "nota_en": "The university publishes the score as the weighted score × 5 (0–500): the 0–100 cutoff here is the published one divided by 5. No minimum score to apply.",
    "nota_fr": "L'université publie le score comme le score pondéré × 5 (0–500) : le seuil 0–100 ici est celui publié divisé par 5. Aucun score minimum pour s'inscrire.",
  },
];
