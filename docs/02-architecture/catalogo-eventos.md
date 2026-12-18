# Catálogo de eventos

> REQ-080 · [ADR-0016](adr/0016-libreria-de-colas.md) · Implementado en T-015

Toda acción observable del sistema emite un evento. Esta página dice qué eventos existen, qué significan y cómo se añaden más.

## Qué es un evento aquí

**Un evento no es una cadena: es un valor que se define una vez y se importa.**

```ts
export const CONTEXTO_CREADO = definirEvento({
  nombre: 'core.context.created',
  componente: 'core',
  descripcion: 'Se creó un contexto en la jerarquía.',
  datos: z.object({ nivel: z.string(), instanceId: z.number().int(), parentId: z.number().int().nullable() }),
})
```

La alternativa obvia —un registro global de nombres— deja que `emitir('core.coruse.created', …)` compile perfectamente y falle en producción. Siendo un valor, la definición lleva pegado el esquema de sus datos: quien emite recibe el tipo sin declararlo, quien observa lo recibe sin repetirlo, y un nombre mal escrito deja de existir como símbolo.

El precio es que un módulo que quiera observar un evento del núcleo tiene que importar su definición. Es el lado correcto: ese import es exactamente la dependencia que ya existía en la realidad, y ahora se ve.

## La forma del nombre

`componente.objeto.accion`, en minúsculas, al menos tres segmentos.

Tres y no dos porque un evento sin objeto («algo pasó en el curso») no se puede filtrar en el visor, y el visor es media razón de ser del registro.

El nombre **tiene que empezar por el prefijo de su componente**: `core` → `core.`, `mod_assign` → `mod.assign.`. Así, de un vistazo al registro se sabe quién emitió cada cosa, y un módulo no puede apropiarse del espacio `core.*` ni del de otro módulo. Se comprueba al cargar el módulo, no al emitir.

## El catálogo del núcleo

| Evento | Cuándo | Datos |
|---|---|---|
| `core.context.created` | Se creó un contexto | `nivel`, `instanceId`, `parentId` |
| `core.context.moved` | Un contexto cambió de padre, y con él su descendencia | `rutaVieja`, `rutaNueva`, `descendientes` |
| `core.context.deleted` | Se borró un contexto y todo lo que colgaba | `nivel`, `instanceId`, `descendientes` |
| `core.role.assigned` | Se asignó un rol a alguien en un contexto | `roleId`, `rol` |
| `core.role.unassigned` | Se retiró un rol | `roleId`, `rol` |
| `core.role.overridden` | Cambió el valor de una capacidad para un rol en un contexto | `roleId`, `capacidad`, `valor` |
| `core.task.failed` | Una tarea programada terminó con error | `tarea`, `componente`, `error`, `duracionMs` |
| `core.observer.failed` | Un observador agotó sus reintentos | `observador`, `eventoOrigen`, `eventLogId`, `error`, `intento` |

La lista es corta **a propósito**: solo lo que el núcleo ya hace hoy. Los eventos de curso, matrícula o entrega los declarará quien construya esas funcionalidades, junto al código que los emite. Declarar ahora cincuenta eventos que nadie emite daría un catálogo bonito y mentiroso.

## Los observadores no corren en la petición. Nunca

REQ-080 pide que un observador que falla no tumbe la petición que originó el evento. Lo normal es rodear cada observador con un `try/catch` y seguir. **Aquí se cumple de otra manera: los observadores no se ejecutan en la petición en absoluto.** Emitir deja constancia en Postgres y encola; quien atiende es un worker.

La diferencia importa. Con `try/catch`, un observador que no falla pero tarda cuatro segundos sigue retrasando la respuesta de quien publicó en el foro, y eso no lo arregla ningún `catch`. Con el reparto diferido, el coste de un evento para quien lo provoca es un `INSERT` y un `LPUSH`, pase lo que pase después. Es también lo que exige la regla 6 del proyecto.

**El precio, que conviene tener presente:** un observador **no puede** impedir la acción que lo provocó ni participar en su transacción. Si algo tiene que pasar sí o sí junto a la acción, no es un observador: es parte del servicio.

### Un trabajo por observador, no uno por evento

Si un evento tuviera un solo trabajo para todos sus observadores, el fallo de uno haría reintentar a todos, y los que ya habían ido bien correrían otra vez. Un trabajo por observador los aísla: cada uno reintenta por su cuenta y acaba en la cola de fallidos por su cuenta.

## Eventos dentro de una transacción

```ts
await prisma.$transaction(async (tx) => {
  await repositorio.hacerLaCosa(tx)
  await emitir(LA_COSA_HECHA, { datos: { … }, dentroDe: tx })
})
```

Pasar `dentroDe` hace dos cosas: el evento nace dentro de la transacción —si se deshace, no queda rastro de algo que no pasó— y **no se encola nada** en ese momento, porque encolar trabajo sobre algo que todavía puede deshacerse es repartir mentiras.

Esos eventos quedan con `dispatched_at` en nulo y los recoge la tarea `core.redispatchEvents` cada cinco minutos. Tarda más; a cambio, no reparte nada que no haya ocurrido de verdad.

## El registro sobrevive a lo que describe

**Ningún campo de `event_log` tiene clave ajena, y es a propósito.** Un registro que desaparece cuando se borra el curso del que habla no es un registro: es justo entonces cuando hace falta.

El precio es que `context_id` o `course_id` pueden apuntar a filas que ya no existen, y quien consulte tiene que contar con ello.

## Retención

La configura `EVENT_LOG_RETENTION_DAYS` (365 por defecto) y la aplica `core.purgeEventLog` cada madrugada, borrando en tandas para no bloquear la tabla.

**Cero significa conservar para siempre.** Hace falta poder decirlo: hay obligaciones de auditoría que lo exigen, y una retención obligatoria sería un fallo de cumplimiento disfrazado de mantenimiento.

Cuando T-091 traiga la administración del sitio, este ajuste se mudará a la tabla `config`.

## Cómo añadir un evento

1. Decláralo con `definirEvento` junto al código que lo emite, no en un archivo común de eventos.
2. Emítelo desde la **capa de servicio**, nunca desde el controlador: quien llame al servicio por otra vía también tiene que emitirlo.
3. Añádelo a la tabla de esta página si es del núcleo; si es de un módulo, a su `README.md`.
4. Lo que vaya en `datos` tiene que seguir teniendo sentido dentro de cinco años, leído por alguien que no estaba. Un identificador suelto no lo tiene; un identificador y el nombre que tenía entonces, sí.
