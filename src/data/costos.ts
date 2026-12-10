// Costos de estudiar en Colombia — solo cifras verificadas
// (ver ~/workspace/investigacion-costos.md, 1 dic 2026).
// Todos los valores en pesos colombianos (COP) por semestre, salvo
// que se indique otra cosa. Los valores de matrícula cambian cada
// año (normalmente con el IPC): son referencia 2026 y la página
// debe remitir siempre a la página oficial de cada universidad.
// Lo que el archivo marca como no verificado NO está aquí.

export interface FilaCosto {
  programa: string;
  programa_en?: string;
  programa_fr?: string;
  /** Valor en COP por semestre. null = sin valor verificado. */
  valor: number | null;
  /** Texto que se muestra cuando no hay valor (p. ej. "aprox."). */
  valorTexto?: string;
  valorTexto_en?: string;
  valorTexto_fr?: string;
  nota?: string;
  nota_en?: string;
  nota_fr?: string;
}

export interface UniversidadCosto {
  universidad: string;
  ciudad: string;
  periodo: string;
  fuente: string;
  fuente_en?: string;
  fuente_fr?: string;
  filas: FilaCosto[];
  nota?: string;
  nota_en?: string;
  nota_fr?: string;
}

export const PRIVADAS_2026: UniversidadCosto[] = [
  {
    universidad: "Universidad de los Andes",
    ciudad: "Bogotá",
    periodo: "2026",
    fuente: "Documento oficial de derechos pecuniarios 2026",
    "fuente_en": "Official 2026 tuition fees document",
    "fuente_fr": "Document officiel des droits de scolarité 2026",
    filas: [
      { programa: "Casi todos los pregrados (Derecho, Economía, Ingenierías, Administración, etc.)", "programa_en": "Almost all undergraduate programs (Derecho, Economía, Ingenierías, Administración, etc.)", "programa_fr": "Presque tous les programmes de premier cycle (Derecho, Economía, Ingenierías, Administración, etc.)", valor: 26860000 },
      { programa: "Medicina", valor: 38220000 },
    ],
    nota: "La matrícula más cara del país en 2026. Incremento 2026: 5,50 % frente a 2025. La universidad liquida por créditos: 10 créditos o más pagan la matrícula completa; 5–9 créditos, el 50 %; 4 o menos, el 25 %. Ya publica 2027: $28.690.000 general y $40.823.000 Medicina.",
    "nota_en": "The most expensive tuition in the country in 2026. 2026 increase: 5,50 % compared to 2025. The university charges per credit: 10 credits or more pay full tuition; 5–9 credits, 50 %; 4 or fewer, 25 %. It already publishes 2027: $28.690.000 general and $40.823.000 Medicina.",
    "nota_fr": "Les frais de scolarité les plus chers du pays en 2026. Augmentation 2026 : 5,50 % par rapport à 2025. L'université facture par crédit : 10 crédits ou plus paient la scolarité complète ; 5–9 crédits, 50 % ; 4 ou moins, 25 %. Elle publie déjà 2027 : $28.690.000 général et $40.823.000 Medicina.",
  },
  {
    universidad: "Pontificia Universidad Javeriana",
    ciudad: "Bogotá",
    periodo: "2026",
    fuente: "Prensa nacional citando a la universidad",
    "fuente_en": "National press citing the university",
    "fuente_fr": "Presse nationale citant l'université",
    filas: [
      { programa: "Medicina", valor: 37322000 },
      { programa: "Arquitectura y Diseño Industrial", valor: 20220000 },
      { programa: "Economía y Finanzas", valor: 19733000 },
      { programa: "Derecho", valor: 19514000 },
      { programa: "Ingenierías", valor: 19253000 },
      { programa: "Administración de Empresas (diurna)", valor: 18755000 },
      { programa: "Administración de Empresas (nocturna)", valor: 13185000 },
      { programa: "Ciencia de Datos", valor: 16355000 },
    ],
    nota: "La jornada nocturna de Administración dura 10 semestres (la diurna, 8). La sede Cali tiene valores distintos y más bajos: por ejemplo, Nutrición y Dietética $11.033.000 por semestre en 2027 (fuente oficial Javeriana Cali).",
    "nota_en": "The evening Administración program lasts 10 semesters (the daytime one, 8). The Cali campus has different, lower prices: for example, Nutrición y Dietética $11.033.000 per semester in 2027 (official Javeriana Cali source).",
    "nota_fr": "Le programme Administración du soir dure 10 semestres (celui de jour, 8). Le campus de Cali a des tarifs différents et plus bas : par exemple, Nutrición y Dietética $11.033.000 par semestre en 2027 (source officielle Javeriana Cali).",
  },
  {
    universidad: "Universidad del Rosario",
    ciudad: "Bogotá",
    periodo: "2026",
    fuente: "Página oficial del programa (Medicina) y prensa nacional citando a la universidad",
    "fuente_en": "Official program page (Medicina) and national press citing the university",
    "fuente_fr": "Page officielle du programme (Medicina) et presse nationale citant l'université",
    filas: [
      { programa: "Medicina", valor: 37881000 },
      { programa: "Jurisprudencia (Derecho)", valor: 21424000 },
      { programa: "Analítica de Datos", valor: 21020000 },
      { programa: "Administración de Empresas / Negocios Internacionales / Marketing", valor: 20511000 },
    ],
  },
  {
    universidad: "Universidad de La Sabana",
    ciudad: "Chía",
    periodo: "2026",
    fuente: "Acuerdo No. 078 del 26 de noviembre de 2025 (documento oficial)",
    "fuente_en": "Agreement No. 078 of 26 November 2025 (official document)",
    "fuente_fr": "Accord n° 078 du 26 novembre 2025 (document officiel)",
    filas: [
      { programa: "Medicina (estudiantes nuevos)", valor: 34419000 },
      { programa: "Medicina (estudiantes antiguos)", valor: 33784000 },
      { programa: "Administración / Gastronomía / Economía", valor: 20321000 },
      { programa: "Derecho (estudiantes nuevos)", valor: 18917000 },
      { programa: "Ingeniería Mecánica", valor: 18395000 },
      { programa: "Ingeniería Química", valor: 18395000 },
      { programa: "Ingeniería Informática", valor: 18395000, nota: "aprox., según prensa", "nota_en": "approx., according to the press", "nota_fr": "approx., selon la presse" },
      { programa: "Comunicación Social y Periodismo", valor: 18184000 },
      { programa: "Relaciones Internacionales", valor: 18178000 },
      { programa: "Psicología", valor: 17271000 },
      { programa: "Enfermería", valor: 11096000 },
      { programa: "Licenciaturas (Ciencias Naturales, Educación Infantil)", valor: 9718000 },
    ],
    nota: "Incremento general 2026: 6,51 % para estudiantes antiguos; Medicina y Derecho nuevos: 8,51 %.",
    "nota_en": "General 2026 increase: 6,51 % for returning students; new Medicina and Derecho students: 8,51 %.",
    "nota_fr": "Augmentation générale 2026 : 6,51 % pour les étudiants déjà inscrits ; nouveaux étudiants en Medicina et Derecho : 8,51 %.",
  },
  {
    universidad: "Universidad Icesi",
    ciudad: "Cali",
    periodo: "2026",
    fuente: "Página oficial de la Facultad de Ciencias de la Salud y prensa nacional",
    "fuente_en": "Official page of the Faculty of Health Sciences and national press",
    "fuente_fr": "Page officielle de la Faculté des sciences de la santé et presse nationale",
    filas: [
      { programa: "Medicina", valor: 27110000 },
      { programa: "Economía / Contaduría / Administración", valor: 15730000 },
    ],
    nota: "El sitio oficial de Icesi muestra hoy valores más altos (Medicina $29.420.000), que corresponden con toda probabilidad a la vigencia 2027, por eso aquí solo se listan los confirmados para 2026. Icesi ofrece financiación directa de hasta el 70 % del valor de la matrícula.",
    "nota_en": "Icesi's official site currently shows higher prices (Medicina $29.420.000), which most likely correspond to the 2027 period, so only the prices confirmed for 2026 are listed here. Icesi offers direct financing of up to 70 % of tuition.",
    "nota_fr": "Le site officiel d'Icesi affiche aujourd'hui des tarifs plus élevés (Medicina $29.420.000), qui correspondent très probablement à la période 2027 ; seuls les tarifs confirmés pour 2026 sont donc listés ici. Icesi offre un financement direct jusqu'à 70 % des frais de scolarité.",
  },
  {
    universidad: "Universidad EAFIT",
    ciudad: "Medellín",
    periodo: "2026-2",
    fuente: "Página oficial eafit.edu.co (convocatoria 2026-2)",
    "fuente_en": "Official page eafit.edu.co (2026-2 call)",
    "fuente_fr": "Page officielle eafit.edu.co (appel 2026-2)",
    filas: [
      { programa: "Ingeniería de Diseño de Producto", valor: 16060617, nota: "primer semestre; promedio por semestre $15.786.076", "nota_en": "first semester; average per semester $15.786.076", "nota_fr": "premier semestre ; moyenne par semestre $15.786.076" },
      { programa: "Ingeniería de Producción", valor: 16060617, nota: "primer semestre", "nota_en": "first semester", "nota_fr": "premier semestre" },
      { programa: "Ingeniería Mecánica", valor: 16060617, nota: "primer semestre; promedio por semestre $15.786.076", "nota_en": "first semester; average per semester $15.786.076", "nota_fr": "premier semestre ; moyenne par semestre $15.786.076" },
      { programa: "Administración de Negocios", valor: 15442913, nota: "primer semestre; promedio por semestre $15.099.725", "nota_en": "first semester; average per semester $15.099.725", "nota_fr": "premier semestre ; moyenne par semestre $15.099.725" },
      { programa: "Negocios Internacionales", valor: 15442913, nota: "primer semestre; promedio por semestre $15.236.996", "nota_en": "first semester; average per semester $15.236.996", "nota_fr": "premier semestre ; moyenne par semestre $15.236.996" },
    ],
    nota: "La universidad cobra por créditos: se indica el valor del primer semestre y el valor promedio de los semestres. El sitio de EAFIT ya muestra valores de 2027, por lo que los de arriba son los de la vigencia 2026-2 según las capturas de ago–sep 2026.",
    "nota_en": "The university charges per credit: the first-semester price and the average price per semester are shown. EAFIT's site already shows 2027 prices, so the ones above are those for the 2026-2 period according to screenshots from Aug–Sep 2026.",
    "nota_fr": "L'université facture par crédit : le prix du premier semestre et le prix moyen par semestre sont indiqués. Le site d'EAFIT affiche déjà les tarifs 2027, donc ceux ci-dessus sont ceux de la période 2026-2 d'après les captures d'août–sept. 2026.",
  },
  {
    universidad: "Universidad del Norte (Uninorte)",
    ciudad: "Barranquilla",
    periodo: "2026",
    fuente: "Documento oficial de tarifas 2026-1, citado por sabero.co",
    "fuente_en": "Official 2026-1 fee document, cited by sabero.co",
    "fuente_fr": "Document officiel des tarifs 2026-1, cité par sabero.co",
    filas: [
      { programa: "Medicina", valor: 19022300 },
    ],
    nota: "Discrepancia sin resolver: dos medios (Infobae/El Tiempo y Guía Universitaria) reportan $28.431.000 para Medicina 2026, mientras sabero.co cita $19.022.300 atribuido al documento oficial “Concepto de valores 2026-1” (20 de marzo de 2026). El PDF oficial consultado no desglosa la matrícula por programa en el texto visible. Confirma el valor en la página oficial de Uninorte antes de pagar.",
    "nota_en": "Unresolved discrepancy: two outlets (Infobae/El Tiempo and Guía Universitaria) report $28.431.000 for Medicina 2026, while sabero.co cites $19.022.300 attributed to the official document “Concepto de valores 2026-1” (20 March 2026). The official PDF consulted does not break down tuition by program in the visible text. Confirm the price on Uninorte's official page before paying.",
    "nota_fr": "Écart non résolu : deux médias (Infobae/El Tiempo et Guía Universitaria) rapportent $28.431.000 pour Medicina 2026, tandis que sabero.co cite $19.022.300 attribué au document officiel « Concepto de valores 2026-1 » (20 mars 2026). Le PDF officiel consulté ne détaille pas les frais par programme dans le texte visible. Confirme le tarif sur la page officielle d'Uninorte avant de payer.",
  },
  {
    universidad: "Universidad Externado de Colombia",
    ciudad: "Bogotá",
    periodo: "2026",
    fuente: "Prensa nacional citando a la universidad",
    "fuente_en": "National press citing the university",
    "fuente_fr": "Presse nationale citant l'université",
    filas: [{ programa: "Derecho", valor: 16733000 }],
    nota: "Otros programas del Externado no se pudieron verificar con fuente oficial o confiable para 2026. La universidad ofrece descuentos de pronto pago (hasta 10 % según cohorte de admisión) y becas de matrícula de honor.",
    "nota_en": "Other Externado programs could not be verified with an official or reliable source for 2026. The university offers early-payment discounts (up to 10 % depending on the admission cohort) and honor tuition scholarships.",
    "nota_fr": "Les autres programmes de l'Externado n'ont pas pu être vérifiés avec une source officielle ou fiable pour 2026. L'université offre des réductions pour paiement anticipé (jusqu'à 10 % selon la cohorte d'admission) et des bourses de scolarité d'honneur.",
  },
  {
    universidad: "Universidad Sergio Arboleda — sede Santa Marta",
    ciudad: "Santa Marta",
    periodo: "2026",
    fuente: "Página oficial de la universidad",
    "fuente_en": "Official university page",
    "fuente_fr": "Page officielle de l'université",
    filas: [
      { programa: "Administración de Empresas y Transformación Digital", valor: 4799300 },
      { programa: "Derecho", valor: 5021700 },
      { programa: "Contaduría Pública", valor: 3897400 },
    ],
    nota: "Estos valores no incluyen el costo del seguro médico ($51.600). Sede Bogotá: Derecho cerca de $13.400.000 por semestre (aproximado, según prensa); otros programas de Bogotá no se pudieron confirmar como valores 2026.",
    "nota_en": "These prices do not include the cost of health insurance ($51.600). Bogotá campus: Derecho around $13.400.000 per semester (approximate, according to the press); other Bogotá programs could not be confirmed as 2026 prices.",
    "nota_fr": "Ces tarifs n'incluent pas le coût de l'assurance maladie ($51.600). Campus de Bogotá : Derecho environ $13.400.000 par semestre (approximatif, selon la presse) ; les autres programmes de Bogotá n'ont pas pu être confirmés comme tarifs 2026.",
  },
  {
    universidad: "Universidad Pontificia Bolivariana (UPB)",
    ciudad: "Medellín",
    periodo: "2026",
    fuente: "Página oficial UPB (Resolución de tarifas pregrados 2026) y prensa",
    "fuente_en": "Official UPB page (2026 undergraduate fee resolution) and press",
    "fuente_fr": "Page officielle de l'UPB (résolution des tarifs de premier cycle 2026) et presse",
    filas: [
      { programa: "Trabajo Social", valor: 7251200, nota: "primer semestre; valor crédito $453.200", "nota_en": "first semester; credit price $453.200", "nota_fr": "premier semestre ; prix du crédit $453.200" },
      { programa: "Publicidad y Marketing Digital", valor: 14358200, nota: "primer semestre; valor crédito $844.600", "nota_en": "first semester; credit price $844.600", "nota_fr": "premier semestre ; prix du crédit $844.600" },
      { programa: "Diseño Gráfico", valor: 16113600, nota: "primer semestre", "nota_en": "first semester", "nota_fr": "premier semestre" },
    ],
    nota: "La UPB calcula la matrícula sobre el 100 % de los créditos del primer semestre; el valor de cada semestre varía según los créditos matriculados. El sitio actual de la UPB ya muestra las tarifas de la vigencia 2027 (rigen desde el 22 de octubre de 2026).",
    "nota_en": "UPB calculates tuition on 100 % of first-semester credits; each semester's price varies according to the credits enrolled. UPB's current site already shows the 2027 fees (in effect since 22 October 2026).",
    "nota_fr": "L'UPB calcule les frais sur 100 % des crédits du premier semestre ; le tarif de chaque semestre varie selon les crédits inscrits. Le site actuel de l'UPB affiche déjà les tarifs de la période 2027 (en vigueur depuis le 22 octobre 2026).",
  },
];

