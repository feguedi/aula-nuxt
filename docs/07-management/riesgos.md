# Registro de riesgos

| ID | Riesgo | Prob. | Impacto | Mitigación | Estado |
|---|---|---|---|---|---|
| R-001 | Alcance excesivo al querer igualar Moodle | Alta | Alto | MVP acotado y clasificación explícita en el [inventario](../01-requirements/inventario-moodle.md); nada entra sin reclasificar | Mitigado |
| R-002 | Contaminación de licencia GPL al leer el original | Media | Alto | [ADR-0001](../02-architecture/adr/0001-alcance-y-licencia.md) y la regla explícita del [proceso de documentación](../01-requirements/proceso-documentar-actividad.md); revisión de cada pull request | Mitigado |
| R-003 | Los web components de Carbon no renderizan en servidor | Alta | Medio | [ADR-0002](../02-architecture/adr/0002-estrategia-design-system.md): se usan solo en cliente, encapsulados en la capa 2, con esqueleto de carga | Mitigado |
| R-004 | La librería de componentes se acopla a la lógica | Media | Alto | Regla de capas verificada por lint (T-032) | Mitigado |
| R-005 | El motor de permisos se construye mal y hay que rehacer encima | Media | **Crítico** | Fase 2 antes que cualquier funcionalidad; pruebas de tabla exhaustivas antes de construir encima | Abierto |
| R-006 | El libro de calificaciones resulta más complejo de lo previsto | Alta | Alto | Documentar la agregación con pruebas de tabla antes de implementar; empezar por las estrategias simples | Abierto |
| R-007 | El Cuestionario consume mucho más esfuerzo del estimado | Alta | Medio | Separar banco de preguntas de cuestionario en tareas distintas; limitar a 7 tipos y 3 comportamientos en el MVP | Abierto |
| R-008 | El rendimiento de la página de curso se degrada con muchas actividades | Media | Medio | Presupuesto en REQ-901; prueba de carga con datos realistas desde la fase 5 | Abierto |
| R-009 | Las migraciones de varias fuentes (núcleo + módulos) colisionan | Media | Alto | Prefijo obligatorio por módulo; migraciones por módulo aisladas | Mitigado |
| R-010 | Caída de Google Identity deja a todo el mundo fuera | Baja | **Crítico** | Riesgo **aceptado** por decisión del propietario ([ADR-0005](../02-architecture/adr/0005-autenticacion-google-oauth.md)). Sin mitigación técnica; procedimiento de comunicación en [R-01](../05-operations/runbooks.md) | Aceptado |
| R-011 | El contrato de `@aula/core` cambia y rompe todos los módulos | Alta | Medio | Versionado explícito del contrato; rupturas agrupadas en versiones mayores | Abierto |
| R-012 | SRH no disponible o con contrato distinto al supuesto | Alta | Alto | Adaptador aislado con doble de prueba; pregunta abierta P-02 priorizada | Abierto |
| R-013 | Una sola persona desarrollando: el conocimiento no se reparte | Alta | Alto | Es la razón de ser de esta documentación: tareas pequeñas, criterios verificables, ADRs | Mitigado |
| R-014 | La paleta institucional no llega y bloquea la fase 4 | Media | Bajo | Se arranca con una paleta provisional marcada como tal; cambiarla es cambiar un archivo de tokens | Mitigado |
| R-015 | Accesibilidad tratada al final y hallazgos caros de corregir | Media | Alto | axe obligatorio por componente desde la fase 4, no al final | Mitigado |
| R-016 | Datos personales expuestos por un endpoint sin comprobación | Media | **Crítico** | Declaración obligatoria de capacidad por ruta, verificada en el arranque; prueba que recorre el registro de rutas | Mitigado |

## Cómo se usa

Se revisa al cerrar cada fase. Un riesgo que se materializa pasa a incidente y genera tarea. Un riesgo nuevo se añade aquí antes de empezar la fase que lo trae.
