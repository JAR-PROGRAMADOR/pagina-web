// Puntajes de corte en escala GLOBAL ICFES 0-500.
// Solo se incluyen los que las fuentes publican en esta escala.
// Cada corte es el puntaje del último admitido de la convocatoria indicada:
// cambia cada semestre según cupos y aspirantes, no es un mínimo garantizado.
import type { Corte } from "./tipos";

export const CORTES: Corte[] = [
  { carrera: "Medicina", universidad: "Universidad Tecnológica de Pereira (UTP)", ciudad: "Pereira", tipo: "Pública", corte: 399, periodo: "2026-2", nota: "Para colegios de Risaralda. Si tu colegio es de otro departamento, el corte fue 472.", fuente: "iasimulacros.com" },
  { carrera: "Medicina", universidad: "Universidad Tecnológica de Pereira (UTP)", ciudad: "Pereira", tipo: "Pública", corte: 472, periodo: "2026-2", nota: "Para colegios fuera de Risaralda.", fuente: "iasimulacros.com" },
  { carrera: "Medicina", universidad: "Universidad del Magdalena", ciudad: "Santa Marta", tipo: "Pública", corte: 403, periodo: "2026-I", nota: "", fuente: "iasimulacros.com" },
  { carrera: "Medicina", universidad: "Universidad del Norte", ciudad: "Barranquilla", tipo: "Privada", corte: 370, periodo: "2025–2026", nota: "Rango publicado 370–400 según programa y semestre.", fuente: "sabero.co" },
  { carrera: "Medicina", universidad: "Universidad del Atlántico", ciudad: "Barranquilla", tipo: "Pública", corte: 365, periodo: "2025-1", nota: "Aproximado: último admitido por mérito en el listado oficial. La universidad separa cupos por grupo poblacional.", fuente: "uniatlantico.edu.co" },
  { carrera: "Ingeniería de Sistemas", universidad: "Universidad Tecnológica de Pereira (UTP)", ciudad: "Pereira", tipo: "Pública", corte: 318, periodo: "2026-2", nota: "Para colegios de Risaralda. Fuera de Risaralda el corte fue 354.", fuente: "iasimulacros.com" },
  { carrera: "Ingeniería de Sistemas", universidad: "Universidad Tecnológica de Pereira (UTP)", ciudad: "Pereira", tipo: "Pública", corte: 354, periodo: "2026-2", nota: "Para colegios fuera de Risaralda.", fuente: "iasimulacros.com" },
  { carrera: "Ingeniería de Sistemas", universidad: "Universidad del Magdalena", ciudad: "Santa Marta", tipo: "Pública", corte: 355, periodo: "2026-I", nota: "", fuente: "iasimulacros.com" },
  { carrera: "Ingeniería de Sistemas", universidad: "Universidad Distrital", ciudad: "Bogotá", tipo: "Pública", corte: 280, periodo: "2024–2026", nota: "Rango publicado 280–350.", fuente: "sabero.co" },
  { carrera: "Derecho", universidad: "Universidad del Magdalena", ciudad: "Santa Marta", tipo: "Pública", corte: 330, periodo: "2026-I", nota: "", fuente: "iasimulacros.com" },
  { carrera: "Psicología", universidad: "Universidad del Magdalena", ciudad: "Santa Marta", tipo: "Pública", corte: 330, periodo: "2026-I", nota: "", fuente: "iasimulacros.com" },
  { carrera: "Administración de Empresas", universidad: "Universidad Tecnológica de Pereira (UTP)", ciudad: "Pereira", tipo: "Pública", corte: 262, periodo: "2026-2", nota: "Jornada nocturna, colegios de Risaralda.", fuente: "iasimulacros.com" },
  { carrera: "Administración de Empresas", universidad: "Universidad del Norte", ciudad: "Barranquilla", tipo: "Privada", corte: 320, periodo: "2025–2026", nota: "Rango publicado 320–350.", fuente: "sabero.co" },
  { carrera: "Enfermería", universidad: "Universidad del Magdalena", ciudad: "Santa Marta", tipo: "Pública", corte: 325, periodo: "2026-I", nota: "", fuente: "iasimulacros.com" },
  { carrera: "Enfermería", universidad: "Universidad Distrital", ciudad: "Bogotá", tipo: "Pública", corte: 300, periodo: "2024–2026", nota: "Rango publicado 300–350.", fuente: "sabero.co" },
  { carrera: "Ingeniería Civil", universidad: "Universidad del Magdalena", ciudad: "Santa Marta", tipo: "Pública", corte: 335, periodo: "2026-I", nota: "", fuente: "iasimulacros.com" },
  { carrera: "Ingeniería Civil", universidad: "Universidad Tecnológica de Pereira (UTP)", ciudad: "Pereira", tipo: "Pública", corte: 287, periodo: "2026-2", nota: "Para colegios de Risaralda.", fuente: "iasimulacros.com" },
  { carrera: "Contaduría Pública", universidad: "Universidad del Magdalena", ciudad: "Santa Marta", tipo: "Pública", corte: 301, periodo: "2026-I", nota: "", fuente: "iasimulacros.com" },
];

export const CARRERAS: string[] = [
  "Medicina",
  "Ingeniería de Sistemas",
  "Ingeniería Civil",
  "Derecho",
  "Psicología",
  "Administración de Empresas",
  "Enfermería",
  "Contaduría Pública",
  "Arquitectura",
  "Comunicación Social",
];
