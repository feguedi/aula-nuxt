# MVP — primer entregable ejecutable

![R-03 — Qué entra en el MVP y qué espera.](../assets/diagramas/r-03-alcance-por-oleadas.png)

**Definición de éxito:** un docente puede crear un curso, estructurarlo, publicar material, abrir una tarea, un foro y un cuestionario, matricular estudiantes y calificarlos; un estudiante puede entrar con su cuenta institucional, consumir el curso, entregar y ver sus calificaciones; un administrador puede gobernar personas, roles y módulos. Todo con cuenta de Google, sobre PostgreSQL, en un despliegue propio.

## Dentro del MVP

### Plataforma
- Autenticación exclusiva por Google OAuth; sesión en Redis; sin contraseñas en base de datos.
- Alta de usuario con datos tomados de SRH; invitación para cuentas externas.
- Contextos (Sistema → Categoría → Curso → Módulo, más Usuario), roles, capacidades con los cuatro valores de permiso, asignación y anulación por contexto.
- Sistema de módulos: instalar, activar, desactivar, con migración de esquema propia.
- API de eventos, registro de actividad, cron con tareas programadas y ad hoc, caché.
- API de archivos con almacenamiento por hash, archivos borrador, cuotas y análisis antivirus.
- Editor enriquecido con sanitización de HTML.
- Español e inglés.

### Enseñanza
- Árbol de categorías y cursos; ajustes de curso; visibilidad.
- Formatos de curso `topics` y `weeks`; secciones, orden, visibilidad, modo oculto.
- Matriculación manual, por autoinscripción, por cohorte, por metacurso y de invitado.
- Grupos, agrupamientos y modo de grupo.
- Actividades: **Archivo, Página, URL, Tarea, Foro, Cuestionario**.
- Banco de preguntas **versionado** con 7 tipos (opción múltiple, verdadero/falso, respuesta corta, numérica, ensayo, emparejamiento, descripción), 5 comportamientos y importación desde Moodle XML y GIFT.
- Libro de calificaciones: ítems, categorías, agregación, escalas, letras, informe del docente e informe del estudiante.
- Finalización de actividad y restricciones de acceso (fecha, calificación, finalización, grupo, perfil).
- Calendario y notificaciones por aplicación y correo.
- Panel personal con los cursos de la persona.

### Administración
- Árbol de ajustes del sitio con buscador.
- Gestión de personas, roles, cohortes y matrículas.
- Informes de registro y de participación.

## Fuera del MVP (y dónde está documentado)

Todo lo clasificado `F2`, `F3`, `Después` o `Descartado` en el [inventario](inventario-moodle.md). Lo más visible que **no** estará:

copia de seguridad y restauración · búsqueda global · insignias · competencias · banco de contenido · report builder · bloques configurables · filtros de texto · campos personalizados · etiquetas · comentarios · repositorios externos · SCORM · H5P · LTI · exportación y borrado GDPR automatizados · analítica.

## Criterios de salida del MVP

- [ ] Todos los REQ marcados `MVP` cumplidos y con prueba verde en CI.
- [ ] Recorrido e2e completo: alta por Google → curso creado → matrícula → entrega de tarea → calificación → visible en el libro de calificaciones del estudiante.
- [ ] Sin hallazgos críticos ni graves en la revisión de accesibilidad WCAG 2.1 AA de las pantallas del recorrido anterior.
- [ ] Desplegable con `docker compose up` y documentado en [despliegue.md](../05-operations/despliegue.md).
- [ ] Desactivar cualquier módulo de actividad no rompe el sitio (prueba automatizada).
- [ ] Presupuesto de rendimiento cumplido (ver [no-funcionales.md](no-funcionales.md)).
