// Datos verificados 2026-11-30 (ver ~/workspace/investigacion-orientacion-universitaria.md
// y ~/workspace/investigacion-cortes-ampliados.md). Cortes en escala global ICFES 0-500.
export interface Revision {
  carrera: string;
  universidad: string;
  ciudad: string;
  mecanismo: string;
  corte: string;
  periodo: string;
  nota: string;
}

export const REVISAR = [
  {
    "carrera": "Medicina",
    "universidad": "Universidad Industrial de Santander (UIS)",
    "ciudad": "Bucaramanga",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "90,4",
    "periodo": "2026-1",
    "nota": "La UIS exige mínimo 31/100 en cada área para participar."
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad del Valle",
    "ciudad": "Cali",
    "mecanismo": "Ponderado 0–100 (CN 30%, LC 20%, Mat 20%, Soc 20%, Ing 10%)",
    "corte": "92,2",
    "periodo": "2025-2",
    "nota": "Ponderado del último admitido. OJO: sabero.co lista 431–432 en global para Univalle, sin verificar contra el documento oficial; NO usar como corte global"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad de Cartagena",
    "ciudad": "Cartagena",
    "mecanismo": "Ponderado 0–100",
    "corte": "84",
    "periodo": "2025-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad Pedagógica y Tecnológica de Colombia (UPTC)",
    "ciudad": "Tunja",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "84,5 – 90,3",
    "periodo": "2026",
    "nota": ""
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad Surcolombiana",
    "ciudad": "Neiva",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "89,55",
    "periodo": "2026-1",
    "nota": ""
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad Nacional (sede Bogotá)",
    "ciudad": "Bogotá",
    "mecanismo": "Examen propio (aprox. 500–900)",
    "corte": "713 – 718",
    "periodo": "2025",
    "nota": "El Saber 11 solo es requisito de inscripción; la admisión la decide su examen."
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad de Antioquia",
    "ciudad": "Medellín",
    "mecanismo": "Examen propio (0–100)",
    "corte": "85 – 89",
    "periodo": "2025-1",
    "nota": "No exige puntaje mínimo del Saber 11."
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad del Valle",
    "ciudad": "Cali",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "76,5",
    "periodo": "2025-2",
    "nota": ""
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad Industrial de Santander (UIS)",
    "ciudad": "Bucaramanga",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "65,9 – 78,3",
    "periodo": "2021–2026",
    "nota": "Rango histórico."
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad de Cartagena",
    "ciudad": "Cartagena",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "70,4 diurna / 64,8 nocturna",
    "periodo": "2026-2",
    "nota": ""
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad Nacional (sede Bogotá)",
    "ciudad": "Bogotá",
    "mecanismo": "Examen propio (aprox. 500–900)",
    "corte": "667 – 668",
    "periodo": "2025",
    "nota": ""
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad de Antioquia",
    "ciudad": "Medellín",
    "mecanismo": "Examen propio (0–100)",
    "corte": "~79",
    "periodo": "2025-1",
    "nota": ""
  },
  {
    "carrera": "Derecho",
    "universidad": "Universidad Surcolombiana",
    "ciudad": "Neiva",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "71,4",
    "periodo": "2026-1",
    "nota": ""
  },
  {
    "carrera": "Derecho",
    "universidad": "Universidad Nacional (sede Bogotá)",
    "ciudad": "Bogotá",
    "mecanismo": "Examen propio (aprox. 500–900)",
    "corte": "608 – 615",
    "periodo": "2025",
    "nota": ""
  },
  {
    "carrera": "Psicología",
    "universidad": "Universidad Surcolombiana",
    "ciudad": "Neiva",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "67,4",
    "periodo": "2026-1",
    "nota": ""
  },
  {
    "carrera": "Psicología",
    "universidad": "Universidad Nacional (sede Bogotá)",
    "ciudad": "Bogotá",
    "mecanismo": "Examen propio (aprox. 500–900)",
    "corte": "609",
    "periodo": "2025",
    "nota": ""
  },
  {
    "carrera": "Administración de Empresas",
    "universidad": "Universidad Surcolombiana",
    "ciudad": "Neiva",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "62,12",
    "periodo": "2026-1",
    "nota": "Jornada diurna."
  },
  {
    "carrera": "Administración de Empresas",
    "universidad": "Universidad Nacional (sede Bogotá)",
    "ciudad": "Bogotá",
    "mecanismo": "Examen propio (aprox. 500–900)",
    "corte": "560 – 592",
    "periodo": "2025",
    "nota": ""
  },
  {
    "carrera": "Enfermería",
    "universidad": "Universidad Surcolombiana",
    "ciudad": "Neiva",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "75,76",
    "periodo": "2026-1",
    "nota": ""
  },
  {
    "carrera": "Ingeniería Civil",
    "universidad": "Universidad Surcolombiana",
    "ciudad": "Neiva",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "71,5",
    "periodo": "2026-1",
    "nota": ""
  },
  {
    "carrera": "Ingeniería Civil",
    "universidad": "Universidad Nacional (sede Bogotá)",
    "ciudad": "Bogotá",
    "mecanismo": "Examen propio (aprox. 500–900)",
    "corte": "579",
    "periodo": "2025",
    "nota": ""
  },
  {
    "carrera": "Contaduría Pública",
    "universidad": "Universidad Surcolombiana",
    "ciudad": "Neiva",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "64,76",
    "periodo": "2026-1",
    "nota": "Jornada diurna."
  },
  {
    "carrera": "Arquitectura",
    "universidad": "Universidad Nacional (sede Bogotá)",
    "ciudad": "Bogotá",
    "mecanismo": "Examen propio (aprox. 500–900)",
    "corte": "606 – 616",
    "periodo": "2025",
    "nota": ""
  },
  {
    "carrera": "Comunicación Social",
    "universidad": "Universidad de Cartagena",
    "ciudad": "Cartagena",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "40,2",
    "periodo": "2026-2",
    "nota": ""
  },
  {
    "carrera": "Comunicación Social",
    "universidad": "Universidad Surcolombiana",
    "ciudad": "Neiva",
    "mecanismo": "Ponderado por áreas (0–100)",
    "corte": "59,0",
    "periodo": "2026-1",
    "nota": ""
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 30%, Mat 20%, Soc 15%, CN 20%, Ing 15%)",
    "corte": "96,0",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido; mínimo 160 global para inscribirse"
  },
  {
    "carrera": "Enfermería",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 35%, Mat 15%, Soc 20%, CN 20%, Ing 10%)",
    "corte": "91,0",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Fisioterapia",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 30%, Mat 15%, Soc 20%, CN 20%, Ing 15%)",
    "corte": "79,0",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 25%, Mat 35%, Soc 10%, CN 20%, Ing 10%)",
    "corte": "76,0",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Licenciatura en Lenguas Modernas",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 11%, Soc 16%, CN 13%, Ing 40%)",
    "corte": "73,0",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido; Inglés pesa 40%"
  },
  {
    "carrera": "Ingeniería de Inteligencia Artificial",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 25%, Mat 35%, Soc 10%, CN 20%, Ing 10%)",
    "corte": "71,5",
    "periodo": "2026-2",
    "nota": "Ing. en Inteligencia Artificial y Ciencia de Datos; programa nuevo, primer corte"
  },
  {
    "carrera": "Ingeniería de Telecomunicaciones",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 25%, Mat 35%, Soc 10%, CN 20%, Ing 10%)",
    "corte": "71,0",
    "periodo": "2026-2",
    "nota": "Ing. Electrónica y Telecomunicaciones; ponderado del último admitido"
  },
  {
    "carrera": "Fonoaudiología",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 30%, Mat 15%, Soc 15%, CN 30%, Ing 10%)",
    "corte": "71,0",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Ingeniería Civil",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 25%, Mat 30%, Soc 10%, CN 25%, Ing 10%)",
    "corte": "71,0",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Ingeniería Automática Industrial",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 25%, Mat 35%, Soc 10%, CN 20%, Ing 10%)",
    "corte": "68,6",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Derecho",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 35%, Mat 20%, Soc 25%, CN 10%, Ing 10%)",
    "corte": "68,6",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Arquitectura",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 35%, Mat 20%, Soc 25%, CN 10%, Ing 10%)",
    "corte": "66,6",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Biología",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 15%, Soc 15%, CN 40%, Ing 10%)",
    "corte": "65,8",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Ingeniería Física",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 30%, Soc 10%, CN 30%, Ing 10%)",
    "corte": "62,4",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Contaduría Pública",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 30%, Mat 25%, Soc 25%, CN 10%, Ing 10%)",
    "corte": "61,6",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Licenciatura en Etnoeducación",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 20%, Soc 30%, CN 20%, Ing 10%)",
    "corte": "60,6",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Artes Plásticas",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 40%, Mat 10%, Soc 30%, CN 10%, Ing 10%)",
    "corte": "60,6",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Diseño Gráfico",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 30%, Mat 20%, Soc 30%, CN 10%, Ing 10%)",
    "corte": "59,8",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Licenciatura en Educación",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 40%, Mat 10%, Soc 10%, CN 10%, Ing 30%)",
    "corte": "59,2",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido Programa oficial: Licenciatura en Educación Básica Primaria."
  },
  {
    "carrera": "Derecho",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 30%, Mat 20%, Soc 20%, CN 20%, Ing 10%)",
    "corte": "57,8",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido, jornada nocturna"
  },
  {
    "carrera": "Ingeniería Ambiental",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 25%, Mat 35%, Soc 20%, CN 10%, Ing 10%)",
    "corte": "55,4",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Economía",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 24%, Mat 26%, Soc 20%, CN 10%, Ing 20%)",
    "corte": "49,4",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Matemáticas",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 25%, Mat 40%, Soc 10%, CN 15%, Ing 10%)",
    "corte": "49,0",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Filosofía",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 40%, Mat 10%, Soc 25%, CN 10%, Ing 15%)",
    "corte": "45,6",
    "periodo": "2026-2",
    "nota": "Filosofía nocturna; ponderado del último admitido"
  },
  {
    "carrera": "Ingeniería Forestal",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 35%, Soc 10%, CN 25%, Ing 10%)",
    "corte": "43,0",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Ingeniería Agroindustrial",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 35%, Soc 10%, CN 25%, Ing 10%)",
    "corte": "41,6",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Comunicación Social",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 35%, Mat 20%, Soc 25%, CN 10%, Ing 10%)",
    "corte": "40,8",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Ciencia Política",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 35%, Mat 20%, Soc 25%, CN 10%, Ing 10%)",
    "corte": "40,6",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Administración de Empresas",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 32%, Mat 30%, Soc 10%, CN 10%, Ing 18%)",
    "corte": "40,4",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Ingeniería Agropecuaria",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 35%, Soc 10%, CN 25%, Ing 10%)",
    "corte": "39,8",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Antropología",
    "universidad": "Universidad del Cauca",
    "ciudad": "Popayán",
    "mecanismo": "Ponderado 0–100 (LC 35%, Mat 15%, Soc 30%, CN 10%, Ing 10%)",
    "corte": "35,6",
    "periodo": "2026-2",
    "nota": "Ponderado del último admitido; el más bajo de Unicauca"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad Pedagógica y Tecnológica de Colombia",
    "ciudad": "Tunja",
    "mecanismo": "Ponderado 0–100 (LC 30%, Mat 15%, CN 25%, Soc 20%, Ing 10%)",
    "corte": "84,5",
    "periodo": "2026-1",
    "nota": "Ponderado del último admitido; rango histórico 84,5–85,9 (2025–2026). UPTC no usa el global para ninguna carrera"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad Pedagógica y Tecnológica de Colombia",
    "ciudad": "Tunja",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 40%, CN 20%, Soc 10%, Ing 10%)",
    "corte": "74,0",
    "periodo": "2026-1",
    "nota": "Ing. de Sistemas y Computación; ponderado del último admitido"
  },
  {
    "carrera": "Derecho",
    "universidad": "Universidad Pedagógica y Tecnológica de Colombia",
    "ciudad": "Tunja",
    "mecanismo": "Ponderado 0–100 (LC 40%, Mat 10%, CN 0%, Soc 40%, Ing 10%)",
    "corte": "71,4",
    "periodo": "2026-1",
    "nota": "Ponderado del último admitido; Ciencias Naturales pesa 0%"
  },
  {
    "carrera": "Ingeniería Industrial",
    "universidad": "Universidad Pedagógica y Tecnológica de Colombia",
    "ciudad": "Tunja",
    "mecanismo": "Ponderado 0–100 (LC 15%, Mat 35%, CN 35%, Soc 7%, Ing 8%)",
    "corte": "66,63",
    "periodo": "2026-1",
    "nota": "Ponderado del último admitido (2025–2026)"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad Industrial de Santander",
    "ciudad": "Bucaramanga",
    "mecanismo": "Ponderado 0–100 (LC 25%, Mat 20%, CN 30%, Soc 15%, Ing 10%); mínimo 31 por área",
    "corte": "90,4",
    "periodo": "2026-1",
    "nota": "Ponderado del último admitido; rango histórico 82,2–90,4 (2015–2026)"
  },
  {
    "carrera": "Derecho",
    "universidad": "Universidad Industrial de Santander",
    "ciudad": "Bucaramanga",
    "mecanismo": "Ponderado 0–100 (LC 40%, Mat 20%, CN 10%, Soc 20%, Ing 10%)",
    "corte": "74,5",
    "periodo": "2026-1",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Licenciatura en Matemáticas",
    "universidad": "Universidad Industrial de Santander",
    "ciudad": "Bucaramanga",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 50%, CN 10%, Soc 10%, Ing 10%)",
    "corte": "67,0",
    "periodo": "2026-1",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Ingeniería Metalúrgica",
    "universidad": "Universidad Industrial de Santander",
    "ciudad": "Bucaramanga",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 30%, CN 30%, Soc 10%, Ing 10%)",
    "corte": "67,1",
    "periodo": "2026-1",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Historia y Archivística",
    "universidad": "Universidad Industrial de Santander",
    "ciudad": "Bucaramanga",
    "mecanismo": "Ponderado 0–100 (LC 35%, Mat 20%, CN 10%, Soc 25%, Ing 10%)",
    "corte": "66,45",
    "periodo": "2026-1",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Enfermería",
    "universidad": "Universidad del Valle",
    "ciudad": "Cali",
    "mecanismo": "Ponderado 0–100 (LC 28%, CN 27%, Mat 20%, Soc 20%, Ing 5%)",
    "corte": "75,95",
    "periodo": "2025-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad del Tolima",
    "ciudad": "Ibagué",
    "mecanismo": "Ponderado 0–100 (CN 40%, LC 25%, Soc 15%, Mat 10%, Ing 10%); mínimo 30 por área",
    "corte": "88,4",
    "periodo": "2026-1",
    "nota": "Ponderado del último admitido; tiene simulador oficial de puntaje"
  },
  {
    "carrera": "Enfermería",
    "universidad": "Universidad del Tolima",
    "ciudad": "Ibagué",
    "mecanismo": "Ponderado 0–100",
    "corte": "68,5",
    "periodo": "B-2023",
    "nota": "Dato histórico (B-2023, El Cronista); verificar vigencia"
  },
  {
    "carrera": "Medicina Veterinaria",
    "universidad": "Universidad del Tolima",
    "ciudad": "Ibagué",
    "mecanismo": "Ponderado 0–100",
    "corte": "66,25",
    "periodo": "B-2023",
    "nota": "Dato histórico (B-2023); verificar vigencia Programa oficial: Medicina Veterinaria y Zootecnia."
  },
  {
    "carrera": "Biología",
    "universidad": "Universidad del Tolima",
    "ciudad": "Ibagué",
    "mecanismo": "Ponderado 0–100",
    "corte": "65,5",
    "periodo": "B-2023",
    "nota": "Dato histórico (B-2023); verificar vigencia"
  },
  {
    "carrera": "Derecho",
    "universidad": "Universidad del Tolima",
    "ciudad": "Ibagué",
    "mecanismo": "Ponderado 0–100",
    "corte": "65,1",
    "periodo": "B-2023",
    "nota": "Dato histórico (B-2023); verificar vigencia"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad de Sucre",
    "ciudad": "Sincelejo",
    "mecanismo": "Ponderado 0–100 (CN 40%, LC 30%, Mat 20%, Soc 10%)",
    "corte": "78,7",
    "periodo": "2026-1",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Tecnología en Regencia de Farmacia",
    "universidad": "Universidad de Sucre",
    "ciudad": "Sincelejo",
    "mecanismo": "Ponderado 0–100",
    "corte": "54,8",
    "periodo": "2026-1",
    "nota": "Modalidad a distancia; ponderado del último admitido"
  },
  {
    "carrera": "Enfermería",
    "universidad": "Universidad de Córdoba",
    "ciudad": "Montería",
    "mecanismo": "Ponderado 0–100 (CN 35%, LC 30%, Soc 15%, Mat 10%, Ing 10%)",
    "corte": "64,65",
    "periodo": "2025-2",
    "nota": "Ponderado del último admitido"
  },
  {
    "carrera": "Licenciatura en Ciencias Naturales y Educación Ambiental",
    "universidad": "Universidad de Córdoba",
    "ciudad": "Montería",
    "mecanismo": "Ponderado 0–100",
    "corte": "56,0",
    "periodo": "2025-2",
    "nota": "Ponderado del último admitido; histórico 51,5–60,7 (2019-2–2025-2)"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad de Caldas",
    "ciudad": "Manizales",
    "mecanismo": "Examen propio desde 2026-2 (Res. 1015): preselección por ponderado (Mat 40%, LC 40%, CN 10%, Soc 10%), top 300, luego examen presencial de 100 puntos",
    "corte": "Sin corte publicado",
    "periodo": "2026-2",
    "nota": "El ponderado ya no es el único criterio; en la sede La Dorada Medicina NO requiere examen, solo ICFES"
  },
  {
    "carrera": "Enfermería",
    "universidad": "Universidad de Caldas",
    "ciudad": "Manizales",
    "mecanismo": "Ponderado 0–100 (LC 30%, Mat 20%, Soc 10%, CN 40%)",
    "corte": "Sin corte publicado",
    "periodo": "—",
    "nota": "Pesos oficiales publicados; el corte del último admitido no se encontró publicado"
  },
  {
    "carrera": "Medicina Veterinaria",
    "universidad": "Universidad de Caldas",
    "ciudad": "Manizales",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 20%, Soc 20%, CN 40%)",
    "corte": "Sin corte publicado",
    "periodo": "—",
    "nota": "Pesos oficiales publicados; sin corte publicado encontrado Programa oficial: Medicina Veterinaria y Zootecnia."
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad del Quindío",
    "ciudad": "Armenia",
    "mecanismo": "Ponderado 0–100 (LC 20%, Mat 15%, Soc 20%, CN 30%, Ing 15%)",
    "corte": "Sin corte publicado",
    "periodo": "—",
    "nota": "Pesos del simulador oficial (Res. 470 de 2017); sin corte reciente publicado"
  },
  {
    "carrera": "Medicina",
    "universidad": "Universidad de Nariño",
    "ciudad": "Pasto",
    "mecanismo": "Ponderado 0–100 (Acuerdo 015 de 2024); sin examen interno ni premédico",
    "corte": "Sin corte oficial publicado",
    "periodo": "—",
    "nota": "Una fuente secundaria (studenmy) estima ~404 global para 2024-1; NO es dato oficial"
  },
  {
    "carrera": "Negocios Internacionales",
    "universidad": "Universidad de La Guajira",
    "ciudad": "Riohacha",
    "mecanismo": "Ponderado + examen de admisión + entrevista (Acuerdo 016 de 2023)",
    "corte": "Promedio de admisión ~251 (no es corte)",
    "periodo": "—",
    "nota": "Promedio reportado por becapedia/todoicfes: 251 Riohacha, 242 Maicao; son promedios, no cortes"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad de los Llanos",
    "ciudad": "Villavicencio",
    "mecanismo": "Ponderado 0–100",
    "corte": "Promedio de admitidos 67,96 (no es corte)",
    "periodo": "2026-2",
    "nota": "Promedio ponderado entre admitidos, publicado por Unillanos; el corte es menor que el promedio"
  },
  {
    "carrera": "Ingeniería Electrónica",
    "universidad": "Universidad de los Llanos",
    "ciudad": "Villavicencio",
    "mecanismo": "Ponderado 0–100",
    "corte": "Promedio de admitidos 64,65 (no es corte)",
    "periodo": "2026-2",
    "nota": "Promedio ponderado entre admitidos, publicado por Unillanos"
  },
  {
    "carrera": "Ingeniería Agronómica",
    "universidad": "Universidad de los Llanos",
    "ciudad": "Villavicencio",
    "mecanismo": "Ponderado 0–100",
    "corte": "Promedio de admitidos 60,75 (no es corte)",
    "periodo": "2026-2",
    "nota": "Promedio ponderado entre admitidos, publicado por Unillanos"
  },
  {
    "carrera": "Comunicación Audiovisual",
    "universidad": "Universidad de los Llanos",
    "ciudad": "Villavicencio",
    "mecanismo": "Ponderado 0–100",
    "corte": "Promedio de admitidos 63,09 (no es corte)",
    "periodo": "2026-2",
    "nota": "Programa nuevo 2026-2; promedio ponderado entre admitidos"
  },
  {
    "carrera": "Ingeniería de Procesos",
    "universidad": "Universidad de los Llanos",
    "ciudad": "Villavicencio",
    "mecanismo": "Ponderado 0–100",
    "corte": "Promedio de admitidos 62,59 (no es corte)",
    "periodo": "2026-2",
    "nota": "Promedio ponderado entre admitidos, publicado por Unillanos"
  },
  {
    "carrera": "Licenciatura en Español e Inglés",
    "universidad": "Universidad de los Llanos",
    "ciudad": "Villavicencio",
    "mecanismo": "Ponderado 0–100",
    "corte": "Promedio de admitidos 65,87 (no es corte)",
    "periodo": "2026-2",
    "nota": "Promedio ponderado entre admitidos, publicado por Unillanos"
  },
  {
    "carrera": "Ingeniería de Sistemas",
    "universidad": "Universidad Distrital Francisco José de Caldas",
    "ciudad": "Bogotá",
    "mecanismo": "Ponderado 0–100 (Mat 35%, CN 35%, LC 15%, Soc 10%, Ing 5%)",
    "corte": "73,65",
    "periodo": "2025-1",
    "nota": "Ponderado del primer admitido 2025-1, solo referencia: la universidad no publica cortes oficiales. Mínimo global 280 para inscribirse. Calcula tu ponderado en /ponderado."
  },
  {
    "carrera": "Ingeniería Eléctrica",
    "universidad": "Universidad Distrital Francisco José de Caldas",
    "ciudad": "Bogotá",
    "mecanismo": "Ponderado 0–100 (Mat 35%, CN 35%, LC 15%, Soc 10%, Ing 5%)",
    "corte": "64,25",
    "periodo": "2025-1",
    "nota": "Ponderado del primer admitido 2025-1, solo referencia: la universidad no publica cortes oficiales. Mínimo global 280 para inscribirse."
  },
  {
    "carrera": "Ingeniería Industrial",
    "universidad": "Universidad Distrital Francisco José de Caldas",
    "ciudad": "Bogotá",
    "mecanismo": "Ponderado 0–100 (Mat 35%, CN 35%, LC 15%, Soc 10%, Ing 5%)",
    "corte": "68,05",
    "periodo": "2025-1",
    "nota": "Ponderado del primer admitido 2025-1, solo referencia: la universidad no publica cortes oficiales. Mínimo global 280 para inscribirse."
  },
  {
    "carrera": "Matemáticas",
    "universidad": "Universidad Distrital Francisco José de Caldas",
    "ciudad": "Bogotá",
    "mecanismo": "Puntaje global (0–500)",
    "corte": "Sin corte publicado",
    "periodo": "—",
    "nota": "Admisión por mayor puntaje global; mínimo 260 para inscribirse. Sin corte publicado."
  },
  {
    "carrera": "Biología",
    "universidad": "Universidad Distrital Francisco José de Caldas",
    "ciudad": "Bogotá",
    "mecanismo": "Puntaje global (0–500)",
    "corte": "332",
    "periodo": "2027-1",
    "nota": "Global más bajo entre admitidos 2027-1, solo referencia (no es un corte oficial). Mínimo 260 para inscribirse."
  },
  {
    "carrera": "Enfermería",
    "universidad": "Universidad Distrital Francisco José de Caldas",
    "ciudad": "Bogotá",
    "mecanismo": "Puntaje global (0–500) — por confirmar",
    "corte": "327",
    "periodo": "2027-1",
    "nota": "Global más bajo entre admitidos 2027-1, solo referencia. Mínimo 300 para inscribirse. Mecanismo por confirmar: no se encontró tabla de pesos para Enfermería."
  }
];
