# Proceso para documentar una actividad (o cualquier módulo) del repositorio original

Este es el procedimiento obligatorio para convertir un módulo de Moodle en requisitos propios de aula-nuxt.
Se aplica a cada entrada de la sección 2 del [inventario](inventario-moodle.md) y, con adaptaciones obvias, a bloques, tipos de pregunta, métodos de matriculación y filtros.

**Repositorio de referencia:** `C:\Users\efernandez\Dev\moodle` (Moodle 6.0dev). Dentro de él, el código vive bajo `public/`.

> **Regla de licencia, sin excepciones.** Moodle es GPLv3. Se lee para **entender comportamiento**; se escribe con palabras propias. No se copia código, ni plantillas, ni cadenas de idioma, ni comentarios, ni fragmentos de SQL. Sí se pueden reutilizar: nombres de concepto de cara al usuario (“Tarea”, “Foro”), porque son vocabulario del dominio, y la *forma* de los estándares externos que Moodle también implementa (SCORM, LTI, Open Badges, iCal). Ver [ADR-0001](../02-architecture/adr/0001-alcance-y-licencia.md).

---

## Paso 0 — Abrir la tarea

Toma (o crea) la tarea `T-xxx` correspondiente en [TASKS.md](../plan/TASKS.md), ponla en `doing` y crea la rama `feat/T-xxx-slug`.

## Paso 1 — Leer el módulo en el original

Para la actividad `X`, recorre `public/mod/X/` en este orden y **toma notas, no código**:

| Archivo | Qué se saca de ahí |
|---|---|
| `db/install.xml` | Entidades, campos, tipos, claves, índices → punto de partida del modelo de datos |
| `db/access.php` | Capacidades que define y a qué roles se otorgan por defecto |
| `db/events.php`, `classes/event/` | Qué eventos emite y qué observa |
| `db/tasks.php`, `classes/task/` | Tareas programadas y ad hoc |
| `db/subplugins.json` | Si tiene subplugins → hay que modelar puntos de extensión |
| `db/services.php` | Operaciones que expone; guía el diseño de la API REST |
| `lib.php`, `locallib.php` | Reglas de negocio, callbacks del núcleo (calificación, finalización, backup, calendario) |
| `mod_form.php` | Ajustes de la instancia, es decir el formulario que ve el docente |
| `settings.php` | Ajustes globales del módulo (administración del sitio) |
| `lang/en/X.php` | Vocabulario y textos de ayuda → explican la intención de cada ajuste |
| `classes/privacy/provider.php` | Qué datos personales guarda; alimenta el inventario de privacidad |
| `backup/`, `classes/completion/`, `classes/search/` | Cómo participa en copia de seguridad, finalización y búsqueda |
| `tests/`, `tests/behat/*.feature` | **La mejor fuente de reglas de negocio.** Cada `.feature` es un caso de uso ya redactado |

Comandos útiles (ejemplos; ajusta `X`):

```powershell
Get-ChildItem -Recurse C:\Users\efernandez\Dev\moodle\public\mod\X -Filter *.feature | Select-Object FullName
```

```powershell
Select-String -Path C:\Users\efernandez\Dev\moodle\public\mod\X\db\access.php -Pattern "mod/X:"
```

## Paso 2 — Escribir la ficha funcional

Crea `docs/01-requirements/req/mod-X.md` a partir de [`_plantilla-modulo.md`](_plantilla-modulo.md). Debe contener, con tus palabras:

