# Las dos integraciones: qué manda cada sistema

> Cierra la pregunta abierta P-08 de [`00-contexto.md`](../00-contexto.md). Fecha: 2026-12-17.
> Modifica el alcance de [ADR-0010](../02-architecture/adr/0010-integracion-srh.md), que se escribió suponiendo que SRH cubría a todas las personas.

## El malentendido que había

ADR-0010 daba por hecho que SRH era **el** sistema de personas de la universidad. No lo es. Al leer su contrato quedó claro que solo expone empleados, y eso dejaba al alumnado sin origen.

La respuesta de la dirección del proyecto reparte el terreno así:

- **SRH** es Recursos Humanos. Cubre **personal docente y administrativo**, y nada más.
- **Academic** es la plataforma donde el alumnado, las familias y el profesorado ven clases, materias, calificaciones y pagos. Es un producto **distinto** de lo que quiere ser aula-nuxt, pero es donde hay que mirar para saber **el estatus de un alumno o alumna**, y de donde viene la matriculación.

**Academic no es de la institución.** Es un CRM de terceros contratado, lo que expone es de **solo lectura**, y no hay entorno de pruebas (P-09). Eso no es un detalle de implementación: condiciona cómo se construye el adaptador, y está desarrollado más abajo.

## Qué toma aula-nuxt de cada uno

| | SRH | Academic |
|---|---|---|
| A quién cubre | personal docente y administrativo | alumnado |
| Qué se le pregunta | identidad, correo institucional, número de colaborador, puesto, tipo | estatus de la persona alumna, y su matriculación en materias y grupos |
| Cuándo se le pregunta | al crear la cuenta y al refrescar el perfil | al crear la cuenta y de forma periódica |
| Es fuente de verdad de | los datos de persona del personal | el estatus del alumnado y la matriculación |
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

El servicio que pide los datos de una persona no sabe de cuál de los dos vienen. Esto importa el día que la universidad cambie uno de los dos sistemas, o el día que se decida P-17: se cambia un adaptador y el resto del sistema no se entera.

Las credenciales de Academic ya están (P-09), así que **T-022 construye los dos adaptadores**; ya no hay bloqueo parcial.

Reglas para los dos adaptadores:

- Respuesta validada con un esquema en el límite, como toda entrada externa. Lo que SRH o Academic devuelvan de más, se ignora; lo que devuelvan de menos, es un error explícito.
- Tiempo máximo y reintento acotado. La llamada la hace un worker cuando puede esperar, y la petición web solo cuando no hay alternativa.
- El token nunca aparece en registros ni en mensajes de error.
- Los campos que son propiedad del sistema de origen son de **solo lectura** en el perfil de aula-nuxt.
- Caché con vigencia corta y marca de frescura, para que una caída no se note de inmediato.

## Cómo se trabaja contra Academic, sin sandbox

No hay entorno de pruebas y no lo habrá: el proveedor es externo y lo que ofrece es de solo lectura. Trabajar así tiene reglas propias.

- **El adaptador no escribe.** No tiene con qué, y conviene que eso sea explícito en el tipo: el puerto de Academic expone consultas y nada más. Un adaptador que no puede escribir no puede romper nada al otro lado.
- **Las pruebas no llaman a Academic.** Se prueban contra **respuestas grabadas**, guardadas como ficheros del repositorio bajo `tests/fixtures/academic/`. Lo que se verifica es que el esquema de validación acepta lo que Academic manda de verdad y rechaza lo que no; no que Academic esté en pie.
- **El esquema de validación en el límite es el detector de averías.** Si el proveedor cambia un campo, nadie va a avisar. Se quiere un error claro, registrado y con nombre de campo, no un `undefined` recorriendo el sistema hasta aparecer como una calificación vacía tres pantallas más allá.
- **Tiempo máximo y reintento acotado en toda llamada**, y la llamada la hace un worker siempre que se pueda esperar.
- `ACADEMIC_API_TOKEN` vive en `.env` y figura en `.env.example`. No se versiona, no aparece en registros y no sale en mensajes de error.

## De dónde sale la matriculación

**De Academic, por sus endpoints.** Academic manda: el desglose de materias de aula-nuxt se construye sobre lo que venga de allí, no al revés.

