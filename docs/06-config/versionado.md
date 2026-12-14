# Versionado

## Versionado semántico

| Paquete | Se versiona | Ruptura significa |
|---|---|---|
| Aplicación | `MAJOR.MINOR.PATCH` | Migración que no se puede revertir, o cambio que rompe una integración |
| `@aula/core` | Independiente | Cambio en el contrato que usan los módulos |
| `@aula/ui` | Independiente | Cambio en la API de un componente |
| `@aula/tokens` | Independiente | Retirada o renombrado de un token semántico |
| Cada módulo | Independiente | Cambio en su esquema o en su configuración |

El contrato de `@aula/core` es el más delicado: cada ruptura obliga a tocar todos los módulos. Se agrupan las rupturas en versiones mayores planificadas, no se sueltan de una en una.

## Publicaciones

1. Todo lo de la versión está integrado en `main` y en verde.
2. `CHANGELOG.md` actualizado con lo añadido, cambiado, obsoleto, retirado, corregido y de seguridad.
3. Etiqueta `vX.Y.Z` firmada.
4. Imagen construida y etiquetada con esa versión.
5. Despliegue a preproducción, luego a producción.

## Notas de actualización

Cada versión que requiera una acción manual (migración larga, cambio de variable de entorno, ajuste nuevo obligatorio) lo anota en `docs/06-config/upgrade-notes/vX.Y.Z.md`.
