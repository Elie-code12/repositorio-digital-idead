# Repositorio Digital IDEAD

Crea el prototipo funcional del Portal de Consulta Pública del "Repositorio Digital Institucional del IDEAD - Universidad del Tolima" en React, TypeScript y Tailwind CSS, con arquitectura limpia y datos mock separados en src/data/resources.ts. El portal es de acceso abierto y no tiene login ni registro.
### REGLAS ESTRICTAS DE DISEÑO (CERO RELLENO Y CERO DUPLICIDAD)
- NO inventes mensajes motivacionales, slogans de marketing, banners publicitarios, contadores falsos de estadísticas, testimonios, secciones de "Cómo funciona" ni textos de relleno.
- NO repitas información: cada dato o metadato debe aparecer UNA sola vez en su lugar correspondiente. No pongas dos barras de búsqueda visibles al mismo tiempo.
- Usa solo etiquetas cortas, claras y funcionales en español de Colombia. Prioriza el espacio en blanco y la jerarquía visual limpia.
### 1. Identidad Visual, Colores y Tipografía
- Estilo minimalista, sobrio, académico y 100% responsivo.
- Paleta de colores:
  - Fondo principal: #FFFFFF y superficies secundarias muy suaves en #F9FAFB.
  - Primario (botones principales y enlaces activos): #B30000.
  - Primario oscuro (hover y énfasis): #7D0000.
  - Acentos suaves (etiquetas sutiles y bordes activos): #FFBFBF y #FF8080.
  - Texto principal: #1F2937 y secundario: #4B5563.
- Tipografía (Google Fonts):
  - Títulos principales: 'Droid Sans', sans-serif.
  - Subtítulos breves: 'Sorts Mill Goudy', serif.
  - Cuerpo, metadatos y botones: 'Mulish', sans-serif.
### 2. Encabezado (Header)
- Fondo blanco con borde inferior delgado.
- A la izquierda, ubica juntos los dos logos institucionales adjuntos (primero Universidad del Tolima y al lado IDEAD en los Territorios, con la misma altura visual y separados por una línea vertical sutil).
- A la derecha, solo 3 enlaces limpios: "Inicio", "OVA" y "Prácticas Pedagógicas".
### 3. Portada Minimalista (Home)
- Encabezado limpio centrado con el título "Repositorio Digital del IDEAD", un subtítulo de una sola línea en Sorts Mill Goudy ("Consulta abierta de Objetos Virtuales de Aprendizaje y Prácticas Pedagógicas") y una única barra de búsqueda transversal (por título, autoría, palabras clave o descripción) con selector rápido de tipo ("Todos", "OVA", "Práctica pedagógica").
- Debajo, solo 2 tarjetas limpias para entrar a las colecciones:
  1. "Objetos Virtuales de Aprendizaje (OVA)" — Clasificados por las 10 clases principales de Dewey (000 a 900).
  2. "Prácticas Pedagógicas" — Clasificadas por CAT y programas de pregrado del IDEAD.
- Más abajo, la cuadrícula de "Recursos recientes" (sin textos introductorios largos).
### 4. Catálogo, Filtros Combinables y Cuadrícula
- Barra lateral izquierda (colapsable en móvil) con filtros combinables:
  - Tipo de contenido (OVA / Práctica pedagógica).
  - Clases de Dewey (000 a 900) cuando aplique a OVA.
  - CAT (Ibagué, Chaparral, Espinal, Honda, Bogotá, Cali) y Programa de pregrado cuando aplique a Práctica pedagógica.
  - Formato (HTML, PDF, Enlace web) y Año.
- Resultados en cuadrícula responsiva (2 a 3 columnas) donde cada tarjeta muestre únicamente: badge de tipo, título, autoría, clasificación (Dewey o CAT/Programa), formato y botón "Ver ficha".
- Contador simple de resultados y chips para quitar filtros activos.
### 5. Ficha Técnica del Recurso (Sin datos repetidos)
Al abrir un recurso, muestra miga de pan (breadcrumb) y un diseño en 2 columnas donde cada metadato aparece UNA sola vez:
- Columna izquierda (Contenido y metadatos específicos):
  - Badge de tipo de contenido, Título y Autoría.
  - Resumen y Palabras clave (en etiquetas clicables).
  - Bloque "Detalles pedagógicos" con los 5 metadatos específicos según el tipo:
    - Si es OVA: Objetivo de aprendizaje, Público o nivel educativo, Descripción de contenidos, Orientaciones de uso y Actividades de aprendizaje.
    - Si es Práctica pedagógica: Objetivo de la práctica, Población y contexto educativo, Descripción breve de la experiencia, Metodología implementada y Resultados y reflexión pedagógica.
