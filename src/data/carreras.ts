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
  area_en?: string;
  area_fr?: string;
  rango: string;
}

export const CARRERAS_CATALOGO = [
  {
    "carrera": "Medicina",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "420 – 469"
  },
  {
    "carrera": "Odontología",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "360 – 437"
  },
  {
    "carrera": "Enfermería",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "331 – 425"
  },
  {
    "carrera": "Nutrición y Dietética",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "320 – 360"
  },
  {
    "carrera": "Química Farmacéutica",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "328 – 410"
  },
  {
    "carrera": "Medicina Veterinaria",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "323 – 332"
  },
  {
    "carrera": "Fisioterapia",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "290 – 360"
  },
  {
    "carrera": "Bacteriología",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "290 – 360"
  },
  {
    "carrera": "Terapia Ocupacional",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "270 – 330"
  },
  {
    "carrera": "Fonoaudiología",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "270 – 330"
  },
  {
    "carrera": "Instrumentación Quirúrgica",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "270 – 340"
  },
  {
    "carrera": "Administración en Salud",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "240 – 310"
  },
  {
    "carrera": "Salud Ocupacional",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "230 – 300"
  },
  {
    "carrera": "Optometría",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "280 – 340"
  },
  {
    "carrera": "Microbiología",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "290 – 350"
  },
  {
    "carrera": "Ingeniería Civil",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "370 – 455"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "371 – 422"
  },
  {
    "carrera": "Ingeniería de Software",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "316 – 397"
  },
  {
    "carrera": "Ingeniería Química",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "358 – 428"
  },
  {
    "carrera": "Ingeniería de Alimentos",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "282 – 410"
  },
  {
    "carrera": "Ingeniería Industrial",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "280 – 350"
  },
  {
    "carrera": "Ingeniería Electrónica",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "280 – 350"
  },
  {
    "carrera": "Ingeniería Eléctrica",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "280 – 350"
  },
  {
    "carrera": "Ingeniería Mecánica",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "307 – 353"
  },
  {
    "carrera": "Ingeniería Física",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "248 – 323"
  },
  {
    "carrera": "Ingeniería Ambiental",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "280 – 350"
  },
  {
    "carrera": "Ingeniería Agroindustrial",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "170 – 255"
  },
  {
    "carrera": "Ingeniería de Petróleos",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "310 – 375"
  },
  {
    "carrera": "Ingeniería Biomédica",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "250 – 310"
  },
  {
    "carrera": "Ingeniería de Telecomunicaciones",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "270 – 340"
  },
  {
    "carrera": "Ingeniería Mecatrónica",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "190 – 330"
  },
  {
    "carrera": "Ingeniería Sanitaria",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "260 – 330"
  },
  {
    "carrera": "Ingeniería de Minas",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "270 – 340"
  },
  {
    "carrera": "Ingeniería Metalúrgica",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "260 – 330"
  },
  {
    "carrera": "Ingeniería de Procesos",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "280 – 345"
  },
  {
    "carrera": "Ciencia de Datos",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "310 – 380"
  },
  {
    "carrera": "Ingeniería de Inteligencia Artificial",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "310 – 380"
  },
  {
    "carrera": "Administración de Empresas",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "331 – 420"
  },
  {
    "carrera": "Administración Industrial",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "338 – 393"
  },
  {
    "carrera": "Administración Financiera",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "258 – 347"
  },
  {
    "carrera": "Economía",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "317 – 394"
  },
  {
    "carrera": "Contaduría Pública",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "302 – 378"
  },
  {
    "carrera": "Finanzas",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "280 – 350"
  },
  {
    "carrera": "Negocios Internacionales",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "290 – 370"
  },
  {
    "carrera": "Comercio Internacional",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "270 – 340"
  },
  {
    "carrera": "Mercadeo",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "250 – 320"
  },
  {
    "carrera": "Administración Pública",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "240 – 310"
  },
  {
    "carrera": "Psicología",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "320 – 380"
  },
  {
    "carrera": "Trabajo Social",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "301 – 382"
  },
  {
    "carrera": "Lenguas Extranjeras",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "347 – 398"
  },
  {
    "carrera": "Lingüística",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "292 – 383"
  },
  {
    "carrera": "Filosofía",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "220 – 373"
  },
  {
    "carrera": "Historia",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "230 – 330"
  },
  {
    "carrera": "Sociología",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "260 – 330"
  },
  {
    "carrera": "Antropología",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "250 – 300"
  },
  {
    "carrera": "Lenguas Modernas",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "290 – 360"
  },
  {
    "carrera": "Literatura",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "260 – 330"
  },
  {
    "carrera": "Traducción",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "280 – 340"
  },
  {
    "carrera": "Geografía",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "240 – 310"
  },
  {
    "carrera": "Teología",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "220 – 300"
  },
  {
    "carrera": "Arqueología",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "240 – 300"
  },
  {
    "carrera": "Bibliotecología",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "210 – 280"
  },
  {
    "carrera": "Archivística",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "210 – 280"
  },
  {
    "carrera": "Derecho",
    "area": "Derecho y Ciencias Políticas",
    "area_en": "Law and Political Science",
    "area_fr": "Droit et sciences politiques",
    "rango": "347 – 448"
  },
  {
    "carrera": "Ciencia Política",
    "area": "Derecho y Ciencias Políticas",
    "area_en": "Law and Political Science",
    "area_fr": "Droit et sciences politiques",
    "rango": "290 – 370"
  },
  {
    "carrera": "Relaciones Internacionales",
    "area": "Derecho y Ciencias Políticas",
    "area_en": "Law and Political Science",
    "area_fr": "Droit et sciences politiques",
    "rango": "300 – 375"
  },
  {
    "carrera": "Licenciatura en Educación",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "297 – 399"
  },
  {
    "carrera": "Licenciatura en Educación Infantil",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "280 – 337"
  },
  {
    "carrera": "Licenciatura en Bilingüismo",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "313 – 322"
  },
  {
    "carrera": "Licenciatura en Lenguas Modernas",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "280 – 350"
  },
  {
    "carrera": "Licenciatura en Matemáticas",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "275 – 300"
  },
  {
    "carrera": "Licenciatura en Ciencias Sociales",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "173 – 208"
  },
  {
    "carrera": "Licenciatura en Educación Física, Recreación y Deportes",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "240 – 310"
  },
  {
    "carrera": "Licenciatura en Filosofía",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "230 – 300"
  },
  {
    "carrera": "Licenciatura en Literatura y Lengua Castellana",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "198 – 297"
  },
  {
    "carrera": "Licenciatura en Pedagogía Infantil",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "240 – 300"
  },
  {
    "carrera": "Licenciatura en Música",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "150 – 159"
  },
  {
    "carrera": "Comunicación Social",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "320 – 385"
  },
  {
    "carrera": "Arquitectura",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "320 – 400"
  },
  {
    "carrera": "Diseño Gráfico",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "230 – 330"
  },
  {
    "carrera": "Diseño Industrial",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "230 – 330"
  },
  {
    "carrera": "Diseño de Modas",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "230 – 300"
  },
  {
    "carrera": "Artes Plásticas",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "230 – 330"
  },
  {
    "carrera": "Música",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "220 – 300"
  },
  {
    "carrera": "Cine y Televisión",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "270 – 340"
  },
  {
    "carrera": "Publicidad",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "250 – 320"
  },
  {
    "carrera": "Periodismo",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "260 – 350"
  },
  {
    "carrera": "Comunicación Audiovisual",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "260 – 350"
  },
  {
    "carrera": "Historia del Arte",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "240 – 300"
  },
  {
    "carrera": "Ingeniería Agronómica",
    "area": "Ciencias Agropecuarias",
    "area_en": "Agricultural Sciences",
    "area_fr": "Sciences agricoles",
    "rango": "240 – 310"
  },
  {
    "carrera": "Zootecnia",
    "area": "Ciencias Agropecuarias",
    "area_en": "Agricultural Sciences",
    "area_fr": "Sciences agricoles",
    "rango": "240 – 305"
  },
  {
    "carrera": "Acuicultura",
    "area": "Ciencias Agropecuarias",
    "area_en": "Agricultural Sciences",
    "area_fr": "Sciences agricoles",
    "rango": "200 – 270"
  },
  {
    "carrera": "Ingeniería Forestal",
    "area": "Ciencias Agropecuarias",
    "area_en": "Agricultural Sciences",
    "area_fr": "Sciences agricoles",
    "rango": "250 – 315"
  },
  {
    "carrera": "Ingeniería Agropecuaria",
    "area": "Ciencias Agropecuarias",
    "area_en": "Agricultural Sciences",
    "area_fr": "Sciences agricoles",
    "rango": "210 – 280"
  },
  {
    "carrera": "Biología Marina",
    "area": "Ciencias Agropecuarias",
    "area_en": "Agricultural Sciences",
    "area_fr": "Sciences agricoles",
    "rango": "270 – 340"
  },
  {
    "carrera": "Ingeniería Pesquera",
    "area": "Ciencias Agropecuarias",
    "area_en": "Agricultural Sciences",
    "area_fr": "Sciences agricoles",
    "rango": "200 – 270"
  },
  {
    "carrera": "Ingeniería Agrícola",
    "area": "Ciencias Agropecuarias",
    "area_en": "Agricultural Sciences",
    "area_fr": "Sciences agricoles",
    "rango": "240 – 310"
  },
  {
    "carrera": "Biología",
    "area": "Ciencias Básicas",
    "area_en": "Basic Sciences",
    "area_fr": "Sciences fondamentales",
    "rango": "311 – 458"
  },
  {
    "carrera": "Matemáticas",
    "area": "Ciencias Básicas",
    "area_en": "Basic Sciences",
    "area_fr": "Sciences fondamentales",
    "rango": "284 – 415"
  },
  {
    "carrera": "Química",
    "area": "Ciencias Básicas",
    "area_en": "Basic Sciences",
    "area_fr": "Sciences fondamentales",
    "rango": "274 – 372"
  },
  {
    "carrera": "Física",
    "area": "Ciencias Básicas",
    "area_en": "Basic Sciences",
    "area_fr": "Sciences fondamentales",
    "rango": "214 – 305"
  },
  {
    "carrera": "Estadística",
    "area": "Ciencias Básicas",
    "area_en": "Basic Sciences",
    "area_fr": "Sciences fondamentales",
    "rango": "280 – 355"
  },
  {
    "carrera": "Geología",
    "area": "Ciencias Básicas",
    "area_en": "Basic Sciences",
    "area_fr": "Sciences fondamentales",
    "rango": "310 – 385"
  },
  {
    "carrera": "Astronomía",
    "area": "Ciencias Básicas",
    "area_en": "Basic Sciences",
    "area_fr": "Sciences fondamentales",
    "rango": "320 – 390"
  },
  {
    "carrera": "Geociencias",
    "area": "Ciencias Básicas",
    "area_en": "Basic Sciences",
    "area_fr": "Sciences fondamentales",
    "rango": "310 – 385"
  },
  {
    "carrera": "Turismo",
    "area": "Turismo, Gastronomía y Hotelería",
    "area_en": "Tourism, Gastronomy and Hospitality",
    "area_fr": "Tourisme, gastronomie et hôtellerie",
    "rango": "150 – 295"
  },
  {
    "carrera": "Gastronomía",
    "area": "Turismo, Gastronomía y Hotelería",
    "area_en": "Tourism, Gastronomy and Hospitality",
    "area_fr": "Tourisme, gastronomie et hôtellerie",
    "rango": "210 – 290"
  },
  {
    "carrera": "Hotelería y Turismo",
    "area": "Turismo, Gastronomía y Hotelería",
    "area_en": "Tourism, Gastronomy and Hospitality",
    "area_fr": "Tourisme, gastronomie et hôtellerie",
    "rango": "210 – 290"
  },
  {
    "carrera": "Ciencias del Deporte y la Recreación",
    "area": "Deportes",
    "area_en": "Sports",
    "area_fr": "Sports",
    "rango": "284 – 297"
  },
  {
    "carrera": "Licenciatura en Tecnología",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "166 – 265"
  },
  {
    "carrera": "Administración Ambiental",
    "area": "Ciencias Económicas y Administrativas",
    "area_en": "Economics and Business Sciences",
    "area_fr": "Sciences économiques et administratives",
    "rango": "165 – 361"
  },
  {
    "carrera": "Licenciatura en Artes Visuales",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "172 – 174"
  },
  {
    "carrera": "Licenciatura en Etnoeducación",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "246 – 356"
  },
  {
    "carrera": "Licenciatura en Ciencias Naturales y Educación Ambiental",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "230 – 295"
  },
  {
    "carrera": "Licenciatura en Español e Inglés",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "280 – 350"
  },
  {
    "carrera": "Ingeniería Automática Industrial",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "280 – 345"
  },
  {
    "carrera": "Historia y Archivística",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "210 – 280"
  },
  {
    "carrera": "Tecnología en Regencia de Farmacia",
    "area": "Salud",
    "area_en": "Health",
    "area_fr": "Santé",
    "rango": "210 – 280"
  },
  {
    "carrera": "Diseño",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "230 – 330"
  },
  {
    "carrera": "Arte",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "230 – 330"
  },
  {
    "carrera": "Narrativas Digitales",
    "area": "Artes, Diseño y Comunicación",
    "area_en": "Arts, Design and Communication",
    "area_fr": "Arts, design et communication",
    "rango": "270 – 340"
  },
  {
    "carrera": "Lenguas y Cultura",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "290 – 360"
  },
  {
    "carrera": "Estudios Globales",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "220 – 300"
  },
  {
    "carrera": "Estudios Dirigidos",
    "area": "Ciencias Sociales y Humanas",
    "area_en": "Social and Human Sciences",
    "area_fr": "Sciences sociales et humaines",
    "rango": "220 – 300"
  },
  {
    "carrera": "Licenciatura en Artes",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "277 – 300"
  },
  {
    "carrera": "Licenciatura en Biología",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "230 – 300"
  },
  {
    "carrera": "Licenciatura en Física",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "230 – 300"
  },
  {
    "carrera": "Licenciatura en Historia",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "230 – 300"
  },
  {
    "carrera": "Licenciatura en Química",
    "area": "Educación y Licenciaturas",
    "area_en": "Education and Teaching Degrees",
    "area_fr": "Éducation et licences d'enseignement",
    "rango": "246 – 300"
  },
  {
    "carrera": "Procesos Petroquímicos",
    "area": "Ingenierías",
    "area_en": "Engineering",
    "area_fr": "Ingénierie",
    "rango": "250 – 387"
  }
];
