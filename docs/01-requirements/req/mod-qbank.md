# Banco de preguntas y motor de preguntas (`core-question`)

- **Equivalente en Moodle:** `public/question/` y las tablas `question*` de `lib/db/install.xml` (15 tablas, 15 capacidades, 4 tipos de plugin)
- **Clasificación:** MVP
- **Estado de la ficha:** completa
- **Tarea:** T-086

**No es una actividad: es un subsistema del núcleo.** Vive en `core/question`, no en `modules/`, porque lo usan varias actividades (Cuestionario ahora, Lección y Taller más adelante). Se documenta aparte del Cuestionario porque mezclarlos es el error clásico: el banco guarda *preguntas*, el motor guarda *intentos*, y el Cuestionario solo orquesta ambos.

## 1. Propósito

Tres cosas distintas bajo un mismo techo:

1. **Banco de preguntas**: almacenar preguntas reutilizables, organizadas en categorías y **versionadas**, de forma que editar una pregunta ya usada no altere los intentos ya realizados.
2. **Motor de preguntas**: llevar el estado de cada pregunta dentro de un intento, paso a paso, para poder reconstruir y volver a calificar.
3. **Tipos y comportamientos**: qué clase de pregunta es, y cómo responde el sistema durante el intento.

## 2. Actores

| Actor | Puede |
|---|---|
| Docente | Crear, editar, versionar, mover, borrar, previsualizar e importar preguntas de sus categorías |
| Docente sin edición | Previsualizar y usar preguntas |
| Estudiante | Responder preguntas dentro de una actividad; nunca entra al banco |
| Gestor | Gestionar categorías y preguntas de su ámbito |

## 3. Casos de uso

| ID | Caso de uso | Actor | REQ |
|---|---|---|---|
| CU-01 | Crear una categoría de preguntas en un contexto | Docente | REQ-250 |
| CU-02 | Crear una pregunta de un tipo dado | Docente | REQ-251 |
| CU-03 | Editar una pregunta ya usada y generar una versión nueva | Docente | REQ-252 |
| CU-04 | Previsualizar una pregunta con un comportamiento concreto | Docente | REQ-253 |
| CU-05 | Mover preguntas entre categorías | Docente | REQ-254 |
| CU-06 | Importar preguntas desde Moodle XML o GIFT | Docente | REQ-255 |
| CU-07 | Responder una pregunta y recibir su valoración | Estudiante | REQ-256 |
| CU-08 | Reconstruir el estado de un intento pasado | Sistema | REQ-257 |

## 4. Entidades y campos

![D-08 — Banco de preguntas y motor de intentos con pasos inmutables.](../../assets/diagramas/d-08-banco-y-motor-de-preguntas.png)

### Banco

| Entidad | Campos | Notas |
|---|---|---|
| `question_category` | `id`, `context_id`, `parent_id`, `name`, `description`, `idnumber`, `sort_order` | Árbol por contexto: el curso tiene las suyas, el sitio las suyas |
| `question_bank_entry` | `id`, `category_id`, `idnumber`, `owner_id` | **La identidad estable de una pregunta.** Lo que se referencia desde fuera |
| `question_version` | `id`, `bank_entry_id`, `version`, `question_id`, `status` (`ready`, `draft`, `hidden`) | Una entrada tiene N versiones; solo una es la vigente |
| `question` | `id`, `parent_id`, `name`, `question_text`, `general_feedback`, `default_mark`, `penalty`, `qtype`, `length`, `created_by_id`, `modified_by_id`, `created_at`, `updated_at` | El contenido de **una versión** concreta. Inmutable una vez usada |
| `question_answer` | `id`, `question_id`, `answer`, `fraction`, `feedback` | Respuestas y su fracción de acierto (1 = correcta, 0 = incorrecta, intermedias para parciales) |
| `question_hint` | `id`, `question_id`, `hint`, `show_num_correct`, `clear_wrong` | Pistas del comportamiento `interactive` |
| `question_reference` | `id`, `using_context_id`, `component`, `area`, `item_id`, `bank_entry_id`, `version` | Quién usa qué pregunta. `version` nulo = «siempre la última» |

Cada tipo de pregunta añade su propia tabla de opciones (`qtype_multichoice_options`, `qtype_numerical_units`, …), declarada por su plugin.

### Motor de intentos