- Columna derecha (Tarjeta fija de acción y ficha técnica):
  - Botón principal en #B30000: "Ver recurso" (HTML o Enlace web) o "Ver / Descargar PDF" (PDF). Si el recurso tiene una URL externa real, el botón abre el enlace en una pestaña nueva (target="_blank" rel="noopener noreferrer"); si es un recurso simulado, abre un modal sencillo de vista previa.
  - Lista compacta con los metadatos comunes restantes (sin repetir los de la izquierda): Clasificación, Fecha de publicación, Idioma, Formato, tamaño y acceso, Licencia y titularidad/permiso, Identificador único y Relación (enlaces a recursos relacionados).
### 6. Datos de Prueba (3 recursos reales + 5 ejemplos realistas)
Incluye 8 recursos completos (4 OVA y 4 Prácticas Pedagógicas). Los primeros 3 recursos de "Recursos recientes" DEBEN ser estos tres casos reales con sus URLs exactas:
1) RECURSO REAL 1 (OVA - Dewey 300):
- Título: "Objeto Virtual de Aprendizaje en Ciencias Sociales — Introducción"
- Tipo de contenido: "OVA"
- Autoría: "Diana Roxana Navarro (IDEAD - Universidad del Tolima)"
- Resumen: "Objeto Virtual de Aprendizaje orientado al área de Ciencias Sociales, diseñado para apoyar procesos de formación a distancia mediante contenidos estructurados, recursos interactivos y actividades guiadas."
- Palabras clave: ["Ciencias sociales", "OVA", "Educación a distancia", "IDEAD"]
- Clasificación: "300 - Ciencias sociales"
- Fecha: "2026"
- Idioma: "Español"
- Formato, tamaño y acceso: "Enlace web (Google Sites) · Acceso abierto en línea"
- Licencia y titularidad/permiso: "Creative Commons Reconocimiento - NoComercial - CompartirIgual 4.0 (CC BY-NC-SA 4.0)"
- Identificador: "UT-IDEAD-OVA-2026-001"
- URL real del recurso: "https://sites.google.com/ut.edu.co/ova-diana-roxana-navarro/introducci%C3%B3n"
- Metadatos específicos (OVA):
  - Objetivo de aprendizaje: "Comprender los fundamentos conceptuales del área de Ciencias Sociales mediante actividades mediadas por TIC."
  - Público o nivel educativo: "Estudiantes de pregrado del IDEAD - Universidad del Tolima."
  - Descripción de contenidos: "Módulo introductorio, desarrollo temático, recursos de apoyo visual y sección de actividades de aprendizaje."
  - Orientaciones de uso: "Navegar las secciones desde el menú principal de forma secuencial y desarrollar las actividades propuestas en cada unidad."
  - Actividades de aprendizaje: "Lecturas guiadas, ejercicios de análisis conceptual y actividades de autoevaluación en línea."
