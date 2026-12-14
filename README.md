# aula-nuxt

LMS propio, equivalente funcional de Moodle, con Nuxt + TypeScript, PostgreSQL + Prisma, Google OAuth y Carbon Design System.

**Estado:** fase 0 — documentación y decisiones. El código aún no existe; lo crea la tarea T-010.

## Empieza por aquí

| Si eres… | Lee |
|---|---|
| Persona o agente que va a desarrollar | [`AGENTS.md`](AGENTS.md) |
| Alguien que quiere entender el proyecto | [`docs/00-contexto.md`](docs/00-contexto.md) |
| Alguien que busca qué hacer ahora | [`docs/plan/TASKS.md`](docs/plan/TASKS.md) |

## En una tabla

| | |
|---|---|
| **Referencia funcional** | Moodle 6.0dev — se usa como referencia, no se copia su código |
| **Stack** | Nuxt 4 + Nitro · PostgreSQL 16 + Prisma · Redis · Carbon · TypeScript estricto |
| **Autenticación** | Google OAuth exclusivo; sin contraseñas |
| **Despliegue** | Monolito Nitro + workers, en contenedores, sobre servidor propio |
| **Extensibilidad** | Módulos activables y desactivables, como los plugins de Moodle |
| **Accesibilidad** | WCAG 2.1 AA |
| **Metodología** | SWEBOK v4, con trazabilidad REQ → ADR → tarea → prueba |

## Documentación

[Requisitos](docs/01-requirements/) · [Arquitectura](docs/02-architecture/) · [Construcción](docs/03-construction/) · [Pruebas](docs/04-testing/) · [Operaciones](docs/05-operations/) · [Configuración](docs/06-config/) · [Gestión](docs/07-management/)
