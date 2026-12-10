// Calendario de inscripciones y admisión 2027-1 — universidades públicas
// (ver ~/workspace/investigacion-calendario.md, 1 dic 2026).
// Las fechas de inscripción de casi todas las universidades son en
// 2026 (el periodo académico es 2027-1). Ninguna fecha fue inventada.
// "verificacion" marca el nivel: "oficial" = página oficial de la
// universidad; "prensa" = medios que citan el cronograma oficial;
// "redes" = solo redes sociales, pendiente de confirmar.
// "apertura"/"cierre" son fechas ISO para que la página calcule en vivo
// si la inscripción está abierta y cuántos días faltan (ver src/lib/alertas.ts).
// Magdalena y Pamplona no publicaron fecha de apertura: solo tienen cierre.

export type Verificacion = "oficial" | "prensa" | "redes";

export interface EntradaCalendario {
  universidad: string;
  periodo: string;
  inscripciones: string;
  examen: string;
  admitidos: string;
  /** Costo del PIN o de la inscripción, cuando se verificó. */
  costo?: string;
  url: string;
  verificacion: Verificacion;
  /** Primera fecha de inscripción, ISO "YYYY-MM-DD". Ausente si no se publicó. */
  apertura?: string;
  /** Última fecha de inscripción (última oportunidad), ISO "YYYY-MM-DD". */
  cierre?: string;
  nota?: string;
  nota_en?: string;
  nota_fr?: string;
}

