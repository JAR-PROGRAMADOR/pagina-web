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
    ciudad: "Aguachica",
    publicas: [
      "Universidad Popular del Cesar (seccional Aguachica)",
    ],
    privadas: [],
  },
  {
    ciudad: "Apartadó",
    publicas: [
      "Universidad de Antioquia (sede Urabá)",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Apartadó)",
      "Fundación Universitaria Católica Luis Amigó (sede Apartadó)",
      "Universidad CES (sede Apartadó)",
      "Universidad Cooperativa de Colombia (sede Apartadó)",
    ],
  },
  {
    ciudad: "Arauca",
    publicas: [
      "Universidad Nacional de Colombia (sede Orinoquía)",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Arauca)",
      "Universidad Cooperativa de Colombia (sede Arauca)",
    ],
  },
  {
    ciudad: "Armenia",
    publicas: [
      "Universidad del Quindío",
    ],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Armenia)",
      "Corporación Universitaria Remington (sede Armenia)",
      "Universidad Antonio Nariño (sede Armenia)",
      "Universidad de San Buenaventura (sede Armenia)",
      "Universidad La Gran Colombia (seccional Armenia)",
    ],
  },
  {
    ciudad: "Barrancabermeja",
    publicas: [
      "Unidades Tecnológicas de Santander (sede Barrancabermeja)",
      "Universidad Industrial de Santander (sede Barrancabermeja)",
    ],
    privadas: [
      "Universidad Cooperativa de Colombia (sede Barrancabermeja)",
    ],
  },
  {
    ciudad: "Barranquilla",
    publicas: [
      "Universidad del Atlántico",
    ],
    privadas: [
      "Corporación Universitaria Americana",
      "Corporación Universitaria Latinoamericana (CUL)",
      "Fundación Universitaria San Martín (sede Barranquilla)",
      "Universidad Autónoma del Caribe",
      "Universidad de la Costa (CUC)",
      "Universidad del Norte",
      "Universidad Libre (seccional Barranquilla)",
      "Universidad Metropolitana",
      "Universidad Simón Bolívar",
    ],
  },
  {
    ciudad: "Bello",
    publicas: [
      "Politécnico Colombiano Jaime Isaza Cadavid (sede Bello)",
    ],
    privadas: [
      "Corporación Universitaria Minuto de Dios (sede Bello)",
      "Institución Universitaria Marco Fidel Suárez (IUMAFIS)",
      "Universidad de San Buenaventura (sede Bello)",
    ],
  },
  {
    ciudad: "Bogotá",
    publicas: [
      "Escuela Superior de Administración Pública (ESAP)",
      "Escuela Tecnológica Instituto Técnico Central",
      "Universidad Colegio Mayor de Cundinamarca",
      "Universidad Distrital Francisco José de Caldas",
      "Universidad Militar Nueva Granada",
      "Universidad Nacional Abierta y a Distancia (UNAD) (a distancia)",
      "Universidad Nacional de Colombia",
      "Universidad Pedagógica Nacional",
    ],
    privadas: [
      "Colegio de Estudios Superiores de Administración (CESA)",
      "Corporación Unificada Nacional de Educación Superior (CUN)",
      "Corporación Universitaria Iberoamericana",
      "Corporación Universitaria Minuto de Dios (UNIMINUTO)",
      "Corporación Universitaria Remington (sede Bogotá)",
      "Corporación Universitaria Republicana",
      "Corporación Universitaria Taller Cinco",
      "Corporación Universitaria UNITEC",
      "Escuela Colombiana de Carreras Industriales (ECCI)",
      "Escuela Colombiana de Ingeniería Julio Garavito",
      "Escuela de Artes y Letras",
      "Fundación Universitaria Agraria de Colombia (Uniagraria)",
      "Fundación Universitaria Agustiniana (Uniagustiniana)",
      "Fundación Universitaria Cafam",
      "Fundación Universitaria Compensar",
      "Fundación Universitaria de Ciencias de la Salud (FUCS)",
      "Fundación Universitaria del Área Andina (sede Bogotá)",
      "Fundación Universitaria Horizonte",
      "Fundación Universitaria INPAHU",
      "Fundación Universitaria Juan N. Corpas",
      "Fundación Universitaria Konrad Lorenz",
      "Fundación Universitaria Los Libertadores",
      "Fundación Universitaria San Martín (sede Bogotá)",
      "Fundación Universitaria San Mateo",
      "Fundación Universitaria UNICOC (Colegios de Colombia)",
      "Institución Universitaria de Colombia (Universitaria de Colombia)",
      "Politécnico Grancolombiano",
      "Pontificia Universidad Javeriana",
      "Universidad Antonio Nariño",
      "Universidad Autónoma de Colombia",
      "Universidad Católica de Colombia",
      "Universidad Central",
      "Universidad CES (sede Bogotá)",
      "Universidad Cooperativa de Colombia (sede Bogotá)",
      "Universidad de América",
      "Universidad de Bogotá Jorge Tadeo Lozano",
      "Universidad de Ciencias Aplicadas y Ambientales (UDCA)",
      "Universidad de La Salle",
      "Universidad de los Andes",
      "Universidad de San Buenaventura (sede Bogotá)",
      "Universidad de Santander (sede Bogotá)",
      "Universidad del Rosario",
      "Universidad del Sinú (sede Bogotá)",
      "Universidad EAFIT (sede Bogotá)",
      "Universidad EAN",
      "Universidad El Bosque",
      "Universidad Externado de Colombia",
      "Universidad La Gran Colombia",
      "Universidad Libre",
      "Universidad Manuela Beltrán",
      "Universidad Piloto de Colombia",
      "Universidad Pontificia Bolivariana (sede Bogotá)",
      "Universidad Santo Tomás",
      "Universidad Sergio Arboleda",
    ],
  },
  {
    ciudad: "Bosconia",
    publicas: [],
    privadas: [
      "Fundación Universitaria Claretiana (sede Bosconia)",
    ],
  },
  {
    ciudad: "Bucaramanga",
    publicas: [
      "Unidades Tecnológicas de Santander (UTS)",
      "Universidad Industrial de Santander",
    ],
    privadas: [
      "Corporación Universitaria Minuto de Dios (sede Bucaramanga)",
      "Fundación Universitaria Comfenalco Santander",
      "Fundación Universitaria de San Gil (sede Bucaramanga)",
      "Universidad Antonio Nariño (sede Bucaramanga)",
      "Universidad Autónoma de Bucaramanga (UNAB)",
      "Universidad Cooperativa de Colombia (sede Bucaramanga)",
      "Universidad de Santander (UDES)",
      "Universidad Manuela Beltrán (sede Bucaramanga)",
      "Universidad Pontificia Bolivariana (seccional Bucaramanga)",
      "Universidad Santo Tomás (seccional Bucaramanga)",
    ],
  },
  {
    ciudad: "Buenaventura",
    publicas: [
      "Universidad del Pacífico",
      "Universidad del Valle (sede Buenaventura)",
    ],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Buenaventura)",
      "Universidad Antonio Nariño (sede Buenaventura)",
    ],
  },
  {
    ciudad: "Buga",
    publicas: [
      "Universidad del Valle (sede Buga)",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Buga)",
      "Universidad Antonio Nariño (sede Buga)",
    ],
  },
  {
    ciudad: "Cajicá",
    publicas: [],
    privadas: [
      "Universidad Manuela Beltrán (sede Cajicá)",
    ],
  },
  {
    ciudad: "Caldas",
    publicas: [],
    privadas: [
      "Corporación Universitaria Lasallista",
    ],
  },
  {
    ciudad: "Cali",
    publicas: [
      "Institución Universitaria Antonio José Camacho (UNIAJC)",
      "Universidad del Valle",
    ],
    privadas: [
      "Centro Colombiano de Estudios Profesionales (FCECEP)",
      "Corporación Universitaria Centro Superior (UNICUCES)",
      "Corporación Universitaria Iberoamericana (sede Cali)",
      "Corporación Universitaria Remington (sede Cali)",
      "Fundación Academia de Dibujo Profesional",
      "Fundación Tecnológica Autónoma del Pacífico",
      "Fundación Universitaria Católica Lumen Gentium",
      "Fundación Universitaria San Martín (sede Cali)",
      "Pontificia Universidad Javeriana (sede Cali)",
      "Universidad Antonio Nariño (sede Cali)",
      "Universidad Autónoma de Occidente",
      "Universidad Cooperativa de Colombia (sede Cali)",
      "Universidad de San Buenaventura (sede Cali)",
      "Universidad Icesi",
      "Universidad Libre (seccional Cali)",
      "Universidad Santiago de Cali",
    ],
  },
  {
    ciudad: "Cartagena",
    publicas: [
      "Universidad de Cartagena",
    ],
    privadas: [
      "Corporación Universitaria Rafael Núñez",
      "Fundación Universitaria Colombo Internacional (UNICOLOMBO)",
      "Fundación Universitaria San Martín (sede Cartagena)",
      "Fundación Universitaria Tecnológico Comfenalco",
      "Universidad Antonio Nariño (sede Cartagena)",
      "Universidad de San Buenaventura (sede Cartagena)",
      "Universidad del Sinú (sede Cartagena)",
      "Universidad Libre (seccional Cartagena)",
      "Universidad Tecnológica de Bolívar",
    ],
  },
  {
    ciudad: "Cartago",
    publicas: [
      "Universidad del Valle (sede Cartago)",
    ],
    privadas: [
      "Universidad Antonio Nariño (sede Cartago)",
      "Universidad Cooperativa de Colombia (sede Cartago)",
    ],
  },
  {
    ciudad: "Chía",
    publicas: [
      "Universidad de Cundinamarca (sede Chía)",
    ],
    privadas: [
      "Corporación Universitaria Taller Cinco (sede Chía)",
      "Universidad de La Sabana",
    ],
  },
  {
    ciudad: "Chiquinquirá",
    publicas: [
      "Universidad Pedagógica y Tecnológica de Colombia (seccional Chiquinquirá)",
    ],
    privadas: [
      "Fundación Universitaria de San Gil (sede Chiquinquirá)",
    ],
  },
  {
    ciudad: "Circasia",
    publicas: [],
    privadas: [
      "Universidad Antonio Nariño (sede Circasia)",
    ],
  },
  {
    ciudad: "Copacabana",
    publicas: [
      "Tecnológico de Antioquia (sede Copacabana)",
    ],
    privadas: [],
  },
  {
    ciudad: "Cúcuta",
    publicas: [
      "Universidad de Pamplona (sede Cúcuta)",
      "Universidad Francisco de Paula Santander",
    ],
    privadas: [
      "Corporación Universitaria Minuto de Dios (sede Cúcuta)",
      "Corporación Universitaria Remington (sede Cúcuta)",
      "Fundación de Estudios Superiores Comfanorte (FESC)",
      "Universidad Antonio Nariño (sede Cúcuta)",
      "Universidad de Santander (sede Cúcuta)",
      "Universidad Libre (seccional Cúcuta)",
      "Universidad Simón Bolívar (sede Cúcuta)",
    ],
  },
  {
    ciudad: "Duitama",
    publicas: [
      "Universidad Pedagógica y Tecnológica de Colombia (seccional Duitama)",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Duitama)",
      "Universidad Antonio Nariño (sede Duitama)",
      "Universidad Santo Tomás (sede Duitama)",
    ],
  },
  {
    ciudad: "Envigado",
    publicas: [
      "Escuela Superior Tecnológica de Artes Débora Arango",
      "Institución Universitaria de Envigado",
    ],
    privadas: [
      "Universidad CES (sede Envigado)",
      "Universidad EIA",
    ],
  },
  {
    ciudad: "Espinal",
    publicas: [],
    privadas: [
      "Fundación de Estudios Superiores Monseñor Abraham Escudero Montoya",
      "Fundación Universitaria del Espinal (FUNDES)",
      "Universidad Cooperativa de Colombia (sede Espinal)",
    ],
  },
  {
    ciudad: "Facatativá",
    publicas: [
      "Universidad de Cundinamarca (sede Facatativá)",
    ],
    privadas: [
      "Fundación Universitaria Agraria de Colombia (sede Facatativá)",
    ],
  },
  {
    ciudad: "Florencia",
    publicas: [
      "Universidad de la Amazonia",
    ],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Florencia)",
    ],
  },
  {
    ciudad: "Fusagasugá",
    publicas: [
      "Universidad de Cundinamarca",
    ],
    privadas: [],
  },
  {
    ciudad: "Girardot",
    publicas: [
      "Universidad de Cundinamarca (seccional Girardot)",
    ],
    privadas: [
      "Escuela de Artes y Letras (sede Girardot)",
      "Universidad Piloto de Colombia (seccional Girardot)",
    ],
  },
  {
    ciudad: "Granada",
    publicas: [],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Granada)",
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
    ciudad: "Ibagué",
    publicas: [
      "Universidad del Tolima",
    ],
    privadas: [
      "Corporación Universitaria Minuto de Dios (sede Ibagué)",
      "Corporación Universitaria Remington (sede Ibagué)",
      "Universidad Antonio Nariño (sede Ibagué)",
      "Universidad Cooperativa de Colombia (sede Ibagué)",
      "Universidad de Ibagué",
    ],
  },
  {
    ciudad: "Ipiales",
    publicas: [
      "Universidad de Nariño (sede Ipiales)",
    ],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Ipiales)",
      "Corporación Universitaria Remington (sede Ipiales)",
    ],
  },
  {
    ciudad: "Itagüí",
    publicas: [
      "Tecnológico de Antioquia (sede Itagüí)",
    ],
    privadas: [],
  },
  {
    ciudad: "La Dorada",
    publicas: [],
    privadas: [
      "Corporación de Educación del Norte del Tolima (COREDUCACION)",
    ],
  },
  {
    ciudad: "La Paz",
    publicas: [
      "Universidad Nacional de Colombia (sede La Paz)",
    ],
    privadas: [],
  },
  {
    ciudad: "Leticia",
    publicas: [
      "Universidad Nacional de Colombia (sede Amazonia)",
    ],
    privadas: [
      "Universidad Antonio Nariño (sede Leticia)",
    ],
  },
  {
    ciudad: "Magangué",
    publicas: [],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Magangué)",
    ],
  },
  {
    ciudad: "Manizales",
    publicas: [
      "Universidad de Caldas",
      "Universidad Nacional de Colombia (sede Manizales)",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Manizales)",
      "Universidad Antonio Nariño (sede Manizales)",
      "Universidad Autónoma de Manizales",
      "Universidad Católica de Manizales",
      "Universidad Católica Luis Amigó (sede Manizales)",
      "Universidad de Manizales",
    ],
  },
  {
    ciudad: "Medellín",
    publicas: [
      "Colegio Mayor de Antioquia",
      "Instituto Tecnológico Metropolitano (ITM)",
      "Politécnico Colombiano Jaime Isaza Cadavid",
      "Tecnológico de Antioquia (Institución Universitaria)",
      "Universidad de Antioquia",
      "Universidad Nacional de Colombia (sede Medellín)",
    ],
    privadas: [
      "Corporación Academia Superior de Artes",
      "Corporación de Estudios Superiores Salamandra",
      "Corporación Universitaria Adventista (UNAC)",
      "Corporación Universitaria Americana (sede Medellín)",
      "Corporación Universitaria de Ciencia y Tecnología de Colombia",
      "Corporación Universitaria Minuto de Dios (sede Medellín)",
      "Corporación Universitaria Remington",
      "Escuela Colombiana de Carreras Industriales (ECCI) (sede Medellín)",
      "Fundación Universitaria María Cano",
      "Institución Universitaria Salazar y Herrera",
      "Universidad Antonio Nariño (sede Medellín)",
      "Universidad Autónoma Latinoamericana (UNAULA)",
      "Universidad Católica Luis Amigó",
      "Universidad CES",
      "Universidad Cooperativa de Colombia (sede Medellín)",
      "Universidad de Medellín",
      "Universidad de San Buenaventura (sede Medellín)",
      "Universidad EAFIT",
      "Universidad Pontificia Bolivariana",
    ],
  },
  {
    ciudad: "Miranda",
    publicas: [],
    privadas: [
      "Universidad Cooperativa de Colombia (sede Miranda)",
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
    ciudad: "Montería",
    publicas: [
      "Universidad de Córdoba",
    ],
    privadas: [
      "Corporación Universitaria Americana (sede Montería)",
      "Corporación Universitaria de Salud (CORSALUD)",
      "Corporación Universitaria Remington (sede Montería)",
      "Fundación Tecnológica Antonio de Arévalo (TECNAR)",
      "Universidad Católica Luis Amigó (sede Montería)",
      "Universidad Cooperativa de Colombia (sede Montería)",
      "Universidad del Sinú",
      "Universidad Pontificia Bolivariana (seccional Montería)",
    ],
  },
  {
    ciudad: "Neiva",
    publicas: [
      "Universidad Surcolombiana",
    ],
    privadas: [
      "Corporación Universitaria del Huila (CORHUILA)",
      "Corporación Universitaria Minuto de Dios (sede Neiva)",
      "Fundación Universitaria María Cano (sede Neiva)",
      "Fundación Universitaria Navarra (UNINAVARRA)",
      "Universidad Antonio Nariño (sede Neiva)",
      "Universidad Cooperativa de Colombia (sede Neiva)",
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
    ciudad: "Palmira",
    publicas: [
      "Universidad del Valle (sede Palmira)",
      "Universidad Nacional de Colombia (sede Palmira)",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Palmira)",
      "Universidad Antonio Nariño (sede Palmira)",
      "Universidad Pontificia Bolivariana (sede Palmira)",
      "Universidad Santiago de Cali (sede Palmira)",
    ],
  },
  {
    ciudad: "Pamplona",
    publicas: [
      "Universidad de Pamplona",
    ],
    privadas: [],
  },
  {
    ciudad: "Pasto",
    publicas: [
      "Universidad de Nariño",
    ],
    privadas: [
      "Corporación Universitaria Autónoma de Nariño (AUNAR)",
      "Corporación Universitaria Remington (sede Pasto)",
      "Fundación Universitaria San Martín (sede Pasto)",
      "Institución Universitaria Centro de Estudios Superiores María Goretti",
      "Institución Universitaria CESMAG",
      "Universidad Antonio Nariño (sede Pasto)",
      "Universidad Cooperativa de Colombia (sede Pasto)",
      "Universidad Mariana",
    ],
  },
  {
    ciudad: "Pereira",
    publicas: [
      "Universidad Tecnológica de Pereira",
    ],
    privadas: [
      "Corporación Instituto de Administración y Finanzas (CIAF)",
      "Corporación Universitaria Remington (sede Pereira)",
      "Fundación Colombo Germana (sede Pereira)",
      "Fundación Universitaria Comfamiliar Risaralda",
      "Fundación Universitaria del Área Andina (sede Pereira)",
      "Universidad Antonio Nariño (sede Pereira)",
      "Universidad Autónoma de las Américas (sede Pereira)",
      "Universidad Católica de Pereira",
      "Universidad Cooperativa de Colombia (sede Pereira)",
      "Universidad EAFIT (sede Pereira)",
      "Universidad Libre (seccional Pereira)",
    ],
  },
  {
    ciudad: "Piedecuesta",
    publicas: [
      "Unidades Tecnológicas de Santander (sede Piedecuesta)",
    ],
    privadas: [
      "Universidad Santo Tomás (sede Piedecuesta)",
    ],
  },
  {
    ciudad: "Pitalito",
    publicas: [],
    privadas: [
      "Corporación Universitaria del Huila (sede Pitalito)",
    ],
  },
  {
    ciudad: "Popayán",
    publicas: [
      "Institución Universitaria Colegio Mayor del Cauca",
      "Universidad del Cauca",
    ],
    privadas: [
      "Corporación Universitaria Autónoma del Cauca",
      "Corporación Universitaria Comfacauca (UNICOMFACAUCA)",
      "Corporación Universitaria Remington (sede Popayán)",
      "Fundación Universitaria de Popayán",
      "Fundación Universitaria María Cano (sede Popayán)",
      "Universidad Antonio Nariño (sede Popayán)",
      "Universidad Cooperativa de Colombia (sede Popayán)",
    ],
  },
  {
    ciudad: "Puerto Colombia",
    publicas: [
      "Universidad del Atlántico (sede Puerto Colombia)",
    ],
    privadas: [
      "Fundación Universitaria San Martín (sede Puerto Colombia)",
    ],
  },
  {
    ciudad: "Quibdó",
    publicas: [
      "Universidad Tecnológica del Chocó Diego Luis Córdoba",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Quibdó)",
      "Fundación Universitaria Claretiana (sede Quibdó)",
      "Universidad Antonio Nariño (sede Quibdó)",
      "Universidad Cooperativa de Colombia (sede Quibdó)",
    ],
  },
  {
    ciudad: "Riohacha",
    publicas: [
      "Universidad de La Guajira",
    ],
    privadas: [],
  },
  {
    ciudad: "Rionegro",
    publicas: [],
    privadas: [
      "Corporación Universitaria Remington (sede Rionegro)",
      "Universidad Católica de Oriente",
      "Universidad EAFIT (sede Rionegro)",
    ],
  },
  {
    ciudad: "Sabaneta",
    publicas: [],
    privadas: [
      "CEIPA",
      "Corporación Universitaria de Sabaneta J. E. Valderrama",
      "Fundación Universitaria San Martín (sede Sabaneta)",
      "Universidad CES (sede Sabaneta)",
    ],
  },
  {
    ciudad: "San Andrés",
    publicas: [
      "Universidad Nacional de Colombia (sede Caribe)",
    ],
    privadas: [],
  },
  {
    ciudad: "San Gil",
    publicas: [],
    privadas: [
      "Corporación Universitaria Remington (sede San Gil)",
      "Fundación Universitaria de San Gil",
    ],
  },
  {
    ciudad: "San José del Guaviare",
    publicas: [
      "Universidad de la Amazonia (sede Guaviare)",
    ],
    privadas: [],
  },
  {
    ciudad: "Santa Marta",
    publicas: [
      "Institución Universitaria de Santa Marta (USM)",
      "Universidad del Magdalena",
    ],
    privadas: [
      "Universidad Antonio Nariño (sede Santa Marta)",
      "Universidad Cooperativa de Colombia (sede Santa Marta)",
      "Universidad de Bogotá Jorge Tadeo Lozano (sede Santa Marta)",
      "Universidad del Norte (sede Santa Marta)",
      "Universidad Sergio Arboleda (sede Santa Marta)",
    ],
  },
  {
    ciudad: "Santa Rosa de Cabal",
    publicas: [],
    privadas: [
      "Corporación Universitaria Santa Rosa de Cabal (UNISARC)",
    ],
  },
  {
    ciudad: "Sincelejo",
    publicas: [
      "Universidad de Sucre",
    ],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Sincelejo)",
      "Corporación Universitaria Antonio José de Sucre",
      "Corporación Universitaria de Sucre (CORPOSUCRE)",
      "Corporación Universitaria del Caribe (CECAR)",
      "Corporación Universitaria Remington (sede Sincelejo)",
      "Fundación Universitaria Claretiana (sede Sincelejo)",
    ],
  },
  {
    ciudad: "Soacha",
    publicas: [
      "Universidad de Cundinamarca (sede Soacha)",
    ],
    privadas: [
      "Corporación Universitaria Minuto de Dios (sede Soacha)",
    ],
  },
  {
    ciudad: "Socorro",
    publicas: [],
    privadas: [
      "Universidad Libre (seccional Socorro)",
    ],
  },
  {
    ciudad: "Sogamoso",
    publicas: [
      "Universidad Pedagógica y Tecnológica de Colombia (seccional Sogamoso)",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Sogamoso)",
    ],
  },
  {
    ciudad: "Soledad",
    publicas: [
      "Institución Universitaria ITSA",
    ],
    privadas: [],
  },
  {
    ciudad: "Tierralta",
    publicas: [],
    privadas: [
      "Corporación Universidad del Sinú (sede Tierralta)",
    ],
  },
  {
    ciudad: "Tuluá",
    publicas: [
      "Unidad Central del Valle del Cauca (UCEVA)",
      "Universidad del Valle (sede Tuluá)",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Tuluá)",
    ],
  },
  {
    ciudad: "Tumaco",
    publicas: [
      "Universidad de Nariño (sede Tumaco)",
      "Universidad Nacional de Colombia (sede Tumaco)",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Tumaco)",
    ],
  },
  {
    ciudad: "Tunja",
    publicas: [
      "Universidad Pedagógica y Tecnológica de Colombia",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Tunja)",
      "Fundación Universitaria Juan de Castellanos",
      "Universidad Antonio Nariño (sede Tunja)",
      "Universidad de Boyacá",
      "Universidad Santo Tomás (seccional Tunja)",
    ],
  },
  {
    ciudad: "Ubaté",
    publicas: [
      "Universidad de Cundinamarca (sede Ubaté)",
    ],
    privadas: [],
  },
  {
    ciudad: "Uribia",
    publicas: [],
    privadas: [
      "Fundación Universitaria Claretiana (sede Uribia)",
    ],
  },
  {
    ciudad: "Valledupar",
    publicas: [
      "Universidad Popular del Cesar",
    ],
    privadas: [
      "Fundación Universitaria del Área Andina (sede Valledupar)",
      "Universidad Antonio Nariño (sede Valledupar)",
      "Universidad de Santander (campus Valledupar)",
    ],
  },
  {
    ciudad: "Vijes",
    publicas: [],
    privadas: [
      "Universidad Cooperativa de Colombia (sede Vijes)",
    ],
  },
  {
    ciudad: "Villavicencio",
    publicas: [
      "Universidad de los Llanos",
    ],
    privadas: [
      "Corporación Unificada Nacional de Educación Superior (sede Villavicencio)",
      "Corporación Universitaria Autónoma de Nariño (sede Villavicencio)",
      "Corporación Universitaria del Meta (UNIMETA)",
      "Corporación Universitaria Minuto de Dios (sede Villavicencio)",
      "Fundación Universitaria CIDCA",
      "Universidad Antonio Nariño (sede Villavicencio)",
      "Universidad Cooperativa de Colombia (sede Villavicencio)",
      "Universidad Santo Tomás (sede Villavicencio)",
    ],
  },
  {
    ciudad: "Yopal",
    publicas: [
      "Universidad Internacional del Trópico Americano (Unitrópico)",
    ],
    privadas: [
      "Corporación Universitaria Remington (sede Yopal)",
      "Fundación Universitaria de San Gil (sede Yopal)",
      "Fundación Universitaria Tecnológica de Casanare",
      "Universidad de Boyacá (sede Yopal)",
      "Universidad de La Salle (sede Yopal)",
    ],
  },
  {
    ciudad: "Zipaquirá",
    publicas: [
      "Universidad de Cundinamarca (sede Zipaquirá)",
    ],
    privadas: [],
  },
];

export const CIUDADES = UNIVERSIDADES.map((u) => u.ciudad);
