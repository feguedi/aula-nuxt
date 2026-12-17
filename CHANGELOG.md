# Changelog

Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado semántico.

## [0.5.0] — 2026-12-17

### Añadido
- Análisis de contraste de la paleta institucional (T-030, parcial): paleta y fórmula de WCAG 2.1 en `packages/tokens/src/color/`, script generador `pnpm run tokens:contraste` y documento [contraste-paleta.md](docs/02-architecture/contraste-paleta.md).
- Propuesta de veinticinco tokens semánticos de color en español, con la estructura de nombres de Carbon y su asignación en tema claro y oscuro.
- Prueba de contraste par por par (97 casos) que falla si un par declarado deja de llegar a su umbral.

### Cambiado
- `.gitignore`: `logs` sin anclar ignoraba también `docs/logs/`; ahora es `/logs/`.
- `tsconfig.tools.json` incluye los scripts de los paquetes del monorepo.
- Versión saltada de 0.3.1 a 0.5.0: `v0.4.0` está tomada por la rama de documentación paralela.

### Observado
- El naranja institucional `#FF6E00` da 2.80:1 sobre blanco: no es un color de texto ni de control en tema claro. El azul `#004A87` no sirve como primer plano en tema oscuro. La paleta no se retocó; el documento dice qué variante usar en cada caso.
- Abiertas P-14 (rampa de grises), P-15 (colores de estado) y P-16 (alto contraste). T-030 sigue en `todo`.

## [0.3.0] — 2026-12-17

### Añadido
- Flujo de integración continua (T-012) con siete trabajos; `test-api` y `e2e` levantan PostgreSQL y Redis efímeros.
- Recorrido vertical desechable: pantalla que lee de PostgreSQL pasando por repositorio y servicio, con la comprobación de permiso en el servicio. Se borra al terminar la fase 2.
- Pruebas separadas en proyectos `unit` y `api`, cuatro recorridos de Playwright y la primera comprobación de accesibilidad con axe.

### Corregido
- El elemento `html` no declaraba idioma (WCAG 2.1, criterio 3.1.1). Lo encontró la primera ejecución de axe.

### Observado
- La ventana de hidratación de Nuxt deja controles visibles pero inertes, cosa que no ocurre en Moodle. Anotado como D-11.

## [0.2.0] — 2026-12-17

### Añadido
- Infraestructura local (T-011): `compose.yaml` con PostgreSQL 16, Redis 7 y ClamAV 1.4, cada uno con su sonda de salud.
- Validación tipada del entorno al arrancar: dieciocho variables, con mensaje que nombra cada una que falta, y rechazo del proveedor de identidad simulado en producción.
- Sondas `/api/healthz` y `/api/readyz`, esta última con comprobación real de Postgres y Redis y respuesta 503 cuando alguno falla.

### Observado
- En `nuxt dev` un entorno inválido no tumba el proceso: Nitro captura el fallo del plugin y sirve 500. En el artefacto construido sí termina con código 1.

## [0.1.0] — 2026-12-17

### Añadido
- Esqueleto del monorepo (T-010): pnpm workspaces, Nuxt 4 sobre Nitro, TypeScript estricto, ESLint, Stylelint, Prettier, Vitest, Playwright y Prisma, con `pnpm verify` en verde.
- Paquetes `@aula/core`, `@aula/tokens`, `@aula/ui` y `@aula/config`, y tipos nominales para los identificadores.
- Contratos de los sistemas externos en `docs/08-connections/`: SRH y Academic.
- Bitácora de versiones en `docs/logs/`, y el registro de diferencias entre PHP y Node en `docs/02-architecture/diferencias-php-node.md`.

### Cambiado
- P-01, P-02 y P-03 cerradas; T-022 y T-030 dejan de estar bloqueadas.
- `AGENTS.md` y `entorno-desarrollo.md` documentan los comandos reales.

### Observado
- SRH solo expone empleados: los alumnos están en Academic. Abiertas P-08 y P-09.

## [Sin publicar]

### Añadido
- Documentación completa alineada a SWEBOK v4: requisitos, arquitectura, construcción, pruebas, operaciones, configuración y gestión.
- Inventario funcional de Moodle 6.0dev con clasificación de cada subsistema, actividad y tipo de pregunta (T-001).
- Requisitos del MVP agrupados por área, y requisitos no funcionales con presupuesto numérico (T-002).
- Procedimiento obligatorio para documentar un módulo del repositorio original, con su plantilla de ficha.
- ADR-0003 a ADR-0012: topología de despliegue, persistencia, autenticación, sistema de plugins, TypeScript estricto, modelo de permisos, almacenamiento de archivos, integración con SRH, Redis e internacionalización.
- Modelo de datos del núcleo, contrato del sistema de módulos, diseño de la API y definición de las tres capas de interfaz.
- Modelo de amenazas, métricas de calidad, estimación y runbooks de operación.
- Plan de tareas T-001 a T-097 cubriendo las nueve fases hasta el MVP.

- Fichas funcionales de los módulos del MVP (T-003): Archivo/Página/URL, Tarea, Foro, banco y motor de preguntas, y Cuestionario, cada una con entidades, ajustes, capacidades, integración con el núcleo, puntos de extensión y diferencias deliberadas respecto a Moodle.
- Requisitos REQ-200 a REQ-279 derivados de esas fichas, con criterios de aceptación verificables, y sus filas en la matriz de trazabilidad.
- ADR-0013: el estado de una pregunta en un intento se deriva de pasos inmutables, con la justificación de por qué los pares nombre/valor son admisibles ahí y no en el resto del esquema.
- Tarea T-088 para la importación de preguntas en Moodle XML y GIFT.
- Treinta y un diagramas de la documentación, dibujados en Figma y exportados a PNG en `docs/assets/diagramas/`: arquitectura C4 y capas de interfaz, nueve diagramas entidad-relación, actores y jerarquía de contextos, casos de uso del MVP y de cada actividad, mapa de requisitos y cadena de trazabilidad, flujo de acceso y diagramas de estados, topología de despliegue y plan por fases.
- Catálogo de diagramas en `docs/assets/diagramas/README.md`, con el enlace al archivo de Figma y el procedimiento para actualizar o añadir uno.

### Cambiado
- Dieciocho documentos incorporan su diagrama correspondiente; los esquemas en arte ASCII se conservan como respaldo legible sin imágenes.
- ADR-0002 pasa de Propuesto a **Aceptado**: estrategia híbrida de design system.
- `AGENTS.md` reescrito con las reglas, las decisiones tomadas y las preguntas abiertas que pueden bloquear.
- Plan por fases reorganizado en nueve fases, con permisos y sistema de módulos antes que cualquier funcionalidad visible.
- Inventario de Moodle cerrado: se añadieron los 23 tipos de plugin que faltaban por clasificar (`qformat`, `qbank`, `qbehaviour`, `gradingform`, `editor`, `theme`, `gradepenalty`, `fileconverter`, `cachelock` y el resto) y se desglosaron los subplugins de las actividades del MVP.
- El MVP incorpora la importación de preguntas desde Moodle XML y GIFT, y pasa de 3 a 5 comportamientos de pregunta: `manualgraded` lo exige Ensayo e `informationitem` lo exige Descripción.
- Las tareas de la fase 7 pasan de una línea a tarea completa, con ficha, requisitos y criterios de aceptación.
