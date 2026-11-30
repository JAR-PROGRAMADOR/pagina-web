// Datos verificados 2026-11-30 (ver ~/workspace/investigacion-orientacion-universitaria.md
// y ~/workspace/investigacion-cortes-ampliados.md). Cortes en escala global ICFES 0-500.
export interface Corte {
  carrera: string;
  universidad: string;
  ciudad: string;
  tipo: "Pública" | "Privada";
  corte: number;
  periodo: string;
  nota: string;
  fuente: string;
}

export const CORTES = [
  {
    "carrera": "Medicina",
    "universidad": "Universidad Tecnológica de Pereira (UTP)",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 399,
    "periodo": "2026-2",
    "nota": "Para colegios de Risaralda. Si tu colegio es de otro departamento, el corte fue 472.",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad Tecnológica de Pereira (UTP)",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 472,
    "periodo": "2026-2",
    "nota": "Para colegios fuera de Risaralda.",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad del Magdalena",
    "ciudad": "Santa Marta",
    "tipo": "Pública",
    "corte": 403,
    "periodo": "2026-I",
    "nota": "",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad del Norte",
    "ciudad": "Barranquilla",
    "tipo": "Privada",
    "corte": 370,
    "periodo": "2025–2026",
    "nota": "Rango publicado 370–400 según programa y semestre.",
    "fuente": "sabero.co"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad del Atlántico",
    "ciudad": "Barranquilla",
    "tipo": "Pública",
    "corte": 365,
    "periodo": "2025-1",
    "nota": "Aproximado: último admitido por mérito en el listado oficial. La universidad separa cupos por grupo poblacional.",
    "fuente": "uniatlantico.edu.co"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad Tecnológica de Pereira (UTP)",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 318,
    "periodo": "2026-2",
    "nota": "Para colegios de Risaralda. Fuera de Risaralda el corte fue 354.",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad Tecnológica de Pereira (UTP)",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 354,
    "periodo": "2026-2",
    "nota": "Para colegios fuera de Risaralda.",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad del Magdalena",
    "ciudad": "Santa Marta",
    "tipo": "Pública",
    "corte": 355,
    "periodo": "2026-I",
    "nota": "",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad Distrital",
    "ciudad": "Bogotá",
    "tipo": "Pública",
    "corte": 280,
    "periodo": "2024–2026",
    "nota": "Rango publicado 280–350.",
    "fuente": "sabero.co"
  },
  {
    "carrera": "Derecho",
    "universidad": "Universidad del Magdalena",
    "ciudad": "Santa Marta",
    "tipo": "Pública",
    "corte": 330,
    "periodo": "2026-I",
    "nota": "",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Psicología",
    "universidad": "Universidad del Magdalena",
    "ciudad": "Santa Marta",
    "tipo": "Pública",
    "corte": 330,
    "periodo": "2026-I",
    "nota": "",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Administración de Empresas",
    "universidad": "Universidad Tecnológica de Pereira (UTP)",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 262,
    "periodo": "2026-2",
    "nota": "Jornada nocturna, colegios de Risaralda.",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Administración de Empresas",
    "universidad": "Universidad del Norte",
    "ciudad": "Barranquilla",
    "tipo": "Privada",
    "corte": 320,
    "periodo": "2025–2026",
    "nota": "Rango publicado 320–350.",
    "fuente": "sabero.co"
  },
  {
    "carrera": "Enfermería",
    "universidad": "Universidad del Magdalena",
    "ciudad": "Santa Marta",
    "tipo": "Pública",
    "corte": 325,
    "periodo": "2026-I",
    "nota": "",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Enfermería",
    "universidad": "Universidad Distrital",
    "ciudad": "Bogotá",
    "tipo": "Pública",
    "corte": 300,
    "periodo": "2024–2026",
    "nota": "Rango publicado 300–350.",
    "fuente": "sabero.co"
  },
  {
    "carrera": "Ingeniería Civil",
    "universidad": "Universidad del Magdalena",
    "ciudad": "Santa Marta",
    "tipo": "Pública",
    "corte": 335,
    "periodo": "2026-I",
    "nota": "",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Ingeniería Civil",
    "universidad": "Universidad Tecnológica de Pereira (UTP)",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 287,
    "periodo": "2026-2",
    "nota": "Para colegios de Risaralda.",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Contaduría Pública",
    "universidad": "Universidad del Magdalena",
    "ciudad": "Santa Marta",
    "tipo": "Pública",
    "corte": 301,
    "periodo": "2026-I",
    "nota": "",
    "fuente": "iasimulacros.com"
  },
  {
    "carrera": "Ingeniería Industrial",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 331,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda); en Risaralda el corte es menor",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Ingeniería Mecánica",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 336,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Ingeniería Eléctrica",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 318,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Ingeniería Electrónica",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 225,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda); valor bajo por llamados especiales, por debajo del rango típico 280–350",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Medicina Veterinaria",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 332,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda) Programa oficial: Medicina Veterinaria y Zootecnia.",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Licenciatura en Bilingüismo",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 322,
    "periodo": "2025-1",
    "nota": "Licenciatura en Bilingüismo con Énfasis en Inglés; menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Ciencias del Deporte y la Recreación",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 297,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Ingeniería Física",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 323,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Ingeniería Mecatrónica",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 328,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Administración Industrial",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 259,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Licenciatura en Educación",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 224,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda) Programa oficial: Licenciatura en Educación Básica Primaria.",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Licenciatura en Filosofía",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 230,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Física",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 214,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Matemáticas",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 221,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Licenciatura en Tecnología",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 202,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Licenciatura en Literatura y Lengua Castellana",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 200,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Ingeniería Agroindustrial",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 189,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Licenciatura en Ciencias Sociales",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 180,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Administración Ambiental",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 177,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Licenciatura en Artes Visuales",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 172,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Licenciatura en Música",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 159,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Licenciatura en Educación Infantil",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 157,
    "periodo": "2025-1",
    "nota": "Menor puntaje admitido (fuera de Risaralda)",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Licenciatura en Etnoeducación",
    "universidad": "Universidad Tecnológica de Pereira",
    "ciudad": "Pereira",
    "tipo": "Pública",
    "corte": 356,
    "periodo": "2024-2",
    "nota": "Menor puntaje admitido (fuera de Risaralda); en 2025-1 no se publicó valor",
    "fuente": "UTP — Rango ICFES Admitidos 2026-2 (documento oficial)"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 355,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2; una nota de Caracol (oct-2025) citaba 350 para 2026. Cupos limitados, la admisión puede cerrar antes",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Administración de Empresas",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 320,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Biología",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Física",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Geociencias",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Matemáticas",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Microbiología",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Química",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Economía",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ciencia de Datos",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ingeniería Ambiental",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ingeniería Biomédica",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ingeniería Civil",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Ingeniería de Sistemas y Computación; corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ingeniería Eléctrica",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ingeniería Electrónica",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ingeniería Industrial",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ingeniería Mecánica",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ingeniería Química",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 310,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Arquitectura",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Diseño",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Diseño (pregrado); corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Arte",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Historia del Arte",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Literatura",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Narrativas Digitales",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Derecho",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Psicología",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2; cupos limitados",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Antropología",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ciencia Política",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Filosofía",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Historia",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Lenguas y Cultura",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Estudios Globales",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Estudios Dirigidos",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Licenciatura en Artes",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Licenciatura en Biología",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Licenciatura en Educación Infantil",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Licenciatura en Filosofía",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Licenciatura en Física",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Licenciatura en Historia",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Licenciatura en Matemáticas",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Licenciatura en Química",
    "universidad": "Universidad de los Andes",
    "ciudad": "Bogotá",
    "tipo": "Privada",
    "corte": 300,
    "periodo": "2026-2",
    "nota": "Corte oficial 2026-2",
    "fuente": "Universidad de los Andes — Puntajes de corte 2026-2 (tabla oficial)"
  },
  {
    "carrera": "Ingeniería Eléctrica",
    "universidad": "Universidad Distrital Francisco José de Caldas",
    "ciudad": "Bogotá",
    "tipo": "Pública",
    "corte": 280,
    "periodo": "2024–2026",
    "nota": "Rango publicado 280–350; se toma el mínimo como referencia",
    "fuente": "sabero.co — Puntaje de corte U. Distrital"
  },
  {
    "carrera": "Ingeniería Industrial",
    "universidad": "Universidad Distrital Francisco José de Caldas",
    "ciudad": "Bogotá",
    "tipo": "Pública",
    "corte": 280,
    "periodo": "2024–2026",
    "nota": "Rango publicado 280–350; se toma el mínimo como referencia",
    "fuente": "sabero.co — Puntaje de corte U. Distrital"
  },
  {
    "carrera": "Matemáticas",
    "universidad": "Universidad Distrital Francisco José de Caldas",
    "ciudad": "Bogotá",
    "tipo": "Pública",
    "corte": 260,
    "periodo": "2024–2026",
    "nota": "Puntaje de referencia publicado por sabero.co",
    "fuente": "sabero.co — Puntaje de corte U. Distrital"
  },
  {
    "carrera": "Biología",
    "universidad": "Universidad Distrital Francisco José de Caldas",
    "ciudad": "Bogotá",
    "tipo": "Pública",
    "corte": 260,
    "periodo": "2024–2026",
    "nota": "Puntaje de referencia publicado por sabero.co",
    "fuente": "sabero.co — Puntaje de corte U. Distrital"
  }
];