export interface FilaMedicina {
  universidad: string;
  valor: number | null;
  valorTexto: string;
  valorTexto_en?: string;
  valorTexto_fr?: string;
  nota?: string;
  nota_en?: string;
  nota_fr?: string;
}

export const MEDICINA_2026: FilaMedicina[] = [
  { universidad: "Universidad de los Andes", valor: 38220000, valorTexto: "$38.220.000" },
  { universidad: "Universidad del Rosario", valor: 37881000, valorTexto: "$37.881.000" },
  { universidad: "Pontificia Universidad Javeriana (Bogotá)", valor: 37322000, valorTexto: "$37.322.000" },
  { universidad: "Universidad de La Sabana (nuevos)", valor: 34419000, valorTexto: "$34.419.000" },
  { universidad: "Universidad Icesi", valor: 27110000, valorTexto: "$27.110.000" },
  {
    universidad: "Universidad del Norte (Uninorte)",
    valor: 19022300,
    valorTexto: "$19.022.300",
    nota: "Valor atribuido al documento oficial de tarifas 2026-1; la prensa reporta $28.431.000. Discrepancia sin resolver.",
    "nota_en": "Price attributed to the official 2026-1 fee document; the press reports $28.431.000. Unresolved discrepancy.",
    "nota_fr": "Tarif attribué au document officiel des tarifs 2026-1 ; la presse rapporte $28.431.000. Écart non résolu.",
  },
  {
    universidad: "Universidades públicas (UNAL, UdeA, etc.)",
    valor: 0,
    valorTexto: "$0 con Puedo Estudiar",
    "valorTexto_en": "$0 with Puedo Estudiar",
    "valorTexto_fr": "$0 avec Puedo Estudiar",
    nota: "Estrato 1–3 o Sisbén A/B/C; sin gratuidad, según liquidación socioeconómica.",
    "nota_en": "Strata 1–3 or Sisbén A/B/C; without free tuition, based on socioeconomic assessment.",
    "nota_fr": "Strates 1 à 3 ou Sisbén A/B/C ; sans gratuité, selon l'évaluation socioéconomique.",
  },
];

