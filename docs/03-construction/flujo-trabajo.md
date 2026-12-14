# Flujo de trabajo

## Ramas

| Rama | Uso |
|---|---|
| `main` | Siempre desplegable. Protegida |
| `feat/T-xxx-slug` | Una tarea de [TASKS.md](../plan/TASKS.md) |
| `fix/<slug>` | Corrección |
| `docs/<slug>` | Solo documentación |
| `chore/<slug>` | Mantenimiento |

Una rama = una tarea. Si al trabajar aparece algo que no es la tarea, se anota como tarea nueva; no se cuela en la rama.

## Commits

Conventional Commits, en inglés:

```
feat(mod-assign): add submission draft support

Implements REQ-203. Drafts live in the user file area until the
student confirms the submission.

Refs: T-214
```

Tipos: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `build`, `ci`.
Ámbito: el paquete o módulo (`core`, `ui`, `tokens`, `mod-assign`, `docs`).

## Ciclo de una tarea

1. Tarea a `doing` en [TASKS.md](../plan/TASKS.md); crear la rama.
2. Escribir primero la prueba que falla, cuando sea razonable.
3. Implementar.
4. `pnpm verify` en local (lint + typecheck + test + build).
5. Abrir pull request contra `main`, enlazando la tarea y los REQ.
6. Revisión: al menos una persona o agente distinto de quien escribió.
7. Integrar con squash; el mensaje final referencia la tarea.
8. Actualizar `TASKS.md`, `traceability.md` y `CHANGELOG.md`.

## Revisión: qué se mira

- [ ] ¿Cumple los criterios de aceptación de su REQ?
- [ ] ¿La autorización está en el servicio y sobre el contexto correcto?
- [ ] ¿Se validó la entrada en el límite?
- [ ] ¿Respeta la regla de capas?
- [ ] ¿Hay trabajo largo dentro de una petición?
- [ ] ¿Las pruebas cubren el caso de error, no solo el feliz?
- [ ] ¿Se actualizó la documentación?

## CI

Bloquean la integración: `lint`, `typecheck`, `test:unit`, `test:api`, `build`.
Informan sin bloquear (por ahora): `test:e2e`, `test:a11y`, pruebas visuales.
