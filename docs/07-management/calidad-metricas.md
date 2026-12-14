# Métricas de calidad

| Métrica | Objetivo | Cómo se mide | Cuándo |
|---|---|---|---|
| Cobertura de líneas | ≥ 70 % global, ≥ 85 % en `core/` | Vitest | Cada commit |
| Violaciones de accesibilidad críticas o graves | 0 | axe | Cada commit y pull request |
| Errores de typecheck | 0 | `vue-tsc` | Cada commit |
| Errores de lint | 0 | ESLint, Stylelint | Cada commit |
| Latencia p95 de la API | < 300 ms | k6 | Antes de cada entrega |
| JavaScript de la primera carga | < 250 KB comprimido | Análisis del paquete | Cada pull request |
| Pruebas intermitentes | 0 | Historial de CI | Semanal |
| REQ del MVP sin prueba enlazada | 0 | [traceability.md](../04-testing/traceability.md) | Al cerrar cada fase |
| Tareas `done` sin Definition of Done completo | 0 | Revisión | Al cerrar cada fase |
| Dependencias con vulnerabilidad alta o crítica | 0 | Auditoría en CI | Cada commit |
| Código sin usar | 0 | `knip` | Semanal |

## Deuda técnica

Se registra como tarea con la etiqueta `deuda`, con qué se tomó prestado y qué cuesta devolverlo. Se reserva en torno al 15 % de cada fase para pagarla. Deuda que nadie anota es deuda que nadie paga.
