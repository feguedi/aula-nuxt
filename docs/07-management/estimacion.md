# Estimación

> Estimación gruesa, en **jornadas de una persona a tiempo completo**, para planificar, no para comprometer. Se revisa al cerrar cada fase con los datos reales.

| Fase | Contenido | Jornadas |
|---|---|---|
| 0 | Documentación y decisiones | 5 |
| 1 | Esqueleto técnico | 5 |
| 2 | Núcleo: permisos, eventos, cron, caché, archivos, módulos | 25 |
| 3 | Acceso: Google, SRH, invitaciones, perfil | 12 |
| 4 | Design system: tokens y componentes base | 20 |
| 5 | Estructura académica | 25 |
| 6 | Calificaciones, finalización, restricciones, calendario, notificaciones | 30 |
| 7 | Actividades del MVP | 45 |
| 8 | Endurecimiento y entrega | 20 |
| | **Total MVP** | **≈ 187 jornadas** |

Desglose de la fase 7, la más pesada:

| Módulo | Jornadas |
|---|---|
| Archivo, Página, URL | 5 |
| Tarea | 12 |
| Foro | 10 |
| Banco de preguntas y 7 tipos | 10 |
| Cuestionario | 8 |

## Supuestos

- Una persona desarrollando, apoyada por agentes de IA que siguen esta documentación.
- Google Cloud y SRH disponibles cuando toque la fase 3.
- La paleta institucional llega antes de la fase 4.
- No hay que importar cursos de un Moodle existente (pregunta abierta P-04); si hubiera que hacerlo, súmense unas 20 jornadas.

## Lo que más puede desviarse

1. **Fase 2** si el motor de permisos sale mal a la primera: puede duplicarse (riesgo R-005).
2. **Cuestionario**: el subsistema de preguntas de Moodle es, con diferencia, el más intrincado (riesgo R-007).
3. **Libro de calificaciones**: la agregación tiene muchos casos límite (riesgo R-006).
4. **SRH**: si el contrato real difiere mucho del supuesto (riesgo R-012).
