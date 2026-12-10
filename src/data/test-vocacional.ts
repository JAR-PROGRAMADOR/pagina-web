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
  texto_en?: string;
  texto_fr?: string;
  /** Puntos por área (nombre exacto del área en src/data/carreras.ts). */
  puntos: Record<string, number>;
}

export interface PreguntaTest {
  pregunta: string;
  pregunta_en?: string;
  pregunta_fr?: string;
  opciones: OpcionTest[];
}

export interface AreaTest {
  area: string;
  area_en?: string;
  area_fr?: string;
  descripcion: string;
  descripcion_en?: string;
  descripcion_fr?: string;
}

export const AREAS_TEST: AreaTest[] = [
  { area: "Salud", "area_en": "Health", "area_fr": "Santé", descripcion: "Cuidar la salud de las personas y los animales.", "descripcion_en": "Caring for the health of people and animals.", "descripcion_fr": "Prendre soin de la santé des personnes et des animaux." },
  { area: "Ingenierías", "area_en": "Engineering", "area_fr": "Ingénierie", descripcion: "Diseñar, construir y resolver problemas con tecnología.", "descripcion_en": "Designing, building and solving problems with technology.", "descripcion_fr": "Concevoir, construire et résoudre des problèmes avec la technologie." },
  {
    area: "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    descripcion: "Organizar empresas, dinero y negocios.",
    "descripcion_en": "Organizing companies, money and business.",
    "descripcion_fr": "Organiser les entreprises, l'argent et les affaires.",
  },
  {
    area: "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    descripcion: "Entender a las personas, la sociedad y la cultura.",
    "descripcion_en": "Understanding people, society and culture.",
    "descripcion_fr": "Comprendre les personnes, la société et la culture.",
  },
  {
    area: "Derecho y Ciencias Políticas",
    "area_en": "Law and Political Science",
    "area_fr": "Droit et sciences politiques",
    descripcion: "Las leyes, la justicia y la vida pública.",
    "descripcion_en": "Laws, justice and public life.",
    "descripcion_fr": "Les lois, la justice et la vie publique.",
  },
  { area: "Educación y Licenciaturas", "area_en": "Education and Teaching Degrees", "area_fr": "Éducation et licences d'enseignement", descripcion: "Enseñar y formar a otras personas.", "descripcion_en": "Teaching and training other people.", "descripcion_fr": "Enseigner et former d'autres personnes." },
  {
    area: "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    descripcion: "Crear imágenes, historias, música y diseño.",
    "descripcion_en": "Creating images, stories, music and design.",
    "descripcion_fr": "Créer des images, des histoires, de la musique et du design.",
  },
  {
    area: "Ciencias Agropecuarias",
    "area_en": "Agricultural Sciences",
    "area_fr": "Sciences agricoles",
    descripcion: "El campo, los animales y la producción de alimentos.",
    "descripcion_en": "The countryside, animals and food production.",
    "descripcion_fr": "La campagne, les animaux et la production alimentaire.",
  },
  {
    area: "Ciencias Básicas",
    "area_en": "Basic Sciences",
    "area_fr": "Sciences fondamentales",
    descripcion: "Investigar cómo funciona el mundo: la vida, la materia y los números.",
    "descripcion_en": "Researching how the world works: life, matter and numbers.",
    "descripcion_fr": "Chercher comment fonctionne le monde : la vie, la matière et les chiffres.",
  },
  {
    area: "Turismo, Gastronomía y Hotelería",
    "area_en": "Tourism, Gastronomy and Hospitality",
    "area_fr": "Tourisme, gastronomie et hôtellerie",
    descripcion: "Viajar, cocinar y atender a quienes visitan un lugar.",
    "descripcion_en": "Traveling, cooking and looking after people who visit a place.",
    "descripcion_fr": "Voyager, cuisiner et accueillir ceux qui visitent un lieu.",
  },
  { area: "Deportes", "area_en": "Sports", "area_fr": "Sports", descripcion: "El deporte, el movimiento y la actividad física.", "descripcion_en": "Sports, movement and physical activity.", "descripcion_fr": "Le sport, le mouvement et l'activité physique." },
];

