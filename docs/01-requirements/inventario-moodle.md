# Inventario funcional de Moodle

Barrido de la copia local de **Moodle 6.0dev (build 20261208)** en `C:\Users\efernandez\Dev\moodle`.
Sirve para dos cosas: (a) saber qué tiene que poder hacer aula-nuxt y (b) clasificar cada pieza.

**Clasificación:** `MVP` (primer entregable ejecutable) · `F2` (segunda oleada) · `F3` (tercera oleada) · `Después` (sin fecha) · `Descartado` (no se reimplementa; se justifica).

Cifras de referencia del original: **267 tablas** en el esquema núcleo, **764 capacidades** declaradas, **46 tipos de plugin**, 23 actividades, 13 métodos de matriculación, 9 de autenticación, 17 tipos de pregunta, 11 comportamientos de pregunta, ~40 bloques.

---

## 1. Subsistemas del núcleo

| Área | Qué hace en Moodle | Clasificación | REQ |
|---|---|---|---|
| Contextos | Jerarquía Sistema → Categoría → Curso → Módulo, y Usuario / Bloque. Base de permisos y de archivos | MVP | [REQ-010](req/permisos.md) |
| Roles y capacidades | Roles asignables por contexto; capacidades con 4 valores (no definido / permitir / impedir / prohibir); herencia y superposición | MVP | [REQ-011..014](req/permisos.md) |
| Usuarios y perfiles | Cuenta, perfil, campos de perfil personalizados, preferencias, foto | MVP | [REQ-001..005](req/usuarios-y-acceso.md) |
| Autenticación | 9 plugins (email, manual, LDAP, OAuth2, Shibboleth, LTI, webservice, nologin, none) | **Reducido a Google OAuth** | [REQ-006..009](req/usuarios-y-acceso.md) |
| Categorías y cursos | Árbol de categorías, cursos, visibilidad, ajustes, plantillas | MVP | [REQ-020..024](req/cursos.md) |
| Formatos de curso | `topics`, `weeks`, `social`, `singleactivity` | MVP (`topics`, `weeks`) · F2 (resto) | [REQ-025](req/cursos.md) |
| Secciones y módulos de curso | Secciones, subsecciones, instancias de actividad, orden, visibilidad, stealth | MVP | [REQ-026..028](req/cursos.md) |
| Matriculación | 13 plugins (manual, self, cohort, meta, guest, category, LDAP, database, flatfile, imsenterprise, lti, fee, paypal) | MVP (manual, self, cohort, meta, guest) · F2 (resto) | [REQ-030..034](req/matriculacion.md) |
| Grupos y agrupamientos | Grupos dentro del curso, agrupamientos, modo de grupo (ninguno/separado/visible) | MVP | [REQ-035..037](req/matriculacion.md) |
| Cohortes | Conjuntos de usuarios a nivel sistema/categoría | MVP | [REQ-038](req/matriculacion.md) |
| API de archivos | Áreas de archivo por contexto, archivos borrador, almacenamiento por hash, deduplicación, cuotas | MVP | [REQ-040..044](req/archivos.md) |
| Libro de calificaciones | Ítems, categorías, agregación, escalas, resultados, letras, historial, informes | MVP | [REQ-050..058](req/calificaciones.md) |
| Finalización | Finalización de actividad y de curso, condiciones, informes | MVP (actividad) · F2 (curso) | [REQ-060..062](req/finalizacion.md) |
| Restricción de acceso | 6 condiciones: completion, date, grade, group, grouping, profile; árbol AND/OR/NOT | MVP | [REQ-063..064](req/finalizacion.md) |
| Calendario | Eventos de usuario/grupo/curso/categoría/sitio, vistas, suscripción iCal | MVP | [REQ-070..072](req/calendario-y-mensajes.md) |
| Mensajería y notificaciones | Conversaciones, preferencias por evento y por canal; salidas: email, popup, airnotifier, sms | MVP (popup + email) · F2 (resto) | [REQ-073..076](req/calendario-y-mensajes.md) |
| Eventos (event API) | Evento por cada acción observable; observadores registrados por plugin | MVP | [REQ-080](req/plataforma.md) |
| Registro / log | Almacenes de log, visor, log en vivo | MVP | [REQ-081](req/plataforma.md) |
| Tareas programadas | Cron: tareas programadas + tareas ad hoc con cola y reintentos | MVP | [REQ-082..084](req/plataforma.md) |
| Caché (MUC) | Definiciones de caché, almacenes (file, redis, apcu, session, static) | MVP (redis + memoria) | [REQ-085](req/plataforma.md) |
| Sesiones | Sesión de usuario, expiración, invalidación | MVP | [REQ-007](req/usuarios-y-acceso.md) |
| Sistema de plugins | Tipos de plugin, instalación, actualización de esquema, activar/desactivar | MVP | [REQ-086..089](req/plataforma.md) |
| Administración del sitio | Árbol de ajustes, categorías de ajustes, búsqueda de ajustes, informes | MVP | [REQ-090..092](req/administracion.md) |
| Copia de seguridad / restauración | Backup y restore de curso y actividad, formato `.mbz`, importación entre cursos | F3 | [REQ-093](req/administracion.md) |
| Búsqueda global | Motores: `simpledb`, `solr`; áreas de búsqueda por plugin | F2 (Postgres FTS) · F3 (OpenSearch) | [REQ-094](req/plataforma.md) |
| Etiquetas | Etiquetado de contenido y personas, colecciones | F2 | [REQ-095](req/plataforma.md) |
| Valoraciones (rating) | Valoración de publicaciones; alimenta la calificación | MVP (necesaria para Foro) | [REQ-096](req/plataforma.md) |
| Comentarios | Comentarios genéricos sobre cualquier contexto | F2 | [REQ-097](req/plataforma.md) |
| Campos personalizados | Campos configurables en curso, categoría, usuario, módulo | F2 | [REQ-098](req/plataforma.md) |
| Privacidad / GDPR | Exportación y borrado de datos personales por plugin, políticas, consentimiento | F2 | [REQ-099](req/administracion.md) |
| Webservices | API externa, tokens, protocolos REST/SOAP, app móvil | F3 — se reemplaza por API REST propia + OAuth | [REQ-100](req/plataforma.md) |
| Dashboard (`my`) | Página personal con bloques, vista general de cursos, línea de tiempo | MVP | [REQ-101](req/cursos.md) |
| Bloques | ~40 bloques colocables en regiones de página | F2 (subconjunto) | [REQ-102](req/plataforma.md) |
| Filtros de texto | 13 filtros (nombres de actividad, multilang, mathjax, urltolink, emoticon, media…) | F2 (subconjunto) | [REQ-103](req/plataforma.md) |
| Editor de texto | Editor enriquecido, sanitización de HTML, incrustación de medios | MVP | [REQ-104](req/plataforma.md) |
| Repositorios | 19 repositorios de archivos externos (Drive, OneDrive, Dropbox, URL, local…) | F3 (subconjunto) | [REQ-105](req/archivos.md) |
| Portafolio | Exportación a destinos externos | Descartado (sin demanda identificada) | — |
| Insignias (badges) | Insignias de sitio y de curso, criterios, Open Badges, mochila | F3 | [REQ-106](req/administracion.md) |
| Competencias | Marcos de competencias, planes de aprendizaje, evidencias | F3 | [REQ-107](req/administracion.md) |
| Banco de contenido | Almacén de contenido reutilizable (hoy solo H5P) | F3 | [REQ-108](req/plataforma.md) |
| Report builder | Constructor de informes personalizados con fuentes por plugin | F3 | [REQ-109](req/administracion.md) |
| Analítica / insights | Modelos predictivos, indicadores, objetivos | Después | — |
| Subsistema de IA | Proveedores de IA, acciones, políticas de uso, informe de uso | Después | — |
| Pagos | Pasarelas de pago para matriculación de pago | Descartado (no aplica al caso institucional) | — |
| MNet | Federación entre instalaciones Moodle (obsoleto en el original) | Descartado | — |
| Blogs | Entradas de blog de usuario y asociadas a cursos | Después | — |
| Notas | Notas sobre estudiantes | Después | — |
| Plagio | Interfaz para servicios antiplagio | Después | — |
| Comunicación | Proveedores de sala de chat externa (Matrix, enlace) | Después | — |
| SMS | Pasarelas SMS (AWS, Modica) | Descartado | — |
| Tours de usuario | Recorridos guiados por la interfaz | Después | — |
| MFA | Segundo factor | Descartado — lo aporta Google | — |

