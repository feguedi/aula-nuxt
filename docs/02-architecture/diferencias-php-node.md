# Diferencias entre PHP y Node que afectan al diseño

Documento vivo. Moodle es la referencia funcional, pero está escrito sobre un modelo de ejecución que Node no comparte. Aquí se anota cada punto donde **copiar el comportamiento de Moodle no basta**, qué se hace en su lugar y qué queda sin resolver.

Se añade una entrada cada vez que aparece una durante la construcción. No se borra ninguna: si se resuelve, se marca.

| Estado | Significa |
|---|---|
| **Resuelto** | Hay una decisión tomada y, si procede, un ADR |
| **Mitigado** | Hay una forma de convivir con ello, con su coste anotado |
| **Abierto** | Todavía no se sabe cómo se resuelve |

---

## D-01 — Nada se comparte entre peticiones en PHP; en Node se comparte todo

**Estado:** Resuelto · **Afecta a:** todo el servidor · **Detectado en:** T-010

PHP arranca un intérprete limpio por petición y lo destruye al terminar. Una variable global contaminada desaparece sola. Node mantiene un proceso vivo que atiende miles de peticiones: cualquier estado en el ámbito de un módulo es **compartido entre personas usuarias distintas**, y una caché mal puesta filtra los datos de una persona a otra.

Moodle depende de esto constantemente: `$USER`, `$COURSE` y `$PAGE` son globales, y es seguro porque mueren con la petición.

**Qué se hace:** no existe ningún equivalente de `$USER` global. El contexto de la petición (persona, sesión, idioma, contexto de permisos) viaja explícito en los argumentos, o por `AsyncLocalStorage` cuando atravesarlo a mano sería ruido. Ninguna variable mutable en el ámbito de un módulo salvo cachés con clave explícita por persona. Regla de lint que lo persigue en la fase 2.

---

## D-02 — El cron de Moodle lo puede disparar una visita web

**Estado:** Resuelto · **Afecta a:** T-015, T-087 · **ADR:** 0003, 0011

Moodle permite ejecutar sus tareas programadas desde una petición web (`cron.php`), porque el alojamiento compartido de PHP a menudo no da acceso a un cron del sistema. Varias funcionalidades acaban dependiendo de que "alguien visite una página": entre ellas el cierre de intentos de cuestionario vencidos.

En Node ese patrón no tiene sentido: el proceso ya está vivo, y ejecutar trabajo largo dentro de una petición bloquea el bucle de eventos.

**Qué se hace:** procesos worker independientes, con planificador y bloqueo distribuido en Redis para que con varias réplicas una tarea se ejecute exactamente una vez. Ninguna funcionalidad depende de que alguien visite una página. El criterio de aceptación de T-087 ya lo exige de forma explícita.

**Construido en T-015.** `worker/index.ts` es el proceso; `server/services/scheduler.service.ts`, el planificador; `server/utils/lock.ts`, el cerrojo. Hubo que añadir una segunda defensa que esta nota no anticipaba: el cerrojo impide el solape, pero no impide que una réplica con la lista de tareas rancia ejecute **a continuación** lo que otra acaba de ejecutar. Por eso, dentro del cerrojo se vuelve a leer la fila antes de actuar. Está explicado en el propio servicio y tiene prueba propia.

---

## D-03 — No hay `max_execution_time` ni `memory_limit` por petición

**Estado:** Resuelto · **Afecta a:** T-015, T-016, T-088 · **ADR:** 0015 · **Detectado en:** T-010

PHP corta una petición que se pasa de tiempo o de memoria, y las demás siguen. En Node un bucle síncrono largo —parsear un XML de preguntas grande, calcular la agregación de un libro de calificaciones de 2 000 personas— **bloquea todas las peticiones del proceso**, no solo la suya.

