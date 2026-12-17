# Verificación y entrega

![O-02 — De la rama a producción, con la misma imagen.](../assets/diagramas/o-02-entornos-y-entrega-continua.png)

> **No hay integración continua alojada.** El repositorio vive en GitHub, pero la verificación **no** se le delega: se ejecuta en la máquina de quien desarrolla. La decisión y su coste están en [ADR-0014](../02-architecture/adr/0014-verificacion-local-sin-ci-alojado.md).

## La puerta de calidad

Un solo comando, antes de cerrar cualquier tarea:

```
pnpm verify
```

Encadena, y se detiene en el primero que falle:

| Paso | Qué comprueba | Necesita Docker |
|---|---|---|
| `lint` | ESLint + Stylelint + reglas de capas | no |
| `format:check` | Prettier, sin reformatear nada | no |
| `typecheck` | `vue-tsc` sobre los cuatro ámbitos del monorepo | no |
| `test` | unitarias y de API | **sí** (Postgres) |
| `build` | que compila para producción | no |

## Lo que `verify` no cubre

Se ejecutan a mano cuando la tarea toca interfaz:

| Comando | Cuándo | Necesita Docker |
|---|---|---|
| `pnpm test:e2e` | toda tarea que añada o cambie una pantalla | **sí** |
| `pnpm test:a11y` | ídem, y es bloqueante: una violación crítica o seria no se cierra | **sí** |

Que sean manuales no los hace opcionales. Lo que sustituye al icono verde de un *runner* es la **ficha de versión** en [`docs/logs/`](../logs/README.md): dice qué se ejecutó, con qué resultado, y qué quedó sin verificar. Una tarea cuya ficha no lo diga está sin verificar, aunque el código esté escrito.

## Servicios para las pruebas

Las pruebas de API y las e2e corren contra los contenedores de `compose.yaml`:

```
docker compose up -d db cache
# ... trabajar y verificar ...
docker compose down -v
```

Se levantan para la tarea y **se eliminan al cerrarla**, volúmenes incluidos. Las pruebas no reutilizan base de datos entre ejecuciones: cada archivo de pruebas de API aplica las migraciones y se limpia lo suyo.

## Entrega

1. La rama se integra en `master` a mano, tras `pnpm verify` en verde.
2. Se construye la imagen y se etiqueta con el hash del commit.
3. Despliegue a preproducción.
4. Pruebas e2e contra preproducción.
5. Despliegue a producción, manual y aprobado, etiquetando con la versión semántica.

Los pasos 2 a 5 se concretan en T-096, que es cuando existe un destino al que desplegar.

## Si algún día hay equipo

Esta decisión se toma con una persona desarrollando. En cuanto haya dos, la disciplina deja de bastar y hay que revisarla con un ADR nuevo —un *runner* propio, un gancho de servidor, lo que proceda—. No se reabre ADR-0014: se escribe el siguiente.