export const CALENDARIO: EntradaCalendario[] = [
  {
    universidad: "Universidad Nacional de Colombia (UNAL)",
    periodo: "2027-1",
    apertura: "2026-07-06",
    cierre: "2026-08-24",    inscripciones: "6 jul – 24 ago 2026",
    examen: "20 sep 2026",
    admitidos: "9 oct 2026",
    costo: "$175.000 (PIN)",
    url: "https://admisiones.unal.edu.co",
    verificacion: "prensa",
    nota: "Fechas verificadas en 5 medios que citan el cronograma de la Dirección Nacional de Admisiones; la página oficial no se abrió directamente en esta consulta. En esta convocatoria, los aspirantes PEAMA y PAET de las sedes de presencia nacional no presentan prueba de admisión.",
    "nota_en": "Dates verified in 5 outlets citing the schedule of the Dirección Nacional de Admisiones; the official page did not open directly in this check. In this call, PEAMA and PAET applicants from the national-presence campuses do not take an admission test.",
    "nota_fr": "Dates vérifiées dans 5 médias citant le calendrier de la Dirección Nacional de Admisiones ; la page officielle ne s'est pas ouverte directement lors de cette consultation. Pour cet appel, les candidats PEAMA et PAET des campus de présence nationale ne passent pas d'épreuve d'admission.",
  },
  {
    universidad: "Universidad de Antioquia (UdeA)",
    periodo: "2027-1",
    apertura: "2026-08-14",
    cierre: "2026-09-18",    inscripciones: "14 ago – 18 sep 2026",
    examen: "26 y 27 oct 2026",
    admitidos: "11 nov 2026",
    costo: "$90.800 Medellín / $28.200 regiones",
    url: "https://www.udea.edu.co/wps/portal/udea/web/inicio/udea-noticias/udea-noticia/Contenido/asNoticias/Sociedad/admision-20271",
    verificacion: "oficial",
    nota: "7.505 cupos en 96 programas (4.032 Medellín, 3.473 regionales).",
    "nota_en": "7.505 places in 96 programs (4.032 Medellín, 3.473 regional).",
    "nota_fr": "7.505 places dans 96 programmes (4.032 Medellín, 3.473 régionaux).",
  },
  {
    universidad: "Universidad del Valle (Univalle)",
    periodo: "2027-1",
    apertura: "2026-09-23",
    cierre: "2026-11-18",    inscripciones: "Cali: 23 sep – 10 nov 2026; regionales: 23 sep – 18 nov 2026",
    examen: "Pruebas específicas: Cali 17–19 nov; regionales 23–24 nov 2026",
    admitidos: "Cali: 25 nov 2026; regionales: 1 dic 2026",
    costo: "12 % del SMMLV",
    url: "https://admisiones.univalle.edu.co",
    verificacion: "oficial",
  },
  {
    universidad: "Universidad Industrial de Santander (UIS) — presencial Bucaramanga",
    periodo: "2027-1",
    apertura: "2026-09-23",
    cierre: "2026-11-12",    inscripciones: "Pago 23 sep – 10 nov; registro web 24 sep – 12 nov 2026",
    examen: "Solo Música: 17 nov 2026",
    admitidos: "25 nov 2026",
    url: "https://www.inscripciones.uis.edu.co",
    verificacion: "oficial",
  },
  {
    universidad: "Universidad Industrial de Santander (UIS) — IPRED, a distancia y virtual",
    periodo: "2027-1",
    apertura: "2026-09-29",
    cierre: "2026-12-10",    inscripciones: "Pago hasta 7 dic; registro web hasta 10 dic 2026",
    examen: "No aplica (admisión por ICFES)",
    admitidos: "16 dic 2026",
    url: "https://www.inscripciones.uis.edu.co",
    verificacion: "oficial",
  },
  {
    universidad: "Universidad Tecnológica de Pereira (UTP)",
    periodo: "2027-1",
    apertura: "2026-10-08",
    cierre: "2026-11-11",    inscripciones: "8 oct – 11 nov 2026",
    examen: "Solo Música y Artes Visuales: 12–13 nov 2026",
    admitidos: "23 nov 2026",
    costo: "PIN gratuito",
    url: "https://registro.utp.edu.co/calendario-vigente/calendario-inscripciones-primer-semestre-de-2027/",
    verificacion: "oficial",
    nota: "Matrícula financiera: 1 al 15 de diciembre de 2026. Inicio de clases: 1 de febrero de 2027.",
    "nota_en": "Tuition payment: 1 to 15 December 2026. Classes start: 1 February 2027.",
    "nota_fr": "Paiement des frais : du 1er au 15 décembre 2026. Début des cours : 1er février 2027.",
  },
  {
    universidad: "Universidad Distrital Francisco José de Caldas",
    periodo: "2027-1",
    apertura: "2026-09-16",
    cierre: "2026-11-04",    inscripciones: "Prerregistro y pago 16 sep – 3 nov; inscripción en línea 17 sep – 4 nov 2026",
    examen: "No aplica (admisión por ponderado ICFES)",
    admitidos: "Opción 1: 22 nov 2026; opcionados: 7 dic 2026",
    costo: "$175.092 (PIN)",
    url: "https://www.udistrital.edu.co/admisiones/index.php/instructivo/primer-semestre/proceso",
    verificacion: "oficial",
    nota: "Inicio de clases: 29 de enero de 2027.",
    "nota_en": "Classes start: 29 January 2027.",
    "nota_fr": "Début des cours : 29 janvier 2027.",
  },
  {
    universidad: "Universidad de Cartagena (Unicartagena)",
    periodo: "2027-1",
    apertura: "2026-09-01",
    cierre: "2026-11-06",    inscripciones: "Pago PIN 1 sep – 5 nov; inscripción web hasta 6 nov 2026",
    examen: "No aplica (admisión por ICFES)",
    admitidos: "23 nov 2026",
    costo: "$205.046 (PIN)",
    url: "https://unicartagena.edu.co/estudia-con-nosotros/convocatorias/convocatoria-pregrado-presencial",
    verificacion: "oficial",
    nota: "Una publicación en redes sociales del 6 de noviembre de 2026 afirma una ampliación (PIN hasta el 17 nov, inscripciones hasta el 18 nov, resultados 30 nov), pero NO está confirmada en la página oficial: aquí figuran las fechas oficiales.",
    "nota_en": "A social media post from 6 November 2026 claims an extension (PIN until 17 Nov, applications until 18 Nov, results 30 Nov), but it is NOT confirmed on the official page: the official dates are shown here.",
    "nota_fr": "Une publication sur les réseaux sociaux du 6 novembre 2026 affirme une prolongation (PIN jusqu'au 17 nov., inscriptions jusqu'au 18 nov., résultats 30 nov.), mais elle N'est PAS confirmée sur la page officielle : ce sont les dates officielles qui figurent ici.",
  },
  {
    universidad: "Universidad de Córdoba (Unicórdoba)",
    periodo: "2027-1",
    apertura: "2026-10-15",
    cierre: "2026-11-27",    inscripciones: "15 oct – 27 nov 2026",
    examen: "No aplica (admisión por ICFES)",
    admitidos: "22 dic 2026",
    costo: "$175.100",
    url: "https://unicordoba.edu.co/admisiones-y-registro/",
    verificacion: "oficial",
    nota: "Primera cohorte del programa de Medicina en esta convocatoria. Legalización de matrícula: 13 al 20 de enero de 2027. Inicio de clases: 1 de febrero de 2027.",
    "nota_en": "First cohort of the Medicina program in this call. Enrollment confirmation: 13 to 20 January 2027. Classes start: 1 February 2027.",
    "nota_fr": "Première cohorte du programme Medicina pour cet appel. Confirmation d'inscription : du 13 au 20 janvier 2027. Début des cours : 1er février 2027.",
  },
  {
    universidad: "Universidad del Magdalena (Unimagdalena)",
    periodo: "2027-I",
    cierre: "2026-11-06",    inscripciones: "Registro web hasta 5 nov; pago hasta 6 nov 2026",
    examen: "Entrevistas presenciales: 14–18 dic 2026",
    admitidos: "22 dic 2026",
    costo: "$124.500",
    url: "https://inscripciones.unimagdalena.edu.co/",
    verificacion: "oficial",
  },
  {
    universidad: "Universidad del Atlántico (Uniatlántico)",
    periodo: "2027-1",
    apertura: "2026-10-22",
    cierre: "2026-11-09",    inscripciones: "Gratuitas 22 oct – 2 nov; con PIN 4–9 nov 2026",
    examen: "Pruebas específicas (Bellas Artes, Medicina y Lic. Cultura Física): 24–28 nov 2026",
    admitidos: "3 dic 2026",
    url: "https://www.uniatlantico.edu.co",
    verificacion: "oficial",
    nota: "Sedes regionales y Proyecto Juventud Atlántico a la UA: gratuitas del 22 de octubre al 9 de noviembre de 2026. Inicio de clases: 1 de febrero de 2027.",
    "nota_en": "Regional campuses and Proyecto Juventud Atlántico a la UA: free from 22 October to 9 November 2026. Classes start: 1 February 2027.",
    "nota_fr": "Campus régionaux et Proyecto Juventud Atlántico a la UA : gratuits du 22 octobre au 9 novembre 2026. Début des cours : 1er février 2027.",
  },
  {
    universidad: "Universidad Pedagógica y Tecnológica de Colombia (UPTC) — presencial",
    periodo: "2027-1",
    apertura: "2026-09-21",
    cierre: "2026-10-28",    inscripciones: "21 sep – 28 oct 2026 (ampliado)",
    examen: "Pruebas de aptitud (programas que las exigen)",
    admitidos: "13 nov 2026",
    costo: "$262.600 (PIN)",
    url: "https://www.uptc.edu.co/sitio/portal/sitios/universidad/vic_aca/adm_reg/1aspi/pre/",
    verificacion: "oficial",
  },
  {
    universidad: "Universidad Pedagógica y Tecnológica de Colombia (UPTC) — FESAD, a distancia y virtual",
    periodo: "2027-1",
    apertura: "2026-09-21",
    cierre: "2026-11-11",    inscripciones: "21 sep – 11 nov 2026 (ampliado)",
    examen: "Pruebas de aptitud (programas que las exigen)",
    admitidos: "20 nov 2026",
    costo: "$262.600 (PIN)",
    url: "https://www.uptc.edu.co/sitio/portal/sitios/universidad/vic_aca/adm_reg/1aspi/pre/",
    verificacion: "oficial",
  },
  {
    universidad: "Universidad de Sucre (Unisucre)",
    periodo: "2027-01",
    apertura: "2026-09-14",
    cierre: "2026-11-06",    inscripciones: "14 sep – 6 nov 2026",
    examen: "No aplica (admisión por ICFES)",
    admitidos: "1 dic 2026",
    url: "https://www.unisucre.edu.co",
    verificacion: "oficial",
    nota: "Inicio de clases: 15 de febrero de 2027.",
    "nota_en": "Classes start: 15 February 2027.",
    "nota_fr": "Début des cours : 15 février 2027.",
  },
  {
    universidad: "Universidad de Nariño (Udenar)",
    periodo: "2027-A",
    apertura: "2026-10-13",
    cierre: "2026-10-30",    inscripciones: "PIN 13–28 oct; formulario 13–30 oct 2026",
    examen: "No aplica (admisión por ICFES)",
    admitidos: "Primer corte: 24 nov 2026",
    url: "https://www.udenar.edu.co/ocara/admisiones/",
    verificacion: "oficial",
  },
  {
    universidad: "Universidad del Cauca (Unicauca)",
    periodo: "2027-1",
    apertura: "2026-11-17",
    cierre: "2026-12-11",    inscripciones: "17 nov – 11 dic 2026",
    examen: "Pruebas adicionales (Artes Plásticas, Música, Etnoeducación): 16–17 dic 2026",
    admitidos: "1.ª lista 21 dic 2026; 2.ª lista 20 ene 2027",
    url: "https://www.unicauca.edu.co/vicerrectoria-academica/darca/inscripcionesap/",
    verificacion: "oficial",
  },
  {
    universidad: "Universidad del Quindío (Uniquindío)",
    periodo: "2027-1",
    apertura: "2026-10-01",
    cierre: "2026-12-11",    inscripciones: "1 oct – 11 dic 2026",
    examen: "No aplica (admisión por ICFES)",
    admitidos: "18 dic 2026",
    costo: "$142.700 (PIN)",
    url: "https://www.uniquindio.edu.co/aspirantes/",
    verificacion: "redes",
    nota: "Verificación débil: estas fechas provienen solo de redes sociales (Instagram/Facebook). La página oficial de aspirantes no muestra el calendario de fechas en el texto consultado.",
    "nota_en": "Weak verification: these dates come only from social media (Instagram/Facebook). The official applicants' page does not show the date calendar in the text consulted.",
    "nota_fr": "Vérification faible : ces dates proviennent uniquement des réseaux sociaux (Instagram/Facebook). La page officielle des candidats n'affiche pas le calendrier des dates dans le texte consulté.",
  },
  {
    universidad: "Universidad del Tolima (UT)",
    periodo: "2027-A",
    apertura: "2026-10-19",
    cierre: "2026-12-18",    inscripciones: "19 oct – 18 dic 2026",
    examen: "No aplica (admisión por ICFES)",
    admitidos: "1.er listado 15 ene 2027; 2.º listado 12 feb 2027",
    url: "https://UT.EDU.CO/calendario-academico/pregrado.html",
    verificacion: "oficial",
    nota: "43 programas (30 presenciales, 12 a distancia, 1 híbrido). Inicio de semestre: 1 de marzo de 2027.",
    "nota_en": "43 programs (30 in person, 12 at a distance, 1 hybrid). Semester starts: 1 March 2027.",
    "nota_fr": "43 programmes (30 en présentiel, 12 à distance, 1 hybride). Début du semestre : 1er mars 2027.",
  },
  {
    universidad: "Universidad de Pamplona (Unipamplona)",
    periodo: "2027-1",
    cierre: "2026-12-30",    inscripciones: "En línea hasta 30 dic 2026; pago hasta 4 ene 2027 (presencial) / 5 ene 2027 (distancia)",
    examen: "Solo Lic. Educación Física: 4–5 dic 2026",
    admitidos: "Desde el 28 ene 2027",
    url: "https://www.unipamplona.edu.co",
    verificacion: "oficial",
  },
  {
    universidad: "Universidad de Cundinamarca (UCundinamarca)",
    periodo: "2027-1 (IPA)",
    apertura: "2026-09-01",
    cierre: "2026-10-31",    inscripciones: "1 sep – 31 oct 2026",
    examen: "Pruebas de preselección: 23–27 nov 2026",
    admitidos: "11 dic 2026",
    url: "https://www.ucundinamarca.edu.co/admisiones/",
    verificacion: "prensa",
    nota: "Verificación débil: fechas tomadas de prensa (Caracol) y redes sociales. La página oficial de admisiones fue abierta directamente el 1 de diciembre de 2026 y no muestra el calendario de fechas en su texto.",
    "nota_en": "Weak verification: dates taken from the press (Caracol) and social media. The official admissions page was opened directly on 1 December 2026 and does not show the date calendar in its text.",
    "nota_fr": "Vérification faible : dates tirées de la presse (Caracol) et des réseaux sociaux. La page officielle des admissions a été ouverte directement le 1er décembre 2026 et n'affiche pas le calendrier des dates dans son texte.",
  },
  {
    universidad: "Universidad de Caldas",
    periodo: "2027-1",
    apertura: "2026-09-18",
    cierre: "2026-10-22",    inscripciones: "18 sep – 22 oct 2026",
    examen: "Prueba de aptitud (Ed. Física y Medicina): 20 nov 2026",
    admitidos: "Sin prueba: 13 nov 2026; con prueba: 25 nov 2026",
    url: "https://viceacademica.ucaldas.edu.co/pregrados-presenciales/",
    verificacion: "oficial",
  },
];

