# ADR-0016 — BullMQ para las colas, planificador propio

- **Estado:** Aceptado
- **Fecha:** 2026-12-17
- **Tarea:** T-015

## Contexto

[ADR-0011](0011-sesiones-cache-colas.md) decidió que las colas viven en Redis, pero no con qué. [ADR-0003](0003-topologia-despliegue.md) decidió que el planificador vive en los workers con bloqueo distribuido. Al implementar T-015 hubo que concretar las dos cosas, y resultan ser decisiones distintas con respuestas distintas.

Lo que hace falta: reintentos con retroceso exponencial, una cola de fallidos que se pueda mirar, pausar y reanudar una cola, consumidores por cola, recuperación de trabajos que se quedaron a medias porque murió su worker, y profundidad de cola observable. El runbook [R-03](../../05-operations/runbooks.md) ya daba por supuestas la mitad de esas operaciones antes de que existiera el código.

## Decisión

**Las colas son BullMQ. El planificador es nuestro.**

### Las colas: BullMQ (MIT)

Hacer una cola fiable a mano sobre Redis es más difícil de lo que parece: reclamar un trabajo de forma atómica, un plazo de visibilidad para el que muere con el trabajo cogido, recuperar los atascados, y reintentos con retroceso. Todo eso son guiones Lua y casos límite, y los fallos no se ven en desarrollo: se ven el día que un worker muere a media noche y nadie sabe por qué faltan diez correos.

BullMQ trae todo eso probado por mucha gente. Se declara explícitamente, aunque ya entraría como dependencia transitiva, porque usar algo sin declararlo es depender de un detalle de otro paquete.

### El planificador: nuestro

BullMQ tiene trabajos repetibles, que resolverían el calendario. **No se usan.** ADR-0003 pide bloqueo distribuido explícito, y además hay una razón de fondo: REQ-082 exige que quien administra vea última ejecución, duración, resultado y próxima vez, y pueda lanzar la tarea a mano. Ese estado es nuestro, va en Postgres y se consulta desde la interfaz. Con trabajos repetibles, ese estado viviría a medias dentro de la librería y habría que sonsacárselo.

Lo nuestro es la parte que ninguna librería nos da: qué tarea toca, quién la ejecuta y cómo se impide que dos réplicas la cojan. Está en `server/services/scheduler.service.ts` y `server/utils/lock.ts`.

### El calendario: `cron-parser` (MIT)

Leer cinco campos es fácil. Lo difícil es que día del mes y día de la semana se combinan con **o**, que los meses tienen distinta longitud y que el horario de verano hace que algunas horas ocurran dos veces y otras ninguna. Equivocarse ahí significa «el recordatorio no salió», una vez al año, sin que nadie sepa por qué.

Se le pone **una restricción propia encima**: exactamente cinco campos. `cron-parser` acepta `* * *` rellenando lo que falta, y acepta seis campos tomando el primero como segundos. Lo primero haría que un calendario mal escrito en el manifiesto de un módulo corriera a una cadencia que nadie pidió; lo segundo prometería una precisión que el planificador no tiene, porque da una pasada cada veinte segundos. Lo descubrió una prueba que esperaba que `* * *` fuera rechazado.

## Consecuencias

- **Dos clientes de Redis con configuraciones opuestas**, y tiene que ser así. El de caché cae rápido (`maxRetriesPerRequest: 2`, sin cola de espera); el de colas no puede (`maxRetriesPerRequest: null`), porque un consumidor vive dentro de una orden bloqueante que por definición no responde hasta que hay trabajo. Está explicado en `server/utils/queue.ts`, donde alguien irá a «arreglar» la duplicación.
- Los trabajos cumplidos se tiran y **los fallidos se guardan**. Un fallido es información; un cumplido solo ocupa memoria de Redis.
- Hay dos sitios donde mirar un trabajo: Redis y la tabla `adhoc_task`. Es deliberado y ya estaba en `modelo-datos.md`: Redis reparte, Postgres demuestra que se pidió.
- Si algún día Redis resulta ser un lastre operativo, la alternativa que ADR-0011 dejó abierta —colas en Postgres con `SKIP LOCKED`— obliga a cambiar `queue.service.ts`, no a quien encola.
- **El planificador en UTC**, sin zona configurable. Ver [P-18](../../00-contexto.md).

## Alternativas consideradas

- **Cola a mano sobre ioredis.** Una dependencia menos a cambio de reimplementar reclamación atómica, plazos de visibilidad y recuperación de atascados. Es trabajo de semanas cuyo valor es cero: nadie va a usar nuestra cola más que nosotros.
- **Trabajos repetibles de BullMQ para el calendario.** Descartado arriba.
- **Analizador de cron propio.** Tentador por ser lógica pura y fácil de probar. Descartado: la aritmética de calendario tiene trampas que solo aparecen en producción y una vez al año.
- **`pg-boss` (colas en Postgres).** Elimina el riesgo de perder trabajos si cae Redis y da durabilidad transaccional. Choca con ADR-0011, que ya eligió Redis, y cambiarlo exigiría revisar también sesiones y caché. Queda anotado como la salida si Redis da problemas.
