# ADR-0008 — Autorización por contextos, roles y capacidades

- **Estado:** Aceptado
- **Fecha:** 2026-12-14

## Contexto

Un LMS necesita que la misma persona sea estudiante aquí y docente allá, que un permiso se pueda ajustar en una sola actividad, y que un módulo nuevo pueda declarar permisos propios. Los modelos planos de roles no dan para esto. Moodle lo resuelve con contextos jerárquicos, roles asignables por contexto y capacidades con cuatro valores; es un diseño probado durante dos décadas y se adopta conceptualmente.

## Decisión

- **Contexto:** nodo de una jerarquía con ruta materializada (`/1/12/340/2211`). Niveles: sistema, categoría, curso, módulo, usuario, bloque.
- **Capacidad:** cadena con espacio de nombres (`mod/forum:addinstance`), con nivel de contexto mínimo, riesgo asociado y valores por defecto por arquetipo.
- **Rol:** conjunto de capacidades con valor, asignable en contextos de ciertos niveles.
- **Asignación de rol:** (persona, rol, contexto). Se hereda hacia los descendientes.
- **Anulación:** (rol, capacidad, contexto, valor). Ajuste local.
- **Valores:** no definido · permitir · impedir · prohibir. Resolución de la raíz hacia la hoja: gana el más específico, salvo `prohibir`, que es definitivo.

### La regla exacta de resolución (precisada en T-014, 2026-12-17)

«Gana el más específico» deja sin decidir dos casos que aparecen en cuanto se construye. Esta es la regla completa, y está implementada tal cual en `core/src/permissions/resolve.ts`:

1. **`PROHIBIT` en cualquier nivel deniega.** No hay nada por debajo que lo revierta.
2. Si no hay prohibición, manda **la profundidad mayor que diga algo**. `NOT_SET` no dice nada.
3. **A igual profundidad gana lo más restrictivo.** Si un rol permite y otro impide en el mismo contexto, deniega.
4. Si nadie dijo nada en toda la ruta, **deniega**. No hay permiso por omisión.

Y, para saber a qué profundidad habla cada rol:

> **Cada rol aporta un solo valor por capacidad**, salvo las prohibiciones. El valor es la anulación más profunda de la ruta para ese rol y esa capacidad; si no hay ninguna, el valor por defecto del rol. La profundidad de esa aportación es **la mayor** entre la del contexto donde se asignó el rol y la de la anulación que ganó. **Las prohibiciones se emiten además por separado**, porque no están sujetas a especificidad.

Esa última frase es la que impide el agujero obvio: sin ella, permitir en la actividad taparía una prohibición puesta en el curso, por ser la actividad más específica.

### Dónde se aparta de Moodle, y por qué

Moodle guarda los valores como números y los **suma** dentro de cada nivel: un `permitir` y un `impedir` en el mismo contexto dan cero, es decir «no definido», y la decisión **cae al nivel de arriba**.

Aquí no se suman. A igual profundidad gana lo restrictivo y la decisión se queda en ese nivel. La razón es de explicabilidad: con la suma, quitarle a alguien un permiso en un curso puede **concedérselo** si arriba estaba permitido, y eso no hay forma de explicárselo a quien administra.

La consecuencia que se acepta: quien sea a la vez docente y estudiante en el mismo curso se queda con lo que diga el rol más restrictivo. Es poco frecuente y es el lado seguro del error.

Como los números dejan de sumarse, dejan de significar nada: los valores se guardan como **enumeración** (`NOT_SET`, `ALLOW`, `PREVENT`, `PROHIBIT`), no como −1000/−1/0/1. `modelo-datos.md` lo recoge.

### La prevención de escalada es asimétrica

Nadie puede **conceder** por anulación una capacidad que no posee en ese contexto. Pero sí puede **quitarla**, aunque no la tenga: quitar un permiso deja a los demás con menos, nunca a quien lo quita con más.

Pedir la capacidad también para denegar impediría a quien administra un curso cerrar algo que él mismo no usa, que es una operación legítima y frecuente. La asimetría es intencionada.

La comprobación es siempre `can(usuario, capacidad, contexto)`, y se hace **en el servidor, en la capa de servicio**, no en el controlador ni en la interfaz. La interfaz solo oculta lo que ya está denegado en el servidor.

Los permisos resueltos se cachean por (persona, contexto) y se invalidan por evento al cambiar asignaciones, anulaciones, roles o la jerarquía.

## Alternativas consideradas

- **RBAC plano.** No cubre “docente en este curso, estudiante en aquel”.
- **ABAC / motor de políticas externo.** Potencia que no se necesita, a cambio de una pieza más que operar y de permisos difíciles de explicar al administrador.

## Consecuencias

- La corrección de la resolución de permisos es crítica: se cubre con pruebas de tabla exhaustivas antes de construir nada encima.
- Hay que vigilar el rendimiento: una página de curso hace muchas comprobaciones; se resuelven en lote por contexto.
- Prevención de escalada: nadie puede otorgar por anulación una capacidad que no posee.