export const ETIQUETA_VERIFICACION: Record<Verificacion, string> = {
  oficial: "Página oficial",
  prensa: "Según prensa",
  redes: "Según redes sociales, pendiente de confirmar",
};

export const ETIQUETA_VERIFICACION_EN: Record<Verificacion, string> = {
  oficial: "Official website",
  prensa: "According to the press",
  redes: "According to social media, pending confirmation",
};

export const ETIQUETA_VERIFICACION_FR: Record<Verificacion, string> = {
  oficial: "Site officiel",
  prensa: "Selon la presse",
  redes: "Selon les réseaux sociaux, en attente de confirmation",
};

// Universidades públicas que NO se consultaron en esta ronda: esta
// página aún no publica sus fechas. No significa que no las tengan:
// consulta su página oficial de admisiones.
export const SIN_FECHAS: string[] = [
  "Universidad Pedagógica Nacional (UPN)",
  "Universidad de los Llanos (Unillanos)",
  "Universidad Tecnológica del Chocó (UTCH)",
  "Universidad de La Guajira",
  "Universidad de la Amazonia",
  "Universidad del Pacífico",
  "Universidad Nacional Abierta y a Distancia (UNAD)",
  "Universidad Colegio Mayor de Cundinamarca",
  "Universidad Militar Nueva Granada (UMNG)",
];
