import investigationZip from "@/assets/ova-investigacion/investigacion.zip.asset.json";
import preschoolPdf from "@/assets/ova-investigacion/didactica-preescolar.pdf.asset.json";
import ovaCienciasSocialesImg from "@/assets/ova-ciencias-sociales.png.asset.json";
import ovaInglesMovimientoImg from "@/assets/ova-ingles-movimiento.png.asset.json";
import ppBilbaoIlusionImg from "@/assets/pp-bilbao-ilusion.png.asset.json";
import ovaInvestigacionImg from "@/assets/ova-investigacion.png.asset.json";
import ppDidacticaPagina1Img from "@/assets/pp-didactica-pagina1.png.asset.json";

export type ResourceType = "OVA" | "Práctica pedagógica";

export type ResourceFormat = "HTML" | "PDF" | "Enlace web";

export interface DeweyClass {
  code: string;
  label: string;
}

export interface OvaPedagogicalDetails {
  learningObjective: string;
  targetAudience: string;
  contentDescription: string;
  usageGuidelines: string;
  learningActivities: string;
}

export interface PracticePedagogicalDetails {
  practiceObjective: string;
  populationAndContext: string;
  experienceSummary: string;
  methodology: string;
  resultsAndReflection: string;
}

interface BaseResource {
  id: string;
  title: string;
  type: ResourceType;
  authors: string;
  abstract: string;
  keywords: string[];
  classificationLabel: string;
  publicationYear: string;
  language: string;
  formats: ResourceFormat[];
  formatLabel: string;
  formatSizeAccess: string;
  license: string;
  identifier: string;
  externalUrl?: string;
  image?: { url: string; alt: string };
  file?: {
    kind: "html" | "pdf";
    onlineUrl: string;
    downloadUrl: string;
    filename: string;
  };
  relatedIds: string[];
}

export interface OvaResource extends BaseResource {
  type: "OVA";
  deweyCode: string;
  pedagogicalDetails: OvaPedagogicalDetails;
}

export interface PracticeResource extends BaseResource {
  type: "Práctica pedagógica";
  cat: CatName;
  program: string;
  pedagogicalDetails: PracticePedagogicalDetails;
}

export type RepositoryResource = OvaResource | PracticeResource;

export const DEWEY_CLASSES: DeweyClass[] = [
  { code: "000", label: "000 - Ciencia de la computación, información y obras generales" },
  { code: "100", label: "100 - Filosofía y psicología" },
  { code: "200", label: "200 - Religión" },
  { code: "300", label: "300 - Ciencias sociales" },
  { code: "400", label: "400 - Lenguas" },
  { code: "500", label: "500 - Ciencias naturales y matemáticas" },
  { code: "600", label: "600 - Tecnología (ciencias aplicadas)" },
  { code: "700", label: "700 - Artes y recreación" },
  { code: "800", label: "800 - Literatura" },
  { code: "900", label: "900 - Historia y geografía" },
];

export const CAT_LIST = ["Ibagué", "Chaparral", "Espinal", "Honda", "Bogotá", "Cali"] as const;
export type CatName = (typeof CAT_LIST)[number];

export const FORMAT_OPTIONS: ResourceFormat[] = ["HTML", "PDF", "Enlace web"];

