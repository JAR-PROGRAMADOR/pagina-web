// Tipos de los datos de la página. Cada archivo de src/data exporta
// arreglos tipados con estas interfaces.

export interface CiudadUniversidades {
  ciudad: string;
  publicas: string[];
  privadas: string[];
}

// Corte en escala GLOBAL ICFES 0-500 (último admitido de la convocatoria).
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

// Universidad que NO admite por puntaje global: ponderado por áreas (0-100)
// o examen propio. Su corte vive en su propia escala y no se compara
// directamente con el puntaje global del usuario.
export interface Revision {
  carrera: string;
  universidad: string;
  ciudad: string;
  mecanismo: string;
  corte: string;
  periodo: string;
  nota: string;
}
