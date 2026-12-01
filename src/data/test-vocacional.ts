// Test vocacional de Tu Carrera Sí (2026-12-01).
// 9 preguntas cortas en lenguaje sencillo. Cada respuesta suma puntos
// a las 11 áreas del catálogo (src/data/carreras.ts): 2 puntos al área
// principal y 1 punto a un área relacionada cuando aplica. No hay
// respuestas correctas ni incorrectas: el resultado es solo una
// orientación, no un examen ni un diagnóstico. Las carreras de ejemplo
// salen del catálogo (nunca se inventan) y las descripciones de área
// son texto orientativo genérico, no datos.

export interface OpcionTest {
  texto: string;
  /** Puntos por área (nombre exacto del área en src/data/carreras.ts). */
  puntos: Record<string, number>;
}

export interface PreguntaTest {
  pregunta: string;
  opciones: OpcionTest[];
}

export interface AreaTest {
  area: string;
  descripcion: string;
}

export const AREAS_TEST: AreaTest[] = [
  { area: "Salud", descripcion: "Cuidar la salud de las personas y los animales." },
  { area: "Ingenierías", descripcion: "Diseñar, construir y resolver problemas con tecnología." },
  {
    area: "Ciencias Económicas y Administrativas",
    descripcion: "Organizar empresas, dinero y negocios.",
  },
  {
    area: "Ciencias Sociales y Humanas",
    descripcion: "Entender a las personas, la sociedad y la cultura.",
  },
  {
    area: "Derecho y Ciencias Políticas",
    descripcion: "Las leyes, la justicia y la vida pública.",
  },
  { area: "Educación y Licenciaturas", descripcion: "Enseñar y formar a otras personas." },
  {
    area: "Artes, Diseño y Comunicación",
    descripcion: "Crear imágenes, historias, música y diseño.",
  },
  {
    area: "Ciencias Agropecuarias",
    descripcion: "El campo, los animales y la producción de alimentos.",
  },
  {
    area: "Ciencias Básicas",
    descripcion: "Investigar cómo funciona el mundo: la vida, la materia y los números.",
  },
  {
    area: "Turismo, Gastronomía y Hotelería",
    descripcion: "Viajar, cocinar y atender a quienes visitan un lugar.",
  },
  { area: "Deportes", descripcion: "El deporte, el movimiento y la actividad física." },
];

