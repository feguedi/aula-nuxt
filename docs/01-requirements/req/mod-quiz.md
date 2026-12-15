# Módulo: Cuestionario (`mod-quiz`)

- **Equivalente en Moodle:** `public/mod/quiz` (9 tablas, 19 capacidades, 2 tipos de subplugin)
- **Clasificación:** MVP
- **Estado de la ficha:** completa
- **Tarea:** T-087 · **Depende de:** T-086 (banco de preguntas)

La actividad más compleja del original. Conviene tener claro qué **no** hace: no guarda preguntas (eso es el banco) ni lleva el estado de cada respuesta (eso es el motor, [ADR-0013](../../02-architecture/adr/0013-motor-de-preguntas.md)). El Cuestionario **orquesta**: decide qué preguntas, en qué orden, con qué reglas de acceso, cuántos intentos y cómo se combinan en una nota.

## 1. Propósito

Evaluación automatizada. El docente arma un cuestionario con preguntas del banco, fija reglas de acceso y revisión, y el estudiante lo intenta dentro de esas reglas. La mayor parte se califica sola; lo que no (ensayos), queda pendiente de corrección manual.

## 2. Actores y qué puede hacer cada uno

| Actor | Puede |
|---|---|
| Estudiante | Ver el cuestionario, intentarlo según las reglas, navegar, marcar preguntas, enviar, revisar según lo configurado |
| Docente | Todo lo anterior en vista previa, más configurar, añadir y ordenar preguntas, fijar notas, ver y borrar intentos, calificar manualmente, recalificar, ver informes |
| Docente sin edición | Ver intentos, calificar manualmente, ver informes |

## 3. Casos de uso

![U-04 — Casos de uso de Cuestionario y banco de preguntas.](../../assets/diagramas/u-04-casos-de-uso-cuestionario.png)

| ID | Caso de uso | Actor | REQ |
|---|---|---|---|
| CU-01 | Crear un cuestionario con sus fechas y reglas | Docente | REQ-270 |
| CU-02 | Añadir preguntas del banco, paginar y ordenar | Docente | REQ-271 |
| CU-03 | Fijar la nota máxima de cada pregunta y del conjunto | Docente | REQ-272 |
| CU-04 | Configurar qué se revisa y cuándo | Docente | REQ-273 |
| CU-05 | Empezar un intento | Estudiante | REQ-274 |
| CU-06 | Navegar entre páginas y marcar preguntas | Estudiante | REQ-275 |
| CU-07 | Enviar el intento y ver el resultado | Estudiante | REQ-276 |
| CU-08 | Que el intento se cierre solo al agotarse el tiempo | Sistema | REQ-277 |
| CU-09 | Revisar un intento pasado | Estudiante | REQ-273 |
| CU-10 | Calificar manualmente las preguntas de ensayo | Docente | REQ-278 |
| CU-11 | Ver el informe de intentos | Docente | REQ-279 |
| CU-12 | Recalificar tras corregir una pregunta | Docente | REQ-257 |

## 4. Entidades y campos

![F-03 — Estados de un intento de cuestionario.](../../assets/diagramas/f-03-estados-de-intento.png)

### `mod_quiz_instance`

| Campo | Tipo | Notas |
|---|---|---|
| `id`, `course_id`, `name`, `intro` | | Comunes |
| `open_at` / `close_at` | timestamptz | Ventana de disponibilidad |
| `time_limit` | interval | Duración de cada intento |
| `overdue_handling` | enum | `autosubmit`, `graceperiod`, `autoabandon` |
| `grace_period` | interval | Solo con `graceperiod` |
| `preferred_behaviour` | enum | Comportamiento de las preguntas |
| `max_attempts` | int | 0 = sin límite |
| `attempt_on_last` | boolean | Cada intento parte del anterior |
| `grade_method` | enum | `highest`, `average`, `first`, `last` |
| `grade_max` | numeric | Nota del cuestionario en el libro |
| `sum_grades` | numeric | Suma de las notas máximas de sus preguntas; se recalcula |
| `questions_per_page` | int | |
| `nav_method` | enum | `free`, `sequential` |
| `shuffle_answers` | boolean | |
| `decimal_points` / `question_decimal_points` | int | |
| `review_options` | jsonb | Qué se muestra en cada uno de los cuatro momentos |
| `show_user_picture` | enum | |
| `completion_attempts_exhausted` / `completion_min_attempts` | | Reglas de finalización |
| `created_at` / `updated_at` | timestamptz | |

