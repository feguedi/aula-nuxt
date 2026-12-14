# Categorías, cursos y secciones (REQ-020 … 029, REQ-101)

Referencia: `public/course/`, `public/course/format/`, `public/my/`.

## REQ-020 — Categorías
- **Prioridad:** MVP
- Árbol de categorías anidables, con nombre, descripción, identificador corto, orden y visibilidad.
- **Criterios de aceptación:**
  - [ ] Dado un gestor, cuando crea, mueve, reordena u oculta una categoría, entonces el árbol y las rutas de contexto quedan consistentes.
  - [ ] Dada una categoría oculta, cuando la consulta alguien sin la capacidad de ver categorías ocultas, entonces no aparece ni en listados ni en búsqueda.
  - [ ] No se puede borrar una categoría con cursos dentro sin elegir destino para ellos.

## REQ-021 — Curso
- **Prioridad:** MVP
- Nombre completo, nombre corto único, identificador, categoría, resumen, imagen, fechas de inicio y fin, visibilidad, idioma forzado, formato, número de secciones, modo de grupo, finalización.
- **Criterios de aceptación:**
  - [ ] Dado un creador de cursos en una categoría, cuando crea un curso, entonces se crea su contexto y queda matriculado como docente si así está configurado.
  - [ ] El nombre corto es único en todo el sitio y se valida al guardar.
  - [ ] Dado un curso oculto, cuando lo abre un estudiante matriculado, entonces se le deniega el acceso con mensaje claro.

## REQ-022 — Listados de cursos
- **Prioridad:** MVP
- Listado por categoría, búsqueda por texto y “mis cursos”.

## REQ-023 — Borrado y archivado de curso
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado el borrado de un curso, entonces se eliminan sus módulos, matrículas, grupos, calificaciones, archivos y su contexto, en una sola transacción o con compensación registrada.
  - [ ] El borrado exige confirmación explícita y queda registrado con autor y fecha.

## REQ-024 — Ajustes por defecto de curso
- **Prioridad:** MVP
- La administración define los valores por defecto de los ajustes de curso.

## REQ-025 — Formatos de curso
- **Prioridad:** MVP (`topics`, `weeks`) · F2 (`social`, `singleactivity`)
- El formato es un plugin: decide cómo se agrupan y se pintan las secciones.
- **Criterios de aceptación:**
  - [ ] Dado el formato por semanas, cuando se crea el curso con fecha de inicio, entonces cada sección muestra su rango de fechas y la semana en curso queda destacada.
  - [ ] Dado un cambio de formato, cuando se guarda, entonces no se pierde ninguna actividad.
  - [ ] Un formato nuevo se puede añadir sin tocar el núcleo.

## REQ-026 — Secciones
- **Prioridad:** MVP
- Nombre, resumen, visibilidad, orden; sección 0 (general) siempre presente.
- **Criterios de aceptación:**
  - [ ] Dado un docente en modo edición, cuando añade, renombra, reordena, oculta o borra una sección, entonces el cambio persiste y se refleja al recargar.
  - [ ] Dado que se oculta una sección, entonces sus actividades quedan inaccesibles para quien no tenga la capacidad de ver lo oculto.

## REQ-027 — Instancias de actividad en el curso
- **Prioridad:** MVP
- Una instancia enlaza curso + sección + módulo + identificador de la instancia, y guarda lo común: visibilidad, modo oculto (accesible solo por enlace), modo de grupo, agrupamiento, finalización, restricciones, identificador de calificación.
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando añade una actividad, entonces aparece en la sección elegida y en el orden elegido.
  - [ ] Dado que se mueve una actividad entre secciones, entonces el orden de ambas queda consistente.
  - [ ] Dado que se duplica una actividad, entonces se copian sus ajustes y archivos, no sus datos de estudiantes.
  - [ ] Dado que se borra una actividad, entonces se borran su instancia, sus archivos, su ítem de calificación y sus datos de finalización.

## REQ-028 — Modo edición
- **Prioridad:** MVP
- Interruptor que muestra los controles de edición a quien tenga la capacidad.

## REQ-029 — Página del curso
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un estudiante, cuando abre el curso, entonces ve solo las secciones y actividades visibles y permitidas para él, con sus indicadores de finalización.
  - [ ] Dado un curso con 50 actividades y 200 matriculados, cuando se carga la página, entonces cumple el presupuesto de REQ-901.

## REQ-101 — Panel personal
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un usuario con sesión, cuando abre el panel, entonces ve sus cursos, filtrables por estado (en curso, futuros, pasados, destacados) y sus entregas próximas.
