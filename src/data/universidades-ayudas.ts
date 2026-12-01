// Programas de ayuda a estudiantes propios de cada institución.
// Fuente: páginas oficiales de bienestar universitario, admisiones y becas
// de cada institución (ver ~/workspace/investigacion-universidades-ayudas.md).
// Campos vacíos = dato no verificado, nunca inventado. Sin fechas, montos en
// pesos ni convocatorias puntuales: cambian cada semestre.

export interface InfoAyudas {
  ayudas: string[]; // programas verificados, máx. 5 frases cortas
  resumen: string; // 1-2 frases, solo hechos verificados; "" si no hay nada verificable
}

export const UNIVERSIDADES_AYUDAS: Record<string, InfoAyudas> = {
  "CEIPA": {
    ayudas: ["Crédito ICETEX", "Créditos condonables Sapiencia (Fondo EPM, Presupuesto Participativo y Mejores deportistas)"],
    resumen: "CEIPA publica en su página de financiación el crédito ICETEX y los créditos condonables de Sapiencia para pregrado. No publica un programa propio de becas internas con reglas detalladas.",
  },
  "Centro Colombiano de Estudios Profesionales (FCECEP)": {
    ayudas: [],
    resumen: "",
  },
  "Colegio de Estudios Superiores de Administración (CESA)": {
    ayudas: ["Beca Permanente para estudiantes nuevos de pregrado", "Beca Temporal por dificultades económicas imprevistas", "Beca CESA al mérito académico (50% a 100% en primer semestre)", "Beca por matrícula de honor (hasta 25%)", "Crédito ICETEX"],
    resumen: "El CESA ofrece becas permanentes y temporales según necesidad económica y mérito, además de becas al mérito académico y por matrícula de honor, y crédito ICETEX.",
  },
  "Colegio Mayor de Antioquia": {
    ayudas: ["Auxilios alimentarios para estudiantes de estratos 1, 2 y 3", "Política de gratuidad (Matrícula Cero)", "Becas de Presupuesto Participativo", "Fondos Sapiencia (Fondo EPM)", "Crédito ICETEX"],
    resumen: "El Colegio Mayor de Antioquia ofrece auxilios alimentarios a estudiantes vulnerables de estratos 1 a 3 y orienta a la política de gratuidad, al Presupuesto Participativo, a los fondos Sapiencia y al crédito ICETEX.",
  },
  "Corporación Academia Superior de Artes": {
    ayudas: ["Programa Becas SER", "Beca del 50% a los mejores promedios de cada programa", "Fondos Sapiencia (Fondo EPM, Presupuesto Participativo y Mejores deportistas)"],
    resumen: "La Academia Superior de Artes participa en el programa Becas SER, premia con 50% de descuento a los mejores promedios de cada programa y orienta a los fondos condonables de Sapiencia.",
  },
  "Corporación de Educación del Norte del Tolima": {
    ayudas: [],
    resumen: "",
  },
  "Corporación de Educación del Norte del Tolima (COREDUCACION)": {
    ayudas: [],
    resumen: "",
  },
  "Corporación de Estudios Superiores Salamandra": {
    ayudas: [],
    resumen: "",
  },
  "Corporación Instituto de Administración y Finanzas (CIAF)": {
    ayudas: ["Incentivo del 100% en derechos de grado por resultados Saber Pro o TyT sobre la media nacional", "Descuento en matrícula por producción académica e investigación", "Descuentos institucionales por convenios", "Financiación directa sin intereses"],
    resumen: "CIAF reconoce con incentivos en derechos de grado y descuentos en matrícula el buen desempeño en pruebas de Estado y la producción académica, y ofrece descuentos por convenios y financiación directa sin intereses.",
  },
  "Corporación Unificada Nacional de Educación Superior": {
    ayudas: ["Beca por excelencia académica", "Beca de ingreso (hasta 80%) en el primer semestre de pregrado", "Descuentos por convenios con cajas de compensación"],
    resumen: "La CUN otorga becas por excelencia académica y becas de ingreso para estudiantes nuevos de pregrado, además de descuentos por convenios con cajas de compensación.",
  },
  "Corporación Unificada Nacional de Educación Superior (CUN)": {
    ayudas: ["Beca por excelencia académica", "Beca de ingreso (hasta 80%) en el primer semestre de pregrado", "Descuentos por convenios con cajas de compensación"],
    resumen: "La CUN otorga becas por excelencia académica y becas de ingreso para estudiantes nuevos de pregrado, además de descuentos por convenios con cajas de compensación.",
  },
  "Corporación Universidad del Sinú": {
    ayudas: ["Beca de calidad Elías Bechara Zainúm (100%)", "Beca de calidad Saray Castilla de Bechara (50%)", "Beca al mejor puntaje Saber 11 departamental (100% toda la carrera)", "Becas a mejores bachilleres de colegios con convenio SUMMA", "Descuentos para egresados y familiares (10%)"],
    resumen: "Universidad privada que otorga sus becas y auxilios a través del Fondo Saray Castilla de Bechara. Premia con el 100% de la matrícula al mejor promedio de la universidad y al mejor puntaje Saber 11 departamental, con el 50% al mejor promedio de cada programa, y beca a los mejores bachilleres de colegios en convenio y descuenta a egresados y sus familias.",
  },
  "Corporación Universitaria Adventista (UNAC)": {
    ayudas: ["Beca al mejor bachiller de colegios adventistas (100% en los dos primeros semestres)", "Beca Concurso Bíblico (hasta 100%)", "Beca matrícula de honor (50%) al mejor promedio de cada facultad", "Beca Plan Distrito (25%)", "Descuento (15%) para egresados de colegios adventistas"],
    resumen: "La UNAC ofrece becas completas o parciales a los mejores bachilleres de colegios adventistas, a ganadores de su Concurso Bíblico y a los mejores promedios de cada facultad, además de descuentos para egresados de colegios adventistas.",
  },
  "Corporación Universitaria Americana": {
    ayudas: ["Descuentos institucionales de primer ingreso en pregrado presencial", "Beca Inspira con la Gobernación del Atlántico (35% a 70%)", "Descuento adicional para egresados en posgrado"],
    resumen: "La Americana aplica descuentos institucionales a estudiantes nuevos de pregrado y un descuento adicional a sus egresados en posgrado, y participa con la Gobernación del Atlántico en el programa Beca Inspira.",
  },
  "Corporación Universitaria Antonio José de Sucre": {
    ayudas: ["Plan becario para estudiantes nuevos (hasta 50% en primer semestre)", "Plan becario virtual (50% durante toda la carrera)", "Plan becario por convenio con colegios y empresas", "Beca (100%) para colaboradores de la institución y sus hijos"],
    resumen: "La Corporación Universitaria Antonio José de Sucre ofrece planes becarios decrecientes para estudiantes nuevos presenciales, 50% durante toda la carrera en modalidad virtual y becas completas para sus colaboradores y sus hijos.",
  },
  "Corporación Universitaria Autónoma de Nariño": {
    ayudas: ["Becas SER Aunar para estudiantes de estratos 1, 2 y 3", "Becas al mérito académico", "Descuentos por convenios"],
    resumen: "AUNAR ofrece las Becas SER a estudiantes de estratos 1, 2 y 3 con excelencia académica y necesidad económica, además de becas al mérito académico y descuentos por convenios.",
  },
  "Corporación Universitaria Autónoma de Nariño (AUNAR)": {
    ayudas: ["Becas SER Aunar para estudiantes de estratos 1, 2 y 3", "Becas al mérito académico", "Descuentos por convenios"],
    resumen: "AUNAR ofrece las Becas SER a estudiantes de estratos 1, 2 y 3 con excelencia académica y necesidad económica, además de becas al mérito académico y descuentos por convenios.",
  },
  "Corporación Universitaria Autónoma del Cauca": {
    ayudas: ["Beca de Honor (100%) al mayor promedio de cada programa", "Monitorías (hasta 70% de la matrícula)", "Beca parcial (5%) por hermano matriculado", "Crédito ICETEX"],
    resumen: "La Autónoma del Cauca otorga beca completa al mayor promedio de cada programa, becas parciales a monitores y a hermanos matriculados, y ofrece crédito ICETEX.",
  },
  "Corporación Universitaria Centro Superior (UNICUCES)": {
    ayudas: ["Beca de matrícula de honor (100%) por programa académico", "Descuento por pronto pago", "Alivios financieros por mérito académico y condiciones socioeconómicas", "Crédito ICETEX"],
    resumen: "UNICUCES otorga una beca completa por programa al mejor desempeño académico, descuentos por pronto pago y alivios financieros por mérito o dificultad socioeconómica, además de crédito ICETEX.",
  },
  "Corporación Universitaria Comfacauca (UNICOMFACAUCA)": {
    ayudas: ["Confabecas para hijos de afiliados a Comfacauca (categorías A y B)", "Descuento (50%) para egresados del Colegio Comfacauca", "Descuentos (hasta 43%) por afiliación a Comfacauca o estrato", "Crédito ICETEX"],
    resumen: "Unicomfacauca otorga becas por mérito en Saber 11 a hijos de afiliados a Comfacauca, 50% a egresados de su colegio y descuentos por afiliación o estrato, además de crédito ICETEX.",
  },
  "Corporación Universitaria de Ciencia y Tecnología de Colombia": {
    ayudas: [],
    resumen: "",
  },
  "Corporación Universitaria de Sabaneta J. E. Valderrama": {
    ayudas: ["Beca Estudiantil (50%) para estudiantes nuevos de primer semestre", "Beca de excelencia académica (100%) al mayor promedio de la institución", "Beca de honor (50%) al mayor promedio de cada programa", "Descuento por pronto pago (5%)", "Descuentos (20%) para egresados, empleados y víctimas del conflicto armado"],
    resumen: "Unisabaneta ofrece una beca del 50% a estudiantes nuevos de primer semestre y becas por excelencia y por honor a los mejores promedios, además de descuentos por pronto pago y para egresados, empleados y víctimas del conflicto armado.",
  },
  "Corporación Universitaria de Salud (CORSALUD)": {
    ayudas: ["Estímulo por rendimiento académico (50%) al mejor promedio de cada programa", "Becas para comunidades indígenas y afro (25%)", "Becas por convenio docencia-servicio", "Estímulos deportivos, culturales y de investigación (5%)", "Auxilios educativos de cajas de compensación"],
    resumen: "CORSALUD reconoce con 50% de descuento al mejor promedio de cada programa, ofrece becas a comunidades indígenas y afro y por convenios docencia-servicio, y canaliza auxilios educativos de cajas de compensación.",
  },
  "Corporación Universitaria de Sucre (CORPOSUCRE)": {
    ayudas: ["Plan becario para estudiantes nuevos (hasta 50% en primer semestre)", "Plan becario virtual (50% durante toda la carrera)", "Plan becario por convenio con colegios y empresas", "Beca (100%) para colaboradores de la institución y sus hijos"],
    resumen: "La Corporación Universitaria Antonio José de Sucre ofrece planes becarios decrecientes para estudiantes nuevos presenciales, 50% durante toda la carrera en modalidad virtual y becas completas para sus colaboradores y sus hijos.",
  },
  "Corporación Universitaria del Caribe (CECAR)": {
    ayudas: ["Plan de Descuento (30%) en pregrado presencial", "Descuento por pronto pago (10%) en pregrado a distancia"],
    resumen: "CECAR publica un plan de descuento del 30% en pregrado presencial y un 10% por pronto pago en pregrado a distancia.",
  },
  "Corporación Universitaria del Huila": {
    ayudas: ["Descuento (hasta 10%) para estudiantes con dificultades económicas", "Descuento (20%) del Plan de Transición Armónica para egresados de colegios en convenio", "Descuentos por convenios con empresas y entidades"],
    resumen: "CORHUILA otorga descuentos a estudiantes con dificultades económicas y a egresados de colegios en convenio dentro de su Plan de Transición Armónica, además de descuentos por convenios con empresas y entidades.",
  },
  "Corporación Universitaria del Huila (CORHUILA)": {
    ayudas: ["Descuento (hasta 10%) para estudiantes con dificultades económicas", "Descuento (20%) del Plan de Transición Armónica para egresados de colegios en convenio", "Descuentos por convenios con empresas y entidades"],
    resumen: "CORHUILA otorga descuentos a estudiantes con dificultades económicas y a egresados de colegios en convenio dentro de su Plan de Transición Armónica, además de descuentos por convenios con empresas y entidades.",
  },
  "Corporación Universitaria del Meta (UNIMETA)": {
    ayudas: ["Becas “María Lucía de Mojica” (50% en primer semestre)", "Beca (100%) al mejor puntaje Saber 11", "Descuento (50%) al mejor bachiller de cada colegio en primer semestre", "Descuento (hasta 20%) para jóvenes de la alianza Jóvenes Sí Podemos"],
    resumen: "UNIMETA ofrece becas del 50% en primer semestre, beca completa al mejor puntaje Saber 11 y descuentos por convenios y alianzas regionales.",
  },
  "Corporación Universitaria Iberoamericana": {
    ayudas: ["Programa Jóvenes a la E (créditos condonables de matrícula)", "Becas virtuales con ICETEX (50%, 70% o 100% de la matrícula)", "Descuento (50%) para egresados y funcionarios del SENA"],
    resumen: "La Iberoamericana participa en Jóvenes a la E con créditos condonables de matrícula para bachilleres de Bogotá y en las becas virtuales con ICETEX, y ofrece descuentos a egresados y funcionarios del SENA.",
  },
  "Corporación Universitaria Lasallista": {
    ayudas: ["Matrícula estratificada con descuentos para estratos 1, 2 y 3", "Descuentos por convenios con colegios y empresas", "Becas y fondos Sapiencia (Fondo EPM)", "Crédito ICETEX"],
    resumen: "Unilasallista aplica matrícula estratificada con descuentos a estudiantes de estratos 1, 2 y 3, descuentos por convenios con colegios y empresas, y canaliza becas Sapiencia y crédito ICETEX.",
  },
  "Corporación Universitaria Latinoamericana (CUL)": {
    ayudas: ["Descuento (hasta 30%) en el primer semestre", "Plan de Descuentos en Estudios Superiores de la Gobernación del Atlántico"],
    resumen: "La CUL ofrece descuentos en el primer semestre y participa en el Plan de Descuentos en Estudios Superiores de la Gobernación del Atlántico.",
  },
  "Corporación Universitaria Minuto de Dios": {
    ayudas: ["Beca por excelencia académica (100% de la matrícula)", "Beca socioeconómica para estudiantes en difícil situación económica", "Becas deportivas, culturales y de servicio social", "Fondo Héroes de Corazón para matrícula y manutención", "Descuentos por convenio (egresados SENA y otras entidades)"],
    resumen: "UNIMINUTO otorga becas por excelencia y por situación socioeconómica, becas deportivas y culturales, y un fondo para matrícula y manutención de estudiantes regulares.",
  },
  "Corporación Universitaria Minuto de Dios (UNIMINUTO)": {
    ayudas: ["Beca por excelencia académica (100% de la matrícula)", "Beca socioeconómica para estudiantes en difícil situación económica", "Becas deportivas, culturales y de servicio social", "Fondo Héroes de Corazón para matrícula y manutención", "Descuentos por convenio (egresados SENA y otras entidades)"],
    resumen: "UNIMINUTO otorga becas por excelencia y por situación socioeconómica, becas deportivas y culturales, y un fondo para matrícula y manutención de estudiantes regulares.",
  },
  "Corporación Universitaria Rafael Núñez": {
    ayudas: ["Beca de hasta el 50% en pregrado", "Descuento de hasta el 30% en posgrado", "Becas Cartagena 500 Años y Ceres (hasta 100%)", "Crédito ICETEX"],
    resumen: "UniNúñez ofrece becas de hasta el 50% en pregrado y descuentos en posgrado para estudiantes nuevos, además de becas distritales y crédito ICETEX.",
  },
  "Corporación Universitaria Remington": {
    ayudas: ["Descuentos por convenios con entidades públicas y privadas", "Descuento para víctimas del conflicto armado", "Descuento para egresados y empleados de la institución"],
    resumen: "Uniremington aplica descuentos por convenios con entidades públicas y privadas, para víctimas del conflicto armado y para sus egresados y empleados.",
  },
  "Corporación Universitaria Republicana": {
    ayudas: ["Convenios y alianzas con descuento de hasta el 50% en la matrícula", "Descuento de hasta el 35% por convenio SENA para egresados y su familia", "Descuento para egresados y su grupo familiar en posgrados", "Crédito ICETEX", "Bono de descuento por referido para el primer semestre"],
    resumen: "La Republicana ofrece descuentos de hasta el 50% por convenios y alianzas, un descuento por convenio SENA para egresados y su familia, y crédito ICETEX.",
  },
  "Corporación Universitaria Santa Rosa de Cabal (UNISARC)": {
    ayudas: [],
    resumen: "UNISARC otorga beneficios económicos y auxilios a estudiantes de escasos recursos, según su informe de gestión, sin publicar en su página los nombres ni las reglas de los programas.",
  },
  "Corporación Universitaria Taller Cinco": {
    ayudas: ["Beca por excelencia académica (hasta 25%)", "Descuento en pregrados presenciales (hasta 50%)", "Descuento por pronto pago", "Descuentos por convenios (por ejemplo, Cafam)"],
    resumen: "Taller Cinco otorga becas por excelencia académica a los mejores promedios de cada programa y descuentos en pregrado, por pronto pago y por convenios.",
  },
  "Corporación Universitaria UNITEC": {
    ayudas: ["Beca Fondo Fundadores (hasta 55%)", "Descuento del 40% por convenio SENA para egresados y funcionarios", "Descuento para habitantes y funcionarios de municipios en convenio (10%)"],
    resumen: "UNITEC ofrece la Beca Fondo Fundadores, un descuento del 40% por convenio SENA y descuentos para habitantes y funcionarios de municipios en convenio.",
  },
  "Escuela Colombiana de Carreras Industriales (ECCI)": {
    ayudas: ["Auxilio por rendimiento académico (hasta 60%)", "Auxilio por actividades de bienestar, deporte y cultura (20%)", "Auxilio para egresados en posgrado (20%)", "Auxilio para familiares de funcionarios (15%)", "Descuentos por convenios con alcaldías y empresas"],
    resumen: "La ECCI otorga auxilios por rendimiento académico, por participación en deporte y cultura, para egresados en posgrado y para familiares de funcionarios, además de descuentos por convenios.",
  },
  "Escuela Colombiana de Ingeniería Julio Garavito": {
    ayudas: ["Beca Julio Garavito Armero (hasta 100%) para bachilleres con dificultad económica y alto Saber 11", "Beca Bright Future (100%, 50% y 25%) para postulados por su colegio", "Fondo de solidaridad para estudiantes con dificultades económicas", "Descuento por puntaje Saber 11", "Descuentos para hijos de egresados y empleados, hermanos y convenios con colegios"],
    resumen: "La Escuela Julio Garavito otorga becas por mérito y necesidad económica, un fondo de solidaridad y descuentos por Saber 11, por vínculo familiar con la institución y por convenios con colegios.",
  },
  "Escuela de Artes y Letras": {
    ayudas: ["Descuento por pronto pago (hasta 10%)", "Descuentos de hasta el 40% en la matrícula para nuevos estudiantes"],
    resumen: "La Escuela de Artes y Letras ofrece descuentos en la matrícula para nuevos estudiantes y un descuento adicional por pronto pago.",
  },
  "Escuela Superior de Administración Pública (ESAP)": {
    ayudas: ["Exoneración del 100% de la matrícula de pregrado por política de gratuidad", "Becas del 100% en posgrado para población vulnerable", "Becas del 50% en posgrado para beneficiarios de la Ley 1551", "Descuento del 50% en posgrado para comunidades negras, afrodescendientes, raizales y palenqueras", "Descuento del 100% en posgrado para comunidades indígenas"],
    resumen: "La ESAP exonera el 100% de la matrícula de pregrado por gratuidad y ofrece becas de posgrado para población vulnerable, comunidades étnicas y beneficiarios de la Ley 1551.",
  },
  "Escuela Superior Tecnológica de Artes Débora Arango": {
    ayudas: ["Política de Gratuidad en Matrícula (Puedo Estudiar)", "Becas del programa Superé de la Alcaldía de Envigado", "Crédito ICETEX", "Descuento por votación"],
    resumen: "El Tecnológico Débora Arango aplica la Política de Gratuidad en Matrícula y publica las becas del programa Superé para estudiantes envigadeños, además de crédito ICETEX.",
  },
  "Escuela Tecnológica Instituto Técnico Central": {
    ayudas: ["Política de Gratuidad (Puedo Estudiar)", "Jóvenes a la E: apoyo de sostenimiento para estudiantes de Bogotá", "Descuento por semilleros de investigación (hasta 30%)", "Descuento electoral"],
    resumen: "La ETITC, institución pública, aplica la Política de Gratuidad, participa en Jóvenes a la E con apoyo de sostenimiento y otorga descuentos por semilleros de investigación y por votación.",
  },
  "Fundación Academia de Dibujo Profesional": {
    ayudas: ["Becas SER para estudiantes de estratos 1, 2 y 3", "Crédito ICETEX", "Descuento por referir estudiantes nuevos"],
    resumen: "La Fundación Academia de Dibujo Profesional tiene programas de becas SER aprobados para estudiantes de estratos 1, 2 y 3, publica la convocatoria de crédito ICETEX y otorga descuento por referidos.",
  },
  "Fundación Colombo Germana": {
    ayudas: [],
    resumen: "",
  },
  "Fundación de Estudios Superiores Comfanorte": {
    ayudas: ["Becas por rendimiento académico", "Descuento del 30% en modalidad virtual para estudiantes nuevos", "Descuento del 20% para funcionarios y servidores públicos y sus familias", "Descuento del 10% para afiliados a Comfanorte", "Descuento del 10% para víctimas del conflicto armado"],
    resumen: "La FESC otorga becas por rendimiento académico y descuentos en modalidad virtual, para funcionarios y servidores públicos y sus familias, para afiliados a Comfanorte y para víctimas del conflicto armado.",
  },
  "Fundación de Estudios Superiores Comfanorte (FESC)": {
    ayudas: ["Becas por rendimiento académico", "Descuento del 30% en modalidad virtual para estudiantes nuevos", "Descuento del 20% para funcionarios y servidores públicos y sus familias", "Descuento del 10% para afiliados a Comfanorte", "Descuento del 10% para víctimas del conflicto armado"],
    resumen: "La FESC otorga becas por rendimiento académico y descuentos en modalidad virtual, para funcionarios y servidores públicos y sus familias, para afiliados a Comfanorte y para víctimas del conflicto armado.",
  },
  "Fundación de Estudios Superiores Monseñor Abraham Escudero Montoya": {
    ayudas: ["Beca FUNDES (50%) al mejor promedio de cada programa", "Descuento por monitoría académica", "Descuento del 20% por convenio con la Policía Nacional", "Descuento del 40% por convenio con la Alcaldía de El Espinal", "Descuento para egresados en posgrado (hasta 30%)"],
    resumen: "FUNDES otorga una beca del 50% al mejor promedio de cada programa, descuento por monitorías académicas y descuentos por convenios con la Policía Nacional y la Alcaldía de El Espinal.",
  },
  "Fundación Tecnológica Antonio de Arévalo (TECNAR)": {
    ayudas: ["Plan becario de hasta el 50% en pregrado", "Plan becario por convenio con colegios y empresas (hasta 20%)"],
    resumen: "TECNAR ofrece un plan becario de hasta el 50% en pregrado y planes becarios por convenio con colegios y empresas en sus sedes de Cartagena, Barranquilla y Montería.",
  },
  "Fundación Tecnológica Autónoma del Pacífico": {
    ayudas: [],
    resumen: "",
  },
  "Fundación Universitaria Agraria de Colombia": {
    ayudas: ["Beca por la Sostenibilidad Ambiental y Rural (30%)", "Beca Regional (30%) para sedes de Cundinamarca", "Descuento del 30% para egresados del SENA", "Descuento del 50% en la Maestría en Ingeniería", "Descuentos del 10% al 15% por convenios con alcaldías de Cundinamarca"],
    resumen: "Uniagraria ofrece becas territoriales del 30% en Bogotá y Cundinamarca, descuento del 30% para egresados del SENA y del 50% en la Maestría en Ingeniería.",
  },
  "Fundación Universitaria Agraria de Colombia (Uniagraria)": {
    ayudas: ["Beca por la Sostenibilidad Ambiental y Rural (30%)", "Beca Regional (30%) para sedes de Cundinamarca", "Descuento del 30% para egresados del SENA", "Descuento del 50% en la Maestría en Ingeniería", "Descuentos del 10% al 15% por convenios con alcaldías de Cundinamarca"],
    resumen: "Uniagraria ofrece becas territoriales del 30% en Bogotá y Cundinamarca, descuento del 30% para egresados del SENA y del 50% en la Maestría en Ingeniería.",
  },
  "Fundación Universitaria Agustiniana (Uniagustiniana)": {
    ayudas: ["Descuentos de hasta el 52% en programas virtuales", "Becas de hasta el 20% en programas profesionales", "Descuento por pronto pago (5%)", "Descuentos por convenios con colegios, empresas y cajas de compensación"],
    resumen: "La Uniagustiniana ofrece descuentos de hasta el 52% en programas virtuales, becas de hasta el 20%, descuento por pronto pago y descuentos por convenios.",
  },
  "Fundación Universitaria Cafam": {
    ayudas: ["Beca Universitaria Cafam (90% del pregrado) para afiliados categorías A y B", "Descuento para afiliados a Cafam (hasta 25% en pregrado)", "Descuento para hermanos de estudiantes (15% y 20%)", "Descuento para graduados y empleados de Unicafam (20%)", "Descuento para egresados del SENA (30%)"],
    resumen: "Unicafam ofrece la Beca Universitaria Cafam del 90% para afiliados categorías A y B, descuentos para afiliados a Cafam, para hermanos de estudiantes y para graduados y empleados.",
  },
  "Fundación Universitaria Católica Luis Amigó": {
    ayudas: ["Becas parciales o totales por dificultades económicas", "Auxilios económicos para estudiantes", "Descuento para egresados en posgrados", "Descuentos por convenio con Unioncoop para colaboradores y familias"],
    resumen: "La Universidad Católica Luis Amigó contempla becas parciales o totales para estudiantes con difíciles condiciones económicas y auxilios económicos, y publica descuentos para sus egresados en posgrados y por convenio con Unioncoop para colaboradores del sector solidario y sus familias.",
  },
  "Fundación Universitaria Católica Lumen Gentium": {
    ayudas: ["Beca por promedio académico (hasta 50%)", "Beca de Excelencia (100%) para mejores bachilleres de colegios arquidiocesanos", "Apoyo Económico para estudiantes con dificultades financieras", "Apoyo Lumenista (alivio económico con horas de servicio institucional)", "Beneficio por convenio para víctimas, comunidades afrodescendientes e indígenas"],
    resumen: "Unicatólica otorga becas por promedio académico y de excelencia, apoyo económico a estudiantes con dificultades financieras y beneficios por convenio para poblaciones vulnerables.",
  },
  "Fundación Universitaria Cervantes San Agustín (UNICERVANTES)": {
    ayudas: ["Beca institucional Mi Vocación (hasta 35% en el primer semestre)", "Beca del 20% en los semestres siguientes", "Descuento por pronto pago (5%)"],
    resumen: "UNICERVANTES ofrece la Beca institucional Mi Vocación en pregrado y posgrado, con mayor cobertura en el primer semestre, y descuento por pronto pago.",
  },
  "Fundación Universitaria CIDCA": {
    ayudas: [],
    resumen: "",
  },
  "Fundación Universitaria Claretiana": {
    ayudas: ["Beca por parentesco (10%) para familiares estudiando en la institución", "Estímulo a Graduados (10% a 30% en pregrado, posgrado y educación continuada)", "Crédito ICETEX"],
    resumen: "Uniclaretiana cuenta con un Fondo de Becas que incluye beca por parentesco, estímulos para graduados que continúan su formación y financiación con crédito ICETEX.",
  },
  "Fundación Universitaria Colombo Internacional (UNICOLOMBO)": {
    ayudas: ["Beca Unicolombo Educando (hasta 40%) para estudiantes nuevos de primer semestre", "Becas por Sisbén (20% y 30%)", "Becas de excelencia, artísticas y deportivas", "Becas Cartagena 500 Años y Ceres", "Crédito ICETEX"],
    resumen: "Unicolombo ofrece la Beca Unicolombo Educando de hasta el 40% para estudiantes nuevos, becas por Sisbén, becas de excelencia, artísticas y deportivas, y crédito ICETEX.",
  },
  "Fundación Universitaria Comfamiliar Risaralda": {
    ayudas: ["Beca de Excelencia Académica (100% de la matrícula, una por programa cada semestre)", "Beca por mejores resultados en Saber TyT (50%) y Saber PRO (exoneración de derechos de grado)", "Beca para deportista de alto rendimiento y exponente cultural (50%)", "Beca al bachiller Comfamiliar (100%)", "Auxilios socioeconómicos y auxilio de transporte para estudiantes en vulnerabilidad"],
    resumen: "Otorga becas de excelencia académica, por resultados en las pruebas Saber y por talento deportivo o cultural, además de auxilios socioeconómicos y de transporte. También ofrece descuentos para afiliados a la caja de compensación, sus familiares y egresados de sus institutos.",
  },
  "Fundación Universitaria Comfenalco Santander": {
    ayudas: ["Subsidio en la matrícula para afiliados a Comfenalco Santander categorías A y B", "Becas por excelencia académica y laboral (30%)", "Auxilios socioeconómicos para estudiantes en situación de vulnerabilidad", "Descuentos para hermanos y familiares de empleados", "Financiación con ICETEX y crédito social de la caja de compensación"],
    resumen: "Ofrece subsidios de matrícula a los afiliados a Comfenalco Santander, becas por excelencia académica y laboral, y auxilios socioeconómicos para estudiantes en vulnerabilidad. También aplica descuentos para hermanos y familiares de empleados.",
  },
  "Fundación Universitaria Compensar": {
    ayudas: ["Becas Compensar para afiliados categorías A y B (hasta 75% de la matrícula)", "Beca académica por puntaje Saber 11 para afiliados categorías A y B (hasta 75%)", "Auxilio financiero para estudiantes antiguos (40%)", "Descuento del 10% para afiliados categoría C, independientes y pensionados"],
    resumen: "Ofrece becas de hasta el 75% de la matrícula a los afiliados a Compensar de categorías A y B, incluidos los nuevos estudiantes con buen puntaje Saber 11, y un auxilio financiero para estudiantes antiguos. Los afiliados de categoría C, independientes y pensionados reciben un descuento del 10%.",
  },
  "Fundación Universitaria de Ciencias de la Salud (FUCS)": {
    ayudas: ["Programa Sembrando Futuro: becas por excelencia académica y vulnerabilidad económica", "Beca por mejores resultados ICFES, la única disponible desde primer semestre", "Beca por rendimiento académico a los mejores promedios de cada curso", "Beca socioeconómica para estudiantes en situación de vulnerabilidad", "Beca por relación institucional para hijos de la comunidad universitaria"],
    resumen: "Su programa Sembrando Futuro apoya a estudiantes de pregrado y posgrado con excelencia académica y dificultades económicas, con becas por rendimiento, por mejores ICFES, socioeconómicas y por relación institucional. También ofrece descuentos por convenio con Compensar en programas técnicos y tecnológicos.",
  },
  "Fundación Universitaria de Popayán": {
    ayudas: ["Descuentos por convenios para hermanos, egresados SENA, víctimas del conflicto, comunidades indígenas y Policía", "Beneficios por Saber PRO: beca completa de posgrado al Top 10 nacional y media beca al Top 50 nacional", "Becas Mundo Mujer – Semillero Rural: matrícula y auxilios para jóvenes rurales del Cauca"],
    resumen: "Ofrece descuentos por convenios con entidades y poblaciones como hermanos que estudian juntos, egresados SENA, víctimas del conflicto y comunidades indígenas, y premia los mejores resultados en Saber PRO con becas de posgrado. En alianza con la Fundación Mundo Mujer, acoge becas con matrícula y auxilios para jóvenes rurales del Cauca.",
  },
  "Fundación Universitaria de San Gil": {
    ayudas: ["Becas por mérito académico", "Incentivos familiares", "Descuentos por convenios", "Crédito directo institucional sin interés, con pago inicial y cuotas fijas"],
    resumen: "Publica becas por mérito, incentivos familiares y descuentos por convenios, regulados en sus resoluciones de descuentos y becas, y ofrece crédito directo sin interés para pagar la matrícula en cuotas.",
  },
  "Fundación Universitaria del Área Andina": {
    ayudas: ["Beca 3xTuFuturo: descuento escalonado en los tres primeros semestres de pregrado (hasta 30% en el primero)", "Fondo Areandino (hasta 30% de descuento en la matrícula)", "Descuentos para graduados y sus familiares en pregrado y posgrado", "Descuento para egresados del SENA", "Descuento por pago anticipado de la matrícula"],
    resumen: "Ofrece la beca 3xTuFuturo para nuevos estudiantes de pregrado y el Fondo Areandino, además de descuentos para graduados y sus familiares, para egresados del SENA y por pago anticipado.",
  },
  "Fundación Universitaria del Espinal (FUNDES)": {
    ayudas: ["Beca FUNDES (50% del semestre al mejor promedio de cada programa)", "Beca para deportistas o artistas destacados", "Convenio con la Alcaldía de El Espinal: incentivo del 40% sobre el semestre", "Descuento del 20% para policías y sus familiares hasta tercer grado", "Descuento del 10% para afiliados a Comfenalco Tolima"],
    resumen: "Premia el mejor promedio de cada programa con una beca del 50% y apoya a deportistas y artistas destacados. Ofrece descuentos por convenios con la Alcaldía de El Espinal, la Policía Nacional y Comfenalco Tolima.",
  },
  "Fundación Universitaria Horizonte": {
    ayudas: ["Auxilios económicos en la matrícula (25% a 60%)", "Auxilio para habitantes de Cota en alianza con la alcaldía municipal", "Descuento para empresas aliadas", "Auxilios económicos para programas técnicos laborales"],
    resumen: "Ofrece auxilios económicos de entre el 25% y el 60% de la matrícula en pregrados, especializaciones y técnicos laborales, y apoyos especiales para habitantes de Cota y para empresas aliadas.",
  },
  "Fundación Universitaria INPAHU": {
    ayudas: ["Beca Vamos a la U (40% en pregrado y 35% en posgrado durante toda la carrera, con inscripción cubierta)"],
    resumen: "Su programa Vamos a la U otorga una beca del 40% en pregrado y del 35% en posgrado durante todos los semestres, con la inscripción cubierta, para nuevos aspirantes, incluidos egresados del SENA y quienes homologan desde otra institución.",
  },
  "Fundación Universitaria Juan de Castellanos": {
    ayudas: ["Beca por puntaje Saber 11 (50%)", "Beca de alimentación Apadrinando Sueños (100% subsidiada)", "Descuento para egresados y familiares (10%)", "Descuento para comunidades indígenas, étnicas o en desplazamiento (10%)", "Descuento por homologación SENA (15%)"],
    resumen: "Premia los mejores puntajes Saber 11 con becas del 50% y ofrece la beca de alimentación Apadrinando Sueños, totalmente subsidiada, para estudiantes presenciales. También descuenta matrícula a egresados y familiares, a comunidades indígenas y étnicas, y a quienes homologan desde el SENA.",
  },
  "Fundación Universitaria Juan N. Corpas": {
    ayudas: ["Beca por excelencia académica (50%)", "Becas por alto desempeño en las pruebas Saber 11 y Saber Pro", "Ayuda institucional en Música (50% durante toda la carrera)", "Descuento para hijos de egresados (15%)", "Descuentos para hijos de la Fuerza Pública y del sector cooperativo (10%)"],
    resumen: "Otorga becas del 50% por excelencia académica y por alto desempeño en Saber 11 y Saber Pro, y una ayuda del 50% durante toda la carrera de Música. También descuenta matrícula a hijos de egresados, de la Fuerza Pública y del sector cooperativo, y ofrece un 10% de ingreso en Medicina, Enfermería y Licenciatura en Lenguas Extranjeras.",
  },
  "Fundación Universitaria Konrad Lorenz": {
    ayudas: ["Becas Explora la K para estudiantes de grado 11 que ingresan a pregrado", "Descuento por pronto pago (5%)", "Becas de movilidad: intercambio internacional (80% de descuento en matrícula) y práctica en el extranjero (70%)", "Crédito ICETEX"],
    resumen: "Ofrece becas de ingreso para estudiantes de grado 11 a través de la estrategia Explora la K y descuentos por pronto pago, además de becas de movilidad internacional y financiación con ICETEX.",
  },
  "Fundación Universitaria Los Libertadores": {
    ayudas: ["Beca de hasta el 50% en pregrado presencial o a distancia", "Beca Libertador Apoya Libertador: beca condonable y de sostenimiento para estudiantes con dificultades socioeconómicas", "Descuento para egresados (20% en pregrado y posgrado, extensivo al núcleo familiar)", "Becas-crédito condonables para estudiantes de Cundinamarca", "Apoyo socioeconómico PyGO para la permanencia estudiantil"],
    resumen: "Ofrece becas de hasta el 50% en pregrado, el fondo solidario Libertador Apoya Libertador para estudiantes con dificultades económicas y descuentos del 20% para egresados y sus familias. También publica becas-crédito condonables para estudiantes de Cundinamarca y apoyos socioeconómicos de permanencia.",
  },
  "Fundación Universitaria María Cano": {
    ayudas: ["Beca a la Excelencia Académica (100%, 50% y 30% a los tres mejores promedios de cada programa)", "Estímulos deportivos y culturales (hasta 100% por representación internacional)", "Descuento por convenio con cajas de compensación (20% en pregrado y posgrado, 10% en Fisioterapia)"],
    resumen: "Premia a los tres mejores promedios de cada programa con exenciones del 100%, 50% y 30% de la matrícula, y a los deportistas y artistas que representan a la institución en competencias nacionales e internacionales. También ofrece descuentos por convenio con cajas de compensación.",
  },
  "Fundación Universitaria Navarra (UNINAVARRA)": {
    ayudas: ["Beca de la Excelencia al mayor promedio del periodo académico", "Becas de Honor a los dos mejores promedios de cada programa", "Estímulos culturales, artísticos y deportivos (hasta 20%)", "Descuento para egresados SENA (30% en homologación)"],
    resumen: "Otorga la Beca de la Excelencia al mejor promedio del periodo y Becas de Honor a los dos mejores promedios de cada programa, además de estímulos para quienes representan a la institución en cultura, arte y deporte. Los egresados del SENA reciben un descuento del 30% al homologar.",
  },
  "Fundación Universitaria San Martín": {
    ayudas: ["Becas Elige Creer (hasta 35% durante toda la carrera según el programa)", "Auxilios para familiares de estudiantes y egresados (10%)", "Descuento para egresados que ingresan a otro pregrado (15%) o a un posgrado (10%)", "Auxilio por rendimiento académico (hasta 20%)", "Auxilio para deportistas y artistas destacados que representan a la institución"],
    resumen: "Su programa Elige Creer ofrece becas de hasta el 35% durante toda la carrera para nuevos estudiantes, y otorga auxilios a familiares de estudiantes y egresados, a egresados que continúan estudiando y a quienes se destacan por rendimiento académico, deporte o cultura.",
  },
  "Fundación Universitaria San Mateo": {
    ayudas: ["Incentivos por Saber Pro y Saber TyT (hasta 30% de descuento en la matrícula)", "Media beca para especialización al mejor resultado Saber Pro de cada programa", "Descuento del 50% en derechos de grado al mejor promedio por programa", "Descuento por pronto pago (20% por pago de contado)"],
    resumen: "Premia los mejores desempeños en las pruebas Saber Pro y Saber TyT con descuentos en la matrícula, media beca de especialización y descuento en los derechos de grado. También ofrece descuento por pago de contado de la matrícula.",
  },
  "Fundación Universitaria Tecnológica de Casanare": {
    ayudas: [],
    resumen: "",
  },
  "Fundación Universitaria Tecnológico Comfenalco": {
    ayudas: ["Programa PAXE: auxilios económicos para la permanencia, con descuento del 50% o pago total de una matrícula tecnológica para estudiantes en alta vulnerabilidad", "Incentivos por logros deportivos y culturales (25% a 35%)", "Becas por alto rendimiento deportivo o cultural para nuevos estudiantes", "Descuento para afiliados a Comfenalco (10%)", "Becas Cartagena 500 Años: fondo distrital con financiación de la matrícula para jóvenes cartageneros"],
    resumen: "Su programa PAXE apoya con auxilios económicos a estudiantes en vulnerabilidad para pagar la matrícula tecnológica, y premia el rendimiento deportivo y cultural con descuentos. También ofrece descuento a afiliados a Comfenalco y acoge el fondo distrital Becas Cartagena 500 Años.",
  },
  "Fundación Universitaria UNICOC (Colegios de Colombia)": {
    ayudas: ["Beca Jorge Arango Tamayo para estudiantes desde segundo semestre, con promedio superior a 4.0 y estrato máximo 3", "Descuento para aspirantes de Tocancipá en alianza con la Alcaldía (30%)"],
    resumen: "Otorga la Beca Jorge Arango Tamayo a estudiantes de pregrado desde segundo semestre con alto promedio y estrato máximo 3, y ofrece descuentos a aspirantes de Tocancipá en alianza con la Alcaldía municipal.",
  },
  "Institución Universitaria Antonio José Camacho (UNIAJC)": {
    ayudas: ["Política de gratuidad en la matrícula (Puedo Estudiar)", "Auxilios de sostenimiento: transporte, alimentación, manutención y alojamiento para estudiantes en vulnerabilidad socioeconómica", "Becas FUNIAJC – Plan Genio: exenciones para bachilleres destacados por Saber Pro y por logros académicos, deportivos y culturales", "Descuento del 20% para estudiantes sin ningún beneficio financiero", "Descuento por votación (10%)"],
    resumen: "Como institución pública, aplica la política de gratuidad en la matrícula y entrega auxilios de transporte, alimentación, manutención y alojamiento a estudiantes en vulnerabilidad. Su fundación FUNIAJC otorga becas Plan Genio a bachilleres destacados, y ofrece descuentos por votación y para quienes no tienen otro beneficio.",
  },
  "Institución Universitaria Centro de Estudios Superiores María Goretti": {
    ayudas: ["Beca por rendimiento académico (40% de la matrícula)", "Beca para estudiantes con grado de honor (40% en la profesionalización o en un posgrado)", "Beca por distinciones en Saber TyT y Saber Pro (hasta 40%)", "Subsidio para estudiantes de escasos recursos económicos", "Descuentos para familiares de estudiantes y para egresados"],
    resumen: "Otorga becas del 40% por rendimiento académico, por grado de honor y por distinciones en las pruebas Saber TyT y Saber Pro, además de subsidios para estudiantes de escasos recursos y descuentos para familiares y egresados.",
  },
  "Institución Universitaria CESMAG": {
    ayudas: ["Beca por rendimiento académico (40% de la matrícula)", "Beca para estudiantes con grado de honor (40% en la profesionalización o en un posgrado)", "Beca por distinciones en Saber TyT y Saber Pro (hasta 40%)", "Subsidio para estudiantes de escasos recursos económicos", "Descuentos para familiares de estudiantes y para egresados"],
    resumen: "Otorga becas del 40% por rendimiento académico, por grado de honor y por distinciones en las pruebas Saber TyT y Saber Pro, además de subsidios para estudiantes de escasos recursos y descuentos para familiares y egresados.",
  },
  "Institución Universitaria Colegio Mayor del Cauca": {
    ayudas: ["Proyecto B+EAT: subsidio de alimentación y transporte para estudiantes de estratos 1, 2 y 3"],
    resumen: "Su proyecto B+EAT entrega un subsidio de alimentación y transporte a estudiantes de pregrado de estratos 1, 2 y 3 que no reciben otros incentivos de sostenimiento, para apoyar su permanencia y graduación.",
  },
  "Institución Universitaria de Colombia (Universitaria de Colombia)": {
    ayudas: ["Media beca garantizada en la matrícula", "Descuento por pronto pago", "Financiación directa sin fiadores ni pagarés"],
    resumen: "Ofrece media beca garantizada en la matrícula, descuento por pronto pago y financiación directa sin fiadores ni pagarés para pagar la matrícula en cuotas.",
  },
  "Institución Universitaria de Envigado": {
    ayudas: ["Beca Pro Estampilla (100% de la matrícula y programa alimentario para jóvenes de municipios de Antioquia fuera del Valle de Aburrá)", "Beca de excelencia académica (100% del primer semestre o exoneración de derechos de grado)", "Descuentos de matrícula para egresados (40%), familiares de estudiantes (20%), deportistas y artistas (30%) y residentes de Envigado (20%)", "Política de gratuidad en la matrícula (Puedo Estudiar)", "Descuento en el tiquete del Metro con perfil Estudiante"],
    resumen: "Como institución pública, aplica la política de gratuidad y otorga la Beca Pro Estampilla, que cubre la matrícula y la alimentación de jóvenes de municipios antioqueños fuera del Valle de Aburrá. También premia la excelencia académica y ofrece descuentos a egresados, familiares, deportistas, artistas y residentes de Envigado.",
  },
  "Institución Universitaria de Santa Marta (USM)": {
    ayudas: ["Política de gratuidad en la matrícula (Puedo Estudiar)", "Descuento del 100% en la inscripción para programas tecnológicos"],
    resumen: "Como institución pública, aplica la política de gratuidad en la matrícula para sus programas de pregrado y otorga un descuento del 100% en el valor de la inscripción para sus programas tecnológicos.",
  },
  "Institución Universitaria ITSA": {
    ayudas: ["Política de gratuidad en la matrícula (Puedo Estudiar)", "Beca Inclusión IUB para nuevos estudiantes de comunidades afro, indígenas o desplazadas", "Beca de sostenimiento Tu Talento Permanece: apoyo para alimentación, transporte, materiales y conectividad", "Estímulos por mérito académico, deportivo, cultural e investigativo (hasta 100% de financiación)"],
    resumen: "Como institución pública, aplica la política de gratuidad en la matrícula y ofrece la Beca Inclusión para estudiantes de comunidades afro, indígenas o desplazadas. Su beca de sostenimiento Tu Talento Permanece apoya con alimentación, transporte, materiales y conectividad, y otorga estímulos por mérito académico, deportivo, cultural e investigativo.",
  },
  "Institución Universitaria Marco Fidel Suárez (IUMAFIS)": {
    ayudas: ["Descuento para egresados (30% en todos los programas)", "Descuento para egresados SENA (20% en todos los semestres, con inscripción y homologación sin costo)", "Descuentos por convenios con empresas y cooperativas (hasta 20%)", "Descuento para socios fundadores y benefactores (20% en posgrados y profesionales, 15% en licenciaturas y tecnologías)"],
    resumen: "Ofrece descuentos del 30% a sus egresados y del 20% a los egresados del SENA en todos los semestres, además de descuentos por convenios con empresas, cooperativas y entidades aliadas de Bello y el área metropolitana.",
  },
  "Institución Universitaria Salazar y Herrera": {
    ayudas: ["Beca de Excelencia: auxilio parcial o total en la matrícula por rendimiento académico", "Beca Deportiva (25% de descuento en la matrícula)", "Beca Cultural y Artística (25% de descuento en la matrícula)", "Beca de Solidaridad e Inclusión para estudiantes en situación de vulnerabilidad", "Descuentos por convenios (20% para colegios arquidiocesanos, SENA, egresados y fondos de empleados)"],
    resumen: "Otorga becas de excelencia, deportivas y culturales, y la Beca de Solidaridad e Inclusión para estudiantes en situación de vulnerabilidad. También aplica descuentos del 20% por convenios con colegios arquidiocesanos, el SENA, egresados y fondos de empleados.",
  },
  "Instituto Tecnológico Metropolitano (ITM)": {
    ayudas: ["Matrícula Cero de Sapiencia (hasta 100% de la matrícula)", "Beca de Excelencia por el mejor promedio", "Becas de Honor (50% de la matrícula)", "Restaurante Universitario (alimentación)", "Apoyos económicos para la matrícula"],
    resumen: "El ITM ofrece becas por excelencia académica, alimentación a través del Restaurante Universitario y apoyos económicos para la matrícula de estudiantes de pregrado en situación de vulnerabilidad; los admitidos también pueden acceder a Matrícula Cero de Sapiencia.",
  },
  "Politécnico Colombiano Jaime Isaza Cadavid": {
    ayudas: ["Fondo Alimentario Luis Fernando Montoya", "Tiquete Bus y Tiquete Metro-Cívica", "Matrícula Cero (Sapiencia)", "Becas Regiones (Gilberto Echeverri)", "Descuentos en posgrado por excelencia, deporte y para graduados (hasta 50%)"],
    resumen: "El Politécnico ofrece alimentación y transporte a estudiantes vulnerables de estratos 1 y 2, Matrícula Cero y Becas Regiones para sus sedes regionales, y descuentos de posgrado por excelencia académica, deporte y por ser graduado.",
  },
  "Politécnico Grancolombiano": {
    ayudas: ["Becas semestrales (25% a 100% de la matrícula)", "Alivios económicos de hasta 45% en la matrícula", "Descuento del 20% en posgrado para egresados y sus familiares", "Descuentos por convenio y para hermanos, cónyuges y padres e hijos", "Crédito directo CrediPoli y fondos ICETEX"],
    resumen: "El Politécnico Grancolombiano entrega cada semestre entre 1.200 y 1.500 becas con coberturas del 25% al 100% de la matrícula para estudiantes nuevos y antiguos, además de alivios económicos, descuentos para egresados y familiares, y crédito directo propio.",
  },
  "Pontificia Universidad Javeriana": {
    ayudas: ["Beca Bachiller Destacado (80% de la matrícula)", "Beca Ingresa por necesidad económica (hasta 50%)", "Beca Semestral por la Excelencia Académica (80%)", "Beca Rectoría para la permanencia", "Descuentos para familias javerianas y egresados"],
    resumen: "La Javeriana ofrece becas por excelencia académica y por necesidad económica para admitidos y estudiantes de pregrado, además de la Beca Rectoría para quienes enfrentan dificultades para continuar y descuentos para familias con varios miembros estudiando y para egresados que cursan posgrado.",
  },
  "Tecnológico de Antioquia": {
    ayudas: ["Política de Gratuidad (Puedo Estudiar)", "Matrícula Cero de Sapiencia", "Becas de los fondos Sapiencia", "Becas y convenios con municipios y fundaciones", "Descuento electoral"],
    resumen: "El Tecnológico de Antioquia, institución pública, aplica la Política de Gratuidad del Gobierno Nacional y gestiona becas de los fondos Sapiencia y convenios con municipios y fundaciones para sus estudiantes de pregrado.",
  },
  "Tecnológico de Antioquia (Institución Universitaria)": {
    ayudas: ["Política de Gratuidad (Puedo Estudiar)", "Matrícula Cero de Sapiencia", "Becas de los fondos Sapiencia", "Becas y convenios con municipios y fundaciones", "Descuento electoral"],
    resumen: "El Tecnológico de Antioquia, institución pública, aplica la Política de Gratuidad del Gobierno Nacional y gestiona becas de los fondos Sapiencia y convenios con municipios y fundaciones para sus estudiantes de pregrado.",
  },
  "Unidad Central del Valle del Cauca (UCEVA)": {
    ayudas: ["Becas por rendimiento académico (100% al primer puesto y 50% al segundo)", "Política de Gratuidad (Puedo Estudiar)", "Renta Joven", "Apoyos de sostenimiento"],
    resumen: "La UCEVA otorga becas por rendimiento académico a los mejores promedios de cada programa y aplica la Política de Gratuidad y Renta Joven para estudiantes vulnerables de pregrado.",
  },
  "Unidades Tecnológicas de Santander": {
    ayudas: ["Política de Gratuidad (Puedo Estudiar)", "Beca por Excelencia Académica", "Beca por Saber TyT y Saber Pro", "Beca por Excelencia Deportiva y Cultural", "Beca al Emprendimiento"],
    resumen: "Las UTS, institución pública, aplican la Política de Gratuidad y otorgan becas por excelencia académica, resultados en Saber TyT y Saber Pro, deporte, cultura y emprendimiento, según su Reglamento de Estímulos y Distinciones.",
  },
  "Unidades Tecnológicas de Santander (UTS)": {
    ayudas: ["Política de Gratuidad (Puedo Estudiar)", "Beca por Excelencia Académica", "Beca por Saber TyT y Saber Pro", "Beca por Excelencia Deportiva y Cultural", "Beca al Emprendimiento"],
    resumen: "Las UTS, institución pública, aplican la Política de Gratuidad y otorgan becas por excelencia académica, resultados en Saber TyT y Saber Pro, deporte, cultura y emprendimiento, según su Reglamento de Estímulos y Distinciones.",
  },
  "Universidad Antonio Nariño": {
    ayudas: ["Beca Antonio Nariño (hasta 100% de la matrícula)", "Beca por Mérito Académico", "Bono de Auxilio de Transporte", "Descuentos por rendimiento académico, monitorías, egresados y familiares", "Jóvenes a la E (la universidad asume hasta 70%)"],
    resumen: "La Universidad Antonio Nariño ofrece becas por mérito y necesidad económica que pueden cubrir hasta el 100% de la matrícula, un bono de auxilio de transporte para prácticas fuera de Bogotá y descuentos por rendimiento, monitorías, egresados y familiares.",
  },
  "Universidad Autónoma de Bucaramanga (UNAB)": {
    ayudas: ["Beca a la Excelencia Académica (90% al mejor PGA y 50% al mejor PPA)", "Descuento por Colegio Preferencial (10%)", "Descuento por Homologación SENA (20%)", "Descuento SISBEN (20%)", "Descuento por Convenio Empresarial (10% o 20%)"],
    resumen: "La UNAB otorga becas de excelencia académica a los mejores promedios de cada carrera y descuentos por colegio en convenio, homologación SENA, SISBEN y convenio empresarial para admitidos a pregrado.",
  },
  "Universidad Autónoma de Colombia": {
    ayudas: ["Becas y auxilios educativos (Acuerdo 520)", "Becas de Bienestar Universitario (50%)", "Descuentos por convenios con entidades y cajas de compensación", "Crédito ICETEX", "Apoyo económico por programa para nuevos estudiantes (20% a 50%)"],
    resumen: "La Universidad Autónoma de Colombia otorga becas y auxilios educativos según su reglamento institucional, becas de Bienestar Universitario y descuentos por convenios con entidades, además de crédito ICETEX.",
  },
  "Universidad Autónoma de las Américas": {
    ayudas: ["Beca Bachilleres + Tesos (hasta 100% de la matrícula)", "Beca Bachilleres + Tesos segundo lugar (50%)", "Beca Bachilleres + Tesos tercer lugar (20%)"],
    resumen: "La institución, hoy Institución Universitaria Visión de las Américas (uam.edu.co), otorga becas por concurso académico a bachilleres y estudiantes de grado 11 que aspiran a primer semestre, con coberturas de hasta el 100% según el puntaje obtenido.",
  },
  "Universidad Autónoma de Manizales": {
    ayudas: ["Becas Jóvenes +PRO por puntaje Saber 11 (hasta 75%)", "Plan Estudia (tarifa preferencial para estratos 1, 2 y 3)", "Beca Más Ingenieras UAM (70% para mujeres en ingeniería)", "Becas deportivas", "Beca para mejores bachilleres"],
    resumen: "La Universidad Autónoma de Manizales ofrece becas por puntaje Saber 11, tarifas preferenciales por estrato para estudiantes de bajos ingresos, becas para mujeres en ingeniería, becas deportivas y becas para los mejores bachilleres.",
  },
  "Universidad Autónoma de Occidente": {
    ayudas: ["Premio a la Excelencia Académica para Bachilleres (hasta 100% el primer semestre)", "Beca Mérito Académico por Saber 11 (80% el primer semestre)", "Beca Somos UAO para colegios aliados (20%)", "Beca por Siempre UAO para egresados en posgrado (40%)", "Descuento para hijos de egresados (20%)"],
    resumen: "La UAO otorga becas por puntaje Saber 11 y excelencia de bachilleres que pueden cubrir hasta el 100% del primer semestre, becas para egresados de colegios aliados y descuentos para egresados e hijos de egresados.",
  },
  "Universidad Autónoma del Caribe": {
    ayudas: ["Becas, auxilios y descuentos educativos (hasta 40% para estudiantes nuevos)", "Descuento del 20% por pronto pago", "Descuento del 40% para representantes estudiantiles", "Descuentos por convenios con empresas y entidades", "Crédito ICETEX"],
    resumen: "La Universidad Autónoma del Caribe otorga becas, auxilios y descuentos educativos según su reglamento de becas, con descuentos por pronto pago, por representación estudiantil y por convenios con empresas y entidades.",
  },
  "Universidad Autónoma Latinoamericana (UNAULA)": {
    ayudas: ["Becas por excelencia académica y méritos", "Beca Rosita Turizo de Trujillo (100% para mujeres en ingenierías)", "Descuento del 20% para egresados", "Descuentos por convenios con entidades"],
    resumen: "La UNAULA publica descuentos, becas por excelencia académica y méritos y convenios con entidades, y ofrece becas del 100% para mujeres que ingresen a ingenierías y descuento para sus egresados.",
  },
  "Universidad Católica de Colombia": {
    ayudas: ["Becas por rendimiento académico al mejor promedio", "Becas de Bienestar por representación deportiva y cultural", "Auxilios por monitorías y mentorías académicas", "Descuento del 10% en posgrado para egresados", "Crédito ICETEX"],
    resumen: "La Universidad Católica de Colombia otorga becas por rendimiento académico y por representar a la institución en deporte y cultura, auxilios por monitorías y mentorías, y descuento en posgrado para sus egresados.",
  },
  "Universidad Católica de Manizales": {
    ayudas: ["Beca Top por puntaje Saber 11 (40%)", "Beca por Rendimiento Académico (40%)", "Beca de Equidad por dificultades económicas", "Beca de Compensación (30%)", "Descuentos por estrato, para hermanos y para deportistas y artistas"],
    resumen: "La Universidad Católica de Manizales ofrece becas por puntaje Saber 11 y por rendimiento académico, becas de equidad y de compensación para estudiantes con dificultades económicas, y descuentos por estrato, para hermanos y para deportistas y artistas.",
  },
  "Universidad Católica de Oriente": {
    ayudas: ["Becas de alianzas con entidades (hasta 100% de la matrícula)", "Becas municipales de Rionegro, La Unión y Marinilla", "Beca Sembrando Futuro para bachilleres de colegios públicos", "Descuento del 10% por convenio con cooperativas"],
    resumen: "La Universidad Católica de Oriente apoya a sus estudiantes con becas de alianzas con entidades públicas y privadas, becas municipales para matrícula y sostenimiento, y descuentos por convenio con cooperativas del Oriente antioqueño.",
  },
  "Universidad Católica de Pereira": {
    ayudas: ["Descuento por mejor resultado en Saber 11 (25%)", "Descuento para el mejor bachiller de Risaralda (30%)", "Descuento para deportistas de alto rendimiento (20%)", "Descuento para comunidades afro, indígenas y víctimas del conflicto (25%)", "Descuento para egresados de colegios en convenio (20%)"],
    resumen: "La Universidad Católica de Pereira ofrece descuentos por resultados Saber 11 y por ser el mejor bachiller del colegio o de Risaralda, para deportistas de alto rendimiento, comunidades afro, indígenas y víctimas del conflicto, y para egresados de colegios en convenio.",
  },
  "Universidad Católica Luis Amigó": {
    ayudas: ["Becas parciales o totales por dificultades económicas", "Auxilios económicos para estudiantes", "Descuento para egresados en posgrados", "Descuentos por convenio con Unioncoop para colaboradores y familias"],
    resumen: "La Universidad Católica Luis Amigó contempla becas parciales o totales para estudiantes con difíciles condiciones económicas y auxilios económicos, y publica descuentos para sus egresados en posgrados y por convenio con Unioncoop para colaboradores del sector solidario y sus familias.",
  },
  "Universidad Central": {
    ayudas: ["Descuento Mejores Bachilleres por puntaje Saber 11 (hasta 25%)", "Descuento por pronto pago", "Descuentos para familiares de estudiantes y egresados", "Descuentos por convenios con entidades", "Crédito ICETEX"],
    resumen: "La Universidad Central otorga descuentos por puntaje Saber 11 a los mejores bachilleres, por pronto pago, para familiares de estudiantes y egresados y por convenios con entidades, además de crédito ICETEX.",
  },
  "Universidad CES": {
    ayudas: ["Beca Compromiso con la Excelencia (100% de la matrícula)", "Beca para hijos de empleados (100% de la matrícula)", "Descuento por pronto pago (5%)", "Descuento para familiares estudiando simultáneamente (5%)", "Descuento para egresados en pregrado y posgrado (10%)"],
    resumen: "La Universidad CES otorga becas de hasta el 100% de la matrícula por excelencia y compromiso académico y para hijos de empleados, además de descuentos por pronto pago, para familiares que estudian a la vez y para egresados.",
  },
  "Universidad Colegio Mayor de Cundinamarca": {
    ayudas: ["Política de Gratuidad (Puedo Estudiar)", "Apoyo de Transporte Urbano", "Apoyo de Nutrición", "Apoyo de sostenimiento socioeconómico"],
    resumen: "La Universidad Colegio Mayor de Cundinamarca, institución pública, aplica la Política de Gratuidad y ofrece apoyos de bienestar de transporte urbano, nutrición y sostenimiento socioeconómico para estudiantes de bajos recursos.",
  },
  "Universidad Cooperativa de Colombia": {
    ayudas: ["Beca por Excelencia Académica (90% al mejor promedio y 70% al segundo)", "Beca por mejor resultado Saber 11 del departamento (100% el primer semestre)", "Beca por mérito deportivo, artístico o cultural (50%)", "Descuento del 20% para egresados y del 15% para su grupo familiar", "Beca Futuro (hasta 20%)"],
    resumen: "La Universidad Cooperativa de Colombia otorga becas por excelencia académica y por el mejor resultado Saber 11 del departamento, por mérito deportivo, artístico o cultural, y descuentos para egresados, su grupo familiar y estudiantes nuevos.",
  },
  "Universidad de América": {
    ayudas: [],
    resumen: "La universidad indica en su web que ofrece becas por excelencia académica, descuentos y convenios de financiación, sin detallar los programas; además participa en la alianza de becas con la Agencia Atenea de Bogotá, que cubre el 100% de la matrícula para egresados de colegios oficiales.",
  },
  "Universidad de Antioquia": {
    ayudas: ["Matrícula Cero UdeA y Política de Gratuidad (Puedo Estudiar)", "Servicio de alimentación (bono de alimentación)", "Tiquete Estudiantil Metro (50%)", "Sistema de Estímulos Académicos (monitorías con estímulo económico)", "Renta Joven"],
    resumen: "La Universidad de Antioquia ofrece matrícula cero propia y la Política de Gratuidad nacional, alimentación para estudiantes vulnerables de estratos 1, 2 y 3, descuento del 50% en el tiquete del Metro y estímulos económicos por monitorías, además de Renta Joven.",
  },
  "Universidad de Bogotá Jorge Tadeo Lozano": {
    ayudas: ["Descuento por puntaje Saber 11 (25% con 300 puntos o más)", "Descuento adicional por pago anticipado (5%)", "Descuento del 10% en programas de franja nocturna", "Becas-crédito FEST Atenea (hasta 100% de la matrícula)"],
    resumen: "La Tadeo ofrece descuentos por puntaje Saber 11 y por pago anticipado, descuento en programas nocturnos y participa como institución aliada de FEST Atenea, con becas-crédito para jóvenes de Bogotá de estratos 1 a 4.",
  },
  "Universidad de Boyacá": {
    ayudas: ["Beca a los tres mejores bachilleres de cada colegio", "Beca por mejor puntaje Saber 11 del colegio (30% al mejor)", "Beca por excelencia académica al mejor promedio (15%)", "Beca Familias (10% al segundo miembro, 12% al tercero y 15% en adelante)", "Beca para técnicos y tecnólogos egresados del SENA (15%)"],
    resumen: "La Universidad de Boyacá otorga becas a los mejores bachilleres y a los mejores puntajes Saber 11 de cada colegio, por excelencia académica, a familias con varios miembros estudiando y a técnicos y tecnólogos egresados del SENA.",
  },
  "Universidad de Caldas": {
    ayudas: ["Política de Gratuidad (Puedo Estudiar)", "Subsidio de alimentación (almuerzo)", "Residencias estudiantiles gratuitas", "Becas de compensación", "Descuento por estudio socioeconómico del Comité de Matrículas (hasta 70%)"],
    resumen: "La Universidad de Caldas, institución pública, aplica la Política de Gratuidad y ofrece subsidio de alimentación, residencias estudiantiles gratuitas, becas de compensación y descuentos por estudio socioeconómico para estudiantes de bajos recursos.",
  },
  "Universidad de Cartagena": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Descuento por Cooperación a la Vida Universitaria", "Apoyos socioeconómicos y Plan Padrino"],
    resumen: "Universidad pública: la matrícula de pregrado es gratuita para quienes cumplen los requisitos de la política de gratuidad. Bienestar Universitario ofrece además apoyos socioeconómicos, el Plan Padrino y un descuento en matrícula para estudiantes que prestan servicio a la vida universitaria con buen promedio.",
  },
  "Universidad de Ciencias Aplicadas y Ambientales (UDCA)": {
    ayudas: ["Beca de excelencia académica (hasta 40%)", "Descuento por convenio con municipios", "Descuento para hijos de egresados", "Descuento para hermanos", "Estímulo por representación científica, cultural o deportiva"],
    resumen: "Universidad privada que premia la excelencia académica de sus estudiantes y ofrece descuentos por convenios con municipios vecinos, por ser hijo de egresado o por tener hermanos estudiando en la institución.",
  },
  "Universidad de Córdoba": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Becas trabajo", "Almuerzos subsidiados", "Residencias universitarias", "Fondo de Bienestar Estudiantil"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. Su Bienestar Institucional ofrece becas trabajo, almuerzos subsidiados, residencias universitarias y un fondo que financia la matrícula de estudiantes con dificultades económicas.",
  },
  "Universidad de Cundinamarca": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Exoneraciones de matrícula (hasta 100%)", "Hogar Universitario", "Restaurante universitario", "Programa de conectividad móvil"],
    resumen: "Universidad pública con gratuidad en pregrado. Bienestar Universitario otorga exoneraciones de matrícula por dificultades económicas o por actuaciones sobresalientes, además de alojamiento y alimentación completa en el Hogar Universitario, restaurante universitario y conectividad móvil.",
  },
  "Universidad de Ibagué": {
    ayudas: ["Beca Talento Tolima (30%)", "Beca de Fortalecimiento de Programas (30%)", "Matrícula de honor (100%)", "Beca ¡Vamos pa' lante!", "Descuentos por convenios y por hijo de graduado"],
    resumen: "Universidad privada que beca a los mejores puntajes Saber 11 del Tolima y a quienes ingresan a Contaduría, Diseño o Biología Ambiental. También apoya con becas de filantropía a estudiantes con dificultades financieras y ofrece descuentos por convenios con cajas de compensación y por ser hijo de graduado.",
  },
  "Universidad de la Amazonia": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Programa Subsidio Alimentario", "Programa Tablet's Uniamazonia", "Renta Joven"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. Su Bienestar Universitario entrega subsidio alimentario a estudiantes de Sisbén A y B y tabletas a estudiantes vulnerables, y acompaña a los beneficiarios del programa nacional Renta Joven.",
  },
  "Universidad de la Costa (CUC)": {
    ayudas: ["Beca Talento (100% de la matrícula)", "Beca Opción Atlántico", "Becas por logros académicos, deportivos y culturales (hasta 50%)", "Becas para egresados CUC", "Becas por convenio empresarial"],
    resumen: "Universidad privada que cubre toda la carrera a los 10 mejores puntajes Saber 11 entre sus inscritos y beca a jóvenes líderes del Atlántico. También otorga becas por logros académicos, deportivos y culturales, y descuentos a sus egresados y a empleados de empresas en convenio.",
  },
  "Universidad de La Guajira": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Subsidio de alimentación", "Beca Talento (Fundación Fondecor)"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. Bienestar Universitario ofrece subsidio de alimentación en sus sedes y publica la Beca Talento de la Fundación Fondecor para jóvenes guajiros con excelencia académica.",
  },
  "Universidad de La Sabana": {
    ayudas: ["Beca Excelencia por programa académico (50% - 100%)", "Beca Excelencia Estudiante Meritorio (100%)", "Beca Talento Sabana", "Beca Sabana por convenios"],
    resumen: "Universidad privada con un programa de becas que premia la excelencia académica y personal, con coberturas de hasta el 100% de la matrícula. La Beca Talento Sabana apoya a estudiantes sobresalientes con dificultades económicas y hay becas por convenios con colegios, alcaldías y empresas.",
  },
  "Universidad de La Salle": {
    ayudas: ["Beca Académica de Honor (75%, 50% y 25%)", "Beca San Juan Bautista de La Salle (25%)", "Programa de Becas Talento Rural", "Becas para hijos y cónyuges de docentes y administrativos (25% - 50%)", "Descuentos por convenios"],
    resumen: "Universidad privada que reconoce con becas a los estudiantes con mejor desempeño académico de cada programa y a quienes se destacan en investigación, deporte, cultura o proyección social. Tiene además un programa de becas para jóvenes rurales y descuentos para familiares de docentes y administrativos y por convenios con entidades.",
  },
  "Universidad de los Andes": {
    ayudas: ["Beca Quiero Estudiar (hasta 95%)", "Beca Pa'lante Pacífico (98%)", "Beca Preferente (50%)", "Préstamo ProgresAndes (75% sin interés)", "Descuento por hermanos"],
    resumen: "Universidad privada cuyo programa Quiero Estudiar cubre hasta el 95% de la matrícula de jóvenes con excelencia académica y necesidad económica demostrada. Ofrece además becas para estudiantes del litoral Pacífico, descuentos en ingenierías, un préstamo sin interés y descuento por hermanos.",
  },
  "Universidad de los Llanos": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Apoyos económicos a la matrícula", "Descuentos socioeconómicos", "Reliquidación de matrícula", "Ayudas tecnológicas y alimentarias"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. Su Bienestar Institucional asigna apoyos económicos, descuentos socioeconómicos y reliquidaciones de matrícula con previo estudio socioeconómico, además de ayudas tecnológicas y alimentarias para los estudiantes más vulnerables.",
  },
  "Universidad de Manizales": {
    ayudas: ["Becas MeMo (50%, 40% y 30%)", "Becas BIEN (hasta 60%)", "Beca por situación económica (25%)", "Beca de excelencia académica", "Becas de alimentación"],
    resumen: "Universidad privada que beca según el puntaje Saber 11 y Saber TyT, y ofrece descuentos de hasta el 60% a estudiantes que trabajan y estudian en jornada nocturna. También otorga becas por situación económica, por excelencia académica y subsidios de alimentación.",
  },
  "Universidad de Medellín": {
    ayudas: ["Beca Social (hasta 100%)", "Matrícula de honor", "Auxilio alimentario", "Descuentos por convenios", "Matrícula por estratos"],
    resumen: "Universidad privada cuya Beca Social cubre hasta el 100% de la matrícula de aspirantes con ingresos familiares bajos y buen desempeño en el colegio. Premia con matrícula de honor al mejor promedio de cada facultad, ofrece auxilio alimentario y descuentos por convenios, y liquida la matrícula según el estrato.",
  },
  "Universidad de Nariño": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Becas de alimentación", "Auxilio de Arrendamiento", "Fondo de Solidaridad", "Reliquidación de matrícula"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. Su área de Promoción Socioeconómica ofrece becas de alimentación, auxilio para el pago de arriendo, reliquidación de matrícula y un Fondo de Solidaridad para estudiantes en calamidad doméstica o dificultad socioeconómica.",
  },
  "Universidad de Pamplona": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Becas trabajo", "Comedor estudiantil", "Auxilios de transporte y alimentación", "Descuentos por pertenencia a grupos priorizados"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. Su Centro de Bienestar Universitario ofrece becas trabajo, comedor estudiantil, auxilios de transporte y alimentación, y descuentos para madres cabeza de familia, desplazados, indígenas y otros grupos priorizados.",
  },
  "Universidad de San Buenaventura": {
    ayudas: ["Beca por Excelencia Académica (50%)", "Beca al Mérito Deportivo y Cultural (30%)", "Beca Egresados e Hijos de Egresados (15%)", "Beca Franciscana", "Apoyo Social (hasta 20%)"],
    resumen: "Universidad privada con 9 becas y descuentos educativos. Premia al mejor promedio de cada programa y a estudiantes destacados en deporte y cultura, ofrece descuentos a egresados y sus hijos y a egresados de colegios franciscanos, y un apoyo social para estudiantes con necesidades socioeconómicas.",
  },
  "Universidad de Santander": {
    ayudas: ["Descuento por rendimiento académico (hasta 50%)", "Beca por mérito académico según Saber 11 (hasta 30%)", "Becas deportivas", "Becas artístico-culturales", "Descuento para graduados en posgrados"],
    resumen: "Universidad privada con más de 18 becas, descuentos y estímulos. Premia el rendimiento académico de sus estudiantes y el mérito en la prueba Saber 11 de los nuevos ingresos, y otorga becas a deportistas y artistas destacados y descuentos a sus graduados.",
  },
  "Universidad de Santander (UDES)": {
    ayudas: ["Descuento por rendimiento académico (hasta 50%)", "Beca por mérito académico según Saber 11 (hasta 30%)", "Becas deportivas", "Becas artístico-culturales", "Descuento para graduados en posgrados"],
    resumen: "Universidad privada con más de 18 becas, descuentos y estímulos. Premia el rendimiento académico de sus estudiantes y el mérito en la prueba Saber 11 de los nuevos ingresos, y otorga becas a deportistas y artistas destacados y descuentos a sus graduados.",
  },
  "Universidad de Sucre": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Plan Padrino (almuerzo y subsidio de matrícula)", "Reliquidación de matrícula por estudio socioeconómico", "Descuento por grupos culturales y deportivos (50%)", "Descuento por hermanos"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. Su División de Bienestar Social Universitario ofrece el Plan Padrino, con almuerzo subsidiado y subsidio de matrícula para estudiantes de estratos 1 y 2, reliquidación de matrícula por estudio socioeconómico y descuentos por hermanos y por pertenecer a grupos culturales o deportivos.",
  },
  "Universidad del Atlántico": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Auxilio Económico Uniatlántico", "Almuerzos subsidiados"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. La propia universidad cubre con un auxilio económico la matrícula de los estudiantes de pregrado que no quedan cobijados por la gratuidad, y su Bienestar Universitario ofrece almuerzos subsidiados.",
  },
  "Universidad del Cauca": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Almuerzos subsidiados", "Residencias estudiantiles", "Auxilio de transporte"],
    resumen: "Universidad pública con página propia de la política de gratuidad Puedo Estudiar. Su Vicerrectoría de Cultura y Bienestar ofrece almuerzos subsidiados en sus restaurantes universitarios, residencias estudiantiles y auxilios económicos de transporte dentro de su plan de acompañamiento socioeconómico.",
  },
  "Universidad del Magdalena": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Beca Trabajo por Matrícula", "Becas de ayudantía", "Beca para cupos especiales (90%)", "Apoyos de alimentación"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. Ofrece la beca Trabajo por Matrícula, que financia la matrícula a cambio de actividades académicas o administrativas, becas de ayudantía con apoyo económico, una beca del 90% para cupos especiales de poblaciones vulnerables y apoyos de alimentación.",
  },
  "Universidad del Norte": {
    ayudas: ["Beca Mejor Icfes (100%)", "Beca Roble Amarillo (hasta 80%)", "Beca Nutresa (95%)", "Beca Orgullo Caribe", "Beca Excelencia Deportiva"],
    resumen: "Universidad privada con una convocatoria anual de becas para bachilleres del Caribe con destacado desempeño académico. La Beca Mejor Icfes cubre el 100% de la matrícula y apoyos de alimentación, transporte y materiales, y hay becas por mérito, por liderazgo caribeño, deportivas y con aliados como Nutresa.",
  },
  "Universidad del Pacífico": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado.",
  },
  "Universidad del Quindío": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Comedor universitario", "Auxilio de transporte", "Programa de estudiantes auxiliares", "Incentivos a graduados para posgrados"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. Su Bienestar Institucional financia el comedor universitario y el desplazamiento de la comunidad académica, ofrece auxilios económicos a estudiantes auxiliares en docencia, investigación y administración, e incentivos a graduados para cursar posgrados propios.",
  },
  "Universidad del Rosario": {
    ayudas: ["Beca Mérito URosario Pruebas de Estado (hasta 100%)", "Beca Mérito URosario (hasta 50%)", "Becas Sueño Ser UR-Colsubsidio", "Beca Deportista Destacado", "Becas para comunidades afrocolombianas e indígenas"],
    resumen: "Universidad privada que premia con hasta el 100% de la matrícula a los aspirantes con puntajes de excelencia en la prueba Saber 11, y con becas de mérito a egresados de colegios en convenio. Ofrece además becas con Colsubsidio para jóvenes con dificultades económicas, becas deportivas y becas para comunidades afrocolombianas e indígenas.",
  },
  "Universidad del Sinú": {
    ayudas: ["Beca de calidad Elías Bechara Zainúm (100%)", "Beca de calidad Saray Castilla de Bechara (50%)", "Beca al mejor puntaje Saber 11 departamental (100% toda la carrera)", "Becas a mejores bachilleres de colegios con convenio SUMMA", "Descuentos para egresados y familiares (10%)"],
    resumen: "Universidad privada que otorga sus becas y auxilios a través del Fondo Saray Castilla de Bechara. Premia con el 100% de la matrícula al mejor promedio de la universidad y al mejor puntaje Saber 11 departamental, con el 50% al mejor promedio de cada programa, y beca a los mejores bachilleres de colegios en convenio y descuenta a egresados y sus familias.",
  },
  "Universidad del Tolima": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Becas por rendimiento académico y condiciones socioeconómicas", "Programa de Becas Cúbico-Celsia", "Programas de bienestar (alimentación y residencias)"],
    resumen: "Universidad pública donde la gratuidad cubre la matrícula de pregrado de los estudiantes admitidos. Su Sistema de Becas amplía la cobertura a estudiantes con buen rendimiento y vulnerabilidad socioeconómica, y el programa Cúbico-Celsia da apoyo de manutención a estudiantes de estratos 1 y 2 de municipios del Tolima.",
  },
  "Universidad del Valle": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Subsidio económico", "Auxilio de alimentación", "Bono Estudiantil"],
    resumen: "Universidad pública con gratuidad en la matrícula de pregrado. Su área de Desarrollo Humano y Promoción Socioeconómica otorga un subsidio económico mensual a estudiantes de estratos 1, 2 y 3 en situación vulnerable, auxilio de alimentación y un bono estudiantil adicional en sus sedes regionales.",
  },
  "Universidad Distrital Francisco José de Caldas": {
    ayudas: ["Política de gratuidad (Puedo Estudiar)", "Apoyo Alimentario (bonos)"],
    resumen: "Universidad pública de Bogotá con gratuidad en la matrícula de pregrado. Su Oficina de Bienestar Universitario ofrece apoyo alimentario mediante bonos a estudiantes activos de pregrado.",
  },
  "Universidad EAFIT": {
    ayudas: ["Becas Talento y Aliados (40% a 100% de la matrícula)", "Becas Rescate Vamos Pa'lante (95% de la matrícula y auxilio de sostenimiento)", "Beca Sapiencia a mejores bachilleres por Saber 11", "Becas para deportistas de alto rendimiento", "Matrícula de Honor"],
    resumen: "Ofrece becas por talento, liderazgo y excelencia académica que cubren entre el 40% y el 100% de la matrícula, además de becas de rescate para estudiantes con dificultades económicas y estímulos por rendimiento deportivo y académico.",
  },
  "Universidad EAN": {
    ayudas: ["Plan Eanista Cuenta Conmigo (hasta 25% de descuento en la matrícula)", "Beca de Excelencia (100% de la matrícula al mejor promedio de cada programa)", "Becas en Ingeniería (50% de la matrícula)", "Descuento para graduados (25%) y su núcleo familiar (20%)", "Descuento para egresados del SENA por convenio"],
    resumen: "Ofrece un plan de apoyo financiero con descuentos acumulables, becas de excelencia académica y becas de ingeniería dirigidas a mujeres, comunidades étnicas y población LGBTIQ+, además de descuentos para graduados y sus familias.",
  },
  "Universidad EIA": {
    ayudas: ["Becas de Excelencia EIA (50% y 90% de la matrícula)", "Becas Económicas por situación socioeconómica", "Becas por mérito, rendimiento académico, regiones y convenios", "Descuentos institucionales y para la comunidad EIA"],
    resumen: "Otorga becas de excelencia a aspirantes admitidos con desempeño sobresaliente en Saber 11 y necesidad económica demostrada, además de becas económicas por situación y descuentos por mérito, regiones y convenios.",
  },
  "Universidad El Bosque": {
    ayudas: ["Apoyo económico por puntaje Saber 11 (hasta 25% de la matrícula)", "Apoyo por mejor promedio de bachiller (hasta 20%)", "Programa CreSer de apoyos económicos", "Apoyo para hermanos de estudiantes activos (10%)", "Apoyo para hijos, cónyuge o compañero de graduados (hasta 5%)"],
    resumen: "Ofrece apoyos económicos desde el primer semestre según el puntaje Saber 11 o el mejor promedio de bachiller, y el programa CreSer con apoyos para estudiantes activos con buen promedio y necesidad socioeconómica, además de descuentos para hermanos y familiares de graduados.",
  },
  "Universidad Externado de Colombia": {
    ayudas: ["Programa de becas Soy Imparable (50% de la matrícula)", "Beca Excelencia Académica por Saber 11 (hasta 50% de la matrícula)", "Beca Crédito al Talento Fundación Bolívar Davivienda", "Becas para deportistas de alto rendimiento", "Descuentos para egresados, familiares y hermanos"],
    resumen: "Ofrece becas por excelencia académica y por Saber 11 que cubren hasta la mitad de la matrícula durante toda la carrera, becas-crédito para estudiantes con dificultades económicas y estímulos deportivos, además de descuentos para egresados y sus familias.",
  },
  "Universidad Francisco de Paula Santander": {
    ayudas: ["Beca Trabajo", "Monitoría académica", "Servicio de Restaurante subsidiado", "Política de Gratuidad (Puedo Estudiar)"],
    resumen: "Ofrece Beca Trabajo y monitorías con incentivo económico a cambio de actividades de apoyo, un restaurante universitario subsidiado y la Política de Gratuidad del Gobierno Nacional, que cubre la matrícula de estudiantes de pregrado que cumplen los requisitos.",
  },
  "Universidad Icesi": {
    ayudas: ["Beca Alianza por el Talento (matrícula, alimentación y auxilio de transporte)", "Becas empresariales de la Fundación Icesi para todos", "Becas empresariales Joaquín Losada y Jorge Herrera Barona", "Programa Todas y Todos a Estudiar de la Alcaldía de Cali"],
    resumen: "Ofrece becas empresariales y en alianza que cubren la matrícula y, en varios casos, alimentación, transporte, préstamo de libros y acompañamiento académico, dirigidas a jóvenes con excelencia académica y necesidad económica.",
  },
  "Universidad Industrial de Santander": {
    ayudas: ["Política de Gratuidad en la matrícula", "Auxilio de Sostenimiento Estudiantil para sedes regionales", "Auxilio de sostenimiento para madres y padres cabeza de familia", "Servicio de Comedor Estudiantil", "Beca Talento Fundación FONDECOR para estudiantes de La Guajira"],
    resumen: "Como universidad pública aplica la Política de Gratuidad y ofrece auxilios de sostenimiento para estudiantes de sedes regionales y para madres y padres cabeza de familia, además de comedor estudiantil y una beca con matrícula y apoyo semestral para estudiantes guajiros de estratos 1 y 2.",
  },
  "Universidad Internacional del Trópico Americano (Unitrópico)": {
    ayudas: ["Beca por excelencia académica", "Estímulos deportivos y culturales en la matrícula", "Plan de becas de carácter social y económico para aspirantes", "Estímulos educativos para estudiantes, egresados y familiares"],
    resumen: "Otorga becas por excelencia académica y estímulos por logros deportivos y culturales, además de un plan de becas sociales y económicas para aspirantes con dificultades económicas.",
  },
  "Universidad La Gran Colombia": {
    ayudas: ["Descuento por convenio para egresados del SENA (hasta 30%)", "Descuento por convenio para miembros de la Fuerza Pública y la Policía Nacional (hasta 30%)", "Descuento por convenio para afiliados a cajas de compensación"],
    resumen: "Ofrece descuentos en la matrícula por convenios con el SENA, con las Fuerzas Militares y la Policía Nacional y con cajas de compensación, y cuenta con un reglamento institucional de becas y auxilios educativos.",
  },
  "Universidad Libre": {
    ayudas: ["Fondo Patrimonial SENA para estudiantes de estratos 1 y 2", "Programa PATH de la Fundación Ellucian (hasta 50% de la matrícula)", "Beca por reconocimiento público en ciencia, cultura, tecnología o deporte (100%)", "Descuentos para hermanos, segundo programa simultáneo y egresados"],
    resumen: "Ofrece el Fondo Patrimonial SENA para estudiantes de bajos ingresos con buen promedio, el programa PATH para estudiantes de estratos 1 a 3 con alto rendimiento, becas por reconocimiento público y descuentos para hermanos, segundo programa y egresados.",
  },
  "Universidad Manuela Beltrán": {
    ayudas: ["Becas de pregrado presencial para estratos 1, 2 y 3 (hasta 55% de la matrícula)", "Inscripción gratuita para aspirantes becados", "Financiación directa sin intereses ni codeudor", "Becas completas para estudiar inglés"],
    resumen: "Ofrece becas con descuentos en la matrícula según el programa para aspirantes de estratos 1, 2 y 3 que inician un pregrado presencial, con inscripción gratuita, financiación sin intereses y becas completas de inglés.",
  },
  "Universidad Mariana": {
    ayudas: ["Subsidio alimentario (bono de alimentación o tiquetera)", "Subsidio por situación económica (5%, 10% o 15% de la matrícula)", "Estímulo deportivo y cultural para nuevos estudiantes", "Descuentos por convenios con entidades"],
    resumen: "Otorga subsidios alimentarios y descuentos en la matrícula a estudiantes de pregrado en condición de vulnerabilidad socioeconómica, además de estímulos por logros deportivos y culturales y descuentos por convenios.",
  },
  "Universidad Metropolitana": {
    ayudas: ["Beca de Excelencia académica, deportiva, artística, cívica o de emprendimiento", "Beca de Apoyo Solidario por vulnerabilidad socioeconómica", "Beca Futuro Combarranquilla (100% de la matrícula)", "Beneficio por excelencia académica en el ICFES"],
    resumen: "Ofrece becas de excelencia en varias modalidades con exoneración total o parcial de la matrícula, una beca de apoyo solidario con descuento para estudiantes en vulnerabilidad socioeconómica y la Beca Futuro para hijos de trabajadores afiliados a Combarranquilla.",
  },
  "Universidad Militar Nueva Granada": {
    ayudas: ["Política de Gratuidad (Puedo Estudiar)"],
    resumen: "Como universidad pública aplica la Política de Gratuidad (Puedo Estudiar), mediante la cual el Gobierno Nacional asume el valor de la matrícula ordinaria neta de estudiantes de pregrado que cumplen los requisitos.",
  },
  "Universidad Nacional Abierta y a Distancia (UNAD)": {
    ayudas: ["Política de Gratuidad en la matrícula", "Descuento para egresados del SENA (15% de la matrícula)", "Descuento para bachilleres de colegios oficiales en convenio (15%)", "Descuento adicional por certificado electoral vigente (10%)"],
    resumen: "Como universidad pública aplica la Política de Gratuidad para estudiantes de pregrado en condición de vulnerabilidad, y ofrece descuentos por convenios para egresados del SENA y bachilleres de colegios oficiales, además de un descuento adicional por certificado electoral.",
  },
  "Universidad Nacional de Colombia": {
    ayudas: ["Gestión Alimentaria (desayuno, almuerzo y cena)", "Gestión para el Transporte", "Gestión para el Alojamiento en residencias universitarias", "Apoyos de alimentación y transporte del programa Jóvenes a la E"],
    resumen: "Su Dirección de Bienestar Universitario ofrece apoyos socioeconómicos de alimentación, transporte y alojamiento a estudiantes de pregrado en situación de vulnerabilidad, además de los apoyos del programa Jóvenes a la E para estudiantes de Bogotá.",
  },
  "Universidad Pedagógica Nacional": {
    ayudas: ["Servicio de alimentación subsidiada en el restaurante universitario", "Programa de Apoyo a Servicios Estudiantiles (ASE)", "Revisión de liquidación de matrícula por estudio socioeconómico", "Apoyos de permanencia del programa Jóvenes a la E"],
    resumen: "Ofrece almuerzo subsidiado, el programa ASE con reconocimiento económico para estudiantes en vulnerabilidad que apoyan dependencias de la universidad, revisión de la liquidación de matrícula y apoyos de permanencia del programa Jóvenes a la E.",
  },
  "Universidad Pedagógica y Tecnológica de Colombia": {
    ayudas: ["Beca de Trabajo", "Beca por extrema incapacidad económica", "Becas de Salas de Informática y Biblioteca", "Matrícula de Honor", "Política de Gratuidad (Matrícula Cero)"],
    resumen: "Ofrece becas de trabajo y por extrema incapacidad económica que exoneran la matrícula a estudiantes de escasos recursos con buen rendimiento, becas en salas de informática y biblioteca, Matrícula de Honor y la Política de Gratuidad.",
  },
  "Universidad Piloto de Colombia": {
    ayudas: ["Beca por Desempeño en el Bachillerato (25% de la matrícula)", "Beca por Reconocimiento deportivo y cultural", "Descuento para hijos de egresados (10%)", "Descuento para hermanos de estudiantes o egresados (10%)", "Descuento por convenio para egresados del SENA"],
    resumen: "Ofrece becas por buen desempeño en bachillerato y por reconocimiento deportivo o cultural, además de descuentos para hijos y hermanos de egresados y estudiantes y por convenios con el SENA y otras entidades.",
  },
  "Universidad Pontificia Bolivariana": {
    ayudas: ["Beca de Honor (100% de la matrícula para los mejores puntajes de admisión)", "Beca Mujer STEM (30% de la matrícula)", "Descuentos por estrato socioeconómico (hasta 25%)", "Descuento para familiares de estudiantes y egresados (10%)", "Descuento para egresados de colegios CONACED (10%)"],
    resumen: "Ofrece becas de honor para los mejores puntajes de admisión, becas para mujeres en programas STEM, descuentos según el estrato socioeconómico y descuentos para familiares de estudiantes y egresados y para egresados de colegios CONACED.",
  },
  "Universidad Popular del Cesar": {
    ayudas: ["Política de Gratuidad en la matrícula", "Comedor Universitario subsidiado", "Renta Joven", "Apoyos de transporte y bicicletas"],
    resumen: "Como universidad pública aplica la Política de Gratuidad, que cubre la matrícula de la mayoría de sus estudiantes nuevos, y ofrece comedor universitario subsidiado, acompañamiento en Renta Joven y apoyos de transporte.",
  },
  "Universidad Santiago de Cali": {
    ayudas: ["Matrícula de Honor por mérito académico", "Descuento para hijos de egresados (10%)", "Descuento por doble programa", "Descuento para deportistas de alto rendimiento", "Descuento por monitorías académicas"],
    resumen: "Otorga becas por mérito académico como la Matrícula de Honor y descuentos en la matrícula para hijos de egresados, estudiantes de doble programa, deportistas de alto rendimiento y monitores académicos.",
  },
  "Universidad Santo Tomás": {
    ayudas: ["Auxilios socioeconómicos para estudiantes de pregrado", "Auxilio por obtener el mejor ICFES Saber 11", "Auxilio por actividades deportivas y culturales", "Auxilio para grupos étnicos y comunidades afrodescendientes", "Descuento por excelencia académica y para familiares de estudiantes"],
    resumen: "Cuenta con un reglamento de becas, auxilios y descuentos que incluye auxilios socioeconómicos, auxilios por mejor Saber 11, por actividades deportivas y culturales y para grupos étnicos y afrodescendientes, además de descuentos por excelencia académica y para familiares.",
  },
  "Universidad Sergio Arboleda": {
    ayudas: ["Descuento por puntaje Saber 11 (30% a 75% de la matrícula)", "Beca de Excelencia Beatriz Elena Gracia Aldana (100% de la matrícula)", "Becas por convenio con colegios y empresas", "Becas para deportistas de alto rendimiento"],
    resumen: "Otorga descuentos en la matrícula durante toda la carrera según el puntaje Saber 11, una beca de excelencia del 100% al mejor puntaje de cada semestre y becas por convenios con colegios y empresas y para deportistas de alto rendimiento.",
  },
  "Universidad Simón Bolívar": {
    ayudas: ["Beca por excelencia académica (hasta 50% de la matrícula)", "Becas Creciendo Juntos en alianza con organizaciones", "Becas por monitoría, investigación, cultura y deporte", "Descuentos por convenios con empresas y gremios"],
    resumen: "Ofrece becas por excelencia académica y por participar como monitor, investigador o en grupos culturales y deportivos, la iniciativa Becas Creciendo Juntos con aliados externos y descuentos por convenios empresariales y gremiales.",
  },
  "Universidad Surcolombiana": {
    ayudas: ["Subsidio en matrícula de pregrado por estudio socioeconómico", "Beca Fondo Patrimonial de Donaciones y Subvenciones", "Subsidio de alimentación", "Subsidio de transporte y programa BiciUsco", "Renta Joven"],
    resumen: "Su área de Promoción Socioeconómica ofrece subsidios en matrícula por estudio socioeconómico, becas del fondo patrimonial, subsidios de alimentación y transporte y acompañamiento en el programa Renta Joven para estudiantes de pregrado.",
  },
  "Universidad Tecnológica de Bolívar": {
    ayudas: ["Becas Cobertura con Equidad", "Becas Pa'lante Caribe", "Becas Liderazgo Caribe", "Beca Mejor Icfes", "Becas para mujeres en ingeniería y ciencia de datos"],
    resumen: "Ofrece un portafolio de alrededor de 12 becas que cubren desde el 25% hasta el 100% de la matrícula, con puntaje mínimo en Saber 11 en varias de ellas, incluidas becas exclusivas para mujeres que estudian ingeniería o ciencia de datos.",
  },
  "Universidad Tecnológica de Pereira": {
    ayudas: ["Bono Alimenticio", "Bono de Transporte", "Bono de Matrícula (hasta 100% de la matrícula)", "Monitoria Social", "Política de Gratuidad en la matrícula"],
    resumen: "Ofrece apoyos socioeconómicos de alimentación, transporte y matrícula para estudiantes de pregrado según estudio socioeconómico, monitorías sociales con apoyo económico y la Política de Gratuidad del Gobierno Nacional.",
  },
  "Universidad Tecnológica del Chocó Diego Luis Córdoba": {
    ayudas: ["Becas de alimentación", "Becas de transporte"],
    resumen: "Su Oficina de Bienestar Universitario ofrece becas de alimentación y de transporte para estudiantes activos de pregrado en condición de vulnerabilidad socioeconómica y en riesgo de deserción.",
  },
};
