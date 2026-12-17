# Las dos integraciones: qué manda cada sistema

> Cierra la pregunta abierta P-08 de [`00-contexto.md`](../00-contexto.md). Fecha: 2026-12-17.
> Modifica el alcance de [ADR-0010](../02-architecture/adr/0010-integracion-srh.md), que se escribió suponiendo que SRH cubría a todas las personas.

## El malentendido que había

ADR-0010 daba por hecho que SRH era **el** sistema de personas de la universidad. No lo es. Al leer su contrato quedó claro que solo expone empleados, y eso dejaba al alumnado sin origen.

La respuesta de la dirección del proyecto reparte el terreno así:

- **SRH** es Recursos Humanos. Cubre **personal docente y administrativo**, y nada más.
- **Academic** es la plataforma donde el alumnado, las familias y el profesorado ven clases, materias, calificaciones y pagos. Es un producto **distinto** de lo que quiere ser aula-nuxt, pero es donde hay que mirar para saber **el estatus de un alumno o alumna**.

## Qué toma aula-nuxt de cada uno

| | SRH | Academic |
|---|---|---|
| A quién cubre | personal docente y administrativo | alumnado |
| Qué se le pregunta | identidad, correo institucional, número de colaborador, puesto, tipo | estatus de la persona alumna |
| Cuándo se le pregunta | al crear la cuenta y al refrescar el perfil | al crear la cuenta y de forma periódica |
| Es fuente de verdad de | los datos de persona del personal | el estatus del alumnado |
| **No** es fuente de verdad de | roles, permisos ni matriculación en aula-nuxt | calificaciones de aula-nuxt, ni contenidos, ni actividad |

## Lo que no se delega en ninguno de los dos

Esto es lo importante y conviene que quede escrito antes de construir nada:

1. **La autorización es de aula-nuxt.** Que SRH diga «docente» no concede ninguna capacidad. El rol se asigna en un contexto de aula-nuxt, y la decisión la toma `can()` (T-014). Un puesto en SRH, como mucho, **sugiere** un rol a quien administra.
2. **Las calificaciones son de aula-nuxt.** Academic muestra calificaciones de la universidad; el libro de calificaciones de un curso de aula-nuxt es otra cosa y vive aquí. Si algún día hay que enviarlas allá, será una exportación explícita, con su propia tarea y su propio ADR.
3. **La identidad la da Google OAuth**, no SRH ni Academic. Los dos sistemas enriquecen un perfil que ya existe; ninguno autentica a nadie. ADR-0005 no cambia.
4. **Ninguno de los dos puede dejar el sistema inservible.** Si SRH o Academic no responden, la sesión que ya existe sigue funcionando y se muestran los datos que haya en caché, marcados como no frescos. Lo que no se hace es crear una cuenta a medias.

## Cómo se construye

Un solo puerto en el núcleo —`DirectorioDePersonas`— con **dos adaptadores** detrás:

```
servicio  →  puerto DirectorioDePersonas  →  adaptador SRH       (personal)
                                          →  adaptador Academic  (alumnado)
```

El servicio que pide los datos de una persona no sabe de cuál de los dos vienen. Esto importa por dos razones: el día que la universidad cambie uno de los dos sistemas, se cambia un adaptador; y mientras Academic no tenga credenciales (P-09), su adaptador puede existir **declarado y sin implementar** sin bloquear T-022.

Reglas para los dos adaptadores:

- Respuesta validada con un esquema en el límite, como toda entrada externa. Lo que SRH o Academic devuelvan de más, se ignora; lo que devuelvan de menos, es un error explícito.
- Tiempo máximo y reintento acotado. La llamada la hace un worker cuando puede esperar, y la petición web solo cuando no hay alternativa.
- El token nunca aparece en registros ni en mensajes de error.
- Los campos que son propiedad del sistema de origen son de **solo lectura** en el perfil de aula-nuxt.
- Caché con vigencia corta y marca de frescura, para que una caída no se note de inmediato.

## Lo que sigue abierto

| # | Pregunta | Bloquea |
|---|---|---|
| **P-09** | Credenciales y entorno de pruebas de Academic | el adaptador de Academic |
| **P-10** | ¿La matriculación en un curso se sincroniza desde los grupos de Academic, se hace a mano en aula-nuxt, o las dos cosas según el curso? | T-041, T-050, T-051 |
| **P-11** | Cuando Academic dice que alguien dejó de estar activo, ¿se le retira el acceso, se le deja en solo lectura, o no se hace nada automático? | T-050 |

Hasta tener respuesta a P-10 se asume **matriculación manual en aula-nuxt**, y a P-11, **ninguna acción automática**. Las dos suposiciones son las que no destruyen trabajo de nadie si resultan equivocadas, y las dos están registradas aquí para poder deshacerlas.
