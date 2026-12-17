# Bitácora de versiones

Una ficha por versión publicada, con el nombre de la versión: `v0.3.1.md`.

Lo que va en cada ficha:

- **Tareas** cerradas o avanzadas en esa versión (`T-xxx`).
- **Añadido / Cambiado / Corregido**: qué entró en el código.
- **Observaciones**: lo que se encontró por el camino y no estaba previsto — diferencias con Moodle, límites de la plataforma, deuda contraída a propósito, preguntas abiertas nuevas.
- **Verificación**: qué se ejecutó y con qué resultado.

Es un diario de construcción, más detallado y más técnico que `CHANGELOG.md`, que resume para quien solo quiere saber qué cambió.

## Cómo se numera

Durante la construcción del MVP la versión mayor es `0`.

| Qué ocurre | Qué se hace |
|---|---|
| Un commit dentro de una tarea en curso | Sube el **patch**: `0.4.2 → 0.4.3`. Ficha de versión. Sin etiqueta. |
| Una tarea `T-xxx` queda `done` | Sube la **minor**: `0.4.3 → 0.5.0`. Ficha de versión y **etiqueta** `v0.5.0`. |
| El MVP se entrega (hito H5) | `1.0.0`. |

Solo las versiones menores llevan etiqueta de Git. Las de patch se quedan en el historial y en su ficha.

## Errores de versiones anteriores

Un commit publicado no se reescribe. Si una versión anterior introdujo un defecto, se corrige con un commit nuevo que lo parchea, se nombra en la ficha de la versión que lo arregla y se anota en la ficha de la versión que lo introdujo, bajo **Corregido más tarde**.

## Cuando hay más de una rama a la vez

La numeración de versiones **no se puede repartir entre ramas**. Dos sesiones trabajando en paralelo suben la minor a la vez y las dos escriben una ficha con el mismo nombre; no hay forma de reservar un número desde una rama que no ve a la otra. Pasó el 2026-12-17 con dos `v0.5.0` distintas.

La regla, a partir de entonces:

- **La versión se asigna al integrar, no al trabajar.**
- Una rama paralela escribe su ficha con el número que le parezca y una nota diciendo que es provisional.
- Quien junta las ramas renumera la ficha, la etiqueta y `package.json`, y deja constancia del cambio en la propia ficha. No se borra la nota: explica por qué el número saltó.
