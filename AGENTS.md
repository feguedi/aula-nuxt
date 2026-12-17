# AGENTS.md — aula-nuxt

LMS propio, equivalente funcional de Moodle, construido con Nuxt + TypeScript, PostgreSQL + Prisma, Google OAuth y el sistema de diseño Carbon.
**Este archivo es el punto de entrada para cualquier persona o agente de IA. Léelo completo antes de actuar.**

## Qué es este proyecto

- **Referencia funcional:** Moodle 6.0dev. Copia local en `C:\Users\efernandez\Dev\moodle` (el código vive bajo `public/`). Repositorio público: https://github.com/moodle/moodle
- **No se copia código.** Moodle es GPLv3; se lee para entender comportamiento y se escribe con palabras propias → [ADR-0001](docs/02-architecture/adr/0001-alcance-y-licencia.md).
- **Stack:** Nuxt 4 + Nitro (Node 22), PostgreSQL 16 + Prisma, Redis, Carbon Design System, TypeScript estricto.
- **Autenticación:** Google OAuth, y solo Google OAuth. No hay contraseñas en el sistema.
- **Metodología:** SWEBOK v4, con trazabilidad `REQ → ADR → T-xxx → prueba`.

## Por dónde empezar

1. [`docs/00-contexto.md`](docs/00-contexto.md) — de dónde viene todo y qué está decidido.
2. [`docs/01-requirements/mvp.md`](docs/01-requirements/mvp.md) — qué hay que construir primero.
3. [`docs/07-management/plan-por-fases.md`](docs/07-management/plan-por-fases.md) — en qué orden.
4. [`docs/plan/TASKS.md`](docs/plan/TASKS.md) — la tarea concreta.

## Mapa del repositorio

| Ruta | Área SWEBOK | Contenido |
|---|---|---|
| `docs/00-contexto.md` | — | Origen, decisiones, preguntas abiertas |
| `docs/01-requirements/` | Requisitos | Inventario de Moodle, MVP, REQ, proceso para documentar módulos |
| `docs/02-architecture/` | Arquitectura y diseño | Vistas C4, modelo de datos, sistema de plugins, API, diferencias PHP/Node, ADRs |
| `docs/03-construction/` | Construcción | Estructura, convenciones, flujo de trabajo, entorno |
| `docs/04-testing/` | Pruebas | Estrategia y matriz de trazabilidad |
| `docs/05-operations/` | Operaciones | Despliegue, entornos, verificación y entrega, observabilidad, runbooks |
| `docs/06-config/` | Gestión de configuración | Versionado y changelog |
| `docs/07-management/` | Gestión, calidad, seguridad, economía | Plan, DoD, riesgos, modelo de amenazas, métricas, estimación |
| `docs/plan/` | Gestión | `TASKS.md` y plantilla |
| `docs/logs/` | Gestión de configuración | Una ficha por versión: tareas, cambios y observaciones |
| `docs/08-connections/` | Requisitos | Contratos de los sistemas externos: SRH y Academic |
| `docs/assets/diagramas/` | — | Todos los diagramas en PNG, con su catálogo y el enlace al archivo de Figma |

> El esqueleto existe desde **T-010**. Su estructura es la de [`estructura-repo.md`](docs/03-construction/estructura-repo.md).

## Las reglas que no se negocian

1. **No se copia código de Moodle.** Ni plantillas, ni cadenas, ni SQL, ni comentarios.
2. **Dependencia descendente en la interfaz:** app → `@aula/ui` → `@aula/tokens`. La app nunca importa de Carbon ni escribe valores de estilo.
3. **El núcleo no conoce los módulos.** Los módulos conocen el núcleo por un contrato público, y no se conocen entre sí.
4. **La autorización vive en la capa de servicio**, sobre el contexto correcto. Nunca solo en el controlador, nunca solo en la interfaz.
5. **Toda entrada externa se valida en el límite** con un esquema que también es el tipo.
6. **Ninguna petición web hace trabajo largo:** lo encola.
7. **No hay contraseñas.** Añadir un campo de contraseña al esquema es un error, no una funcionalidad.
8. **Nada de `any` ni `@ts-ignore`.**
9. **No se inventan requisitos.** Lo que falte va a "Preguntas abiertas" de [`docs/00-contexto.md`](docs/00-contexto.md), y se continúa con una suposición explícita y registrada.
10. **Idioma:** documentación, comentarios y cadenas de interfaz en español; identificadores, nombres de archivo y commits en inglés.
11. **Accesibilidad WCAG 2.1 AA** como requisito, no como mejora posterior.
12. **Los diagramas se dibujan en Figma**, se exportan a PNG a `docs/assets/diagramas/` y se enlazan desde el Markdown. No se usa Mermaid.

