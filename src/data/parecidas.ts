// Carreras parecidas a cada carrera soñada.
// El simulador las ofrece como alternativas que el usuario ya puede
// estudiar hoy mientras prepara su meta.
export const PARECIDAS: Record<string, string[]> = {
  "Medicina": ["Enfermería", "Psicología"],
  "Ingeniería de Sistemas": ["Ingeniería Civil", "Administración de Empresas"],
  "Ingeniería Civil": ["Ingeniería de Sistemas", "Arquitectura"],
  "Derecho": ["Comunicación Social", "Psicología"],
  "Psicología": ["Enfermería", "Comunicación Social"],
  "Administración de Empresas": ["Contaduría Pública", "Ingeniería de Sistemas"],
  "Enfermería": ["Medicina", "Psicología"],
  "Contaduría Pública": ["Administración de Empresas", "Derecho"],
  "Arquitectura": ["Ingeniería Civil", "Ingeniería de Sistemas"],
  "Comunicación Social": ["Derecho", "Psicología"],
};
