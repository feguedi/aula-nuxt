# ADR-0001 — Moodle como referencia funcional, sin copiar código

- **Estado:** Aceptado
- **Fecha:** 2026-12-14
## Contexto
Moodle está en PHP y bajo licencia GPLv3. El proyecto usa Nuxt y quiere licencia propia.
## Decisión
Se usa Moodle solo como referencia de requisitos y comportamiento. No se copia ni se porta su código; los requisitos se redactan con palabras propias.
## Alternativas consideradas
Fork o portado de Moodle: descartado por licencia y por stack.
## Consecuencias
Se necesita un inventario funcional propio (`docs/01-requirements/inventario-moodle.md`) y revisión de licencias de dependencias. Carbon es Apache 2.0.
