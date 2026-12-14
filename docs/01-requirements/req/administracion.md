# Administración del sitio (REQ-090 … 093, REQ-099, REQ-106, REQ-107)

## REQ-090 — Árbol de ajustes
- **Prioridad:** MVP
- Ajustes organizados en categorías, con tipo declarado, valor por defecto, descripción y validación; buscador de ajustes.
- **Criterios de aceptación:**
  - [ ] Dado un cambio de ajuste, entonces queda registrado con autor, valor anterior y nuevo.
  - [ ] Un ajuste fijado por variable de entorno aparece en solo lectura, indicando que lo impone el despliegue.
  - [ ] Los módulos aportan sus propios ajustes sin tocar el núcleo.

## REQ-091 — Gestión de personas
- **Prioridad:** MVP
- Buscar, ver, suspender, dar de baja, forzar re-sincronización con SRH, cerrar sesiones, gestionar invitaciones.

## REQ-092 — Informes operativos
- **Prioridad:** MVP
- Registro de actividad, participación por curso, sesiones activas, estado de las tareas programadas, salud de las colas.

## REQ-093 — Copia de seguridad y restauración
- **Prioridad:** F3
- Copia de curso y de actividad con y sin datos de estudiantes; restauración en curso nuevo o existente; importación entre cursos. Formato propio documentado y versionado.
- Pregunta abierta P-04: importar `.mbz` de un Moodle existente.

## REQ-099 — Privacidad
- **Prioridad:** MVP (inventario) · F2 (exportación y borrado)
- Cada módulo declara qué datos personales guarda; a partir de ahí, exportación y borrado por persona.

## REQ-106 — Insignias · REQ-107 — Competencias
- **Prioridad:** F3
