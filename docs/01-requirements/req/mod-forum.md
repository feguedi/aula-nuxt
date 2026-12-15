# Módulo: Foro (`mod-forum`)

- **Equivalente en Moodle:** `public/mod/forum` (10 tablas, 36 capacidades, 1 tipo de subplugin)
- **Clasificación:** MVP
- **Estado de la ficha:** completa
- **Tarea:** T-085

Fija el patrón de **contenido generado por el alumnado**: publicación, moderación, suscripción, notificación y valoración. Es la actividad con más capacidades del original, y la mayoría existen para controlar quién puede moderar qué.

## 1. Propósito

Discusión asíncrona dentro del curso. El docente abre un foro de un tipo determinado; las personas inician discusiones y responden; quien está suscrito recibe aviso. Las aportaciones pueden valorarse y esa valoración puede convertirse en calificación.

## 2. Actores y qué puede hacer cada uno

| Actor | Puede |
|---|---|
| Estudiante | Leer discusiones de sus grupos, iniciar discusión, responder, editar y borrar lo suyo dentro del plazo de gracia, suscribirse |
| Docente | Todo lo anterior, más configurar el foro, editar y borrar cualquier mensaje, fijar, mover y bloquear discusiones, gestionar suscripciones, valorar y calificar |
| Docente sin edición | Moderar y valorar; no configura el foro |
| Invitado | Leer, si el curso lo permite; nunca publicar |

## 3. Casos de uso

![U-03 — Casos de uso de Foro.](../../assets/diagramas/u-03-casos-de-uso-foro.png)

| ID | Caso de uso | Actor | REQ |
|---|---|---|---|
| CU-01 | Crear un foro eligiendo su tipo | Docente | REQ-230 |
| CU-02 | Iniciar una discusión | Estudiante | REQ-231 |
| CU-03 | Responder a un mensaje | Estudiante | REQ-232 |
| CU-04 | Editar o borrar el mensaje propio dentro del plazo de gracia | Estudiante | REQ-233 |
| CU-05 | Adjuntar archivos a un mensaje | Estudiante | REQ-234 |
| CU-06 | Suscribirse o darse de baja del foro o de una discusión | Estudiante | REQ-235 |
| CU-07 | Recibir aviso inmediato o resumen diario | Estudiante | REQ-236 |
| CU-08 | Marcar mensajes como leídos y ver los no leídos | Estudiante | REQ-237 |
| CU-09 | Valorar aportaciones | Docente | REQ-238 |
| CU-10 | Fijar, bloquear o mover una discusión | Docente | REQ-239 |
| CU-11 | Leer solo las discusiones del propio grupo | Estudiante | REQ-037 |

## 4. Entidades y campos

### `mod_forum_instance`

| Campo | Tipo | Notas |
|---|---|---|
| `id`, `course_id`, `name`, `intro` | | Comunes |
| `type` | enum | `general`, `single`, `each_user`, `qanda`, `news` |
| `force_subscribe` | enum | `optional`, `forced`, `auto`, `disallowed` |
| `tracking_type` | enum | `off`, `optional`, `forced` |
| `max_bytes` | int | Tamaño máximo de adjunto |
| `max_attachments` | int | |
| `due_date` | timestamptz | Fecha de entrega, para el calendario y la finalización |
| `cutoff_date` | timestamptz | Después no se admiten mensajes |
| `lock_discussions_after` | interval | Bloqueo automático por inactividad |
| `is_assessed` | boolean | Si las aportaciones se valoran |
| `scale_id` / `rating_aggregate` | | Escala y agregación de la valoración |
| `assess_from` / `assess_until` | timestamptz | Ventana de valoración |
| `grade_forum` | numeric | Calificación directa del foro, distinta de la valoración (F2) |
| `display_word_count` | boolean | |
| `warn_after` / `block_after` / `block_period` | int / interval | Límite de publicaciones por periodo |
| `completion_discussions` / `completion_replies` / `completion_posts` | int | Umbrales de finalización |
| `created_at` / `updated_at` | timestamptz | |

