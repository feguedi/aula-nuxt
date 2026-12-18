# Tareas

Estados: `todo` · `doing` · `done` · `blocked`. Plantilla en [`_template-tarea.md`](_template-tarea.md).

**Cómo se trabaja:** toma una tarea `todo` cuyas dependencias estén `done`, ponla en `doing`, crea la rama `feat/T-xxx-slug`, cumple sus criterios y el [Definition of Done](../07-management/definition-of-done.md), y ponla en `done`.

## Resumen

| Fase | Tareas | Estado |
|---|---|---|
| 0 — Documentación | T-001 … T-003 | `done` |
| 1 — Esqueleto técnico | T-010 … T-012 | `done` |
| 2 — Núcleo | T-013 … T-017 | `doing` |
| 3 — Acceso | T-020 … T-023 | `todo` |
| 4 — Design system | T-030 … T-034 | `todo` |
| 5 — Estructura académica | T-040 … T-053 | `todo` |
| 6 — Calificaciones y reglas | T-060 … T-073 | `todo` |
| 7 — Actividades del MVP | T-080 … T-088 | `todo` |
| 8 — Endurecimiento | T-090 … T-097 | `todo` |

---

## Fase 0 — Documentación y decisiones

### T-001 — Inventario de Moodle y clasificación
- **Estado:** done · **Fase:** 0 · **Depende de:** —
- Barrer el repositorio original y clasificar cada pieza.
- **Criterios:** [x] Todas las áreas clasificadas · [x] Cifras de referencia verificadas contra el código
- **Archivos:** `docs/01-requirements/inventario-moodle.md`

### T-002 — Requisitos del MVP y no funcionales
- **Estado:** done · **Fase:** 0 · **Depende de:** T-001
- **Criterios:** [x] Cada área MVP tiene REQ con criterios verificables · [x] No funcionales con presupuesto numérico

### T-003 — Fichas de los módulos del MVP
- **Estado:** done · **Fase:** 0 · **Depende de:** T-002
- Aplicar el [proceso de documentación](../01-requirements/proceso-documentar-actividad.md) a Archivo, Página, URL, Tarea, Foro, banco de preguntas y Cuestionario.
- **Criterios:**
  - [x] Una ficha `req/mod-*.md` por módulo, completa: `mod-recursos`, `mod-assign`, `mod-forum`, `mod-qbank`, `mod-quiz`.
  - [x] REQ-200 a REQ-279 derivados, con criterios verificables.
  - [x] Filas añadidas a `traceability.md`.
  - [x] Inventario cerrado: los 46 tipos de plugin del original clasificados, con los subplugins del MVP desglosados.
  - [x] ADR-0013 escrito para el modelo de intentos del motor de preguntas.
- **Archivos:** `docs/01-requirements/req/mod-*.md`, `docs/01-requirements/inventario-moodle.md`, `docs/02-architecture/adr/0013-motor-de-preguntas.md`

---

## Fase 1 — Esqueleto técnico

### T-010 — Scaffold del monorepo
- **Estado:** done · **Fase:** 1 · **Depende de:** — · **Versión:** v0.1.0
- pnpm workspaces, Nuxt 4, TypeScript estricto, ESLint, Stylelint, Prettier, Vitest, Playwright, Prisma.
- **Criterios:**
  - [x] `pnpm dev`, `build`, `lint`, `typecheck`, `test`, `verify` funcionan.
  - [x] `tsconfig` con `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`.
  - [x] Estructura igual a [estructura-repo.md](../03-construction/estructura-repo.md).
  - [x] Comandos documentados en `AGENTS.md` y en `entorno-desarrollo.md`.
- **REQ:** REQ-906 · **ADR:** 0007

### T-011 — Infraestructura local y validación de entorno
- **Estado:** done · **Fase:** 1 · **Depende de:** T-010 · **Versión:** v0.2.0
- `docker-compose` con Postgres, Redis y ClamAV; validación tipada de variables de entorno al arrancar.
- **Criterios:**
  - [x] `docker compose up -d` levanta los tres servicios.
  - [x] Falta una variable obligatoria → el proceso no arranca y dice cuál.
  - [x] `/healthz` y `/readyz` responden.