## Cómo trabajar

1. Toma una tarea `todo` de [`docs/plan/TASKS.md`](docs/plan/TASKS.md) cuyas dependencias estén `done`.
2. Ponla en `doing` y crea la rama `feat/T-xxx-slug`.
3. Cumple sus criterios de aceptación y el [Definition of Done](docs/07-management/definition-of-done.md).
4. Actualiza: estado a `done`, [`traceability.md`](docs/04-testing/traceability.md) y `CHANGELOG.md`.
5. Toda decisión estructural nueva → un ADR en `docs/02-architecture/adr/`.
6. Sube la versión en `package.json` y deja su ficha en [`docs/logs/`](docs/logs/README.md): patch por commit intermedio, minor al cerrar una tarea, con etiqueta `vX.Y.0` solo en las minor.
7. Si Node no puede cumplir algo que Moodle cumple con PHP, anótalo en [`diferencias-php-node.md`](docs/02-architecture/diferencias-php-node.md). No lo resuelvas en silencio.

**El historial no se reescribe.** Un defecto que viene de un commit anterior se corrige con un commit nuevo que lo parchea.

### Para documentar o implementar un módulo de Moodle

Sigue el procedimiento de [`docs/01-requirements/proceso-documentar-actividad.md`](docs/01-requirements/proceso-documentar-actividad.md). Es obligatorio y explica qué leer del repositorio original, en qué orden, qué anotar y qué trampas evitar.

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Nuxt en desarrollo |
| `pnpm dev:worker` | Workers en desarrollo |
| `pnpm build` | Compila para producción |
| `pnpm lint` | ESLint + Stylelint |
| `pnpm format` / `format:check` | Prettier |
| `pnpm typecheck` | `vue-tsc` sobre los cuatro ámbitos del monorepo |
| `pnpm test` | Unitarias y de API (Vitest) |
| `pnpm test:e2e` | Playwright |
| `pnpm test:a11y` | axe sobre las pantallas clave |
| `pnpm verify` | La puerta de calidad: lint + formato + typecheck + pruebas + build. No hay CI alojado ([ADR-0014](docs/02-architecture/adr/0014-verificacion-local-sin-ci-alojado.md)) |
| `pnpm db:migrate` / `db:seed` / `db:studio` | Base de datos |
| `pnpm ui:dev` | Catálogo de componentes (lo crea T-031) |
| `pnpm gen:module <tipo>-<nombre>` | Esqueleto de módulo (lo crea T-017) |

Detalle y variables de entorno en [`entorno-desarrollo.md`](docs/03-construction/entorno-desarrollo.md).

## Decisiones ya tomadas (no las revisites sin un ADR)

| Tema | Decisión |
|---|---|
| Design system | Híbrido: tokens Carbon → wrappers Vue propios; web components `cds-*` solo donde no compense reimplementar |
| Despliegue | Monolito Nitro (web) + procesos worker independientes, desde la misma imagen |
| Base de datos | PostgreSQL únicamente, con Prisma |
| Autenticación | Google OAuth exclusivo; dominio institucional, más externos por invitación de un solo uso |
| Datos de persona | Vienen de SRH (`SRH_BASE_URL`, `SRH_TOKEN`) |
| Permisos | Contextos jerárquicos + roles + capacidades con cuatro valores |
| Archivos | Direccionados por contenido (SHA-256), permisos derivados del contexto |
| Extensibilidad | Módulos autocontenidos, activables y desactivables en caliente |

## Preguntas abiertas que pueden bloquearte

| # | Pregunta | Bloquea |
|---|---|---|
| P-01 | Paleta institucional exacta | T-030 |
| P-02 | Contrato real de SRH | T-022 |
| P-03 | Dominios permitidos en el login | T-020 |

La lista completa está en [`docs/00-contexto.md`](docs/00-contexto.md).

## Trazabilidad

`REQ-xxx → ADR/diseño → T-xxx → prueba`. Una tarea sin requisito, o un requisito sin prueba, es un defecto de documentación.