### `mod_forum_discussion`

| Campo | Tipo | Notas |
|---|---|---|
| `id`, `forum_id`, `course_id` | | |
| `name` | text | |
| `first_post_id` | bigint | Mensaje raíz |
| `user_id`, `modified_by_id` | bigint | |
| `group_id` | bigint | Nulo = todos los grupos |
| `is_pinned` | boolean | |
| `locked_at` | timestamptz | Nulo = abierta |
| `visible_from` / `visible_until` | timestamptz | Discusión temporizada |
| `created_at` / `updated_at` | timestamptz | |

### `mod_forum_post`

| Campo | Tipo | Notas |
|---|---|---|
| `id`, `discussion_id`, `parent_id`, `user_id` | | `parent_id` nulo en el mensaje raíz |
| `subject`, `message` | text | HTML sanitizado |
| `is_mailed` | boolean | Ya se envió el aviso |
| `mail_now` | boolean | Salta el plazo de gracia |
| `deleted_at` | timestamptz | Borrado lógico: se conserva el hilo |
| `attachment_count`, `word_count` | int | |
| `private_reply_to_id` | bigint | Respuesta privada (F2) |
| `created_at` / `updated_at` | timestamptz | |

### Suscripción y seguimiento

| Entidad | Campos |
|---|---|
| `mod_forum_subscription` | (`forum_id`, `user_id`) |
| `mod_forum_discussion_subscription` | (`discussion_id`, `user_id`, `preference`): permite suscribirse a una discusión y no al foro, o al revés |
| `mod_forum_digest` | (`forum_id`, `user_id`, `mode`): `default`, `none`, `complete`, `subjects` |
| `mod_forum_read` | (`user_id`, `post_id`, `first_read_at`, `last_read_at`) |
| `mod_forum_track_pref` | (`user_id`, `forum_id`): foros cuyo seguimiento se ha desactivado |

### Campos del original que **no** se replican

| Campo o tabla | Por qué |
|---|---|
| `rsstype`, `rssarticles` | RSS descartado |
| `messagetrust`, `messageformat` | Todo es HTML sanitizado; no hay contenido «de confianza» sin sanitizar |
| `totalscore` | Resto del sistema de valoración antiguo; lo cubre el subsistema de valoraciones |
| `forum_queue` | Cola de envío propia del módulo; aquí la cola es del núcleo ([ADR-0011](../../02-architecture/adr/0011-sesiones-cache-colas.md)) |
| `forum_grades` | La calificación directa del foro llega en F2; en el MVP la calificación viene de la valoración |
| `showimmediately` | Ajuste muy específico del original |

## 5. Ajustes

### De instancia

| Ajuste | Tipo | Por defecto |
|---|---|---|
| Nombre, descripción | texto / HTML | — |
| Tipo de foro | enum | `general` |
| Modo de suscripción | enum | `optional` |
| Seguimiento de leídos | enum | `optional` |
| Fecha de entrega / fecha límite | fecha | desactivadas |
| Bloquear discusiones tras inactividad | intervalo | desactivado |
| Tamaño y número máximo de adjuntos | entero | límite del curso / 9 |
| Mostrar número de palabras | booleano | falso |
| Umbral de aviso y de bloqueo por periodo | entero | desactivado |
| Valoraciones: activas, escala, agregación, ventana | varios | desactivadas |
| Finalización: discusiones, respuestas, mensajes | entero | desactivado |

### Globales

Plazo de gracia para editar (30 minutos por defecto), tamaño máximo de adjunto, modo de suscripción y seguimiento por defecto, tipo de foro por defecto.

## 6. Capacidades