### Estructura

| Entidad | Campos | Notas |
|---|---|---|
| `mod_quiz_section` | `id`, `quiz_id`, `first_slot`, `heading`, `shuffle_questions` | Secciones dentro del cuestionario |
| `mod_quiz_slot` | `id`, `quiz_id`, `slot`, `page`, `display_number`, `require_previous`, `max_mark`, `question_reference_id` | Una posición. **Apunta a una referencia del banco, no a una pregunta**: así funciona el versionado |
| `mod_quiz_feedback` | `id`, `quiz_id`, `feedback_text`, `min_grade`, `max_grade` | Retroalimentación global por franja de nota |

### Intentos

| Entidad | Campos | Notas |
|---|---|---|
| `mod_quiz_attempt` | `id`, `quiz_id`, `user_id`, `attempt_number`, `question_usage_id`, `layout`, `current_page`, `is_preview`, `state`, `started_at`, `finished_at`, `sum_grades`, `graded_notification_sent_at` | `state`: `in_progress`, `overdue`, `finished`, `abandoned` |
| `mod_quiz_grade` | `id`, `quiz_id`, `user_id`, `grade`, `updated_at` | La nota resultante de aplicar `grade_method` a todos los intentos |

> `question_usage_id` es la bisagra con el motor de preguntas: el Cuestionario crea un uso por intento y a partir de ahí el estado de cada pregunta ya no es asunto suyo.

### Campos del original que **no** se replican

| Campo o tabla | Por qué |
|---|---|
| `password`, `subnet`, `browsersecurity`, `delay1`, `delay2`, `attempts` sueltos en la instancia | Las reglas de acceso se modelan como **puntos de extensión** con su configuración en `jsonb`, no como columnas sueltas de la instancia |
| `quiz_overrides` | Anulaciones por grupo o persona → **F2** |
| `quiz_grade_items` y `quiz_slots.quizgradeitemid` | Varios ítems de calificación por cuestionario → **F3** |
| `allowofflineattempts`, `timemodifiedoffline` | App móvil sin conexión; descartado |
| `precreateattempts` | Optimización interna del original |
| `quiz_reports` (tabla) | Los informes se declaran en el manifiesto, no en una tabla |
| `canredoquestions` | Rehacer una pregunta dentro del intento → F2 |
| `review*` como ocho columnas de bits | Se sustituyen por un `jsonb` validado por esquema, legible |

## 5. Ajustes

### De instancia

| Ajuste | Tipo | Por defecto |
|---|---|---|
| Nombre, descripción | texto / HTML | — |
| Abrir / cerrar | fecha | desactivadas |
| Límite de tiempo | intervalo | desactivado |
| Al agotarse el tiempo | enum | `autosubmit` |
| Intentos permitidos | entero | sin límite |
| Método de calificación | enum | `highest` |
| Comportamiento de las preguntas | enum | `deferredfeedback` |
| Cada intento parte del anterior | booleano | falso |
| Preguntas por página | entero | sin límite |
| Método de navegación | enum | `free` |
| Barajar dentro de las preguntas | booleano | verdadero |
| Opciones de revisión (4 momentos × 7 elementos) | matriz | durante: nada; después: todo |
| Decimales en las notas | entero | 2 |
| Reglas de acceso | según regla | desactivadas |
| Retroalimentación global por franjas | lista | vacía |

### Globales

Valores por defecto de todo lo anterior y de las reglas de acceso.

## 6. Capacidades