## 2. Actividades (`mod/`)

| Actividad | Qué es | Subplugins del original | Clasif. |
|---|---|---|---|
| `resource` (Archivo) | Archivo descargable o incrustado | — | **MVP** → [ficha](req/mod-recursos.md) |
| `page` (Página) | Página HTML dentro del curso | — | **MVP** → [ficha](req/mod-recursos.md) |
| `url` (URL) | Enlace externo | — | **MVP** → [ficha](req/mod-recursos.md) |
| `assign` (Tarea) | Entrega, flujo de calificación, rúbricas, extensiones, entrega en grupo | `assignsubmission` (file, onlinetext, comments), `assignfeedback` (comments, file, editpdf, offline) | **MVP** → [ficha](req/mod-assign.md) |
| `forum` (Foro) | Discusiones, suscripción, resúmenes por correo, valoración, calificación por tipo | `forumreport` (summary) | **MVP** → [ficha](req/mod-forum.md) |
| `quiz` (Cuestionario) | Intentos, comportamientos de pregunta, reglas de acceso, informes | `quiz` (report), `quizaccess` | **MVP** → [ficha](req/mod-quiz.md) |
| `label` → `text`/`media` | Texto suelto en la página del curso | — | F2 |
| `folder` (Carpeta) | Conjunto de archivos | — | F2 |
| `choice` (Consulta) | Pregunta única de opción múltiple | — | F2 |
| `feedback` (Encuesta) | Cuestionario no calificado | — | F2 |
| `glossary` (Glosario) | Entradas, categorías, comentarios, valoración | — | F2 |
| `book` (Libro) | Contenido multi-página con capítulos | `booktool` | F2 |
| `data` (Base de datos) | Registros estructurados definidos por el docente | `datafield`, `datapreset` | F3 |
| `lesson` (Lección) | Contenido ramificado con preguntas | — | F3 |
| `wiki` | Páginas editables en colaboración | — | F3 |
| `workshop` (Taller) | Evaluación entre pares | `workshopform`, `workshopallocation`, `workshopeval` | F3 |
| `subsection` | Agrupador de actividades dentro de una sección | — | F2 |
| `scorm` | Paquetes SCORM 1.2 / 2004 | `scormreport` | Después |
| `h5pactivity` | Contenido H5P calificable | — | Después |
| `imscp` | Paquetes de contenido IMS | — | Descartado (obsoleto) |
| `lti` (Herramienta externa) | Consumidor LTI 1.1 / 1.3 | `ltisource`, `ltiservice` | Después (ver P-05) |
| `bigbluebuttonbn` | Videoconferencia BBB | `bbbext` | Después |
| `qbank` | Contenedor de banco de preguntas compartido | — | F2 · el banco en sí es del núcleo → [ficha](req/mod-qbank.md) |

