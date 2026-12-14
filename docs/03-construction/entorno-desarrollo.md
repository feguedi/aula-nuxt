# Entorno de desarrollo

> El proyecto aún no está inicializado: la tarea **T-010** crea el esqueleto. Este documento describe el objetivo y se actualiza al completarla.

## Requisitos

| Herramienta | Versión |
|---|---|
| Node | 22 LTS (fijada en `.nvmrc`) |
| pnpm | 9+ |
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
| `pnpm typecheck` | `vue-tsc` |
| `pnpm test` | Unitarias y de API (Vitest) |
| `pnpm test:e2e` | Playwright |
| `pnpm test:a11y` | axe sobre las pantallas clave |
| `pnpm verify` | Todo lo que exige CI |
| `pnpm db:migrate` | Aplica migraciones |
| `pnpm db:seed` | Datos de ejemplo |
| `pnpm db:studio` | Prisma Studio |
| `pnpm ui:dev` | Catálogo de componentes |
| `pnpm gen:module <tipo>-<nombre>` | Esqueleto de módulo |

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
