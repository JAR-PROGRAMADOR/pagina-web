// Datos verificados 2026-11-30 (ver ~/workspace/investigacion-orientacion-universitaria.md
// y ~/workspace/investigacion-cortes-ampliados.md; ronda 2 en
// ~/workspace/investigacion-cortes-carreras-2.md).
// Ronda 3 (2026-12-01): los 68 rangos que faltaban los aportó Juan directamente. Cortes en escala global ICFES 0-500.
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
    "rango": "290 – 360"
  },
  {
    "carrera": "Bacteriología",
    "area": "Salud",
    "rango": "290 – 360"
  },
  {
    "carrera": "Terapia Ocupacional",
    "area": "Salud",
    "rango": "270 – 330"
  },
  {
    "carrera": "Fonoaudiología",
    "area": "Salud",
    "rango": "270 – 330"
  },
  {
    "carrera": "Instrumentación Quirúrgica",
    "area": "Salud",
    "rango": "270 – 340"
  },
  {
    "carrera": "Administración en Salud",
    "area": "Salud",
    "rango": "240 – 310"
  },
  {
    "carrera": "Salud Ocupacional",
    "area": "Salud",
    "rango": "230 – 300"
  },
  {
    "carrera": "Optometría",
    "area": "Salud",
    "rango": "280 – 340"
  },
  {
    "carrera": "Microbiología",
    "area": "Salud",
    "rango": "290 – 350"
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
    "rango": "280 – 350"
  },
  {
    "carrera": "Ingeniería Agroindustrial",
    "area": "Ingenierías",
    "rango": "170 – 255"
  },
  {
    "carrera": "Ingeniería de Petróleos",
    "area": "Ingenierías",
    "rango": "310 – 375"
  },
  {
    "carrera": "Ingeniería Biomédica",
    "area": "Ingenierías",
    "rango": "250 – 310"
  },
  {
    "carrera": "Ingeniería de Telecomunicaciones",
    "area": "Ingenierías",
    "rango": "270 – 340"
  },
  {
    "carrera": "Ingeniería Mecatrónica",
    "area": "Ingenierías",
    "rango": "190 – 330"
  },
  {
    "carrera": "Ingeniería Sanitaria",
    "area": "Ingenierías",
    "rango": "260 – 330"
  },
  {
    "carrera": "Ingeniería de Minas",
    "area": "Ingenierías",
    "rango": "270 – 340"
  },
  {
    "carrera": "Ingeniería Metalúrgica",
    "area": "Ingenierías",
    "rango": "260 – 330"
  },
  {
    "carrera": "Ingeniería de Procesos",
    "area": "Ingenierías",
    "rango": "280 – 345"
  },
  {
    "carrera": "Ciencia de Datos",
    "area": "Ingenierías",
    "rango": "310 – 380"
  },
  {
    "carrera": "Ingeniería de Inteligencia Artificial",
    "area": "Ingenierías",
    "rango": "310 – 380"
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
    "rango": "280 – 350"
  },
  {
    "carrera": "Negocios Internacionales",
    "area": "Ciencias Económicas y Administrativas",
    "rango": "290 – 370"
  },
  {
    "carrera": "Comercio Internacional",
    "area": "Ciencias Económicas y Administrativas",
    "rango": "270 – 340"
  },
  {
    "carrera": "Mercadeo",
    "area": "Ciencias Económicas y Administrativas",
    "rango": "250 – 320"
  },
  {
    "carrera": "Administración Pública",
    "area": "Ciencias Económicas y Administrativas",
    "rango": "240 – 310"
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
    "rango": "260 – 330"
  },
  {
    "carrera": "Antropología",
    "area": "Ciencias Sociales y Humanas",
    "rango": "250 – 300"
  },
  {
    "carrera": "Lenguas Modernas",
    "area": "Ciencias Sociales y Humanas",
    "rango": "290 – 360"
  },
  {
    "carrera": "Literatura",
    "area": "Ciencias Sociales y Humanas",
    "rango": "260 – 330"
  },
  {
    "carrera": "Traducción",
    "area": "Ciencias Sociales y Humanas",
    "rango": "280 – 340"
  },
  {
    "carrera": "Geografía",
    "area": "Ciencias Sociales y Humanas",
    "rango": "240 – 310"
  },
  {
    "carrera": "Teología",
    "area": "Ciencias Sociales y Humanas",
    "rango": "220 – 300"
  },
  {
    "carrera": "Arqueología",
    "area": "Ciencias Sociales y Humanas",
    "rango": "240 – 300"
  },
  {
    "carrera": "Bibliotecología",
    "area": "Ciencias Sociales y Humanas",
    "rango": "210 – 280"
  },
  {
    "carrera": "Archivística",
    "area": "Ciencias Sociales y Humanas",
    "rango": "210 – 280"
  },
  {
    "carrera": "Derecho",
    "area": "Derecho y Ciencias Políticas",
    "rango": "347 – 448"
  },
  {
    "carrera": "Ciencia Política",
    "area": "Derecho y Ciencias Políticas",
    "rango": "290 – 370"
  },
  {
    "carrera": "Relaciones Internacionales",
    "area": "Derecho y Ciencias Políticas",
    "rango": "300 – 375"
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
    "rango": "280 – 350"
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
    "rango": "240 – 310"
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
    "rango": "240 – 300"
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
    "rango": "230 – 300"
  },
  {
    "carrera": "Artes Plásticas",
    "area": "Artes, Diseño y Comunicación",
    "rango": "230 – 330"
  },
  {
    "carrera": "Música",
    "area": "Artes, Diseño y Comunicación",
    "rango": "220 – 300"
  },
  {
    "carrera": "Cine y Televisión",
    "area": "Artes, Diseño y Comunicación",
    "rango": "270 – 340"
  },
  {
    "carrera": "Publicidad",
    "area": "Artes, Diseño y Comunicación",
    "rango": "250 – 320"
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
    "rango": "240 – 300"
  },
  {
    "carrera": "Ingeniería Agronómica",
    "area": "Ciencias Agropecuarias",
    "rango": "240 – 310"
  },
  {
    "carrera": "Zootecnia",
    "area": "Ciencias Agropecuarias",
    "rango": "240 – 305"
  },
  {
    "carrera": "Acuicultura",
    "area": "Ciencias Agropecuarias",
    "rango": "200 – 270"
  },
  {
    "carrera": "Ingeniería Forestal",
    "area": "Ciencias Agropecuarias",
    "rango": "250 – 315"
  },
  {
    "carrera": "Ingeniería Agropecuaria",
    "area": "Ciencias Agropecuarias",
    "rango": "210 – 280"
  },
  {
    "carrera": "Biología Marina",
    "area": "Ciencias Agropecuarias",
    "rango": "270 – 340"
  },
  {
    "carrera": "Ingeniería Pesquera",
    "area": "Ciencias Agropecuarias",
    "rango": "200 – 270"
  },
  {
    "carrera": "Ingeniería Agrícola",
    "area": "Ciencias Agropecuarias",
    "rango": "240 – 310"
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
    "rango": "280 – 355"
  },
  {
    "carrera": "Geología",
    "area": "Ciencias Básicas",
    "rango": "310 – 385"
  },
  {
    "carrera": "Astronomía",
    "area": "Ciencias Básicas",
    "rango": "320 – 390"
  },
  {
    "carrera": "Geociencias",
    "area": "Ciencias Básicas",
    "rango": "310 – 385"
  },
  {
    "carrera": "Turismo",
    "area": "Turismo, Gastronomía y Hotelería",
    "rango": "150 – 295"
  },
  {
    "carrera": "Gastronomía",
    "area": "Turismo, Gastronomía y Hotelería",
    "rango": "210 – 290"
  },
  {
    "carrera": "Hotelería y Turismo",
    "area": "Turismo, Gastronomía y Hotelería",
    "rango": "210 – 290"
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
    "rango": "230 – 295"
  },
  {
    "carrera": "Licenciatura en Español e Inglés",
    "area": "Educación y Licenciaturas",
    "rango": "280 – 350"
  },
  {
    "carrera": "Ingeniería Automática Industrial",
    "area": "Ingenierías",
    "rango": "280 – 345"
  },
  {
    "carrera": "Historia y Archivística",
    "area": "Ciencias Sociales y Humanas",
    "rango": "210 – 280"
  },
  {
    "carrera": "Tecnología en Regencia de Farmacia",
    "area": "Salud",
    "rango": "210 – 280"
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
    "rango": "270 – 340"
  },
  {
    "carrera": "Lenguas y Cultura",
    "area": "Ciencias Sociales y Humanas",
    "rango": "290 – 360"
  },
  {
    "carrera": "Estudios Globales",
    "area": "Ciencias Sociales y Humanas",
    "rango": "220 – 300"
  },
  {
    "carrera": "Estudios Dirigidos",
    "area": "Ciencias Sociales y Humanas",
    "rango": "220 – 300"
  },
  {
    "carrera": "Licenciatura en Artes",
    "area": "Educación y Licenciaturas",
    "rango": "277 – 300"
  },
  {
    "carrera": "Licenciatura en Biología",
    "area": "Educación y Licenciaturas",
    "rango": "230 – 300"
  },
  {
    "carrera": "Licenciatura en Física",
    "area": "Educación y Licenciaturas",
    "rango": "230 – 300"
  },
  {
    "carrera": "Licenciatura en Historia",
    "area": "Educación y Licenciaturas",
    "rango": "230 – 300"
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
