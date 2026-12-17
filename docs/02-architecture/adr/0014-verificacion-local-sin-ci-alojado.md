# ADR-0014 — La verificación es local; no hay CI alojado

- **Estado:** Aceptado
- **Fecha:** 2026-12-17
- **Reemplaza parcialmente a:** la sección «Integración» de [ci-cd.md](../../05-operations/ci-cd.md)

## Contexto

T-012 dejó un flujo de GitHub Actions con siete trabajos. Nunca llegó a ejecutarse en un *runner*: el worktree donde se construyó no tenía remoto, de modo que los siete trabajos solo se comprobaron localmente.

La dirección del proyecto decide que **la integración no se ejecuta en GitHub**. El repositorio se aloja ahí, pero no se le delega la verificación.

## Decisión

- **No hay flujos de CI alojados.** `.github/workflows/` no existe en este repositorio y no se vuelve a crear.
- La puerta de calidad es **`pnpm verify`**, ejecutado en la máquina de quien desarrolla antes de cerrar una tarea: `lint` → `typecheck` → `test` → `build`.
- Las pruebas que necesitan servicios (Postgres, Redis, antivirus) se ejecutan contra los contenedores de `compose.yaml`, que se levantan para la tarea y se eliminan al cerrarla.
- `test:e2e` y `test:a11y` se ejecutan a mano cuando la tarea toca interfaz. No son opcionales por ser manuales: su resultado se anota en la ficha de versión de [`docs/logs/`](../../logs/README.md).
- La trazabilidad de que una tarea se verificó **no** es el icono verde de un *runner*: es su ficha de versión, que dice qué se ejecutó y con qué resultado.

## Alternativas consideradas

- **Mantener GitHub Actions.** Descartada por decisión de la dirección del proyecto.
- **Un gancho `pre-push`.** Desplaza la verificación al momento equivocado y se salta con `--no-verify`. Se puede añadir después como comodidad, nunca como garantía.
- **Un *runner* propio.** Tiene sentido cuando haya más de una persona desarrollando. Hoy añade infraestructura que nadie mantiene.

## Consecuencias

- Verificar es un acto deliberado y la disciplina sustituye a la automatización. Es el punto frágil de esta decisión y conviene nombrarlo: una tarea cerrada sin `pnpm verify` no deja ningún rastro de que faltó.
- La ficha de versión pasa a ser el registro de verificación, no una nota de cambios.
- Al crecer el equipo, esta decisión se revisa con un ADR nuevo. No se reabre este.
