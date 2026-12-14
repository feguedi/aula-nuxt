# Observabilidad

## Registros

- Formato JSON, una línea por evento.
- Campos obligatorios: `timestamp`, `level`, `requestId`, `userId` (si hay sesión), `route`, `durationMs`, `message`.
- **Nunca** se registran: tokens, cookies de sesión, el token de SRH, contenido de archivos, ni datos personales más allá del identificador de usuario.
- Niveles: `error` (algo se rompió), `warn` (algo degradado), `info` (hitos de negocio), `debug` (solo en desarrollo).

## Métricas

| Métrica | Alerta si |
|---|---|
| Latencia p95 de la API | > 500 ms durante 5 minutos |
| Tasa de respuestas 5xx | > 1 % durante 5 minutos |
| Profundidad de cola | > 1000 o creciendo durante 15 minutos |
| Trabajos en la cola de fallidos | > 0 |
| Tareas programadas atrasadas | Alguna con más de un ciclo de retraso |
| Conexiones a Postgres | > 80 % del máximo |
| Memoria de Redis | > 80 % |
| Espacio de archivos | > 85 % |
| Errores de SRH en el alta | Cualquiera |
| Detecciones de antivirus | Cualquiera |

## Comprobaciones de salud

| Ruta | Qué comprueba |
|---|---|
| `/healthz` | El proceso responde |
| `/readyz` | Postgres y Redis alcanzables, migraciones al día |

## Trazas

Instrumentación con OpenTelemetry desde el principio, aunque al inicio solo se exporte a los registros. La traza cubre: petición HTTP → servicio → consulta → trabajo encolado.
