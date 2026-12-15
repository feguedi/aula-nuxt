# ADR-0013 — Motor de preguntas: intentos como registro de pasos

![F-04 — El modelo de pasos en el tiempo.](../../assets/diagramas/f-04-pasos-motor-preguntas.png)

- **Estado:** Aceptado
- **Fecha:** 2026-12-14

## Contexto

Una pregunta dentro de un intento no tiene un estado, tiene una **historia**: se muestra, se responde, se cambia la respuesta, se envía, se califica automáticamente, se recalifica porque la pregunta estaba mal, se comenta a mano. Y hay que poder responder después, meses más tarde, a preguntas incómodas: ¿qué vio exactamente este estudiante? ¿qué respondió? ¿por qué sacó esta nota? ¿cambia algo si corrijo la pregunta?

La salida ingenua —una fila por respuesta, que se actualiza— no puede contestar ninguna de esas preguntas. Y es la que casi todo el mundo escribe primero.

## Decisión

El estado de una pregunta en un intento **se deriva de una secuencia de pasos inmutables**, no se almacena.

- `question_usage` agrupa las preguntas de un intento. Lo crea quien usa el motor (el Cuestionario crea uno por intento).
- `question_attempt` es una pregunta dentro de ese uso, con su posición, su comportamiento, su variante y su nota máxima.
- `question_attempt_step` es **cada interacción**: número de secuencia, estado resultante, fracción obtenida, quién y cuándo.
- `question_attempt_step_data` guarda los datos de ese paso como pares nombre/valor, validados por un esquema que aporta el tipo de pregunta.

El estado actual es el del último paso. Recalificar **no modifica nada**: añade pasos.

Se adopta el modelo conceptual del motor de preguntas de Moodle porque está bien resuelto y porque el dominio es el mismo; lo que se escribe es propio, y se simplifican las partes que arrastran compatibilidad.

## Por qué pares nombre/valor aquí, si están prohibidos en el resto

Es la excepción, y conviene que esté razonada por escrito, porque contradice la regla de [modelo-datos.md](../modelo-datos.md) («`jsonb` para configuración, tablas para datos consultables»).

La forma de una respuesta la define el **tipo de pregunta**, que es un plugin. Una opción múltiple guarda la opción elegida; una de emparejamiento, un mapa de parejas; una de ensayo, texto y adjuntos. El núcleo no puede tener columnas para algo que no conoce, y una tabla por tipo de pregunta rompería la posibilidad de recorrer un intento sin saber de qué tipos está hecho.

La mitigación es que **el tipo de pregunta declara el esquema de sus datos de paso**, así que los pares se validan al escribirse y se tipan al leerse. No es un saco sin forma: es un registro polimórfico con contrato.

## Alternativas consideradas

- **Una fila por respuesta, actualizada en cada cambio.** Simple hasta la primera recalificación, y entonces no hay forma de saber qué pasó. Imposible de auditar. Descartada.
- **Registro de eventos del núcleo en lugar de pasos propios.** Tentador, pero el registro es para auditoría y puede caducar; aquí los pasos **son** el dato, no su rastro.
- **Una tabla de respuestas por tipo de pregunta.** Tipado perfecto, a cambio de que el motor no pueda operar sobre un intento sin conocer todos los tipos. Rompe la extensibilidad, que es el motivo de que el banco sea un subsistema.
- **Todo el intento en un `jsonb`.** Escribe rápido y consulta fatal: ningún informe por pregunta sería viable.

## Consecuencias

- Los intentos **crecen**: un cuestionario de 50 preguntas con varias interacciones por pregunta genera miles de filas de pasos. Hay que indexar por `(attempt_id, sequence_number)` y prever archivado de cursos antiguos.
- La reconstrucción es un recorrido, no una lectura: se cachea el estado derivado por intento, con invalidación al añadir un paso.
- Recalificar es seguro por construcción, y es lo que hace viable REQ-257.
- Los informes por pregunta consultan el último paso de cada `question_attempt`, no toda la historia; hace falta un índice que lo haga barato.
- Quien implemente un tipo de pregunta **debe** declarar el esquema de sus datos de paso. Sin eso, su tipo no se registra.
