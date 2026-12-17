# Entorno de desarrollo

## Requisitos

| Herramienta | Versión |
|---|---|
| Node | 22 o superior (`.nvmrc` fija 22; el equipo de desarrollo actual usa 24) |
| pnpm | 10+ (`packageManager` fija la versión exacta) |
| Docker Desktop | Para Postgres, Redis y ClamAV |

## Puesta en marcha

```powershell
pnpm install
```

```powershell
Copy-Item .env.example .env
```

```powershell
docker compose up -d db cache av
```

| Servicio | Imagen | Puerto | Variable para moverlo |
|---|---|---|---|
| `db` | `postgres:16-alpine` | 5432 | `DB_PORT` |
| `cache` | `redis:7-alpine` | 6379 | `REDIS_PORT` |
| `av` | `clamav/clamav:1.4` | 3310 | `CLAMAV_PORT` |

`av` tarda varios minutos la primera vez: descarga las firmas antes de
declararse sano. `db` y `cache` están listos en segundos, y la aplicación
arranca sin `av`.

```powershell
pnpm db:migrate
```

```powershell
pnpm db:seed
```

```powershell
pnpm dev
```

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Nuxt en desarrollo |
| `pnpm dev:worker` | Workers en desarrollo |
| `pnpm build` | Compila para producción |
| `pnpm lint` | ESLint + Stylelint |
| `pnpm format` | Prettier sobre todo el repositorio |
| `pnpm format:check` | Prettier en modo comprobación (lo que corre CI) |
| `pnpm typecheck` | `vue-tsc` |
| `pnpm test` | Unitarias y de API (Vitest) |
| `pnpm test:e2e` | Playwright |
| `pnpm test:a11y` | axe sobre las pantallas clave (proyecto `a11y` de Playwright) |
| `pnpm verify` | Todo lo que exige CI |
| `pnpm db:migrate` | Aplica migraciones |
| `pnpm db:seed` | Datos de ejemplo |
| `pnpm db:studio` | Prisma Studio |
| `pnpm ui:dev` | Catálogo de componentes (lo crea T-031) |
| `pnpm gen:module <tipo>-<nombre>` | Esqueleto de módulo (lo crea T-017) |

## Variables de entorno

Todas se validan al arrancar; si falta una obligatoria, el proceso no levanta.

| Variable | Obligatoria | Para qué |
|---|---|---|
| `DATABASE_URL` | sí | Postgres |
| `REDIS_URL` | sí | Sesiones, caché, colas |
| `APP_URL` | sí | URL pública, usada en enlaces y en el callback de OAuth |
| `SESSION_SECRET` | sí | Firma de cookie |
| `GOOGLE_CLIENT_ID` | sí | OAuth |
| `GOOGLE_CLIENT_SECRET` | sí | OAuth |
| `AUTH_ALLOWED_DOMAINS` | sí | Dominios institucionales, separados por coma |
| `BOOTSTRAP_ADMIN_EMAIL` | sí | Primer administrador |
| `SRH_BASE_URL` | sí | Sistema SRH |
| `SRH_TOKEN` | sí | Autorización ante SRH |
| `FILE_STORAGE_DRIVER` | no | `local` (por defecto) o `s3` |
| `FILE_STORAGE_PATH` | no | Ruta cuando el driver es `local` |
| `S3_*` | no | Cuando el driver es `s3` |
| `SMTP_URL` | sí | Correo saliente |
| `MAIL_FROM` | sí | Remitente |
| `CLAMAV_HOST` / `CLAMAV_PORT` | no | Antivirus |
| `LOG_LEVEL` | no | `info` por defecto |

**Ningún secreto se versiona.** `.env` está en `.gitignore`; `.env.example` lleva solo nombres y valores de ejemplo.

## Autenticación en desarrollo

Pedir credenciales de Google a cada persona que desarrolle es un estorbo. En desarrollo y en pruebas se admite un proveedor de identidad simulado, activado por `AUTH_DEV_PROVIDER=true`, que **el arranque rechaza si `NODE_ENV=production`**.

## Comprobación del tipado

El tipado no se comprueba con un solo `tsc`: Nuxt 4 genera un `tsconfig` por
ámbito (app, servidor, configuración) con rutas distintas, y el código que no
pasa por Nuxt —`core/`, `worker/`, `scripts/`, `tests/`— necesita el suyo,
`tsconfig.tools.json`. `pnpm typecheck` los recorre los cuatro.

## Diferencias conocidas del entorno

- `vue-tsc` avisa de que no encuentra `vue-router/volar/sfc-route-blocks`. Es un
  desajuste entre Nuxt 4.7 y `vue-router` 4.6, que retiró ese subcamino. Es
  ruido: no afecta al resultado de la comprobación.

## Pruebas y base de datos

`pnpm test` ejecuta los dos conjuntos, y el de API va contra **PostgreSQL de
verdad**: hay que tener `docker compose up -d db` antes, y haber aplicado las
migraciones. Por lo mismo, `pnpm verify` —que incluye `pnpm test`— necesita
Docker levantado.

| Comando | Necesita Docker |
|---|---|
| `pnpm test:unit` | no |
| `pnpm test:api` | sí (`db`) |
| `pnpm test:e2e` | sí (`db`), y levanta el servidor de desarrollo por su cuenta |
| `pnpm verify` | sí |

Es deliberado: simular Prisma probaría el simulacro, no el sistema. Quien
quiera la comprobación rápida sin Docker tiene `pnpm test:unit`.

## Sondas

| Ruta | Qué contesta |
|---|---|
| `/api/healthz` | Si el proceso vive. No mira dependencias: que Postgres se caiga no es motivo para reiniciar el contenedor web. |
| `/api/readyz` | Si puede atender tráfico. Comprueba Postgres y Redis y devuelve 503 si alguno falla, con la latencia de cada uno. |