| Capacidad | Descripción | Roles por defecto |
|---|---|---|
| `mod/forum:viewdiscussion` | Ver discusiones | estudiante, docente, invitado |
| `mod/forum:addinstance` | Añadir el foro | docente, gestor |
| `mod/forum:startdiscussion` | Iniciar discusión | estudiante, docente |
| `mod/forum:replypost` | Responder | estudiante, docente |
| `mod/forum:createattachment` | Adjuntar archivos | estudiante, docente |
| `mod/forum:deleteownpost` | Borrar el mensaje propio | estudiante, docente |
| `mod/forum:editanypost` | Editar cualquier mensaje | docente |
| `mod/forum:deleteanypost` | Borrar cualquier mensaje | docente |
| `mod/forum:pindiscussions` | Fijar discusiones | docente |
| `mod/forum:movediscussions` | Mover discusiones | docente |
| `mod/forum:splitdiscussions` | Dividir discusiones | docente |
| `mod/forum:managesubscriptions` | Gestionar suscripciones ajenas | docente |
| `mod/forum:viewsubscribers` | Ver la lista de suscritos | docente |
| `mod/forum:rate` | Valorar aportaciones | docente, docente sin edición |
| `mod/forum:viewanyrating` | Ver todas las valoraciones | docente |
| `mod/forum:postwithoutthrottling` | Publicar sin límite por periodo | docente |
| `mod/forum:canoverridediscussionlock` | Publicar en discusión bloqueada | docente |
| `mod/forum:addnews` / `mod/forum:replynews` | Publicar y responder en foro de novedades | docente / nadie |

Las de exportación (portafolio), respuesta privada y favoritos llegan con sus oleadas.

## 7. Integración con el núcleo

- [x] **Califica** — a través del subsistema de valoraciones (REQ-096); la calificación directa del foro es F2
- [x] **Finalización** — número mínimo de discusiones, de respuestas o de mensajes
- [x] **Eventos** — `mod.forum.discussion_created`, `mod.forum.post_created`, `post_updated`, `post_deleted`, `subscription_created`, `discussion_locked`
- [x] **Calendario** — evento por `due_date`
- [x] **Áreas de archivo** — `intro`, `post` (adjuntos), `attachment`
- [x] **Búsqueda** — asunto y cuerpo de los mensajes, respetando permisos y grupos (F2)
- [x] **Tareas programadas** — envío de avisos pendientes, resumen diario, bloqueo automático de discusiones, limpieza de leídos antiguos
- [x] **Datos personales** — mensajes, suscripciones, leídos, valoraciones, preferencias de resumen

## 8. Puntos de extensión

| Punto | Contrato | En el MVP |
|---|---|---|
| `report` | Un informe del foro | ninguno; el de resumen llega en F2 |

## 9. Diferencias deliberadas respecto a Moodle

| Diferencia | Motivo |
|---|---|
| Sin cola de correo propia: se usa la del núcleo | Una sola cola que vigilar ([ADR-0011](../../02-architecture/adr/0011-sesiones-cache-colas.md)) |
| Borrado lógico de mensajes (`deleted_at`) | En el original un mensaje borrado con respuestas deja un hueco confuso; aquí el hilo se conserva legible |
| Sin RSS | Descartado en el inventario |
| La valoración es del núcleo, no del módulo | La comparten Foro y, más adelante, Glosario y Base de datos |
| `mailed` y el plazo de gracia se resuelven con una tarea en cola, no con un cron que recorre toda la tabla | Escala con el volumen |

## 10. Fuera de alcance en esta oleada

Calificación directa del foro · respuestas privadas · discusiones favoritas · exportación · informe de resumen · RSS · foros anidados por usuario más allá del tipo `each_user`.

---

## Requisitos derivados

## REQ-230 — Tipos de foro
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] `general`: cualquiera inicia las discusiones que quiera.
  - [ ] `single`: una sola discusión, creada con el foro; nadie puede iniciar otra.
  - [ ] `each_user`: cada persona puede iniciar exactamente una discusión, y responder en todas.
  - [ ] `qanda`: el estudiante no ve las respuestas de los demás hasta que publica la suya; quien tenga la capacidad correspondiente las ve siempre.
  - [ ] `news`: solo quien tiene `addnews` inicia discusiones; la suscripción es forzada.