// Carreras con al menos un corte global publicado.
export const CARRERAS: string[] = [
  "Administración Ambiental",
  "Administración Industrial",
  "Administración de Empresas",
  "Antropología",
  "Arquitectura",
  "Arte",
  "Biología",
  "Ciencia Política",
  "Ciencia de Datos",
  "Ciencias del Deporte y la Recreación",
  "Contaduría Pública",
  "Derecho",
  "Diseño",
  "Economía",
  "Enfermería",
  "Estudios Dirigidos",
  "Estudios Globales",
  "Filosofía",
  "Física",
  "Geociencias",
  "Historia",
  "Historia del Arte",
  "Ingeniería Agroindustrial",
  "Ingeniería Ambiental",
  "Ingeniería Biomédica",
  "Ingeniería Civil",
  "Ingeniería Electrónica",
  "Ingeniería Eléctrica",
  "Ingeniería Física",
  "Ingeniería Industrial",
  "Ingeniería Mecatrónica",
  "Ingeniería Mecánica",
  "Ingeniería Química",
  "Ingeniería de Sistemas",
  "Lenguas y Cultura",
  "Licenciatura en Artes",
  "Licenciatura en Artes Visuales",
  "Licenciatura en Bilingüismo",
  "Licenciatura en Biología",
  "Licenciatura en Ciencias Sociales",
  "Licenciatura en Educación",
  "Licenciatura en Educación Infantil",
  "Licenciatura en Etnoeducación",
  "Licenciatura en Filosofía",
  "Licenciatura en Física",
  "Licenciatura en Historia",
  "Licenciatura en Literatura y Lengua Castellana",
  "Licenciatura en Matemáticas",
  "Licenciatura en Música",
  "Licenciatura en Química",
  "Licenciatura en Tecnología",
  "Literatura",
  "Matemáticas",
  "Medicina",
  "Medicina Veterinaria",
  "Microbiología",
  "Narrativas Digitales",
  "Psicología",
  "Química"
];
