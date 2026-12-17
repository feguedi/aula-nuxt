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


## Versionado durante la construcción

Mientras el MVP no se entrega, la versión mayor es `0` y la numeración sigue el ritmo del plan de tareas, no el de las publicaciones:

| Qué ocurre | Versión | Etiqueta | Ficha |
|---|---|---|---|
| Commit intermedio de una tarea en curso | sube el patch | no | `docs/logs/vX.Y.Z.md` |
| Tarea `T-xxx` cerrada | sube la minor | `vX.Y.0` | `docs/logs/vX.Y.0.md` |
| Entrega del MVP (hito H5) | `1.0.0` | `v1.0.0` | sí |

El número vive en el `package.json` de la raíz. Cada versión deja su ficha en [`docs/logs/`](../logs/README.md), con las tareas, los cambios y las observaciones encontradas.

**No se reescribe el historial.** Un defecto introducido por un commit anterior se corrige con un commit nuevo que lo parchea; el commit con el error se queda donde está.

## Publicaciones

1. Todo lo de la versión está integrado en `main` y en verde.
2. `CHANGELOG.md` actualizado con lo añadido, cambiado, obsoleto, retirado, corregido y de seguridad.
3. Etiqueta `vX.Y.Z` firmada.
4. Imagen construida y etiquetada con esa versión.
5. Despliegue a preproducción, luego a producción.

## Notas de actualización

Cada versión que requiera una acción manual (migración larga, cambio de variable de entorno, ajuste nuevo obligatorio) lo anota en `docs/06-config/upgrade-notes/vX.Y.Z.md`.

## Ramas en paralelo

La numeración es un recurso compartido y no admite reparto: dos ramas que no se ven suben la minor a la vez y chocan. **La versión se asigna al integrar**, no al trabajar. Quien junta las ramas renumera la ficha, la etiqueta y `package.json`. Ver [docs/logs/README.md](../logs/README.md).