export const RESOURCES: RepositoryResource[] = [
  {
    id: "ut-idead-ova-2026-001",
    title: "Objeto Virtual de Aprendizaje en Ciencias Sociales — Introducción",
    type: "OVA",
    authors: "Diana Roxana Navarro",
    abstract:
      "Objeto Virtual de Aprendizaje orientado al área de Ciencias Sociales, diseñado para apoyar procesos de formación a distancia mediante contenidos estructurados, recursos interactivos y actividades guiadas.",
    keywords: ["Ciencias sociales", "Educación a distancia", "Mediación pedagógica con TIC"],
    deweyCode: "300",
    classificationLabel: "300 - Ciencias sociales",
    publicationYear: "2026",
    language: "Español",
    formats: ["Enlace web"],
    formatLabel: "Enlace web",
    formatSizeAccess: "Enlace web (Google Sites) · Acceso abierto en línea",
    license: "Creative Commons Reconocimiento - NoComercial - CompartirIgual 4.0 (CC BY-NC-SA 4.0)",
    identifier: "UT-IDEAD-OVA-2026-001",
    externalUrl: "https://sites.google.com/ut.edu.co/ova-diana-roxana-navarro/introducci%C3%B3n",
    image: {
      url: ovaCienciasSocialesImg.url,
      alt: "Captura de la página de introducción del objeto virtual de aprendizaje",
    },
    relatedIds: ["ut-idead-ova-2026-002", "ut-idead-pp-2026-001", "ut-idead-ova-investigacion"],
    pedagogicalDetails: {
      learningObjective:
        "Comprender los fundamentos conceptuales del área de Ciencias Sociales mediante actividades mediadas por TIC.",
      targetAudience: "Estudiantes de pregrado del IDEAD - Universidad del Tolima.",
      contentDescription:
        "Módulo introductorio, desarrollo temático, recursos de apoyo visual y sección de actividades de aprendizaje.",
      usageGuidelines:
        "Navegar las secciones desde el menú principal de forma secuencial y desarrollar las actividades propuestas en cada unidad.",
      learningActivities:
        "Lecturas guiadas, ejercicios de análisis conceptual y actividades de autoevaluación en línea.",
    },
  },
  {
    id: "ut-idead-ova-2026-002",
    title: "Inglés en Movimiento — Objeto Virtual de Aprendizaje",
    type: "OVA",
    authors: "Dilan Fabian Romero Quintero",
    abstract:
      "Objeto Virtual de Aprendizaje diseñado para fortalecer las competencias comunicativas en lengua inglesa a través de recursos multimedia dinámicos y actividades interactivas.",
    keywords: [
      "Inglés",
      "Aprendizaje de lenguas extranjeras",
      "Competencias comunicativas",
      "Comprensión auditiva",
    ],
    deweyCode: "400",
    classificationLabel: "400 - Lenguas",
    publicationYear: "2026",
    language: "Español / Inglés",
    formats: ["Enlace web"],
    formatLabel: "Enlace web",
    formatSizeAccess: "Enlace web (Google Sites) · Acceso abierto en línea",
    license: "Creative Commons Reconocimiento - NoComercial - CompartirIgual 4.0 (CC BY-NC-SA 4.0)",
    identifier: "UT-IDEAD-OVA-2026-002",
    externalUrl: "https://sites.google.com/ut.edu.co/inglesenmovimiento/home?authuser=0",
    image: {
      url: ovaInglesMovimientoImg.url,
      alt: "Captura de la portada del objeto virtual de aprendizaje de inglés",
    },
    relatedIds: ["ut-idead-ova-2026-001", "ut-idead-pp-didactica-preescolar"],
    pedagogicalDetails: {
      learningObjective:
        "Desarrollar habilidades de comprensión y expresión en inglés mediante estrategias didácticas dinámicas e interactivas.",
      targetAudience: "Estudiantes de pregrado y comunidad académica del IDEAD.",
      contentDescription:
        "Página de inicio, rutas temáticas de aprendizaje en inglés, material audiovisual y retos prácticos.",
      usageGuidelines:
        "Explorar cada módulo desde la portada, escuchar y observar los recursos multimedia y completar las prácticas interactivas.",
      learningActivities:
        "Ejercicios interactivos de vocabulario, comprensión auditiva y práctica comunicativa.",
    },
  },
  {
    id: "ut-idead-pp-2026-001",
    title: "Portafolio de Práctica Pedagógica VIII — Institución Educativa Bilbao, Sede La Ilusión",
    type: "Práctica pedagógica",
    authors: "Yady",
    abstract:
      "Portafolio digital de la Práctica Pedagógica VIII en educación media (grado 10°), desarrollado en el corregimiento de Bilbao, Planadas (Tolima), que integra secuencias didácticas, guías de laboratorio, formación en Constitución Política y competencias ciudadanas, y reflexión sobre la praxis docente.",
    keywords: [
      "Educación media",
      "Secuencia didáctica",
      "Laboratorio",
      "Educación rural",
      "Planadas",
    ],
    cat: "Chaparral",
    program: "Licenciatura en Ciencias Naturales y Educación Ambiental",
    classificationLabel: "CAT Chaparral · Licenciatura en Ciencias Naturales y Educación Ambiental",
    publicationYear: "2026",
    language: "Español",
    formats: ["HTML", "Enlace web"],
    formatLabel: "HTML / Enlace web",
    formatSizeAccess: "HTML / Enlace web (eXeLearning) · Acceso abierto en línea",
    license: "Creative Commons Reconocimiento - Compartir Igual 4.0 (CC BY-SA 4.0)",
    identifier: "UT-IDEAD-PP-2026-001",
    externalUrl:
      "https://practicaspedagogicasyady.netlify.app/html/institucion-educativa-bilbao-sede-ilusion",
    image: {
      url: ppBilbaoIlusionImg.url,
      alt: "Captura del portafolio de práctica pedagógica de la Sede La Ilusión",
    },
    relatedIds: ["ut-idead-ova-2026-001", "ut-idead-pp-didactica-preescolar", "ut-idead-ova-investigacion"],
    pedagogicalDetails: {
      practiceObjective:
        "Fortalecer los procesos de enseñanza y aprendizaje en educación media mediante secuencias didácticas estructuradas, prácticas de laboratorio y formación en competencias ciudadanas en contexto rural.",
      populationAndContext:
        "Estudiantes de educación media (grado 10°) de la Institución Educativa de Bilbao, Sede La Ilusión, ubicada en zona rural del corregimiento de Bilbao, municipio de Planadas, Tolima.",
      experienceSummary:
        "Acompañamiento pedagógico en aula rural articulado con la comunidad educativa, integrando planeación de clases, diario pedagógico, cuatro sesiones de secuencia didáctica con guía de laboratorio y participación en la Semana del IDEAD.",
      methodology:
        "Secuencia didáctica en cuatro sesiones con aprendizaje activo, experimentación guiada en laboratorio, observación participante y registro sistemático en diario pedagógico.",
      resultsAndReflection:
        "Participación receptiva de los estudiantes en las actividades experimentales en un entorno de respeto y convivencia escolar, consolidando la reflexión crítica sobre la propia praxis docente en territorios rurales.",
    },
  },
  {
    id: "ut-idead-ova-investigacion",
    title: "Investigación — Objeto Virtual de Aprendizaje",
    type: "OVA",
    authors: "Ever Tique Giron",
    abstract:
      "Objeto Virtual de Aprendizaje sobre los fundamentos de la investigación, su etimología, métodos, tipos y técnicas, con recursos gráficos y actividades de autoevaluación.",
    keywords: [
      "Metodología de la investigación",
      "Método científico",
      "Investigación cualitativa",
      "Investigación cuantitativa",
      "Recolección de datos",
    ],
    deweyCode: "000",
    classificationLabel: "000 - Ciencia de la computación, información y obras generales",
    publicationYear: "Sin fecha",
    language: "Español",
    formats: ["HTML"],
    formatLabel: "HTML · ZIP descargable",
    formatSizeAccess: "Paquete HTML (eXeLearning) · 5,5 MB (ZIP) · Consulta en línea y descarga",
    license: "Creative Commons Reconocimiento - NoComercial - CompartirIgual 4.0 (CC BY-NC-SA 4.0)",
    identifier: "UT-IDEAD-OVA-INVESTIGACION",
    image: {
      url: ovaInvestigacionImg.url,
      alt: "Captura de la sección Presentación del objeto virtual de aprendizaje",
    },
    relatedIds: ["ut-idead-ova-2026-001", "ut-idead-pp-2026-001"],
    file: {
      kind: "html",
      onlineUrl: "/ovas/investigacion/index.html",
      downloadUrl: investigationZip.url,
      filename: "ova-investigacion.zip",
    },
    pedagogicalDetails: {
      learningObjective:
        "Identificar a través del método, tipo y técnica las diferentes teorías sobre investigación.",
      targetAudience: "Estudiantes que se inician en metodología de la investigación.",
      contentDescription:
        "Presentación, definición y etimología de la investigación; métodos, tipos y técnicas; actividades y bibliografía.",
      usageGuidelines:
        "Recorrer las secciones del menú y consultar los apoyos gráficos. Para la consulta sin internet, extraer el ZIP completo y abrir Investigación/index.html; las referencias externas requieren conexión.",
      learningActivities:
        "Preguntas de selección múltiple con retroalimentación y ejercicio de completar conceptos con comprobación de respuestas.",
    },
  },
  {
    id: "ut-idead-pp-didactica-preescolar",
    title: "Informe Final de Práctica Pedagógica III: Didáctica en Edad Preescolar",
    type: "Práctica pedagógica",
    authors: "Hernan Perez Rodriguez",
    abstract:
      "Documento simulado de referencia académica sobre exploración sensorial y literatura infantil como mediaciones para fortalecer el lenguaje oral en niños de 3 a 4 años, en un contexto urbano de Ibagué.",
    keywords: [
      "Educación infantil",
      "Lenguaje oral",
      "Exploración sensorial",
      "Literatura infantil",
      "Juego simbólico",
    ],
    cat: "Ibagué",
    program: "Licenciatura en Educación Infantil",
    classificationLabel: "CAT Ibagué · Licenciatura en Educación Infantil",
    publicationYear: "Sin fecha",
    language: "Español",
    formats: ["PDF"],
    formatLabel: "PDF",
    formatSizeAccess: "Documento PDF · 239 kB · 3 páginas · Consulta en línea y descarga",
    license: "Creative Commons Reconocimiento - Compartir Igual 4.0 (CC BY-SA 4.0)",
    identifier: "UT-IDEAD-PP-DIDACTICA-PREESCOLAR",
    image: {
      url: ppDidacticaPagina1Img.url,
      alt: "Primera página del informe de práctica pedagógica",
    },
    relatedIds: ["ut-idead-pp-2026-001", "ut-idead-ova-2026-002"],
    file: {
      kind: "pdf",
      onlineUrl: preschoolPdf.url,
      downloadUrl: preschoolPdf.url,
      filename: "didactica-en-edad-preescolar.pdf",
    },
    pedagogicalDetails: {
      practiceObjective:
        "Fortalecer el lenguaje oral y la dimensión socioafectiva mediante exploración sensorial, literatura infantil y juego simbólico.",
      populationAndContext:
        "Niños y niñas de 3 a 4 años de un escenario urbano de atención a la primera infancia en Ibagué; documento simulado con institución y participantes sin identificar.",
      experienceSummary:
        "Secuencia de exploración con tesoros sonoros y lectura compartida, creación de títeres y socialización de cuentos con las familias.",
      methodology:
        "Tres momentos progresivos de exploración, creación y socialización, con observación diagnóstica, diario de campo y valoración cualitativa.",
      resultsAndReflection:
        "El informe simulado describe avances en fluidez oral y confianza mediante literatura infantil, juego simbólico y participación familiar, y propone mantener rincones de lectura y documentar las voces infantiles.",
    },
  },
];

