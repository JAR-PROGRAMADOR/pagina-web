// Costos de estudiar en Colombia — solo cifras verificadas
// (ver ~/workspace/investigacion-costos.md, 1 dic 2026).
// Todos los valores en pesos colombianos (COP) por semestre, salvo
// que se indique otra cosa. Los valores de matrícula cambian cada
// año (normalmente con el IPC): son referencia 2026 y la página
// debe remitir siempre a la página oficial de cada universidad.
// Lo que el archivo marca como no verificado NO está aquí.

export interface FilaCosto {
  programa: string;
  /** Valor en COP por semestre. null = sin valor verificado. */
  valor: number | null;
  /** Texto que se muestra cuando no hay valor (p. ej. "aprox."). */
  valorTexto?: string;
  nota?: string;
}

export interface UniversidadCosto {
  universidad: string;
  ciudad: string;
  periodo: string;
  fuente: string;
  filas: FilaCosto[];
  nota?: string;
}

export const PRIVADAS_2026: UniversidadCosto[] = [
  {
    universidad: "Universidad de los Andes",
    ciudad: "Bogotá",
    periodo: "2026",
    fuente: "Documento oficial de derechos pecuniarios 2026",
    filas: [
      { programa: "Casi todos los pregrados (Derecho, Economía, Ingenierías, Administración, etc.)", valor: 26860000 },
      { programa: "Medicina", valor: 38220000 },
    ],
    nota: "La matrícula más cara del país en 2026. Incremento 2026: 5,50 % frente a 2025. La universidad liquida por créditos: 10 créditos o más pagan la matrícula completa; 5–9 créditos, el 50 %; 4 o menos, el 25 %. Ya publica 2027: $28.690.000 general y $40.823.000 Medicina.",
  },
  {
    universidad: "Pontificia Universidad Javeriana",
    ciudad: "Bogotá",
    periodo: "2026",
    fuente: "Prensa nacional citando a la universidad",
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
  },
  {
    universidad: "Universidad del Rosario",
    ciudad: "Bogotá",
    periodo: "2026",
    fuente: "Página oficial del programa (Medicina) y prensa nacional citando a la universidad",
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
    filas: [
      { programa: "Medicina (estudiantes nuevos)", valor: 34419000 },
      { programa: "Medicina (estudiantes antiguos)", valor: 33784000 },
      { programa: "Administración / Gastronomía / Economía", valor: 20321000 },
      { programa: "Derecho (estudiantes nuevos)", valor: 18917000 },
      { programa: "Ingeniería Mecánica", valor: 18395000 },
      { programa: "Ingeniería Química", valor: 18395000 },
      { programa: "Ingeniería Informática", valor: 18395000, nota: "aprox., según prensa" },
      { programa: "Comunicación Social y Periodismo", valor: 18184000 },
      { programa: "Relaciones Internacionales", valor: 18178000 },
      { programa: "Psicología", valor: 17271000 },
      { programa: "Enfermería", valor: 11096000 },
      { programa: "Licenciaturas (Ciencias Naturales, Educación Infantil)", valor: 9718000 },
    ],
    nota: "Incremento general 2026: 6,51 % para estudiantes antiguos; Medicina y Derecho nuevos: 8,51 %.",
  },
  {
    universidad: "Universidad Icesi",
    ciudad: "Cali",
    periodo: "2026",
    fuente: "Página oficial de la Facultad de Ciencias de la Salud y prensa nacional",
    filas: [
      { programa: "Medicina", valor: 27110000 },
      { programa: "Economía / Contaduría / Administración", valor: 15730000 },
    ],
    nota: "El sitio oficial de Icesi muestra hoy valores más altos (Medicina $29.420.000), que corresponden con toda probabilidad a la vigencia 2027, por eso aquí solo se listan los confirmados para 2026. Icesi ofrece financiación directa de hasta el 70 % del valor de la matrícula.",
  },
  {
    universidad: "Universidad EAFIT",
    ciudad: "Medellín",
    periodo: "2026-2",
    fuente: "Página oficial eafit.edu.co (convocatoria 2026-2)",
    filas: [
      { programa: "Ingeniería de Diseño de Producto", valor: 16060617, nota: "primer semestre; promedio por semestre $15.786.076" },
      { programa: "Ingeniería de Producción", valor: 16060617, nota: "primer semestre" },
      { programa: "Ingeniería Mecánica", valor: 16060617, nota: "primer semestre; promedio por semestre $15.786.076" },
      { programa: "Administración de Negocios", valor: 15442913, nota: "primer semestre; promedio por semestre $15.099.725" },
      { programa: "Negocios Internacionales", valor: 15442913, nota: "primer semestre; promedio por semestre $15.236.996" },
    ],
    nota: "La universidad cobra por créditos: se indica el valor del primer semestre y el valor promedio de los semestres. El sitio de EAFIT ya muestra valores de 2027, por lo que los de arriba son los de la vigencia 2026-2 según las capturas de ago–sep 2026.",
  },
  {
    universidad: "Universidad del Norte (Uninorte)",
    ciudad: "Barranquilla",
    periodo: "2026",
    fuente: "Documento oficial de tarifas 2026-1, citado por sabero.co",
    filas: [
      { programa: "Medicina", valor: 19022300 },
    ],
    nota: "Discrepancia sin resolver: dos medios (Infobae/El Tiempo y Guía Universitaria) reportan $28.431.000 para Medicina 2026, mientras sabero.co cita $19.022.300 atribuido al documento oficial “Concepto de valores 2026-1” (20 de marzo de 2026). El PDF oficial consultado no desglosa la matrícula por programa en el texto visible. Confirma el valor en la página oficial de Uninorte antes de pagar.",
  },
  {
    universidad: "Universidad Externado de Colombia",
    ciudad: "Bogotá",
    periodo: "2026",
    fuente: "Prensa nacional citando a la universidad",
    filas: [{ programa: "Derecho", valor: 16733000 }],
    nota: "Otros programas del Externado no se pudieron verificar con fuente oficial o confiable para 2026. La universidad ofrece descuentos de pronto pago (hasta 10 % según cohorte de admisión) y becas de matrícula de honor.",
  },
  {
    universidad: "Universidad Sergio Arboleda — sede Santa Marta",
    ciudad: "Santa Marta",
    periodo: "2026",
    fuente: "Página oficial de la universidad",
    filas: [
      { programa: "Administración de Empresas y Transformación Digital", valor: 4799300 },
      { programa: "Derecho", valor: 5021700 },
      { programa: "Contaduría Pública", valor: 3897400 },
    ],
    nota: "Estos valores no incluyen el costo del seguro médico ($51.600). Sede Bogotá: Derecho cerca de $13.400.000 por semestre (aproximado, según prensa); otros programas de Bogotá no se pudieron confirmar como valores 2026.",
  },
  {
    universidad: "Universidad Pontificia Bolivariana (UPB)",
    ciudad: "Medellín",
    periodo: "2026",
    fuente: "Página oficial UPB (Resolución de tarifas pregrados 2026) y prensa",
    filas: [
      { programa: "Trabajo Social", valor: 7251200, nota: "primer semestre; valor crédito $453.200" },
      { programa: "Publicidad y Marketing Digital", valor: 14358200, nota: "primer semestre; valor crédito $844.600" },
      { programa: "Diseño Gráfico", valor: 16113600, nota: "primer semestre" },
    ],
    nota: "La UPB calcula la matrícula sobre el 100 % de los créditos del primer semestre; el valor de cada semestre varía según los créditos matriculados. El sitio actual de la UPB ya muestra las tarifas de la vigencia 2027 (rigen desde el 22 de octubre de 2026).",
  },
];

