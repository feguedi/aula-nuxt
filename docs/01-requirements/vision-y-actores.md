# Visión y actores

## Visión

![U-01 — Casos de uso del MVP por actor.](../assets/diagramas/u-01-casos-de-uso-mvp.png)

aula-nuxt es el entorno virtual de aprendizaje de la institución. Debe permitir que el profesorado publique contenido, proponga actividades evaluables y califique; que el alumnado consuma ese contenido, entregue y consulte su progreso; y que la administración gobierne el sitio, las personas y los permisos.

Se mide contra Moodle: si una tarea docente habitual se podía hacer en Moodle y aquí no, es una carencia, no una simplificación — salvo que esté explícitamente descartada en el [inventario](inventario-moodle.md).

**Lo que lo diferencia:** identidad única de Google, datos de persona provenientes de SRH, interfaz coherente con el sistema de diseño institucional, tipado estricto de punta a punta, y un sistema de módulos que se activan y desactivan sin tocar código.

## Actores

![P-01 — Actores y ámbito de cada uno.](../assets/diagramas/p-01-actores-y-ambito.png)

| Actor | Descripción | Alcance típico |
|---|---|---|
| **Estudiante** | Persona matriculada en un curso | Contexto de curso |
| **Docente** | Imparte y edita el curso: contenido, actividades, calificaciones | Contexto de curso |
| **Docente sin edición** | Califica y acompaña, no modifica la estructura del curso | Contexto de curso |
| **Creador de cursos** | Crea cursos dentro de una categoría | Contexto de categoría |
| **Gestor** | Administra personas, matriculaciones e informes de un ámbito | Categoría o sistema |
| **Administrador** | Control total: ajustes del sitio, módulos, roles, integraciones | Sistema |
| **Invitado** | Acceso de solo lectura a cursos que lo permitan | Contexto de curso |
| **Usuario autenticado** | Cualquiera con sesión iniciada, aun sin matrícula | Sistema |
| **Externo invitado** | Cuenta Google fuera del dominio institucional, admitida mediante invitación | Sistema, por invitación |

> Los actores se materializan como **roles** asignables por contexto; no son tipos de cuenta. Una misma persona puede ser estudiante en un curso y docente en otro. Ver [req/permisos.md](req/permisos.md).

## Sistemas externos

| Sistema | Papel | Documentación |
|---|---|---|
| **Google Identity (OAuth 2.0 / OIDC)** | Único proveedor de identidad | [ADR-0005](../02-architecture/adr/0005-autenticacion-google-oauth.md) |
| **SRH** | Fuente de verdad de los datos de persona al dar de alta | [ADR-0010](../02-architecture/adr/0010-integracion-srh.md) |
| **PostgreSQL** | Persistencia | [ADR-0004](../02-architecture/adr/0004-persistencia-postgres-prisma.md) |
| **Redis** | Sesiones, caché y colas | [ADR-0011](../02-architecture/adr/0011-sesiones-cache-colas.md) |
| **Almacenamiento de objetos o disco** | Archivos subidos | [ADR-0009](../02-architecture/adr/0009-almacenamiento-archivos.md) |
| **Servidor SMTP** | Correo saliente | [despliegue.md](../05-operations/despliegue.md) |
| **ClamAV** | Análisis antivirus de subidas | [despliegue.md](../05-operations/despliegue.md) |