| Capacidad | Descripción | Roles por defecto |
|---|---|---|
| `mod/quiz:view` | Ver el cuestionario | estudiante, docente |
| `mod/quiz:addinstance` | Añadirlo al curso | docente, gestor |
| `mod/quiz:attempt` | Intentarlo | estudiante |
| `mod/quiz:reviewmyattempts` | Revisar los intentos propios | estudiante |
| `mod/quiz:manage` | Configurarlo y editar sus preguntas | docente |
| `mod/quiz:preview` | Vista previa sin dejar intento real | docente |
| `mod/quiz:grade` | Calificar manualmente | docente, docente sin edición |
| `mod/quiz:regrade` | Recalificar intentos | docente |
| `mod/quiz:viewreports` | Ver informes | docente, docente sin edición |
| `mod/quiz:deleteattempts` | Borrar intentos | docente |
| `mod/quiz:ignoretimelimits` | Intentar sin límite de tiempo | nadie por defecto |
| `mod/quiz:emailnotifysubmission` | Recibir aviso de envío | nadie por defecto |

Las de anulaciones, reapertura de intentos y numeración personalizada llegan con sus oleadas.

## 7. Integración con el núcleo

- [x] **Califica** — un ítem; la nota resulta de aplicar `grade_method` a los intentos terminados
- [x] **Finalización** — aprobar, agotar los intentos, o un mínimo de intentos
- [x] **Eventos** — `mod.quiz.attempt_started`, `attempt_submitted`, `attempt_abandoned`, `attempt_regraded`, `question_manually_graded`
- [x] **Calendario** — eventos por `open_at` y `close_at`
- [x] **Áreas de archivo** — `intro`, `feedback`
- [x] **Búsqueda** — nombre y descripción (F2)
- [x] **Tareas programadas** — cerrar intentos vencidos, avisar de intentos calificados, recalificaciones masivas
- [x] **Datos personales** — intentos, respuestas, notas, marcas

## 8. Puntos de extensión

| Punto | Contrato | En el MVP |
|---|---|---|
| `accessrule` | Puede impedir empezar, decidir cuándo se puede volver a intentar, añadir campos al formulario de inicio y cerrar intentos | ventana de fechas, límite de tiempo, número de intentos, espera entre intentos, contraseña |
| `report` | Un informe sobre los intentos | `overview` |

Las reglas de acceso por dirección de red, ventana segura y navegador bloqueado quedan en F2; la última es poco efectiva y conviene decidir si se quiere.

## 9. Diferencias deliberadas respecto a Moodle

| Diferencia | Motivo |
|---|---|
| Las opciones de revisión pasan de ocho campos de bits a un `jsonb` validado | Las máscaras de bits del original son la fuente habitual de errores de visibilidad; esto es legible y comprobable |
| Las reglas de acceso no tienen columnas en la instancia | Una regla nueva no debería exigir una migración del núcleo del módulo |
| Un solo ítem de calificación por cuestionario en el MVP | Los ítems múltiples son recientes y minoritarios |
| El cierre de intentos vencidos lo hace una tarea en cola, no una comprobación al cargar la página | En el original depende de que alguien entre; aquí es determinista |
| Sin intentos sin conexión | No hay app móvil propia |

## 10. Fuera de alcance en esta oleada

Anulaciones por grupo y persona · varios ítems de calificación · preguntas aleatorias · estadísticas · informes de respuestas y de calificación manual masiva · rehacer preguntas dentro del intento · ventana segura y restricción por red · intentos sin conexión.

---

## Requisitos derivados

## REQ-270 — Crear y configurar un cuestionario
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando crea un cuestionario, entonces se crea la instancia, su ítem de calificación y sus eventos de calendario.
  - [ ] Dada una fecha de cierre anterior a la de apertura, cuando se guarda, entonces se rechaza.
  - [ ] Cambiar las fechas actualiza los eventos de calendario.

## REQ-271 — Armar el cuestionario
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando añade preguntas desde el banco, entonces ocupan posiciones consecutivas y se guarda una referencia, no una copia.
  - [ ] Puede reordenarlas, moverlas de página y repaginar en bloque.
  - [ ] Puede marcar una pregunta como «exige la anterior», y entonces no se muestra hasta responder la previa.
  - [ ] Quitar una pregunta no la borra del banco.
  - [ ] Un cuestionario con intentos empezados no admite cambios de estructura sin avisar de las consecuencias.

