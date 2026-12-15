# Plan por fases

![O-03 — Las nueve fases y lo que apoya cada una.](../assets/diagramas/o-03-plan-por-fases.png)

Orden de trabajo. Cada fase termina con algo comprobable; no se avanza con la anterior a medias.

| Fase | Objetivo | Entregable comprobable | Tareas |
|---|---|---|---|
| **0** | Documentación y decisiones | Esta documentación completa, ADRs aceptados, tareas definidas | T-001 … T-003 |
| **1** | Esqueleto técnico | `pnpm dev` levanta; `pnpm verify` pasa; Docker arriba; CI en verde | T-010 … T-012 |
| **2** | Núcleo invisible | Contextos, roles, capacidades, eventos, cron, caché, archivos, sistema de módulos. Sin interfaz, pero con pruebas exhaustivas | T-013 … T-017 |
| **3** | Acceso | Entrar con Google, alta desde SRH, invitaciones, sesión, perfil | T-020 … T-023 |
| **4** | Design system | `@aula/tokens` y `@aula/ui` con el catálogo y los componentes base | T-030 … T-034 |
| **5** | Estructura académica | Categorías, cursos, secciones, formatos, matriculación, grupos, panel | T-040 … T-053 |
| **6** | Calificaciones y reglas | Libro de calificaciones, finalización, restricciones de acceso, calendario, notificaciones | T-060 … T-073 |
| **7** | Actividades del MVP | Archivo, Página, URL, Tarea, Foro, banco de preguntas, Cuestionario | T-080 … T-087 |
| **8** | Endurecimiento y entrega | Seguridad, accesibilidad, rendimiento, operación, documentación de usuario | T-090 … T-097 |
| **9+** | Oleadas F2 y F3 | Según el [inventario](../01-requirements/inventario-moodle.md) | — |

## Por qué este orden

**Permisos antes que nada.** Todo lo demás pregunta “¿puede esta persona hacer esto?”. Si ese motor se construye tarde, hay que volver sobre cada funcionalidad ya escrita. Por eso la fase 2 no tiene nada que enseñar y aun así es la más importante.

**El design system después del núcleo, antes que las pantallas.** Construir pantallas antes de tener componentes produce estilos sueltos que luego nadie recoge.

**Las actividades al final.** Cada actividad apoya en calificaciones, archivos, finalización, eventos y permisos. Construirlas antes significa reescribirlas.

**Una excepción deliberada:** en la fase 1 se construye un recorrido vertical mínimo y desechable (una pantalla que lee de la base de datos y comprueba un permiso) para validar que el stack encaja. Se tira después.

## Hitos

| Hito | Significa |
|---|---|
| **H1** — fin de fase 2 | El motor de permisos y el sistema de módulos funcionan y están probados |
| **H2** — fin de fase 3 | Una persona real entra con su cuenta institucional |
| **H3** — fin de fase 5 | Un docente estructura un curso y matricula estudiantes |
| **H4** — fin de fase 7 | El recorrido completo del MVP funciona de punta a punta |
| **H5** — fin de fase 8 | **MVP entregable**: desplegado, endurecido, documentado |

## Trabajo que puede ir en paralelo

- La fase 4 (design system) es independiente de las fases 2 y 3: puede avanzar a la vez.
- Dentro de la fase 7, cada actividad es independiente una vez existe el banco de preguntas; el Cuestionario depende de él.
- La documentación de módulos F2 y F3 puede adelantarse en cualquier momento siguiendo [el proceso](../01-requirements/proceso-documentar-actividad.md).
