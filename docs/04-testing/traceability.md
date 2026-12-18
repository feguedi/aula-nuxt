# Matriz de trazabilidad

![R-02 — La cadena REQ → ADR → T-xxx → prueba.](../assets/diagramas/r-02-cadena-de-trazabilidad.png)

`REQ → ADR/diseño → tarea → prueba`. Se actualiza al cerrar cada tarea; una fila sin prueba bloquea el Definition of Done.

| REQ | Diseño / ADR | Tarea | Prueba | Estado |
|---|---|---|---|---|
| REQ-001 Cuenta de usuario | ADR-0005 | T-020 | — | pendiente |
| REQ-006 Acceso con Google | ADR-0005 | T-020 | E-01 | pendiente |
| REQ-007 Sesión | ADR-0011 | T-020 | — | pendiente |
| REQ-008 Invitación de externos | ADR-0005 | T-021 | E-02 | pendiente |
| REQ-009 Alta desde SRH | ADR-0010 | T-022 | E-01 | pendiente |
| REQ-010 Contextos | ADR-0008 | T-013 | `tests/unit/context-path.test.ts` + `tests/api/context.test.ts` + `tests/api/permissions.test.ts` | **cumplido (parcial: la cascada sobre áreas de archivo la verifica T-016)** |
| REQ-011 Capacidades | ADR-0008 | T-014 | `tests/api/permissions.test.ts` (nivel mínimo; declaración y olvido por componente) | **cumplido (parcial: el alta y baja al instalar un módulo la verifica T-017)** |
| REQ-012 Valores de permiso | ADR-0008 | T-014 | `tests/unit/permissions-resolve.test.ts` (las 64 combinaciones) + `tests/api/permissions.test.ts` | **cumplido** |
| REQ-013 Roles y asignaciones | ADR-0008 | T-014 | `tests/api/permissions.test.ts` (herencia y niveles asignables) | **cumplido** |
| REQ-014 Anulaciones por contexto | ADR-0008 | T-014 | `tests/api/permissions.test.ts` (anulación local y prevención de escalada) | **cumplido** |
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
| REQ-080 API de eventos | ADR-0016 | T-015 | `tests/unit/events-catalog.test.ts` + `tests/api/events.test.ts` | **cumplido** |
| REQ-081 Registro de actividad | ADR-0016 | T-015 | `tests/api/events.test.ts` (visor y retención) | **cumplido (parcial: el visor en pantalla es T-091)** |
| REQ-082 Tareas programadas | ADR-0003 | T-015 | `tests/unit/schedule-cron.test.ts` + `tests/api/scheduler.test.ts` | **cumplido (parcial: la pantalla de administración es T-091)** |
| REQ-083 Tareas ad hoc (colas) | ADR-0011, ADR-0016 | T-015 | `tests/api/queue.test.ts` | **cumplido** |
| REQ-088 Activación de módulos | ADR-0006 | T-012 | E-08 | pendiente |
| REQ-900 Accesibilidad | — | T-033 | axe | pendiente |
| REQ-900 Contraste de color | [contraste-paleta.md](../02-architecture/contraste-paleta.md), ADR-0002 | T-030 | `packages/tokens/src/color/contrast.test.ts` | parcial — pares declarados verificados; faltan variables CSS y cambio de tema |
| REQ-901 Rendimiento | ADR-0003 | T-095 | k6 | pendiente |
| REQ-903 Seguridad | — | T-094 | — | pendiente |
| REQ-902 Recorrido vertical y verificación | ADR-0003, ADR-0014 | T-012 | `tests/api/smoke.test.ts` + `tests/e2e/smoke.spec.ts` | **cumplido (parcial: el presupuesto de disponibilidad es T-095)** |
| REQ-907 Entorno y despliegue local | — | T-011 | `tests/unit/env.test.ts` + `/readyz` | **cumplido** |
| REQ-906 TypeScript estricto y esqueleto | ADR-0007 | T-010 | `pnpm verify` + `core/src/brand.test.ts` | **cumplido** |
| REQ-906 Regla de capas | ADR-0002 | T-032 | lint | pendiente |