## 3. Tipos de pregunta (`question/type/`)

| Tipo | Clasif. | | Tipo | Clasif. |
|---|---|---|---|---|
| `multichoice` (Opción múltiple) | MVP | | `calculated` | F3 |
| `truefalse` (Verdadero/falso) | MVP | | `calculatedmulti` | F3 |
| `shortanswer` (Respuesta corta) | MVP | | `calculatedsimple` | F3 |
| `numerical` (Numérica) | MVP | | `ddimageortext` (arrastrar sobre imagen) | F3 |
| `essay` (Ensayo) | MVP | | `ddmarker` (marcadores) | F3 |
| `match` (Emparejamiento) | MVP | | `ddwtos` (arrastrar al texto) | F3 |
| `description` (Descripción) | MVP | | `gapselect` (elegir palabra) | F3 |
| `multianswer` (Cloze) | F2 | | `ordering` | F3 |
| `randomsamatch` | F2 | | `missingtype` (marcador de tipo ausente) | MVP (infraestructura) |

Comportamientos de pregunta a cubrir en MVP: `deferredfeedback`, `immediatefeedback`, `interactive`; el resto en F2.

## 4. Otros tipos de plugin y subplugins

Moodle declara **46 tipos de plugin** (`lib/classes/plugininfo/`). Los grandes están en las secciones anteriores; aquí van los restantes, para que el inventario quede cerrado.