- **REQ:** REQ-907

### T-012 — Puerta de verificación y recorrido vertical desechable
- **Estado:** done · **Fase:** 1 · **Depende de:** T-011 · **Versión:** v0.3.0
- La puerta de calidad `pnpm verify` con todos sus pasos; y una pantalla mínima que lee de Postgres y comprueba un permiso de mentira, para validar que el stack encaja. **Se borra al terminar la fase 2.**
- **Criterios:**
  - [x] `pnpm verify` en verde: lint, typecheck, 26 pruebas y compilación.
  - [x] Las pruebas de API corren contra Postgres y Redis efímeros.
  - [x] `pnpm test:e2e` en verde, axe incluido.

> **Corrección 2026-12-17 ([ADR-0014](../02-architecture/adr/0014-verificacion-local-sin-ci-alojado.md)):** esta tarea se cerró con un flujo de GitHub Actions de siete trabajos que **nunca se ejecutó en un *runner***, solo en local. La dirección del proyecto decide que no haya CI alojado: el flujo se eliminó y el criterio se reescribió sobre lo que de verdad se verificó. Ver la ficha [v0.4.0](../logs/v0.4.0.md).

> **Qué hay que borrar al cerrar la fase 2:** el modelo `SmokeNote` y su migración, `server/utils/fake-access.ts`, `server/repositories/smoke.repository.ts`, `server/services/smoke.service.ts`, `server/api/smoke/`, `app/pages/smoke.vue`, `tests/api/smoke.test.ts` y `tests/e2e/smoke.spec.ts`.
- **REQ:** REQ-902

---

## Fase 2 — Núcleo

### T-013 — Contextos
- **Estado:** done · **Fase:** 2 · **Depende de:** T-012 · **Versión:** v0.5.0
- Jerarquía con ruta materializada, creación y borrado en cascada, recálculo al mover.
- **Criterios:**
  - [x] Crear curso crea su contexto con la ruta correcta.
  - [x] Mover un curso recalcula las rutas de su contexto y de sus módulos.
  - [x] Borrar un contexto borra en cascada su descendencia.
  - [x] Borrar un contexto borra en cascada asignaciones y anulaciones → verificado en T-014 (`tests/api/permissions.test.ts`).
  - [ ] Borrar un contexto borra en cascada las áreas de archivo → **lo verifica T-016**.
- **Archivos:** `core/src/context/`, `server/repositories/context.repository.ts`, `server/services/context.service.ts`, `tests/unit/context-path.test.ts`, `tests/api/context.test.ts`
- **REQ:** REQ-010 · **ADR:** 0008

### T-014 — Roles, capacidades y `can()`
- **Estado:** done · **Fase:** 2 · **Depende de:** T-013 · **Versión:** v0.7.0
- **La tarea más importante del proyecto.** Resolución con los cuatro valores, herencia, anulaciones, prevención de escalada, caché con invalidación por evento.
- **Criterios:**
  - [x] Batería de pruebas de tabla con las combinaciones de los cuatro valores en tres niveles: las **64**, comparadas con una implementación de referencia escrita al revés.
  - [x] `prohibir` no se puede revertir en un nivel inferior.
  - [x] Nadie puede otorgar por anulación una capacidad que no posee.
  - [x] Cambiar una asignación invalida la caché en todas las réplicas (contador de versión compartido en Redis).
  - [x] Resolución en lote: 50 comprobaciones cuestan las **mismas dos consultas** que una, y hay prueba que las cuenta.
  - [x] Borrar un contexto borra en cascada sus asignaciones de rol y sus anulaciones (criterio heredado de T-013).
  - [x] Un rol solo se asigna en los niveles que tiene permitidos (REQ-013).
  - [x] Una capacidad no se define por encima de su nivel mínimo (REQ-011).