1. **Propósito** en dos o tres frases: qué problema pedagógico resuelve.
2. **Actores** y qué hace cada uno (estudiante, docente, docente sin edición, administrador).
3. **Casos de uso** numerados, derivados de los `.feature` y de los formularios.
4. **Entidades y campos**: tabla propia derivada de `install.xml`, ya **renombrada y normalizada** al estilo de aula-nuxt (ver [modelo de datos](../02-architecture/modelo-datos.md) para las convenciones). Marca qué campos se descartan y por qué.
5. **Ajustes de instancia** (lo del `mod_form`) y **ajustes globales** (lo de `settings.php`), cada uno con su valor por defecto.
6. **Capacidades** que el módulo define, con los permisos por defecto por rol.
7. **Integraciones con el núcleo**: ¿califica? ¿aporta finalización? ¿emite eventos? ¿crea eventos de calendario? ¿usa áreas de archivo? ¿se indexa en búsqueda? ¿tiene tareas programadas?
8. **Puntos de extensión** si el original tiene subplugins.
9. **Diferencias deliberadas respecto a Moodle**, con su justificación.
10. **Fuera de alcance** en esta oleada.

## Paso 3 — Derivar los REQ

Cada caso de uso se convierte en uno o más `REQ-xxx` dentro del archivo del área, siguiendo [`REQ-template.md`](REQ-template.md).
Criterios de aceptación en formato **Dado / cuando / entonces**, verificables sin ambigüedad. Un criterio que no se pueda convertir en una prueba automatizada está mal escrito.

## Paso 4 — Diseño y ADR

Si el módulo obliga a una decisión estructural (por ejemplo: cómo se modelan los intentos del cuestionario, o cómo se versiona una pregunta), se escribe un **ADR** en `docs/02-architecture/adr/`. Si no, basta con la ficha del paso 2.

## Paso 5 — Implementar

El módulo se implementa como **plugin** bajo `modules/mod-X/`, respetando el contrato de [sistema-de-plugins.md](../02-architecture/sistema-de-plugins.md): migración propia de Prisma, capacidades, eventos, rutas de API, componentes de UI y cadenas de idioma. Debe poder desactivarse sin romper el resto del sitio.

## Paso 6 — Probar

Mínimo por módulo: pruebas unitarias de las reglas de negocio, pruebas de API de cada operación, un recorrido e2e del caso de uso principal y una comprobación de accesibilidad de sus pantallas. Ver [estrategia de pruebas](../04-testing/estrategia.md).

## Paso 7 — Cerrar

- [ ] Ficha `mod-X.md` completa y enlazada desde el [inventario](inventario-moodle.md).
- [ ] REQ creados y con criterios verificables.
- [ ] Filas añadidas a [traceability.md](../04-testing/traceability.md).
- [ ] `CHANGELOG.md` actualizado.
- [ ] Tarea a `done` en [TASKS.md](../plan/TASKS.md).
- [ ] Definition of Done cumplido.

---

## Orden recomendado de documentación

El orden importa: cada módulo depende de que el anterior ya haya fijado vocabulario.

1. `resource`, `page`, `url` — los más simples; fijan el patrón de “actividad sin calificación”.
2. `assign` — fija calificación, entregas, archivos y flujo de trabajo del docente.
3. `forum` — fija discusión, suscripción, notificaciones y valoración.
4. `quiz` + banco de preguntas — el más complejo; documéntalo en dos tareas separadas (banco primero).
5. El resto, por orden de clasificación en el inventario (F2, luego F3).

## Trampas conocidas al leer el original

- **No confundas tabla con entidad.** Moodle normaliza poco y arrastra compatibilidad de 20 años; varias tablas suyas se funden en una entidad nuestra, y algunos campos (`timemodified` duplicados, flags muertos) no se replican.
- **`intro` + `introformat`** aparecen en casi todas las actividades: es la descripción enriquecida. En aula-nuxt es un campo único de HTML ya sanitizado.
- **Los `*_grades` de cada módulo no son el libro de calificaciones**: son la calificación propia del módulo, que luego se empuja al libro mediante el callback `*_grade_item_update`. Hay que modelar ambos lados.
- **`course_modules` guarda lo común** (visibilidad, finalización, restricciones, grupo) y la tabla del módulo guarda lo específico. Mantén esa separación: es lo que hace enchufables a las actividades.
- **Las cadenas de idioma documentan la intención**: `X_help` suele explicar una regla de negocio que no está clara en el código.