| Entidad | Campos | Notas |
|---|---|---|
| `question_usage` | `id`, `context_id`, `component`, `preferred_behaviour` | Un «uso» agrupa las preguntas de un intento. El Cuestionario crea uno por intento |
| `question_attempt` | `id`, `usage_id`, `slot`, `behaviour`, `question_id`, `variant`, `max_mark`, `min_fraction`, `max_fraction`, `is_flagged`, `question_summary`, `right_answer`, `response_summary` | Una pregunta dentro de un uso |
| `question_attempt_step` | `id`, `attempt_id`, `sequence_number`, `state`, `fraction`, `user_id`, `created_at` | **Cada interacción es un paso**: empezar, guardar, enviar, calificar, comentar |
| `question_attempt_step_data` | `id`, `step_id`, `name`, `value` | Los datos de ese paso (la respuesta dada), como pares nombre/valor |

> El modelo de pasos es deliberadamente un registro de hechos, no un estado mutable. Se adopta tal cual porque resuelve de raíz la recalificación, la auditoría y la reconstrucción exacta de lo que vio el estudiante. Se razona en [ADR-0013](../../02-architecture/adr/0013-motor-de-preguntas.md).

### Campos del original que **no** se replican

| Campo o tabla | Por qué |
|---|---|
| `stamp` | Identificador para deduplicar en importaciones entre sitios; se sustituye por `idnumber` y por el identificador público opaco |
| `*format` (en texto, retroalimentación, pistas, descripción) | Todo es HTML sanitizado |
| `question_set_references` | Preguntas aleatorias por filtro → **F2**, con las preguntas aleatorias |
| `question_statistics`, `question_response_analysis`, `question_response_count` | Estadísticas de pregunta → **F3** |

## 5. Ajustes

### Globales

| Ajuste | Por defecto |
|---|---|
| Comportamiento por defecto | `deferredfeedback` |
| Penalización por defecto | 0,3333 |
| Categoría por defecto al crear un curso | «Por defecto en <curso>» |
| Tamaño máximo de archivo en preguntas | límite del sitio |

Las preguntas no tienen ajustes de instancia: no son actividades.

## 6. Capacidades

| Capacidad | Descripción | Roles por defecto |
|---|---|---|
| `question:add` | Crear preguntas | docente, gestor |
| `question:editmine` / `question:editall` | Editar las propias / todas | docente / gestor |
| `question:viewmine` / `question:viewall` | Ver las propias / todas | docente / docente |
| `question:usemine` / `question:useall` | Usarlas en una actividad | docente / docente |
| `question:movemine` / `question:moveall` | Moverlas de categoría | docente / gestor |
| `question:managecategory` | Gestionar categorías | docente |
| `question:flag` | Marcar preguntas durante un intento | estudiante |
| `question:config` | Ajustes globales del subsistema | administrador |

Las de etiquetado llegan con las etiquetas (F2).

## 7. Integración con el núcleo

- [ ] Califica directamente — **no**; entrega fracciones a quien lo use
- [ ] Finalización — no
- [x] **Eventos** — `question.created`, `question.updated`, `question.version_created`, `question.moved`, `question.deleted`
- [ ] Calendario — no
- [x] **Áreas de archivo** — `questiontext`, `generalfeedback`, `answerfeedback`, `hint`, más las de cada tipo
- [x] **Búsqueda** — texto de la pregunta, para el docente (F2)
- [ ] Tareas programadas — no en el MVP
- [x] **Datos personales** — autoría de preguntas, intentos, respuestas, marcas

## 8. Puntos de extensión

| Punto | Contrato | En el MVP |
|---|---|---|
| `qtype` | Definición, formulario de edición, renderizado, calificación de la respuesta | `multichoice`, `truefalse`, `shortanswer`, `numerical`, `essay`, `match`, `description` |
| `qbehaviour` | Qué ocurre al guardar, enviar y terminar; qué se le muestra al estudiante y cuándo | `deferredfeedback`, `immediatefeedback`, `interactive`, `manualgraded`, `informationitem` |
| `qformat` | Importación y exportación | `moodlexml` y `gift` a la importación; exportación en F2 |

Estos tres **sí** son tipos de plugin de primer nivel: un tipo de pregunta nuevo no pertenece al Cuestionario, pertenece al banco.

## 9. Diferencias deliberadas respecto a Moodle

