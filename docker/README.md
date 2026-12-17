# Imágenes

El `Dockerfile` de la aplicación —web y worker desde la misma imagen, según
[ADR-0003](../docs/02-architecture/adr/0003-topologia-despliegue.md)— lo crea
**T-096**.

La infraestructura local (PostgreSQL, Redis, ClamAV) está en el
[`compose.yaml`](../compose.yaml) de la raíz, para que
`docker compose up -d db cache av` funcione sin indicar el archivo.