- **Archivos:** `core/src/permissions/`, `server/repositories/permission.repository.ts`, `server/services/permission.service.ts`, `server/permissions/declarations.ts`, `server/utils/permission-cache.ts`, `tests/unit/permissions-resolve.test.ts`, `tests/api/permissions.test.ts`
- **REQ:** REQ-011 … REQ-014 · **ADR:** 0008 · **Riesgo:** R-005

### T-015 — Eventos, registro y tareas
- **Estado:** done · **Fase:** 2 · **Depende de:** T-013 · **Versión:** v0.8.0
- Bus de eventos tipado, almacén de registro, planificador con bloqueo distribuido, colas con reintentos.
- **Criterios:**
  - [x] Un observador que falla no tumba la petición: **no se ejecuta en ella**. Emitir encola; atiende el worker.
  - [x] Con dos réplicas de worker, una tarea programada se ejecuta exactamente una vez. Probado por los dos caminos: pasadas solapadas (cerrojo) y réplica con la lista rancia (relectura).
  - [x] Un trabajo fallido reintenta con retroceso exponencial y acaba en la cola de fallidos, con BullMQ y Redis de verdad.
  - [x] El catálogo de eventos está documentado y es tipado en TypeScript (REQ-080).
  - [x] Un trabajo con clave de unicidad no se encola dos veces mientras siga pendiente, y vuelve a admitirse una vez cumplido (REQ-083).
  - [x] El visor filtra por curso, persona, fecha y tipo, con retención configurable (REQ-081).
  - [x] Queda anotado última ejecución, duración, resultado y próxima vez, y se puede lanzar a mano (REQ-082).
  - [x] Sincronizar lo declarado **no pisa** lo que cambió quien administra.
- **Archivos:** `core/src/events/`, `core/src/schedule/`, `server/events/`, `server/tasks/`, `server/services/{event,queue,scheduler}.service.ts`, `server/utils/{queue,lock}.ts`, `worker/index.ts`, `tests/unit/{events-catalog,schedule-cron}.test.ts`, `tests/api/{events,queue,scheduler}.test.ts`
- **REQ:** REQ-080 … REQ-083 · **ADR:** 0003, 0011, **0016** · **Diferencias:** D-02, **D-12**

### T-016 — API de archivos
- **Estado:** todo · **Fase:** 2 · **Depende de:** T-014
- Contenido por hash, registros por contexto, borradores, cuotas, antivirus, recolección.
- **Criterios:**
  - [ ] Dos subidas idénticas → un solo contenido almacenado.
  - [ ] La descarga comprueba capacidad sobre el contexto del archivo.
  - [ ] Archivo infectado → bloqueado, notificado, registrado.
  - [ ] Los borradores caducados se limpian con una tarea programada.
  - [ ] El análisis antivirus habla con `clamd` por socket desde un **worker**, nunca desde la petición web (D-09).
  - [ ] Antivirus sin responder → la subida se **rechaza**; nunca se acepta sin analizar.
  - [ ] El hash se calcula en flujo, con el límite de tamaño aplicado durante la lectura (D-05).
  - [ ] Borrar un contexto borra en cascada sus áreas de archivo (criterio heredado de T-013).
- **REQ:** REQ-040 … REQ-044 · **ADR:** 0009, 0015 · **Diferencias:** D-05, D-09

