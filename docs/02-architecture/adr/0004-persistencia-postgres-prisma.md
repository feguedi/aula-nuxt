# ADR-0004 — PostgreSQL con Prisma

- **Estado:** Aceptado
- **Fecha:** 2026-12-14

## Contexto

Moodle abstrae varios motores de base de datos y paga el precio: SQL de mínimo común denominador y una capa de acceso propia. aula-nuxt solo necesita un motor, y necesita tipado fuerte.

## Decisión

**PostgreSQL 16 o superior** como único motor soportado. **Prisma** como ORM y como herramienta de migración.

- El esquema se declara en Prisma; las migraciones se versionan en el repositorio y se aplican con un comando.
- Se usan sin complejos las capacidades propias de Postgres: `jsonb` para ajustes y cargas útiles de eventos, índices parciales y compuestos, `citext` para correos, restricciones de exclusión, `tsvector` para búsqueda, transacciones con niveles de aislamiento explícitos.
- Cuando una consulta no se exprese bien con Prisma (informes, agregaciones del libro de calificaciones), se escribe SQL en una consulta tipada y aislada en la capa de repositorio, nunca disperso por la aplicación.
- **Cada módulo trae sus propias migraciones**, bajo su carpeta, y se aplican al activarlo. El esquema del núcleo no conoce las tablas de los módulos.

## Alternativas consideradas

- **Drizzle.** Más cercano al SQL y más ligero, pero Prisma ofrece mejor ergonomía de migración y un cliente tipado más maduro para un equipo que va a crecer.
- **TypeORM.** Descartado por su historial de inconsistencias en migraciones.
- **Soporte multi-motor.** Descartado: duplica el coste de pruebas sin beneficio para el caso institucional.

## Consecuencias

- La base de datos es parte del contrato de despliegue: no se admite MySQL ni SQLite en producción.
- Hay que resolver cómo conviven varias fuentes de migración (núcleo + módulos); se documenta en [sistema-de-plugins.md](../sistema-de-plugins.md).
- Las convenciones de nombres y la política de identificadores están en [modelo-datos.md](../modelo-datos.md).
