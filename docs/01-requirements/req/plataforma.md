# Plataforma: eventos, registro, cron, caché, plugins (REQ-080 … 089, REQ-094 … 109)

## REQ-080 — API de eventos
- **Prioridad:** MVP
- Toda acción observable emite un evento tipado (quién, qué, sobre qué, en qué contexto, cuándo, con qué datos). Los módulos registran observadores de forma declarativa.
- **Criterios de aceptación:**
  - [ ] Dada una acción relevante del núcleo o de un módulo, entonces emite su evento y queda registrado.
  - [ ] Un observador que falla no tumba la petición que originó el evento; su fallo se registra.
  - [ ] El catálogo de eventos está documentado y es tipado en TypeScript.

## REQ-081 — Registro de actividad
- **Prioridad:** MVP
- Almacén de eventos consultable, con visor filtrable por curso, persona, fecha y tipo; retención configurable.

## REQ-082 — Tareas programadas
- **Prioridad:** MVP
- Declaradas por el núcleo y por cada módulo, con expresión de calendario, habilitación y bloqueo para evitar ejecución simultánea.
- **Criterios de aceptación:**
  - [ ] Dadas dos réplicas de worker, cuando llega el momento de una tarea, entonces se ejecuta exactamente una vez.
  - [ ] El administrador ve última ejecución, duración, resultado y próxima ejecución, y puede lanzarla a mano.

## REQ-083 — Tareas ad hoc (colas)
- **Prioridad:** MVP
- Cola persistente para trabajo diferido: correo, recálculo de calificaciones, indexación, análisis antivirus, borrado en cascada.
- **Criterios de aceptación:**
  - [ ] Un trabajo fallido se reintenta con retroceso exponencial hasta un máximo y luego pasa a la cola de fallidos.
  - [ ] Los trabajos son idempotentes o están protegidos por clave de unicidad.

## REQ-084 — Modo mantenimiento
- **Prioridad:** MVP
- Cierra el sitio a todos salvo administradores, con mensaje configurable.

## REQ-085 — Caché
- **Prioridad:** MVP
- Definiciones nombradas con TTL e invalidación por eventos; almacenes de memoria de proceso y Redis.
- **Criterios de aceptación:**
  - [ ] Dado que cambia una asignación de rol, entonces la caché de permisos de esa persona se invalida de inmediato en todas las réplicas.

## REQ-086 — Tipos de plugin
- **Prioridad:** MVP
- Tipos iniciales: `mod` (actividad), `enrol`, `format`, `qtype`, `qbehaviour`, `availability`, `gradereport`, `message` (canal de salida), `local`.

## REQ-087 — Ciclo de vida de un plugin
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Al arrancar, el sistema descubre los plugins presentes, valida su manifiesto y aplica sus migraciones pendientes.
  - [ ] Un plugin con dependencias no satisfechas no se activa y se explica por qué.
  - [ ] Desinstalar un plugin borra sus tablas, archivos, capacidades y ajustes, previa confirmación.

## REQ-088 — Activación y desactivación
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un módulo desactivado, cuando un estudiante abre un curso que lo contiene, entonces el curso se muestra sin esa actividad y sin errores.
  - [ ] Desactivar **no** borra datos; reactivar los devuelve.
  - [ ] Un módulo desactivado no registra rutas de API, ni observadores, ni tareas.
  - [ ] Existe prueba automatizada que desactiva cada módulo por turnos y comprueba que el recorrido principal sigue funcionando.

## REQ-089 — Manifiesto de plugin
- **Prioridad:** MVP
- Declara: identificador, nombre, versión, versión mínima del núcleo, dependencias, capacidades, eventos, tareas, rutas, componentes de UI, cadenas y datos personales.

## REQ-094 — Búsqueda global
- **Prioridad:** F2 (Postgres) · F3 (motor externo)
- Áreas de búsqueda declaradas por plugin, con respeto de permisos en los resultados.

## REQ-095 — Etiquetas · REQ-097 — Comentarios · REQ-098 — Campos personalizados
- **Prioridad:** F2

## REQ-096 — Valoraciones
- **Prioridad:** MVP (lo necesita Foro)
- Valoración de elementos con agregación (media, suma, máximo, mínimo, conteo) que puede alimentar el libro de calificaciones.

## REQ-100 — API REST
- **Prioridad:** MVP
- Toda la interfaz consume la misma API que se ofrece a terceros; especificación OpenAPI generada desde el código.

## REQ-102 — Bloques · REQ-103 — Filtros de texto
- **Prioridad:** F2

## REQ-104 — Editor enriquecido
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] El HTML se sanitiza en el servidor con lista blanca antes de guardarse y antes de renderizarse.
  - [ ] Permite incrustar imágenes y archivos subidos, que van al área de archivo correcta.
  - [ ] Es accesible por teclado y anuncia sus controles a los lectores de pantalla.

## REQ-108 — Banco de contenido · REQ-109 — Constructor de informes
- **Prioridad:** F3
