# Módulo: Archivo, Página y URL (`mod-file`, `mod-page`, `mod-url`)

- **Equivalente en Moodle:** `public/mod/resource`, `public/mod/page`, `public/mod/url`
- **Clasificación:** MVP
- **Estado de la ficha:** completa
- **Tarea:** T-080

Se documentan juntos porque comparten casi todo: son **actividades de solo consumo**, sin calificación, sin entrega y sin datos por estudiante. Fijan el patrón más simple de módulo y sirven de referencia para los demás.

## 1. Propósito

Publicar material en el curso. **Archivo** entrega un documento descargable o incrustado; **Página** muestra contenido HTML propio dentro del sitio; **URL** enlaza a un recurso externo. En el original se llaman «recursos» y no «actividades», pero estructuralmente son lo mismo: una instancia enganchada a `course_module`.

## 2. Actores y qué puede hacer cada uno

| Actor | Puede |
|---|---|
| Estudiante | Ver el recurso, descargar el archivo, seguir el enlace |
| Docente | Todo lo anterior, más crear, editar, mover, ocultar y borrar la instancia |
| Docente sin edición | Solo ver |
| Invitado | Ver, si el curso admite invitados |

## 3. Casos de uso

| ID | Caso de uso | Actor | REQ |
|---|---|---|---|
| CU-01 | Publicar un archivo en una sección | Docente | REQ-200 |
| CU-02 | Elegir cómo se muestra (incrustado, nueva ventana, descarga directa) | Docente | REQ-201 |
| CU-03 | Descargar o ver un archivo publicado | Estudiante | REQ-202 |
| CU-04 | Escribir una página de contenido con el editor | Docente | REQ-203 |
| CU-05 | Leer una página | Estudiante | REQ-203 |
| CU-06 | Publicar un enlace externo | Docente | REQ-204 |
| CU-07 | Seguir un enlace externo | Estudiante | REQ-204 |
| CU-08 | Marcar el recurso como completado | Estudiante | REQ-060 |

## 4. Entidades y campos

### `mod_file_instance`

| Campo | Tipo | Nulo | Notas |
|---|---|---|---|
| `id` | bigint | no | |
| `course_id` | bigint | no | |
| `name` | text | no | |
| `intro` | text | sí | Descripción enriquecida, HTML sanitizado |
| `display` | enum | no | `auto`, `embed`, `new_window`, `download`, `open` |
| `show_size` | boolean | no | |
| `show_type` | boolean | no | |
| `show_date` | boolean | no | Fecha de subida o modificación |
| `popup_width` / `popup_height` | int | sí | Solo con `new_window` |
| `revision` | int | no | Se incrementa al reemplazar el archivo; rompe la caché del navegador |
| `created_at` / `updated_at` | timestamptz | no | |

El archivo en sí **no es un campo**: vive en el área de archivo `(contexto del módulo, 'mod_file', 'content', 0)` según [ADR-0009](../../02-architecture/adr/0009-almacenamiento-archivos.md).

### `mod_page_instance`

| Campo | Tipo | Nulo | Notas |
|---|---|---|---|
| `id`, `course_id`, `name`, `intro` | | | Igual que arriba |
| `content` | text | sí | HTML sanitizado |
| `display` | enum | no | `embed`, `open` |
| `show_last_modified` | boolean | no | |
| `revision` | int | no | |
| `created_at` / `updated_at` | timestamptz | no | |

### `mod_url_instance`

| Campo | Tipo | Nulo | Notas |
|---|---|---|---|
| `id`, `course_id`, `name`, `intro` | | | Igual que arriba |
| `external_url` | text | no | Validada: solo `http` y `https` |
| `display` | enum | no | `auto`, `embed`, `open`, `new_window` |
| `parameters` | jsonb | sí | Parámetros a añadir a la URL (por ejemplo el identificador del curso) |
| `popup_width` / `popup_height` | int | sí | |
| `created_at` / `updated_at` | timestamptz | no | |

### Campos del original que **no** se replican

| Campo | Por qué |
|---|---|
| `legacyfiles`, `legacyfileslast` | Migración desde Moodle 1.9; no aplica a un sistema nuevo |
| `tobemigrated`, `migrated`, `resource_old` (tabla entera) | Lo mismo |
| `introformat`, `contentformat` | El contenido se guarda siempre como HTML ya sanitizado; no hay varios formatos |
| `displayoptions` (texto serializado) | Se descompone en columnas con nombre (`show_size`, `show_type`, `popup_width`…): consultable y tipado |
| `filterfiles`, `options` | Ajustes de filtros heredados, sin equivalente |
| `alltext`, `type`, `reference`, `popup` | Restos del recurso unificado antiguo |

## 5. Ajustes

### De instancia

| Ajuste | Aplica a | Tipo | Por defecto |
|---|---|---|---|
| Nombre | los tres | texto | — |
| Descripción | los tres | HTML | vacío |
| Mostrar la descripción en la página del curso | los tres | booleano | falso |
| Archivo | Archivo | archivo | — |
| Contenido | Página | HTML | vacío |
| URL externa | URL | texto | — |
| Modo de visualización | los tres | enum | `auto` |
| Ancho y alto de la ventana emergente | Archivo, URL | entero | 620 × 450 |
| Mostrar tamaño / tipo / fecha | Archivo | booleano | falso |
| Mostrar fecha de última modificación | Página | booleano | falso |
| Parámetros de la URL | URL | lista | vacía |