## REQ-272 — Notas
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Cada posición tiene su nota máxima; la suma se recalcula al cambiarla.
  - [ ] La nota del cuestionario en el libro se escala desde la suma hasta `grade_max`.
  - [ ] Dada una suma de cero y nota máxima mayor que cero, entonces se avisa de que ningún intento podrá puntuar.

## REQ-273 — Opciones de revisión
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Hay cuatro momentos: durante el intento, justo después, mientras el cuestionario sigue abierto, y una vez cerrado.
  - [ ] Para cada uno se configura qué se muestra: el intento, si acertó, las notas, la retroalimentación específica, la general, la respuesta correcta y la global.
  - [ ] Dado que un elemento no está permitido en ese momento, cuando el estudiante lo pide directamente por la API, entonces recibe 403.
  - [ ] Hay pruebas de tabla que cubren los cuatro momentos por los siete elementos.

## REQ-274 — Empezar un intento
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un estudiante dentro de la ventana y con intentos disponibles, cuando empieza, entonces se crea el intento con su uso de preguntas y su disposición.
  - [ ] Fuera de la ventana, o agotados los intentos, no puede empezar; la comprobación está en el servidor.
  - [ ] Con contraseña configurada, se exige y los fallos se limitan por frecuencia.
  - [ ] Con espera entre intentos, se respeta y se indica cuándo podrá volver.
  - [ ] Con `shuffle_answers`, el orden de las opciones es distinto por intento y queda fijado en el intento.
  - [ ] Un intento de vista previa del docente no cuenta ni aparece en los informes.

## REQ-275 — Durante el intento
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Con navegación libre, el estudiante salta entre páginas; con navegación secuencial, no puede volver atrás.
  - [ ] Cada cambio de página guarda las respuestas de la página que deja.
  - [ ] Puede marcar preguntas para revisarlas, y el panel de navegación lo refleja.
  - [ ] Con límite de tiempo, ve el tiempo restante y este se calcula en el servidor.
  - [ ] Si pierde la conexión y vuelve, recupera su intento en el estado en que estaba.

## REQ-276 — Enviar el intento
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Al enviar, se muestra un resumen de qué quedó sin responder y se pide confirmación.
  - [ ] Confirmado, el intento pasa a `finished`, se califica lo automático y se actualiza la nota del cuestionario según `grade_method`.
  - [ ] La nota se empuja al libro de calificaciones sin pisar una sobrescritura.
  - [ ] Un intento ya terminado no se puede volver a enviar.
  - [ ] Si hay preguntas de ensayo, la nota queda marcada como provisional hasta la corrección manual.

## REQ-277 — Vencimiento
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Con `autosubmit`, agotado el tiempo el intento se envía solo con lo que haya.
  - [ ] Con `graceperiod`, pasa a `overdue` y solo admite el envío durante el periodo de gracia.
  - [ ] Con `autoabandon`, pasa a `abandoned` y no puntúa.
  - [ ] El cierre lo ejecuta una tarea programada, no depende de que nadie abra una página.
  - [ ] Un intento cerrado por vencimiento se distingue en los informes.

## REQ-278 — Calificación manual
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando califica una pregunta de ensayo y escribe un comentario, entonces se añade un paso de calificación y la nota del intento se recalcula.
  - [ ] La nota del cuestionario y la del libro se actualizan en cascada.
  - [ ] El estudiante recibe aviso si está configurado.

## REQ-279 — Informe de intentos
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] El docente ve una fila por intento, con persona, estado, tiempo empleado, nota total y nota por pregunta.
  - [ ] Filtra por estado y por grupo, y pagina.
  - [ ] Puede borrar intentos, con confirmación y registro.
  - [ ] Con 200 estudiantes y 50 preguntas, cumple el presupuesto de REQ-901 sin consultas N+1.