export interface FilaInscripcion {
  universidad: string;
  concepto: string;
  concepto_en?: string;
  concepto_fr?: string;
  valor: number;
  valorTexto: string;
  valorTexto_en?: string;
  valorTexto_fr?: string;
  periodo: string;
  fuente: string;
  fuente_en?: string;
  fuente_fr?: string;
  nota?: string;
  nota_en?: string;
  nota_fr?: string;
}

export const INSCRIPCION: FilaInscripcion[] = [
  { universidad: "Universidad de Antioquia", concepto: "Inscripción pregrado, programas en Medellín", "concepto_en": "Undergraduate application fee, programs in Medellín", "concepto_fr": "Frais d'inscription au premier cycle, programmes à Medellín", valor: 90800, valorTexto: "$90.800", periodo: "2026-2", fuente: "Guía oficial UdeA", "fuente_en": "Official UdeA guide", "fuente_fr": "Guide officiel de l'UdeA" },
  { universidad: "Universidad de Antioquia", concepto: "Inscripción pregrado, programas en regiones", "concepto_en": "Undergraduate application fee, programs in the regions", "concepto_fr": "Frais d'inscription au premier cycle, programmes dans les régions", valor: 28200, valorTexto: "$28.200", periodo: "2026-2", fuente: "Guía oficial UdeA", "fuente_en": "Official UdeA guide", "fuente_fr": "Guide officiel de l'UdeA" },
  { universidad: "Universidad EAFIT", concepto: "Inscripción pregrado", "concepto_en": "Undergraduate application fee", "concepto_fr": "Frais d'inscription au premier cycle", valor: 224300, valorTexto: "$224.300", periodo: "2026-2", fuente: "Página oficial EAFIT", "fuente_en": "Official EAFIT page", "fuente_fr": "Page officielle de l'EAFIT" },
  {
    universidad: "Universidad del Norte (Uninorte)",
    concepto: "Inscripción ordinaria pregrado (y becas)",
    "concepto_en": "Regular undergraduate application fee (and scholarships)",
    "concepto_fr": "Frais d'inscription ordinaires au premier cycle (et bourses)",
    valor: 150000,
    valorTexto: "$150.000",
    periodo: "2026-1",
    fuente: "PDF oficial de tarifas 2026-1",
    "fuente_en": "Official 2026-1 fee PDF",
    "fuente_fr": "PDF officiel des tarifs 2026-1",
    nota: "El centro de ayuda oficial de Uninorte indica $115.500 para la inscripción a pregrado, sin periodo especificado. No se pudo determinar cuál rige actualmente.",
    "nota_en": "Uninorte's official help center lists $115.500 for undergraduate application, with no period specified. It could not be determined which one currently applies.",
    "nota_fr": "Le centre d'aide officiel d'Uninorte indique $115.500 pour l'inscription au premier cycle, sans période précisée. Il n'a pas été possible de déterminer lequel s'applique actuellement.",
  },
  { universidad: "Pontificia Universidad Javeriana (Bogotá)", concepto: "Derechos de inscripción pregrado y posgrado", "concepto_en": "Undergraduate and graduate application fees", "concepto_fr": "Droits d'inscription au premier cycle et aux cycles supérieurs", valor: 137000, valorTexto: "$137.000", periodo: "2026", fuente: "Acuerdo de valores 2026 (vía ResiLab)", "fuente_en": "2026 fee agreement (via ResiLab)", "fuente_fr": "Accord de valeurs 2026 (via ResiLab)" },
  { universidad: "Pontificia Universidad Javeriana (Cali)", concepto: "Costo de inscripción", "concepto_en": "Application fee", "concepto_fr": "Frais d'inscription", valor: 167000, valorTexto: "$167.000", periodo: "2026", fuente: "PDF oficial Javeriana Cali", "fuente_en": "Official Javeriana Cali PDF", "fuente_fr": "PDF officiel de la Javeriana Cali" },
  { universidad: "Universidad Nacional Abierta y a Distancia (UNAD)", concepto: "Inscripción pregrado", "concepto_en": "Undergraduate application fee", "concepto_fr": "Frais d'inscription au premier cycle", valor: 245000, valorTexto: "$245.000", periodo: "2026", fuente: "Página oficial UNAD", "fuente_en": "Official UNAD page", "fuente_fr": "Page officielle de l'UNAD" },
];