### T-017 — Sistema de módulos
- **Estado:** todo · **Fase:** 2 · **Depende de:** T-014, T-015
- Manifiesto, descubrimiento, migraciones por módulo, habilitar y deshabilitar en caliente, aislamiento verificado por lint.
- **Dos verbos, no uno** (D-04): **instalar** un módulo es que su código viaje en la imagen, y eso lo hace una versión nueva; **habilitar** es que sus rutas respondan en esta instancia, y eso lo hace administración sin reiniciar.
- **Criterios:**
  - [ ] Un módulo de ejemplo presente en la imagen se habilita y se deshabilita desde administración, sin reiniciar.
  - [ ] Deshabilitado: sus rutas dan 404, sus tareas no se planifican, sus datos **se conservan**.
  - [ ] Habilitarlo de nuevo recupera sus datos intactos.
  - [ ] El núcleo no importa de ningún módulo (lint).
  - [ ] Un módulo no importa de otro módulo (lint).
  - [ ] Deshabilitar un módulo retira sus observadores (`olvidarObservadoresDe`), sus tareas declaradas (`olvidarTareasDeclaradasDe`) y sus filas de `scheduled_task` (`olvidarTareasDe`). Las tres funciones existen desde T-015 y están sin usar hasta aquí.
  - [ ] **Comprobación de que nadie registra manejadores de trabajos en el proceso web** (D-12): si alguien lo hace «porque es más cómodo», un trabajo que revienta tumba el servidor web entero.
  - [ ] El manifiesto valida el calendario de cada tarea con `esExpresionValida` antes de instalar, y rechaza el módulo si no se puede interpretar.
- **REQ:** REQ-086 … REQ-089 · **ADR:** 0006 · **Diferencias:** D-04, D-12

---

## Fase 3 — Acceso

### T-020 — Acceso con Google y sesión
- **Estado:** todo · **Fase:** 3 · **Depende de:** T-014
- Flujo OIDC con PKCE y `state`, sesión en Redis, cierre de sesión, lista de dominios permitidos, proveedor simulado para desarrollo.
- **Criterios:**
  - [ ] Cuenta del dominio permitido entra; fuera de él, se rechaza sin crear cuenta.
  - [ ] `state` inválido → se aborta.
  - [ ] Cerrar sesión invalida en servidor.
  - [ ] El esquema no tiene ningún campo de contraseña.
  - [ ] `AUTH_DEV_PROVIDER` no arranca con `NODE_ENV=production`.
  - [ ] **Cerrar el agujero de T-014:** `role_assignment.user_id` pasa a tener clave ajena a la tabla de personas, con borrado en cascada. Hasta T-020 es un entero suelto, a sabiendas.
  - [ ] Migración que limpie las asignaciones huérfanas antes de poner la clave ajena, si las hubiera.
- **REQ:** REQ-006, REQ-007 · **ADR:** 0005 · **Prueba:** E-01

### T-021 — Invitaciones para externos
- **Estado:** todo · **Fase:** 3 · **Depende de:** T-020
- **Criterios:**
  - [ ] Invitación vigente → se crea la cuenta y la invitación pasa a consumida.
  - [ ] Invitación consumida o caducada → acceso denegado.
  - [ ] El externo ya dado de alta entra sin invitación nueva.
- **REQ:** REQ-008 · **Prueba:** E-02

### T-022 — Integración con los sistemas de personas (SRH y Academic)
- **Estado:** todo · **Fase:** 3 · **Depende de:** T-020
- Un puerto `DirectorioDePersonas` con **dos adaptadores**: **SRH** para personal docente y administrativo, **Academic** para el estatus del alumnado. Ver [integraciones.md](../08-connections/integraciones.md).
- Adaptador aislado, tiempos de espera, reintentos, cortocircuito, tarea de resincronización.
- **Sin sandbox de Academic** (P-09): es un CRM de terceros, de solo lectura, y se desarrolla contra la API real. Las pruebas van contra respuestas grabadas en `tests/fixtures/academic/`, nunca contra el servicio.
- **Criterios:**
  - [ ] Alta de personal rellena los datos desde SRH.
  - [ ] El servicio que pide una persona no sabe de qué adaptador viene.
  - [ ] Lo que SRH o Academic devuelvan se valida con esquema en el límite.
  - [ ] Ningún dato de estos sistemas concede capacidades: el rol se asigna en aula-nuxt.
  - [ ] SRH caído → no se crea cuenta a medias; se deniega con mensaje claro y se registra.
  - [ ] El token no aparece en registros ni en errores.
  - [ ] Los campos propiedad de SRH son de solo lectura en el perfil.
  - [ ] El adaptador de Academic **no expone ninguna operación de escritura**, y eso se ve en su tipo.
  - [ ] Una respuesta de Academic con un campo cambiado da un error con nombre de campo, registrado, no un `undefined` que siga adelante.