**Sobre los hilos.** Node sí tiene ejecución en varios hilos desde la 12 (`worker_threads`), y no hace falta tocar cómo arranca Nuxt para usarlos: se crean desde el código, no desde el arranque. Pero un `worker_thread` sigue viviendo **dentro del mismo proceso**: comparte memoria, comparte el límite del contenedor y cae con él. Y para trabajo que depende de un binario externo —analizar con ClamAV, convertir con LibreOffice— no aporta absolutamente nada, porque ahí el que trabaja no es JavaScript.

**Qué se hace**, en tres niveles y por este orden:

1. La regla 6 de `AGENTS.md` ("ninguna petición web hace trabajo largo: lo encola") deja de ser una buena práctica y pasa a ser una condición de supervivencia. Todo lo pesado va a worker.
2. Dentro de un worker, el cálculo propio en JavaScript que sea de verdad intensivo (agregación de un libro grande, importación de preguntas) puede ir a un `worker_thread` para no bloquear ni siquiera al propio worker.
3. Lo que depende de binarios externos o de mucha memoria va a un **servicio auxiliar en contenedor**, con su propio ciclo de vida → [ADR-0015](adr/0015-servicios-auxiliares.md).

Además: tiempo máximo por petición en el borde y vigilancia del retraso del bucle de eventos en las métricas.

**Coste:** operaciones que en Moodle son síncronas (importar preguntas, recalcular un libro) aquí devuelven "en proceso" y notifican al terminar. Es una diferencia **visible para la persona usuaria** y hay que diseñarla, no esconderla.

---

## D-04 — Moodle carga código de plugins en caliente; Node no

**Estado:** Resuelto · **Afecta a:** T-017 · **ADR:** 0006

Moodle descubre los plugins recorriendo directorios e incluye su PHP en el momento. Instalar un plugin es copiar una carpeta. En Node, con ESM y empaquetado, no se puede incorporar código nuevo a un proceso en marcha de forma fiable: los módulos se resuelven al construir.

**Qué se hace.** La dirección del proyecto confirma el modelo: **toda la lógica de un módulo se construye en el servidor y viaja en la imagen**. Lo que cada instancia decide es si ese módulo está habilitado o no. Añadir un módulo nuevo es, a todos los efectos, **subir de versión**: se construye, se despliega, y a partir de ahí la administración puede habilitarlo.

De modo que en este proyecto hay dos verbos donde Moodle tiene uno:

| Verbo | Qué es | Quién lo hace |
|---|---|---|
| **Instalar** | que el código del módulo exista en la imagen | construcción y despliegue (una versión nueva) |
| **Habilitar / deshabilitar** | que sus rutas respondan y sus tareas se planifiquen, en esta instancia | administración, en caliente, sin reiniciar |

Deshabilitar **no borra datos**: las rutas dejan de responder, las tareas dejan de planificarse, las tablas se quedan donde están.

**Consecuencia para los criterios de T-017:** «un módulo de ejemplo se instala, activa, desactiva y desinstala desde administración» se reescribe sobre estos dos verbos. T-017 debe verificar el segundo; el primero lo verifica el despliegue.

---

## D-05 — Las subidas de archivo no llegan ya escritas en disco

**Estado:** Resuelto · **Afecta a:** T-016 · **ADR:** 0009, 0015

PHP escribe los archivos subidos en un temporal y entrega una ruta. Node entrega un flujo: hay que consumirlo, calcular el hash mientras pasa y decidir el límite de tamaño antes de haber leído nada.

**Qué se hace:** se procesa en flujo, calculando el SHA-256 al vuelo, con el límite aplicado durante la lectura y no después. Encaja bien con el almacenamiento por contenido: el hash sale gratis del mismo recorrido.

**Y dónde caen esos bytes.** No en el proceso que atiende la petición. El destino es un **almacén de objetos interno con API compatible con S3** —la misma idea que AWS S3, pero dentro de la red de la aplicación—, de forma que subir una entrega de 200 MB no ocupe el bucle de eventos del servidor web. ADR-0009 ya preveía ese backend como intercambiable; [ADR-0015](adr/0015-servicios-auxiliares.md) lo fija como la forma normal de desplegar, y deja el disco local solo para desarrollo.