export const UNDERGRADUATE_PROGRAMS: string[] = Array.from(
  new Set(
    RESOURCES.filter((r): r is PracticeResource => r.type === "Práctica pedagógica").map(
      (r) => r.program,
    ),
  ),
).sort((a, b) => a.localeCompare(b, "es"));

export const AVAILABLE_YEARS: string[] = Array.from(
  new Set(RESOURCES.map((r) => r.publicationYear)),
).sort((a, b) => b.localeCompare(a));

export interface CatalogFilters {
  q?: string | undefined;
  tipo?: ResourceType | undefined;
  dewey?: string | undefined;
  cat?: CatName | undefined;
  programa?: string | undefined;
  formato?: ResourceFormat | undefined;
  anio?: string | undefined;
  tag?: string | undefined;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function filterResources(
  resources: RepositoryResource[],
  filters: CatalogFilters,
): RepositoryResource[] {
  const query = filters.q?.trim() ? normalizeText(filters.q.trim()) : "";
  const tag = filters.tag?.trim() ? normalizeText(filters.tag.trim()) : "";

  return resources.filter((item) => {
    if (filters.tipo && item.type !== filters.tipo) return false;
    if (filters.dewey && (item.type !== "OVA" || item.deweyCode !== filters.dewey)) return false;
    if (filters.cat && (item.type !== "Práctica pedagógica" || item.cat !== filters.cat)) {
      return false;
    }
    if (
      filters.programa &&
      (item.type !== "Práctica pedagógica" || item.program !== filters.programa)
    ) {
      return false;
    }
    if (filters.formato && !item.formats.includes(filters.formato)) return false;
    if (filters.anio && item.publicationYear !== filters.anio) return false;
    if (tag && !item.keywords.some((kw) => normalizeText(kw) === tag)) return false;

    if (query) {
      const searchable = normalizeText(
        [
          item.title,
          item.authors,
          item.abstract,
          item.classificationLabel,
          item.identifier,
          ...item.keywords,
        ].join(" "),
      );
      if (!searchable.includes(query)) return false;
    }

    return true;
  });
}

export function getResourceById(id: string): RepositoryResource | undefined {
  return RESOURCES.find((item) => item.id === id);
}

export function getRelatedResources(resource: RepositoryResource): RepositoryResource[] {
  return resource.relatedIds
    .map((relatedId) => RESOURCES.find((item) => item.id === relatedId))
    .filter((item): item is RepositoryResource => Boolean(item));
}