- **REQ:** REQ-009 · **ADR:** 0010 · **Riesgo:** R-012

### T-023 — Perfil, preferencias y gestión de personas
- **Estado:** todo · **Fase:** 3 · **Depende de:** T-022
- Incluye el **bloqueo de acceso por baja de inscripción** (P-11): si el correo institucional sigue vivo pero Academic dice que la persona ya no está inscrita, aula-nuxt bloquea por su cuenta. No se delega en Google.
- **Criterios:**
  - [ ] Persona sin inscripción vigente → no entra, y el mensaje dice por qué.
  - [ ] Bloquear **no borra nada**: entregas, calificaciones y mensajes se conservan y el profesorado los sigue viendo.
  - [ ] Desbloquear devuelve el acceso sin reconstruir nada.
  - [ ] Cada bloqueo queda registrado con su motivo y su origen.
- **REQ:** REQ-002 … REQ-005, REQ-091

---

## Fase 4 — Design system

### T-030 — Paquete de tokens
- **Estado:** todo · **Fase:** 4 · **Depende de:** T-010
- Escala de Carbon + paleta institucional, en dos niveles (primitivos y semánticos), con temas claro y oscuro.
- **Criterios:**
  - [ ] Tokens exportados como variables CSS, documentados con ejemplos.
  - [ ] Cambiar de tema solo reasigna semánticos.
  - [ ] Todos los pares de color del tema cumplen el contraste de REQ-900 (4.5:1 en texto, 3:1 en texto grande y en controles), **verificado par por par con una prueba automática**, no a ojo.
  - [ ] Cada par que no llegue al contraste queda anotado con la variante que sí llega, en lugar de retocar la paleta institucional.
- **ADR:** 0002 · **Riesgo:** R-014

#### Paleta de colores institucionales
- __Naranja__:
  - `claro`: #FF6E00
    - Su paleta:
      - 50: #fff1e5
      - 100: #ffe2cc
      - 200: #ffc599
      - 300: #ffa866
      - 400: #ff8b33
      - 500: #ff6e00
      - 600: #cc5800
      - 700: #994200
      - 800: #662c00
      - 900: #331600
      - 950: #240f00
  - `oscuro` #E9511D
    - Su paleta:
      - 50: #fef4ee
      - 100: #fce7d8
      - 200: #f8cbb0
      - 300: #f4a77d
      - 400: #ee7a49
      - 500: #e9511d
      - 600: #db3f1b
      - 700: #b62e18
      - 800: #91261b
      - 900: #752219
      - 950: #3f0e0b

- __Azul__:
  - `claro` #006EBF
    - Su paleta:
      - 50: #f0f8ff
      - 100: #e0effe
      - 200: #b9e1fe
      - 300: #7cc9fd
      - 400: #36adfa
      - 500: #0c93eb
      - 600: #006ebf
      - 700: #015ca3
      - 800: #064f86
      - 900: #0b426f
      - 950: #072a4a
  - `oscuro` #004A87
    - Su paleta:
      - 50: #eff7ff
      - 100: #deeeff
      - 200: #b6deff
      - 300: #76c5ff
      - 400: #2da9ff
      - 500: #0291f5
      - 600: #0075d2
      - 700: #005caa
      - 800: #004a87
      - 900: #074073
      - 950: #04284d

- __Gris__: #F6F6F6

### T-031 — Catálogo de componentes
- **Estado:** todo · **Fase:** 4 · **Depende de:** T-030
- Storybook o Histoire, con ficha, prueba visual y prueba de axe por componente.

### T-032 — Regla de capas en lint
- **Estado:** todo · **Fase:** 4 · **Depende de:** T-030
- **Criterios:**
  - [ ] Un import de `@carbon/*` desde la app hace fallar el lint.
  - [ ] Un valor de color o espacio crudo fuera de los tokens hace fallar Stylelint.
  - [ ] Un componente que usa un token primitivo hace fallar Stylelint.