Pero aula-nuxt **guarda el estatus en tablas propias**, tras validar lo recibido. No consulta Academic en cada petición, y la razón no es el rendimiento: es que acoplar la disponibilidad del LMS a la de un CRM ajeno significa que una caída de ellos es una caída nuestra, y no tenemos ninguna influencia sobre cuándo ocurre.

**Hace falta carga masiva.** Sincronizar a mano doscientas materias cada periodo no es una tarea administrativa: es una fuente de errores con fecha de aparición conocida. La importación masiva de materias y cursos entra en T-041 y T-050 como **requisito**, no como comodidad. Con tres propiedades que no se negocian:

1. **Idempotente.** Ejecutarla dos veces deja el mismo resultado que ejecutarla una.
2. **Previsualizable.** Dice qué va a crear, qué va a actualizar y qué va a dejar fuera, antes de tocar nada.
3. **Nunca borra.** Lo que desaparece de Academic se marca, no se elimina: detrás de una materia hay entregas y calificaciones de personas reales.

## El quinto espejo

> Pregunta abierta **P-17**.

Hay un problema de fondo que conviene no esquivar: aula-nuxt sería **el quinto sistema de la institución que mantiene una copia de los datos de Academic**. Cada copia es un sitio más donde los datos pueden quedarse viejos, y cada una falla en silencio.

La pregunta que se abre es si conviene leer de Academic directamente o tomar los datos de alguno de los sistemas que ya hacen ese barrido.

**Lo que se hace mientras tanto: leer de Academic directamente.** Las razones:

- Academic es la única fuente cuyo contrato conocemos y cuya forma está documentada. De los otros cuatro sistemas no sabemos si exponen API, ni con qué forma, ni quién responde si cambian.
- Un espejo de un espejo acumula retraso: si el sistema intermedio sincroniza cada noche y nosotros leemos de él, nuestros datos tienen hasta dos días. Con una copia, el retraso es el nuestro y lo controlamos.
- Cuando algo no cuadre, con una copia hay **un** sitio donde mirar. Con dos saltos, la primera hora se va en averiguar cuál de los dos mintió.

**Lo que haría cambiar esta decisión**, y por eso la pregunta queda abierta: que uno de esos sistemas sea el punto de integración designado por la institución, con una API estable, documentada y con alguien responsable de mantenerla al día. En ese caso no serían dos saltos, sería uno: Academic ya no sería nuestra fuente, lo sería ese sistema. La diferencia no es técnica, es de quién responde cuando falla.

Para decidirlo hacen falta tres datos que hoy no tenemos: **qué sistemas** hacen ya ese barrido, **si alguno expone API** y con qué contrato, y **quién se hace responsable** de que siga funcionando.

## Cuando alguien deja de estar inscrito

El acceso va por el correo institucional. Si la institución lo deshabilita, la persona no entra, y eso lo resuelve Google sin que aula-nuxt haga nada.

El caso que importa es el otro: **correo vivo, inscripción terminada**. Ahí aula-nuxt **bloquea por su cuenta**. No se delega en Google, porque el momento en que se deshabilita un correo y el momento en que alguien deja de estar inscrito no son el mismo, y entre los dos hay una ventana de acceso que nadie quiso conceder.

Tres reglas:

- **Bloquear no borra.** Entregas, calificaciones y mensajes se conservan, y el profesorado los sigue viendo. Un bloqueo que destruye evidencia académica es un defecto, no una medida de seguridad.
- **Bloquear se revierte.** Una baja por error se deshace devolviendo el acceso, sin reconstruir nada.
- **El bloqueo queda registrado** con su motivo y su origen, para que la persona que atienda la queja pueda explicar qué pasó.

Esto entra por **T-023** (Usuarios), alimentado por el estatus que trae **T-050**.

## Lo que sigue abierto

| # | Pregunta | Bloquea |
|---|---|---|
| **P-17** | ¿Leer de Academic directamente, o de alguno de los sistemas que ya espejan sus datos? | T-022 |

Las preguntas P-09, P-10 y P-11 quedaron cerradas el 2026-12-17 y su respuesta está arriba.

Hasta tener respuesta a P-17 se lee de Academic directamente. Es la opción reversible: si mañana resulta que hay un punto de integración mejor, se cambia un adaptador y el resto del sistema no se entera. Esa es, precisamente, la razón de que haya un puerto en medio.
