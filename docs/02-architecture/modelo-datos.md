# Modelo de datos

Fuente de verdad: el esquema de Prisma en `prisma/schema.prisma` (núcleo) y `modules/*/prisma/` (módulos). Este documento explica **por qué** el esquema es como es; el esquema manda sobre el documento.

## Convenciones

| Regla | Valor |
|---|---|
| Nombres de tabla | `snake_case`, singular: `course`, `grade_item` |
| Nombres de modelo Prisma | `PascalCase`: `Course`, `GradeItem` |
| Clave primaria | `id`, `bigint` autoincremental. Identificador público opaco aparte (`uid`, ULID) donde se exponga en URL |
| Tablas de módulo | Prefijadas por el módulo: `mod_assign_submission`, `enrol_self_config` |
| Fechas | `timestamptz`, siempre en UTC. `created_at`, `updated_at` |
| Borrado | Lógico (`deleted_at`) donde haya que conservar historia; físico donde no |
| Booleanos | `is_` / `has_`: `is_visible` |
| Ajustes variables | `jsonb` validado por esquema en el código, nunca una tabla de pares clave/valor sin tipo |
| Dinero y notas | `numeric`, nunca `float` |
| Correos | `citext` con índice único |

## Entidades del núcleo

### Identidad y acceso

![D-01 — Identidad y acceso. No existe campo de contraseña en el esquema.](../assets/diagramas/d-01-identidad-y-acceso.png)

| Entidad | Campos clave | Notas |
|---|---|---|
| `user` | `google_sub` único, `email` único, nombre, apellidos, foto, zona horaria, idioma, `is_suspended`, `srh_synced_at` | **Sin campo de contraseña.** Prohibido añadirlo |
| `user_profile_field` / `user_profile_value` | Campos personalizados | F2 |
| `user_preference` | (`user_id`, clave) → valor | |
| `invitation` | `email`, `created_by`, `expires_at`, `status`, `consumed_at`, `consumed_by_user_id` | Externos; se consume una sola vez |
| `session` | En Redis, no en Postgres | [ADR-0011](adr/0011-sesiones-cache-colas.md) |

### Contextos y permisos

![D-02 — Contextos, roles y capacidades.](../assets/diagramas/d-02-contextos-y-permisos.png)

| Entidad | Campos clave | Notas |
|---|---|---|
| `context` | `level`, `instance_id`, `parent_id`, `path`, `depth` | Ruta materializada; índice sobre `path` |
| `capability` | `name` único, `context_level` mínimo, `risk`, `component` | La declaran núcleo y módulos |
| `role` | `shortname` único, `name`, `archetype`, niveles de contexto asignables | |
| `role_capability` | (`role_id`, `capability`) → valor | Valores como **enumeración**: `NOT_SET`, `ALLOW`, `PREVENT`, `PROHIBIT` |
| `role_assignment` | (`user_id`, `role_id`, `context_id`) | Se hereda hacia abajo |
| `role_override` | (`role_id`, `capability`, `context_id`) → valor | Ajuste local |

> **Invariante:** la resolución de `can()` recorre `context.path` de la raíz a la hoja. `prohibir` en cualquier nivel es definitivo.

> **Cambio de T-015 (2026-12-17).** `scheduled_task.classname` pasa a llamarse `name`. `classname` viene de Moodle, donde una tarea **es** una clase de PHP que se carga por su nombre; aquí una tarea es una función registrada en un mapa, así que el campo dice lo que es. Se le añaden `last_duration_ms` y `last_error`, que REQ-082 pide para el visor de administración: saber que algo falló sin saber por qué no sirve de nada.
>
> `event_log` **no tiene ninguna clave ajena**, a propósito: un registro que desaparece cuando se borra el curso del que habla no es un registro. Ver [catalogo-eventos.md](catalogo-eventos.md).

> **Cambio de T-014 (2026-12-17).** Los valores eran números (−1000, −1, 0, 1). Esos números vienen de Moodle, donde se **suman** para resolver empates entre roles. Aquí no se suman —la regla está en [ADR-0008](adr/0008-modelo-permisos.md)— así que un número no significa nada y una enumeración dice lo que es.
>
> `role_assignment.user_id` **todavía no tiene clave ajena**: la tabla de personas llega en T-020. Es un agujero conocido, con fecha de cierre y con criterio anotado en esa tarea.

### Estructura académica

![D-03 — Categorías, cursos, secciones y actividades.](../assets/diagramas/d-03-estructura-academica.png)

| Entidad | Campos clave |
|---|---|
| `course_category` | `name`, `idnumber`, `parent_id`, `path`, `sort_order`, `is_visible` |
| `course` | `fullname`, `shortname` único, `idnumber`, `category_id`, `summary`, `format`, `start_date`, `end_date`, `is_visible`, `group_mode`, `force_group_mode`, `completion_enabled`, `settings jsonb` |
| `course_section` | `course_id`, `section_number`, `name`, `summary`, `is_visible`, `availability jsonb` |
| `course_module` | `course_id`, `section_id`, `module_name`, `instance_id`, `sort_order`, `is_visible`, `is_stealth`, `group_mode`, `grouping_id`, `completion_mode`, `completion_rules jsonb`, `availability jsonb`, `idnumber` |

> `course_module` guarda **lo común a toda actividad**; la tabla del módulo guarda lo suyo. Esa separación es exactamente lo que hace enchufables las actividades: el núcleo puede pintar, mover, ocultar y restringir una actividad sin saber qué es.

### Matriculación y grupos

![D-04 — Matriculación, grupos y cohortes.](../assets/diagramas/d-04-matriculacion-y-grupos.png)