### 4.1 Tipos de plugin del núcleo

| Tipo | Qué es | Plugins en el original | Clasificación en aula-nuxt |
|---|---|---|---|
| `qformat` | Importar y exportar preguntas | `xml`, `gift`, `aiken`, `blackboard_six`, `missingword`, `multianswer`, `xhtml` | **MVP** (importar Moodle XML y GIFT) · F2 (exportar) · Descartado el resto |
| `qbank` | Extensiones del banco de preguntas | 19: `history`, `statistics`, `previewquestion`, `exporttoxml`, `importquestions`, `exportquestions`, `managecategories`, `editquestion`, `deletequestion`, `bulkmove`, `comment`, `customfields`, `tagquestion`, `usage`, `columnsortorder`, `viewcreator`, `viewquestionname`, `viewquestiontext`, `viewquestiontype` | **No se replica como tipo de plugin.** Las funciones imprescindibles (gestionar categorías, editar, borrar, previsualizar, importar) se integran en el núcleo del banco; `history`, `statistics` y `comment` quedan en F3 |
| `qbehaviour` | Cómo se comporta una pregunta durante el intento | 11: `deferredfeedback`, `immediatefeedback`, `interactive`, `manualgraded`, `adaptive`, `adaptivenopenalty`, `interactivecountback`, `deferredcbm`, `immediatecbm`, `informationitem`, `missing` | **MVP:** `deferredfeedback`, `immediatefeedback`, `interactive`, `manualgraded` (lo exige Ensayo) e `informationitem` (lo exige Descripción) · F2: `adaptive`, `adaptivenopenalty`, `interactivecountback` · Descartados: los dos de certeza (`cbm`) |
| `gradingform` | Métodos de calificación avanzada | `rubric`, `guide` | **F2.** Decisión a revisar: las rúbricas se usan mucho en Tarea, pero arrastran su propio editor, su propia interfaz de calificación y su propio modelo de datos. Si el profesorado las considera imprescindibles en el día uno, suben a MVP y la fase 7 crece unas 8 jornadas |
| `editor` | Editor de texto enriquecido | `tiny`, `textarea` | **MVP como funcionalidad** (REQ-104), **no como punto de extensión.** Un solo editor; la extensibilidad, si llega, en F3 |
| `theme` | Tema visual del sitio | `boost` | **Descartado como tipo de plugin.** Su función la cubre el design system en tres capas ([ADR-0002](../02-architecture/adr/0002-estrategia-design-system.md)): el tema es el paquete de tokens, y se cambia reasignando tokens semánticos, no instalando un plugin |
| `gradeexport` | Exportar calificaciones | `txt`, `xls`, `ods`, `xml` | F2 (REQ-058), como función del libro, no como plugin |
| `gradeimport` | Importar calificaciones | `csv`, `direct`, `xml` | F2 (REQ-058) |
| `gradepenalty` | Penalización automática por entrega tardía | `duedate` | **F2.** Es reciente en el original (5.x) y es justo lo que hoy el profesorado resuelve a mano |
| `profilefield` | Campos de perfil personalizados | `checkbox`, `datetime`, `menu`, `social`, `text`, `textarea` | F2 (REQ-098), unificado con `customfield` en un solo mecanismo de campos |
| `antivirus` | Análisis de archivos subidos | `clamav` | **MVP como funcionalidad**, no como punto de extensión ([ADR-0009](../02-architecture/adr/0009-almacenamiento-archivos.md)). ClamAV detrás de una interfaz; otro motor sería sustituir una implementación |
| `fileconverter` | Conversión de documentos | `unoconv`, `googledrive` | **Después.** Solo lo necesita la anotación de PDF (`assignfeedback_editpdf`), que también está en Después |
| `cachelock` | Bloqueo distribuido de caché | `file` | **Descartado.** Lo cubre Redis ([ADR-0011](../02-architecture/adr/0011-sesiones-cache-colas.md)) |
| `mlbackend` | Motores de aprendizaje automático | `php`, `python` | Después, con la analítica |
| `h5plib` | Biblioteca H5P | `v124` | Después, con H5P |
| `aiprovider` / `aiplacement` | Proveedores y puntos de uso de IA | varios | Después |
| `mnetservice` | Servicios de federación MNet | `enrol` | Descartado (obsoleto en el propio Moodle) |
| `webservice` | Protocolos de servicio web | `rest`, `soap` | Descartado como tipo. Se sustituye por la API REST propia (REQ-100) |
| `local` | Extensión libre sin categoría | — | **MVP.** Se mantiene como tipo de módulo ([sistema-de-plugins.md](../02-architecture/sistema-de-plugins.md)) |
| `coursereport` | Informes a nivel de curso | — (vacío en el original) | Descartado |
| `dataformat` | Formatos de descarga tabular | `csv`, `excel`, `html`, `json`, `ods`, `pdf` | F2 (`csv` y `xlsx`) |
| `calendartype` | Calendarios no gregorianos | `gregorian` | Descartado |
| `cachestore` | Almacenes de caché | `file`, `redis`, `apcu`, `session`, `static` | MVP (memoria de proceso y Redis), no como punto de extensión |