// Componente por estrato (Le) de la UdeA, Res. 47585 de 2021.
// Valores base de la resolución, actualizados por IPC en la liquidación.
export const UDEA_ESTRATO: { estrato: string; valorTexto: string }[] = [
  { estrato: "1", valorTexto: "$146.980" },
  { estrato: "2", valorTexto: "$183.730" },
  { estrato: "3", valorTexto: "$352.755" },
  { estrato: "4", valorTexto: "$808.400" },
  { estrato: "5", valorTexto: "$2.204.720" },
  { estrato: "6", valorTexto: "$4.335.945" },
];

// Sostenimiento mensual: ESTIMACIONES DE REFERENCIA de un portal
// especializado (miacademia.ai), NO cifras oficiales. No incluyen
// mercado completo, celular, materiales ni salidas.
export const SOSTENIMIENTO: { ciudad: string; conFamilia: string; conFamilia_en?: string; conFamilia_fr?: string; mudandose: string; mudandose_en?: string; mudandose_fr?: string }[] = [
  { ciudad: "Bogotá", conFamilia: "$400.000 – $550.000 / mes", "conFamilia_en": "$400.000 – $550.000 / month", "conFamilia_fr": "$400.000 – $550.000 / mois", mudandose: "$1.000.000 – $1.650.000 / mes", "mudandose_en": "$1.000.000 – $1.650.000 / month", "mudandose_fr": "$1.000.000 – $1.650.000 / mois" },
  { ciudad: "Medellín", conFamilia: "$300.000 – $600.000 / mes", "conFamilia_en": "$300.000 – $600.000 / month", "conFamilia_fr": "$300.000 – $600.000 / mois", mudandose: "$900.000 – $1.700.000 / mes", "mudandose_en": "$900.000 – $1.700.000 / month", "mudandose_fr": "$900.000 – $1.700.000 / mois" },
  { ciudad: "Cali", conFamilia: "$400.000 – $500.000 / mes", "conFamilia_en": "$400.000 – $500.000 / month", "conFamilia_fr": "$400.000 – $500.000 / mois", mudandose: "$1.050.000 – $1.700.000 / mes", "mudandose_en": "$1.050.000 – $1.700.000 / month", "mudandose_fr": "$1.050.000 – $1.700.000 / mois" },
];

export function formatoCOP(valor: number): string {
  return "$" + valor.toLocaleString("es-CO");
}