2) RECURSO REAL 2 (OVA - Dewey 400):
- Título: "Inglés en Movimiento — Objeto Virtual de Aprendizaje"
- Tipo de contenido: "OVA"
- Autoría: "Docente IDEAD - Universidad del Tolima"
- Resumen: "Objeto Virtual de Aprendizaje diseñado para fortalecer las competencias comunicativas en lengua inglesa a través de recursos multimedia dinámicos y actividades interactivas."
- Palabras clave: ["Inglés", "Lenguas", "Competencias comunicativas", "OVA", "IDEAD"]
- Clasificación: "400 - Lenguas"
- Fecha: "2026"
- Idioma: "Español / Inglés"
- Formato, tamaño y acceso: "Enlace web (Google Sites) · Acceso abierto en línea"
- Licencia y titularidad/permiso: "Creative Commons Reconocimiento - NoComercial - CompartirIgual 4.0 (CC BY-NC-SA 4.0)"
- Identificador: "UT-IDEAD-OVA-2026-002"
- URL real del recurso: "https://sites.google.com/ut.edu.co/inglesenmovimiento/home?authuser=0"
- Metadatos específicos (OVA):
  - Objetivo de aprendizaje: "Desarrollar habilidades de comprensión y expresión en inglés mediante estrategias didácticas dinámicas e interactivas."
  - Público o nivel educativo: "Estudiantes de pregrado y comunidad académica del IDEAD."
  - Descripción de contenidos: "Página de inicio, rutas temáticas de aprendizaje en inglés, material audiovisual y retos prácticos."
  - Orientaciones de uso: "Explorar cada módulo desde la portada, escuchar y observar los recursos multimedia y completar las prácticas interactivas."
  - Actividades de aprendizaje: "Ejercicios interactivos de vocabulario, comprensión auditiva y práctica comunicativa."
3) RECURSO REAL 3 (Práctica Pedagógica):
- Título: "Portafolio de Práctica Pedagógica VIII — Institución Educativa Bilbao, Sede La Ilusión"
- Tipo de contenido: "Práctica pedagógica"
- Autoría: "Yady (Docente en formación IDEAD - Universidad del Tolima)"
- Resumen: "Portafolio digital de la Práctica Pedagógica VIII en educación media (grado 10°), desarrollado en el corregimiento de Bilbao, Planadas (Tolima), que integra secuencias didácticas, guías de laboratorio, formación en Constitución Política y competencias ciudadanas, y reflexión sobre la praxis docente."
- Palabras clave: ["Práctica pedagógica", "Educación media", "Secuencia didáctica", "Laboratorio", "Educación rural", "Planadas"]
- Clasificación: "CAT Chaparral · Licenciatura en Ciencias Naturales y Educación Ambiental"
- Fecha: "2026"
- Idioma: "Español"
- Formato, tamaño y acceso: "HTML / Enlace web (eXeLearning) · Acceso abierto en línea"
- Licencia y titularidad/permiso: "Creative Commons Reconocimiento - Compartir Igual 4.0 (CC BY-SA 4.0)"
- Identificador: "UT-IDEAD-PP-2026-001"
- URL real del recurso: "https://practicaspedagogicasyady.netlify.app/html/institucion-educativa-bilbao-sede-ilusion"
- Metadatos específicos (Práctica pedagógica):
  - Objetivo de la práctica: "Fortalecer los procesos de enseñanza y aprendizaje en educación media mediante secuencias didácticas estructuradas, prácticas de laboratorio y formación en competencias ciudadanas en contexto rural."
  - Población y contexto educativo: "Estudiantes de educación media (grado 10°) de la Institución Educativa de Bilbao, Sede La Ilusión, ubicada en zona rural del corregimiento de Bilbao, municipio de Planadas, Tolima."
  - Descripción breve de la experiencia: "Acompañamiento pedagógico en aula rural articulado con la comunidad educativa, integrando planeación de clases, diario pedagógico, cuatro sesiones de secuencia didáctica con guía de laboratorio y participación en la Semana del IDEAD."
  - Metodología implementada: "Secuencia didáctica en cuatro sesiones con aprendizaje activo, experimentación guiada en laboratorio, observación participante y registro sistemático en diario pedagógico."
  - Resultados y reflexión pedagógica: "Participación receptiva de los estudiantes en las actividades experimentales en un entorno de respeto y convivencia escolar, consolidando la reflexión crítica sobre la propia praxis docente en territorios rurales."
Completa los otros 5 recursos (2 OVA adicionales en otras clases de Dewey como 000 y 500 en formato HTML/Enlace web, y 3 Prácticas Pedagógicas adicionales de otros CAT y pregrados en formato PDF/HTML/Enlace web) siguiendo exactamente el mismo nivel de detalle y completando sus relaciones entre recursos.
### 7. Pie de Página (Footer)
- Una sola franja sobria: "Unidad de Pedagogía y Mediaciones Tecnológicas (UPMT) · IDEAD · Universidad del Tolima · 2026".

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b7aaa200-46b4-4894-a82b-f3a88e2e70b2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
