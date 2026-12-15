# Integración y entrega continuas

![O-02 — De la rama a producción, con la misma imagen.](../assets/diagramas/o-02-entornos-y-entrega-continua.png)

## Integración (en cada pull request)

| Trabajo | Bloquea |
|---|---|
| `lint` (ESLint + Stylelint + reglas de capas) | sí |
| `typecheck` | sí |
| `test:unit` | sí |
| `test:api` (con Postgres y Redis efímeros) | sí |
| `build` | sí |
| `test:e2e` | no, por ahora |
| `test:a11y` | no, por ahora |
| Pruebas visuales | no, por ahora |
| Auditoría de dependencias | no, informa |

Los tres últimos pasan a bloquear al terminar la fase 6.

## Entrega

1. Integración en `main` → se construye la imagen y se etiqueta con el hash del commit.
2. Despliegue automático a preproducción.
3. Pruebas e2e contra preproducción.
4. Despliegue a producción, manual y aprobado, etiquetando con la versión semántica.

## Caché

Se cachean el almacén de pnpm y los artefactos de compilación. Las pruebas **no** reutilizan base de datos entre ejecuciones.