- **REQ:** REQ-906 · **ADR:** 0002 · **Riesgo:** R-004

### T-033 — Componentes base
- **Estado:** todo · **Fase:** 4 · **Depende de:** T-031, T-032
- Botón, enlace, campos, selección, casilla, interruptor, etiqueta, notificación, migas, pestañas, acordeón, modal, menú, paginación, tarjeta, lista, progreso, esqueleto.
- **Criterios:**
  - [ ] Cada uno con ficha, prueba visual, prueba de teclado y prueba de axe sin violaciones.
  - [ ] Todo componente que acepta interacción declara su **estado de carga**, y es el mismo componente en variante esqueleto, no una caja gris aparte (D-11).
  - [ ] Ningún control que modifique estado se pinta habilitado antes de poder responder.
  - [ ] Retraso mínimo antes de mostrar el esqueleto, para que no parpadee en cargas rápidas.
- **REQ:** REQ-900 · **Diferencias:** D-11

### T-034 — Envoltorios de Carbon
- **Estado:** todo · **Fase:** 4 · **Depende de:** T-033
- Tabla de datos, selector de fecha, combobox, árbol, panel lateral: solo cliente, con esqueleto de carga.
- **Criterios:** [ ] No provocan salto de diseño · [ ] No fallan en SSR · [ ] Su API no filtra la de Carbon.
- **Riesgo:** R-003

---

## Fase 5 — Estructura académica

### T-040 — Categorías · **Depende de:** T-013 · **REQ:** REQ-020, REQ-022
### T-041 — Cursos · **Depende de:** T-040 · **REQ:** REQ-021, REQ-023, REQ-024 · **Prueba:** E-03
### T-042 — Secciones y formatos · **Depende de:** T-041 · **REQ:** REQ-025, REQ-026
### T-043 — Instancias de actividad y modo edición · **Depende de:** T-042, T-017 · **REQ:** REQ-027 … REQ-029
### T-050 — Matriculación manual · **Depende de:** T-041, T-014 · **REQ:** REQ-030, REQ-031
### T-051 — Autoinscripción, cohortes, metacurso, invitado · **Depende de:** T-050 · **REQ:** REQ-032 … REQ-034, REQ-038
### T-052 — Grupos, agrupamientos y modo de grupo · **Depende de:** T-050 · **REQ:** REQ-035 … REQ-037 · **Prueba:** E-09
### T-053 — Panel personal · **Depende de:** T-041 · **REQ:** REQ-101
### T-054 — Carga masiva desde Academic · **Depende de:** T-022, T-050 · **REQ:** REQ-009, REQ-030
- **Nueva (2026-12-17), a raíz de P-10.** Academic es la fuente de la matriculación, y sincronizar a mano doscientas materias por periodo es una fuente de errores con fecha conocida.
- **Criterios:**
  - [ ] Importa materias, cursos y matriculaciones desde los endpoints de Academic.
  - [ ] **Idempotente:** ejecutarla dos veces deja el mismo resultado que ejecutarla una.
  - [ ] **Previsualizable:** dice qué va a crear, qué va a actualizar y qué deja fuera, antes de tocar nada.
  - [ ] **Nunca borra:** lo que desaparece de Academic se marca, no se elimina. Detrás de una materia hay entregas y calificaciones.
  - [ ] Corre en un worker, con informe al terminar. Ninguna petición web la ejecuta (D-03).

Todas con estado `todo` y fase 5.

---

## Fase 6 — Calificaciones y reglas

