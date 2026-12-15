# Diagramas de la documentación

Todos los elementos visuales de la documentación viven en esta carpeta. Se dibujan en Figma y se
exportan a PNG a escala 2×; los archivos Markdown enlazan siempre al PNG, nunca a Figma, para que
la documentación se lea completa sin conexión y sin cuenta.

**Archivo fuente:** [Aula virtual, en Figma](https://www.figma.com/design/xiEvSlugJOulN0XWLmqCsa/Aula-virtual)

El archivo tiene una página por familia de diagramas, y dentro de cada página un marco por diagrama.
El nombre del marco es el código del diagrama, de modo que el PNG y la capa se corresponden uno a uno.

## Cómo actualizar un diagrama

1. Edítalo en su página de Figma, en el marco que lleva su código.
2. Expórtalo como PNG a 2× sobre el archivo que ya existe aquí, conservando el nombre.
3. No hace falta tocar el Markdown: el enlace no cambia.

Si añades uno nuevo, créalo en la página que le corresponda, expórtalo con el mismo criterio de
nombre (`código-descripción-corta.png`), añádelo a la tabla de abajo e incrústalo donde se explique.

## Catálogo

| Código | Diagrama | Página en Figma | Dónde se usa |
|---|---|---|---|
| A-01 | Contexto del sistema (C4 nivel 1) | 01 · Arquitectura | [vistas-c4.md](../../02-architecture/vistas-c4.md) |
| A-02 | Contenedores (C4 nivel 2) | 01 · Arquitectura | [vistas-c4.md](../../02-architecture/vistas-c4.md) |
| A-03 | Componentes dentro de `web` | 01 · Arquitectura | [vistas-c4.md](../../02-architecture/vistas-c4.md) |
| A-04 | Flujo de una petición | 01 · Arquitectura | [vistas-c4.md](../../02-architecture/vistas-c4.md) |
| A-05 | Las tres capas de interfaz | 01 · Arquitectura | [capa-design-system.md](../../02-architecture/capa-design-system.md) |
| A-06 | Ciclo de vida de un módulo | 01 · Arquitectura | [sistema-de-plugins.md](../../02-architecture/sistema-de-plugins.md) |
| D-01 | Identidad y acceso | 02 · Base de datos | [modelo-datos.md](../../02-architecture/modelo-datos.md) |
| D-02 | Contextos, roles y capacidades | 02 · Base de datos | [modelo-datos.md](../../02-architecture/modelo-datos.md) |
| D-03 | Categorías, cursos, secciones y actividades | 02 · Base de datos | [modelo-datos.md](../../02-architecture/modelo-datos.md) |
| D-04 | Matriculación, grupos y cohortes | 02 · Base de datos | [modelo-datos.md](../../02-architecture/modelo-datos.md) |
| D-05 | Archivos direccionados por contenido | 02 · Base de datos | [modelo-datos.md](../../02-architecture/modelo-datos.md) |
| D-06 | Libro de calificaciones | 02 · Base de datos | [modelo-datos.md](../../02-architecture/modelo-datos.md) |
| D-07 | Tablas de plataforma | 02 · Base de datos | [modelo-datos.md](../../02-architecture/modelo-datos.md) |
| D-08 | Banco y motor de preguntas | 02 · Base de datos | [mod-qbank.md](../../01-requirements/req/mod-qbank.md) |
| P-01 | Actores y ámbito de cada uno | 03 · Actores y permisos | [vision-y-actores.md](../../01-requirements/vision-y-actores.md) |
| P-02 | Jerarquía de contextos | 03 · Actores y permisos | [permisos.md](../../01-requirements/req/permisos.md) |
| P-03 | Resolución de permisos | 03 · Actores y permisos | [permisos.md](../../01-requirements/req/permisos.md) |
| U-01 | Casos de uso del MVP | 04 · Casos de uso | [vision-y-actores.md](../../01-requirements/vision-y-actores.md) |
| U-02 | Casos de uso de Tarea | 04 · Casos de uso | [mod-assign.md](../../01-requirements/req/mod-assign.md) |
| U-03 | Casos de uso de Foro | 04 · Casos de uso | [mod-forum.md](../../01-requirements/req/mod-forum.md) |
| U-04 | Casos de uso de Cuestionario | 04 · Casos de uso | [mod-quiz.md](../../01-requirements/req/mod-quiz.md) |
| R-01 | Mapa de requisitos por área | 05 · Requisitos | [README.md](../../01-requirements/README.md) |
| R-02 | Cadena de trazabilidad | 05 · Requisitos | [traceability.md](../../04-testing/traceability.md) |
| R-03 | Alcance por oleadas | 05 · Requisitos | [mvp.md](../../01-requirements/mvp.md) |
| F-01 | Entrar al sistema | 06 · Flujos y estados | [ADR-0005](../../02-architecture/adr/0005-autenticacion-google-oauth.md) |
| F-02 | Estados de una entrega | 06 · Flujos y estados | [mod-assign.md](../../01-requirements/req/mod-assign.md) |
| F-03 | Estados de un intento | 06 · Flujos y estados | [mod-quiz.md](../../01-requirements/req/mod-quiz.md) |
| F-04 | Pasos del motor de preguntas | 06 · Flujos y estados | [ADR-0013](../../02-architecture/adr/0013-motor-de-preguntas.md) |
| O-01 | Topología de despliegue | 07 · Despliegue y plan | [despliegue.md](../../05-operations/despliegue.md) |
| O-02 | Entornos y entrega continua | 07 · Despliegue y plan | [ci-cd.md](../../05-operations/ci-cd.md) |
| O-03 | Plan por fases | 07 · Despliegue y plan | [plan-por-fases.md](../../07-management/plan-por-fases.md) |

## Convenciones de dibujo

- Tipografía **IBM Plex Sans**, la de Carbon.
- Azul para la aplicación y los actores, verde azulado para datos y almacenamiento, morado para
  sistemas externos y el banco de preguntas, ámbar para avisos y decisiones, rojo para lo prohibido
  o lo que nunca debe ocurrir, gris para contexto.
- Cada diagrama lleva su código, su título, una frase que dice qué hay que mirar y la ruta del
  documento del que sale. Así un PNG suelto sigue diciendo de dónde viene.
- No se usa Mermaid en ningún punto de la documentación.
