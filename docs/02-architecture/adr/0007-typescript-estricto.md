# ADR-0007 — TypeScript estricto de punta a punta

- **Estado:** Aceptado
- **Fecha:** 2026-12-14

## Decisión

Todo el código es TypeScript en modo `strict`, en la medida en que Vue y Nitro lo permiten.

- `strict: true`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`.
- `any` explícito prohibido por lint; cada excepción lleva comentario que la justifica. `unknown` + validación es la alternativa.
- **Toda entrada externa se valida en el límite** (cuerpos de petición, parámetros, variables de entorno, respuestas de SRH y de Google) con esquemas declarativos (Zod o Valibot) que son a la vez validación y tipo.
- Los tipos de base de datos vienen de Prisma; los de la API se derivan de los esquemas de validación; la interfaz consume los tipos de la API. No se escriben tipos a mano en dos sitios.
- Los componentes Vue usan `<script setup lang="ts">` con props y emits tipados.
- Prohibido `// @ts-ignore`; se admite `@ts-expect-error` con explicación.

## Consecuencias

- `typecheck` forma parte de CI y bloquea la integración.
- Las excepciones conocidas (los web components de Carbon tipan de forma laxa) se encapsulan dentro de `@aula/ui`, no se propagan.
