// Datos verificados 2026-11-30 (ver ~/workspace/investigacion-orientacion-universitaria.md
// y ~/workspace/investigacion-cortes-ampliados.md; ronda 2 en
// ~/workspace/investigacion-cortes-carreras-2.md). Cortes en escala global ICFES 0-500.
// Catálogo completo de carreras de pregrado que se ofrecen en Colombia
// (130 carreras en 11 áreas). El campo `rango` es el rango referencial nacional
// en escala global 0-500 cuando hay uno publicado; "" significa "sin dato publicado"
// (la carrera existe, pero no hay un rango nacional publicado para ella).
// El rango de cada carrera coincide con src/data/rangos.ts (misma fuente).

export interface CarreraCatalogo {
  carrera: string;
  area: string;
  rango: string;
}

export const CARRERAS_CATALOGO = [
  {
    "carrera": "Medicina",
    "area": "Salud",
    "rango": "420 – 469"
  },
  {
    "carrera": "Odontología",
    "area": "Salud",
    "rango": "360 – 437"
  },
  {
    "carrera": "Enfermería",
    "area": "Salud",
    "rango": "331 – 425"
  },
  {
    "carrera": "Nutrición y Dietética",
    "area": "Salud",
    "rango": "320 – 360"
  },
  {
    "carrera": "Química Farmacéutica",
    "area": "Salud",
    "rango": "328 – 410"
  },
  {
    "carrera": "Medicina Veterinaria",
    "area": "Salud",
    "rango": "323 – 332"
  },
  {
    "carrera": "Fisioterapia",
    "area": "Salud",
    "rango": ""
  },
  {
    "carrera": "Bacteriología",
    "area": "Salud",
    "rango": ""
  },
  {
    "carrera": "Terapia Ocupacional",
    "area": "Salud",
    "rango": ""
  },
  {
    "carrera": "Fonoaudiología",
    "area": "Salud",
    "rango": ""
  },
  {
    "carrera": "Instrumentación Quirúrgica",
    "area": "Salud",
    "rango": ""
  },
  {
    "carrera": "Administración en Salud",
    "area": "Salud",
    "rango": ""
  },
  {
    "carrera": "Salud Ocupacional",
    "area": "Salud",
    "rango": ""
  },
  {
    "carrera": "Optometría",
    "area": "Salud",
    "rango": ""
  },
  {
    "carrera": "Microbiología",
    "area": "Salud",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Civil",
    "area": "Ingenierías",
    "rango": "370 – 455"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "area": "Ingenierías",
    "rango": "371 – 422"
  },
  {
    "carrera": "Ingeniería de Software",
    "area": "Ingenierías",
    "rango": "316 – 397"
  },
  {
    "carrera": "Ingeniería Química",
    "area": "Ingenierías",
    "rango": "358 – 428"
  },
  {
    "carrera": "Ingeniería de Alimentos",
    "area": "Ingenierías",
    "rango": "282 – 410"
  },
  {
    "carrera": "Ingeniería Industrial",
    "area": "Ingenierías",
    "rango": "280 – 350"
  },
  {
    "carrera": "Ingeniería Electrónica",
    "area": "Ingenierías",
    "rango": "280 – 350"
  },
  {
    "carrera": "Ingeniería Eléctrica",
    "area": "Ingenierías",
    "rango": "280 – 350"
  },
  {
    "carrera": "Ingeniería Mecánica",
    "area": "Ingenierías",
    "rango": "307 – 353"
  },
  {
    "carrera": "Ingeniería Física",
    "area": "Ingenierías",
    "rango": "248 – 323"
  },
  {
    "carrera": "Ingeniería Ambiental",
    "area": "Ingenierías",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Agroindustrial",
    "area": "Ingenierías",
    "rango": "170 – 255"
  },
  {
    "carrera": "Ingeniería de Petróleos",
    "area": "Ingenierías",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Biomédica",
    "area": "Ingenierías",
    "rango": "250 – 310"
  },
  {
    "carrera": "Ingeniería de Telecomunicaciones",
    "area": "Ingenierías",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Mecatrónica",
    "area": "Ingenierías",
    "rango": "190 – 330"
  },
  {
    "carrera": "Ingeniería Sanitaria",
    "area": "Ingenierías",
    "rango": ""
  },
  {
    "carrera": "Ingeniería de Minas",
    "area": "Ingenierías",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Metalúrgica",
    "area": "Ingenierías",
    "rango": ""
  },
  {
    "carrera": "Ingeniería de Procesos",
    "area": "Ingenierías",
    "rango": ""
  },
  {
    "carrera": "Ciencia de Datos",
    "area": "Ingenierías",
    "rango": ""
  },
  {
    "carrera": "Ingeniería de Inteligencia Artificial",
    "area": "Ingenierías",
    "rango": ""
  },
  {
    "carrera": "Administración de Empresas",
    "area": "Ciencias Económicas y Administrativas",
    "rango": "331 – 420"
  },
  {
    "carrera": "Administración Industrial",
    "area": "Ciencias Económicas y Administrativas",
    "rango": "338 – 393"
  },
  {
    "carrera": "Administración Financiera",
    "area": "Ciencias Económicas y Administrativas",
    "rango": "258 – 347"
  },
  {
    "carrera": "Economía",
    "area": "Ciencias Económicas y Administrativas",
    "rango": "317 – 394"
  },
  {
    "carrera": "Contaduría Pública",
    "area": "Ciencias Económicas y Administrativas",
    "rango": "302 – 378"
  },
  {
    "carrera": "Finanzas",
    "area": "Ciencias Económicas y Administrativas",
    "rango": ""
  },
  {
    "carrera": "Negocios Internacionales",
    "area": "Ciencias Económicas y Administrativas",
    "rango": ""
  },
  {
    "carrera": "Comercio Internacional",
    "area": "Ciencias Económicas y Administrativas",
    "rango": ""
  },
  {
    "carrera": "Mercadeo",
    "area": "Ciencias Económicas y Administrativas",
    "rango": ""
  },
  {
    "carrera": "Administración Pública",
    "area": "Ciencias Económicas y Administrativas",
    "rango": ""
  },
  {
    "carrera": "Psicología",
    "area": "Ciencias Sociales y Humanas",
    "rango": "320 – 380"
  },
  {
    "carrera": "Trabajo Social",
    "area": "Ciencias Sociales y Humanas",
    "rango": "301 – 382"
  },
  {
    "carrera": "Lenguas Extranjeras",
    "area": "Ciencias Sociales y Humanas",
    "rango": "347 – 398"
  },
  {
    "carrera": "Lingüística",
    "area": "Ciencias Sociales y Humanas",
    "rango": "292 – 383"
  },
  {
    "carrera": "Filosofía",
    "area": "Ciencias Sociales y Humanas",
    "rango": "220 – 373"
  },
  {
    "carrera": "Historia",
    "area": "Ciencias Sociales y Humanas",
    "rango": "230 – 330"
  },
  {
    "carrera": "Sociología",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Antropología",
    "area": "Ciencias Sociales y Humanas",
    "rango": "250 – 300"
  },
  {
    "carrera": "Lenguas Modernas",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Literatura",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Traducción",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Geografía",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Teología",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Arqueología",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Bibliotecología",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Archivística",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Derecho",
    "area": "Derecho y Ciencias Políticas",
    "rango": "347 – 448"
  },
  {
    "carrera": "Ciencia Política",
    "area": "Derecho y Ciencias Políticas",
    "rango": ""
  },
  {
    "carrera": "Relaciones Internacionales",
    "area": "Derecho y Ciencias Políticas",
    "rango": ""
  },
  {
    "carrera": "Licenciatura en Educación",
    "area": "Educación y Licenciaturas",
    "rango": "297 – 399"
  },
  {
    "carrera": "Licenciatura en Educación Infantil",
    "area": "Educación y Licenciaturas",
    "rango": "280 – 337"
  },
  {
    "carrera": "Licenciatura en Bilingüismo",
    "area": "Educación y Licenciaturas",
    "rango": "313 – 322"
  },
  {
    "carrera": "Licenciatura en Lenguas Modernas",
    "area": "Educación y Licenciaturas",
    "rango": ""
  },
  {
    "carrera": "Licenciatura en Matemáticas",
    "area": "Educación y Licenciaturas",
    "rango": "275 – 300"
  },
  {
    "carrera": "Licenciatura en Ciencias Sociales",
    "area": "Educación y Licenciaturas",
    "rango": "173 – 208"
  },
  {
    "carrera": "Licenciatura en Educación Física, Recreación y Deportes",
    "area": "Educación y Licenciaturas",
    "rango": ""
  },
  {
    "carrera": "Licenciatura en Filosofía",
    "area": "Educación y Licenciaturas",
    "rango": "230 – 300"
  },
  {
    "carrera": "Licenciatura en Literatura y Lengua Castellana",
    "area": "Educación y Licenciaturas",
    "rango": "198 – 297"
  },
  {
    "carrera": "Licenciatura en Pedagogía Infantil",
    "area": "Educación y Licenciaturas",
    "rango": ""
  },
  {
    "carrera": "Licenciatura en Música",
    "area": "Educación y Licenciaturas",
    "rango": "150 – 159"
  },
  {
    "carrera": "Comunicación Social",
    "area": "Artes, Diseño y Comunicación",
    "rango": "320 – 385"
  },
  {
    "carrera": "Arquitectura",
    "area": "Artes, Diseño y Comunicación",
    "rango": "320 – 400"
  },
  {
    "carrera": "Diseño Gráfico",
    "area": "Artes, Diseño y Comunicación",
    "rango": "230 – 330"
  },
  {
    "carrera": "Diseño Industrial",
    "area": "Artes, Diseño y Comunicación",
    "rango": "230 – 330"
  },
  {
    "carrera": "Diseño de Modas",
    "area": "Artes, Diseño y Comunicación",
    "rango": ""
  },
  {
    "carrera": "Artes Plásticas",
    "area": "Artes, Diseño y Comunicación",
    "rango": "230 – 330"
  },
  {
    "carrera": "Música",
    "area": "Artes, Diseño y Comunicación",
    "rango": ""
  },
  {
    "carrera": "Cine y Televisión",
    "area": "Artes, Diseño y Comunicación",
    "rango": ""
  },
  {
    "carrera": "Publicidad",
    "area": "Artes, Diseño y Comunicación",
    "rango": ""
  },
  {
    "carrera": "Periodismo",
    "area": "Artes, Diseño y Comunicación",
    "rango": "260 – 350"
  },
  {
    "carrera": "Comunicación Audiovisual",
    "area": "Artes, Diseño y Comunicación",
    "rango": "260 – 350"
  },
  {
    "carrera": "Historia del Arte",
    "area": "Artes, Diseño y Comunicación",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Agronómica",
    "area": "Ciencias Agropecuarias",
    "rango": ""
  },
  {
    "carrera": "Zootecnia",
    "area": "Ciencias Agropecuarias",
    "rango": ""
  },
  {
    "carrera": "Acuicultura",
    "area": "Ciencias Agropecuarias",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Forestal",
    "area": "Ciencias Agropecuarias",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Agropecuaria",
    "area": "Ciencias Agropecuarias",
    "rango": ""
  },
  {
    "carrera": "Biología Marina",
    "area": "Ciencias Agropecuarias",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Pesquera",
    "area": "Ciencias Agropecuarias",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Agrícola",
    "area": "Ciencias Agropecuarias",
    "rango": ""
  },
  {
    "carrera": "Biología",
    "area": "Ciencias Básicas",
    "rango": "311 – 458"
  },
  {
    "carrera": "Matemáticas",
    "area": "Ciencias Básicas",
    "rango": "284 – 415"
  },
  {
    "carrera": "Química",
    "area": "Ciencias Básicas",
    "rango": "274 – 372"
  },
  {
    "carrera": "Física",
    "area": "Ciencias Básicas",
    "rango": "214 – 305"
  },
  {
    "carrera": "Estadística",
    "area": "Ciencias Básicas",
    "rango": ""
  },
  {
    "carrera": "Geología",
    "area": "Ciencias Básicas",
    "rango": ""
  },
  {
    "carrera": "Astronomía",
    "area": "Ciencias Básicas",
    "rango": ""
  },
  {
    "carrera": "Geociencias",
    "area": "Ciencias Básicas",
    "rango": ""
  },
  {
    "carrera": "Turismo",
    "area": "Turismo, Gastronomía y Hotelería",
    "rango": "150 – 295"
  },
  {
    "carrera": "Gastronomía",
    "area": "Turismo, Gastronomía y Hotelería",
    "rango": ""
  },
  {
    "carrera": "Hotelería y Turismo",
    "area": "Turismo, Gastronomía y Hotelería",
    "rango": ""
  },
  {
    "carrera": "Ciencias del Deporte y la Recreación",
    "area": "Deportes",
    "rango": "284 – 297"
  },
  {
    "carrera": "Licenciatura en Tecnología",
    "area": "Educación y Licenciaturas",
    "rango": "166 – 265"
  },
  {
    "carrera": "Administración Ambiental",
    "area": "Ciencias Económicas y Administrativas",
    "rango": "165 – 361"
  },
  {
    "carrera": "Licenciatura en Artes Visuales",
    "area": "Artes, Diseño y Comunicación",
    "rango": "172 – 174"
  },
  {
    "carrera": "Licenciatura en Etnoeducación",
    "area": "Educación y Licenciaturas",
    "rango": "246 – 356"
  },
  {
    "carrera": "Licenciatura en Ciencias Naturales y Educación Ambiental",
    "area": "Educación y Licenciaturas",
    "rango": ""
  },
  {
    "carrera": "Licenciatura en Español e Inglés",
    "area": "Educación y Licenciaturas",
    "rango": ""
  },
  {
    "carrera": "Ingeniería Automática Industrial",
    "area": "Ingenierías",
    "rango": ""
  },
  {
    "carrera": "Historia y Archivística",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Tecnología en Regencia de Farmacia",
    "area": "Salud",
    "rango": ""
  },
  {
    "carrera": "Diseño",
    "area": "Artes, Diseño y Comunicación",
    "rango": "230 – 330"
  },
  {
    "carrera": "Arte",
    "area": "Artes, Diseño y Comunicación",
    "rango": "230 – 330"
  },
  {
    "carrera": "Narrativas Digitales",
    "area": "Artes, Diseño y Comunicación",
    "rango": ""
  },
  {
    "carrera": "Lenguas y Cultura",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Estudios Globales",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Estudios Dirigidos",
    "area": "Ciencias Sociales y Humanas",
    "rango": ""
  },
  {
    "carrera": "Licenciatura en Artes",
    "area": "Educación y Licenciaturas",
    "rango": "277 – 300"
  },
  {
    "carrera": "Licenciatura en Biología",
    "area": "Educación y Licenciaturas",
    "rango": ""
  },
  {
    "carrera": "Licenciatura en Física",
    "area": "Educación y Licenciaturas",
    "rango": ""
  },
  {
    "carrera": "Licenciatura en Historia",
    "area": "Educación y Licenciaturas",
    "rango": ""
  },
  {
    "carrera": "Licenciatura en Química",
    "area": "Educación y Licenciaturas",
    "rango": "246 – 300"
  },
  {
    "carrera": "Procesos Petroquímicos",
    "area": "Ingenierías",
    "rango": "250 – 387"
  }
];
