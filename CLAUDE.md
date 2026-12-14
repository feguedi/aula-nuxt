@AGENTS.md

## Notas específicas para Claude Code

- Antes de implementar, lee `docs/00-contexto.md`, la tarea en `docs/plan/TASKS.md` y los ADRs que esa tarea referencie.
- Usa el plan por fases de `docs/07-management/plan-por-fases.md` como orden de trabajo. No adelantes fases: el orden existe porque cada fase apoya en la anterior.
- Para cualquier módulo de Moodle, sigue `docs/01-requirements/proceso-documentar-actividad.md`. El repositorio original está en `C:\Users\efernandez\Dev\moodle` (código bajo `public/`). **Léelo para entender, nunca para copiar.**
- Si el MCP de Carbon está disponible (`docs_search`, `code_search`), úsalo para verificar componentes y tokens antes de crear wrappers.
- Mantén `docs/plan/TASKS.md`, `docs/04-testing/traceability.md` y `CHANGELOG.md` actualizados al terminar cada tarea.
- Si algo falta o contradice lo documentado, no lo inventes: anótalo en "Preguntas abiertas" de `docs/00-contexto.md` y sigue con una suposición explícita.
