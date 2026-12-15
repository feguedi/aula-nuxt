# Requisitos (SWEBOK: Software Requirements)

| Archivo | Contenido |
|---|---|
| [vision-y-actores.md](vision-y-actores.md) | Para qué existe el producto y quién lo usa |
| [inventario-moodle.md](inventario-moodle.md) | Barrido de Moodle 6.0dev y clasificación de cada pieza |
| [mvp.md](mvp.md) | Qué entra en el primer entregable ejecutable y qué no |
| [no-funcionales.md](no-funcionales.md) | Accesibilidad, rendimiento, seguridad, privacidad, i18n, operabilidad |
| [proceso-documentar-actividad.md](proceso-documentar-actividad.md) | **Procedimiento obligatorio** para convertir un módulo del repositorio original en requisitos propios |
| [_plantilla-modulo.md](_plantilla-modulo.md) | Plantilla de ficha de módulo |
| [REQ-template.md](REQ-template.md) | Plantilla de requisito |
| [req/](req/) | Los requisitos, agrupados por área funcional |

## Numeración

![R-01 — Mapa de requisitos por área y rango de numeración.](../assets/diagramas/r-01-mapa-de-requisitos.png)

| Rango | Área | Archivo |
|---|---|---|
| REQ-001 … 009 | Usuarios, acceso y sesión | [req/usuarios-y-acceso.md](req/usuarios-y-acceso.md) |
| REQ-010 … 019 | Contextos, roles y capacidades | [req/permisos.md](req/permisos.md) |
| REQ-020 … 029 | Categorías, cursos, secciones | [req/cursos.md](req/cursos.md) |
| REQ-030 … 039 | Matriculación, grupos, cohortes | [req/matriculacion.md](req/matriculacion.md) |
| REQ-040 … 049 | Archivos | [req/archivos.md](req/archivos.md) |
| REQ-050 … 059 | Calificaciones | [req/calificaciones.md](req/calificaciones.md) |
| REQ-060 … 069 | Finalización y restricción de acceso | [req/finalizacion.md](req/finalizacion.md) |
| REQ-070 … 079 | Calendario, mensajería, notificaciones | [req/calendario-y-mensajes.md](req/calendario-y-mensajes.md) |
| REQ-080 … 089 | Plataforma: eventos, log, cron, caché, plugins | [req/plataforma.md](req/plataforma.md) |
| REQ-090 … 109 | Administración, privacidad, informes | [req/administracion.md](req/administracion.md) |
| REQ-200 … 209 | Archivo, Página y URL | [req/mod-recursos.md](req/mod-recursos.md) |
| REQ-210 … 229 | Tarea | [req/mod-assign.md](req/mod-assign.md) |
| REQ-230 … 249 | Foro | [req/mod-forum.md](req/mod-forum.md) |
| REQ-250 … 269 | Banco y motor de preguntas | [req/mod-qbank.md](req/mod-qbank.md) |
| REQ-270 … 289 | Cuestionario | [req/mod-quiz.md](req/mod-quiz.md) |
| REQ-900 … | No funcionales | [no-funcionales.md](no-funcionales.md) |

Regla: **un requisito sin prueba, o una tarea sin requisito, es un defecto de documentación.** Se controla en [traceability.md](../04-testing/traceability.md).
