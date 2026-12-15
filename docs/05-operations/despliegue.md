# Despliegue

Implementa [ADR-0003](../02-architecture/adr/0003-topologia-despliegue.md).

## Topología mínima

![O-01 — Topología de despliegue en servidor propio.](../assets/diagramas/o-01-topologia-de-despliegue.png)

```
            ┌──────────────┐
  Internet ─│ Proxy inverso│ TLS, cabeceras, límite de frecuencia
            └──────┬───────┘
                   │
            ┌──────▼───────┐        ┌──────────────┐
            │  web  (×N)   │        │ worker (×M)  │
            └──┬────┬───┬──┘        └──┬────┬───┬──┘
               │    │   │              │    │   │
         ┌─────▼─┐ ┌▼───▼──┐ ┌─────────▼┐ ┌─▼──────┐
         │Postgres│ │ Redis │ │ archivos │ │ ClamAV │
         └────────┘ └───────┘ └──────────┘ └────────┘
                                                 │
                                           ┌─────▼─────┐
                                           │   SMTP    │
                                           └───────────┘
```

`web` y `worker` salen **de la misma imagen**; cambia el comando (`node .output/server/index.mjs` frente a `node .output/worker/index.mjs`).

## `docker compose` de referencia

| Servicio | Imagen | Notas |
|---|---|---|
| `web` | propia | `PORT=3000`, réplicas tras el proxy |
| `worker` | propia | Sin puerto expuesto |
| `db` | `postgres:16-alpine` | Volumen persistente, `pg_dump` programado |
| `cache` | `redis:7-alpine` | AOF activado; `noeviction` en la base de colas |
| `av` | `clamav/clamav` | Actualización de firmas programada |
| `proxy` | Caddy o Nginx | TLS y cabeceras de seguridad |

## Dimensionamiento inicial

> Provisional hasta cerrar la pregunta abierta P-07 (volumen esperado).

| Componente | Punto de partida |
|---|---|
| `web` | 2 réplicas, 1 vCPU y 1 GB cada una |
| `worker` | 2 réplicas, 1 vCPU y 1 GB cada una |
| Postgres | 4 vCPU, 8 GB, almacenamiento SSD con crecimiento previsto |
| Redis | 1 GB, con persistencia |
| Archivos | Según volumen; empieza en disco y se migra a S3 si crece |

## Puesta en marcha

1. Crear credenciales de OAuth en Google Cloud con el URI de retorno `https://<dominio>/auth/google/callback`.
2. Rellenar las variables de entorno (ver [entorno-desarrollo.md](../03-construction/entorno-desarrollo.md)).
3. `docker compose up -d db cache av`
4. `docker compose run --rm web pnpm db:migrate`
5. `docker compose up -d web worker proxy`
6. Entrar con el correo de `BOOTSTRAP_ADMIN_EMAIL`: recibe el rol de administrador.

## Actualizaciones

1. Construir y etiquetar la imagen nueva.
2. Poner el sitio en modo mantenimiento si la migración no es compatible hacia atrás.
3. Aplicar migraciones.
4. Desplegar `worker`, luego `web`, de forma escalonada.
5. Quitar el modo mantenimiento y comprobar `/healthz` y el estado de las colas.

Las migraciones deben ser compatibles hacia atrás siempre que se pueda (añadir columna, rellenar, luego dejar de usar la vieja), para poder desplegar sin cerrar el sitio.

## Respaldos

| Qué | Cómo | Frecuencia | Retención |
|---|---|---|---|
| Postgres | `pg_dump` comprimido, más archivado continuo del registro de transacciones | Diario + continuo | 30 días |
| Archivos | Sincronización incremental | Diario | 30 días |
| Redis | No se respalda: es reconstruible, salvo las colas en vuelo | — | — |

**Un respaldo que no se ha restaurado nunca no es un respaldo.** La prueba de restauración es trimestral y está en [runbooks.md](runbooks.md).
