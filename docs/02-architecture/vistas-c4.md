# Vistas de arquitectura (C4)

## Nivel 1 — Contexto

![A-01 — Contexto del sistema: quién usa aula-nuxt y con qué sistemas externos habla.](../assets/diagramas/a-01-contexto-del-sistema.png)

```
                       ┌──────────────────┐
                       │  Google Identity │  identidad (OIDC)
                       └────────┬─────────┘
                                │
  Estudiante ─┐                 │
  Docente    ─┼──► ┌────────────▼─────────────┐ ──► ┌──────────┐
  Gestor     ─┤    │        aula-nuxt         │     │   SRH    │ datos de persona
  Admin      ─┘    │   (LMS institucional)    │ ◄── └──────────┘
                   └───┬──────────┬───────┬───┘
                       │          │       │
                  ┌────▼───┐ ┌────▼──┐ ┌──▼────┐
                  │Postgres│ │ Redis │ │ SMTP  │
                  └────────┘ └───────┘ └───────┘
```

| Sistema externo | Para qué | Documento |
|---|---|---|
| Google Identity | Único proveedor de identidad | [ADR-0005](adr/0005-autenticacion-google-oauth.md) |
| SRH | Datos institucionales de persona en el alta | [ADR-0010](adr/0010-integracion-srh.md) |
| SMTP | Correo saliente | [despliegue.md](../05-operations/despliegue.md) |
| ClamAV | Análisis de subidas | [ADR-0009](adr/0009-almacenamiento-archivos.md) |

## Nivel 2 — Contenedores

![A-02 — Contenedores: `web` y `worker` salen de la misma imagen; cambia el comando de arranque.](../assets/diagramas/a-02-contenedores.png)

| Contenedor | Tecnología | Responsabilidad | Escala |
|---|---|---|---|
| **web** | Nuxt 4 + Nitro (Node 22) | SSR de la interfaz y API REST | Horizontal, sin estado |
| **worker** | El mismo código base, modo worker | Colas y planificador | Horizontal, por cola |
| **db** | PostgreSQL 16 | Fuente de verdad | Vertical + réplicas de lectura si hace falta |
| **cache** | Redis 7 | Sesiones, caché, colas | 1 instancia, con persistencia |
| **files** | Disco o S3 | Contenido de archivos por hash | Según backend |
| **av** | ClamAV | Análisis de subidas | Horizontal |

Ambos contenedores de aplicación se construyen desde **la misma imagen**; cambia el comando de arranque.

## Nivel 3 — Componentes dentro de `web`

![A-03 — Componentes dentro de `web` y la regla de dependencias entre capas.](../assets/diagramas/a-03-componentes-web.png)

```
 app/                   Interfaz: páginas, layouts, composables     ← solo importa @aula/ui
 ├─ pages/              Rutas de la aplicación
 └─ composables/        Estado de cliente, llamadas a la API tipadas

 server/
 ├─ api/                Controladores HTTP: validan entrada, llaman a servicios
 ├─ services/           ◄── LÓGICA DE NEGOCIO Y AUTORIZACIÓN
 ├─ repositories/       Acceso a datos (Prisma y SQL tipado)
 ├─ middleware/         Sesión, identificador de petición, cabeceras de seguridad
 └─ plugins/            Arranque: descubrimiento de módulos, contenedor de servicios

 core/                  @aula/core — contrato público para los módulos
 ├─ auth/               Sesión e identidad
 ├─ access/             Contextos, roles, capacidades, can()
 ├─ files/              API de archivos
 ├─ grades/             Libro de calificaciones
 ├─ events/             Bus de eventos y catálogo
 ├─ tasks/              Planificador y colas
 ├─ i18n/               Catálogos de cadenas
 └─ plugins/            Registro y ciclo de vida de módulos

 modules/               Un módulo por carpeta, autocontenido
 ├─ mod-assign/
 ├─ mod-forum/
 ├─ enrol-self/
 └─ format-topics/

 packages/
 ├─ tokens/             @aula/tokens — variables CSS
 └─ ui/                 @aula/ui — componentes Vue
```

### Flujo de una petición

![A-04 — Flujo de una petición: validación en el límite y autorización en el servicio.](../assets/diagramas/a-04-flujo-peticion.png)

```
Petición
  → middleware: identificador de petición, sesión, cabeceras
  → controlador en server/api: valida entrada con esquema
  → servicio: resuelve contexto → can(usuario, capacidad, contexto) → regla de negocio
  → repositorio: Prisma / SQL
  → el servicio emite evento
  → respuesta tipada
```

**Dónde falla esto si se hace mal:** si la comprobación de capacidad se escribe en el controlador, cualquier otro punto de entrada (una tarea, otro servicio, un módulo) la salta. Por eso vive en el servicio.

## Nivel 3 — Componentes dentro de `worker`

```
 scheduler    lee las tareas programadas declaradas, toma bloqueo en Redis, encola
 consumers    uno por cola: mail, grades, files, search, av, notifications
 runtime      el mismo contenedor de servicios que web, sin HTTP
```

Un worker tiene exactamente los mismos servicios y las mismas comprobaciones que el proceso web: nada se salta la autorización por venir de una cola.
