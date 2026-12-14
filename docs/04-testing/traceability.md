# Matriz de trazabilidad

`REQ → ADR/diseño → tarea → prueba`. Se actualiza al cerrar cada tarea; una fila sin prueba bloquea el Definition of Done.

| REQ | Diseño / ADR | Tarea | Prueba | Estado |
|---|---|---|---|---|
| REQ-001 Cuenta de usuario | ADR-0005 | T-020 | — | pendiente |
| REQ-006 Acceso con Google | ADR-0005 | T-020 | E-01 | pendiente |
| REQ-007 Sesión | ADR-0011 | T-020 | — | pendiente |
| REQ-008 Invitación de externos | ADR-0005 | T-021 | E-02 | pendiente |
| REQ-009 Alta desde SRH | ADR-0010 | T-022 | E-01 | pendiente |
| REQ-010 Contextos | ADR-0008 | T-013 | — | pendiente |
| REQ-012 Valores de permiso | ADR-0008 | T-014 | tabla de permisos | pendiente |
| REQ-013 Roles y asignaciones | ADR-0008 | T-014 | — | pendiente |
| REQ-020 Categorías | — | T-040 | — | pendiente |
| REQ-021 Curso | — | T-041 | E-03 | pendiente |
| REQ-027 Instancias de actividad | ADR-0006 | T-043 | E-03 | pendiente |
| REQ-030 Matrícula | — | T-050 | E-03 | pendiente |
| REQ-037 Modo de grupo | — | T-052 | E-09 | pendiente |
| REQ-040 Áreas de archivo | ADR-0009 | T-016 | — | pendiente |
| REQ-050 Ítems de calificación | — | T-060 | — | pendiente |
| REQ-052 Agregación | — | T-061 | tabla de agregación | pendiente |
| REQ-063 Restricción de acceso | — | T-070 | E-07 | pendiente |
| REQ-073 Notificaciones | ADR-0011 | T-072 | E-05 | pendiente |
| REQ-088 Activación de módulos | ADR-0006 | T-012 | E-08 | pendiente |
| REQ-900 Accesibilidad | — | T-033 | axe | pendiente |
| REQ-901 Rendimiento | ADR-0003 | T-095 | k6 | pendiente |
| REQ-903 Seguridad | — | T-094 | — | pendiente |
| REQ-906 Regla de capas | ADR-0002 | T-032 | lint | pendiente |

> Las filas de las actividades (REQ-2xx) se añaden al documentar cada módulo, siguiendo el [proceso](../01-requirements/proceso-documentar-actividad.md).
