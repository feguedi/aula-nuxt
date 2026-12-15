# Sistema de módulos

Desarrolla [ADR-0006](adr/0006-sistema-de-plugins.md). Este documento es el contrato que debe cumplir quien escriba un módulo.

## Tipos de módulo

| Tipo | Prefijo de carpeta | Qué aporta |
|---|---|---|
| `mod` | `mod-` | Una actividad de curso |
| `enrol` | `enrol-` | Un método de matriculación |
| `format` | `format-` | Un formato de curso |
| `qtype` | `qtype-` | Un tipo de pregunta |
| `qbehaviour` | `qbehaviour-` | Un comportamiento de pregunta |
| `availability` | `availability-` | Una condición de restricción de acceso |
| `gradereport` | `gradereport-` | Un informe del libro de calificaciones |
| `message` | `message-` | Un canal de salida de notificación |
| `local` | `local-` | Extensión libre sin categoría |

## Anatomía

```
modules/mod-assign/
├── module.config.ts        manifiesto (obligatorio)
├── prisma/
│   └── schema.prisma       modelos propios, con prefijo mod_assign_
├── server/
│   ├── api/                rutas, montadas bajo /api/mod/assign
│   ├── services/           lógica de negocio
│   └── tasks/              tareas programadas y consumidores
├── app/
│   ├── pages/              vistas, montadas bajo la ruta del módulo
│   └── components/         componentes propios (consumen @aula/ui)
├── lang/
│   ├── es.json
│   └── en.json
├── tests/
└── README.md               ficha del módulo
```

## Manifiesto

```ts
// modules/mod-assign/module.config.ts
import { defineModule } from '@aula/core'

export default defineModule({
  component: 'mod_assign',
  type: 'mod',
  name: 'mod.assign.pluginname',
  version: '1.0.0',
  coreVersion: '^1.0.0',
  dependencies: [],

  capabilities: [
    { name: 'mod/assign:addinstance', contextLevel: 'course', risk: ['xss'],
      defaults: { editingteacher: 'allow', manager: 'allow' } },
    { name: 'mod/assign:submit', contextLevel: 'module',
      defaults: { student: 'allow' } },
    { name: 'mod/assign:grade', contextLevel: 'module', risk: ['personal'],
      defaults: { editingteacher: 'allow', teacher: 'allow' } },
  ],

  events: {
    emits: ['mod.assign.submitted', 'mod.assign.graded'],
    observes: { 'core.course.module.deleted': 'onModuleDeleted' },
  },

  tasks: [
    { name: 'sendReminders', schedule: '0 * * * *' },
  ],

  grading: { hasGradeItem: true, supportsScales: true },
  completion: { rules: ['submitted', 'graded', 'passed'] },
  files: { areas: ['intro', 'submission', 'feedback'] },
  privacy: { stores: ['submissions', 'grades', 'comments'] },
})
```

El manifiesto es **declarativo a propósito**: el núcleo necesita saber qué aporta un módulo sin ejecutarlo, para poder mostrarlo en administración y para poder desactivarlo sin efectos colaterales.

## Ciclo de vida

![A-06 — Ciclo de vida de un módulo: desactivar no borra datos.](../assets/diagramas/a-06-ciclo-vida-modulo.png)

| Operación | Qué pasa |
|---|---|
| **Descubrimiento** | Al arrancar, se leen los manifiestos presentes y se comparan con la tabla `plugin` |
| **Instalación** | Se aplican sus migraciones, se registran capacidades y ajustes, queda desactivado |
| **Activación** | Se registran rutas, observadores y tareas; aparece en la interfaz |
| **Actualización** | Si la versión del manifiesto supera la instalada, se aplican migraciones pendientes antes de aceptar peticiones |
| **Desactivación** | Se retiran rutas, observadores y tareas. **Los datos se conservan** |
| **Desinstalación** | Operación explícita, con confirmación: revierte migraciones, borra capacidades, ajustes y archivos |

## Reglas de aislamiento

1. Un módulo **no importa de otro módulo**. Si necesita algo de otro, pasa por el núcleo o por un evento.
2. El núcleo **no importa de ningún módulo**. Nunca. Verificado con lint.
3. Un módulo solo toca sus propias tablas. Para tocar las del núcleo usa los servicios de `@aula/core`.
4. Un módulo nunca escribe directamente en `grade_grade`: empuja su calificación por la API de calificaciones.
5. Un módulo nunca guarda archivos por su cuenta: usa la API de archivos con su componente y su área.
6. Un módulo no estiliza: usa `@aula/ui` y `@aula/tokens`.

## Qué pasa cuando un módulo está desactivado

Es el caso que más fácil se rompe, así que está definido con precisión:

- La actividad **no desaparece** del curso: se muestra como marcador inerte. Para quien puede editar, con un aviso que explica que el módulo está desactivado; para el resto, oculta.
- Sus rutas de API responden 404.
- Sus ítems de calificación quedan marcados como no disponibles y **no se borran ni se recalculan**.
- Sus eventos de calendario se ocultan.
- Sus tareas no se planifican.
- Reactivarlo devuelve todo a su sitio, sin pérdida.

Hay una prueba automatizada por módulo que comprueba exactamente esto (REQ-088).

## Migraciones de varias fuentes

Cada módulo tiene su propio historial de migraciones bajo `modules/<m>/prisma/migrations/`. El núcleo aplica, en orden: primero las suyas, luego las de los módulos activados, cada una en su propia transacción. Las tablas de un módulo llevan su prefijo, lo que hace imposible una colisión de nombres.

## Cómo se crea un módulo

1. Documenta primero, siguiendo [el proceso](../01-requirements/proceso-documentar-actividad.md).
2. `pnpm gen:module mod-<nombre>` crea el esqueleto a partir de la plantilla.
3. Declara el manifiesto antes de escribir código.
4. Implementa servicios y pruebas, luego las rutas, luego la interfaz.
5. Comprueba que se puede desactivar.