El permiso **no** se delega al almacén: se comprueba antes, en la capa de servicio, sobre el contexto del archivo. El almacén guarda bytes bajo un hash y no sabe de cursos ni de personas.

---

## D-06 — Los decimales

**Estado:** Resuelto · **Afecta a:** T-060, T-061, T-084 · **ADR:** 0004

Ni PHP ni JavaScript tienen decimales exactos por defecto: los dos usan coma flotante de 64 bits. La diferencia es que Moodle arrastra décadas de redondeos conocidos en el libro de calificaciones y JavaScript suma un problema propio: los enteros grandes de Postgres (`bigint`) no caben en `number`.

**Qué se hace:** las calificaciones son `Decimal` de Prisma sobre `numeric` de Postgres de punta a punta; nunca `number`. Los identificadores `bigint` se tratan como `bigint` o como cadena, jamás como `number`. Pruebas de tabla de la agregación con valores que exponen el redondeo.

---

## D-07 — Internacionalización

**Estado:** Resuelto · **Afecta a:** T-092 · **ADR:** 0012

Punto en que Node **no** está peor: Node 22+ incluye ICU completo, de modo que `Intl` cubre formato de fechas, números, plurales y ordenación sin dependencias. Moodle resuelve esto con `mbstring`, `intl` y una capa propia de cadenas.

**Alcance acordado (2026-12-17):** el producto se escribe en **español de México** (`es-MX`), con el español latinoamericano como registro de referencia cuando una expresión no sea común en México. **No hay plan de traducir a otros idiomas**, y en particular el inglés deja de ser un idioma del primer día.

Eso **no** elimina el catálogo de cadenas. La regla «ninguna cadena de interfaz incrustada en el código» se mantiene, por tres razones que no tienen que ver con traducir: una cadena en el catálogo se revisa sin tocar código, se puede corregir sin desplegar lógica, y deja la puerta abierta a añadir un idioma el día que haga falta sin reescribir las pantallas. Lo que se simplifica es el trabajo: hay **un** catálogo, no dos que mantener sincronizados.

Esto modifica ADR-0012, que listaba español e inglés desde el primer día. Queda anotado allí.

---

## D-08 — Sanitización de HTML en el servidor

**Estado:** Mitigado · **Afecta a:** T-081 · **Fase:** 7

Moodle sanitiza todo el HTML que escriben las personas con **HTMLPurifier**: una biblioteca de PHP con quince años de vida que analiza el documento, lo valida contra una definición de lo permitido y vuelve a serializarlo. No «limpia con expresiones regulares»: reconstruye.