export const PREGUNTAS_TEST: PreguntaTest[] = [
  {
    pregunta: "¿Qué te gusta hacer en tu tiempo libre?",
    "pregunta_en": "What do you like to do in your free time?",
    "pregunta_fr": "Qu'aimes-tu faire pendant ton temps libre ?",
    opciones: [
      { texto: "Cuidar personas o animales", "texto_en": "Caring for people or animals", "texto_fr": "Prendre soin des personnes ou des animaux", puntos: { Salud: 2 } },
      { texto: "Armar, desarmar o construir cosas", "texto_en": "Building, taking apart or making things", "texto_fr": "Monter, démonter ou construire des choses", puntos: { Ingenierías: 2 } },
      { texto: "Dibujar, cantar, actuar o hacer videos", "texto_en": "Drawing, singing, acting or making videos", "texto_fr": "Dessiner, chanter, jouer ou faire des vidéos", puntos: { "Artes, Diseño y Comunicación": 2 } },
      { texto: "Leer, escribir o debatir ideas", "texto_en": "Reading, writing or debating ideas", "texto_fr": "Lire, écrire ou débattre d'idées", puntos: { "Ciencias Sociales y Humanas": 2 } },
    ],
  },
  {
    pregunta: "¿En qué eres bueno o buena?",
    "pregunta_en": "What are you good at?",
    "pregunta_fr": "Dans quoi es-tu bon ou bonne ?",
    opciones: [
      { texto: "Matemáticas y resolver problemas", "texto_en": "Math and solving problems", "texto_fr": "Les mathématiques et la résolution de problèmes", puntos: { Ingenierías: 2, "Ciencias Básicas": 1 } },
      { texto: "Explicar cosas y ayudar a otros a aprender", "texto_en": "Explaining things and helping others learn", "texto_fr": "Expliquer des choses et aider les autres à apprendre", puntos: { "Educación y Licenciaturas": 2 } },
      { texto: "Organizar dinero, ventas o un negocio", "texto_en": "Organizing money, sales or a business", "texto_fr": "Organiser l'argent, les ventes ou une entreprise", puntos: { "Ciencias Económicas y Administrativas": 2 } },
      {
        texto: "Escuchar y entender cómo se sienten las personas",
        "texto_en": "Listening and understanding how people feel",
        "texto_fr": "Écouter et comprendre ce que ressentent les gens",
        puntos: { "Ciencias Sociales y Humanas": 2, Salud: 1 },
      },
    ],
  },
  {
    pregunta: "¿En qué ambiente te ves trabajando?",
    "pregunta_en": "In what kind of environment do you see yourself working?",
    "pregunta_fr": "Dans quel environnement te vois-tu travailler ?",
    opciones: [
      { texto: "En un hospital, una clínica o un laboratorio", "texto_en": "In a hospital, a clinic or a laboratory", "texto_fr": "Dans un hôpital, une clinique ou un laboratoire", puntos: { Salud: 2 } },
      { texto: "Al aire libre, en el campo o con la naturaleza", "texto_en": "Outdoors, in the countryside or with nature", "texto_fr": "En plein air, à la campagne ou dans la nature", puntos: { "Ciencias Agropecuarias": 2 } },
      { texto: "En una oficina, una empresa o con clientes", "texto_en": "In an office, a company or with clients", "texto_fr": "Dans un bureau, une entreprise ou avec des clients", puntos: { "Ciencias Económicas y Administrativas": 2 } },
      { texto: "En un salón de clases, formando personas", "texto_en": "In a classroom, teaching people", "texto_fr": "Dans une salle de classe, en formant des personnes", puntos: { "Educación y Licenciaturas": 2 } },
    ],
  },
  {
    pregunta: "¿Qué materia te gusta más en el colegio?",
    "pregunta_en": "Which subject do you like most at school?",
    "pregunta_fr": "Quelle matière préfères-tu au lycée ?",
    opciones: [
      { texto: "Biología o Química", "texto_en": "Biology or Chemistry", "texto_fr": "Biologie ou Chimie", puntos: { "Ciencias Básicas": 2, Salud: 1 } },
      { texto: "Matemáticas o Física", "texto_en": "Math or Physics", "texto_fr": "Mathématiques ou Physique", puntos: { "Ciencias Básicas": 2, Ingenierías: 1 } },
      { texto: "Sociales, Historia o Filosofía", "texto_en": "Social Studies, History or Philosophy", "texto_fr": "Sciences sociales, Histoire ou Philosophie", puntos: { "Ciencias Sociales y Humanas": 2, "Derecho y Ciencias Políticas": 1 } },
      { texto: "Artística, Música o Educación Física", "texto_en": "Art, Music or Physical Education", "texto_fr": "Arts, Musique ou Éducation physique", puntos: { Deportes: 2, "Artes, Diseño y Comunicación": 1 } },
    ],
  },
  {
    pregunta: "¿Qué te gustaría lograr con tu trabajo?",
    "pregunta_en": "What would you like to achieve with your work?",
    "pregunta_fr": "Qu'aimerais-tu accomplir avec ton travail ?",
    opciones: [
      { texto: "Que la gente se sienta mejor y más sana", "texto_en": "Helping people feel better and healthier", "texto_fr": "Que les gens se sentent mieux et en meilleure santé", puntos: { Salud: 2 } },
      { texto: "Crear cosas nuevas o mejorar cómo funcionan las cosas", "texto_en": "Creating new things or improving how things work", "texto_fr": "Créer de nouvelles choses ou améliorer le fonctionnement des choses", puntos: { Ingenierías: 2 } },
      { texto: "Que se haga justicia y se respeten las leyes", "texto_en": "Seeing justice done and laws respected", "texto_fr": "Que justice soit faite et que les lois soient respectées", puntos: { "Derecho y Ciencias Políticas": 2 } },
      { texto: "Que la gente conozca lugares y pruebe buena comida", "texto_en": "Helping people discover places and taste good food", "texto_fr": "Que les gens découvrent des lieux et goûtent de bons plats", puntos: { "Turismo, Gastronomía y Hotelería": 2 } },
    ],
  },
  {
    pregunta: "¿Cómo te gusta trabajar?",
    "pregunta_en": "How do you like to work?",
    "pregunta_fr": "Comment aimes-tu travailler ?",
    opciones: [
      { texto: "En equipo, hablando con mucha gente", "texto_en": "In a team, talking to lots of people", "texto_fr": "En équipe, en parlant avec beaucoup de monde", puntos: { "Ciencias Sociales y Humanas": 2 } },
      { texto: "Solo, concentrado en un problema", "texto_en": "Alone, focused on one problem", "texto_fr": "Seul(e), concentré(e) sur un problème", puntos: { "Ciencias Básicas": 2 } },
      { texto: "Con las manos, haciendo o construyendo algo", "texto_en": "With my hands, making or building something", "texto_fr": "Avec les mains, en fabriquant ou en construisant quelque chose", puntos: { "Ciencias Agropecuarias": 2, "Artes, Diseño y Comunicación": 1 } },
      { texto: "Organizando y liderando a otros", "texto_en": "Organizing and leading others", "texto_fr": "En organisant et en guidant les autres", puntos: { "Ciencias Económicas y Administrativas": 2 } },
    ],
  },
  {
    pregunta: "¿Qué actividad te parece más entretenida?",
    "pregunta_en": "Which activity do you find most fun?",
    "pregunta_fr": "Quelle activité trouves-tu la plus amusante ?",
    opciones: [
      { texto: "Hacer deporte o entrenar", "texto_en": "Playing sports or training", "texto_fr": "Faire du sport ou s'entraîner", puntos: { Deportes: 2 } },
      { texto: "Cocinar o atender a visitantes", "texto_en": "Cooking or looking after visitors", "texto_fr": "Cuisiner ou accueillir des visiteurs", puntos: { "Turismo, Gastronomía y Hotelería": 2 } },
      { texto: "Investigar cómo funciona la naturaleza", "texto_en": "Researching how nature works", "texto_fr": "Chercher comment fonctionne la nature", puntos: { "Ciencias Agropecuarias": 2, "Ciencias Básicas": 1 } },
      { texto: "Escribir, diseñar o hacer contenido", "texto_en": "Writing, designing or creating content", "texto_fr": "Écrire, concevoir ou créer du contenu", puntos: { "Artes, Diseño y Comunicación": 2 } },
    ],
  },
  {
    pregunta: "¿Qué problema te gustaría ayudar a resolver?",
    "pregunta_en": "What problem would you like to help solve?",
    "pregunta_fr": "Quel problème aimerais-tu aider à résoudre ?",
    opciones: [
      { texto: "Que la gente no tenga salud ni buena alimentación", "texto_en": "People not having health care or good food", "texto_fr": "Que les gens n'aient ni santé ni bonne alimentation", puntos: { Salud: 2 } },
      { texto: "Que las empresas o el país no avancen", "texto_en": "Companies or the country not moving forward", "texto_fr": "Que les entreprises ou le pays n'avancent pas", puntos: { "Ciencias Económicas y Administrativas": 2 } },
      { texto: "Que los niños y jóvenes no aprendan bien", "texto_en": "Children and young people not learning well", "texto_fr": "Que les enfants et les jeunes n'apprennent pas bien", puntos: { "Educación y Licenciaturas": 2 } },
      { texto: "Que no se respeten los derechos de las personas", "texto_en": "People's rights not being respected", "texto_fr": "Que les droits des personnes ne soient pas respectés", puntos: { "Derecho y Ciencias Políticas": 2 } },
    ],
  },
  {
    pregunta: "Si pudieras elegir un trabajo mañana, ¿cuál sería?",
    "pregunta_en": "If you could choose a job tomorrow, which would it be?",
    "pregunta_fr": "Si tu pouvais choisir un métier demain, lequel serait-ce ?",
    opciones: [
      { texto: "Médico, enfermera o veterinario", "texto_en": "Doctor, nurse or veterinarian", "texto_fr": "Médecin, infirmier(ère) ou vétérinaire", puntos: { Salud: 2 } },
      { texto: "Ingeniero o programador", "texto_en": "Engineer or programmer", "texto_fr": "Ingénieur ou programmeur", puntos: { Ingenierías: 2 } },
      { texto: "Abogado o político", "texto_en": "Lawyer or politician", "texto_fr": "Avocat ou politicien", puntos: { "Derecho y Ciencias Políticas": 2 } },
      { texto: "Profesor o entrenador", "texto_en": "Teacher or coach", "texto_fr": "Professeur ou entraîneur", puntos: { "Educación y Licenciaturas": 1, Deportes: 1 } },
    ],
  },
];
