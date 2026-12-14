# ADR-0011 — Redis para sesiones, caché y colas

- **Estado:** Aceptado
- **Fecha:** 2026-12-14

## Decisión

Una sola pieza de infraestructura, Redis, con tres usos y **espacios de claves separados**:

| Uso | Prefijo | Notas |
|---|---|---|
| Sesiones | `sess:` | Dato opaco en la cookie; caducidad por inactividad y absoluta |
| Caché | `cache:` | Definiciones nombradas con TTL propio e invalidación por evento |
| Colas | `queue:` | Trabajos diferidos y bloqueos del planificador |

- La caché **nunca** es fuente de verdad: todo lo cacheado se puede reconstruir desde Postgres.
- Dos niveles: memoria del proceso para lo inmutable dentro de una petición, y Redis para lo compartido entre réplicas.
- Invalidación **por evento**, no solo por tiempo, en los datos sensibles a permisos.
- El cliente de colas usa Redis persistente; si se pierde Redis se pierden los trabajos encolados, por lo que todo trabajo crítico deja rastro previo en Postgres y es idempotente.

## Alternativas consideradas

- **Colas en Postgres (`SKIP LOCKED`).** Una pieza menos que operar y durabilidad transaccional, a cambio de peor rendimiento en volumen alto y de carga adicional sobre la base de datos. Se reconsiderará si Redis resulta ser un lastre operativo.
- **Sesiones en JWT sin estado.** Imposible invalidar al instante, que es requisito (REQ-007).

## Consecuencias

- Redis es una dependencia de producción, no un lujo opcional: sin él no hay sesiones.
- Hay que monitorizar memoria, política de desalojo (`noeviction` en la base de datos de colas) y profundidad de cola.
