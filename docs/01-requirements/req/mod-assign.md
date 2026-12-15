# Módulo: Tarea (`mod-assign`)

- **Equivalente en Moodle:** `public/mod/assign` (9 tablas, 21 capacidades, 2 tipos de subplugin)
- **Clasificación:** MVP
- **Estado de la ficha:** completa
- **Tarea:** T-082 (entregas) y T-083 (calificación)

Es la actividad que fija el patrón de **todo lo evaluable**: entrega, estado, intentos, calificación, retroalimentación y empuje al libro de calificaciones. Lo que se decida aquí condiciona Foro, Cuestionario y Taller.

## 1. Propósito

El docente plantea un trabajo con una fecha de entrega; el estudiante entrega texto, archivos o ambos; el docente califica y devuelve retroalimentación. El sistema controla plazos, estados y quién ha entregado y quién no.

## 2. Actores y qué puede hacer cada uno

| Actor | Puede |
|---|---|
| Estudiante | Ver el enunciado, crear y editar su borrador, confirmar la entrega, ver su calificación y su retroalimentación |
| Docente | Todo lo del estudiante en modo lectura, más crear y configurar la tarea, ver la lista de entregas, calificar, dar retroalimentación, conceder prórrogas, bloquear y desbloquear entregas |
| Docente sin edición | Ver entregas y calificar; no configura la tarea |
| Gestor | Lo del docente, en todo su ámbito |

## 3. Casos de uso

![U-02 — Casos de uso de Tarea.](../../assets/diagramas/u-02-casos-de-uso-tarea.png)

| ID | Caso de uso | Actor | REQ |
|---|---|---|---|
| CU-01 | Crear una tarea con fechas y tipos de entrega | Docente | REQ-210 |
| CU-02 | Guardar un borrador de entrega | Estudiante | REQ-211 |
| CU-03 | Confirmar la entrega (deja de ser editable) | Estudiante | REQ-212 |
| CU-04 | Aceptar la declaración de autoría antes de entregar | Estudiante | REQ-212 |
| CU-05 | Entregar fuera de plazo y verlo marcado como retrasado | Estudiante | REQ-213 |
| CU-06 | Conceder una prórroga a una persona | Docente | REQ-214 |
| CU-07 | Ver quién ha entregado y quién no, con filtros | Docente | REQ-215 |
| CU-08 | Calificar una entrega y escribir retroalimentación | Docente | REQ-216 |
| CU-09 | Adjuntar un archivo de retroalimentación | Docente | REQ-216 |
| CU-10 | Reabrir un intento | Docente | REQ-217 |
| CU-11 | Ver la calificación y la retroalimentación | Estudiante | REQ-218 |
| CU-12 | Recibir aviso de entrega próxima a vencer | Estudiante | REQ-219 |
| CU-13 | Recibir aviso de entrega nueva | Docente | REQ-219 |

## 4. Entidades y campos

![F-02 — Estados de una entrega.](../../assets/diagramas/f-02-estados-de-entrega.png)

### `mod_assign_instance`

| Campo | Tipo | Notas |
|---|---|---|
| `id`, `course_id`, `name`, `intro` | | Comunes |
| `activity` | text | Instrucciones que solo se ven al empezar |
| `always_show_description` | boolean | Si no, la descripción se oculta hasta `allow_submissions_from` |
| `allow_submissions_from` | timestamptz | Apertura |
| `due_date` | timestamptz | Entrega; a partir de aquí se marca «retrasada» |
| `cutoff_date` | timestamptz | Cierre definitivo; después no se admite nada |
| `grading_due_date` | timestamptz | Compromiso de corrección, solo informativo para el docente |
| `time_limit` | interval | Tiempo máximo desde que se empieza (F2) |
| `submission_drafts` | boolean | Si es cierto, hay que confirmar la entrega explícitamente |
| `require_submission_statement` | boolean | Exige aceptar la declaración de autoría |
| `attempt_reopen_method` | enum | `none`, `manual`, `until_pass` |
| `max_attempts` | int | `-1` = sin límite |
| `grade_type` | enum | `none`, `point`, `scale` |
| `grade_max` / `scale_id` | | Según el anterior |
| `send_notifications` | boolean | Avisa al docente de cada entrega |
| `send_late_notifications` | boolean | Avisa de las retrasadas |
| `send_student_notifications` | boolean | Valor por defecto de «notificar al estudiante» al calificar |
| `no_submissions` | boolean | Tarea sin entrega en línea (se califica trabajo presencial) |
| `created_at` / `updated_at` | timestamptz | |

