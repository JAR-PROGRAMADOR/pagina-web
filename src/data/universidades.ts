// Directorio completo de universidades e instituciones universitarias de Colombia.
// Fuente: investigación SNIES/MEN 2026-11-30 (ver ~/workspace/investigacion-universidades-colombia.md).
// 78 ciudades, 368 entradas (82 públicas y 286 privadas). Una universidad multicampus
// aparece una vez por cada ciudad donde tiene sede presencial verificada.
// Convenciones: "(sede)" = campus de una universidad de otra ciudad;
// "(seccional)" = la institución llama así a esa sede; "(a distancia)" = universidad nacional a distancia.
// La USM es la Institución Universitaria de Santa Marta (pública, creada 2022),
// no "Universidad de Santa Marta": ese nombre no existe.

export interface CiudadUniversidades {
  ciudad: string;
  publicas: string[];
  privadas: string[];
}

export const UNIVERSIDADES = [
  {
    ciudad: "Bogotá",
    publicas: [
      "Universidad Nacional de Colombia",
      "Universidad Distrital Francisco José de Caldas",
      "Universidad Pedagógica Nacional",
      "Universidad Militar Nueva Granada",
      "Universidad Colegio Mayor de Cundinamarca",
      "Universidad Nacional Abierta y a Distancia (UNAD) (a distancia)",
      "Escuela Superior de Administración Pública (ESAP)",
      "Escuela Tecnológica Instituto Técnico Central",
    ],
    privadas: [
      "Pontificia Universidad Javeriana",
      "Universidad de los Andes",
      "Universidad del Rosario",
      "Universidad Externado de Colombia",
      "Universidad de La Salle",
      "Universidad de Bogotá Jorge Tadeo Lozano",
      "Universidad Sergio Arboleda",
      "Universidad de San Buenaventura (sede Bogotá)",
      "Universidad Santo Tomás",
      "Universidad Libre",
      "Universidad Central",
      "Universidad Católica de Colombia",
      "Universidad El Bosque",
      "Universidad EAN",
      "Universidad de América",
      "Universidad Piloto de Colombia",
      "Universidad La Gran Colombia",
      "Universidad Manuela Beltrán",
      "Universidad Autónoma de Colombia",
      "Universidad Antonio Nariño",
      "Universidad Cooperativa de Colombia (sede Bogotá)",
      "Universidad del Sinú (sede Bogotá)",
      "Universidad Pontificia Bolivariana (sede Bogotá)",
      "Universidad de Santander (sede Bogotá)",
      "Universidad CES (sede Bogotá)",
      "Universidad EAFIT (sede Bogotá)",
      "Fundación Universitaria Los Libertadores",
      "Fundación Universitaria Konrad Lorenz",
      "Fundación Universitaria Cafam",
      "Fundación Universitaria Compensar",
      "Fundación Universitaria de Ciencias de la Salud (FUCS)",
      "Fundación Universitaria San Martín (sede Bogotá)",
      "Fundación Universitaria Agraria de Colombia (Uniagraria)",
      "Fundación Universitaria Juan N. Corpas",
      "Fundación Universitaria Agustiniana (Uniagustiniana)",
      "Fundación Universitaria Horizonte",
      "Fundación Universitaria San Mateo",
      "Fundación Universitaria UNICOC (Colegios de Colombia)",
      "Fundación Universitaria INPAHU",
      "Politécnico Grancolombiano",
      "Corporación Universitaria Minuto de Dios (UNIMINUTO)",
      "Corporación Unificada Nacional de Educación Superior (CUN)",
      "Fundación Universitaria del Área Andina (sede Bogotá)",
      "Corporación Universitaria Remington (sede Bogotá)",
      "Corporación Universitaria Iberoamericana",
      "Corporación Universitaria UNITEC",
      "Corporación Universitaria Republicana",
      "Corporación Universitaria Taller Cinco",
      "Escuela Colombiana de Ingeniería Julio Garavito",
      "Escuela Colombiana de Carreras Industriales (ECCI)",
      "Colegio de Estudios Superiores de Administración (CESA)",
      "Universidad de Ciencias Aplicadas y Ambientales (UDCA)",
      "Escuela de Artes y Letras",
      "Institución Universitaria de Colombia (Universitaria de Colombia)",
    ],
  },
  {
    ciudad: "Medellín",
    publicas: [
      "Universidad de Antioquia",
      "Universidad Nacional de Colombia (sede Medellín)",
      "Politécnico Colombiano Jaime Isaza Cadavid",
      "Instituto Tecnológico Metropolitano (ITM)",
      "Tecnológico de Antioquia (Institución Universitaria)",
      "Colegio Mayor de Antioquia",
    ],
    privadas: [
      "Universidad EAFIT",
      "Universidad Pontificia Bolivariana",
      "Universidad de Medellín",
      "Universidad CES",
      "Universidad Autónoma Latinoamericana (UNAULA)",
      "Universidad Católica Luis Amigó",
      "Universidad Cooperativa de Colombia (sede Medellín)",
      "Universidad de San Buenaventura (sede Medellín)",
      "Universidad Antonio Nariño (sede Medellín)",
      "Corporación Universitaria Adventista (UNAC)",
      "Corporación Universitaria Remington",
      "Corporación Universitaria Americana (sede Medellín)",
      "Corporación Universitaria Minuto de Dios (sede Medellín)",
      "Corporación Universitaria de Ciencia y Tecnología de Colombia",
      "Corporación Academia Superior de Artes",
      "Corporación de Estudios Superiores Salamandra",
      "Fundación Universitaria María Cano",
      "Institución Universitaria Salazar y Herrera",
      "Escuela Colombiana de Carreras Industriales (ECCI) (sede Medellín)",
    ],
  },
  {
    ciudad: "Cali",
    publicas: [
      "Universidad del Valle",
      "Institución Universitaria Antonio José Camacho (UNIAJC)",
    ],
    privadas: [
      "Pontificia Universidad Javeriana (sede Cali)",
      "Universidad Autónoma de Occidente",
      "Universidad Icesi",
      "Universidad de San Buenaventura (sede Cali)",
      "Universidad Santiago de Cali",
      "Universidad Libre (seccional Cali)",
      "Universidad Cooperativa de Colombia (sede Cali)",
      "Universidad Antonio Nariño (sede Cali)",
      "Corporación Universitaria Remington (sede Cali)",
      "Fundación Universitaria Católica Lumen Gentium",
      "Fundación Universitaria San Martín (sede Cali)",
      "Corporación Universitaria Iberoamericana (sede Cali)",
      "Corporación Universitaria de Ciencias Empresariales, Educación y Salud (UNICUCES)",
      "Fundación Academia de Dibujo Profesional",
      "Centro Colombiano de Estudios Profesionales (FCECEP)",
      "Fundación Tecnológica Autónoma del Pacífico",
    ],
  },
  {
    ciudad: "Barranquilla",
    publicas: ["Universidad del Atlántico"],
    privadas: [
      "Universidad del Norte",
      "Universidad Simón Bolívar",
      "Universidad Libre (seccional Barranquilla)",
      "Universidad Autónoma del Caribe",
      "Universidad de la Costa (CUC)",
      "Universidad Metropolitana",
      "Corporación Universitaria Americana",
      "Corporación Universitaria Latinoamericana (CUL)",
      "Fundación Universitaria San Martín (sede Barranquilla)",
    ],
  },
  {
    ciudad: "Cartagena",
    publicas: ["Universidad de Cartagena"],
    privadas: [
      "Universidad Tecnológica de Bolívar",
      "Universidad de San Buenaventura (sede Cartagena)",
      "Universidad Libre (seccional Cartagena)",
      "Universidad del Sinú (sede Cartagena)",
      "Universidad Antonio Nariño (sede Cartagena)",
      "Fundación Universitaria Tecnológico Comfenalco",
      "Corporación Universitaria Rafael Núñez",
      "Fundación Universitaria Colombo Internacional (UNICOLOMBO)",
      "Fundación Universitaria San Martín (sede Cartagena)",
    ],
  },
  {
    ciudad: "Bucaramanga",
    publicas: [
      "Universidad Industrial de Santander",
      "Unidades Tecnológicas de Santander (UTS)",
    ],
    privadas: [
      "Universidad Autónoma de Bucaramanga (UNAB)",
      "Universidad Pontificia Bolivariana (seccional Bucaramanga)",
      "Universidad de Santander (UDES)",
      "Universidad Santo Tomás (seccional Bucaramanga)",
      "Universidad Cooperativa de Colombia (sede Bucaramanga)",
      "Universidad Antonio Nariño (sede Bucaramanga)",
      "Corporación Universitaria Minuto de Dios (sede Bucaramanga)",
      "Fundación Universitaria de San Gil (sede Bucaramanga)",
      "Universidad Manuela Beltrán (sede Bucaramanga)",
      "Fundación Universitaria Comfenalco Santander",
    ],
  },
  {
    ciudad: "Manizales",
    publicas: [
      "Universidad Nacional de Colombia (sede Manizales)",
      "Universidad de Caldas",
    ],
    privadas: [
      "Universidad Autónoma de Manizales",
      "Universidad de Manizales",
      "Universidad Católica de Manizales",
      "Universidad Católica Luis Amigó (sede Manizales)",
      "Universidad Antonio Nariño (sede Manizales)",
      "Corporación Universitaria Remington (sede Manizales)",
    ],
  },
  {
    ciudad: "Pereira",
    publicas: ["Universidad Tecnológica de Pereira"],
    privadas: [
      "Universidad Católica de Pereira",
      "Universidad Libre (seccional Pereira)",
      "Universidad Cooperativa de Colombia (sede Pereira)",
      "Universidad Antonio Nariño (sede Pereira)",
      "Universidad EAFIT (sede Pereira)",
      "Fundación Universitaria del Área Andina (sede Pereira)",
      "Universidad Autónoma de las Américas (sede Pereira)",
      "Corporación Instituto de Administración y Finanzas (CIAF)",
      "Fundación Universitaria Comfamiliar Risaralda",
      "Fundación Colombo Germana (sede Pereira)",
      "Corporación Universitaria Remington (sede Pereira)",
    ],
  },
  {
    ciudad: "Ibagué",
    publicas: ["Universidad del Tolima"],
    privadas: [
      "Universidad de Ibagué",
      "Universidad Cooperativa de Colombia (sede Ibagué)",
      "Universidad Antonio Nariño (sede Ibagué)",
      "Corporación Universitaria Minuto de Dios (sede Ibagué)",
      "Corporación Universitaria Remington (sede Ibagué)",
    ],
  },
  {
    ciudad: "Pasto",
    publicas: ["Universidad de Nariño"],
    privadas: [
      "Universidad Mariana",
      "Universidad Cooperativa de Colombia (sede Pasto)",
      "Universidad Antonio Nariño (sede Pasto)",
      "Corporación Universitaria Remington (sede Pasto)",
      "Institución Universitaria CESMAG",
      "Fundación Universitaria San Martín (sede Pasto)",
      "Institución Universitaria Centro de Estudios Superiores María Goretti",
      "Corporación Universitaria Autónoma de Nariño (AUNAR)",
    ],
  },
  {
    ciudad: "Cúcuta",
    publicas: [
      "Universidad Francisco de Paula Santander",
      "Universidad de Pamplona (sede Cúcuta)",
    ],
    privadas: [
      "Universidad Libre (seccional Cúcuta)",
      "Universidad de Santander (sede Cúcuta)",
      "Universidad Simón Bolívar (sede Cúcuta)",
      "Universidad Antonio Nariño (sede Cúcuta)",
      "Fundación de Estudios Superiores Comfanorte (FESC)",
      "Corporación Universitaria Minuto de Dios (sede Cúcuta)",
      "Corporación Universitaria Remington (sede Cúcuta)",
    ],
  },
  {
    ciudad: "Santa Marta",
    publicas: [
      "Universidad del Magdalena",
      "Institución Universitaria de Santa Marta (USM)",
    ],
    privadas: [
      "Universidad Sergio Arboleda (sede Santa Marta)",
      "Universidad Cooperativa de Colombia (sede Santa Marta)",
      "Universidad Antonio Nariño (sede Santa Marta)",
      "Universidad del Norte (sede Santa Marta)",
      "Universidad de Bogotá Jorge Tadeo Lozano (sede Santa Marta)",
    ],
  },
  {
    ciudad: "Villavicencio",
    publicas: ["Universidad de los Llanos"],
    privadas: [
      "Corporación Universitaria del Meta (UNIMETA)",
      "Corporación Universitaria Minuto de Dios (sede Villavicencio)",
      "Universidad Cooperativa de Colombia (sede Villavicencio)",
      "Universidad Antonio Nariño (sede Villavicencio)",
      "Universidad Santo Tomás (sede Villavicencio)",
      "Fundación Universitaria CIDCA",
      "Corporación Universitaria Autónoma de Nariño (sede Villavicencio)",
      "Corporación Unificada Nacional de Educación Superior (sede Villavicencio)",
    ],
  },
  {
    ciudad: "Armenia",
    publicas: ["Universidad del Quindío"],
    privadas: [
      "Universidad La Gran Colombia (seccional Armenia)",
      "Universidad de San Buenaventura (sede Armenia)",
      "Universidad Antonio Nariño (sede Armenia)",
      "Corporación Universitaria Remington (sede Armenia)",
      "Corporación Unificada Nacional de Educación Superior (sede Armenia)",
    ],
  },
  {
    ciudad: "Popayán",
    publicas: [
      "Universidad del Cauca",
      "Institución Universitaria Colegio Mayor del Cauca",
    ],
    privadas: [
      "Fundación Universitaria de Popayán",
      "Corporación Universitaria Autónoma del Cauca",
      "Corporación Universitaria Comfacauca (UNICOMFACAUCA)",
      "Universidad Cooperativa de Colombia (sede Popayán)",
      "Universidad Antonio Nariño (sede Popayán)",
      "Corporación Universitaria Remington (sede Popayán)",
      "Fundación Universitaria María Cano (sede Popayán)",
    ],
  },
  {
    ciudad: "Tunja",
    publicas: ["Universidad Pedagógica y Tecnológica de Colombia"],
    privadas: [
      "Universidad de Boyacá",
      "Universidad Santo Tomás (seccional Tunja)",
      "Fundación Universitaria Juan de Castellanos",
      "Universidad Antonio Nariño (sede Tunja)",
      "Corporación Universitaria Remington (sede Tunja)",
    ],
  },
  {
    ciudad: "Neiva",
    publicas: ["Universidad Surcolombiana"],
    privadas: [
      "Corporación Universitaria del Huila (CORHUILA)",
      "Universidad Cooperativa de Colombia (sede Neiva)",
      "Universidad Antonio Nariño (sede Neiva)",
      "Corporación Universitaria Minuto de Dios (sede Neiva)",
      "Fundación Universitaria María Cano (sede Neiva)",
      "Fundación Universitaria Navarra (UNINAVARRA)",
    ],
  },
  {
    ciudad: "Sincelejo",
    publicas: ["Universidad de Sucre"],
    privadas: [
      "Corporación Universitaria del Caribe (CECAR)",
      "Corporación Universitaria Antonio José de Sucre",
      "Corporación Universitaria de Sucre (CORPOSUCRE)",
      "Corporación Universitaria Remington (sede Sincelejo)",
      "Corporación Unificada Nacional de Educación Superior (sede Sincelejo)",
      "Fundación Universitaria Claretiana (sede Sincelejo)",
    ],
  },
  {
    ciudad: "Montería",
    publicas: ["Universidad de Córdoba"],
    privadas: [
      "Universidad del Sinú",
      "Universidad Pontificia Bolivariana (seccional Montería)",
      "Corporación Universitaria Americana (sede Montería)",
      "Corporación Universitaria Remington (sede Montería)",
      "Universidad Católica Luis Amigó (sede Montería)",
      "Universidad Cooperativa de Colombia (sede Montería)",
      "Fundación Tecnológica Antonio de Arévalo (TECNAR)",
      "Corporación Universitaria de Salud (CORSALUD)",
    ],
  },
  {
    ciudad: "Riohacha",
    publicas: ["Universidad de La Guajira"],
    privadas: [],
  },
  {
    ciudad: "Quibdó",
    publicas: ["Universidad Tecnológica del Chocó Diego Luis Córdoba"],
    privadas: [
      "Fundación Universitaria Claretiana (sede Quibdó)",
      "Universidad Cooperativa de Colombia (sede Quibdó)",
      "Universidad Antonio Nariño (sede Quibdó)",
      "Corporación Universitaria Remington (sede Quibdó)",
    ],
  },
  {
    ciudad: "Florencia",
    publicas: ["Universidad de la Amazonia"],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Florencia)",
    ],
  },
  {
    ciudad: "Yopal",
    publicas: ["Universidad Internacional del Trópico Americano (Unitrópico)"],
    privadas: [
      "Fundación Universitaria Tecnológica de Casanare",
      "Corporación Universitaria Remington (sede Yopal)",
      "Fundación Universitaria de San Gil (sede Yopal)",
      "Universidad de Boyacá (sede Yopal)",
      "Universidad de La Salle (sede Yopal)",
    ],
  },
  {
    ciudad: "San Andrés",
    publicas: ["Universidad Nacional de Colombia (sede Caribe)"],
    privadas: [],
  },
  {
    ciudad: "Valledupar",
    publicas: ["Universidad Popular del Cesar"],
    privadas: [
      "Universidad de Santander (campus Valledupar)",
      "Fundación Universitaria del Área Andina (sede Valledupar)",
      "Universidad Antonio Nariño (sede Valledupar)",
    ],
  },
  {
    ciudad: "Chía",
    publicas: ["Universidad de Cundinamarca (sede Chía)"],
    privadas: [
      "Universidad de La Sabana",
      "Corporación Universitaria Taller Cinco (sede Chía)",
    ],
  },
  {
    ciudad: "Rionegro",
    publicas: [],
    privadas: [
      "Universidad Católica de Oriente",
      "Universidad EAFIT (sede Rionegro)",
      "Corporación Universitaria Remington (sede Rionegro)",
    ],
  },
  {
    ciudad: "Bello",
    publicas: ["Politécnico Colombiano Jaime Isaza Cadavid (sede Bello)"],
    privadas: [
      "Universidad de San Buenaventura (sede Bello)",
      "Corporación Universitaria Minuto de Dios (sede Bello)",
      "Institución Universitaria Marco Fidel Suárez (IUMAFIS)",
    ],
  },
  {
    ciudad: "Envigado",
    publicas: [
      "Institución Universitaria de Envigado",
      "Escuela Superior Tecnológica de Artes Débora Arango",
    ],
    privadas: [
      "Universidad EIA",
      "Universidad CES (sede Envigado)",
    ],
  },
  {
    ciudad: "Palmira",
    publicas: [
      "Universidad Nacional de Colombia (sede Palmira)",
      "Universidad del Valle (sede Palmira)",
    ],
    privadas: [
      "Universidad Pontificia Bolivariana (sede Palmira)",
      "Universidad Santiago de Cali (sede Palmira)",
      "Universidad Antonio Nariño (sede Palmira)",
      "Corporación Universitaria Remington (sede Palmira)",
    ],
  },
  {
    ciudad: "Tuluá",
    publicas: [
      "Unidad Central del Valle del Cauca (UCEVA)",
      "Universidad del Valle (sede Tuluá)",
    ],
    privadas: ["Corporación Universitaria Remington (sede Tuluá)"],
  },
  {
    ciudad: "Buenaventura",
    publicas: [
      "Universidad del Pacífico",
      "Universidad del Valle (sede Buenaventura)",
    ],
    privadas: [
      "Universidad Antonio Nariño (sede Buenaventura)",
      "Corporación Unificada Nacional de Educación Superior (sede Buenaventura)",
    ],
  },
  {
    ciudad: "Zipaquirá",
    publicas: ["Universidad de Cundinamarca (sede Zipaquirá)"],
    privadas: [],
  },
  {
    ciudad: "Facatativá",
    publicas: ["Universidad de Cundinamarca (sede Facatativá)"],
    privadas: [
      "Fundación Universitaria Agraria de Colombia (sede Facatativá)",
    ],
  },
  {
    ciudad: "Girardot",
    publicas: ["Universidad de Cundinamarca (seccional Girardot)"],
    privadas: [
      "Universidad Piloto de Colombia (seccional Girardot)",
      "Escuela de Artes y Letras (sede Girardot)",
    ],
  },
  {
    ciudad: "Sogamoso",
    publicas: [
      "Universidad Pedagógica y Tecnológica de Colombia (seccional Sogamoso)",
    ],
    privadas: ["Corporación Universitaria Remington (sede Sogamoso)"],
  },
  {
    ciudad: "Duitama",
    publicas: [
      "Universidad Pedagógica y Tecnológica de Colombia (seccional Duitama)",
    ],
    privadas: [
      "Universidad Antonio Nariño (sede Duitama)",
      "Corporación Universitaria Remington (sede Duitama)",
      "Universidad Santo Tomás (sede Duitama)",
    ],
  },
  {
    ciudad: "Ocaña",
    publicas: [
      "Universidad Francisco de Paula Santander (seccional Ocaña)",
    ],
    privadas: [
      "Fundación de Estudios Superiores Comfanorte (sede Ocaña)",
    ],
  },
  {
    ciudad: "Pamplona",
    publicas: ["Universidad de Pamplona"],
    privadas: [],
  },
  {
    ciudad: "Ipiales",
    publicas: ["Universidad de Nariño (sede Ipiales)"],
    privadas: [
      "Corporación Universitaria Remington (sede Ipiales)",
      "Corporación Unificada Nacional de Educación Superior (sede Ipiales)",
    ],
  },
  {
    ciudad: "Mocoa",
    publicas: [],
    privadas: [
      "Fundación Universitaria Cervantes San Agustín (UNICERVANTES) (sede Mocoa)",
    ],
  },
  {
    ciudad: "Leticia",
    publicas: ["Universidad Nacional de Colombia (sede Amazonia)"],
    privadas: ["Universidad Antonio Nariño (sede Leticia)"],
  },
  {
    ciudad: "San José del Guaviare",
    publicas: ["Universidad de la Amazonia (sede Guaviare)"],
    privadas: [],
  },
  {
    ciudad: "La Paz",
    publicas: ["Universidad Nacional de Colombia (sede La Paz)"],
    privadas: [],
  },
  {
    ciudad: "Barrancabermeja",
    publicas: [
      "Universidad Industrial de Santander (sede Barrancabermeja)",
      "Unidades Tecnológicas de Santander (sede Barrancabermeja)",
    ],
    privadas: [
      "Universidad Cooperativa de Colombia (sede Barrancabermeja)",
    ],
  },
  {
    ciudad: "San Gil",
    publicas: [],
    privadas: [
      "Fundación Universitaria de San Gil",
      "Corporación Universitaria Remington (sede San Gil)",
    ],
  },
  {
    ciudad: "Socorro",
    publicas: [],
    privadas: ["Universidad Libre (seccional Socorro)"],
  },
  {
    ciudad: "Piedecuesta",
    publicas: ["Unidades Tecnológicas de Santander (sede Piedecuesta)"],
    privadas: ["Universidad Santo Tomás (sede Piedecuesta)"],
  },
  {
    ciudad: "Chiquinquirá",
    publicas: [
      "Universidad Pedagógica y Tecnológica de Colombia (seccional Chiquinquirá)",
    ],
    privadas: ["Fundación Universitaria de San Gil (sede Chiquinquirá)"],
  },
  {
    ciudad: "Fusagasugá",
    publicas: ["Universidad de Cundinamarca"],
    privadas: [],
  },
  {
    ciudad: "Soacha",
    publicas: ["Universidad de Cundinamarca (sede Soacha)"],
    privadas: ["Corporación Universitaria Minuto de Dios (sede Soacha)"],
  },
  {
    ciudad: "Ubaté",
    publicas: ["Universidad de Cundinamarca (sede Ubaté)"],
    privadas: [],
  },
  {
    ciudad: "Cajicá",
    publicas: [],
    privadas: ["Universidad Manuela Beltrán (sede Cajicá)"],
  },
  {
    ciudad: "Cartago",
    publicas: ["Universidad del Valle (sede Cartago)"],
    privadas: [
      "Universidad Cooperativa de Colombia (sede Cartago)",
      "Universidad Antonio Nariño (sede Cartago)",
    ],
  },
  {
    ciudad: "Buga",
    publicas: ["Universidad del Valle (sede Buga)"],
    privadas: [
      "Universidad Antonio Nariño (sede Buga)",
      "Corporación Universitaria Remington (sede Buga)",
    ],
  },
  {
    ciudad: "Sabaneta",
    publicas: [],
    privadas: [
      "Corporación Universitaria de Sabaneta J. E. Valderrama",
      "CEIPA",
      "Fundación Universitaria San Martín (sede Sabaneta)",
      "Universidad CES (sede Sabaneta)",
    ],
  },
  {
    ciudad: "Copacabana",
    publicas: ["Tecnológico de Antioquia (sede Copacabana)"],
    privadas: [],
  },
  {
    ciudad: "Itagüí",
    publicas: ["Tecnológico de Antioquia (sede Itagüí)"],
    privadas: [],
  },
  {
    ciudad: "Caldas",
    publicas: [],
    privadas: ["Corporación Universitaria Lasallista"],
  },
  {
    ciudad: "Apartadó",
    publicas: ["Universidad de Antioquia (sede Urabá)"],
    privadas: [
      "Universidad Cooperativa de Colombia (sede Apartadó)",
      "Universidad CES (sede Apartadó)",
      "Corporación Universitaria Remington (sede Apartadó)",
      "Fundación Universitaria Católica Luis Amigó (sede Apartadó)",
    ],
  },
  {
    ciudad: "Santa Rosa de Cabal",
    publicas: [],
    privadas: ["Corporación Universitaria Santa Rosa de Cabal (UNISARC)"],
  },
  {
    ciudad: "La Dorada",
    publicas: [],
    privadas: [
      "Corporación de Educación del Norte del Tolima (COREDUCACION)",
    ],
  },
  {
    ciudad: "Honda",
    publicas: [],
    privadas: [
      "Corporación de Educación del Norte del Tolima (sede Honda)",
    ],
  },
  {
    ciudad: "Espinal",
    publicas: [],
    privadas: [
      "Fundación Universitaria del Espinal (FUNDES)",
      "Universidad Cooperativa de Colombia (sede Espinal)",
      "Fundación de Estudios Superiores Monseñor Abraham Escudero Montoya",
    ],
  },
  {
    ciudad: "Pitalito",
    publicas: [],
    privadas: ["Corporación Universitaria del Huila (sede Pitalito)"],
  },
  {
    ciudad: "Puerto Colombia",
    publicas: ["Universidad del Atlántico (sede Puerto Colombia)"],
    privadas: ["Fundación Universitaria San Martín (sede Puerto Colombia)"],
  },
  {
    ciudad: "Soledad",
    publicas: ["Institución Universitaria ITSA"],
    privadas: [],
  },
  {
    ciudad: "Aguachica",
    publicas: ["Universidad Popular del Cesar (seccional Aguachica)"],
    privadas: [],
  },
  {
    ciudad: "Bosconia",
    publicas: [],
    privadas: ["Fundación Universitaria Claretiana (sede Bosconia)"],
  },
  {
    ciudad: "Uribia",
    publicas: [],
    privadas: ["Fundación Universitaria Claretiana (sede Uribia)"],
  },
  {
    ciudad: "Tierralta",
    publicas: [],
    privadas: ["Corporación Universidad del Sinú (sede Tierralta)"],
  },
  {
    ciudad: "Miranda",
    publicas: [],
    privadas: ["Universidad Cooperativa de Colombia (sede Miranda)"],
  },
  {
    ciudad: "Vijes",
    publicas: [],
    privadas: ["Universidad Cooperativa de Colombia (sede Vijes)"],
  },
  {
    ciudad: "Granada",
    publicas: [],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Granada)",
    ],
  },
  {
    ciudad: "Arauca",
    publicas: ["Universidad Nacional de Colombia (sede Orinoquía)"],
    privadas: [
      "Universidad Cooperativa de Colombia (sede Arauca)",
      "Corporación Universitaria Remington (sede Arauca)",
    ],
  },
  {
    ciudad: "Tumaco",
    publicas: [
      "Universidad Nacional de Colombia (sede Tumaco)",
      "Universidad de Nariño (sede Tumaco)",
    ],
    privadas: ["Corporación Universitaria Remington (sede Tumaco)"],
  },
  {
    ciudad: "Circasia",
    publicas: [],
    privadas: ["Universidad Antonio Nariño (sede Circasia)"],
  },
  {
    ciudad: "Magangué",
    publicas: [],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Magangué)",
    ],
  },
];

export const CIUDADES = UNIVERSIDADES.map((u) => u.ciudad);
