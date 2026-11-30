// Universidades que NO admiten por puntaje global ICFES 0-500.
// Admiten por puntaje ponderado por áreas (escala 0-100) o por examen propio.
// El simulador las muestra como "también revisa" sin comparar el puntaje
// global del usuario con su corte.
import type { Revision } from "./tipos";

export const REVISAR: Revision[] = [
  { carrera: "Medicina", universidad: "Universidad Industrial de Santander (UIS)", ciudad: "Bucaramanga", mecanismo: "Ponderado por áreas (0–100)", corte: "90,4", periodo: "2026-1", nota: "La UIS exige mínimo 31/100 en cada área para participar." },
  { carrera: "Medicina", universidad: "Universidad del Valle", ciudad: "Cali", mecanismo: "Ponderado por áreas (0–100)", corte: "92,2", periodo: "2025-2", nota: "Univalle exige mínimo 190/500 en el global para participar." },
  { carrera: "Medicina", universidad: "Universidad de Cartagena", ciudad: "Cartagena", mecanismo: "Ponderado por áreas (0–100)", corte: "84 – 89,2", periodo: "2025–2026", nota: "" },
  { carrera: "Medicina", universidad: "Universidad Pedagógica y Tecnológica de Colombia (UPTC)", ciudad: "Tunja", mecanismo: "Ponderado por áreas (0–100)", corte: "84,5 – 90,3", periodo: "2026", nota: "" },
  { carrera: "Medicina", universidad: "Universidad Surcolombiana", ciudad: "Neiva", mecanismo: "Ponderado por áreas (0–100)", corte: "89,55", periodo: "2026-1", nota: "" },
  { carrera: "Medicina", universidad: "Universidad Nacional (sede Bogotá)", ciudad: "Bogotá", mecanismo: "Examen propio (aprox. 500–900)", corte: "713 – 718", periodo: "2025", nota: "El Saber 11 solo es requisito de inscripción; la admisión la decide su examen." },
  { carrera: "Medicina", universidad: "Universidad de Antioquia", ciudad: "Medellín", mecanismo: "Examen propio (0–100)", corte: "85 – 89", periodo: "2025-1", nota: "No exige puntaje mínimo del Saber 11." },
  { carrera: "Ingeniería de Sistemas", universidad: "Universidad del Valle", ciudad: "Cali", mecanismo: "Ponderado por áreas (0–100)", corte: "76,5", periodo: "2025-2", nota: "" },
  { carrera: "Ingeniería de Sistemas", universidad: "Universidad Industrial de Santander (UIS)", ciudad: "Bucaramanga", mecanismo: "Ponderado por áreas (0–100)", corte: "65,9 – 78,3", periodo: "2021–2026", nota: "Rango histórico." },
  { carrera: "Ingeniería de Sistemas", universidad: "Universidad de Cartagena", ciudad: "Cartagena", mecanismo: "Ponderado por áreas (0–100)", corte: "70,4 diurna / 64,8 nocturna", periodo: "2026-2", nota: "" },
  { carrera: "Ingeniería de Sistemas", universidad: "Universidad Nacional (sede Bogotá)", ciudad: "Bogotá", mecanismo: "Examen propio (aprox. 500–900)", corte: "667 – 668", periodo: "2025", nota: "" },
  { carrera: "Ingeniería de Sistemas", universidad: "Universidad de Antioquia", ciudad: "Medellín", mecanismo: "Examen propio (0–100)", corte: "~79", periodo: "2025-1", nota: "" },
  { carrera: "Derecho", universidad: "Universidad Surcolombiana", ciudad: "Neiva", mecanismo: "Ponderado por áreas (0–100)", corte: "71,4", periodo: "2026-1", nota: "" },
  { carrera: "Derecho", universidad: "Universidad Nacional (sede Bogotá)", ciudad: "Bogotá", mecanismo: "Examen propio (aprox. 500–900)", corte: "608 – 615", periodo: "2025", nota: "" },
  { carrera: "Psicología", universidad: "Universidad Surcolombiana", ciudad: "Neiva", mecanismo: "Ponderado por áreas (0–100)", corte: "67,4", periodo: "2026-1", nota: "" },
  { carrera: "Psicología", universidad: "Universidad Nacional (sede Bogotá)", ciudad: "Bogotá", mecanismo: "Examen propio (aprox. 500–900)", corte: "609", periodo: "2025", nota: "" },
  { carrera: "Administración de Empresas", universidad: "Universidad Surcolombiana", ciudad: "Neiva", mecanismo: "Ponderado por áreas (0–100)", corte: "62,12", periodo: "2026-1", nota: "Jornada diurna." },
  { carrera: "Administración de Empresas", universidad: "Universidad Nacional (sede Bogotá)", ciudad: "Bogotá", mecanismo: "Examen propio (aprox. 500–900)", corte: "560 – 592", periodo: "2025", nota: "" },
  { carrera: "Enfermería", universidad: "Universidad Surcolombiana", ciudad: "Neiva", mecanismo: "Ponderado por áreas (0–100)", corte: "75,76", periodo: "2026-1", nota: "" },
  { carrera: "Ingeniería Civil", universidad: "Universidad Surcolombiana", ciudad: "Neiva", mecanismo: "Ponderado por áreas (0–100)", corte: "71,5", periodo: "2026-1", nota: "" },
  { carrera: "Ingeniería Civil", universidad: "Universidad Nacional (sede Bogotá)", ciudad: "Bogotá", mecanismo: "Examen propio (aprox. 500–900)", corte: "579", periodo: "2025", nota: "" },
  { carrera: "Contaduría Pública", universidad: "Universidad Surcolombiana", ciudad: "Neiva", mecanismo: "Ponderado por áreas (0–100)", corte: "64,76", periodo: "2026-1", nota: "Jornada diurna." },
  { carrera: "Arquitectura", universidad: "Universidad Nacional (sede Bogotá)", ciudad: "Bogotá", mecanismo: "Examen propio (aprox. 500–900)", corte: "606 – 616", periodo: "2025", nota: "" },
  { carrera: "Comunicación Social", universidad: "Universidad de Cartagena", ciudad: "Cartagena", mecanismo: "Ponderado por áreas (0–100)", corte: "40,2", periodo: "2026-2", nota: "" },
  { carrera: "Comunicación Social", universidad: "Universidad Surcolombiana", ciudad: "Neiva", mecanismo: "Ponderado por áreas (0–100)", corte: "59,0", periodo: "2026-1", nota: "" },
];