### `mod_assign_submission`

| Campo | Tipo | Notas |
|---|---|---|
| `id`, `assign_id`, `user_id` | | |
| `attempt_number` | int | Desde 0 |
| `status` | enum | `new`, `draft`, `submitted`, `reopened` |
| `is_latest` | boolean | Marca el intento vigente; índice único por (tarea, usuario, latest) |
| `started_at`, `submitted_at`, `created_at`, `updated_at` | timestamptz | |

Los contenidos de la entrega **no** van aquí: cada tipo de entrega guarda lo suyo.

### `mod_assign_submission_text` · `mod_assign_submission_file`

| Entidad | Campos |
|---|---|
| `..._text` | `submission_id`, `content` (HTML sanitizado), `word_count` |
| `..._file` | `submission_id`, `file_count`; los ficheros viven en el área `(contexto, 'mod_assign', 'submission', submission_id)` |

### `mod_assign_grade`

| Campo | Tipo | Notas |
|---|---|---|
| `id`, `assign_id`, `user_id`, `attempt_number` | | |
| `grade` | numeric | Nulo mientras no se califica |
| `grader_id` | bigint | |
| `created_at` / `updated_at` | timestamptz | |

### `mod_assign_feedback_comment` · `mod_assign_feedback_file`

| Entidad | Campos |
|---|---|
| `..._comment` | `grade_id`, `content` (HTML sanitizado) |
| `..._file` | `grade_id`, `file_count`; área `(contexto, 'mod_assign', 'feedback', grade_id)` |

### `mod_assign_user_flag`

| Campo | Tipo | Notas |
|---|---|---|
| `assign_id`, `user_id` | | |
| `is_locked` | boolean | Impide entregar a esa persona |
| `extension_due_date` | timestamptz | Prórroga individual |
| `notified_at` | timestamptz | Evita avisos repetidos |

### Campos del original que **no** se replican en el MVP

| Campo o tabla | Por qué |
|---|---|
| `teamsubmission`, `requireallteammemberssubmit`, `teamsubmissiongroupingid` | Entrega en grupo → **F2** |
| `blindmarking`, `revealidentities`, `markinganonymous`, `assign_user_mapping` | Calificación anónima → **F2** |
| `markingworkflow`, `markingallocation`, `workflowstate` | Flujo de trabajo de calificación → **F2** |
| `assign_overrides` | Anulaciones de fechas por grupo o persona → **F2**. En el MVP solo hay prórroga individual (`extension_due_date`) |
| `markercount`, `optionalmarkercount`, `multimarkmethod`, `multimarkrounding`, `assign_mark`, `assign_allocated_marker` | Corrección por varios correctores → **F3** |
| `gradepenalty`, `penalty` | Penalización por retraso → **F2** |
| `hidegrader` | Ocultar quién califica → F2 |
| `submissionattachments` | Adjuntos en el enunciado; se resuelve con el área de archivo del enunciado |
| `assign_plugin_config` (tabla de pares clave/valor) | La configuración de cada tipo de entrega va en `jsonb` validado dentro de la instancia |
| `introformat`, `activityformat`, `reasonformat` | Todo es HTML sanitizado |

## 5. Ajustes

### De instancia

| Ajuste | Tipo | Por defecto |
|---|---|---|
| Nombre, descripción, instrucciones | texto / HTML | — |
| Mostrar siempre la descripción | booleano | verdadero |
| Permitir entregas desde | fecha | hoy |
| Fecha de entrega | fecha | hoy + 7 días |
| Fecha límite | fecha | desactivada |
| Fecha de corrección prevista | fecha | desactivada |
| Exigir confirmación de la entrega | booleano | falso |
| Exigir declaración de autoría | booleano | falso |
| Reapertura de intentos | enum | `none` |
| Intentos máximos | entero | sin límite |
| Tipos de entrega | conjunto | texto en línea + archivos |
| Número máximo de archivos | entero | 1 |
| Tamaño máximo por archivo | entero | límite del curso |
| Tipos de archivo aceptados | lista | todos |
| Límite de palabras del texto | entero | desactivado |
| Tipos de retroalimentación | conjunto | comentarios |
| Notificar entregas al docente | booleano | falso |
| Notificar entregas retrasadas | booleano | verdadero |
| Notificar al estudiante al calificar | booleano | verdadero |
| Tipo de calificación y máximo | enum / entero | puntos, 100 |