## Actividades del MVP

| REQ | Diseño / ADR | Tarea | Prueba | Estado |
|---|---|---|---|---|
| REQ-200 Publicar un archivo | ADR-0009 | T-080 | — | pendiente |
| REQ-201 Modo de visualización | — | T-080 | — | pendiente |
| REQ-202 Acceso al archivo | ADR-0009 | T-080 | — | pendiente |
| REQ-203 Página de contenido | — | T-080, T-081 | — | pendiente |
| REQ-204 Enlace externo | — | T-080 | — | pendiente |
| REQ-210 Crear una tarea | — | T-082 | E-04 | pendiente |
| REQ-211 Borrador de entrega | ADR-0009 | T-082 | E-04 | pendiente |
| REQ-212 Confirmar la entrega | — | T-082 | E-04 | pendiente |
| REQ-213 Plazos | — | T-082 | E-04 | pendiente |
| REQ-214 Prórroga individual | — | T-082 | — | pendiente |
| REQ-215 Lista de entregas | — | T-083 | — | pendiente |
| REQ-216 Calificar y dar retroalimentación | — | T-083 | E-04 | pendiente |
| REQ-217 Reapertura de intentos | — | T-083 | — | pendiente |
| REQ-218 Vista del estudiante | — | T-083 | E-04 | pendiente |
| REQ-219 Avisos de tarea | ADR-0011 | T-083 | — | pendiente |
| REQ-230 Tipos de foro | — | T-085 | — | pendiente |
| REQ-231 Iniciar discusión | — | T-085 | E-09 | pendiente |
| REQ-232 Responder | — | T-085 | E-05 | pendiente |
| REQ-233 Editar y borrar | — | T-085 | — | pendiente |
| REQ-234 Adjuntos en foro | ADR-0009 | T-085 | — | pendiente |
| REQ-235 Suscripción | — | T-085 | — | pendiente |
| REQ-236 Avisos y resúmenes | ADR-0011 | T-085 | E-05 | pendiente |
| REQ-237 Seguimiento de leídos | — | T-085 | — | pendiente |
| REQ-238 Valoración de aportaciones | — | T-084 | — | pendiente |
| REQ-239 Moderación | — | T-085 | — | pendiente |
| REQ-250 Categorías de preguntas | — | T-086 | — | pendiente |
| REQ-251 Crear una pregunta | — | T-086 | E-06 | pendiente |
| REQ-252 Versionado de preguntas | ADR-0013 | T-086 | — | pendiente |
| REQ-253 Previsualización | — | T-086 | — | pendiente |
| REQ-254 Mover y borrar preguntas | — | T-086 | — | pendiente |
| REQ-255 Importar preguntas | — | T-088 | — | pendiente |
| REQ-256 Responder una pregunta | ADR-0013 | T-086 | E-06 | pendiente |
| REQ-257 Reconstrucción y recalificación | ADR-0013 | T-086 | — | pendiente |
| REQ-270 Crear un cuestionario | — | T-087 | E-06 | pendiente |
| REQ-271 Armar el cuestionario | — | T-087 | E-06 | pendiente |
| REQ-272 Notas del cuestionario | — | T-087 | — | pendiente |
| REQ-273 Opciones de revisión | — | T-087 | tabla de revisión | pendiente |
| REQ-274 Empezar un intento | ADR-0013 | T-087 | E-06 | pendiente |
| REQ-275 Durante el intento | ADR-0013 | T-087 | E-06 | pendiente |
| REQ-276 Enviar el intento | — | T-087 | E-06 | pendiente |
| REQ-277 Vencimiento | — | T-087 | — | pendiente |
| REQ-278 Calificación manual | — | T-087 | — | pendiente |
| REQ-279 Informe de intentos | — | T-087 | — | pendiente |

> Las filas de los módulos de F2 y F3 se añaden al documentarlos, siguiendo el [proceso](../01-requirements/proceso-documentar-actividad.md).
