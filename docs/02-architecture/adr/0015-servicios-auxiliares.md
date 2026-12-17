# ADR-0015 — Servicios auxiliares en contenedor

- **Estado:** Aceptado
- **Fecha:** 2026-12-17
- **Relacionado con:** ADR-0003 (topología), ADR-0009 (archivos), ADR-0011 (colas)

## Contexto

Moodle resuelve dentro del mismo proceso PHP cosas que en Node son hostiles al bucle de eventos: analizar un archivo con antivirus, convertir un documento a PDF para previsualizarlo, recibir y digerir una subida de 200 MB. PHP se lo permite porque cada petición vive en su propio intérprete y muere con él; Node no, y un bucle síncrono largo bloquea a todo el mundo (ver [D-03](../diferencias-php-node.md)).

`worker_threads` existe en Node y mueve el cálculo fuera del hilo principal, pero sigue dentro del mismo proceso: comparte memoria, comparte límites y comparte caída. Para trabajo que depende de binarios externos (ClamAV, LibreOffice) no aporta nada.

## Decisión

El trabajo pesado o dependiente de binarios externos vive en **servicios auxiliares**: contenedores propios, con su propia imagen y su propio ciclo de vida, a los que el servidor y los workers hablan por HTTP interno o por socket.

| Servicio | Resuelve | Cómo se habla con él | Estado |
|---|---|---|---|
| **Antivirus** | análisis de subidas | socket de `clamd` desde un worker | contenedor `av` ya en `compose.yaml` (T-011); se usa en T-016 |
| **Almacén de objetos** | recibir, guardar y servir los bytes sin pasar por el hilo principal | API compatible con S3 | previsto en ADR-0009; se concreta en T-016 |
| **Conversión de documentos** | vista previa de entregas (DOCX, XLSX, PPTX, ODT → PDF) | API HTTP interna sobre LibreOffice en modo sin interfaz | fuera del MVP; ver D-10 |

Reglas comunes a los tres:

- **No se exponen a Internet.** Solo son alcanzables desde la red interna de la aplicación.
- **Nadie les confía la autorización.** El permiso se comprueba antes de llamarlos, en la capa de servicio, como manda la regla 4 de `AGENTS.md`. Un servicio auxiliar recibe bytes y devuelve bytes; no sabe de personas ni de cursos.
- **Toda llamada tiene tiempo máximo y reintento acotado**, y la invoca un worker, nunca una petición web.
- **Su caída degrada, no derriba.** Sin antivirus, las subidas se rechazan con un mensaje claro (nunca se aceptan sin analizar). Sin conversor, la entrega se descarga en lugar de previsualizarse.
- Cada uno declara su propia sonda de salud y entra en `/api/readyz` solo si la funcionalidad que sostiene es obligatoria. El antivirus lo es; el conversor no.

## Alternativas consideradas

- **`worker_threads` dentro del proceso de Nitro.** Útil para cálculo propio en JavaScript (agregar un libro de calificaciones grande), inútil para binarios externos, y comparte el destino del proceso. Se reserva para ese caso concreto, no como respuesta general.
- **Invocar los binarios con `child_process` desde el servidor.** Mete ClamAV y LibreOffice en la imagen de la aplicación, la engorda, y acopla la actualización del LMS a la de un conversor de documentos.
- **Un servicio externo de conversión (SaaS).** Mandaría entregas de estudiantes a un tercero. Descartado por privacidad.

## Consecuencias

- La topología de ADR-0003 deja de ser «web + workers» y pasa a ser «web + workers + auxiliares». El despliegue y los runbooks de operación lo recogen en la fase 8.
- Son más piezas que mantener, actualizar y vigilar. Es el coste aceptado a cambio de que ninguna de ellas pueda bloquear el bucle de eventos.
- Cada servicio auxiliar es sustituible: lo que se fija es el contrato, no la implementación. Se puede cambiar LibreOffice por otro conversor sin tocar el LMS.