| Diferencia | Motivo |
|---|---|
| Se adopta el versionado de preguntas desde el día uno | En el original llegó en la 4.0 y arrastró una migración dolorosa; empezar sin él sería repetir el error |
| `question_attempt_step_data` se mantiene como pares nombre/valor, pero validados por esquema según el tipo de pregunta | Es el único sitio donde un modelo de pares clave/valor está justificado: la forma de la respuesta la define el tipo de pregunta |
| Sin `stamp` ni formatos de texto múltiples | Simplificación limpia |
| Preguntas aleatorias y estadísticas fuera del MVP | Dependen de tener el motor estable primero |

## 10. Fuera de alcance en esta oleada

Preguntas aleatorias y por filtro · estadísticas y análisis de respuestas · etiquetado · comentarios sobre preguntas · historial de versiones en la interfaz · exportación · los 10 tipos de pregunta de F2 y F3 · los 6 comportamientos restantes.

---

## Requisitos derivados

## REQ-250 — Categorías de preguntas
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Cada curso tiene su categoría por defecto al crearse.
  - [ ] Dado un docente, cuando crea, renombra, mueve o borra una categoría de su curso, entonces el árbol queda consistente.
  - [ ] No se puede borrar una categoría con preguntas sin elegir destino.
  - [ ] Las categorías del contexto del sitio solo las gestiona quien tiene capacidad en ese contexto.

## REQ-251 — Crear una pregunta
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando crea una pregunta de cualquiera de los 7 tipos del MVP, entonces se crean su entrada de banco y su versión 1, en estado `ready`.
  - [ ] El formulario valida lo propio de cada tipo: al menos una respuesta con fracción 1 en opción múltiple, tolerancia numérica válida, pares completos en emparejamiento.
  - [ ] Las imágenes del enunciado se guardan en el área de archivo de la pregunta.

## REQ-252 — Versionado
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dada una pregunta ya usada en un intento, cuando se edita, entonces se crea una versión nueva y la anterior queda intacta.
  - [ ] Dado un intento ya realizado, cuando se consulta después de editar la pregunta, entonces muestra el texto y las respuestas de la versión que se usó.
  - [ ] Una actividad puede fijar una versión concreta o seguir siempre la última.
  - [ ] Una pregunta nunca usada se puede editar sin generar versión.

## REQ-253 — Previsualización
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando previsualiza una pregunta eligiendo comportamiento y nota máxima, entonces puede responderla y ver cómo se califica, sin dejar rastro en ningún intento real.

## REQ-254 — Mover y borrar preguntas
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Mover una pregunta entre categorías conserva sus versiones y sus referencias.
  - [ ] Una pregunta usada en algún intento **no se borra**: se oculta, y deja de ofrecerse al añadir preguntas.
  - [ ] Una pregunta nunca usada se borra de verdad, con confirmación.

## REQ-255 — Importar preguntas
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un archivo Moodle XML válido, cuando se importa a una categoría, entonces se crean las preguntas de los tipos soportados y se informa de las omitidas y por qué.
  - [ ] Dado un archivo GIFT válido, idem.
  - [ ] Dado un archivo con errores de formato, entonces no se importa nada y se indica la línea del problema.
  - [ ] La importación se previsualiza antes de confirmar.
  - [ ] Un archivo grande se procesa en un worker, no en la petición.

## REQ-256 — Responder una pregunta
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dada una pregunta en un intento, cuando el estudiante guarda su respuesta, entonces se registra un paso nuevo sin alterar los anteriores.
  - [ ] Cada tipo de pregunta calcula su fracción de acierto según sus propias reglas, verificadas con pruebas de tabla.
  - [ ] El comportamiento decide qué se muestra y cuándo: nada hasta el final en `deferredfeedback`, inmediato en `immediatefeedback`, con reintentos y pistas en `interactive`.
  - [ ] Una pregunta de tipo Ensayo queda pendiente de calificación manual y no aporta nota automática.

## REQ-257 — Reconstrucción y recalificación
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un intento pasado, cuando se reconstruye desde sus pasos, entonces se obtiene exactamente el estado que vio el estudiante.
  - [ ] Dada una pregunta mal configurada que se corrige, cuando se recalifica el intento, entonces se añaden pasos nuevos y los originales se conservan.
  - [ ] Una recalificación masiva se ejecuta en un worker y deja constancia de qué cambió.
