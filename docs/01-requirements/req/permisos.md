# Contextos, roles y capacidades (REQ-010 … 019)

Referencia: `public/lib/accesslib.php` y los `db/access.php` de cada plugin (764 capacidades en el original). Decisión: [ADR-0008](../../02-architecture/adr/0008-modelo-permisos.md).

## REQ-010 — Jerarquía de contextos

![P-02 — Jerarquía de contextos y herencia hacia abajo.](../../assets/diagramas/p-02-jerarquia-de-contextos.png)

- **Prioridad:** MVP
- Contextos: `system` → `category` (anidable) → `course` → `module`; además `user` y, cuando existan bloques, `block`. Cada contexto conoce su ruta ancestral.
- **Criterios de aceptación:**
  - [ ] Dado un curso dentro de una categoría anidada, cuando se consulta su ruta de contexto, entonces incluye sistema, todas las categorías ancestras y el curso, en orden.
  - [ ] Dado que se mueve un curso de categoría, cuando termina la operación, entonces las rutas de su contexto y las de sus módulos quedan recalculadas.
  - [ ] Dado que se borra un contexto, entonces se borran en cascada sus asignaciones de rol, anulaciones y áreas de archivo.

## REQ-011 — Capacidades
- **Prioridad:** MVP
- Cada capacidad tiene nombre con espacio de nombres (`mod/assign:submit`), nivel de contexto mínimo, un indicador de riesgo y permisos por defecto por arquetipo de rol. Las declara el núcleo o cada módulo.
- **Criterios de aceptación:**
  - [ ] Dado un módulo que se instala, cuando declara capacidades nuevas, entonces quedan registradas y aplicadas a los roles según sus valores por defecto.
  - [ ] Dado un módulo que se desinstala, entonces sus capacidades y las anulaciones asociadas desaparecen.

## REQ-012 — Valores de permiso

![P-03 — Resolución de `can(usuario, capacidad, contexto)`.](../../assets/diagramas/p-03-resolucion-de-permisos.png)

- **Prioridad:** MVP
- Cuatro valores: **no definido**, **permitir**, **impedir**, **prohibir**. Se resuelven recorriendo la jerarquía de contextos de arriba abajo; `prohibir` no se puede revertir en un contexto inferior.
- **Criterios de aceptación:**
  - [ ] Dado `permitir` en el curso e `impedir` en el módulo, cuando se evalúa en el módulo, entonces el resultado es denegar.
  - [ ] Dado `prohibir` en el sistema y `permitir` en el curso, cuando se evalúa en el curso, entonces el resultado es denegar.
  - [ ] Dado ningún valor en toda la ruta, entonces el resultado es denegar.
  - [ ] Existe una batería de pruebas de tabla que cubre las combinaciones de los cuatro valores en tres niveles.

## REQ-013 — Roles y asignaciones
- **Prioridad:** MVP
- Roles definibles por el administrador, con arquetipo de origen. Un rol se asigna a una persona **en un contexto**; la asignación se hereda hacia abajo.
- Arquetipos iniciales: administrador, gestor, creador de cursos, docente, docente sin edición, estudiante, invitado, usuario autenticado.
- **Criterios de aceptación:**
  - [ ] Dada una asignación de docente en un curso, cuando se evalúa una capacidad en una actividad de ese curso, entonces la asignación cuenta.
  - [ ] Dada una asignación de gestor en una categoría, entonces aplica a todos los cursos de esa categoría y sus subcategorías.
  - [ ] Un rol solo se puede asignar en los niveles de contexto que tiene permitidos.

## REQ-014 — Anulaciones por contexto
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente con capacidad para anular permisos, cuando anula una capacidad de los estudiantes en una actividad, entonces solo cambia ahí.
  - [ ] Nadie puede otorgar mediante anulación una capacidad que él mismo no posee (prevención de escalada de privilegios), y existe prueba que lo demuestra.

## REQ-015 — Cambiar de rol / ver como
- **Prioridad:** F2
- Un docente puede ver el curso tal como lo vería un estudiante, sin alterar datos.

## REQ-016 — Auditoría de permisos
- **Prioridad:** F2
- Pantalla que explica, para una persona y un contexto, por qué tiene o no tiene una capacidad.
