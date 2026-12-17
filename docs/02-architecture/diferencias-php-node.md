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

---

## D-03 — No hay `max_execution_time` ni `memory_limit` por petición

**Estado:** Mitigado · **Afecta a:** T-015, T-016, T-088 · **Detectado en:** T-010

PHP corta una petición que se pasa de tiempo o de memoria, y las demás siguen. En Node un bucle síncrono largo —parsear un XML de preguntas grande, calcular la agregación de un libro de calificaciones de 2 000 personas— **bloquea todas las peticiones del proceso**, no solo la suya.

**Qué se hace:** la regla 6 de `AGENTS.md` ("ninguna petición web hace trabajo largo: lo encola") deja de ser una buena práctica y pasa a ser una condición de supervivencia. Todo lo pesado va a worker. Además, tiempo máximo por petición en el borde y vigilancia del retraso del bucle de eventos en las métricas.

**Coste:** operaciones que en Moodle son síncronas (importar preguntas, recalcular un libro) aquí devuelven "en proceso" y notifican al terminar. Es una diferencia **visible para la persona usuaria** y hay que diseñarla, no esconderla.

---

## D-04 — Moodle carga código de plugins en caliente; Node no

**Estado:** Mitigado · **Afecta a:** T-017 · **ADR:** 0006

Moodle descubre los plugins recorriendo directorios e incluye su PHP en el momento. Instalar un plugin es copiar una carpeta. En Node, con ESM y empaquetado, no se puede incorporar código nuevo a un proceso en marcha de forma fiable: los módulos se resuelven al construir.

**Qué se hace:** "activar y desactivar en caliente" significa **activar y desactivar el registro** de un módulo ya presente en la imagen: sus rutas dejan de responder, sus tareas dejan de planificarse, sus datos se conservan. Instalar un módulo **nuevo** exige una construcción y un despliegue.

**Consecuencia para los criterios de T-017:** "un módulo de ejemplo se instala, activa, desactiva y desinstala desde administración" se entiende sobre módulos presentes en la imagen. Queda anotado aquí para que nadie lo lea como carga dinámica de código.

---

## D-05 — Las subidas de archivo no llegan ya escritas en disco

**Estado:** Resuelto · **Afecta a:** T-016 · **ADR:** 0009

PHP escribe los archivos subidos en un temporal y entrega una ruta. Node entrega un flujo: hay que consumirlo, calcular el hash mientras pasa y decidir el límite de tamaño antes de haber leído nada.

**Qué se hace:** se procesa en flujo, calculando el SHA-256 al vuelo hacia un temporal, con el límite aplicado durante la lectura y no después. Encaja bien con el almacenamiento por contenido: el hash sale gratis del mismo recorrido.

---

## D-06 — Los decimales

**Estado:** Resuelto · **Afecta a:** T-060, T-061, T-084 · **ADR:** 0004

Ni PHP ni JavaScript tienen decimales exactos por defecto: los dos usan coma flotante de 64 bits. La diferencia es que Moodle arrastra décadas de redondeos conocidos en el libro de calificaciones y JavaScript suma un problema propio: los enteros grandes de Postgres (`bigint`) no caben en `number`.

**Qué se hace:** las calificaciones son `Decimal` de Prisma sobre `numeric` de Postgres de punta a punta; nunca `number`. Los identificadores `bigint` se tratan como `bigint` o como cadena, jamás como `number`. Pruebas de tabla de la agregación con valores que exponen el redondeo.

---

## D-07 — Internacionalización

**Estado:** Resuelto · **Afecta a:** T-092 · **ADR:** 0012

Punto en que Node **no** está peor: Node 22+ incluye ICU completo, de modo que `Intl` cubre formato de fechas, números, plurales y ordenación sin dependencias. Moodle resuelve esto con `mbstring`, `intl` y una capa propia de cadenas.

La parte que sí hay que construir es el catálogo de cadenas por componente, que en Moodle es `lang/*/`. Sin novedad respecto a lo decidido.

---

## D-11 — La página existe antes de responder: la ventana de hidratación

**Estado:** Mitigado · **Afecta a:** toda la interfaz y todas las pruebas e2e · **Detectado en:** T-012

Una página de Moodle llega del servidor ya funcional: el HTML es la interfaz, y
los formularios responden desde el primer milisegundo porque el navegador los
maneja de forma nativa. Una página de Nuxt llega renderizada pero **inerte**:
hay un intervalo entre que el HTML se pinta y que Vue toma el control. Dentro de
ese intervalo los controles se ven, se pueden pulsar, y lo que se escribe se
pierde al hidratar.

Apareció como un fallo de prueba: Playwright seleccionaba un valor en un `select`
y la página seguía mostrando el anterior. No era la prueba: era la ventana de
hidratación, y a una persona con una conexión lenta le pasa igual.

**Qué se hace:** las pruebas esperan a una marca explícita de hidratación
(`data-hydrated` en el contenedor) en lugar de a que el elemento sea visible.
Para la interfaz, la regla es que ningún control que modifique estado se pinte
habilitado antes de poder responder.

**Queda por decidir** en la fase 4: si esa espera se resuelve con estado
deshabilitado, con esqueleto de carga, o con las dos cosas según el control.
Se recoge en el criterio de T-033.

## Pendientes de evaluar

Se irán resolviendo y documentando cuando la fase correspondiente los toque.

| # | Asunto | Fase |
|---|---|---|
| D-08 | Sanitización de HTML en servidor: Moodle usa HTMLPurifier, que no tiene un equivalente de madurez comparable en Node | 7 (T-081) |
| D-09 | Antivirus: Moodle invoca `clamscan` como proceso; en Node conviene hablar con `clamd` por socket desde un worker | 2 (T-016) |
| D-10 | Conversión de documentos para la vista previa de entregas (en Moodle, `fileconverter`) | fuera del MVP |