| Entidad | Campos clave |
|---|---|
| `enrol_instance` | `course_id`, `method` (`manual`, `self`, `cohort`, `meta`, `guest`), `is_enabled`, `sort_order`, `config jsonb` |
| `user_enrolment` | `enrol_instance_id`, `user_id`, `status`, `start_date`, `end_date` |
| `group` | `course_id`, `name`, `idnumber`, `picture` |
| `group_member` | (`group_id`, `user_id`) |
| `grouping` / `grouping_group` | Agrupamientos |
| `cohort` | `context_id`, `name`, `idnumber`, `is_visible` |
| `cohort_member` | (`cohort_id`, `user_id`) |

> Matrícula y rol son cosas distintas: la matrícula da acceso al curso, el rol dice qué puede hacer dentro. Mezclarlos es el error clásico.

### Archivos

![D-05 — Archivos direccionados por contenido.](../assets/diagramas/d-05-archivos.png)

| Entidad | Campos clave |
|---|---|
| `file_content` | `sha256` único, `size`, `mime_type`, `av_status`, `created_at` |
| `file_record` | `context_id`, `component`, `area`, `item_id`, `path`, `filename`, `content_sha256`, `author_id`, `license`, `created_at` |
| `file_draft` | Área temporal por usuario, con caducidad |

### Calificaciones

![D-06 — Libro de calificaciones.](../assets/diagramas/d-06-calificaciones.png)

| Entidad | Campos clave |
|---|---|
| `grade_category` | `course_id`, `parent_id`, `name`, `aggregation`, `drop_lowest`, `aggregate_only_graded`, `path` |
| `grade_item` | `course_id`, `category_id`, `item_type`, `module_name`, `instance_id`, `item_number`, `grade_type`, `grade_max`, `grade_min`, `scale_id`, `weight`, `multiplier`, `offset`, `is_hidden`, `is_locked`, `sort_order` |
| `grade_grade` | (`grade_item_id`, `user_id`), `raw_grade`, `final_grade`, `feedback`, `grader_id`, `is_overridden`, `is_hidden`, `is_locked`, `timestamps` |
| `scale` | `context_id`, `name`, `items` |
| `grade_letter` | `context_id`, `low_boundary`, `letter` |
| `grade_history` | Auditoría de cambios (F2) |

### Finalización y disponibilidad

| Entidad | Campos clave |
|---|---|
| `course_module_completion` | (`course_module_id`, `user_id`), `state`, `completed_at`, `is_override` |
| `course_completion` | F2 |

> Las restricciones de acceso **no** tienen tabla propia: viven como árbol `jsonb` en `course_module.availability` y `course_section.availability`, validado por esquema. Es un dato de configuración, no una entidad consultable.

### Plataforma

![D-07 — Tablas de plataforma: módulos, ajustes, eventos, tareas y avisos.](../assets/diagramas/d-07-plataforma.png)

| Entidad | Campos clave |
|---|---|
| `plugin` | `component` único, `type`, `version_installed`, `is_enabled`, `settings jsonb` |
| `config` | `component`, `name`, `value` — ajustes del sitio |
| `event_log` | `event_name`, `actor_id`, `related_user_id`, `context_id`, `course_id`, `object_type`, `object_id`, `payload jsonb`, `ip`, `occurred_at` |
| `scheduled_task` | `component`, `name`, expresión de calendario, `is_enabled`, `last_run_at`, `last_duration_ms`, `last_result`, `last_error`, `next_run_at` |
| `adhoc_task` | `queue`, `payload jsonb`, `attempts`, `run_after`, `status` — refleja en Postgres lo que vive en Redis, para no perder trabajo crítico |
| `notification` | `user_id`, `type`, `subject`, `body`, `read_at`, `context_id` |
| `calendar_event` | `scope` (usuario/grupo/curso/categoría/sitio), `instance_id`, `component`, `name`, `start_at`, `duration`, `module_name`, `event_type` |

## Diagrama de relaciones del núcleo

```
 context ──┬── role_assignment ── user
           ├── role_override ── role ── role_capability ── capability
           └── file_record ── file_content

 course_category ──< course ──< course_section ──< course_module ──> (tabla del módulo)
                        │                                │
                        ├──< enrol_instance ──< user_enrolment ──> user
                        ├──< group ──< group_member ──> user
                        └──< grade_category ──< grade_item ──< grade_grade ──> user
```

## Decisiones de modelado que conviene no repensar a medias

1. **Ruta materializada en contextos y categorías.** Hace que resolver permisos y listar árboles sea una consulta, no un recorrido. El precio es recalcular rutas al mover, que ocurre poco.
2. **Separar contenido de registro en archivos.** Da deduplicación y copia barata de curso.
3. **`course_module` separado de la tabla del módulo.** Es el pilar de la extensibilidad.
4. **La calificación del módulo no es la del libro.** El módulo guarda la suya y la empuja; el libro puede tener una sobrescritura que no se debe pisar.
5. **`jsonb` para configuración, tablas para datos consultables.** Si hace falta filtrar o agregar por un campo, no va en `jsonb`.

## Lo que se hace distinto a Moodle, y por qué

| Moodle | aula-nuxt | Motivo |
|---|---|---|
| Sin claves foráneas reales en buena parte del esquema | Claves foráneas y restricciones en todas partes | Integridad en la base de datos, no solo en el código |
| Fechas como enteros Unix | `timestamptz` | Zonas horarias correctas y consultas por fecha legibles |
| Tablas de configuración de pares clave/valor sin tipo | `jsonb` validado por esquema | Tipado real y validación |
| Nueve métodos de autenticación | Uno | [ADR-0005](adr/0005-autenticacion-google-oauth.md) |
| Rutas de archivo dispersas por módulo | API de archivos única por contexto | [ADR-0009](adr/0009-almacenamiento-archivos.md) |
