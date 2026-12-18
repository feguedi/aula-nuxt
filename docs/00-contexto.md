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
- La paleta institucional está entregada y extendida a diez variantes por color (ver P-01).

## Preguntas abiertas

| # | Pregunta | Bloquea | Estado |
|---|---|---|---|
| P-01 | Valores exactos de la paleta institucional UMx (hex, modo claro y oscuro) | T-030 (paquete de tokens) | **Cerrada 2026-12-17** — paleta en [TASKS.md § T-030](plan/TASKS.md), extendida a diez variantes por color: naranja #FF6E00 (claro) / #E9511D (oscuro), azul #006EBF (claro) / #004A87 (oscuro), gris #F6F6F6. Queda por calcular el contraste par por par, que es trabajo de T-030 |
| P-02 | Contrato real del sistema SRH: endpoints, forma de la respuesta, campos disponibles, caducidad del token | T-022 (integración SRH) | **Cerrada 2026-12-17** — contrato en [08-connections/srh/API.md](08-connections/srh/API.md). Ver P-08 para el reparto con Academic |
| P-03 | Dominio o dominios institucionales a permitir en el login | T-020 | **Cerrada 2026-12-17** — único dominio institucional `mondragonmexico.edu.mx`; los externos entran por invitación de un solo uso (T-021) |
| P-04 | ¿Hay que importar cursos existentes desde un Moodle en producción (`.mbz`)? | Fase 8 | Abierta |
| P-05 | ¿Se requerirá actuar como proveedor y/o consumidor LTI frente a herramientas externas? | Fase 8 | Abierta |
| P-06 | Política de retención y borrado de datos personales (requisito legal aplicable) | T-090 (privacidad) | Abierta |
| P-07 | Volumen esperado: usuarios activos concurrentes, cursos, GB de archivos | Dimensionamiento en [despliegue.md](05-operations/despliegue.md) | Abierta |
| P-08 | ¿De dónde salen las personas? | T-022, T-023 | **Cerrada 2026-12-17** — **SRH** es el sistema de Recursos Humanos de Universidad Mondragón México y cubre **solo personal docente y administrativo**. **Academic** es la plataforma donde alumnado, familias y profesorado ven clases, materias, calificaciones y pagos, y es donde hay que consultar **el estatus del alumnado**. Son dos integraciones distintas: ver [integraciones.md](08-connections/integraciones.md) |
| P-09 | ¿Hay entorno de pruebas y credenciales de Academic? | T-022 | **Cerrada 2026-12-17** — **no hay sandbox**, y no lo habrá: Academic es un CRM de terceros contratado, no un sistema de la institución, y lo que expone es de **solo lectura**. Las credenciales están en `.env`; `ACADEMIC_API_TOKEN` figura en `.env.example`. Se desarrolla contra la API real, con las cautelas de [integraciones.md](08-connections/integraciones.md) |
| P-10 | ¿De dónde sale la matriculación en un curso de aula-nuxt? | T-022, T-041, T-050, T-051 | **Cerrada 2026-12-17** — de **Academic**, por sus endpoints. Academic manda: el desglose de materias de aula-nuxt se construye sobre lo que venga de allí. aula-nuxt guarda el estatus en **tablas propias**, tras validar lo recibido, y hace falta una **carga masiva** de materias y cursos para que sincronizar no sea manual. Ver [integraciones.md](08-connections/integraciones.md) |
| P-11 | ¿Qué pasa cuando alguien deja de estar inscrito? | T-023, T-050 | **Cerrada 2026-12-17** — el acceso va por el correo institucional: si se deshabilita, la persona ya no entra. Si el correo sigue vivo pero la inscripción no, **aula-nuxt bloquea el acceso por su cuenta**; no se delega en Google. Entra por el módulo de Usuarios (T-023). **Suposición registrada:** bloquear no borra nada — entregas y calificaciones se conservan y el profesorado las sigue viendo |
| P-12 | ¿Se traduce la interfaz a otros idiomas en algún horizonte conocido? | T-092 | **Cerrada 2026-12-17** — no. El producto es **español de México** (`es-MX`), con el latinoamericano como referencia. El catálogo de cadenas se mantiene de todas formas: ver [D-07](02-architecture/diferencias-php-node.md) |
| P-13 | ¿La integración continua se ejecuta en GitHub? | T-012 | **Cerrada 2026-12-17** — **no**. La verificación es local con `pnpm verify` y se registra en la ficha de versión: [ADR-0014](02-architecture/adr/0014-verificacion-local-sin-ci-alojado.md) |
| P-14 | La paleta institucional trae un solo gris (`#F6F6F6`). No hay con qué pintar texto, bordes ni el fondo del tema oscuro. ¿La dirección fija una rampa neutra, o vale la extensión sin tinte propuesta? | T-030, T-033 | Abierta — se sigue con una rampa neutra sin tinte que conserva `#F6F6F6` intacto en el grado 100, en [contraste-paleta.md](02-architecture/contraste-paleta.md) |
| P-15 | La paleta no cubre los colores de estado: error, aviso, éxito e información. Carbon los agrupa en `support` y son obligatorios para notificaciones y validación de formularios. ¿Qué colores usa la institución? | T-030, T-033 (notificación, campos) | Abierta — no se define ninguno; ningún componente los usa hasta que estén |
| P-16 | ¿Alguna pantalla del MVP necesita modo de alto contraste además de los temas claro y oscuro? | T-030, T-034 | Abierta — no se construye; los tokens semánticos dejan sitio para un tercer tema |
| P-17 | aula-nuxt sería el quinto sistema que mantiene un espejo de los datos de Academic. ¿Conviene leer de Academic directamente, o tomar los datos de alguno de los sistemas que ya hacen ese barrido? | T-022 | **Abierta** — se construye contra Academic directamente, que es la única fuente cuyo contrato conocemos. Ver el apartado «El quinto espejo» de [integraciones.md](08-connections/integraciones.md) |
| P-18 | Las tareas programadas se interpretan en **UTC**. «A las dos de la madrugada» en UTC son las 20:00 del día anterior en Ciudad de México. ¿El calendario de una tarea debe entenderse en hora institucional (`America/Mexico_City`) o en UTC? | T-015, T-091 | **Abierta** — se usa UTC, que es la lectura que no depende de dónde esté el servidor. Cambiarlo es una línea: `ZONA` en `core/src/schedule/cron.ts`. Ver [ADR-0016](02-architecture/adr/0016-libreria-de-colas.md) |

> Regla: si durante el desarrollo aparece información que falta, **no se inventa**: se añade aquí como pregunta abierta y se continúa con una suposición explícita y registrada.