### Globales

| Ajuste | Por defecto |
|---|---|
| Modos de visualización disponibles | todos |
| Valores por defecto de los anteriores | los de la tabla |

## 6. Capacidades

| Capacidad | Descripción | Roles por defecto |
|---|---|---|
| `mod/file:view` | Ver el archivo | estudiante, docente, invitado |
| `mod/file:addinstance` | Añadir la actividad al curso | docente, gestor |
| `mod/page:view` / `mod/page:addinstance` | Idem para Página | idem |
| `mod/url:view` / `mod/url:addinstance` | Idem para URL | idem |

No se replica `*:portfolioexport`: el portafolio está descartado.

## 7. Integración con el núcleo

- [ ] Califica — **no**
- [x] Aporta condiciones de finalización — solo «ver la actividad»
- [x] Emite eventos — `mod.file.viewed`, `mod.page.viewed`, `mod.url.viewed`, más los de creación y borrado
- [ ] Crea eventos de calendario — no
- [x] Usa áreas de archivo — `content` en Archivo; `content` en Página para las imágenes incrustadas
- [x] Se indexa en búsqueda — nombre, descripción y, en Página, el contenido (F2)
- [ ] Define tareas programadas — no
- [x] Declara datos personales — solo registros de visualización

## 8. Puntos de extensión

Ninguno. Son deliberadamente cerrados.

## 9. Diferencias deliberadas respecto a Moodle

| Diferencia | Motivo |
|---|---|
| Tres módulos separados, sin tabla `resource_old` ni rastro de migración | Se parte de cero |
| `displayoptions` descompuesto en columnas | Tipado y consultable, en vez de una cadena serializada |
| La URL externa se valida contra una lista blanca de esquemas y se bloquean direcciones de red privada | Previene SSRF (A-15 del [modelo de amenazas](../../07-management/seguridad-modelo-amenazas.md)) |
| El archivo se sirve siempre por la ruta que comprueba permisos, con `Content-Disposition: attachment` salvo tipos seguros | A-06 y A-12 del modelo de amenazas |
| Sin `introformat`: todo es HTML sanitizado | [ADR-0012](../../02-architecture/adr/0012-internacionalizacion.md) y REQ-104 |

## 10. Fuera de alcance en esta oleada

Carpeta (`mod-folder`), Etiqueta (`mod-text`), Libro (`mod-book`) e IMSCP: ver el [inventario](../inventario-moodle.md).

---

## Requisitos derivados

## REQ-200 — Publicar un archivo
- **Tipo:** funcional · **Prioridad:** MVP · **Origen:** `mod/resource`
- **Criterios de aceptación:**
  - [ ] Dado un docente en modo edición, cuando añade un Archivo, elige un fichero y guarda, entonces aparece en la sección elegida.
  - [ ] Dado un fichero que supera el tamaño máximo del curso, cuando se intenta subir, entonces se rechaza con un mensaje que indica el límite.
  - [ ] Dado un fichero que el antivirus marca como infectado, cuando termina el análisis, entonces no queda disponible y se notifica a quien lo subió.
  - [ ] Dado que se reemplaza el fichero, entonces `revision` se incrementa y el navegador sirve la versión nueva.
- **Trazabilidad:** ADR-0009 · T-080

## REQ-201 — Modo de visualización
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado el modo `embed` y un tipo incrustable (imagen, PDF, audio, vídeo), cuando el estudiante abre el recurso, entonces se muestra dentro de la página.
  - [ ] Dado un tipo no incrustable con modo `auto`, entonces se ofrece la descarga.
  - [ ] Dado el modo `download`, entonces la descarga empieza sin página intermedia.

## REQ-202 — Acceso al archivo
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un estudiante sin matrícula en el curso, cuando pide el archivo por su URL directa, entonces recibe 403.
  - [ ] Dada una actividad oculta, cuando la pide un estudiante matriculado, entonces recibe 403.
  - [ ] Dado un archivo de tipo no seguro, cuando se sirve, entonces lleva `Content-Disposition: attachment`.
  - [ ] Dado un vídeo, cuando el reproductor pide un rango, entonces el servidor responde con contenido parcial.

## REQ-203 — Página de contenido
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando escribe contenido con el editor y guarda, entonces se muestra tal cual al estudiante.
  - [ ] Dado contenido con HTML peligroso (script, manejadores de eventos, `iframe` no permitido), cuando se guarda, entonces se elimina en el servidor antes de persistirse.
  - [ ] Dada una imagen incrustada en el contenido, entonces se guarda en el área de archivo de la actividad y se sirve con comprobación de permisos.

## REQ-204 — Enlace externo
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando guarda una URL `http` o `https` válida, entonces se publica.
  - [ ] Dada una URL con otro esquema (`file`, `javascript`, `data`), cuando se intenta guardar, entonces se rechaza.
  - [ ] Dada una URL que apunta a una dirección de red privada, cuando se intenta guardar, entonces se rechaza.
  - [ ] Dados parámetros configurados, cuando el estudiante sigue el enlace, entonces se añaden a la URL final.
