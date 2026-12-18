# Arquitectura y Diseño (SWEBOK: Software Architecture / Design)

| Documento | Contenido |
|---|---|
| [vistas-c4.md](vistas-c4.md) | Contexto, contenedores y componentes |
| [modelo-datos.md](modelo-datos.md) | Entidades del núcleo, convenciones de esquema |
| [sistema-de-plugins.md](sistema-de-plugins.md) | Contrato de módulo, ciclo de vida, aislamiento |
| [api-contratos.md](api-contratos.md) | Diseño de la API REST, errores, paginación, autorización |
| [capa-design-system.md](capa-design-system.md) | Las tres capas de interfaz y qué puede importar cada una |
| [contraste-paleta.md](contraste-paleta.md) | Contraste de la paleta institucional y tokens semánticos de color |
| [catalogo-eventos.md](catalogo-eventos.md) | Qué eventos existen, cómo se declaran y por qué los observadores no corren en la petición |
| [diferencias-php-node.md](diferencias-php-node.md) | Dónde el modelo de ejecución de Node obliga a apartarse de Moodle |
| [adr/](adr/) | Decisiones de arquitectura |

## Reglas que no se negocian

1. **Dependencia descendente en la interfaz:** app → `@aula/ui` → `@aula/tokens`. Nunca al revés, nunca saltándose capas.
2. **El núcleo no conoce los módulos.** Los módulos conocen el núcleo a través de un contrato público.
3. **La autorización vive en la capa de servicio**, no en el controlador ni en la interfaz.
4. **Nada de estado en memoria del proceso web.**
5. **Toda entrada externa se valida en el límite** con un esquema que es a la vez el tipo.
6. **Ninguna petición web hace trabajo largo:** lo encola.

## Índice de ADRs

| ADR | Decisión | Estado |
|---|---|---|
| [0001](adr/0001-alcance-y-licencia.md) | Moodle como referencia funcional, sin copiar código | Aceptado |
| [0002](adr/0002-estrategia-design-system.md) | Design system híbrido: tokens → wrappers Vue → web components puntuales | Aceptado |
| [0003](adr/0003-topologia-despliegue.md) | Monolito Nitro con workers independientes | Aceptado |
| [0004](adr/0004-persistencia-postgres-prisma.md) | PostgreSQL + Prisma | Aceptado |
| [0005](adr/0005-autenticacion-google-oauth.md) | Google OAuth único; sin contraseñas | Aceptado |
| [0006](adr/0006-sistema-de-plugins.md) | Sistema de módulos activables | Aceptado |
| [0007](adr/0007-typescript-estricto.md) | TypeScript estricto de punta a punta | Aceptado |
| [0008](adr/0008-modelo-permisos.md) | Contextos, roles y capacidades | Aceptado |
| [0009](adr/0009-almacenamiento-archivos.md) | Archivos direccionados por contenido | Aceptado |
| [0010](adr/0010-integracion-srh.md) | Alta de usuarios desde SRH (enmendado: dos adaptadores, SRH y Academic) | Aceptado |
| [0011](adr/0011-sesiones-cache-colas.md) | Redis para sesiones, caché y colas | Aceptado |
| [0012](adr/0012-internacionalizacion.md) | Internacionalización (enmendado: solo `es-MX`) | Aceptado |
| [0013](adr/0013-motor-de-preguntas.md) | Motor de preguntas: intentos como registro de pasos | Aceptado |
| [0014](adr/0014-verificacion-local-sin-ci-alojado.md) | La verificación es local; no hay CI alojado | Aceptado |
| [0015](adr/0015-servicios-auxiliares.md) | Servicios auxiliares en contenedor (antivirus, archivos, conversión) | Aceptado |
| [0016](adr/0016-libreria-de-colas.md) | BullMQ para las colas, planificador propio | Aceptado |
