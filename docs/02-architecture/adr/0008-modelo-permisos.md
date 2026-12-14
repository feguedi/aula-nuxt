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

La comprobación es siempre `can(usuario, capacidad, contexto)`, y se hace **en el servidor, en la capa de servicio**, no en el controlador ni en la interfaz. La interfaz solo oculta lo que ya está denegado en el servidor.

Los permisos resueltos se cachean por (persona, contexto) y se invalidan por evento al cambiar asignaciones, anulaciones, roles o la jerarquía.

## Alternativas consideradas

- **RBAC plano.** No cubre “docente en este curso, estudiante en aquel”.
- **ABAC / motor de políticas externo.** Potencia que no se necesita, a cambio de una pieza más que operar y de permisos difíciles de explicar al administrador.

## Consecuencias

- La corrección de la resolución de permisos es crítica: se cubre con pruebas de tabla exhaustivas antes de construir nada encima.
- Hay que vigilar el rendimiento: una página de curso hace muchas comprobaciones; se resuelven en lote por contexto.
- Prevención de escalada: nadie puede otorgar por anulación una capacidad que no posee.