export interface FilaMedicina {
  universidad: string;
  valor: number | null;
  valorTexto: string;
  nota?: string;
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
  },
  {
    universidad: "Universidades públicas (UNAL, UdeA, etc.)",
    valor: 0,
    valorTexto: "$0 con Puedo Estudiar",
    nota: "Estrato 1–3 o Sisbén A/B/C; sin gratuidad, según liquidación socioeconómica.",
  },
];

export interface FilaInscripcion {
  universidad: string;
  concepto: string;
  valor: number;
  valorTexto: string;
  periodo: string;
  fuente: string;
  nota?: string;
}

export const INSCRIPCION: FilaInscripcion[] = [
  { universidad: "Universidad de Antioquia", concepto: "Inscripción pregrado, programas en Medellín", valor: 90800, valorTexto: "$90.800", periodo: "2026-2", fuente: "Guía oficial UdeA" },
  { universidad: "Universidad de Antioquia", concepto: "Inscripción pregrado, programas en regiones", valor: 28200, valorTexto: "$28.200", periodo: "2026-2", fuente: "Guía oficial UdeA" },
  { universidad: "Universidad EAFIT", concepto: "Inscripción pregrado", valor: 224300, valorTexto: "$224.300", periodo: "2026-2", fuente: "Página oficial EAFIT" },
  {
    universidad: "Universidad del Norte (Uninorte)",
    concepto: "Inscripción ordinaria pregrado (y becas)",
    valor: 150000,
    valorTexto: "$150.000",
    periodo: "2026-1",
    fuente: "PDF oficial de tarifas 2026-1",
    nota: "El centro de ayuda oficial de Uninorte indica $115.500 para la inscripción a pregrado, sin periodo especificado. No se pudo determinar cuál rige actualmente.",
  },
  { universidad: "Pontificia Universidad Javeriana (Bogotá)", concepto: "Derechos de inscripción pregrado y posgrado", valor: 137000, valorTexto: "$137.000", periodo: "2026", fuente: "Acuerdo de valores 2026 (vía ResiLab)" },
  { universidad: "Pontificia Universidad Javeriana (Cali)", concepto: "Costo de inscripción", valor: 167000, valorTexto: "$167.000", periodo: "2026", fuente: "PDF oficial Javeriana Cali" },
  { universidad: "Universidad Nacional Abierta y a Distancia (UNAD)", concepto: "Inscripción pregrado", valor: 245000, valorTexto: "$245.000", periodo: "2026", fuente: "Página oficial UNAD" },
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
export const SOSTENIMIENTO: { ciudad: string; conFamilia: string; mudandose: string }[] = [
  { ciudad: "Bogotá", conFamilia: "$400.000 – $550.000 / mes", mudandose: "$1.000.000 – $1.650.000 / mes" },
  { ciudad: "Medellín", conFamilia: "$300.000 – $600.000 / mes", mudandose: "$900.000 – $1.700.000 / mes" },
  { ciudad: "Cali", conFamilia: "$400.000 – $500.000 / mes", mudandose: "$1.050.000 – $1.700.000 / mes" },
];

export function formatoCOP(valor: number): string {
  return "$" + valor.toLocaleString("es-CO");
}