export const PREGUNTAS_TEST: PreguntaTest[] = [
  {
    pregunta: "¿Qué te gusta hacer en tu tiempo libre?",
    opciones: [
      { texto: "Cuidar personas o animales", puntos: { Salud: 2 } },
      { texto: "Armar, desarmar o construir cosas", puntos: { Ingenierías: 2 } },
      { texto: "Dibujar, cantar, actuar o hacer videos", puntos: { "Artes, Diseño y Comunicación": 2 } },
      { texto: "Leer, escribir o debatir ideas", puntos: { "Ciencias Sociales y Humanas": 2 } },
    ],
  },
  {
    pregunta: "¿En qué eres bueno o buena?",
    opciones: [
      { texto: "Matemáticas y resolver problemas", puntos: { Ingenierías: 2, "Ciencias Básicas": 1 } },
      { texto: "Explicar cosas y ayudar a otros a aprender", puntos: { "Educación y Licenciaturas": 2 } },
      { texto: "Organizar dinero, ventas o un negocio", puntos: { "Ciencias Económicas y Administrativas": 2 } },
      {
        texto: "Escuchar y entender cómo se sienten las personas",
        puntos: { "Ciencias Sociales y Humanas": 2, Salud: 1 },
      },
    ],
  },
  {
    pregunta: "¿En qué ambiente te ves trabajando?",
    opciones: [
      { texto: "En un hospital, una clínica o un laboratorio", puntos: { Salud: 2 } },
      { texto: "Al aire libre, en el campo o con la naturaleza", puntos: { "Ciencias Agropecuarias": 2 } },
      { texto: "En una oficina, una empresa o con clientes", puntos: { "Ciencias Económicas y Administrativas": 2 } },
      { texto: "En un salón de clases, formando personas", puntos: { "Educación y Licenciaturas": 2 } },
    ],
  },
  {
    pregunta: "¿Qué materia te gusta más en el colegio?",
    opciones: [
      { texto: "Biología o Química", puntos: { "Ciencias Básicas": 2, Salud: 1 } },
      { texto: "Matemáticas o Física", puntos: { "Ciencias Básicas": 2, Ingenierías: 1 } },
      { texto: "Sociales, Historia o Filosofía", puntos: { "Ciencias Sociales y Humanas": 2, "Derecho y Ciencias Políticas": 1 } },
      { texto: "Artística, Música o Educación Física", puntos: { Deportes: 2, "Artes, Diseño y Comunicación": 1 } },
    ],
  },
  {
    pregunta: "¿Qué te gustaría lograr con tu trabajo?",
    opciones: [
      { texto: "Que la gente se sienta mejor y más sana", puntos: { Salud: 2 } },
      { texto: "Crear cosas nuevas o mejorar cómo funcionan las cosas", puntos: { Ingenierías: 2 } },
      { texto: "Que se haga justicia y se respeten las leyes", puntos: { "Derecho y Ciencias Políticas": 2 } },
      { texto: "Que la gente conozca lugares y pruebe buena comida", puntos: { "Turismo, Gastronomía y Hotelería": 2 } },
    ],
  },
  {
    pregunta: "¿Cómo te gusta trabajar?",
    opciones: [
      { texto: "En equipo, hablando con mucha gente", puntos: { "Ciencias Sociales y Humanas": 2 } },
      { texto: "Solo, concentrado en un problema", puntos: { "Ciencias Básicas": 2 } },
      { texto: "Con las manos, haciendo o construyendo algo", puntos: { "Ciencias Agropecuarias": 2, "Artes, Diseño y Comunicación": 1 } },
      { texto: "Organizando y liderando a otros", puntos: { "Ciencias Económicas y Administrativas": 2 } },
    ],
  },
  {
    pregunta: "¿Qué actividad te parece más entretenida?",
    opciones: [
      { texto: "Hacer deporte o entrenar", puntos: { Deportes: 2 } },
      { texto: "Cocinar o atender a visitantes", puntos: { "Turismo, Gastronomía y Hotelería": 2 } },
      { texto: "Investigar cómo funciona la naturaleza", puntos: { "Ciencias Agropecuarias": 2, "Ciencias Básicas": 1 } },
      { texto: "Escribir, diseñar o hacer contenido", puntos: { "Artes, Diseño y Comunicación": 2 } },
    ],
  },
  {
    pregunta: "¿Qué problema te gustaría ayudar a resolver?",
    opciones: [
      { texto: "Que la gente no tenga salud ni buena alimentación", puntos: { Salud: 2 } },
      { texto: "Que las empresas o el país no avancen", puntos: { "Ciencias Económicas y Administrativas": 2 } },
      { texto: "Que los niños y jóvenes no aprendan bien", puntos: { "Educación y Licenciaturas": 2 } },
      { texto: "Que no se respeten los derechos de las personas", puntos: { "Derecho y Ciencias Políticas": 2 } },
    ],
  },
  {
    pregunta: "Si pudieras elegir un trabajo mañana, ¿cuál sería?",
    opciones: [
      { texto: "Médico, enfermera o veterinario", puntos: { Salud: 2 } },
      { texto: "Ingeniero o programador", puntos: { Ingenierías: 2 } },
      { texto: "Abogado o político", puntos: { "Derecho y Ciencias Políticas": 2 } },
      { texto: "Profesor o entrenador", puntos: { "Educación y Licenciaturas": 1, Deportes: 1 } },
    ],
  },
];
