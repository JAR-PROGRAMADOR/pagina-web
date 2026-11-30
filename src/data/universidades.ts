// Universidades por ciudad principal de Colombia.
// Selección de las más conocidas por ciudad (no exhaustiva).
// Clasificación pública/privada según SNIES / Sistema Universitario Estatal.
import type { CiudadUniversidades } from "./tipos";

export const UNIVERSIDADES: CiudadUniversidades[] = [
  { ciudad: "Bogotá", publicas: ["Universidad Nacional (sede Bogotá)", "Universidad Distrital", "Universidad Pedagógica Nacional", "Universidad Militar Nueva Granada", "Universidad Colegio Mayor de Cundinamarca", "ESAP"], privadas: ["Universidad de los Andes", "Pontificia Universidad Javeriana", "Universidad del Rosario", "Universidad Externado", "Universidad de la Sabana (sede Chía)", "Universidad EAN", "Universidad El Bosque", "Universidad de América", "Universidad Central", "Universidad Católica de Colombia"] },
  { ciudad: "Medellín", publicas: ["Universidad de Antioquia", "Universidad Nacional (sede Medellín)", "ITM", "Colegio Mayor de Antioquia"], privadas: ["Universidad EAFIT", "Universidad Pontificia Bolivariana", "Universidad de Medellín", "Universidad CES", "Universidad EIA", "Universidad Autónoma Latinoamericana"] },
  { ciudad: "Cali", publicas: ["Universidad del Valle"], privadas: ["Universidad Icesi", "Pontificia Universidad Javeriana (sede Cali)", "Universidad Autónoma de Occidente", "Universidad de San Buenaventura", "Universidad Santiago de Cali", "Universidad Libre"] },
  { ciudad: "Barranquilla", publicas: ["Universidad del Atlántico"], privadas: ["Universidad del Norte", "Universidad Simón Bolívar", "Universidad de la Costa", "Universidad Autónoma del Caribe", "Universidad Libre"] },
  { ciudad: "Bucaramanga", publicas: ["Universidad Industrial de Santander (UIS)"], privadas: ["UNAB", "UPB (seccional)", "UDES", "Universidad Santo Tomás", "Universidad Cooperativa de Colombia"] },
  { ciudad: "Cartagena", publicas: ["Universidad de Cartagena"], privadas: ["Universidad Tecnológica de Bolívar", "Universidad de San Buenaventura", "Universidad Libre", "Universidad del Sinú"] },
  { ciudad: "Manizales", publicas: ["Universidad de Caldas", "Universidad Nacional (sede Manizales)"], privadas: ["Universidad de Manizales", "Universidad Católica de Manizales", "Universidad Autónoma de Manizales"] },
  { ciudad: "Pereira", publicas: ["Universidad Tecnológica de Pereira (UTP)"], privadas: ["Universidad Católica de Pereira", "Universidad Libre", "Universidad Cooperativa de Colombia", "Universidad Autónoma de las Américas"] },
  { ciudad: "Ibagué", publicas: ["Universidad del Tolima"], privadas: ["Universidad de Ibagué", "Universidad Cooperativa de Colombia", "Universidad de San Buenaventura"] },
  { ciudad: "Pasto", publicas: ["Universidad de Nariño"], privadas: ["Universidad Mariana", "Universidad CESMAG", "Universidad Cooperativa de Colombia", "Universidad de San Buenaventura"] },
  { ciudad: "Cúcuta", publicas: ["Universidad Francisco de Paula Santander"], privadas: ["Universidad Simón Bolívar", "Universidad Libre", "UDES", "Universidad de Pamplona (sede)"] },
  { ciudad: "Santa Marta", publicas: ["Universidad del Magdalena"], privadas: ["Universidad Sergio Arboleda", "Universidad Cooperativa de Colombia", "Universidad del Norte (sede)"] },
  { ciudad: "Villavicencio", publicas: ["Universidad de los Llanos"], privadas: ["Universidad Cooperativa de Colombia", "Universidad Santo Tomás", "Universidad Antonio Nariño"] },
  { ciudad: "Armenia", publicas: ["Universidad del Quindío"], privadas: ["Universidad La Gran Colombia", "Universidad de San Buenaventura", "Universidad Alexander von Humboldt", "Universidad del Área Andina"] },
  { ciudad: "Popayán", publicas: ["Universidad del Cauca", "Universidad Autónoma Indígena Intercultural"], privadas: ["Fundación Universitaria de Popayán", "Universidad Cooperativa de Colombia"] },
  { ciudad: "Tunja", publicas: ["Universidad Pedagógica y Tecnológica de Colombia (UPTC)"], privadas: ["Universidad de Boyacá", "Universidad Santo Tomás", "Universidad Antonio Nariño"] },
  { ciudad: "Neiva", publicas: ["Universidad Surcolombiana"], privadas: ["Universidad Cooperativa de Colombia", "Universidad Antonio Nariño", "Universidad de la Sabana (sede)"] },
];

export const CIUDADES: string[] = UNIVERSIDADES.map((u) => u.ciudad);