### 4.2 Subplugins de las actividades del MVP

| Subplugin | Plugins en el original | Clasificación |
|---|---|---|
| `assignsubmission` | `file`, `onlinetext`, `comments` | **MVP:** `file`, `onlinetext` · F2: `comments` |
| `assignfeedback` | `comments`, `file`, `editpdf`, `offline` | **MVP:** `comments`, `file` · F2: `offline` · Después: `editpdf` (arrastra `fileconverter`) |
| `forumreport` | `summary` | F2 |
| `quiz` (informes) | `overview`, `responses`, `statistics`, `grading` | **MVP:** `overview` · F2: `responses`, `grading` · F3: `statistics` |
| `quizaccess` | reglas de acceso al cuestionario | **MVP:** contraseña, ventana temporal, número de intentos, tiempo entre intentos · F2: restricción por dirección de red, ventana segura |

> Los tipos de subplugin se modelan como **puntos de extensión dentro del módulo**, no como tipos de plugin de primer nivel: un `assignsubmission` solo tiene sentido dentro de Tarea. El manifiesto del módulo los declara.

## 5. Lo que aula-nuxt añade sobre Moodle

| Añadido | Motivo |
|---|---|
| Alta de usuarios desde SRH | Fuente de verdad institucional ([ADR-0010](../02-architecture/adr/0010-integracion-srh.md)) |
| Invitación por correo externo | Requisito del propietario: externos solo con invitación, consumida en el primer acceso |
| API REST propia tipada, con OpenAPI generado | Sustituye el subsistema de webservices del original |
| Tipado estricto extremo a extremo (Prisma → Nitro → Vue) | [ADR-0007](../02-architecture/adr/0007-typescript-estricto.md) |

## 6. Lo que se descarta y por qué

| Descartado | Razón |
|---|---|
| Contraseñas locales y los 9 plugins de autenticación | Google OAuth es el único método ([ADR-0005](../02-architecture/adr/0005-autenticacion-google-oauth.md)) |
| MFA | Lo aporta la cuenta de Google |
| Pagos y matriculación de pago | No aplica al caso institucional |
| MNet | Obsoleto en el propio Moodle |
| SMS | Sin demanda; el canal es correo + notificación en la aplicación |
| Portafolio, IMSCP | Sin demanda identificada |
| Temas como plugin (`theme`) | Su función la cubre el design system en tres capas |
| Protocolos de servicio web (`webservice`) | Se sustituyen por la API REST propia |
| Bloqueo de caché (`cachelock`) | Lo cubre Redis |
| Calendarios no gregorianos (`calendartype`) | Sin demanda |
| Comportamientos de pregunta por certeza (`qbehaviour_*cbm`) | Sin demanda; añaden complejidad al intento |

> Cualquier reclasificación de esta tabla exige actualizar [mvp.md](mvp.md), el [plan por fases](../07-management/plan-por-fases.md) y [TASKS.md](../plan/TASKS.md).
