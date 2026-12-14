# Calificaciones (REQ-050 … 059)

Referencia: `public/grade/`. Es el subsistema más delicado del original: modelarlo mal contamina todo lo demás.

## REQ-050 — Ítems de calificación
- **Prioridad:** MVP
- Un ítem representa algo calificable: una actividad, un ítem manual o una categoría. Guarda tipo, módulo de origen, calificación máxima y mínima, escala, multiplicador, compensación, oculto, bloqueado y peso.
- **Criterios de aceptación:**
  - [ ] Dado que se crea una actividad calificable, entonces se crea automáticamente su ítem.
  - [ ] Dado que se borra la actividad, entonces se borra su ítem y sus calificaciones.
  - [ ] Dado que el docente cambia la calificación máxima, entonces las calificaciones existentes se recalculan según la política configurada y queda constancia.

## REQ-051 — Categorías de calificación
- **Prioridad:** MVP
- Árbol de categorías dentro del curso; cada una tiene su propio ítem agregado.

## REQ-052 — Agregación
- **Prioridad:** MVP
- Estrategias mínimas: media simple, media ponderada, media ponderada natural (por puntos), suma, mayor, menor, moda.
- **Criterios de aceptación:**
  - [ ] Dada una categoría con tres ítems y la estrategia elegida, cuando se recalcula, entonces el resultado coincide con el valor esperado en la batería de pruebas de tabla.
  - [ ] Opciones de “descartar las N más bajas” y “tratar vacío como cero” aplicadas correctamente.
  - [ ] Dado un cambio en una calificación, entonces solo se recalcula la rama afectada del árbol, no el curso entero.

## REQ-053 — Calificaciones
- **Prioridad:** MVP
- Valor bruto, valor final, retroalimentación, calificador, fechas, marcas de sobrescrito, oculto y bloqueado.
- **Criterios de aceptación:**
  - [ ] Dada una calificación sobrescrita a mano, cuando el módulo vuelve a empujar la suya, entonces **no** la pisa.
  - [ ] Dada una calificación oculta, cuando la consulta el estudiante, entonces no la ve, ni contribuye a los totales que ve.

## REQ-054 — Escalas y letras
- **Prioridad:** MVP
- Escalas numéricas y escalas de texto (de sitio y de curso); tabla de letras configurable.

## REQ-055 — Resultados (outcomes)
- **Prioridad:** F2

## REQ-056 — Informe del docente
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dada la vista de cuadrícula, cuando el docente edita una calificación en línea, entonces se guarda sin recargar y el total se actualiza.
  - [ ] La vista pagina y filtra por grupo; cumple el presupuesto de rendimiento con 200 matriculados y 50 ítems.
  - [ ] Existe vista de un solo estudiante y de un solo ítem.

## REQ-057 — Informe del estudiante
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un estudiante, cuando consulta sus calificaciones, entonces ve solo las visibles, con su retroalimentación, su peso y el total del curso.

## REQ-058 — Exportación e importación
- **Prioridad:** F2
- Exportar a CSV y hoja de cálculo; importar desde archivo delimitado con previsualización.

## REQ-059 — Historial de calificaciones
- **Prioridad:** F2
- Registro de cada cambio con autor, valor anterior y nuevo.