### Globales

Valores por defecto de todo lo anterior, más el tamaño máximo de archivo del sitio.

## 6. Capacidades

| Capacidad | Descripción | Roles por defecto |
|---|---|---|
| `mod/assign:view` | Ver la tarea | estudiante, docente |
| `mod/assign:addinstance` | Añadirla al curso | docente, gestor |
| `mod/assign:submit` | Entregar | estudiante |
| `mod/assign:grade` | Calificar | docente, docente sin edición |
| `mod/assign:viewgrades` | Ver las calificaciones de todos | docente, docente sin edición |
| `mod/assign:grantextension` | Conceder prórroga | docente, docente sin edición |
| `mod/assign:editothersubmission` | Editar la entrega de otra persona | nadie por defecto; riesgo alto |
| `mod/assign:receivegradernotifications` | Recibir avisos de entrega | docente |
| `mod/assign:viewownsubmissionsummary` | Ver el resumen de la propia entrega | estudiante |

Las de anonimato, flujo de trabajo, asignación de correctores y portafolio llegan con sus oleadas.

## 7. Integración con el núcleo

- [x] **Califica** — crea un ítem de calificación al crearse la instancia y empuja la calificación al libro. **Nunca escribe en `grade_grade` directamente** (regla 4 de [sistema-de-plugins.md](../../02-architecture/sistema-de-plugins.md))
- [x] **Finalización** — reglas `submitted` (ha entregado) y `graded` (está calificado), más `passed`
- [x] **Eventos** — `mod.assign.submitted`, `mod.assign.graded`, `mod.assign.extension_granted`, `mod.assign.submission_locked`, más creación, edición y borrado
- [x] **Calendario** — un evento por `due_date` y otro por `allow_submissions_from`; se actualizan o borran al cambiar la tarea
- [x] **Áreas de archivo** — `intro`, `activity`, `submission`, `feedback`
- [x] **Búsqueda** — nombre, descripción y, en F2, el texto de las entregas
- [x] **Tareas programadas** — avisos de entrega próxima, avisos de entrega vencida, resumen diario para el docente
- [x] **Datos personales** — entregas, calificaciones, retroalimentación, prórrogas, marcas de usuario

## 8. Puntos de extensión

Dos, declarados en el manifiesto del módulo (no son tipos de plugin de primer nivel):

| Punto | Contrato | En el MVP |
|---|---|---|
| `submission` | Un tipo de entrega: formulario, validación, persistencia, vista para el docente, copia al reabrir intento | `text`, `file` |
| `feedback` | Un tipo de retroalimentación: formulario de calificación, persistencia, vista para el estudiante | `comment`, `file` |

## 9. Diferencias deliberadas respecto a Moodle

| Diferencia | Motivo |
|---|---|
| `assign_plugin_config` sustituido por `jsonb` validado | Tipado real, en vez de pares clave/valor sin tipo |
| Entrega en grupo, anonimato y flujo de trabajo fuera del MVP | Cada uno multiplica los casos de la calificación; se añaden sobre cimientos probados |
| Un solo corrector por entrega en el MVP | Las tres tablas de corrección múltiple del original existen para un caso minoritario |
| `is_latest` como columna con índice único | En el original el intento vigente se deduce; aquí se afirma y la base de datos lo garantiza |
| Los avisos salen siempre por cola, nunca en la petición | Regla 6 de [AGENTS.md](../../../AGENTS.md) |

## 10. Fuera de alcance en esta oleada

Entrega en grupo · calificación anónima · flujo de trabajo de calificación · anulaciones por grupo · varios correctores · anotación de PDF · rúbricas y guías de evaluación · penalización automática por retraso · calificación sin conexión.

---

## Requisitos derivados

