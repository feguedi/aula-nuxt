# Estructura del repositorio

Monorepo con pnpm workspaces.

```
aula-nuxt/
├── app/                      Interfaz (Nuxt): páginas, layouts, composables
├── server/                   Nitro: api/, services/, repositories/, middleware/, plugins/
├── core/                     @aula/core — contrato público para módulos
├── modules/                  Un módulo por carpeta (ver sistema-de-plugins.md)
├── packages/
│   ├── tokens/               @aula/tokens
│   ├── ui/                   @aula/ui
│   └── config/               configuraciones compartidas de lint, ts, prettier
├── prisma/                   esquema y migraciones del núcleo
├── worker/                   punto de entrada en modo worker
├── tests/
│   ├── e2e/                  Playwright
│   └── fixtures/             datos de prueba y sembrado
├── docs/                     esta documentación
├── scripts/                  utilidades de desarrollo y operación
├── compose.yaml              infraestructura local (db, cache, av)
├── docker/                   Dockerfile de la aplicación
└── .github/workflows/        CI
```

## Dónde va qué

| Si vas a escribir… | Va en… |
|---|---|
| Una pantalla | `app/pages/` o `modules/<m>/app/pages/` |
| Un componente reutilizable de interfaz | `packages/ui/src/components/` |
| Un componente de una sola pantalla | junto a esa pantalla |
| Una regla de negocio | `server/services/` o `modules/<m>/server/services/` |
| Una consulta | `server/repositories/` |
| Un endpoint | `server/api/` o `modules/<m>/server/api/` |
| Algo que un módulo necesite del núcleo | `core/` — y se vuelve contrato público |
| Un valor de color o espacio | `packages/tokens/` y en ningún otro sitio |

## Alias

| Alias | Apunta a |
|---|---|
| `@aula/core` | `core/` |
| `@aula/ui` | `packages/ui/src` |
| `@aula/tokens` | `packages/tokens/dist` |
| `~~/server` | `server/` |

Importar con rutas relativas que salgan del paquete (`../../../core`) está prohibido por lint.

## Una desviación deliberada

El `compose.yaml` de la infraestructura local está en la **raíz**, no en
`docker/`. Así `docker compose up -d db cache av` funciona tal como lo
documenta [`entorno-desarrollo.md`](entorno-desarrollo.md), sin arrastrar un
`-f docker/compose.yml` en cada invocación. `docker/` guarda el `Dockerfile`
de la imagen de la aplicación.
