# ADR-0002 — Estrategia de la librería de componentes

- **Estado:** Aceptado
- **Fecha:** 2026-12-14
- **Reemplaza:** versión previa en estado Propuesto

## Contexto

La app no debe estilizar por su cuenta ni depender de una librería de terceros concreta: si mañana se cambia Carbon por otra cosa, la lógica del LMS no debería enterarse. A la vez, reimplementar desde cero componentes complejos y bien resueltos (tabla de datos, selector de fecha) es tirar esfuerzo.

Existen librerías previas de la institución, pero el propietario decidió **no migrarlas**: se construye de cero.

## Decisión

**Estrategia híbrida en tres capas**, con dependencia estrictamente descendente:

1. **`@aula/tokens`** — variables CSS: la escala de Carbon (espaciado, tipografía, radios, sombras, movimiento, puntos de corte) con la paleta institucional como capa de marca. Sin componentes, sin JavaScript. Es el único lugar donde existen valores de color o de espacio.
2. **`@aula/ui`** — componentes Vue propios, con API estable de props, slots y eventos, que consumen únicamente tokens. Aquí dentro, y solo aquí, se permite envolver `@carbon/web-components` cuando reimplementar no compense; el consumidor no puede notarlo.
3. **App** — solo importa de `@aula/ui` y de `@aula/tokens`.

Criterio para envolver un web component de Carbon en lugar de reimplementar: el componente tiene comportamiento de accesibilidad complejo (gestión de foco, navegación por teclado bidimensional, anuncios en vivo) o estado interno no trivial. Candidatos: tabla de datos, selector de fecha, combobox, árbol, panel lateral. Todo lo demás —botón, campos, etiqueta, notificación, pestañas, migas, modal, paginación— se escribe como componente Vue propio.

Los web components de Carbon están basados en Lit y no renderizan en servidor: se cargan **solo en cliente**, con marcador de carga reservando su espacio para no provocar saltos de diseño. Esa restricción se documenta en la ficha de cada componente que los use.

## Alternativas consideradas

- **`@carbon/web-components` directo en toda la interfaz.** Máxima fidelidad, pero expone a la app a la API de Carbon, arrastra el problema de SSR a todas las pantallas y hace imposible cambiar de librería.
- **Wrappers Vue sobre una librería de componentes de terceros.** Integración cómoda, pero se hereda el modelo mental de esa librería y se paga doble mantenimiento para que parezca Carbon.
- **Todo propio, sin Carbon.** Control total y coste prohibitivo en los componentes complejos, justo donde más fácil es equivocarse en accesibilidad.

## Consecuencias

- Hay que mantener un catálogo de componentes (Storybook o Histoire) con una ficha por componente: API, estados, accesibilidad y si renderiza en servidor.
- Hace falta una regla de lint que prohíba a la app importar de Carbon o de cualquier librería de UI que no sea la capa 2 (tarea T-032).
- La fidelidad visual con Carbon es responsabilidad del equipo y se verifica con pruebas visuales.
- Cualquier componente nuevo nace en la capa 2, nunca dentro de una pantalla de la app.