## REQ-210 — Crear y configurar una tarea
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando crea una tarea con sus fechas y tipos de entrega, entonces se crea la instancia, su ítem de calificación y sus eventos de calendario.
  - [ ] Dada una fecha de entrega anterior a la de apertura, cuando se guarda, entonces se rechaza con un mensaje que lo explica.
  - [ ] Dada una fecha límite anterior a la de entrega, cuando se guarda, entonces se rechaza.
  - [ ] Dado que se cambia la fecha de entrega, entonces el evento de calendario se actualiza.

## REQ-211 — Borrador de entrega
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un estudiante dentro del plazo, cuando guarda texto o archivos sin confirmar, entonces el estado es `draft` y puede seguir editando.
  - [ ] Dado un borrador, cuando el docente mira la lista, entonces figura como «borrador», no como entregado.
  - [ ] Dados los archivos subidos a un borrador, entonces permanecen en el área de borrador hasta que se guarda el formulario.

## REQ-212 — Confirmar la entrega
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un borrador, cuando el estudiante confirma, entonces el estado pasa a `submitted` y deja de poder editarlo.
  - [ ] Dada la declaración de autoría exigida, cuando no se acepta, entonces no se puede confirmar.
  - [ ] Dada una tarea sin borradores, cuando el estudiante guarda, entonces queda entregada directamente.
  - [ ] Dado el momento de la confirmación, entonces se emite `mod.assign.submitted` y, si procede, se encola el aviso al docente.

## REQ-213 — Plazos
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Antes de la fecha de apertura, el estudiante ve la tarea pero no puede entregar.
  - [ ] Entre la fecha de entrega y la fecha límite, puede entregar y la entrega se marca como retrasada, indicando cuánto.
  - [ ] Después de la fecha límite, no puede entregar, ni siquiera llamando directamente a la API.
  - [ ] Sin fecha límite configurada, puede entregar con retraso indefinidamente.

## REQ-214 — Prórroga individual
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente con la capacidad, cuando concede una prórroga a una persona, entonces esa persona puede entregar hasta la fecha concedida aunque haya pasado la fecha límite general.
  - [ ] La prórroga queda registrada con autor y momento, y se notifica a la persona.

## REQ-215 — Lista de entregas
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando abre la lista, entonces ve una fila por estudiante matriculado con su estado, su fecha de entrega y su calificación.
  - [ ] La lista se puede filtrar por estado y por grupo, y se pagina.
  - [ ] Dado el modo de grupos separados, entonces solo ve a los estudiantes de sus grupos.
  - [ ] Con 200 matriculados, la lista cumple el presupuesto de REQ-901 y no genera consultas N+1.

## REQ-216 — Calificar y dar retroalimentación
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando pone una calificación y escribe un comentario, entonces se guardan y la calificación se empuja al libro de calificaciones.
  - [ ] Dada una calificación fuera del rango permitido, cuando se guarda, entonces se rechaza.
  - [ ] Dado un archivo de retroalimentación, entonces se guarda en el área `feedback` y solo lo ve esa persona y quien tenga capacidad.
  - [ ] Dada una calificación ya sobrescrita en el libro, cuando el módulo empuja la suya, entonces **no** la pisa.
  - [ ] Al guardar, se emite `mod.assign.graded` y se encola el aviso al estudiante si está activado.

## REQ-217 — Reapertura de intentos
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Con el método `manual`, cuando el docente reabre, entonces se crea un intento nuevo, el anterior conserva su calificación y el nuevo pasa a ser el vigente.
  - [ ] Con el método `until_pass`, cuando la calificación queda por debajo del aprobado, entonces el intento se reabre solo.
  - [ ] Alcanzado el número máximo de intentos, no se puede reabrir.
  - [ ] La calificación que llega al libro es la del intento vigente.

## REQ-218 — Vista del estudiante
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] El estudiante ve el estado de su entrega, el tiempo restante, su calificación y su retroalimentación cuando están visibles.
  - [ ] Dada una calificación oculta en el libro, entonces no la ve.
  - [ ] Nunca ve las entregas ni las calificaciones de otras personas, tampoco llamando a la API.

## REQ-219 — Avisos
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dada una entrega próxima a vencer, entonces el estudiante que no ha entregado recibe aviso según sus preferencias.
  - [ ] Dada una entrega nueva y el aviso activado, entonces el docente lo recibe.
  - [ ] Todos los avisos se envían desde un worker; ninguna petición web espera a que salga un correo.
  - [ ] Un aviso ya enviado no se repite.
