# Definition of Done

Una tarea está `done` cuando **todo** esto se cumple. No hay “done salvo las pruebas”.

## Siempre

- [ ] Cumple todos los criterios de aceptación de su REQ, uno por uno.
- [ ] `pnpm verify` pasa en local: lint, typecheck, pruebas, compilación. No hay CI alojado ([ADR-0014](../02-architecture/adr/0014-verificacion-local-sin-ci-alojado.md)).
- [ ] Si la tarea toca interfaz, `pnpm test:e2e` y `pnpm test:a11y` ejecutados, y su resultado anotado en la ficha de versión.
- [ ] La rama está integrada en `main` y `main` sigue en verde.
- [ ] `docs/plan/TASKS.md`: estado a `done`.
- [ ] `docs/04-testing/traceability.md`: fila con la prueba que lo verifica.
- [ ] `CHANGELOG.md` actualizado.

## Si toca código

- [ ] Pruebas que cubren el caso feliz **y** los de error (entrada inválida, sin sesión, sin capacidad, conflicto).
- [ ] Respeta la regla de capas; ningún import prohibido.
- [ ] La autorización se comprueba en el servicio, sobre el contexto correcto.
- [ ] Toda entrada externa validada en el límite.
- [ ] Ninguna operación larga dentro de una petición HTTP.
- [ ] Sin consultas N+1 en rutas de lista.
- [ ] Sin `any` ni `@ts-ignore` nuevos.

## Si toca interfaz

- [ ] Accesibilidad verificada: axe sin violaciones críticas ni graves, recorrido de teclado completo, foco visible.
- [ ] Todas las cadenas en catálogos, en español e inglés.
- [ ] Responde bien desde 360 px.
- [ ] Estados de carga, vacío y error contemplados.
- [ ] Solo usa componentes de `@aula/ui`; ningún valor de estilo crudo.

## Si toca la base de datos

- [ ] Migración reversible, o documentado por qué no lo es.
- [ ] Índices para las consultas que introduce.
- [ ] Claves foráneas y restricciones declaradas.
- [ ] Probada contra una base de datos real, no simulada.

## Si toca un módulo

- [ ] Manifiesto completo y al día.
- [ ] Se puede desactivar sin romper el sitio, y hay prueba que lo demuestra.
- [ ] No importa de ningún otro módulo.
- [ ] Ficha del módulo (`README.md`) completa.

## Si hubo una decisión estructural

- [ ] ADR escrito, con alternativas consideradas y consecuencias, en estado Aceptado.
