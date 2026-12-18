# Changelog

Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado semántico.

## [0.8.0] — 2026-12-17

### Añadido
- **T-015 — Eventos, registro y tareas.** Catálogo de eventos tipado (un evento es un valor, no una cadena), almacén de registro con visor filtrable y retención, planificador con cerrojo distribuido en Redis, y colas con reintentos sobre BullMQ. 39 pruebas unitarias y 51 de API.
- `worker/index.ts`: el proceso worker, que hasta ahora no existía pese a estar en `package.json`.
- **ADR-0016**: BullMQ para las colas, planificador propio, `cron-parser` para el calendario.
- **D-12**: en Node, un fallo no capturado tumba el proceso entero, no solo la petición.
- **P-18**: las tareas se planifican en UTC; queda por decidir si deben entenderse en hora institucional.
- `docs/02-architecture/catalogo-eventos.md`.
- `EVENT_LOG_RETENTION_DAYS` en el entorno.
- `CORE_CONTRACT_VERSION` pasa a `0.4.0`.

### Corregido
- `esExpresionValida` exige **exactamente cinco campos**. `cron-parser` aceptaba `* * *` y la cadena vacía rellenando lo que faltaba, con lo que un calendario mal escrito habría corrido a una cadencia que nadie pidió.
- El cerrojo distribuido no se renovaba cuando su caducidad era menor de dos segundos: el suelo de un segundo en el intervalo de renovación llegaba tarde. Ahora se renueva cada tercio, con suelo de 50 ms.

### Cambiado
- **`modelo-datos.md`**: `scheduled_task.classname` pasa a `name` —aquí una tarea es una función registrada, no una clase de PHP cargada por nombre— y gana `last_duration_ms` y `last_error`, que REQ-082 pide para el visor.
- Los servicios de contexto y permisos emiten sus eventos.

## [0.7.0] — 2026-12-17

### Añadido
- **T-014 — Roles, capacidades y `can()`.** Resolución de los cuatro valores como función pura, cinco tablas, declaración de capacidades por componente, prevención de escalada, caché con invalidación en todas las réplicas y resolución en lote. 82 pruebas unitarias (las 64 combinaciones incluidas) y 25 de API.
- `CORE_CONTRACT_VERSION` pasa a `0.3.0`.
- El cliente de Prisma emite las consultas como eventos, lo que permite contar las de una operación en una prueba.

### Cambiado
- **ADR-0008** precisa la regla de resolución completa y documenta dónde se aparta de Moodle: aquí los valores no se suman, y a igual profundidad gana lo más restrictivo.
- **`modelo-datos.md`**: los valores de permiso pasan de números (−1000/−1/0/1) a enumeración. Los números solo tenían sentido para sumarse.
- `vitest.workspace.ts` fija un único trabajador para las pruebas de API: dos archivos que vacían las mismas tablas se estaban pisando.
- T-020 recibe dos criterios nuevos: poner la clave ajena de `role_assignment.user_id` y limpiar las huérfanas.

## [0.6.1] — 2026-12-17

### Corregido
- `pnpm verify` no comprobaba el formato. Al eliminar el CI alojado en v0.4.0 se trasladaron cuatro de los siete trabajos y `format:check` se quedó fuera. Ahora `verify` encadena `lint` → `format:check` → `typecheck` → `test` → `build`.

## [0.6.0] — 2026-12-17

### Añadido
- **T-030 (parcial) — análisis de contraste de la paleta institucional**, integrado desde la rama paralela: paleta y fórmula de WCAG 2.1 en `packages/tokens/src/color/`, script `pnpm run tokens:contraste`, 97 pruebas de contraste y [contraste-paleta.md](docs/02-architecture/contraste-paleta.md) con veinticinco tokens semánticos en español. **T-030 sigue en `todo`**: faltan las variables CSS y el cambio de tema.
- Preguntas abiertas P-14 (rampa de grises), P-15 (colores de estado), P-16 (alto contraste) y P-17 (¿leer de Academic o de un sistema que ya lo espeja?).

### Cambiado
- **P-09, P-10 y P-11 cerradas.** Academic no tiene sandbox y es de solo lectura; la matriculación viene de Academic y aula-nuxt la guarda en tablas propias, con carga masiva; sin inscripción, aula-nuxt bloquea el acceso por su cuenta sin borrar nada.
- `tsconfig.tools.json` incluye los scripts de los paquetes del monorepo.
- La ficha de la rama paralela se renumera de `v0.5.0` a `v0.6.0`: las dos ramas habían subido la minor a la vez. La versión se asigna ahora **al integrar**, no al trabajar.

### Observado
- El naranja institucional `#FF6E00` da **2.80:1** sobre blanco: no es color de texto ni de control en tema claro. El azul `#004A87` no sirve como primer plano en tema oscuro. La paleta no se retocó; el documento dice qué variante usar.

## [0.5.0] — 2026-12-17

### Añadido
- **T-013 — Contextos.** Jerarquía con ruta materializada (`/1/4/9/`), niveles sistema/categoría/curso/módulo/usuario/bloque, creación, movimiento con recálculo del subárbol en una sola sentencia, y borrado en cascada desde el esquema.
- `core/src/context/levels.ts` y `core/src/context/path.ts`, exportados en el contrato del núcleo.
- `server/repositories/context.repository.ts` y `server/services/context.service.ts`.
- 37 pruebas unitarias y 17 de API contra PostgreSQL real.

### Cambiado
- `CORE_CONTRACT_VERSION` pasa a `0.2.0`.
- Los criterios de REQ-010 sobre cascada de asignaciones y archivos se trasladan a T-014 y T-016, que son quienes crean esas tablas; REQ-010 queda como cumplido parcial.

## [0.4.0] — 2026-12-17

### Añadido
- ADR-0014: la verificación es local; no hay CI alojado.
- ADR-0015: servicios auxiliares en contenedor (antivirus, almacén de objetos, conversión de documentos).
- `docs/08-connections/integraciones.md`: el reparto entre SRH y Academic.
- Preguntas abiertas P-10, P-11; cerradas P-08, P-12 y P-13.

### Cambiado
- ADR-0010 enmendado: SRH cubre solo personal; el alumnado viene de Academic. Dos adaptadores tras un mismo puerto.
- ADR-0012 enmendado: un solo idioma, español de México. El catálogo de cadenas se mantiene.
- D-03, D-04, D-09, D-10 y D-11 pasan a resueltas; D-05 se amplía; D-08 se acota tras verificar el proyecto de referencia.
- T-012, T-016, T-017, T-022, T-030, T-033, T-081 y T-092 reescriben sus criterios sobre estas decisiones.
- `docs/05-operations/ci-cd.md` se reescribe como «Verificación y entrega».

### Eliminado
- `.github/workflows/ci.yml`. Nunca se ejecutó en un *runner*; la verificación pasa a ser `pnpm verify` en local.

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
