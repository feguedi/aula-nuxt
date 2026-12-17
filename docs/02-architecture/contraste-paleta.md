# Contraste de la paleta institucional

**Qué es esto.** La paleta institucional está fijada por la dirección del proyecto en [TASKS.md § T-030](../plan/TASKS.md). Este documento dice, para cada uso y cada tema, **qué variante se puede poner sobre qué fondo** y cuál no llega al contraste que exige [REQ-900](../01-requirements/no-funcionales.md).

Quien construya un componente debería poder mirar la tabla de [tokens semánticos](#tokens-semánticos-propuestos), elegir un nombre y no volver a pensar en números.

- **Trazabilidad:** REQ-900 → ADR-0002 → T-030 → `packages/tokens/src/color/contrast.test.ts`
- **Riesgo asociado:** R-014

> **La paleta no se retoca.** Cuando un par no llega al umbral, la respuesta de este documento es siempre *«usa esta otra variante de la misma rampa»*, nunca *«cambia el hexadecimal»*.

## Cómo se produce y cómo se vuelve a producir

Las tablas del anexo las genera un script, no una persona:

```powershell
pnpm run tokens:contraste
```

- Fórmula: luminancia relativa y razón de contraste de [WCAG 2.1](https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio), implementadas en `packages/tokens/src/color/contrast.ts`.
- Las razones se publican **truncadas** a dos decimales, nunca redondeadas hacia arriba: un 4.497 se imprime `4.49`, para que ningún par parezca que cumple cuando no cumple.
- `pnpm run tokens:contraste -- --check` no imprime tablas y sale con código 1 si algún par declarado deja de cumplir. Es el mismo criterio que la prueba.

**La garantía es la prueba, no el documento.** `packages/tokens/src/color/contrast.test.ts` recorre par por par todos los pares declarados, en los dos temas, y falla con el número exacto si alguno baja del umbral. Si falla, se reasigna el token semántico; no se baja el umbral.

## Los umbrales

| Uso | Umbral | Criterio de WCAG 2.1 AA |
|---|---|---|
| Texto normal (< 24 px, o < 19 px en negrita) | 4.5:1 | 1.4.3 Contraste (mínimo) |
| Texto grande (≥ 24 px, o ≥ 19 px en negrita) | 3:1 | 1.4.3 Contraste (mínimo) |
| Controles, bordes de control, iconos informativos | 3:1 | 1.4.11 Contraste no textual |
| Indicador de foco | 3:1 | 1.4.11 Contraste no textual |

Quedan **exentos**: el texto y los bordes de un control deshabilitado, los logotipos y los elementos puramente decorativos (un divisor que no transmite información). Por eso `texto-deshabilitado` y `borde-sutil` no tienen par declarado: no es un descuido.

## Las tres capas

Carbon organiza el color por capas y no por colores sueltos: el mismo token cambia de valor según sobre qué esté. Aquí se usan tres, las mismas en los dos temas, y todo el análisis se hace contra ellas.

| Capa | Para qué | Tema claro | Tema oscuro |
|---|---|---|---|
| `fondo` | Fondo de la página | `blanco` `#ffffff` | `gris-950` `#161616` |
| `superficie` | Tarjetas, paneles, menús | `gris-100` `#f6f6f6` | `gris-900` `#262626` |
| `campo` | Fondo de campos de formulario | `gris-200` `#e8e8e8` | `gris-800` `#3d3d3d` |

La capa más exigente es siempre `campo`: tiene el contraste más bajo contra todo lo demás. **Si una variante funciona sobre `campo`, funciona en las tres.**

## El gris: sí hace falta extenderlo

La paleta institucional trae un solo gris, `#F6F6F6`. Es una superficie clara y nada más: con él no se puede pintar texto, ni bordes, ni el fondo del tema oscuro. Sin más grises no hay tema oscuro y no hay texto primario.

La rampa neutra de `packages/tokens/src/color/palette.ts` extiende ese valor **manteniéndolo intacto en el grado 100** y añadiendo peldaños sin tinte (R = G = B), para que el gris no arrastre al naranja ni al azul hacia ningún lado. Es una suposición explícita, registrada como **P-14** en [00-contexto.md](../00-contexto.md), no una decisión de la dirección.

| Grado | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Hex | `#fbfbfb` | **`#f6f6f6`** | `#e8e8e8` | `#d4d4d4` | `#a8a8a8` | `#8d8d8d` | `#6f6f6f` | `#525252` | `#3d3d3d` | `#262626` | `#161616` |

## Lo que sale del análisis

### Tema claro

**El naranja de marca no es un color de texto.** `#FF6E00` (`naranja-claro-500`) da **2.80:1** sobre blanco: no llega ni a texto grande ni a control. No es un defecto de la paleta —es un naranja saturado, y los naranjas saturados se comportan así—, pero obliga a decidir dónde se usa.

| Si quieres… | Sobre `fondo` | Sobre `superficie` | Sobre `campo` |
|---|---|---|---|
| Naranja como **texto** | `naranja-claro-700` (6.70) | `naranja-claro-700` (6.20) | `naranja-claro-700` (5.46) |
| Naranja como **control o texto grande** | `naranja-claro-600` (4.23) | `naranja-claro-600` (3.91) | `naranja-claro-600` (3.45) |
| Naranja `#FF6E00` tal cual | ✘ 2.80 | ✘ 2.59 | ✘ 2.29 |

**El azul de marca casi llega a todas partes.** `#006EBF` (`azul-claro-600`) vale como texto sobre `fondo` (5.27) y sobre `superficie` (4.87), pero sobre `campo` se queda en **4.30** y no cumple. Un enlace dentro de un campo —texto de ayuda, una opción de un desplegable— necesita `azul-claro-700` (5.59). Para no tener que acordarse de la excepción, el token `enlace` usa `azul-claro-700` en las tres capas.

**Los grises se cortan un peldaño antes de lo que parece.** `gris-600` sirve para texto sobre `fondo` (5.02) y `superficie` (4.64), pero sobre `campo` da **4.10**: el texto secundario es `gris-700`. Lo mismo con los bordes: `gris-500` se queda en **2.70** sobre `campo`, así que el borde interactivo es `gris-600`.

### Tema oscuro

**El azul oscuro de marca no se puede usar como primer plano.** `#004A87` (`azul-oscuro-800`) da 2.00, 1.67 y 1.20 sobre las tres capas. No es texto, no es icono, no es borde: es un color de **relleno**, y sobre él el texto blanco da 9.01. Para azul en primer plano, `azul-oscuro-300` (9.65 / 8.07 / 5.79) funciona en las tres capas; `azul-oscuro-400` vale para controles pero sobre `campo` se queda en 4.25 y no llega a texto.

**El naranja oscuro de marca funciona, pero solo en la capa de abajo.** `#E9511D` (`naranja-oscuro-500`) da 4.87 sobre `fondo` —cumple—, 4.07 sobre `superficie` —solo texto grande o control— y 2.92 sobre `campo` —nada—. Para naranja como texto en cualquier capa, `naranja-oscuro-300` (9.19 / 7.68 / 5.51).

**Los grises se cortan igual que en claro, un peldaño antes.** Texto secundario `gris-400` (7.61 / 6.36 / **4.56**, por los pelos); `gris-500` falla sobre `campo` con 3.27. Bordes `gris-500` (5.45 / 4.55 / 3.27); `gris-600` falla sobre `campo` con 2.16.

### Los botones, que es donde se concentra el problema

**Botón principal, tema claro.** Se conserva el naranja de marca tal cual como relleno, con texto `gris-950` encima (**6.44**, cumple de sobra). Lo que no se sostiene es el **límite del botón**: `#FF6E00` da 2.80 contra el fondo blanco, por debajo del 3:1 de 1.4.11, así que el botón se difumina en la página. Por eso `accion-primaria-borde` existe y es obligatorio: `naranja-claro-700`, a 6.70 contra el fondo. La alternativa sería oscurecer el relleno hasta `naranja-claro-700` y perder la marca; esta no la pierde.

**Hover y activo del botón principal aclaran, no oscurecen.** Es contraintuitivo, y tiene una razón aritmética: en `naranja-claro-600` el mejor texto posible es el negro puro, a 4.96, y el blanco se queda en 4.23 — un peldaño más oscuro y ningún texto cumple. Aclarar sí funciona: `naranja-claro-400` con `gris-950` da 7.74, y `naranja-claro-300` da 9.51.

**Botón principal, tema oscuro.** Relleno `#E9511D`, texto `gris-950` (4.87). El relleno sí delimita contra `fondo` (4.87) y `superficie` (4.07), pero sobre `campo` cae a 2.92; el borde `naranja-oscuro-300` cubre las tres (9.19 / 7.68 / 5.51).

**Botón secundario, tema oscuro: el anclaje no sirve de relleno solo.** `#004A87` con texto blanco da 9.01, perfecto para el texto, pero el relleno contra el fondo da **2.00** y el botón desaparece. El relleno es `azul-oscuro-600` (3.85 contra `fondo`, 3.22 contra `superficie`, texto blanco a 4.69), y `#004A87` se queda como estado **activo**, donde el botón ya está delimitado por el foco y el puntero. Sobre `campo` ni siquiera `azul-oscuro-600` llega (2.31): ahí el botón secundario necesita borde.

**El foco.** En tema claro `azul-claro-600` cumple contra las tres capas (5.27 / 4.87 / 4.30); en tema oscuro, blanco (18.09 / 15.13 / 10.86). Para que el anillo también se vea **dentro** de un relleno de marca hace falta un anillo interior, como el `$focus-inset` de Carbon: `foco-interno` es `gris-950` en los dos temas, porque los rellenos de acción son claros en ambos y un anillo blanco sobre `#FF6E00` se queda en 2.80.

## Tokens semánticos propuestos

Un componente **nunca** nombra un primitivo (`azul-claro-600`): nombra un papel (`enlace`, `accion-primaria-fondo`). Cambiar de tema reasigna estos tokens y nada más — es el segundo criterio de T-030.

La estructura del nombre sigue la convención de Carbon: **grupo** primero (`fondo`, `texto`, `borde`, `icono`), **papel** después, **estado de interacción** al final (`-hover`, `-activo`). Carbon agrupa sus tokens en `background`, `layer`, `field`, `border`, `text`, `link`, `icon` y `support`; aquí se usan los mismos grupos, en español, como exige la regla 10 de [AGENTS.md](../../AGENTS.md). El grupo `support` —error, aviso, éxito, información— **no está**: la paleta institucional no lo cubre. Ver P-15.

La asignación vive en `packages/tokens/src/color/tokens-semanticos.ts`, y la tabla del [anexo](#tokens-semánticos) se genera de ahí. Los números que la respaldan están en «Pares declarados», también en el anexo.

### Cómo elegir, en una frase por caso

| Quiero pintar… | Token |
|---|---|
| Un párrafo, un título | `texto-primario` |
| Una etiqueta, un texto de ayuda, una fecha | `texto-secundario` |
| Un enlace | `enlace` |
| Un destacado en naranja de marca | `texto-de-marca` |
| Un icono que significa algo | `icono-primario` o `icono-secundario` |
| Un divisor decorativo | `borde-sutil` (exento de contraste) |
| El borde de un campo, una casilla, un interruptor | `borde-interactivo` |
| El botón que remata la pantalla | `accion-primaria-fondo` + `-texto` + `-borde` |
| Un botón de apoyo | `accion-secundaria-fondo` + `-texto` |
| El anillo de foco | `foco`, y `foco-interno` dentro de un relleno |

### Lo que falta y no se inventa

Tres cosas no se pueden decidir con lo que hay. Están registradas en [00-contexto.md](../00-contexto.md) y aquí se sigue con la suposición explícita:

| # | Falta | Suposición con la que se sigue |
|---|---|---|
| P-14 | La rampa neutra completa: la paleta trae un solo gris | Rampa neutra sin tinte, con `#F6F6F6` intacto en el grado 100 |
| P-15 | Los colores de estado: error, aviso, éxito, información | No se definen. Ningún componente de T-033 los usa hasta que estén |
| P-16 | Si las pantallas del MVP necesitan modo de alto contraste | No se construye; los tokens semánticos dejan sitio para un tercer tema |

---

## Anexo — tablas generadas

<!-- Generado por packages/tokens/scripts/report-contrast.ts. No editar a mano. -->

### Tema claro

Capas: `fondo` = `#ffffff`, `superficie` = `#f6f6f6`, `campo` = `#e8e8e8`.

#### `naranja-claro` — tema claro

| variante | hex | sobre `fondo` | sobre `superficie` | sobre `campo` |
| --- | --- | --- | --- | --- |
| `naranja-claro-50` | `#fff1e5` | 1.10 · — | 1.02 · — | 1.10 · — |
| `naranja-claro-100` | `#ffe2cc` | 1.23 · — | 1.14 · — | 1.00 · — |
| `naranja-claro-200` | `#ffc599` | 1.53 · — | 1.41 · — | 1.25 · — |
| `naranja-claro-300` | `#ffa866` | 1.90 · — | 1.75 · — | 1.55 · — |
| `naranja-claro-400` | `#ff8b33` | 2.33 · — | 2.16 · — | 1.90 · — |
| `naranja-claro-500` | `#ff6e00` | 2.80 · — | 2.59 · — | 2.29 · — |
| `naranja-claro-600` | `#cc5800` | 4.23 · grande/control | 3.91 · grande/control | 3.45 · grande/control |
| `naranja-claro-700` | `#994200` | **6.70** · texto | **6.20** · texto | **5.46** · texto |
| `naranja-claro-800` | `#662c00` | **10.90** · texto | **10.09** · texto | **8.90** · texto |
| `naranja-claro-900` | `#331600` | **16.72** · texto | **15.47** · texto | **13.65** · texto |
| `naranja-claro-950` | `#240f00` | **18.36** · texto | **16.99** · texto | **14.99** · texto |

#### `naranja-oscuro` — tema claro

| variante | hex | sobre `fondo` | sobre `superficie` | sobre `campo` |
| --- | --- | --- | --- | --- |
| `naranja-oscuro-50` | `#fef4ee` | 1.08 · — | 1.00 · — | 1.13 · — |
| `naranja-oscuro-100` | `#fce7d8` | 1.19 · — | 1.10 · — | 1.02 · — |
| `naranja-oscuro-200` | `#f8cbb0` | 1.48 · — | 1.37 · — | 1.21 · — |
| `naranja-oscuro-300` | `#f4a77d` | 1.96 · — | 1.82 · — | 1.60 · — |
| `naranja-oscuro-400` | `#ee7a49` | 2.79 · — | 2.58 · — | 2.28 · — |
| `naranja-oscuro-500` | `#e9511d` | 3.71 · grande/control | 3.43 · grande/control | 3.02 · grande/control |
| `naranja-oscuro-600` | `#db3f1b` | 4.43 · grande/control | 4.10 · grande/control | 3.61 · grande/control |
| `naranja-oscuro-700` | `#b62e18` | **6.18** · texto | **5.72** · texto | **5.05** · texto |
| `naranja-oscuro-800` | `#91261b` | **8.41** · texto | **7.78** · texto | **6.86** · texto |
| `naranja-oscuro-900` | `#752219` | **10.50** · texto | **9.71** · texto | **8.57** · texto |
| `naranja-oscuro-950` | `#3f0e0b` | **16.41** · texto | **15.19** · texto | **13.40** · texto |

#### `azul-claro` — tema claro

| variante | hex | sobre `fondo` | sobre `superficie` | sobre `campo` |
| --- | --- | --- | --- | --- |
| `azul-claro-50` | `#f0f8ff` | 1.07 · — | 1.00 · — | 1.14 · — |
| `azul-claro-100` | `#e0effe` | 1.17 · — | 1.08 · — | 1.04 · — |
| `azul-claro-200` | `#b9e1fe` | 1.37 · — | 1.27 · — | 1.12 · — |
| `azul-claro-300` | `#7cc9fd` | 1.80 · — | 1.67 · — | 1.47 · — |
| `azul-claro-400` | `#36adfa` | 2.46 · — | 2.28 · — | 2.01 · — |
| `azul-claro-500` | `#0c93eb` | 3.28 · grande/control | 3.04 · grande/control | 2.68 · — |
| `azul-claro-600` | `#006ebf` | **5.27** · texto | **4.87** · texto | 4.30 · grande/control |
| `azul-claro-700` | `#015ca3` | **6.86** · texto | **6.34** · texto | **5.59** · texto |
| `azul-claro-800` | `#064f86` | **8.50** · texto | **7.86** · texto | **6.93** · texto |
| `azul-claro-900` | `#0b426f` | **10.38** · texto | **9.60** · texto | **8.47** · texto |
| `azul-claro-950` | `#072a4a` | **14.59** · texto | **13.50** · texto | **11.90** · texto |

#### `azul-oscuro` — tema claro

| variante | hex | sobre `fondo` | sobre `superficie` | sobre `campo` |
| --- | --- | --- | --- | --- |
| `azul-oscuro-50` | `#eff7ff` | 1.08 · — | 1.00 · — | 1.13 · — |
| `azul-oscuro-100` | `#deeeff` | 1.18 · — | 1.09 · — | 1.03 · — |
| `azul-oscuro-200` | `#b6deff` | 1.41 · — | 1.30 · — | 1.15 · — |
| `azul-oscuro-300` | `#76c5ff` | 1.87 · — | 1.73 · — | 1.53 · — |
| `azul-oscuro-400` | `#2da9ff` | 2.55 · — | 2.36 · — | 2.08 · — |
| `azul-oscuro-500` | `#0291f5` | 3.29 · grande/control | 3.04 · grande/control | 2.69 · — |
| `azul-oscuro-600` | `#0075d2` | **4.69** · texto | 4.34 · grande/control | 3.82 · grande/control |
| `azul-oscuro-700` | `#005caa` | **6.74** · texto | **6.24** · texto | **5.50** · texto |
| `azul-oscuro-800` | `#004a87` | **9.01** · texto | **8.34** · texto | **7.35** · texto |
| `azul-oscuro-900` | `#074073` | **10.55** · texto | **9.76** · texto | **8.61** · texto |
| `azul-oscuro-950` | `#04284d` | **14.83** · texto | **13.72** · texto | **12.10** · texto |

#### `gris` — tema claro

| variante | hex | sobre `fondo` | sobre `superficie` | sobre `campo` |
| --- | --- | --- | --- | --- |
| `gris-50` | `#fbfbfb` | 1.03 · — | 1.04 · — | 1.18 · — |
| `gris-100` | `#f6f6f6` | 1.08 · — | 1.00 · — | 1.13 · — |
| `gris-200` | `#e8e8e8` | 1.22 · — | 1.13 · — | 1.00 · — |
| `gris-300` | `#d4d4d4` | 1.48 · — | 1.37 · — | 1.20 · — |
| `gris-400` | `#a8a8a8` | 2.37 · — | 2.20 · — | 1.94 · — |
| `gris-500` | `#8d8d8d` | 3.31 · grande/control | 3.07 · grande/control | 2.70 · — |
| `gris-600` | `#6f6f6f` | **5.02** · texto | **4.64** · texto | 4.10 · grande/control |
| `gris-700` | `#525252` | **7.81** · texto | **7.23** · texto | **6.37** · texto |
| `gris-800` | `#3d3d3d` | **10.86** · texto | **10.05** · texto | **8.86** · texto |
| `gris-900` | `#262626` | **15.13** · texto | **14.00** · texto | **12.35** · texto |
| `gris-950` | `#161616` | **18.09** · texto | **16.74** · texto | **14.76** · texto |

#### Variante más próxima al color pleno que todavía llega — tema claro

| rampa | capa | mínima para texto (4.5:1) | mínima para control (3:1) |
| --- | --- | --- | --- |
| `naranja-claro` | `fondo` | `naranja-claro-700` (6.70) | `naranja-claro-600` (4.23) |
| `naranja-claro` | `superficie` | `naranja-claro-700` (6.20) | `naranja-claro-600` (3.91) |
| `naranja-claro` | `campo` | `naranja-claro-700` (5.46) | `naranja-claro-600` (3.45) |
| `naranja-oscuro` | `fondo` | `naranja-oscuro-700` (6.18) | `naranja-oscuro-500` (3.71) |
| `naranja-oscuro` | `superficie` | `naranja-oscuro-700` (5.72) | `naranja-oscuro-500` (3.43) |
| `naranja-oscuro` | `campo` | `naranja-oscuro-700` (5.05) | `naranja-oscuro-500` (3.02) |
| `azul-claro` | `fondo` | `azul-claro-600` (5.27) | `azul-claro-500` (3.28) |
| `azul-claro` | `superficie` | `azul-claro-600` (4.87) | `azul-claro-500` (3.04) |
| `azul-claro` | `campo` | `azul-claro-700` (5.59) | `azul-claro-600` (4.30) |
| `azul-oscuro` | `fondo` | `azul-oscuro-600` (4.69) | `azul-oscuro-500` (3.29) |
| `azul-oscuro` | `superficie` | `azul-oscuro-700` (6.24) | `azul-oscuro-500` (3.04) |
| `azul-oscuro` | `campo` | `azul-oscuro-700` (5.50) | `azul-oscuro-600` (3.82) |
| `gris` | `fondo` | `gris-600` (5.02) | `gris-500` (3.31) |
| `gris` | `superficie` | `gris-600` (4.64) | `gris-500` (3.07) |
| `gris` | `campo` | `gris-700` (6.37) | `gris-600` (4.10) |

#### Pares declarados — tema claro

| primer plano | sobre | uso | razón | umbral | ¿cumple? |
| --- | --- | --- | --- | --- | --- |
| `texto-primario` | `fondo` | texto normal | 18.09 | 4.5:1 | sí |
| `texto-primario` | `superficie` | texto normal | 16.74 | 4.5:1 | sí |
| `texto-primario` | `campo` | texto normal | 14.76 | 4.5:1 | sí |
| `texto-secundario` | `fondo` | texto normal | 7.81 | 4.5:1 | sí |
| `texto-secundario` | `superficie` | texto normal | 7.23 | 4.5:1 | sí |
| `texto-secundario` | `campo` | texto normal | 6.37 | 4.5:1 | sí |
| `texto-de-marca` | `fondo` | texto normal | 6.70 | 4.5:1 | sí |
| `texto-de-marca` | `superficie` | texto normal | 6.20 | 4.5:1 | sí |
| `texto-de-marca` | `campo` | texto normal | 5.46 | 4.5:1 | sí |
| `enlace` | `fondo` | texto normal | 6.86 | 4.5:1 | sí |
| `enlace` | `superficie` | texto normal | 6.34 | 4.5:1 | sí |
| `enlace` | `campo` | texto normal | 5.59 | 4.5:1 | sí |
| `icono-primario` | `fondo` | control, borde o icono | 18.09 | 3:1 | sí |
| `icono-primario` | `superficie` | control, borde o icono | 16.74 | 3:1 | sí |
| `icono-primario` | `campo` | control, borde o icono | 14.76 | 3:1 | sí |
| `icono-secundario` | `fondo` | control, borde o icono | 7.81 | 3:1 | sí |
| `icono-secundario` | `superficie` | control, borde o icono | 7.23 | 3:1 | sí |
| `icono-secundario` | `campo` | control, borde o icono | 6.37 | 3:1 | sí |
| `borde-fuerte` | `fondo` | control, borde o icono | 5.02 | 3:1 | sí |
| `borde-fuerte` | `superficie` | control, borde o icono | 4.64 | 3:1 | sí |
| `borde-fuerte` | `campo` | control, borde o icono | 4.10 | 3:1 | sí |
| `borde-interactivo` | `fondo` | control, borde o icono | 5.02 | 3:1 | sí |
| `borde-interactivo` | `superficie` | control, borde o icono | 4.64 | 3:1 | sí |
| `borde-interactivo` | `campo` | control, borde o icono | 4.10 | 3:1 | sí |
| `foco` | `fondo` | control, borde o icono | 5.27 | 3:1 | sí |
| `foco` | `superficie` | control, borde o icono | 4.87 | 3:1 | sí |
| `foco` | `campo` | control, borde o icono | 4.30 | 3:1 | sí |
| `foco-interno` | `accion-primaria-fondo` | control, borde o icono | 6.44 | 3:1 | sí |
| `foco-interno` | `accion-secundaria-fondo` | control, borde o icono | 3.43 | 3:1 | sí |
| `texto-inverso` | `fondo-inverso` | texto normal | 16.74 | 4.5:1 | sí |
| `accion-primaria-texto` | `accion-primaria-fondo` | texto normal | 6.44 | 4.5:1 | sí |
| `accion-primaria-texto` | `accion-primaria-fondo-hover` | texto normal | 7.74 | 4.5:1 | sí |
| `accion-primaria-texto` | `accion-primaria-fondo-activo` | texto normal | 9.51 | 4.5:1 | sí |
| `accion-primaria-borde` | `fondo` | control, borde o icono | 6.70 | 3:1 | sí |
| `accion-primaria-borde` | `superficie` | control, borde o icono | 6.20 | 3:1 | sí |
| `accion-primaria-borde` | `campo` | control, borde o icono | 5.46 | 3:1 | sí |
| `accion-secundaria-texto` | `accion-secundaria-fondo` | texto normal | 5.27 | 4.5:1 | sí |
| `accion-secundaria-texto` | `accion-secundaria-fondo-hover` | texto normal | 6.86 | 4.5:1 | sí |
| `accion-secundaria-texto` | `accion-secundaria-fondo-activo` | texto normal | 8.50 | 4.5:1 | sí |
| `accion-secundaria-fondo` | `fondo` | control, borde o icono | 5.27 | 3:1 | sí |
| `accion-secundaria-fondo` | `superficie` | control, borde o icono | 4.87 | 3:1 | sí |
| `accion-secundaria-fondo` | `campo` | control, borde o icono | 4.30 | 3:1 | sí |

### Tema oscuro

Capas: `fondo` = `#161616`, `superficie` = `#262626`, `campo` = `#3d3d3d`.

#### `naranja-claro` — tema oscuro

| variante | hex | sobre `fondo` | sobre `superficie` | sobre `campo` |
| --- | --- | --- | --- | --- |
| `naranja-claro-50` | `#fff1e5` | **16.34** · texto | **13.66** · texto | **9.80** · texto |
| `naranja-claro-100` | `#ffe2cc` | **14.65** · texto | **12.25** · texto | **8.79** · texto |
| `naranja-claro-200` | `#ffc599` | **11.80** · texto | **9.87** · texto | **7.08** · texto |
| `naranja-claro-300` | `#ffa866` | **9.51** · texto | **7.95** · texto | **5.71** · texto |
| `naranja-claro-400` | `#ff8b33` | **7.74** · texto | **6.48** · texto | **4.65** · texto |
| `naranja-claro-500` | `#ff6e00` | **6.44** · texto | **5.39** · texto | 3.87 · grande/control |
| `naranja-claro-600` | `#cc5800` | 4.27 · grande/control | 3.57 · grande/control | 2.56 · — |
| `naranja-claro-700` | `#994200` | 2.70 · — | 2.25 · — | 1.62 · — |
| `naranja-claro-800` | `#662c00` | 1.65 · — | 1.38 · — | 1.00 · — |
| `naranja-claro-900` | `#331600` | 1.08 · — | 1.10 · — | 1.53 · — |
| `naranja-claro-950` | `#240f00` | 1.01 · — | 1.21 · — | 1.69 · — |

#### `naranja-oscuro` — tema oscuro

| variante | hex | sobre `fondo` | sobre `superficie` | sobre `campo` |
| --- | --- | --- | --- | --- |
| `naranja-oscuro-50` | `#fef4ee` | **16.70** · texto | **13.97** · texto | **10.02** · texto |
| `naranja-oscuro-100` | `#fce7d8` | **15.13** · texto | **12.65** · texto | **9.08** · texto |
| `naranja-oscuro-200` | `#f8cbb0` | **12.20** · texto | **10.20** · texto | **7.32** · texto |
| `naranja-oscuro-300` | `#f4a77d` | **9.19** · texto | **7.68** · texto | **5.51** · texto |
| `naranja-oscuro-400` | `#ee7a49` | **6.47** · texto | **5.41** · texto | 3.88 · grande/control |
| `naranja-oscuro-500` | `#e9511d` | **4.87** · texto | 4.07 · grande/control | 2.92 · — |
| `naranja-oscuro-600` | `#db3f1b` | 4.08 · grande/control | 3.41 · grande/control | 2.45 · — |
| `naranja-oscuro-700` | `#b62e18` | 2.92 · — | 2.44 · — | 1.75 · — |
| `naranja-oscuro-800` | `#91261b` | 2.15 · — | 1.79 · — | 1.29 · — |
| `naranja-oscuro-900` | `#752219` | 1.72 · — | 1.44 · — | 1.03 · — |
| `naranja-oscuro-950` | `#3f0e0b` | 1.10 · — | 1.08 · — | 1.51 · — |

#### `azul-claro` — tema oscuro

| variante | hex | sobre `fondo` | sobre `superficie` | sobre `campo` |
| --- | --- | --- | --- | --- |
| `azul-claro-50` | `#f0f8ff` | **16.86** · texto | **14.10** · texto | **10.12** · texto |
| `azul-claro-100` | `#e0effe` | **15.46** · texto | **12.93** · texto | **9.28** · texto |
| `azul-claro-200` | `#b9e1fe` | **13.15** · texto | **10.99** · texto | **7.89** · texto |
| `azul-claro-300` | `#7cc9fd` | **10.02** · texto | **8.38** · texto | **6.01** · texto |
| `azul-claro-400` | `#36adfa` | **7.33** · texto | **6.13** · texto | 4.40 · grande/control |
| `azul-claro-500` | `#0c93eb` | **5.50** · texto | **4.60** · texto | 3.30 · grande/control |
| `azul-claro-600` | `#006ebf` | 3.43 · grande/control | 2.87 · — | 2.06 · — |
| `azul-claro-700` | `#015ca3` | 2.63 · — | 2.20 · — | 1.58 · — |
| `azul-claro-800` | `#064f86` | 2.12 · — | 1.78 · — | 1.27 · — |
| `azul-claro-900` | `#0b426f` | 1.74 · — | 1.45 · — | 1.04 · — |
| `azul-claro-950` | `#072a4a` | 1.24 · — | 1.03 · — | 1.34 · — |

#### `azul-oscuro` — tema oscuro

| variante | hex | sobre `fondo` | sobre `superficie` | sobre `campo` |
| --- | --- | --- | --- | --- |
| `azul-oscuro-50` | `#eff7ff` | **16.73** · texto | **13.99** · texto | **10.04** · texto |
| `azul-oscuro-100` | `#deeeff` | **15.32** · texto | **12.81** · texto | **9.19** · texto |
| `azul-oscuro-200` | `#b6deff` | **12.82** · texto | **10.72** · texto | **7.69** · texto |
| `azul-oscuro-300` | `#76c5ff` | **9.65** · texto | **8.07** · texto | **5.79** · texto |
| `azul-oscuro-400` | `#2da9ff` | **7.09** · texto | **5.93** · texto | 4.25 · grande/control |
| `azul-oscuro-500` | `#0291f5` | **5.49** · texto | **4.59** · texto | 3.29 · grande/control |
| `azul-oscuro-600` | `#0075d2` | 3.85 · grande/control | 3.22 · grande/control | 2.31 · — |
| `azul-oscuro-700` | `#005caa` | 2.68 · — | 2.24 · — | 1.60 · — |
| `azul-oscuro-800` | `#004a87` | 2.00 · — | 1.67 · — | 1.20 · — |
| `azul-oscuro-900` | `#074073` | 1.71 · — | 1.43 · — | 1.02 · — |
| `azul-oscuro-950` | `#04284d` | 1.22 · — | 1.02 · — | 1.36 · — |

#### `gris` — tema oscuro

| variante | hex | sobre `fondo` | sobre `superficie` | sobre `campo` |
| --- | --- | --- | --- | --- |
| `gris-50` | `#fbfbfb` | **17.48** · texto | **14.62** · texto | **10.49** · texto |
| `gris-100` | `#f6f6f6` | **16.74** · texto | **14.00** · texto | **10.05** · texto |
| `gris-200` | `#e8e8e8` | **14.76** · texto | **12.35** · texto | **8.86** · texto |
| `gris-300` | `#d4d4d4` | **12.20** · texto | **10.20** · texto | **7.32** · texto |
| `gris-400` | `#a8a8a8` | **7.61** · texto | **6.36** · texto | **4.56** · texto |
| `gris-500` | `#8d8d8d` | **5.45** · texto | **4.55** · texto | 3.27 · grande/control |
| `gris-600` | `#6f6f6f` | 3.60 · grande/control | 3.01 · grande/control | 2.16 · — |
| `gris-700` | `#525252` | 2.31 · — | 1.93 · — | 1.39 · — |
| `gris-800` | `#3d3d3d` | 1.66 · — | 1.39 · — | 1.00 · — |
| `gris-900` | `#262626` | 1.19 · — | 1.00 · — | 1.39 · — |
| `gris-950` | `#161616` | 1.00 · — | 1.19 · — | 1.66 · — |

#### Variante más próxima al color pleno que todavía llega — tema oscuro

| rampa | capa | mínima para texto (4.5:1) | mínima para control (3:1) |
| --- | --- | --- | --- |
| `naranja-claro` | `fondo` | `naranja-claro-500` (6.44) | `naranja-claro-600` (4.27) |
| `naranja-claro` | `superficie` | `naranja-claro-500` (5.39) | `naranja-claro-600` (3.57) |
| `naranja-claro` | `campo` | `naranja-claro-400` (4.65) | `naranja-claro-500` (3.87) |
| `naranja-oscuro` | `fondo` | `naranja-oscuro-500` (4.87) | `naranja-oscuro-600` (4.08) |
| `naranja-oscuro` | `superficie` | `naranja-oscuro-400` (5.41) | `naranja-oscuro-600` (3.41) |
| `naranja-oscuro` | `campo` | `naranja-oscuro-300` (5.51) | `naranja-oscuro-400` (3.88) |
| `azul-claro` | `fondo` | `azul-claro-500` (5.50) | `azul-claro-600` (3.43) |
| `azul-claro` | `superficie` | `azul-claro-500` (4.60) | `azul-claro-500` (4.60) |
| `azul-claro` | `campo` | `azul-claro-300` (6.01) | `azul-claro-500` (3.30) |
| `azul-oscuro` | `fondo` | `azul-oscuro-500` (5.49) | `azul-oscuro-600` (3.85) |
| `azul-oscuro` | `superficie` | `azul-oscuro-500` (4.59) | `azul-oscuro-600` (3.22) |
| `azul-oscuro` | `campo` | `azul-oscuro-300` (5.79) | `azul-oscuro-500` (3.29) |
| `gris` | `fondo` | `gris-500` (5.45) | `gris-600` (3.60) |
| `gris` | `superficie` | `gris-500` (4.55) | `gris-600` (3.01) |
| `gris` | `campo` | `gris-400` (4.56) | `gris-500` (3.27) |

#### Pares declarados — tema oscuro

| primer plano | sobre | uso | razón | umbral | ¿cumple? |
| --- | --- | --- | --- | --- | --- |
| `texto-primario` | `fondo` | texto normal | 16.74 | 4.5:1 | sí |
| `texto-primario` | `superficie` | texto normal | 14.00 | 4.5:1 | sí |
| `texto-primario` | `campo` | texto normal | 10.05 | 4.5:1 | sí |
| `texto-secundario` | `fondo` | texto normal | 7.61 | 4.5:1 | sí |
| `texto-secundario` | `superficie` | texto normal | 6.36 | 4.5:1 | sí |
| `texto-secundario` | `campo` | texto normal | 4.56 | 4.5:1 | sí |
| `texto-de-marca` | `fondo` | texto normal | 9.19 | 4.5:1 | sí |
| `texto-de-marca` | `superficie` | texto normal | 7.68 | 4.5:1 | sí |
| `texto-de-marca` | `campo` | texto normal | 5.51 | 4.5:1 | sí |
| `enlace` | `fondo` | texto normal | 9.65 | 4.5:1 | sí |
| `enlace` | `superficie` | texto normal | 8.07 | 4.5:1 | sí |
| `enlace` | `campo` | texto normal | 5.79 | 4.5:1 | sí |
| `icono-primario` | `fondo` | control, borde o icono | 16.74 | 3:1 | sí |
| `icono-primario` | `superficie` | control, borde o icono | 14.00 | 3:1 | sí |
| `icono-primario` | `campo` | control, borde o icono | 10.05 | 3:1 | sí |
| `icono-secundario` | `fondo` | control, borde o icono | 7.61 | 3:1 | sí |
| `icono-secundario` | `superficie` | control, borde o icono | 6.36 | 3:1 | sí |
| `icono-secundario` | `campo` | control, borde o icono | 4.56 | 3:1 | sí |
| `borde-fuerte` | `fondo` | control, borde o icono | 5.45 | 3:1 | sí |
| `borde-fuerte` | `superficie` | control, borde o icono | 4.55 | 3:1 | sí |
| `borde-fuerte` | `campo` | control, borde o icono | 3.27 | 3:1 | sí |
| `borde-interactivo` | `fondo` | control, borde o icono | 5.45 | 3:1 | sí |
| `borde-interactivo` | `superficie` | control, borde o icono | 4.55 | 3:1 | sí |
| `borde-interactivo` | `campo` | control, borde o icono | 3.27 | 3:1 | sí |
| `foco` | `fondo` | control, borde o icono | 18.09 | 3:1 | sí |
| `foco` | `superficie` | control, borde o icono | 15.13 | 3:1 | sí |
| `foco` | `campo` | control, borde o icono | 10.86 | 3:1 | sí |
| `foco-interno` | `accion-primaria-fondo` | control, borde o icono | 4.87 | 3:1 | sí |
| `foco-interno` | `accion-secundaria-fondo` | control, borde o icono | 3.85 | 3:1 | sí |
| `texto-inverso` | `fondo-inverso` | texto normal | 16.74 | 4.5:1 | sí |
| `accion-primaria-texto` | `accion-primaria-fondo` | texto normal | 4.87 | 4.5:1 | sí |
| `accion-primaria-texto` | `accion-primaria-fondo-hover` | texto normal | 6.47 | 4.5:1 | sí |
| `accion-primaria-texto` | `accion-primaria-fondo-activo` | texto normal | 9.19 | 4.5:1 | sí |
| `accion-primaria-borde` | `fondo` | control, borde o icono | 9.19 | 3:1 | sí |
| `accion-primaria-borde` | `superficie` | control, borde o icono | 7.68 | 3:1 | sí |
| `accion-primaria-borde` | `campo` | control, borde o icono | 5.51 | 3:1 | sí |
| `accion-secundaria-texto` | `accion-secundaria-fondo` | texto normal | 4.69 | 4.5:1 | sí |
| `accion-secundaria-texto` | `accion-secundaria-fondo-hover` | texto normal | 6.74 | 4.5:1 | sí |
| `accion-secundaria-texto` | `accion-secundaria-fondo-activo` | texto normal | 9.01 | 4.5:1 | sí |
| `accion-secundaria-fondo` | `fondo` | control, borde o icono | 3.85 | 3:1 | sí |
| `accion-secundaria-fondo` | `superficie` | control, borde o icono | 3.22 | 3:1 | sí |

### Tokens semánticos

| token | tema claro | tema oscuro | para qué |
| --- | --- | --- | --- |
| `fondo` | `blanco` `#ffffff` | `gris-950` `#161616` | Fondo de la página. La capa de más abajo. |
| `superficie` | `gris-100` `#f6f6f6` | `gris-900` `#262626` | Capa elevada sobre el fondo: tarjetas, paneles, menús. |
| `campo` | `gris-200` `#e8e8e8` | `gris-800` `#3d3d3d` | Fondo de los campos de formulario sobre una superficie. |
| `fondo-inverso` | `gris-950` `#161616` | `gris-100` `#f6f6f6` | Fondo de los elementos que invierten el tema: avisos flotantes, globos. |
| `texto-primario` | `gris-950` `#161616` | `gris-100` `#f6f6f6` | Texto de lectura y títulos. |
| `texto-secundario` | `gris-700` `#525252` | `gris-400` `#a8a8a8` | Etiquetas, texto de ayuda, metadatos. |
| `texto-inverso` | `gris-100` `#f6f6f6` | `gris-950` `#161616` | Texto sobre `fondo-inverso`. |
| `texto-de-marca` | `naranja-claro-700` `#994200` | `naranja-oscuro-300` `#f4a77d` | Texto en naranja institucional: destacados y titulares de marca. |
| `texto-deshabilitado` | `gris-400` `#a8a8a8` | `gris-600` `#6f6f6f` | Texto de un control inactivo. WCAG 2.1 exime del contraste a los componentes deshabilitados (1.4.3 y 1.4.11), por eso no se declara ningún par para él. |
| `enlace` | `azul-claro-700` `#015ca3` | `azul-oscuro-300` `#76c5ff` | Enlace dentro de un texto o suelto. |
| `borde-sutil` | `gris-300` `#d4d4d4` | `gris-800` `#3d3d3d` | Divisores y reglas decorativas. No transmite información: queda fuera de 1.4.11 y por eso no tiene par declarado. |
| `borde-fuerte` | `gris-600` `#6f6f6f` | `gris-500` `#8d8d8d` | Borde que delimita una zona y sí debe verse. |
| `borde-interactivo` | `gris-600` `#6f6f6f` | `gris-500` `#8d8d8d` | Borde de un control que se puede usar: campo, casilla, interruptor. |
| `icono-primario` | `gris-950` `#161616` | `gris-100` `#f6f6f6` | Icono que acompaña al texto primario o actúa por sí solo. |
| `icono-secundario` | `gris-700` `#525252` | `gris-400` `#a8a8a8` | Icono de apoyo, al nivel del texto secundario. |
| `accion-primaria-fondo` | `naranja-claro-500` `#ff6e00` | `naranja-oscuro-500` `#e9511d` | Relleno del botón principal. Es el anclaje de marca, sin retocar. |
| `accion-primaria-texto` | `gris-950` `#161616` | `gris-950` `#161616` | Texto e iconos sobre el relleno del botón principal. |
| `accion-primaria-borde` | `naranja-claro-700` `#994200` | `naranja-oscuro-300` `#f4a77d` | Borde obligatorio del botón principal: el relleno de marca no llega por sí solo a 3:1 contra el fondo de la página. |
| `accion-primaria-fondo-hover` | `naranja-claro-400` `#ff8b33` | `naranja-oscuro-400` `#ee7a49` | Relleno del botón principal bajo el puntero. |
| `accion-primaria-fondo-activo` | `naranja-claro-300` `#ffa866` | `naranja-oscuro-300` `#f4a77d` | Relleno del botón principal mientras se pulsa. |
| `accion-secundaria-fondo` | `azul-claro-600` `#006ebf` | `azul-oscuro-600` `#0075d2` | Relleno del botón secundario. |
| `accion-secundaria-texto` | `blanco` `#ffffff` | `blanco` `#ffffff` | Texto e iconos sobre el relleno del botón secundario. |
| `accion-secundaria-fondo-hover` | `azul-claro-700` `#015ca3` | `azul-oscuro-700` `#005caa` | Relleno del botón secundario bajo el puntero. |
| `accion-secundaria-fondo-activo` | `azul-claro-800` `#064f86` | `azul-oscuro-800` `#004a87` | Relleno del botón secundario mientras se pulsa. |
| `foco` | `azul-claro-600` `#006ebf` | `blanco` `#ffffff` | Anillo de foco de teclado. Es lo único que marca dónde está el usuario. |
| `foco-interno` | `gris-950` `#161616` | `gris-950` `#161616` | Anillo interior, para que el foco se vea también dentro de un relleno de marca. Es oscuro en los dos temas: los rellenos de acción son claros en ambos, y un anillo blanco sobre el naranja institucional se queda en 2.80:1. |