### T-060 — Ítems y categorías de calificación
- **Estado:** todo · **Depende de:** T-043 · **REQ:** REQ-050, REQ-051, REQ-054
### T-061 — Motor de agregación
- **Estado:** todo · **Depende de:** T-060 · **REQ:** REQ-052, REQ-053 · **Riesgo:** R-006
- **Criterios:** [ ] Pruebas de tabla por estrategia · [ ] Una sobrescritura no se pisa · [ ] Solo se recalcula la rama afectada.
### T-062 — Informes de calificaciones
- **Estado:** todo · **Depende de:** T-061 · **REQ:** REQ-056, REQ-057
### T-070 — Finalización de actividad · **Depende de:** T-043 · **REQ:** REQ-060, REQ-062
### T-071 — Restricción de acceso · **Depende de:** T-070 · **REQ:** REQ-063, REQ-064 · **Prueba:** E-07
- **Criterios:** [ ] La restricción se aplica también en la API, con prueba que lo intenta por acceso directo.
### T-072 — Notificaciones y preferencias · **Depende de:** T-015 · **REQ:** REQ-073, REQ-074, REQ-076 · **Prueba:** E-05
### T-073 — Calendario · **Depende de:** T-043 · **REQ:** REQ-070, REQ-071

---

## Fase 7 — Actividades del MVP

Cada una sigue el [proceso de documentación](../01-requirements/proceso-documentar-actividad.md) y se implementa como módulo.

### T-080 — Archivo, Página y URL
- **Estado:** todo · **Depende de:** T-043, T-016 · **Ficha:** [mod-recursos](../01-requirements/req/mod-recursos.md) · **REQ:** REQ-200 … REQ-204
- Tres módulos sencillos que fijan el patrón de «actividad sin calificación».
- **Criterios:** [ ] Los tres se crean, se editan y se borran · [ ] La URL rechaza esquemas no permitidos y direcciones de red privada · [ ] El archivo se sirve con comprobación de permisos y admite peticiones por rango.

### T-081 — Editor enriquecido y sanitización
- **Estado:** todo · **Depende de:** T-033 · **REQ:** REQ-104 · **Diferencias:** D-08
- El sanitizador de HTML **se construye en este proyecto**: no hay equivalente maduro de HTMLPurifier en Node. Se toma la forma (analizar y volver a serializar, lista de permitidos) sobre un analizador de HTML5 maduro; la política es código propio. Ver D-08 antes de empezar: el proyecto de referencia que se propuso **no** es un port de HTMLPurifier y mezcla licencias.
- **Estimar de nuevo al llegar.** Si la política resulta tan extensa como la de Moodle, esto son semanas.
- **Criterios:**
  - [ ] El HTML se sanitiza en servidor **al guardar y al renderizar**, las dos veces.
  - [ ] Lista de permitidos, nunca de prohibidos: lo no descrito se cae.
  - [ ] Corpus de ataques conocidos como prueba de tabla, que crece con cada hallazgo.
  - [ ] Ninguna dependencia con licencia MPL o GPL en el código del producto.
  - [ ] Las imágenes incrustadas van al área de archivo correcta.
  - [ ] Accesible por teclado.

### T-082 — Tarea: entregas
- **Estado:** todo · **Depende de:** T-080, T-016 · **Ficha:** [mod-assign](../01-requirements/req/mod-assign.md) · **REQ:** REQ-210 … REQ-214 · **Prueba:** E-04
- Instancia, fechas, borradores, confirmación, tipos de entrega `text` y `file`, prórrogas.
- **Criterios:** [ ] Pasada la fecha límite no se admite entrega, tampoco por la API · [ ] El borrador no figura como entregado · [ ] Las fechas crean y actualizan sus eventos de calendario.

### T-083 — Tarea: calificación y retroalimentación
- **Estado:** todo · **Depende de:** T-082, T-061 · **REQ:** REQ-215 … REQ-219 · **Prueba:** E-04
- Lista de entregas, calificación, retroalimentación `comment` y `file`, reapertura de intentos, avisos.
- **Criterios:** [ ] La calificación llega al libro sin pisar una sobrescritura · [ ] La lista con 200 matriculados cumple REQ-901 sin N+1 · [ ] Los avisos salen por worker.

### T-084 — Valoraciones
- **Estado:** todo · **Depende de:** T-061 · **REQ:** REQ-096, REQ-238
- Subsistema del núcleo, no del foro: valoración con agregación que alimenta el libro.
- **Criterios:** [ ] Las cinco agregaciones verificadas con pruebas de tabla · [ ] Nadie valora lo suyo.

