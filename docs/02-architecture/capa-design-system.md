# Las tres capas de interfaz

![A-05 — Las tres capas de interfaz y la dirección única de la dependencia.](../assets/diagramas/a-05-capas-design-system.png)

Implementa [ADR-0002](adr/0002-estrategia-design-system.md).

## Capa 1 — `@aula/tokens`

Variables CSS y nada más. Sin JavaScript, sin componentes.

```
packages/tokens/
├── src/
│   ├── color.css        paleta institucional + roles semánticos
│   ├── spacing.css      escala de Carbon
│   ├── type.css         familias, tamaños, interlineados
│   ├── layout.css       radios, bordes, puntos de corte
│   ├── elevation.css    sombras
│   ├── motion.css       duraciones y curvas
│   └── themes/          claro, oscuro, alto contraste
└── dist/
```

Dos niveles de token:

| Nivel | Ejemplo | Para qué |
|---|---|---|
| **Primitivo** | `--aula-blue-60: #0f62fe` | La paleta cruda. No se usa en componentes |
| **Semántico** | `--aula-color-interactive`, `--aula-spacing-05` | Lo único que consumen los componentes |

Cambiar de tema es cambiar la asignación de los semánticos. Un componente que use un primitivo directamente es un error, y el lint lo marca.

> Pendiente P-01: los valores exactos de la paleta institucional.

## Capa 2 — `@aula/ui`

Componentes Vue con API estable. **Es el único lugar del repositorio donde se permite escribir CSS con valores**, y siempre a través de tokens semánticos.

```
packages/ui/
├── src/
│   ├── components/
│   │   ├── AButton/
│   │   │   ├── AButton.vue
│   │   │   ├── AButton.stories.ts
│   │   │   ├── AButton.spec.ts
│   │   │   └── README.md        ← ficha obligatoria
│   │   └── …
│   ├── composables/
│   └── wrappers/                ← envoltorios de @carbon/web-components, solo cliente
└── .storybook/
```

Cada componente trae su ficha: para qué sirve, props, slots, eventos, estados, notas de accesibilidad y si renderiza en servidor.

### Componentes propios frente a envoltorios

| Propios (Vue, con SSR) | Envoltorios de Carbon (solo cliente) |
|---|---|
| Botón, enlace, campos de texto, selección, casilla, interruptor, etiqueta, notificación, migas, pestañas, acordeón, modal, menú, paginación, tarjeta, lista, barra de progreso, esqueleto de carga | Tabla de datos, selector de fecha, combobox, árbol, panel lateral |

Criterio: se envuelve cuando el componente tiene gestión de foco compleja, navegación por teclado bidimensional, anuncios en vivo o estado interno no trivial. En todo lo demás, escribir uno propio sale más barato que domar uno ajeno.

Los envoltorios se cargan solo en cliente y reservan su espacio con un esqueleto, para no provocar saltos de diseño.

## Capa 3 — App y módulos

Solo importan de `@aula/ui` y `@aula/tokens`.

**Prohibido en la app y en los módulos:**
- importar de `@carbon/*` o de cualquier librería de UI de terceros;
- escribir valores de color, espacio, tipografía, radio o sombra;
- usar `!important` o selectores que alcancen el interior de un componente de la capa 2.

Lo que sí hace la app: componer componentes de la capa 2 en pantallas, y usar utilidades de disposición que la capa 2 publica.

## Cómo se hace cumplir

| Regla | Mecanismo |
|---|---|
| La app no importa Carbon | Regla de lint sobre los imports (T-032) |
| No hay valores crudos en CSS fuera de los tokens | Regla de Stylelint |
| Ningún componente usa tokens primitivos | Regla de Stylelint |
| Fidelidad visual | Pruebas visuales en el catálogo |
| Accesibilidad | Prueba de axe por componente, obligatoria para publicar |
