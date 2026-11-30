// Datos verificados 2026-11-30 (ver ~/workspace/investigacion-orientacion-universitaria.md
// y ~/workspace/investigacion-cortes-ampliados.md). Cortes en escala global ICFES 0-500.
// Carreras parecidas a cada carrera, para ofrecer alternativas alcanzables.

export const PARECIDAS = {
  "Medicina": [
    "Enfermería",
    "Psicología"
  ],
  "Ingeniería de Sistemas": [
    "Ingeniería Civil",
    "Administración de Empresas"
  ],
  "Ingeniería Civil": [
    "Ingeniería de Sistemas",
    "Arquitectura"
  ],
  "Derecho": [
    "Comunicación Social",
    "Psicología"
  ],
  "Psicología": [
    "Enfermería",
    "Comunicación Social"
  ],
  "Administración de Empresas": [
    "Contaduría Pública",
    "Ingeniería de Sistemas"
  ],
  "Enfermería": [
    "Medicina",
    "Psicología"
  ],
  "Contaduría Pública": [
    "Administración de Empresas",
    "Derecho"
  ],
  "Arquitectura": [
    "Ingeniería Civil",
    "Ingeniería de Sistemas",
    "Diseño Industrial",
    "Diseño Gráfico",
    "Artes Plásticas"
  ],
  "Comunicación Social": [
    "Derecho",
    "Psicología"
  ],
  "Medicina Veterinaria": [
    "Zootecnia",
    "Biología",
    "Medicina",
    "Ingeniería Agronómica"
  ],
  "Odontología": [
    "Medicina",
    "Enfermería",
    "Fisioterapia",
    "Bacteriología"
  ],
  "Fisioterapia": [
    "Enfermería",
    "Terapia Ocupacional",
    "Medicina",
    "Ciencias del Deporte y la Recreación"
  ],
  "Bacteriología": [
    "Microbiología",
    "Medicina",
    "Enfermería",
    "Química Farmacéutica"
  ],
  "Terapia Ocupacional": [
    "Fisioterapia",
    "Fonoaudiología",
    "Psicología",
    "Licenciatura en Pedagogía Infantil"
  ],
  "Fonoaudiología": [
    "Terapia Ocupacional",
    "Fisioterapia",
    "Psicología",
    "Licenciatura en Educación Infantil"
  ],
  "Instrumentación Quirúrgica": [
    "Enfermería",
    "Medicina",
    "Fisioterapia",
    "Bacteriología"
  ],
  "Administración en Salud": [
    "Administración de Empresas",
    "Enfermería",
    "Salud Ocupacional",
    "Trabajo Social"
  ],
  "Salud Ocupacional": [
    "Administración en Salud",
    "Enfermería",
    "Ingeniería Industrial",
    "Psicología"
  ],
  "Optometría": [
    "Medicina",
    "Enfermería",
    "Física",
    "Biología"
  ],
  "Microbiología": [
    "Biología",
    "Bacteriología",
    "Medicina",
    "Química"
  ],
  "Química Farmacéutica": [
    "Química",
    "Medicina",
    "Bacteriología",
    "Ingeniería Química"
  ],
  "Nutrición y Dietética": [
    "Medicina",
    "Enfermería",
    "Ingeniería de Alimentos",
    "Gastronomía"
  ],
  "Ingeniería Electrónica": [
    "Ingeniería de Sistemas",
    "Ingeniería de Telecomunicaciones",
    "Ingeniería Eléctrica",
    "Ingeniería Mecatrónica"
  ],
  "Ingeniería Eléctrica": [
    "Ingeniería Electrónica",
    "Ingeniería Mecánica",
    "Ingeniería de Sistemas",
    "Física"
  ],
  "Ingeniería Industrial": [
    "Administración de Empresas",
    "Ingeniería de Sistemas",
    "Ingeniería Mecánica",
    "Administración Industrial"
  ],
  "Ingeniería Mecánica": [
    "Ingeniería Industrial",
    "Ingeniería Mecatrónica",
    "Ingeniería Eléctrica",
    "Ingeniería de Sistemas"
  ],
  "Ingeniería Ambiental": [
    "Ingeniería Sanitaria",
    "Biología",
    "Ingeniería Forestal",
    "Ingeniería Agronómica"
  ],
  "Ingeniería Química": [
    "Química",
    "Ingeniería de Alimentos",
    "Ingeniería de Petróleos",
    "Ingeniería Industrial"
  ],
  "Ingeniería de Alimentos": [
    "Ingeniería Agroindustrial",
    "Ingeniería Química",
    "Nutrición y Dietética",
    "Química"
  ],
  "Ingeniería Agroindustrial": [
    "Ingeniería de Alimentos",
    "Ingeniería Agronómica",
    "Administración de Empresas",
    "Zootecnia"
  ],
  "Ingeniería de Petróleos": [
    "Ingeniería Química",
    "Geología",
    "Ingeniería Mecánica",
    "Ingeniería Ambiental"
  ],
  "Ingeniería Biomédica": [
    "Ingeniería Electrónica",
    "Medicina",
    "Ingeniería de Sistemas",
    "Fisioterapia"
  ],
  "Ingeniería de Telecomunicaciones": [
    "Ingeniería Electrónica",
    "Ingeniería de Sistemas",
    "Ingeniería de Software",
    "Ciencia de Datos"
  ],
  "Ingeniería Física": [
    "Física",
    "Matemáticas",
    "Ingeniería Electrónica",
    "Ingeniería Mecánica"
  ],
  "Ingeniería Mecatrónica": [
    "Ingeniería Electrónica",
    "Ingeniería Mecánica",
    "Ingeniería de Sistemas",
    "Ingeniería Industrial"
  ],
  "Ingeniería Sanitaria": [
    "Ingeniería Ambiental",
    "Ingeniería Civil",
    "Biología",
    "Química"
  ],
  "Ingeniería de Minas": [
    "Geología",
    "Ingeniería Civil",
    "Ingeniería de Petróleos",
    "Ingeniería Ambiental"
  ],
  "Ingeniería Metalúrgica": [
    "Ingeniería Mecánica",
    "Química",
    "Ingeniería Industrial",
    "Física"
  ],
  "Ingeniería de Procesos": [
    "Ingeniería Química",
    "Ingeniería Industrial",
    "Ingeniería de Alimentos",
    "Ingeniería de Sistemas"
  ],
  "Ingeniería de Software": [
    "Ingeniería de Sistemas",
    "Ciencia de Datos",
    "Matemáticas",
    "Ingeniería Electrónica"
  ],
  "Ciencia de Datos": [
    "Ingeniería de Sistemas",
    "Estadística",
    "Matemáticas",
    "Ingeniería de Software"
  ],
  "Ingeniería de Inteligencia Artificial": [
    "Ciencia de Datos",
    "Ingeniería de Sistemas",
    "Matemáticas",
    "Ingeniería de Software"
  ],
  "Administración Industrial": [
    "Administración de Empresas",
    "Ingeniería Industrial",
    "Contaduría Pública",
    "Economía"
  ],
  "Administración Financiera": [
    "Finanzas",
    "Contaduría Pública",
    "Economía",
    "Administración de Empresas"
  ],
  "Finanzas": [
    "Contaduría Pública",
    "Economía",
    "Administración Financiera",
    "Negocios Internacionales"
  ],
  "Negocios Internacionales": [
    "Administración de Empresas",
    "Economía",
    "Comercio Internacional",
    "Relaciones Internacionales"
  ],
  "Comercio Internacional": [
    "Negocios Internacionales",
    "Administración de Empresas",
    "Economía",
    "Derecho"
  ],
  "Mercadeo": [
    "Administración de Empresas",
    "Publicidad",
    "Negocios Internacionales",
    "Comunicación Social"
  ],
  "Administración Pública": [
    "Derecho",
    "Ciencia Política",
    "Administración de Empresas",
    "Economía"
  ],
  "Turismo": [
    "Administración de Empresas",
    "Gastronomía",
    "Hotelería y Turismo",
    "Negocios Internacionales"
  ],
  "Gastronomía": [
    "Nutrición y Dietética",
    "Administración de Empresas",
    "Turismo",
    "Ingeniería de Alimentos"
  ],
  "Hotelería y Turismo": [
    "Turismo",
    "Administración de Empresas",
    "Gastronomía",
    "Negocios Internacionales"
  ],
  "Trabajo Social": [
    "Psicología",
    "Sociología",
    "Antropología",
    "Derecho"
  ],
  "Sociología": [
    "Antropología",
    "Trabajo Social",
    "Ciencia Política",
    "Psicología"
  ],
  "Antropología": [
    "Sociología",
    "Historia",
    "Arqueología",
    "Trabajo Social"
  ],
  "Historia": [
    "Filosofía",
    "Antropología",
    "Derecho",
    "Archivística"
  ],
  "Filosofía": [
    "Historia",
    "Literatura",
    "Teología",
    "Ciencia Política"
  ],
  "Lingüística": [
    "Lenguas Extranjeras",
    "Literatura",
    "Comunicación Social",
    "Licenciatura en Literatura y Lengua Castellana"
  ],
  "Lenguas Extranjeras": [
    "Lenguas Modernas",
    "Traducción",
    "Literatura",
    "Licenciatura en Bilingüismo"
  ],
  "Lenguas Modernas": [
    "Licenciatura en Lenguas Modernas",
    "Traducción",
    "Literatura",
    "Comunicación Social"
  ],
  "Literatura": [
    "Filosofía",
    "Lingüística",
    "Comunicación Social",
    "Historia"
  ],
  "Traducción": [
    "Lenguas Modernas",
    "Literatura",
    "Licenciatura en Lenguas Modernas",
    "Comunicación Social"
  ],
  "Geografía": [
    "Historia",
    "Ingeniería Ambiental",
    "Geología",
    "Antropología"
  ],
  "Teología": [
    "Filosofía",
    "Historia",
    "Licenciatura en Educación",
    "Derecho"
  ],
  "Arqueología": [
    "Antropología",
    "Historia",
    "Geología",
    "Arquitectura"
  ],
  "Bibliotecología": [
    "Archivística",
    "Historia",
    "Comunicación Social",
    "Lingüística"
  ],
  "Archivística": [
    "Bibliotecología",
    "Historia",
    "Administración de Empresas",
    "Derecho"
  ],
  "Ciencia Política": [
    "Derecho",
    "Relaciones Internacionales",
    "Historia",
    "Economía"
  ],
  "Relaciones Internacionales": [
    "Ciencia Política",
    "Derecho",
    "Negocios Internacionales",
    "Economía"
  ],
  "Licenciatura en Educación": [
    "Licenciatura en Educación Infantil",
    "Psicología",
    "Trabajo Social",
    "Licenciatura en Lenguas Modernas"
  ],
  "Licenciatura en Educación Infantil": [
    "Licenciatura en Educación",
    "Psicología",
    "Licenciatura en Pedagogía Infantil",
    "Fonoaudiología"
  ],
  "Licenciatura en Bilingüismo": [
    "Lenguas Extranjeras",
    "Licenciatura en Lenguas Modernas",
    "Licenciatura en Literatura y Lengua Castellana",
    "Traducción"
  ],
  "Licenciatura en Lenguas Modernas": [
    "Lenguas Modernas",
    "Licenciatura en Bilingüismo",
    "Traducción",
    "Literatura"
  ],
  "Licenciatura en Matemáticas": [
    "Matemáticas",
    "Estadística",
    "Física",
    "Licenciatura en Educación"
  ],
  "Licenciatura en Ciencias Sociales": [
    "Historia",
    "Geografía",
    "Sociología",
    "Licenciatura en Educación"
  ],
  "Licenciatura en Educación Física, Recreación y Deportes": [
    "Ciencias del Deporte y la Recreación",
    "Fisioterapia",
    "Licenciatura en Educación",
    "Nutrición y Dietética"
  ],
  "Licenciatura en Filosofía": [
    "Filosofía",
    "Historia",
    "Teología",
    "Licenciatura en Educación"
  ],
  "Licenciatura en Literatura y Lengua Castellana": [
    "Literatura",
    "Lingüística",
    "Licenciatura en Bilingüismo",
    "Comunicación Social"
  ],
  "Licenciatura en Pedagogía Infantil": [
    "Licenciatura en Educación Infantil",
    "Psicología",
    "Fonoaudiología",
    "Terapia Ocupacional"
  ],
  "Licenciatura en Música": [
    "Música",
    "Artes Plásticas",
    "Licenciatura en Educación",
    "Diseño Gráfico"
  ],
  "Diseño Gráfico": [
    "Diseño Industrial",
    "Publicidad",
    "Artes Plásticas",
    "Comunicación Social"
  ],
  "Diseño Industrial": [
    "Diseño Gráfico",
    "Arquitectura",
    "Ingeniería Mecánica",
    "Artes Plásticas"
  ],
  "Diseño de Modas": [
    "Diseño Gráfico",
    "Diseño Industrial",
    "Artes Plásticas",
    "Mercadeo"
  ],
  "Artes Plásticas": [
    "Diseño Gráfico",
    "Arquitectura",
    "Música",
    "Historia del Arte"
  ],
  "Música": [
    "Licenciatura en Música",
    "Artes Plásticas",
    "Cine y Televisión",
    "Diseño Gráfico"
  ],
  "Cine y Televisión": [
    "Comunicación Social",
    "Diseño Gráfico",
    "Publicidad",
    "Periodismo"
  ],
  "Publicidad": [
    "Mercadeo",
    "Diseño Gráfico",
    "Comunicación Social",
    "Comunicación Audiovisual"
  ],
  "Periodismo": [
    "Comunicación Social",
    "Literatura",
    "Cine y Televisión",
    "Ciencia Política"
  ],
  "Comunicación Audiovisual": [
    "Cine y Televisión",
    "Comunicación Social",
    "Diseño Gráfico",
    "Publicidad"
  ],
  "Historia del Arte": [
    "Artes Plásticas",
    "Historia",
    "Arquitectura",
    "Diseño Gráfico"
  ],
  "Ingeniería Agronómica": [
    "Ingeniería Agroindustrial",
    "Zootecnia",
    "Biología",
    "Ingeniería Ambiental"
  ],
  "Zootecnia": [
    "Medicina Veterinaria",
    "Ingeniería Agronómica",
    "Biología",
    "Ingeniería Agroindustrial"
  ],
  "Acuicultura": [
    "Biología",
    "Ingeniería Pesquera",
    "Medicina Veterinaria",
    "Biología Marina"
  ],
  "Ingeniería Forestal": [
    "Ingeniería Ambiental",
    "Biología",
    "Ingeniería Agronómica",
    "Geografía"
  ],
  "Ingeniería Agropecuaria": [
    "Ingeniería Agronómica",
    "Zootecnia",
    "Ingeniería Agroindustrial",
    "Medicina Veterinaria"
  ],
  "Biología Marina": [
    "Biología",
    "Acuicultura",
    "Ingeniería Pesquera",
    "Microbiología"
  ],
  "Ingeniería Pesquera": [
    "Acuicultura",
    "Biología Marina",
    "Biología",
    "Ingeniería de Alimentos"
  ],
  "Ingeniería Agrícola": [
    "Ingeniería Agronómica",
    "Ingeniería Civil",
    "Ingeniería Agroindustrial",
    "Ingeniería Ambiental"
  ],
  "Biología": [
    "Microbiología",
    "Medicina Veterinaria",
    "Química",
    "Ingeniería Ambiental"
  ],
  "Química": [
    "Química Farmacéutica",
    "Ingeniería Química",
    "Biología",
    "Bacteriología"
  ],
  "Física": [
    "Matemáticas",
    "Ingeniería Física",
    "Ingeniería Electrónica",
    "Astronomía"
  ],
  "Matemáticas": [
    "Física",
    "Estadística",
    "Ingeniería de Sistemas",
    "Economía"
  ],
  "Estadística": [
    "Matemáticas",
    "Economía",
    "Ciencia de Datos",
    "Ingeniería de Sistemas"
  ],
  "Geología": [
    "Ingeniería de Minas",
    "Ingeniería Ambiental",
    "Biología",
    "Ingeniería Civil"
  ],
  "Astronomía": [
    "Física",
    "Matemáticas",
    "Geología",
    "Ingeniería Física"
  ],
  "Ciencias del Deporte y la Recreación": [
    "Licenciatura en Educación Física, Recreación y Deportes",
    "Fisioterapia",
    "Nutrición y Dietética",
    "Medicina"
  ],
  "Economía": [
    "Administración de Empresas",
    "Contaduría Pública",
    "Finanzas",
    "Negocios Internacionales"
  ],
  "Geociencias": [
    "Geología",
    "Ingeniería Ambiental",
    "Física",
    "Biología"
  ],
  "Narrativas Digitales": [
    "Comunicación Social",
    "Diseño Gráfico",
    "Literatura",
    "Cine y Televisión"
  ],
  "Estudios Globales": [
    "Relaciones Internacionales",
    "Ciencia Política",
    "Historia",
    "Economía"
  ],
  "Lenguas y Cultura": [
    "Lenguas Modernas",
    "Literatura",
    "Traducción",
    "Antropología"
  ]
};