En Node no hay nada de madurez comparable. La dirección del proyecto propone construir el equivalente dentro del propio proyecto, tomando como referencia [`cstigler/node-xhtml-purifier`](https://github.com/cstigler/node-xhtml-purifier).

**Lo que se comprobó de ese proyecto antes de aceptarlo como referencia** (2026-12-17):

| | |
|---|---|
| Licencia | MIT, lo que permitiría usarlo |
| Tamaño | 36 commits, 5 estrellas, 4 pull requests abiertas |
| Qué es | un limpiador propio con lista de permitidos, bifurcado de `javascript-xhtml-purifier` |
| Qué **no** es | **no es un port de HTMLPurifier ni un envoltorio suyo**; su documentación no menciona PHP ni HTMLPurifier |
| Trampa | incluye un analizador de HTML de John Resig y Erik Arvidsson bajo **Mozilla Public License**, no MIT |

Es decir: la idea de la dirección es correcta, pero ese repositorio no es el atajo que parece. Es un limpiador pequeño con una lista de etiquetas permitidas, no un equivalente de HTMLPurifier, y mezcla dos licencias.

**Qué se hace:** sí, se construye el sanitizador como una pieza del núcleo. Pero no se bifurca ese proyecto: se toma de él **la forma** (analizar de verdad y volver a serializar, lista de permitidos, nunca lista de prohibidos) y se construye sobre un analizador de HTML5 maduro del ecosistema Node, que es la pieza difícil y la que no conviene escribir a mano. La política —qué etiquetas, qué atributos, qué esquemas de URL, qué se hace con los estilos en línea— es código propio y es donde está el valor.

**Condiciones que T-081 debe cumplir:**

- Lista de permitidos, nunca de prohibidos. Lo que no está descrito, se cae.
- Se sanitiza **al guardar y al renderizar**. Las dos veces: la primera protege los datos, la segunda protege frente a un sanitizador que resultó tener un agujero.
- La licencia de cada dependencia se verifica antes de incorporarla. Ninguna MPL ni GPL entra en el código del producto.
- Un corpus de ataques conocidos como prueba de tabla, que crece cada vez que aparece uno nuevo. La prueba es el entregable, tanto como el código.

**Lo que queda abierto:** si la política resulta ser tan extensa como la de Moodle, esto es una tarea de semanas, no de días. T-081 debe estimarse de nuevo al llegar a la fase 7.

---

## D-09 — El antivirus

**Estado:** Resuelto · **Afecta a:** T-016 · **ADR:** 0015 · **Fase:** 2

Moodle invoca `clamscan` como proceso externo por cada archivo. Arrancar un proceso por subida es caro —`clamscan` carga la base de firmas entera cada vez— y en Node, además, significa un `child_process` colgando del servidor.

**Qué se hace:** un **servicio auxiliar** con el demonio `clamd` ya en marcha y la base de firmas cargada, al que se le habla por socket desde un **worker**, nunca desde la petición web → [ADR-0015](adr/0015-servicios-auxiliares.md). El contenedor `av` de `compose.yaml` ya existe desde T-011 y es exactamente esta pieza.

**La regla que no se negocia:** si el antivirus no responde, la subida **se rechaza**. Nunca se acepta un archivo sin analizar «porque el servicio estaba caído». Por eso el antivirus sí entra en `/api/readyz` y el conversor de documentos no.

---

## D-10 — Conversión de documentos para la vista previa

**Estado:** Resuelto en el enfoque · **Afecta a:** T-082 · **Fase:** fuera del MVP

Moodle previsualiza las entregas convirtiéndolas a PDF con un `fileconverter` (LibreOffice sin interfaz, o Google Drive). Quien califica 200 entregas no quiere descargar 200 archivos.

En Node no hay forma de convertir un DOCX a PDF sin un binario externo, y meter LibreOffice en la imagen de la aplicación la engorda y acopla la actualización del LMS a la de un conversor.

**Qué se hace:** un **servicio auxiliar propio en contenedor** —LibreOffice sin interfaz detrás de una API HTTP interna—, al que se le envía el documento y devuelve la vista previa. Es el enfoque que la dirección del proyecto ya ha usado en otro producto, y es el mismo patrón de [ADR-0015](adr/0015-servicios-auxiliares.md).

**Condiciones:**

- Se convierte **una vez**, en un worker, y el resultado se guarda como un contenido más en el almacén de archivos, apuntando al hash del original. La segunda vez que alguien abre la entrega, no se convierte nada.
- El servicio no se expone a Internet y no comprueba permisos: eso ya pasó antes, en la capa de servicio.
- **Si no está disponible, la entrega se descarga.** La vista previa es una comodidad, no un requisito; no entra en `/api/readyz`.
- Un conversor es un analizador de formatos complejos escritos por terceros, es decir, una superficie de ataque. Va en su propio contenedor, sin red de salida y sin acceso a la base de datos.

**Se mantiene fuera del MVP.** Lo que cambia es que ya no está sin respuesta.

---

## D-11 — La página existe antes de responder: la ventana de hidratación

**Estado:** Resuelto · **Afecta a:** toda la interfaz y todas las pruebas e2e · **Detectado en:** T-012

Una página de Moodle llega del servidor ya funcional: el HTML es la interfaz, y los formularios responden desde el primer milisegundo porque el navegador los maneja de forma nativa. Una página de Nuxt llega renderizada pero **inerte**: hay un intervalo entre que el HTML se pinta y que Vue toma el control. Dentro de ese intervalo los controles se ven, se pueden pulsar, y lo que se escribe se pierde al hidratar.

Apareció como un fallo de prueba: Playwright seleccionaba un valor en un `select` y la página seguía mostrando el anterior. No era la prueba: era la ventana de hidratación, y a una persona con una conexión lenta le pasa igual.

**Qué se hace.** Decisión de la dirección del proyecto: **toda vista muestra un esqueleto de carga mientras no esté lista**, y Carbon ya trae esa pieza hecha. Se verificó contra el catálogo de Carbon (2026-12-17): existen esqueletos para tablas (`DataTableSkeleton`), para texto, para marcadores de posición genéricos (`SkeletonPlaceholder`), y la mayoría de los componentes traen su propia variante `skeleton`.

De modo que la regla para la fase 4 es:

1. Nada que modifique estado se pinta habilitado antes de poder responder. En la ventana de hidratación se ve el esqueleto, no el control.
2. El esqueleto es el **mismo componente** en su variante de carga, no una caja gris inventada: así la página no salta de tamaño al llegar el contenido.
3. Lo que no cambia estado —texto, encabezados, navegación— se pinta ya: no tiene sentido esconder contenido legible detrás de un esqueleto.
4. Las pruebas e2e esperan a una marca explícita de hidratación (`data-hydrated` en el contenedor), no a que el elemento sea visible.

**Entra como criterio de T-033** (componentes base): cada componente que acepta interacción declara su estado de carga, y hay una prueba que lo verifica.

**Lo que queda por vigilar:** un esqueleto que tarda poco parpadea y molesta más que esperar. En la fase 4 hay que fijar un retraso mínimo antes de mostrarlo. Es ajuste, no decisión de arquitectura.

---

## D-12 — Un fallo no capturado tumba el proceso entero, no solo la petición

**Estado:** Resuelto · **Afecta a:** T-015, todos los workers · **Detectado en:** T-015 · **ADR:** 0003, 0016

En PHP, un error fatal mata **la petición**. El resto del sitio ni se entera: el siguiente visitante estrena intérprete. Por eso Moodle puede permitirse que un observador mal escrito reviente; el daño llega hasta el borde de esa petición y ahí se queda.

En Node no hay ese borde. Un worker es un proceso que vive días, atiende cuatro colas y lleva el planificador. Una promesa rechazada sin capturar en el manejador de un solo trabajo termina el proceso —`unhandledRejection` es fatal por defecto desde Node 15—, y con él se van **las otras tres colas y el planificador**. Un fallo en el envío de un correo deja sin ejecutarse la limpieza del registro, que no tiene nada que ver.

La diferencia no es de grado. En Moodle, el radio de daño de un observador roto es una petición; aquí, de partida, es todo el trabajo de fondo de la instalación.

**Qué se hace.**

1. **Nada de trabajo se ejecuta en el proceso web.** Los observadores no corren en la petición: se encolan. El proceso web no tiene manejadores de trabajos que puedan tumbarlo.
2. **Cada trabajo corre dentro del consumidor de BullMQ**, que captura el fallo, lo convierte en un reintento con retroceso y acaba dejándolo en la cola de fallidos. Un trabajo que revienta no sale de su cola.
3. **El bucle del planificador no se rompe nunca.** Cada pasada va envuelta: si falla —Postgres reiniciándose, por ejemplo—, se anota y se reintenta a la siguiente. Un planificador que se muere en silencio es una avería que nadie ve hasta días después.
4. **Las tareas que fallan se replanifican como si hubieran ido bien**, con su error anotado. Reintentar de inmediato una tarea rota es cómo se llena un disco de registro en una noche. Para el trabajo que sí debe reintentarse están las colas.

**Lo que queda por vigilar:** la regla 1 depende de que nadie registre un manejador de trabajo en el proceso web «porque es más cómodo». Merece una comprobación automática cuando haya módulos (T-017).
