# Contexto del proyecto

**Fecha de origen:** 2026-12-14 · **Última actualización:** 2026-12-17

Este documento es el punto de entrada narrativo: explica de dónde viene el proyecto, qué se decidió y qué queda abierto, para que cualquier persona o agente de IA retome sin perder el hilo.

## Objetivo

Construir **aula-nuxt**: un LMS propio, equivalente funcional de Moodle, escrito en Nuxt + TypeScript, con PostgreSQL + Prisma, autenticación exclusiva por Google OAuth y el sistema de diseño Carbon (IBM) adaptado a la identidad institucional.

No es un port de Moodle. Es una reimplementación: se toman sus **requisitos, su lógica de negocio y su arquitectura conceptual** (contextos, roles y capacidades, plugins, libro de calificaciones, eventos, tareas programadas), y se adaptan a un stack moderno de JavaScript.

- Referencia funcional: Moodle 6.0dev (copia local en `C:\Users\efernandez\Dev\moodle`, repositorio público https://github.com/moodle/moodle).
- Licencia: Moodle es GPLv3. **No se copia ni se porta código.** Ver [ADR-0001](02-architecture/adr/0001-alcance-y-licencia.md).

## Decisiones tomadas

| # | Decisión | Dónde se documenta |
|---|---|---|
| 1 | Moodle es referencia funcional, no código a portar | [ADR-0001](02-architecture/adr/0001-alcance-y-licencia.md) |
| 2 | Arquitectura en 3 capas: tokens → librería de componentes → app | [ADR-0002](02-architecture/adr/0002-estrategia-design-system.md) |
| 3 | Design system **híbrido**: tokens Carbon → wrappers Vue propios; web components `cds-*` solo donde no compense reimplementar | [ADR-0002](02-architecture/adr/0002-estrategia-design-system.md) |
| 4 | Monolito Nuxt/Nitro para SSR + API, **más procesos worker independientes** para cron, correo, colas, indexación y antivirus | [ADR-0003](02-architecture/adr/0003-topologia-despliegue.md) |
| 5 | PostgreSQL + Prisma como ORM | [ADR-0004](02-architecture/adr/0004-persistencia-postgres-prisma.md) |
| 6 | Google OAuth como **único** método de autenticación; no se almacenan contraseñas | [ADR-0005](02-architecture/adr/0005-autenticacion-google-oauth.md) |
| 7 | Los datos de alta de usuario provienen del sistema **SRH** (URL y token en variables de entorno) | [ADR-0010](02-architecture/adr/0010-integracion-srh.md) |
| 8 | Sistema de módulos/plugins activables y desactivables en caliente, como Moodle | [ADR-0006](02-architecture/adr/0006-sistema-de-plugins.md) |
| 9 | TypeScript estricto en toda la base de código | [ADR-0007](02-architecture/adr/0007-typescript-estricto.md) |
| 10 | Autorización por contextos jerárquicos + roles + capacidades | [ADR-0008](02-architecture/adr/0008-modelo-permisos.md) |
| 11 | Almacenamiento de archivos direccionado por contenido (hash) | [ADR-0009](02-architecture/adr/0009-almacenamiento-archivos.md) |
| 12 | Redis para sesiones, caché y colas | [ADR-0011](02-architecture/adr/0011-sesiones-cache-colas.md) |
| 13 | i18n con cadenas por componente/plugin, español e inglés desde el inicio | [ADR-0012](02-architecture/adr/0012-internacionalizacion.md) |
| 14 | Documentación y plan alineados a SWEBOK v4, con trazabilidad REQ → ADR → T-xxx → prueba | [AGENTS.md](../AGENTS.md) |
| 15 | MVP ejecutable: núcleo + Recurso/Página/URL, Tarea, Foro y Cuestionario | [mvp.md](01-requirements/mvp.md) |
| 16 | El paquete de tokens y la librería de componentes se crean **desde cero** (no se migran librerías previas) | [ADR-0002](02-architecture/adr/0002-estrategia-design-system.md) |
| 17 | El estado de una pregunta en un intento se deriva de pasos inmutables, no se almacena | [ADR-0013](02-architecture/adr/0013-motor-de-preguntas.md) |

## Punto de partida

- Existen proyectos previos en Vue/Nuxt con Carbon y un design system institucional de Universidad Mondragón México (mismos tokens de espaciado/radio/sombra que Carbon, colores propios). **Decisión: no se migran.** Se construye el paquete de tokens de cero tomando Carbon como base y la paleta institucional como capa de marca.
- Falta que el propietario entregue la paleta institucional exacta (ver preguntas abiertas).

## Preguntas abiertas

| # | Pregunta | Bloquea | Estado |
|---|---|---|---|
| P-01 | Valores exactos de la paleta institucional UMx (hex, modo claro y oscuro) | T-030 (paquete de tokens) | **Cerrada 2026-12-17** — paleta entregada en [TASKS.md § T-030](plan/TASKS.md): naranja #FF6E00/#E9511D, azul #006EBF/#004A87, gris #F6F6F6 |
| P-02 | Contrato real del sistema SRH: endpoints, forma de la respuesta, campos disponibles, caducidad del token | T-022 (integración SRH) | **Cerrada 2026-12-17** — contrato en [08-connections/srh/API.md](08-connections/srh/API.md). Ver P-08: SRH solo cubre empleados |
| P-03 | Dominio o dominios institucionales a permitir en el login | T-020 | **Cerrada 2026-12-17** — único dominio institucional `mondragonmexico.edu.mx`; los externos entran por invitación de un solo uso (T-021) |
| P-04 | ¿Hay que importar cursos existentes desde un Moodle en producción (`.mbz`)? | Fase 8 | Abierta |
| P-05 | ¿Se requerirá actuar como proveedor y/o consumidor LTI frente a herramientas externas? | Fase 8 | Abierta |
| P-06 | Política de retención y borrado de datos personales (requisito legal aplicable) | T-090 (privacidad) | Abierta |
| P-07 | Volumen esperado: usuarios activos concurrentes, cursos, GB de archivos | Dimensionamiento en [despliegue.md](05-operations/despliegue.md) | Abierta |
| P-08 | **SRH solo expone empleados.** Los alumnos, inscripciones, grupos, periodos y planes de estudio viven en **Academic** ([08-connections/academic](08-connections/academic/README.md)), que es una segunda integración no contemplada en ADR-0010. ¿Academic es la fuente de verdad para matriculación, o se matricula a mano en aula-nuxt? | T-022, T-041, T-050, T-051 | Abierta — se construye el adaptador SRH según su contrato y se deja Academic tras el mismo puerto, sin implementar, hasta decidirlo |
| P-09 | Academic requiere credenciales y entorno de pruebas (la documentación apunta a `academic-devs.readme.io`, sin clave ni URL base). ¿Hay sandbox? | T-022 | Abierta |
| P-14 | La paleta institucional trae un solo gris (`#F6F6F6`). No hay con qué pintar texto, bordes ni el fondo del tema oscuro. ¿La dirección fija una rampa neutra, o vale la extensión sin tinte propuesta? | T-030, T-033 | Abierta — se sigue con una rampa neutra sin tinte que conserva `#F6F6F6` intacto en el grado 100, en [contraste-paleta.md](02-architecture/contraste-paleta.md) |
| P-15 | La paleta no cubre los colores de estado: error, aviso, éxito e información. Carbon los agrupa en `support` y son obligatorios para notificaciones y validación de formularios. ¿Qué colores usa la institución? | T-030, T-033 (notificación, campos) | Abierta — no se define ninguno; ningún componente los usa hasta que estén |
| P-16 | ¿Alguna pantalla del MVP necesita modo de alto contraste además de los temas claro y oscuro? | T-030, T-034 | Abierta — no se construye; los tokens semánticos dejan sitio para un tercer tema |

> Regla: si durante el desarrollo aparece información que falta, **no se inventa**: se añade aquí como pregunta abierta y se continúa con una suposición explícita y registrada.
