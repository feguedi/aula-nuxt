# Estrategia de pruebas

## Pirámide

| Nivel | Herramienta | Qué cubre | Cuándo corre |
|---|---|---|---|
| **Unitarias** | Vitest | Reglas de negocio puras: resolución de permisos, agregación de calificaciones, árboles de disponibilidad, finalización | Cada commit |
| **Integración / API** | Vitest + base de datos real en contenedor efímero | Cada endpoint: caso feliz, entrada inválida, sin sesión, sin capacidad | Cada commit |
| **Componentes** | Vitest + Testing Library | Componentes de `@aula/ui`: props, estados, teclado, accesibilidad | Cada commit |
| **Visuales** | Catálogo + comparación de imágenes | Fidelidad de los componentes | En el pull request |
| **e2e** | Playwright | Recorridos completos de persona usuaria | En el pull request y en `main` |
| **Accesibilidad** | axe (componente y página) | WCAG 2.1 AA | Cada commit (componentes), en el pull request (páginas) |
| **Carga** | k6 | Presupuesto de REQ-901 | Antes de cada entrega |

> Se usa base de datos **real** en las pruebas de API. Simular Prisma prueba el simulacro, no el sistema; y aquí la mitad de las reglas (cascadas, restricciones, transacciones) viven en la base de datos.

## Lo que hay que probar sí o sí

Estas cuatro áreas concentran casi todo el riesgo de un LMS:

1. **Resolución de permisos.** Pruebas de tabla con las combinaciones de los cuatro valores en tres niveles de contexto, incluyendo herencia, anulación y prohibición. Se escriben **antes** que cualquier cosa que dependa de permisos.
2. **Agregación de calificaciones.** Pruebas de tabla por estrategia, con casos de vacío, oculto, sobrescrito, descarte de las más bajas y pesos.
3. **Árboles de disponibilidad.** Pruebas de tabla de la lógica booleana, y una prueba que comprueba que la restricción se aplica **en la API**, no solo en la interfaz.
4. **Aislamiento de módulos.** Por cada módulo: desactivarlo y comprobar que el recorrido principal del sitio sigue en pie.

## Recorridos e2e del MVP

| # | Recorrido |
|---|---|
| E-01 | Acceso con Google de cuenta institucional nueva → alta con datos de SRH → panel |
| E-02 | Acceso de cuenta externa con invitación → consumo de la invitación → segundo acceso sin invitación |
| E-03 | Crear curso → añadir secciones → publicar material → matricular estudiantes |
| E-04 | Crear tarea → el estudiante entrega → el docente califica → el estudiante ve la calificación |
| E-05 | Crear foro → discusión y respuesta → notificación por correo recibida |
| E-06 | Crear cuestionario con 7 tipos de pregunta → el estudiante lo intenta → calificación automática |
| E-07 | Actividad restringida por fecha y por finalización: no accesible antes, accesible después |
| E-08 | Desactivar un módulo desde administración → el curso sigue funcionando |
| E-09 | Grupos separados en un foro: cada estudiante ve solo lo suyo |

## Datos de prueba

Un sembrado determinista (`pnpm db:seed`) crea un sitio pequeño pero completo: dos categorías, tres cursos, un docente, veinte estudiantes, grupos, una actividad de cada tipo del MVP y calificaciones. Las pruebas no crean su escenario desde cero salvo que prueben la creación.

## Cobertura

| Ámbito | Mínimo |
|---|---|
| `core/` | 85 % de líneas |
| `server/services/` | 80 % |
| `modules/*/server/` | 70 % |
| `packages/ui/` | 70 % |
| Global | 70 % |

La cobertura es un suelo, no un objetivo: un 90 % sin pruebas de los casos de error no vale nada.

## Reglas

- Una prueba que falla de forma intermitente se arregla o se borra el mismo día; no se vuelve a ejecutar y ya está.
- Cada corrección de defecto empieza con una prueba que lo reproduce.
- Cada REQ con prioridad MVP tiene al menos una prueba que lo verifica, enlazada en [traceability.md](traceability.md).
