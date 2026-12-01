// Cómo es el ingreso y qué requisitos pide cada institución.
// Fuente: páginas oficiales de admisiones de cada institución, MEN y SNIES
// (ver ~/workspace/investigacion-universidades-ingreso.md). Campos en null o
// vacíos = dato no verificado, nunca inventado. Sin fechas, costos ni
// calendarios: cambian cada semestre.

export type MecanismoIngreso =
  | "Puntaje ICFES global"
  | "Puntaje ICFES ponderado"
  | "Examen propio"
  | "ICFES + entrevista"
  | "ICFES + examen propio"
  | "Admisión directa"
  | null;

export interface InfoIngreso {
  mecanismo: MecanismoIngreso;
  requisitos: string[]; // requisitos principales verificados, máx. 5 frases cortas; [] si no hay nada verificado
  resumen: string; // 1-2 frases, solo hechos verificados; "" si no hay nada verificable
}

export const UNIVERSIDADES_INGRESO: Record<string, InfoIngreso> = {
  "CEIPA": {
    mecanismo: "Admisión directa",
    requisitos: ["Título de bachiller", "Haber presentado las pruebas Saber 11 (ICFES)", "Documento de identidad"],
    resumen: "Pide el título de bachiller y haber presentado las pruebas Saber 11, sin puntaje mínimo publicado ni examen o entrevista de admisión.",
  },
  "Centro Colombiano de Estudios Profesionales (FCECEP)": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Colegio de Estudios Superiores de Administración (CESA)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista personal", "Resultados del examen Saber 11", "Notas de los dos últimos años del colegio", "Acta y diploma de bachiller", "Documento de identidad"],
    resumen: "La admisión evalúa la entrevista personal y el nivel académico, a partir de las notas del colegio y los resultados del examen Saber 11.",
  },
  "Colegio Mayor de Antioquia": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Prueba de conocimiento", "Entrevista técnica en algunos programas", "Resultado de las pruebas Saber 11, sin puntaje mínimo", "Título de bachiller"],
    resumen: "No exige puntaje mínimo del ICFES; los programas profesionales aplican prueba de conocimiento y entrevista, mientras los tecnológicos seleccionan con el resultado Saber 11.",
  },
  "Corporación Academia Superior de Artes": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Pruebas Saber 11", "Acta de grado de bachiller", "Documento de identidad"],
    resumen: "La selección se hace con una entrevista; exige ser bachiller y haber presentado las pruebas Saber 11.",
  },
  "Corporación de Educación del Norte del Tolima": {
    mecanismo: "Admisión directa",
    requisitos: ["Formulario de inscripción", "Documento de identidad", "Copia del ICFES para los programas técnicos", "Diploma y acta de bachiller para los programas técnicos"],
    resumen: "El ingreso es con inscripción y documentos; los programas técnicos piden además el resultado del ICFES y el diploma de bachiller, sin examen ni puntaje mínimo.",
  },
  "Corporación de Educación del Norte del Tolima (COREDUCACION)": {
    mecanismo: "Admisión directa",
    requisitos: ["Formulario de inscripción", "Documento de identidad", "Copia del ICFES para los programas técnicos", "Diploma y acta de bachiller para los programas técnicos"],
    resumen: "El ingreso es con inscripción y documentos; los programas técnicos piden además el resultado del ICFES y el diploma de bachiller, sin examen ni puntaje mínimo.",
  },
  "Corporación de Estudios Superiores Salamandra": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Corporación Instituto de Administración y Finanzas (CIAF)": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Corporación Unificada Nacional de Educación Superior": {
    mecanismo: "Admisión directa",
    requisitos: ["Título de bachiller", "Haber presentado el examen de Estado Saber 11", "Documento de identidad"],
    resumen: "El ingreso es con inscripción y documentos, sin puntaje mínimo publicado, examen ni entrevista.",
  },
  "Corporación Unificada Nacional de Educación Superior (CUN)": {
    mecanismo: "Admisión directa",
    requisitos: ["Título de bachiller", "Haber presentado el examen de Estado Saber 11", "Documento de identidad"],
    resumen: "El ingreso es con inscripción y documentos, sin puntaje mínimo publicado, examen ni entrevista.",
  },
  "Corporación Universidad del Sinú": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado de las pruebas Saber 11", "Diploma y acta de bachiller", "Documento de identidad", "Certificado de afiliación a EPS"],
    resumen: "El ingreso es con inscripción y documentos, sin puntaje mínimo ni examen; los programas de Ciencias de la Salud exigen además una entrevista.",
  },
  "Corporación Universitaria Adventista (UNAC)": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Examen de admisión", "Entrevista personal", "Certificado del examen de Estado Saber 11", "Acta de grado y diploma de bachiller", "Documento de identidad"],
    resumen: "Aplica examen de admisión y entrevista a los aspirantes de pregrado; también exige el certificado del examen Saber 11 y el título de bachiller.",
  },
  "Corporación Universitaria Americana": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Resultado de las pruebas Saber 11, sin puntaje mínimo", "Acta de grado o diploma de bachiller", "Documento de identidad"],
    resumen: "No exige puntaje mínimo del ICFES; tras entregar los documentos, el aspirante presenta una entrevista de admisión.",
  },
  "Corporación Universitaria Antonio José de Sucre": {
    mecanismo: "Admisión directa",
    requisitos: ["Fotocopia de las pruebas ICFES Saber 11", "Acta de grado o diploma de bachiller", "Documento de identidad"],
    resumen: "El ingreso es con inscripción y documentos, sin examen, entrevista ni puntaje mínimo publicado.",
  },
  "Corporación Universitaria Autónoma de Nariño": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Haber presentado el examen de Estado con el puntaje mínimo de cada programa", "Diploma y acta de bachiller", "Documento de identidad"],
    resumen: "Exige el examen de Estado con un puntaje mínimo por programa, pero los valores no están publicados en su política de admisiones.",
  },
  "Corporación Universitaria Autónoma de Nariño (AUNAR)": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Haber presentado el examen de Estado con el puntaje mínimo de cada programa", "Diploma y acta de bachiller", "Documento de identidad"],
    resumen: "Exige el examen de Estado con un puntaje mínimo por programa, pero los valores no están publicados en su política de admisiones.",
  },
  "Corporación Universitaria Autónoma del Cauca": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Certificado del examen de Estado con el puntaje mínimo exigido", "Diploma de bachiller", "Documento de identidad"],
    resumen: "No aplica examen de admisión; exige un promedio mínimo de 32 puntos en las pruebas Saber 11 (promedio de las áreas, escala 0–100) para quienes las presentaron a partir del año 2000.",
  },
  "Corporación Universitaria Centro Superior (UNICUCES)": {
    mecanismo: "Admisión directa",
    requisitos: ["Formulario de inscripción", "Certificado del examen de Estado", "Diploma y acta de bachiller", "Documento de identidad"],
    resumen: "La inscripción se hace con formulario y documentos, sin examen ni puntaje mínimo publicado.",
  },
  "Corporación Universitaria Comfacauca (UNICOMFACAUCA)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Resultado de las pruebas Saber 11", "Diploma y acta de bachiller autenticados", "Documento de identidad"],
    resumen: "Pide el resultado Saber 11 y los documentos de bachillerato, y agenda una entrevista de admisión con el psicólogo de la institución.",
  },
  "Corporación Universitaria de Ciencia y Tecnología de Colombia": {
    mecanismo: "Admisión directa",
    requisitos: ["Diploma o acta de grado de bachiller", "Resultados de las pruebas Saber 11 (ICFES)", "Documento de identidad"],
    resumen: "Hoy se llama Corporación Universitaria U de Colombia, nombre autorizado por el MEN en 2015. El ingreso es con inscripción y documentos, sin examen ni puntaje mínimo.",
  },
  "Corporación Universitaria de Sabaneta J. E. Valderrama": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado de las pruebas Saber 11", "Acta y diploma de bachiller", "Documento de identidad", "Certificado de afiliación a EPS"],
    resumen: "El ingreso es con inscripción y documentos, sin examen, entrevista ni puntaje mínimo publicado.",
  },
  "Corporación Universitaria de Salud (CORSALUD)": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Documento de pruebas ICFES con el puntaje mínimo de inscripción del programa", "Diploma y acta de bachiller", "Documento de identidad", "Examen médico general, visual y auditivo"],
    resumen: "Exige las pruebas ICFES con un puntaje mínimo por programa, sin publicar los valores; el Consejo Académico puede además ordenar pruebas de admisión y entrevistas.",
  },
  "Corporación Universitaria de Sucre (CORPOSUCRE)": {
    mecanismo: "Admisión directa",
    requisitos: ["Fotocopia de las pruebas ICFES Saber 11", "Acta de grado o diploma de bachiller", "Documento de identidad"],
    resumen: "El ingreso es con inscripción y documentos, sin examen, entrevista ni puntaje mínimo publicado.",
  },
  "Corporación Universitaria del Caribe (CECAR)": {
    mecanismo: "Admisión directa",
    requisitos: ["Copia de la citación a Saber 11 o de los resultados", "Documento de identidad", "Diploma y acta de bachiller"],
    resumen: "El ingreso es con inscripción y documentos, sin examen, entrevista ni puntaje mínimo publicado.",
  },
  "Corporación Universitaria del Huila": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Resultado de las pruebas Saber 11", "Diploma y acta de bachiller", "Documento de identidad"],
    resumen: "Pide acreditar el grado de bachiller y la presentación del examen Saber 11, y la inscripción incluye una credencial para la entrevista de admisión.",
  },
  "Corporación Universitaria del Huila (CORHUILA)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Resultado de las pruebas Saber 11", "Diploma y acta de bachiller", "Documento de identidad"],
    resumen: "Pide acreditar el grado de bachiller y la presentación del examen Saber 11, y la inscripción incluye una credencial para la entrevista de admisión.",
  },
  "Corporación Universitaria del Meta (UNIMETA)": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Corporación Universitaria Iberoamericana": {
    mecanismo: "Admisión directa",
    requisitos: ["Documento de identidad", "Resultado de las pruebas Saber 11", "Diploma o acta de grado"],
    resumen: "El ICFES es un requisito obligatorio del Ministerio de Educación; el ingreso es con inscripción y documentos, sin examen ni puntaje mínimo publicado.",
  },
  "Corporación Universitaria Lasallista": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista con el jefe de programa", "Resultado del ICFES o citación a las pruebas", "Acta y diploma de bachiller", "Documento de identidad"],
    resumen: "No aplica examen de admisión; el proceso termina con una entrevista con el jefe del programa, tras presentar los documentos.",
  },
  "Corporación Universitaria Latinoamericana (CUL)": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Corporación Universitaria Minuto de Dios": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado de las pruebas ICFES o Saber 11", "Acta o diploma de bachiller", "Documento de identidad ampliado al 150%", "Certificado de afiliación a EPS o Sisbén"],
    resumen: "Se ingresa con inscripción y documentos; no se publica puntaje mínimo ni se exige examen o entrevista en pregrado.",
  },
  "Corporación Universitaria Minuto de Dios (UNIMINUTO)": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado de las pruebas ICFES o Saber 11", "Acta o diploma de bachiller", "Documento de identidad ampliado al 150%", "Certificado de afiliación a EPS o Sisbén"],
    resumen: "Se ingresa con inscripción y documentos; no se publica puntaje mínimo ni se exige examen o entrevista en pregrado.",
  },
  "Corporación Universitaria Rafael Núñez": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista y evaluaciones determinadas por el programa", "Ponderación del resultado del examen de Estado Saber 11", "Diploma de bachiller", "Documento de identidad"],
    resumen: "La selección pondera el resultado Saber 11 con la entrevista y las evaluaciones que defina cada programa, según los cupos disponibles.",
  },
  "Corporación Universitaria Remington": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Examen diagnóstico según la sede", "Resultado de las pruebas ICFES o Saber 11, sin puntaje mínimo", "Acta o diploma de bachiller"],
    resumen: "Se exige el resultado ICFES (sin puntaje mínimo) y una entrevista; algunas sedes aplican además un examen diagnóstico.",
  },
  "Corporación Universitaria Republicana": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado del examen de Estado ICFES/Saber 11", "Diploma y acta de bachiller", "Documento de identidad", "Certificado de afiliación a EPS o Sisbén"],
    resumen: "Ingreso con inscripción y documentos; no se publica puntaje mínimo ni se exige examen o entrevista.",
  },
  "Corporación Universitaria Santa Rosa de Cabal (UNISARC)": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado de las pruebas de Estado", "Título de bachiller", "Documento de identidad ampliado al 150%", "Formulario de inscripción"],
    resumen: "La admisión se define por el puntaje de las pruebas de Estado, en orden descendente y según los cupos de cada programa.",
  },
  "Corporación Universitaria Taller Cinco": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Entrevista y examen de admisión", "Documento original del ICFES", "Diploma y acta de bachiller", "Certificado médico"],
    resumen: "Además de los documentos, el aspirante presenta entrevista y examen de admisión con el área de Psicología.",
  },
  "Corporación Universitaria UNITEC": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Escuela Colombiana de Carreras Industriales (ECCI)": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultados de las pruebas ICFES/Saber 11", "Acta y diploma de bachiller", "Documento de identidad ampliado al 150% por ambas caras", "Certificado de afiliación a la EPS"],
    resumen: "Se ingresa con inscripción y documentos; algunos programas aplican una prueba diagnóstica y la página oficial no publica puntaje mínimo.",
  },
  "Escuela Colombiana de Ingeniería Julio Garavito": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado las pruebas de Estado ICFES Saber 11", "Título de bachiller o estar cursando el último grado de educación media", "Formulario de inscripción en línea", "Documento de identidad"],
    resumen: "La admisión se define por los puntajes Saber 11 en las áreas de interés de cada programa; la inscripción no implica admisión automática y la política de admisión no publica un puntaje mínimo.",
  },
  "Escuela de Artes y Letras": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Escuela Superior de Administración Pública (ESAP)": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Prueba presencial propia de selección", "Resultados de las pruebas Saber 11", "Diploma y acta de grado de bachiller", "Documento de identidad"],
    resumen: "La selección combina el puntaje Saber 11 con una prueba presencial propia; el puntaje mínimo es un promedio de 40/100 en Matemáticas, Lectura Crítica y Sociales y Ciudadanas (pruebas desde 2014-2).",
  },
  "Escuela Superior Tecnológica de Artes Débora Arango": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Examen de admisión: prueba general, psicotécnica y específica del programa", "Código SNP de las pruebas Saber 11 del ICFES", "Acta o diploma de bachiller", "Documento de identidad"],
    resumen: "Se presenta un examen de admisión propio con prueba general, psicotécnica y específica del programa; no se exige puntaje mínimo en Saber 11.",
  },
  "Escuela Tecnológica Instituto Técnico Central": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado del examen de Estado Saber 11", "Título de bachiller", "Formulario de inscripción en la página institucional", "Documentación solicitada por la institución"],
    resumen: "El reglamento estudiantil exige título de bachiller y resultado Saber 11; no se publica puntaje mínimo ni examen propio para educación superior.",
  },
  "Fundación Academia de Dibujo Profesional": {
    mecanismo: "Admisión directa",
    requisitos: ["Certificado de las pruebas de Estado", "Acta de grado o certificado de terminación del grado 11", "Documento de identidad vigente", "Fotografía tamaño 3x4"],
    resumen: "Ingreso con inscripción y documentos; los mayores de 16 años sin bachillerato pueden ingresar con certificado de noveno aprobado.",
  },
  "Fundación Colombo Germana": {
    mecanismo: "Admisión directa",
    requisitos: ["Fotocopia de las pruebas ICFES", "Diploma de bachiller o acta de grado", "Documento de identidad ampliado al 200%", "Foto reciente 3x4 fondo blanco"],
    resumen: "Ingreso con formulario y documentos; no se publica puntaje mínimo ni se exige examen o entrevista.",
  },
  "Fundación de Estudios Superiores Comfanorte": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de ingreso obligatoria para todo estudiante nuevo", "Título de bachiller para tecnológicos; 9.º grado aprobado para técnicos profesionales", "Documento de identidad", "Formulario de inscripción"],
    resumen: "Todo estudiante nuevo presenta una entrevista de ingreso obligatoria; los programas técnicos profesionales admiten con 9.º grado aprobado y no se publica puntaje mínimo de ICFES.",
  },
  "Fundación de Estudios Superiores Comfanorte (FESC)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de ingreso obligatoria para todo estudiante nuevo", "Título de bachiller para tecnológicos; 9.º grado aprobado para técnicos profesionales", "Documento de identidad", "Formulario de inscripción"],
    resumen: "Todo estudiante nuevo presenta una entrevista de ingreso obligatoria; los programas técnicos profesionales admiten con 9.º grado aprobado y no se publica puntaje mínimo de ICFES.",
  },
  "Fundación de Estudios Superiores Monseñor Abraham Escudero Montoya": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Examen del ICFES presentado", "Entrevista o examen de conocimientos según el programa", "Acta y diploma de bachiller", "Documento de identidad"],
    resumen: "Se exige haber presentado el ICFES y cada programa define sus pruebas de selección, que pueden incluir entrevista o examen de conocimientos.",
  },
  "Fundación Tecnológica Antonio de Arévalo (TECNAR)": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado original de las pruebas de Estado (ICFES)", "Diploma o acta de bachiller", "Documento de identidad", "Certificado de buena salud"],
    resumen: "Ingreso con inscripción y documentos según el reglamento estudiantil; no se publica puntaje mínimo ni se exige examen o entrevista.",
  },
  "Fundación Tecnológica Autónoma del Pacífico": {
    mecanismo: "Admisión directa",
    requisitos: ["Pruebas Saber 11", "Diploma de bachiller o acta de grado", "Documento de identidad", "Certificado de afiliación a EPS o Sisbén"],
    resumen: "Ingreso con inscripción y documentos; el reglamento exige acreditar el título de bachiller y haber presentado la prueba de Estado, sin puntaje mínimo publicado.",
  },
  "Fundación Universitaria Agraria de Colombia": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Resultado de las pruebas de Estado Saber 11", "Diploma de bachiller", "Documento de identidad"],
    resumen: "La entrevista pesa 60% y el Saber 11 el 40% de la admisión; el puntaje mínimo exigido es un promedio de 31/100 en las áreas del núcleo común (pruebas desde el año 2000).",
  },
  "Fundación Universitaria Agraria de Colombia (Uniagraria)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Resultado de las pruebas de Estado Saber 11", "Diploma de bachiller", "Documento de identidad"],
    resumen: "La entrevista pesa 60% y el Saber 11 el 40% de la admisión; el puntaje mínimo exigido es un promedio de 31/100 en las áreas del núcleo común (pruebas desde el año 2000).",
  },
  "Fundación Universitaria Agustiniana (Uniagustiniana)": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado de las pruebas ICFES Saber 11", "Título de bachiller (acta y diploma)", "Documento de identidad", "Certificado de afiliación a EPS o Sisbén"],
    resumen: "Ingreso con registro en línea y documentos; la página oficial de admisiones no publica puntaje mínimo ni examen o entrevista para pregrado.",
  },
  "Fundación Universitaria Cafam": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Encuentro con la facultad o escuela según el programa", "Resultados del examen de Estado ICFES o Saber 11", "Diploma de bachiller", "Documento de identidad"],
    resumen: "Se ingresa con formulario y resultados Saber 11; según el programa, el aspirante puede ser citado a un encuentro con la facultad.",
  },
  "Fundación Universitaria Católica Luis Amigó": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Prueba de selección en línea y entrevistas para aspirantes nuevos", "Certificado de haber presentado los exámenes de Estado ICFES", "Título de bachiller o su equivalente", "Documento de identidad"],
    resumen: "El proceso incluye una prueba de selección en línea y entrevistas para aspirantes nuevos, además del certificado ICFES y el título de bachiller.",
  },
  "Fundación Universitaria Católica Lumen Gentium": {
    mecanismo: "Admisión directa",
    requisitos: ["Diploma o acta de grado de bachiller", "Documento de identidad ampliado al 150%", "Fotografías 3x4 fondo azul"],
    resumen: "La página oficial del programa indica que no aplica examen ni entrevista; se ingresa con inscripción y documentos.",
  },
  "Fundación Universitaria Cervantes San Agustín (UNICERVANTES)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión con la psicóloga o el director del programa", "Resultados de las pruebas ICFES/Saber 11", "Acta y diploma de bachiller", "Certificado de afiliación a EPS"],
    resumen: "No se exige un puntaje específico de ICFES; el proceso incluye una entrevista de admisión con la psicóloga o el director del programa.",
  },
  "Fundación Universitaria CIDCA": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Fundación Universitaria Claretiana": {
    mecanismo: "Admisión directa",
    requisitos: ["Certificado de los exámenes de Estado", "Diploma o acta de grado de bachiller", "Documento de identidad ampliado al 200%", "Afiliación a EPS o Sisbén"],
    resumen: "Ingreso con formulario en línea y documentos; el instructivo oficial no contempla examen ni entrevista de admisión.",
  },
  "Fundación Universitaria Colombo Internacional (UNICOLOMBO)": {
    mecanismo: "Admisión directa",
    requisitos: ["Certificado de las pruebas de Estado", "Diploma o acta de grado de bachiller", "Documento de identidad", "Certificado de afiliación a EPS o al régimen de seguridad social en salud"],
    resumen: "Ingreso con inscripción y documentos; la página oficial no publica puntaje mínimo ni exige examen o entrevista.",
  },
  "Fundación Universitaria Comfamiliar Risaralda": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Resultado de las pruebas ICFES (Saber 11)", "Acta de grado o diploma de bachiller", "Documento de identidad"],
    resumen: "Institución privada de Pereira. El ingreso combina la entrega de documentos, incluido el resultado Saber 11, con una entrevista de admisión.",
  },
  "Fundación Universitaria Comfenalco Santander": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Fundación Universitaria Compensar": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultados de las Pruebas Saber 11 o ICFES", "Diploma o acta de grado de bachiller", "Documento de identidad"],
    resumen: "Institución privada de Bogotá. La inscripción se hace con formulario y documentos; exige haber presentado el Saber 11, sin puntaje mínimo publicado ni examen o entrevista de admisión.",
  },
  "Fundación Universitaria de Ciencias de la Salud (FUCS)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista con el psicólogo de Admisiones y docentes de la facultad", "Resultado Saber 11 (sin puntaje mínimo publicado)", "Título de bachiller", "Documento de identidad"],
    resumen: "Institución privada de Bogotá, enfocada en salud. No existe un puntaje mínimo del Saber 11 para ser admitido; los puntajes más altos se revisan junto con los demás requisitos y la entrevista.",
  },
  "Fundación Universitaria de Popayán": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultados oficiales de las Pruebas de Estado (Saber 11)", "Puntaje mínimo fijado por el comité de admisiones", "Título de bachiller", "Pruebas específicas según el programa, cuando apliquen"],
    resumen: "El comité de admisiones fija el puntaje mínimo en la prueba de Estado para cada convocatoria; en Psicología el mínimo publicado es de 200/500, más entrevista de orientación vocacional y assessment center.",
  },
  "Fundación Universitaria de San Gil": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista con el director del programa, según el programa", "Solo se acredita haber presentado el Saber 11, sin puntaje mínimo ni vigencia", "Acta de grado de bachiller", "Documento de identidad", "Certificado de afiliación a EPS"],
    resumen: "Institución privada de San Gil (Santander). No exige puntaje mínimo en el Saber 11: basta acreditar haberlo presentado, y algunos programas incluyen entrevista con el director.",
  },
  "Fundación Universitaria del Área Andina": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultados del Examen de Estado Saber 11", "Diploma o acta de grado de bachiller", "Documento de identidad", "Certificado de afiliación a EPS"],
    resumen: "Institución privada con sedes en Bogotá, Pereira y Valledupar. La inscripción se hace con formulario y documentos; la selección sigue los criterios de cada programa, sin examen ni entrevista general de admisión.",
  },
  "Fundación Universitaria del Espinal (FUNDES)": {
    mecanismo: "Admisión directa",
    requisitos: ["Examen del ICFES", "Acta de grado y diploma de bachiller", "Documento de identidad ampliado al 150%", "Certificación vigente de afiliación al sistema de salud o SISBEN"],
    resumen: "Institución privada de El Espinal (Tolima). El ingreso se hace con formulario y documentos, incluido el examen ICFES, sin puntaje mínimo publicado ni examen o entrevista.",
  },
  "Fundación Universitaria Horizonte": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado de las Pruebas Saber 11 (ICFES)", "Acta de grado de bachiller", "Documento de identidad ampliado al 150%", "Carné o certificación de EPS o SISBEN"],
    resumen: "Institución privada de Bogotá. La inscripción se hace con formulario y documentos; el Saber 11 es requisito indispensable, sin puntaje mínimo publicado ni examen o entrevista.",
  },
  "Fundación Universitaria INPAHU": {
    mecanismo: "Admisión directa",
    requisitos: ["Fotocopia de la prueba ICFES o Saber 11", "Acta de grado o diploma de bachiller", "Documento de identidad"],
    resumen: "Institución privada de Bogotá. La admisión se formaliza con formulario y documentos, incluido el resultado Saber 11, sin puntaje mínimo publicado ni examen o entrevista.",
  },
  "Fundación Universitaria Juan de Castellanos": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista presencial o por videoconferencia", "Resultados del Examen de Estado para pregrado", "Diploma y acta de grado de bachiller", "Documento de identidad", "Certificado de afiliación a EPS"],
    resumen: "Institución privada de Tunja. Tras recibir los documentos se concerta la entrevista de admisión; también exige el resultado del Examen de Estado y certificado médico.",
  },
  "Fundación Universitaria Juan N. Corpas": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista con los directores del programa", "Resultado del Examen de Estado (ICFES - Saber 11)", "Certificados de notas originales de los tres últimos años de bachillerato (Medicina)", "Diploma de bachiller", "Documento de identidad"],
    resumen: "Institución privada de Bogotá, enfocada en salud. El proceso incluye entrevista con los directores del programa y exige el resultado Saber 11 y las notas de bachillerato.",
  },
  "Fundación Universitaria Konrad Lorenz": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Prueba de admisión en el programa de Psicología", "Resultados de la Prueba Saber 11", "Diploma de bachiller", "Documento de identidad"],
    resumen: "Institución privada de Bogotá. No publica puntaje mínimo del Saber 11; el proceso incluye entrevista y, en Psicología, una prueba adicional.",
  },
  "Fundación Universitaria Los Libertadores": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Fotocopia de la prueba de Estado ICFES Saber 11", "Diploma o acta de grado de bachiller", "Documento de identidad ampliado al 150%"],
    resumen: "Institución privada de Bogotá. El proceso es en línea en seis pasos: formulario, documentos con el resultado Saber 11 y entrevista de admisión.",
  },
  "Fundación Universitaria María Cano": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista virtual", "Resultado de las pruebas ICFES (Saber 11)", "Acta de grado o diploma de bachiller", "Documento de identidad"],
    resumen: "Institución privada con sedes en Medellín, Cali, Popayán y Neiva. La inscripción es en línea con documentos y entrevista virtual; si aún no tiene el resultado ICFES puede anexar la citación a la prueba.",
  },
  "Fundación Universitaria Navarra (UNINAVARRA)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista por psicología", "Entrevista por director de programa", "Prueba psicométrica de personalidad", "Certificado de resultados de las Pruebas de Estado (ICFES o Saber 11)"],
    resumen: "La admisión evalúa tres perfiles: personal (entrevista por psicología), intelectual (Saber 11) y actitudinal (entrevista con el director de programa); en Medicina también se aplica examen de admisión.",
  },
  "Fundación Universitaria San Martín": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Examen de admisión obligatorio (de perfil, su resultado no determina la admisión)", "Resultado de la Prueba Saber 11", "Acta y diploma de grado de bachiller", "Documento de identidad ampliado al 150%", "Certificación de afiliación a EPS"],
    resumen: "Institución privada con sedes en Bogotá, Cali, Pasto, Sabaneta y Puerto Colombia. Todos los aspirantes presentan un examen de admisión para conocer su perfil académico, además de acreditar el Saber 11.",
  },
  "Fundación Universitaria San Mateo": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado del examen de Estado para el ingreso a la educación superior", "Acta o diploma que acredite título de bachiller", "Documento de identidad"],
    resumen: "Institución privada de Bogotá, presencial y virtual. La inscripción se hace con formulario y documentos, incluido el resultado del examen de Estado, sin puntaje mínimo publicado ni examen o entrevista.",
  },
  "Fundación Universitaria Tecnológica de Casanare": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Fundación Universitaria Tecnológico Comfenalco": {
    mecanismo: "Admisión directa",
    requisitos: ["Examen de Estado de educación media (ICFES)", "Diploma de bachiller o acta de grado", "Documento de identidad", "Fotografía tamaño carné, fondo azul"],
    resumen: "Institución privada de Cartagena. La admisión se aprueba al cumplir los requisitos documentales, incluido el Examen de Estado, sin puntaje mínimo publicado ni examen o entrevista.",
  },
  "Fundación Universitaria UNICOC (Colegios de Colombia)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista con los directivos del programa", "Entrevista con el área de psicología de Bienestar Universitario", "Pruebas específicas que el programa determine", "Resultado del examen de Estado (ICFES Saber 11)"],
    resumen: "Institución privada de Bogotá, Chía y Cali, conocida por Odontología. La admisión evalúa al aspirante con dos entrevistas y las pruebas específicas de cada programa, además del resultado Saber 11.",
  },
  "Institución Universitaria Antonio José Camacho (UNIAJC)": {
    mecanismo: "Admisión directa",
    requisitos: ["Certificado de las pruebas ICFES o Saber 11", "Acta de grado o diploma de bachiller", "Documento de identidad ampliado al 150%"],
    resumen: "Institución pública de Cali. La inscripción se hace con formulario y documentos, incluido el certificado Saber 11, sin puntaje mínimo publicado ni examen o entrevista.",
  },
  "Institución Universitaria Centro de Estudios Superiores María Goretti": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Pruebas de conocimiento o de aptitud según el programa", "Entrevista según el programa", "Resultados de las pruebas de Estado (ICFES)", "Acta de grado y/o diploma de bachiller", "Documento de identidad"],
    resumen: "Hoy Universidad CESMAG (Pasto), por Resolución MEN 004012 de 2019. La selección se hace con instrumentos de evaluación propios de cada programa (pruebas de conocimiento, de aptitud o entrevistas) y el resultado Saber 11.",
  },
  "Institución Universitaria CESMAG": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Pruebas de conocimiento o de aptitud según el programa", "Entrevista según el programa", "Resultados de las pruebas de Estado (ICFES)", "Acta de grado y/o diploma de bachiller", "Documento de identidad"],
    resumen: "Universidad privada de Pasto (antes Institución Universitaria CESMAG, hoy Universidad CESMAG). La selección se hace con instrumentos de evaluación propios de cada programa (pruebas de conocimiento, de aptitud o entrevistas) y el resultado Saber 11.",
  },
  "Institución Universitaria Colegio Mayor del Cauca": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado el Examen de Estado Saber 11", "Título de bachiller", "Selección por puntaje ponderado definido por cada facultad"],
    resumen: "Institución pública de Popayán. Su único mecanismo de selección es el cálculo del puntaje ponderado del Saber 11, con pesos por área definidos por cada facultad y cupos aprobados por semestre.",
  },
  "Institución Universitaria de Colombia (Universitaria de Colombia)": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultados del examen de Estado (ICFES)", "Diploma de bachiller", "Documento de identidad"],
    resumen: "Institución privada de Bogotá. El proceso de admisión es en línea con formulario y documentos, incluido el resultado Saber 11, sin puntaje mínimo publicado ni examen o entrevista.",
  },
  "Institución Universitaria de Envigado": {
    mecanismo: "Examen propio",
    requisitos: ["Prueba de admisión virtual (competencias ciudadanas, razonamiento cuantitativo, inglés y comunicación escrita)", "Haber presentado el Examen de Estado", "Título de bachiller"],
    resumen: "Institución pública de Envigado. La selección se hace con una prueba de admisión virtual propia y se escogen los puntajes más altos hasta agotar los cupos; el Saber 11 solo se exige como presentado.",
  },
  "Institución Universitaria de Santa Marta (USM)": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultados de las pruebas ICFES o Saber 11", "Diploma de bachiller o acta de grado", "Documento de identidad por ambos lados", "Recibos de dos servicios públicos"],
    resumen: "El ingreso es con inscripción y documentos, incluido el resultado Saber 11, sin puntaje mínimo publicado ni examen o entrevista.",
  },
  "Institución Universitaria ITSA": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultados de las pruebas de Estado Saber 11", "Diploma de bachiller", "Documento de identidad", "Certificado SISBEN"],
    resumen: "Institución pública de Barranquilla, hoy Institución Universitaria de Barranquilla (IUB). El ingreso se hace con el resultado Saber 11 y los cupos se asignan por puntaje; sus programas son gratuitos para estratos 1, 2 y 3 con SISBEN A, B o C.",
  },
  "Institución Universitaria Marco Fidel Suárez (IUMAFIS)": {
    mecanismo: "Admisión directa",
    requisitos: ["Pruebas ICFES Saber 11", "Acta de bachiller", "Documento de identidad ampliado al 150%", "Registro civil"],
    resumen: "Institución privada de Bello (Antioquia). La inscripción se hace con formulario y documentos, incluido el resultado Saber 11, sin puntaje mínimo publicado ni examen o entrevista en su página oficial de admisiones.",
  },
  "Institución Universitaria Salazar y Herrera": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista con el coordinador del programa", "Resultado de las pruebas de Estado (o citación a la prueba)", "Acta de grado y diploma de bachiller", "Documento de identidad ampliado al 150%"],
    resumen: "Institución privada de Medellín. El proceso incluye entrevista con el coordinador del programa y exige el resultado Saber 11, que se verifica ante el Servicio Nacional de Pruebas.",
  },
  "Instituto Tecnológico Metropolitano (ITM)": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado Saber 11", "Prueba específica en programas de Artes y Humanidades", "Diploma o acta de bachiller", "Documento de identidad"],
    resumen: "La selección se hace con los resultados de Saber 11 hasta completar los cupos, sin puntaje mínimo publicado. Solo los aspirantes a la Facultad de Artes y Humanidades presentan prueba de admisión.",
  },
  "Politécnico Colombiano Jaime Isaza Cadavid": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Resultado Saber 11 ponderado por áreas según el programa", "Diploma de bachiller", "Documento de identidad"],
    resumen: "La admisión es 100% con el puntaje Saber 11 ponderado por áreas según el programa, sin examen de admisión ni entrevistas.",
  },
  "Politécnico Grancolombiano": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado Saber 11", "Diploma o acta de bachiller", "Documento de identidad"],
    resumen: "Admite con inscripción y documentos, sin puntaje mínimo publicado, sin examen ni entrevista en pregrado.",
  },
  "Pontificia Universidad Javeriana": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista con el director del programa", "Resultado Saber 11", "Notas del colegio de grados 9.º a 11.º", "Documento de identidad", "Diploma de bachiller"],
    resumen: "Admite por el resultado Saber 11, las notas del colegio y la entrevista. En la sede Cali varios programas exigen puntaje mínimo 250/500 en Saber 11.",
  },
  "Tecnológico de Antioquia": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado Saber 11", "Diploma o acta de bachiller", "Documento de identidad"],
    resumen: "Se ingresa con los resultados de Saber 11 y los documentos de inscripción; no publica puntaje mínimo ni examen de admisión general.",
  },
  "Tecnológico de Antioquia (Institución Universitaria)": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado Saber 11", "Diploma o acta de bachiller", "Documento de identidad"],
    resumen: "Se ingresa con los resultados de Saber 11 y los documentos de inscripción; no publica puntaje mínimo ni examen de admisión general.",
  },
  "Unidad Central del Valle del Cauca (UCEVA)": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Prueba psicotécnica obligatoria", "Resultado Saber 11", "Diploma o acta de bachiller", "Documento de identidad"],
    resumen: "Tras validar el Saber 11, el aspirante presenta una prueba psicotécnica; no asistir equivale a cero y no se reprograma. Música tiene además prueba específica de admisión.",
  },
  "Unidades Tecnológicas de Santander": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado Saber 11", "Diploma de bachiller o acta de grado", "Documento de identidad ampliado al 150%", "Recibo de servicios públicos"],
    resumen: "El ingreso es por Saber 11 y documentos; la convocatoria se cierra cuando los inscritos superan los cupos. No publica puntaje mínimo.",
  },
  "Unidades Tecnológicas de Santander (UTS)": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado Saber 11", "Diploma de bachiller o acta de grado", "Documento de identidad ampliado al 150%", "Recibo de servicios públicos"],
    resumen: "El ingreso es por Saber 11 y documentos; la convocatoria se cierra cuando los inscritos superan los cupos. No publica puntaje mínimo.",
  },
  "Universidad Antonio Nariño": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista personal en los programas que la requieren", "Resultado del examen de Estado", "Título de bachiller", "Pruebas específicas de aptitud en algunos programas"],
    resumen: "Admite con el resultado del examen de Estado y entrevista personal o virtual en los programas que la exigen.",
  },
  "Universidad Autónoma de Bucaramanga (UNAB)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista grupal", "Prueba de interés profesional", "Resultado Saber 11", "Diploma de bachiller", "Documento de identidad"],
    resumen: "La selección combina el Saber 11 con entrevista y prueba de interés profesional, con un umbral por programa. En los programas de Salud se pondera el Saber 11.",
  },
  "Universidad Autónoma de Colombia": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista personal", "Resultado del examen de Estado", "Documento de identidad", "Diploma de bachiller"],
    resumen: "Admite con el resultado del examen de Estado y entrevista personal, según su reglamento estudiantil.",
  },
  "Universidad Autónoma de las Américas": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión con psicólogos de la institución", "Resultado ICFES", "Acta o diploma de bachiller", "Documento de identidad"],
    resumen: "No exige un puntaje específico en el ICFES; tras entregar los documentos se presenta entrevista de admisión.",
  },
  "Universidad Autónoma de Manizales": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado Saber 11", "Acta de grado o constancia de cursar grado 11", "Documento de identidad", "Carné de EPS o Sisbén"],
    resumen: "Su página oficial de inscripción lista solo documentos, sin puntaje mínimo, examen ni entrevista publicados.",
  },
  "Universidad Autónoma de Occidente": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista con el director del programa", "Resultado Saber 11", "Diploma y acta de bachiller", "Documento de identidad"],
    resumen: "La selección se define por el resultado de Saber 11 y la entrevista con el director del programa.",
  },
  "Universidad Autónoma del Caribe": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado ICFES", "Documento de identidad", "Diploma o acta de bachiller"],
    resumen: "En pregrado la admisión es por verificación de documentos, con el resultado ICFES obligatorio y sin puntaje mínimo publicado. La entrevista aplica a posgrado.",
  },
  "Universidad Autónoma Latinoamericana (UNAULA)": {
    mecanismo: "Admisión directa",
    requisitos: ["Entrevista en Derecho, Economía y Licenciatura en Ciencias Sociales", "Resultado ICFES-Saber 11", "Acta o diploma de bachiller", "Documento de identidad"],
    resumen: "Admite con inscripción y documentos, sin puntaje mínimo publicado; solo Derecho, Economía y Licenciatura en Ciencias Sociales exigen entrevista.",
  },
  "Universidad Católica de Colombia": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista en algunos programas", "Resultado Saber 11 no inferior al mínimo exigido", "Acta y diploma de bachiller", "Documento de identidad"],
    resumen: "Exige resultado Saber 11 no inferior al mínimo de la universidad y entrevista en algunos programas.",
  },
  "Universidad Católica de Manizales": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Resultado Saber 11", "Diploma o acta de bachiller", "Documento de identidad"],
    resumen: "La universidad registra los resultados de Saber 11 y aplica entrevista en su proceso de admisión. No publica puntaje mínimo.",
  },
  "Universidad Católica de Oriente": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista", "Prueba técnica", "Resultado ICFES", "Diploma o acta de bachiller", "Documento de identidad"],
    resumen: "Tras la inscripción y los documentos, el proceso incluye una sesión de inmersión, una prueba técnica y una entrevista.",
  },
  "Universidad Católica de Pereira": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista", "Resultado Saber 11", "Documento de identidad", "Acta de grado de bachiller"],
    resumen: "Su política de admisión contempla inscripción, pruebas y entrevistas para seleccionar a los aspirantes. No publica puntaje mínimo.",
  },
  "Universidad Católica Luis Amigó": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Prueba de selección en línea", "Entrevista", "Resultado Saber 11", "Acta o diploma de bachiller", "Documento de identidad"],
    resumen: "Admite con el resultado Saber 11, una prueba de selección en línea y entrevista. Los cupos por programa son limitados.",
  },
  "Universidad Central": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista", "Resultado Saber 11", "Título de bachiller o acta de grado", "Documento de identidad"],
    resumen: "Tras el formulario, el Comité de Admisiones evalúa los resultados de Saber 11 por áreas y cita a entrevista.",
  },
  "Universidad CES": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista", "Resultado Saber 11", "Calificaciones de los tres últimos años de bachillerato", "Acta de grado de bachiller", "Documento de identidad"],
    resumen: "Admite por entrevista, con el resultado Saber 11 y las calificaciones de los últimos años de bachillerato. No publica puntaje mínimo.",
  },
  "Universidad Colegio Mayor de Cundinamarca": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Prueba de valoración institucional", "Entrevista", "Resultado Saber 11", "Diploma y acta de bachiller", "Documento de identidad"],
    resumen: "La selección combina Saber 11 (50%), entrevista (30%) y prueba de valoración institucional (20%). Exige puntaje mínimo 35/100 en cada componente del Saber 11.",
  },
  "Universidad Cooperativa de Colombia": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista con docente entrevistador", "Resultado Saber 11", "Título de bachiller", "Documento de identidad"],
    resumen: "La admisión pondera 70% las pruebas ICFES y 30% la entrevista, que evalúa trabajo en equipo, expresión oral, solución de problemas y claridad en la elección profesional.",
  },
  "Universidad de América": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista", "Resultado Saber 11", "Diploma o acta de bachiller", "Documento de identidad"],
    resumen: "Admite con el resultado Saber 11 y entrevista, tras cargar la documentación de admisión.",
  },
  "Universidad de Antioquia": {
    mecanismo: "Examen propio",
    requisitos: ["Examen de admisión propio", "Resultado Saber 11 o citación (solo como requisito de inscripción)", "Ser bachiller o cursar grado 11", "Documento de identidad original"],
    resumen: "Admite con examen propio; el ICFES no decide la admisión y solo se exige haberlo presentado o estar citado. El examen se presenta presencial o virtual.",
  },
  "Universidad de Bogotá Jorge Tadeo Lozano": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado original Saber 11", "Diploma de bachiller o acta de grado", "Documento de identidad"],
    resumen: "La admisión de nuevos aspirantes se apoya en los resultados Saber 11; la universidad estudia los puntajes por áreas para validaciones. La entrevista aplica a transferencia externa.",
  },
  "Universidad de Boyacá": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista presencial o virtual", "Resultado del examen de Estado", "Título de bachiller", "Pruebas adicionales de admisión según el programa"],
    resumen: "Admite con el examen de Estado, entrevista y las pruebas adicionales que la institución determine, con aprobación del Comité de Admisiones.",
  },
  "Universidad de Caldas": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Examen propio de Medicina en Manizales", "Resultado Saber 11 ponderado por áreas", "Diploma de bachiller", "Documento de identidad"],
    resumen: "La mayoría de programas admite por puntaje Saber 11 ponderado por áreas. Medicina en Manizales preselecciona a los 300 mejores ponderados y luego aplica examen propio presencial; en La Dorada Medicina solo usa el ICFES.",
  },
  "Universidad de Cartagena": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado la prueba Saber 11 (ICFES)", "Título de bachiller o acta de grado"],
    resumen: "Admite por el puntaje Saber 11 ponderado por áreas, convertido a una escala de 0 a 100, y exige un puntaje mínimo de 40/100 para inscribirse. La selección ordena a los aspirantes de mayor a menor puntaje hasta llenar los cupos.",
  },
  "Universidad de Ciencias Aplicadas y Ambientales (UDCA)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Resultado del examen de Estado Saber 11", "Acta de grado de bachiller", "Documento de identidad", "Certificado de afiliación al sistema de salud", "Entrevista de admisión"],
    resumen: "Pide el resultado Saber 11 y los documentos de inscripción, y agenda entrevista de admisión una vez cargados los documentos completos. En Medicina la entrevista hace parte del proceso de selección.",
  },
  "Universidad de Córdoba": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Formulario de inscripción diligenciado", "Resultado de las pruebas de Estado Saber 11 (ICFES)", "Título de bachiller o acta de grado"],
    resumen: "Admite por el puntaje Saber 11 ponderado por áreas, con pesos distintos según el programa; en Enfermería, por ejemplo, Ciencias Naturales pesa 35% y Lectura Crítica 30%. La universidad puede exigir pruebas específicas cuando lo considere necesario.",
  },
  "Universidad de Cundinamarca": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Resultado de la prueba de Estado Saber 11 (ICFES)", "Título de bachiller y acta de grado", "Prueba de conocimientos de selección", "Prueba vocacional o entrevista de selección"],
    resumen: "Selecciona con el puntaje Saber 11 más una prueba de conocimientos y una prueba vocacional o entrevista. Solo se permite la inscripción en un programa de pregrado.",
  },
  "Universidad de Ibagué": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Título de bachiller", "Haber presentado el examen de Estado Saber 11", "Índice ponderado igual o superior al umbral de admisión del programa"],
    resumen: "Pondera las áreas del Saber 11 según la afinidad con cada programa y admite a quienes alcanzan el umbral de admisión del programa. No hay entrevista para el ingreso a primer semestre; solo se entrevista a transferencias y readmisiones.",
  },
  "Universidad de la Amazonia": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado las pruebas de Estado Saber 11", "Título de bachiller", "Formulario de inscripción en línea con los documentos solicitados"],
    resumen: "La admisión depende de los resultados Saber 11: ordena a los aspirantes por el puntaje ponderado de las áreas, de mayor a menor. Algunos programas aplican pruebas específicas de selección.",
  },
  "Universidad de la Costa (CUC)": {
    mecanismo: "Admisión directa",
    requisitos: ["Resultado de la prueba Saber 11", "Acta o diploma de bachiller", "Documento de identidad"],
    resumen: "No tiene prueba de admisión ni puntaje mínimo general publicado: se inscribe con los documentos y la oficina de admisión revisa la postulación. Algunos programas, como Administración Ambiental, sí piden entrevista y puntajes mínimos por área.",
  },
  "Universidad de La Guajira": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Haber presentado las pruebas de Estado Saber 11", "Título de bachiller o constancia de estar terminando estudios", "Documento de identidad", "Examen de admisión y entrevista para los preseleccionados"],
    resumen: "Preselecciona por el puntaje ponderado de las pruebas de Estado y los preseleccionados presentan un examen de admisión y una entrevista. La admisión valora aptitudes, actitudes e intereses hacia la carrera.",
  },
  "Universidad de La Sabana": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Resultado de la prueba Saber 11 (ICFES)", "Diploma o acta de grado de bachiller", "Documento de identidad", "Entrevista de admisión", "Examen de clasificación de inglés"],
    resumen: "Exige un puntaje mínimo de 300/500 en el puntaje global Saber 11 para todos los programas y entrevista de admisión. Medicina pide más de 330/500 en el puntaje global, examen de inglés y las notas de los últimos años del colegio.",
  },
  "Universidad de La Salle": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Resultado de la prueba de Estado Saber 11 (ICFES)", "Acta o diploma de grado de bachiller", "Documento de identidad", "Entrevista de admisión"],
    resumen: "Pondera las áreas del ICFES según el programa, con un peso del 60%, y la entrevista pesa el 40% restante. Se puede inscribir con el código SNP si aún no se tienen los resultados Saber 11.",
  },
  "Universidad de los Andes": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado de la prueba Saber 11 (ICFES)", "Certificados de notas del colegio", "Entrevista solo en Medicina", "Examen de aptitud solo en Música"],
    resumen: "Admite por el puntaje global Saber 11, con un puntaje mínimo de 300/500 en la mayoría de programas y de 355/500 en Medicina. Medicina y Psicología tienen cupos limitados y la admisión puede cerrar antes.",
  },
  "Universidad de los Llanos": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Título de bachiller", "Haber presentado la prueba Saber 11", "Preinscripción en línea", "Prueba de aptitud física solo en Licenciatura en Educación Física y Deportes"],
    resumen: "No exige puntaje mínimo para inscribirse: el único criterio es el puntaje ponderado obtenido en la prueba Saber 11, en orden descendente. Los cupos se asignan por mérito académico, sin intermediarios.",
  },
  "Universidad de Manizales": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Resultado de las pruebas Saber 11", "Título de bachiller", "Documento de identidad", "Medicina: prueba psicotécnica y entrevista"],
    resumen: "Selecciona con base en los puntajes Saber 11, según la tabla de ponderaciones por programa. En Medicina se suman una prueba psicotécnica y una entrevista.",
  },
  "Universidad de Medellín": {
    mecanismo: "Admisión directa",
    requisitos: ["Formulario digital de inscripción", "Documento de identidad", "Diploma o acta de grado de bachiller", "Certificado de las pruebas de Estado Saber 11"],
    resumen: "Admite por los méritos académicos verificados en la inscripción, sin puntaje mínimo publicado ni examen general. El Consejo Académico puede disponer pruebas de admisión o entrevista en algunos programas.",
  },
  "Universidad de Nariño": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado las pruebas de Estado Saber 11", "Título de bachiller", "Prueba específica adicional solo en programas de la Facultad de Artes"],
    resumen: "No exige puntaje mínimo para inscribirse ni tiene examen interno o entrevistas: el ingreso depende exclusivamente del puntaje ponderado Saber 11 por programa. Los pesos por área los define cada programa.",
  },
  "Universidad de Pamplona": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado las pruebas de Estado Saber 11 (ICFES)", "Título de bachiller", "Prueba de aptitud física, fisiológica y cognitiva solo en Licenciatura en Educación Física, Recreación y Deportes"],
    resumen: "Cada programa pondera las áreas del Saber 11 según su naturaleza y ordena a los aspirantes de mayor a menor puntaje. En caso de empate en el último cupo, se desempata con el puntaje global.",
  },
  "Universidad de San Buenaventura": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Resultado de las pruebas Saber 11 (ICFES)", "Acta o diploma de bachiller", "Documento de identidad", "Entrevista de admisión presencial o virtual"],
    resumen: "Pide el resultado Saber 11 y los documentos de inscripción, y coordina una entrevista de admisión presencial o virtual. No publica un puntaje mínimo del ICFES.",
  },
  "Universidad de Santander": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Resultado de las pruebas Saber 11 (ICFES)", "Diploma y acta de grado de bachiller", "Documento de identidad", "Entrevista con el director del programa", "Examen de admisión en Medicina"],
    resumen: "Pide el resultado Saber 11 y una entrevista con el director del programa, con concepto favorable para ser admitido. Medicina añade un examen de admisión.",
  },
  "Universidad de Santander (UDES)": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Resultado de las pruebas Saber 11 (ICFES)", "Diploma y acta de grado de bachiller", "Documento de identidad", "Entrevista con el director del programa", "Examen de admisión en Medicina"],
    resumen: "Pide el resultado Saber 11 y una entrevista con el director del programa, con concepto favorable para ser admitido. Medicina añade un examen de admisión.",
  },
  "Universidad de Sucre": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado las pruebas de Estado Saber 11", "Código SNP de la prueba Saber 11", "Título de bachiller"],
    resumen: "Determina el puntaje de cada aspirante con las tablas de ponderación por programa y ordena de mayor a menor. Para inscribirse es requisito haber presentado Saber 11.",
  },
  "Universidad del Atlántico": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Título de bachiller o estar cursando grado once", "Haber presentado la prueba Saber 11 (ICFES)", "Resultado de las pruebas ICFES"],
    resumen: "No exige puntaje mínimo para inscribirse: selecciona por los resultados de las pruebas de Estado y los cupos disponibles. Un puntaje más alto aumenta las posibilidades de admisión.",
  },
  "Universidad del Cauca": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado el examen Saber 11", "Título de bachiller o acta de grado", "Reporte de resultados Saber 11 con número de registro SNP"],
    resumen: "Exige un puntaje global mínimo de 160/500 en Popayán y de 150/500 en las sedes regionales para inscribirse. La selección es por el puntaje ponderado de cada programa, con pesos distintos por área.",
  },
  "Universidad del Magdalena": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado de la prueba de Estado Saber 11 (ICFES)", "Diploma o acta de grado de bachiller, o constancia de cursar grado once", "Documento de identidad"],
    resumen: "Exige un puntaje global mínimo de 180/500 en la prueba Saber 11 para inscribirse. El mérito académico se determina a partir del resultado individual Saber 11, en orden descendente.",
  },
  "Universidad del Norte": {
    mecanismo: "Admisión directa",
    requisitos: ["Certificado de notas definitivas de uno de los dos últimos años de bachillerato", "Documento de identidad", "Haber presentado la prueba Saber 11", "Prueba de inglés solo en Lenguas Modernas, Negocios y Relaciones Internacionales", "Prueba de aptitudes solo en Música"],
    resumen: "No exige puntaje mínimo del ICFES ni examen propio: la admisión se decide con las notas del colegio de los dos últimos años. Sí es obligatorio haber presentado la prueba Saber 11.",
  },
  "Universidad del Pacífico": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado el examen de Estado Saber 11", "Título de bachiller"],
    resumen: "El criterio único de selección es la ponderación de las áreas del examen Saber 11 por programa. La entrevista y la prueba específica ya no son determinantes para la admisión.",
  },
  "Universidad del Quindío": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Resultado de las pruebas Saber 11 (código SNP)", "Documento de identidad", "Formulario de inscripción con los datos personales y académicos"],
    resumen: "No existe puntaje mínimo para el ingreso: calcula un puntaje ponderando las áreas del Saber 11 según cada programa y elige en orden descendente. El puntaje necesario depende de los aspirantes y de los cupos.",
  },
  "Universidad del Rosario": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Título de bachiller o estar en proceso de grado", "Resultado de la prueba de Estado Saber 11 (ICFES)", "Pruebas y entrevistas de ingreso según el programa", "Formulario de inscripción con los documentos requeridos"],
    resumen: "Valida los resultados Saber 11 exigidos para el programa elegido y aplica las pruebas y entrevistas de ingreso que determine cada facultad o escuela. Cada facultad define sus criterios de admisión.",
  },
  "Universidad del Sinú": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Resultado de las pruebas Saber 11", "Fotocopia del diploma y acta de grado de bachiller", "Documento de identidad", "Entrevista de admisión", "Certificado de afiliación a EPS"],
    resumen: "Pondera las áreas del Saber 11 según la facultad, con un peso del 70%, y la entrevista pesa el 30% restante. En Ciencias de la Salud la entrevista es requisito para ser citado al proceso de selección.",
  },
  "Universidad del Tolima": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado las pruebas Saber 11 (ICFES)", "Título de bachiller", "Formulario de inscripción en línea"],
    resumen: "Exige un puntaje mínimo de 30/100 en cada área del Saber 11 para la modalidad presencial. La selección es por el puntaje ponderado de cada programa, en orden descendente.",
  },
  "Universidad del Valle": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Haber presentado el examen de Estado Saber 11", "Título de bachiller", "Prueba específica de aptitud solo en Diseño, Arquitectura y programas de artes"],
    resumen: "Exige un puntaje global mínimo de 190/500 solo como piso de inscripción; la selección es por el puntaje ponderado de cada programa. El puntaje global no decide el corte de cada programa.",
  },
  "Universidad Distrital Francisco José de Caldas": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Resultado de la prueba de Estado Saber 11 (ICFES)", "Título de bachiller o acta de grado", "Prueba específica solo en programas de Artes (ASAB)"],
    resumen: "Cada programa pondera las áreas del Saber 11 con pesos propios: en algunos el resultado se expresa en escala de 0 a 100 y en otros equivale al puntaje global de 0 a 500. Los programas de Artes suman pruebas específicas y entrevista tras la clasificación por ICFES.",
  },
  "Universidad EAFIT": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista o examen de admisión según el programa", "Notas de 9.° y 10.° de bachillerato", "Resultado de la prueba Saber 11", "Examen de admisión para Música"],
    resumen: "Admite por el resultado de la prueba Saber 11 y la entrevista o el examen de admisión según el programa. No se encontró un puntaje mínimo general publicado.",
  },
  "Universidad EAN": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Test de admisión virtual", "Documento de identidad", "Título de bachiller o acta de grado", "Resultado de la prueba Saber 11", "Entrevista solo si la universidad la programa"],
    resumen: "La selección se basa en el test de admisión propio y en los documentos, incluido el resultado de la prueba Saber 11. No publica un puntaje mínimo general.",
  },
  "Universidad EIA": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista en algunos programas", "Resultado de la prueba Saber 11", "Título de bachiller"],
    resumen: "Admite con el resultado de la prueba Saber 11 y una entrevista en algunos programas. No se encontró un puntaje mínimo general publicado.",
  },
  "Universidad El Bosque": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista", "Resultado de la prueba Saber 11", "Diploma y acta de grado de bachiller", "Documento de identidad"],
    resumen: "Admite con el resultado de la prueba Saber 11 y una entrevista acordada según disponibilidad. No publica un puntaje mínimo general.",
  },
  "Universidad Externado de Colombia": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista", "Prueba escrita o ensayo según el programa", "Haber presentado la prueba Saber 11", "Estar terminando o haber terminado el bachillerato"],
    resumen: "Admite con la entrevista y, según el programa, una prueba escrita o un ensayo, además de haber presentado la prueba Saber 11. El resultado del ICFES se exige para la matrícula.",
  },
  "Universidad Francisco de Paula Santander": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado de la prueba Saber 11 con vigencia de 5 años en jornada diurna", "Diploma de bachiller", "Puntaje mínimo fijado por el Consejo Académico"],
    resumen: "Selecciona por el resultado de la prueba Saber 11 según los cupos de cada programa. La jornada nocturna y la modalidad a distancia o virtual están exentas del requisito de vigencia del ICFES.",
  },
  "Universidad Icesi": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista si aplica", "Notas de bachillerato", "Resultado de la prueba Saber 11"],
    resumen: "Exige un puntaje mínimo de 250/500 en la prueba Saber 11 para los programas en general y de 330/500 para Medicina. La entrevista se cita solo en algunos casos.",
  },
  "Universidad Industrial de Santander": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Ponderación por áreas según el programa", "Resultado de la prueba Saber 11"],
    resumen: "Admite por el puntaje ponderado de las áreas de la prueba Saber 11 y exige un mínimo de 31/100 en cada área.",
  },
  "Universidad Internacional del Trópico Americano (Unitrópico)": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado de la prueba Saber 11 con vigencia de 5 años", "Diploma y acta de grado de bachiller", "Documento de identidad", "Certificado de afiliación a salud"],
    resumen: "Selecciona por el resultado de la prueba Saber 11 y contempla criterios especiales de equidad social y población diferencial.",
  },
  "Universidad La Gran Colombia": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista presencial o virtual", "Resultado de la prueba Saber 11", "Diploma y acta de grado de bachiller", "Documento de identidad", "Certificado de afiliación a EPS o Sisbén"],
    resumen: "Analiza los componentes de la prueba Saber 11 y realiza entrevista a los aspirantes. No se encontró un puntaje mínimo general publicado.",
  },
  "Universidad Libre": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista personal o prueba de conocimientos generales", "Resultado de la prueba Saber 11", "Diploma de bachiller", "Documento de identidad"],
    resumen: "Pondera el ingreso con el ICFES hasta el 60% y la entrevista o la prueba de conocimientos hasta el 40%. En Medicina exige mínimo 50/100 en lectura crítica, matemáticas y ciencias naturales.",
  },
  "Universidad Manuela Beltrán": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Resultado de la prueba Saber 11", "Diploma y acta de grado de bachiller", "Documento de identidad"],
    resumen: "Admite con el resultado de la prueba Saber 11 y una entrevista o cita con la facultad. No se encontró un puntaje mínimo general publicado.",
  },
  "Universidad Mariana": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista", "Resultado de la prueba Saber 11", "Acta de grado de bachiller", "Documento de identidad"],
    resumen: "Para ingresar hay que aprobar la entrevista y contar con el puntaje de la prueba Saber 11. No exige un puntaje mínimo para inscribirse.",
  },
  "Universidad Metropolitana": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado de la prueba Saber 11", "Diploma de bachiller", "Documento de identidad"],
    resumen: "El ingreso exige haber presentado la prueba Saber 11 y obtener el puntaje mínimo requerido por cada programa. No se encontró publicado el valor de ese mínimo por programa.",
  },
  "Universidad Militar Nueva Granada": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista", "Examen de conocimientos en Medicina y Derecho", "Resultado de la prueba Saber 11", "Título de bachiller"],
    resumen: "En la mayoría de los programas presenciales pondera el resultado de la prueba Saber 11 con el 60% y la entrevista con el 40%. En Medicina y Derecho suma además un examen de conocimientos.",
  },
  "Universidad Nacional Abierta y a Distancia (UNAD)": {
    mecanismo: "Admisión directa",
    requisitos: ["Haber presentado el examen de Estado", "Diploma y acta de grado de bachiller", "Documento de identidad", "Prueba de caracterización, que no condiciona el ingreso"],
    resumen: "No exige puntaje mínimo ni examen de admisión: basta ser bachiller y haber presentado el examen de Estado. El programa de Derecho tiene un proceso de preselección propio.",
  },
  "Universidad Nacional de Colombia": {
    mecanismo: "Examen propio",
    requisitos: ["Examen propio de admisión", "Haber presentado la prueba Saber 11", "Título de bachiller"],
    resumen: "Admite con su examen propio, con puntaje de 500 a 900; el ICFES no decide la admisión y solo es requisito de inscripción.",
  },
  "Universidad Pedagógica Nacional": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista individual o grupal", "Resultado de la prueba Saber 11", "Prueba específica según el programa", "Título de bachiller"],
    resumen: "Pondera el resultado de la prueba Saber 11 o la prueba específica con el 60% y la entrevista con el 40%. Cada departamento define el puntaje mínimo de inscripción.",
  },
  "Universidad Pedagógica y Tecnológica de Colombia": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Ponderación por áreas según el programa", "Resultado de la prueba Saber 11"],
    resumen: "Admite por el puntaje ponderado de las áreas de la prueba Saber 11, con pesos distintos según el programa. No usa el puntaje global para seleccionar.",
  },
  "Universidad Piloto de Colombia": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista con el decano del programa", "Resultado de la prueba Saber 11", "Diploma y acta de grado de bachiller", "Documento de identidad"],
    resumen: "Admite con el resultado de la prueba Saber 11 y una entrevista con el decano del programa. No se encontró un puntaje mínimo general publicado en su página actual.",
  },
  "Universidad Pontificia Bolivariana": {
    mecanismo: null,
    requisitos: [],
    resumen: "",
  },
  "Universidad Popular del Cesar": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Ponderación por áreas según el programa", "Prueba de aptitud en Música y Licenciatura en Educación Física", "Resultado de la prueba Saber 11"],
    resumen: "Admite por el puntaje ponderado de las áreas de la prueba Saber 11, ordenando a los aspirantes de mayor a menor. En Música y Licenciatura en Educación Física suma una prueba de aptitud.",
  },
  "Universidad Santiago de Cali": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Prueba de ingreso en comprensión lectora, matemáticas e inglés", "Entrevista de admisión", "Prueba psicotécnica", "Resultado de la prueba Saber 11", "Diploma y acta de grado de bachiller"],
    resumen: "Admite con el resultado de la prueba Saber 11, una prueba de ingreso propia y una entrevista. No se encontró un puntaje mínimo general publicado oficialmente.",
  },
  "Universidad Santo Tomás": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Antecedentes académicos de secundaria", "Resultado de la prueba Saber 11", "Diploma o acta de grado de bachiller"],
    resumen: "Selecciona por el resultado de la prueba Saber 11, los antecedentes académicos de secundaria y la entrevista de admisión. No se encontró un puntaje mínimo general publicado oficialmente.",
  },
  "Universidad Sergio Arboleda": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista de admisión", "Resultado de la prueba Saber 11", "Diploma y acta de grado de bachiller", "Documento de identidad"],
    resumen: "Admite con el resultado de la prueba Saber 11 y una entrevista, y hace exámenes propios en algunos programas. No publica un puntaje mínimo general.",
  },
  "Universidad Simón Bolívar": {
    mecanismo: "ICFES + entrevista",
    requisitos: ["Entrevista personal", "Pruebas psicológicas en programas de salud", "Prueba de conocimientos en programas de salud", "Resultado de la prueba Saber 11", "Diploma y acta de grado de bachiller"],
    resumen: "En Medicina, Enfermería, Fisioterapia y Psicología suma a la prueba Saber 11 una entrevista, pruebas psicológicas y pruebas de conocimientos. En los demás programas el ingreso se apoya en el resultado de la prueba Saber 11.",
  },
  "Universidad Surcolombiana": {
    mecanismo: "Puntaje ICFES ponderado",
    requisitos: ["Ponderación por áreas según el programa", "Resultado de la prueba Saber 11"],
    resumen: "Admite por el puntaje ponderado de las áreas de la prueba Saber 11, con pesos distintos según el programa.",
  },
  "Universidad Tecnológica de Bolívar": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado de la prueba Saber 11", "Acta de grado de bachiller", "Documento de identidad", "Certificado de afiliación a EPS"],
    resumen: "No realiza entrevistas ni exámenes de admisión y exige un puntaje mínimo de 200/500 en la prueba Saber 11.",
  },
  "Universidad Tecnológica de Pereira": {
    mecanismo: "Puntaje ICFES global",
    requisitos: ["Resultado de la prueba Saber 11"],
    resumen: "Admite por el puntaje global de la prueba Saber 11, ordenando a los aspirantes de mayor a menor según los cupos. Los cortes son más bajos para egresados de colegios de Risaralda.",
  },
  "Universidad Tecnológica del Chocó Diego Luis Córdoba": {
    mecanismo: "ICFES + examen propio",
    requisitos: ["Examen escrito de admisión", "Entrevista", "Resultado de la prueba Saber 11", "Diploma y acta de grado de bachiller"],
    resumen: "La selección combina un examen escrito, con el 40%, y una entrevista, con el 60%. También exige haber presentado la prueba Saber 11.",
  },
};