## REQ-231 — Iniciar discusión
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un estudiante con la capacidad y dentro del plazo, cuando publica asunto y mensaje, entonces se crea la discusión con su mensaje raíz.
  - [ ] Dado el modo de grupos separados, entonces la discusión queda asociada a su grupo y los demás no la ven.
  - [ ] Pasada la fecha límite, no se puede iniciar discusión, tampoco llamando a la API.
  - [ ] Superado el umbral de publicaciones por periodo, se bloquea y se explica cuándo podrá volver a publicar.

## REQ-232 — Responder
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dada una discusión abierta, cuando el estudiante responde a un mensaje, entonces la respuesta cuelga de él y el hilo se muestra anidado.
  - [ ] Dada una discusión bloqueada, entonces solo responde quien tenga la capacidad de saltarse el bloqueo.
  - [ ] En un foro `qanda`, hasta que el estudiante no publica su respuesta no ve las ajenas.

## REQ-233 — Editar y borrar
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dentro del plazo de gracia, el autor puede editar y borrar su mensaje.
  - [ ] Pasado el plazo, no puede; quien tenga `editanypost` o `deleteanypost`, sí.
  - [ ] Borrar un mensaje con respuestas lo marca como borrado y conserva el hilo; borrar uno sin respuestas lo elimina.
  - [ ] Borrar el mensaje raíz borra la discusión entera, previa confirmación.

## REQ-234 — Adjuntos
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Se respetan el número y el tamaño máximo configurados.
  - [ ] Los adjuntos se sirven por la ruta que comprueba permisos y pasan por el antivirus.

## REQ-235 — Suscripción
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Con modo `optional`, el estudiante se suscribe y se da de baja del foro y de cada discusión por separado.
  - [ ] Con modo `forced`, no puede darse de baja.
  - [ ] Con modo `auto`, está suscrito de inicio y puede darse de baja.
  - [ ] Con modo `disallowed`, no hay suscripción posible.
  - [ ] Al publicar en una discusión, se suscribe a ella salvo que haya indicado lo contrario.

## REQ-236 — Avisos y resúmenes
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Publicado un mensaje y pasado el plazo de gracia, quien esté suscrito recibe aviso según su preferencia.
  - [ ] Con resumen diario, recibe un solo correo con todo lo del día, en el modo elegido (completo o solo asuntos).
  - [ ] Si el mensaje se borra antes de enviarse el aviso, el aviso no sale.
  - [ ] Nadie recibe aviso de un mensaje que no tendría permiso para leer, incluidos los de otros grupos.
  - [ ] Todo el envío ocurre en workers.

## REQ-237 — Seguimiento de leídos
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Con seguimiento activo, el estudiante ve cuántos mensajes no ha leído en cada foro y discusión.
  - [ ] Abrir una discusión marca sus mensajes como leídos.
  - [ ] Puede marcar todo como leído de una vez.
  - [ ] Con seguimiento `off`, no se guarda nada y la interfaz no lo muestra.

## REQ-238 — Valoración de aportaciones
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Con valoraciones activas, quien tenga `rate` puede valorar dentro de la ventana configurada.
  - [ ] La agregación configurada (media, suma, máximo, mínimo, conteo) produce la calificación que llega al libro.
  - [ ] El estudiante ve su propia valoración y no las de los demás, salvo con la capacidad correspondiente.
  - [ ] Nadie puede valorar sus propias aportaciones.

## REQ-239 — Moderación
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] El docente puede fijar una discusión, y las fijadas aparecen primero.
  - [ ] Puede bloquearla, y entonces nadie sin la capacidad correspondiente responde.
  - [ ] Puede moverla a otro foro del mismo curso, conservando mensajes, adjuntos y valoraciones.
  - [ ] Cada acción de moderación emite su evento y queda registrada.
