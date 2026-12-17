# ADR-0012 — Internacionalización

- **Estado:** Aceptado
- **Fecha:** 2026-12-14


> **Enmienda 2026-12-17.** Se retira el inglés. El producto se escribe en **español de México** (`es-MX`), con el latinoamericano como registro de referencia, y no hay plan de traducirlo. Todo lo demás de este ADR se mantiene: el catálogo de cadenas por componente, las claves con espacio de nombres y `Intl` siguen igual, porque sacar las cadenas del código se justifica por sí solo —se revisan y se corrigen sin tocar lógica— y deja la puerta abierta. Lo que se simplifica es que hay **un** catálogo. Ver [D-07](../diferencias-php-node.md).

## Decisión

- Idiomas desde el primer día: **español (México)** por defecto e **inglés**.
- Ninguna cadena de interfaz incrustada en el código. Cada módulo lleva su catálogo bajo `lang/<idioma>.json`, con claves con espacio de nombres (`mod.assign.submit`).
- El núcleo mezcla los catálogos de los módulos activos al arrancar y los sirve por idioma.
- Pluralización y formato de números, fechas y monedas con la API `Intl` del navegador y de Node.
- Las fechas se guardan siempre en UTC y se muestran en la zona horaria de la persona.
- Los contenidos que crean los usuarios (nombres de curso, enunciados) **no** se traducen: son datos.
- Idioma de la documentación y de los comentarios: español. Identificadores de código: inglés.

## Consecuencias

- Una cadena sin traducir se muestra con su clave visible en desarrollo y con el texto en español en producción; el lint avisa de claves huérfanas.
- Añadir un idioma es añadir archivos, no tocar código.
