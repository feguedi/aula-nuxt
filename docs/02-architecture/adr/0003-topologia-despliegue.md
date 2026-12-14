# ADR-0003 — Topología de despliegue: monolito Nitro con workers independientes

- **Estado:** Aceptado
- **Fecha:** 2026-12-14

## Contexto

El sistema debe ser escalable y fácil de alojar en un servidor propio. Moodle es un monolito PHP con un cron externo; su mayor problema operativo es que el trabajo pesado (correo, recálculos, indexación, copias) compite con las peticiones de usuario.

## Decisión

**Un solo código base, dos formas de arrancarlo.**

- **Proceso web:** Nuxt sobre Nitro. SSR de la interfaz y API REST en `server/`. Sin estado en memoria, replicable tras un balanceador.
- **Procesos worker:** el mismo código base arrancado en modo worker. Consumen las colas de Redis y ejecutan el planificador. Escalan de forma independiente y se pueden especializar por cola (correo, calificaciones, archivos, indexación).
- **Infraestructura:** PostgreSQL, Redis, almacenamiento de archivos (disco o compatible con S3), SMTP, ClamAV.

El planificador vive en los workers, con bloqueo distribuido en Redis para que una tarea programada se ejecute exactamente una vez aunque haya varias réplicas.

**Ninguna petición web hace trabajo que pueda tardar más de un segundo**: lo encola.

## Alternativas consideradas

- **Monolito puro sin workers.** Más simple, pero un envío masivo de correos o un recálculo de calificaciones degrada la navegación de todos.
- **Backend separado (Nest/Hono) + Nuxt solo UI.** Permite escalar API e interfaz por separado, a cambio de duplicar despliegue, autenticación y tipos, y de perder la comodidad de compartir tipos directamente. No compensa para un solo equipo.
- **Microservicios por módulo.** Desproporcionado: el dominio está fuertemente acoplado por el libro de calificaciones y los permisos.

## Consecuencias

- Un único artefacto de contenedor sirve para web y para worker; cambia el comando de arranque.
- Toda tarea de larga duración se diseña como trabajo encolado idempotente desde el primer día.
- El despliegue mínimo son cinco contenedores: web, worker, Postgres, Redis, ClamAV. Documentado en [despliegue.md](../../05-operations/despliegue.md).
- Hay que vigilar la salud de las colas como se vigila la del servidor web.
