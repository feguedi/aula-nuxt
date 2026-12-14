# Finalización y restricción de acceso (REQ-060 … 069)

Referencia: `public/completion/`, `public/availability/`.

## REQ-060 — Finalización de actividad
- **Prioridad:** MVP
- Modos: ninguno, marcar manualmente, automático según condiciones (ver la actividad, recibir calificación, aprobar, y las condiciones propias de cada módulo).
- **Criterios de aceptación:**
  - [ ] Dada una actividad con finalización manual, cuando el estudiante la marca, entonces el estado persiste y se muestra.
  - [ ] Dada la condición “recibir calificación”, cuando se califica al estudiante, entonces su estado pasa a completado sin intervención.
  - [ ] Dada la condición “aprobar”, cuando la calificación queda por debajo del aprobado, entonces el estado es “completado con suspenso”, distinguible del aprobado.
  - [ ] Dado un cambio en las condiciones, entonces el estado de todos los matriculados se recalcula en una tarea en segundo plano.

## REQ-061 — Finalización de curso
- **Prioridad:** F2
- Agregación de criterios: actividades, calificación, fecha, finalización de otro curso, marca manual del docente.

## REQ-062 — Informe de finalización
- **Prioridad:** MVP (actividades) · F2 (curso)
- Cuadrícula de personas × actividades con el estado de cada celda.

## REQ-063 — Restricción de acceso
- **Prioridad:** MVP
- Condiciones sobre actividades y secciones, combinables en un árbol con Y / O / NO.
- Condiciones del MVP: fecha, calificación, finalización de otra actividad, pertenencia a grupo, pertenencia a agrupamiento, campo de perfil.
- **Criterios de aceptación:**
  - [ ] Dada una actividad restringida por fecha, cuando aún no llega, entonces el estudiante la ve atenuada con el motivo, o no la ve, según el indicador de “ocultar por completo”.
  - [ ] Dado un árbol de condiciones, cuando se evalúa, entonces respeta la lógica booleana declarada; hay pruebas de tabla que lo cubren.
  - [ ] Las restricciones se aplican **también en la API**, no solo en la interfaz; hay prueba que intenta el acceso directo al endpoint y recibe 403.
  - [ ] Quien tiene la capacidad de ignorar restricciones las ve todas.

## REQ-064 — Condiciones extensibles
- **Prioridad:** MVP
- Una condición nueva se añade como plugin, sin tocar el núcleo.
