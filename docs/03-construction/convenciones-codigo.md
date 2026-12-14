# Convenciones de código

## Idioma

- **Identificadores, nombres de archivo, nombres de rama y mensajes de commit: inglés.**
- **Comentarios, documentación y cadenas de interfaz en español** (las cadenas, en catálogos, nunca en el código).

## Nombres

| Elemento | Estilo | Ejemplo |
|---|---|---|
| Archivos de componente Vue | `PascalCase.vue` | `CourseSectionList.vue` |
| Componentes de `@aula/ui` | prefijo `A` | `AButton`, `ADataTable` |
| Composables | `useAlgo` | `useCourse` |
| Servicios | `nombreService` | `gradeService` |
| Tipos e interfaces | `PascalCase`, sin prefijo `I` | `GradeItem` |
| Constantes | `SCREAMING_SNAKE_CASE` | `MAX_UPLOAD_SIZE` |
| Rutas de API | `kebab-case` en plural | `/course-categories` |
| Tablas | `snake_case` singular | `grade_item` |
| Eventos | `componente.objeto.acción` | `mod.assign.submitted` |
| Capacidades | `componente:acción` | `mod/assign:grade` |
| Claves de idioma | `componente.sección.clave` | `mod.assign.submitButton` |

## Patrones obligatorios

### 1. La autorización va en el servicio

```ts
// ✗ mal: la comprobación en el controlador se salta desde cualquier otro llamador
export default defineEventHandler(async (event) => {
  if (!await can(user, 'moodle/course:update', ctx)) throw forbidden()
  return courseService.update(id, data)
})

// ✓ bien
export const courseService = {
  async update(actor: User, id: CourseId, data: CourseUpdate) {
    const context = await contextService.forCourse(id)
    await access.require(actor, 'moodle/course:update', context)
    // …
  },
}
```

### 2. Toda entrada externa se valida en el límite

```ts
const schema = z.object({ fullname: z.string().min(1).max(254) })
const input = schema.parse(await readBody(event))
```

Esto incluye variables de entorno, que se validan una sola vez al arrancar y se exponen tipadas.

### 3. Las transacciones envuelven la unidad de negocio completa

Crear un curso crea curso, contexto, sección 0, instancia de matriculación manual y asignación de rol. O todo, o nada.

### 4. Nada de trabajo largo en la petición

Enviar correo, recalcular calificaciones de un curso entero, indexar, analizar con antivirus: todo encolado.

### 5. Los errores de negocio son tipos, no cadenas

```ts
throw new BusinessError('submission_closed', { closedAt })
```

### 6. Sin consultas N+1

Las vistas de lista cargan en lote. Hay una comprobación en las pruebas que cuenta consultas en las rutas críticas.

### 7. Nada de `any`, nada de `@ts-ignore`

Ver [ADR-0007](../02-architecture/adr/0007-typescript-estricto.md).

## Vue

- `<script setup lang="ts">` siempre.
- Props y emits tipados con genéricos, sin objetos de opciones.
- Un componente que supere ~200 líneas o mezcle obtención de datos con presentación se parte.
- Nada de estilos globales fuera de la capa 2.

## Comentarios

Se comenta **por qué**, no qué. Un comentario que repite el código sobra. Las reglas de negocio no evidentes llevan comentario con enlace al REQ que las origina.

## Herramientas

| Herramienta | Para qué |
|---|---|
| ESLint + `@nuxt/eslint` | Lint de TypeScript y Vue, más las reglas propias de capas |
| Stylelint | Prohibición de valores crudos y de tokens primitivos |
| Prettier | Formato |
| `vue-tsc` | Comprobación de tipos |
| `knip` | Código y dependencias sin usar |