### T-085 — Foro
- **Estado:** todo · **Depende de:** T-084, T-072, T-052 · **Ficha:** [mod-forum](../01-requirements/req/mod-forum.md) · **REQ:** REQ-230 … REQ-239 · **Prueba:** E-05, E-09
- Los cinco tipos de foro, discusiones, respuestas anidadas, suscripción, resúmenes, leídos, moderación.
- **Criterios:** [ ] Nadie recibe aviso de un mensaje que no podría leer, incluidos los de otros grupos · [ ] El borrado de un mensaje con respuestas conserva el hilo · [ ] `qanda` oculta las respuestas ajenas hasta publicar.

### T-086 — Banco y motor de preguntas
- **Estado:** todo · **Depende de:** T-043 · **Ficha:** [mod-qbank](../01-requirements/req/mod-qbank.md) · **ADR:** 0013 · **REQ:** REQ-250 … REQ-257 · **Riesgo:** R-007
- Subsistema del núcleo (`core/question`): categorías, entradas versionadas, 7 tipos de pregunta, 5 comportamientos, motor de intentos por pasos.
- **Criterios:** [ ] Editar una pregunta ya usada crea versión y no altera los intentos pasados · [ ] Un intento se reconstruye exactamente desde sus pasos · [ ] Recalificar añade pasos, no modifica ninguno · [ ] Cada tipo declara el esquema de sus datos de paso · [ ] Pruebas de tabla por tipo de pregunta.

### T-087 — Cuestionario
- **Estado:** todo · **Depende de:** T-086, T-061 · **Ficha:** [mod-quiz](../01-requirements/req/mod-quiz.md) · **REQ:** REQ-270 … REQ-279 · **Prueba:** E-06
- Estructura, reglas de acceso, intentos, opciones de revisión, vencimiento, calificación manual, informe.
- **Criterios:** [ ] Pruebas de tabla de los cuatro momentos de revisión por los siete elementos · [ ] El cierre por vencimiento lo hace una tarea programada, no una visita a la página · [ ] El tiempo restante se calcula en el servidor.

### T-088 — Importación de preguntas
- **Estado:** todo · **Depende de:** T-086 · **REQ:** REQ-255
- Formatos Moodle XML y GIFT.
- **Criterios:** [ ] Un archivo con errores no importa nada y señala la línea · [ ] Se previsualiza antes de confirmar · [ ] Los archivos grandes se procesan en un worker.

---

## Fase 8 — Endurecimiento y entrega

### T-090 — Inventario de datos personales · **REQ:** REQ-904, REQ-099
### T-091 — Administración del sitio · **REQ:** REQ-090, REQ-092
### T-092 — Catálogo de cadenas completo · **REQ:** REQ-905 · **ADR:** 0012 · **Diferencias:** D-07
- **Un solo idioma: español de México** (`es-MX`), con el latinoamericano como referencia. No hay traducción prevista (P-12).
- **Criterios:** [ ] Ninguna cadena de interfaz incrustada en el código · [ ] El lint avisa de claves huérfanas y de claves sin usar · [ ] Fechas en UTC, mostradas en la zona de la persona.
### T-093 — Auditoría de accesibilidad de las pantallas del MVP · **REQ:** REQ-900 · **Riesgo:** R-015
### T-094 — Revisión de seguridad contra el modelo de amenazas · **REQ:** REQ-903
- **Criterios:** [ ] Cada amenaza del modelo tiene su control verificado · [ ] Prueba que recorre el registro de rutas y falla si alguna no declara capacidad.
### T-095 — Pruebas de carga y ajuste de rendimiento · **REQ:** REQ-901
### T-096 — Despliegue de producción y respaldos · **REQ:** REQ-907
- **Criterios:** [ ] Restauración ensayada con éxito siguiendo el runbook R-05.
### T-097 — Documentación de usuario (estudiante, docente, administración)

---

## Oleadas siguientes

Las tareas de F2 y F3 se crean al planificar cada oleada, partiendo de la clasificación del [inventario](../01-requirements/inventario-moodle.md).
