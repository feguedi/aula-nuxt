# ADR-0006 — Sistema de módulos activables

- **Estado:** Aceptado
- **Fecha:** 2026-12-14

## Contexto

La extensibilidad por plugins es la razón de la longevidad de Moodle: actividades, métodos de matriculación, formatos de curso, tipos de pregunta y condiciones de acceso son todos enchufables, y el administrador los activa y desactiva desde la interfaz. El requisito es explícito: “todos sus módulos posibles y fácil de deshabilitarlos, como con el Moodle original”.

## Decisión

Un módulo es una **carpeta autocontenida** bajo `modules/<tipo>-<nombre>/` con un manifiesto `module.config.ts` tipado que declara todo lo que aporta: identificador, versión, versión mínima del núcleo, dependencias, migraciones, capacidades, eventos emitidos y observados, tareas programadas, rutas de API, rutas y componentes de interfaz, cadenas de idioma, ajustes y datos personales.

- **Descubrimiento:** al arrancar, el núcleo lee los manifiestos presentes y los contrasta con el registro en base de datos (instalado, versión, activo).
- **Instalación:** aplica las migraciones del módulo y registra sus capacidades y ajustes.
- **Activación y desactivación en caliente:** un módulo desactivado no registra rutas, ni observadores, ni tareas, ni aparece en la interfaz. **No se borran sus datos.**
- **Desinstalación:** operación explícita y destructiva, con confirmación, que revierte migraciones y elimina capacidades, ajustes y archivos.
- **Aislamiento:** un módulo no importa de otro módulo. Habla con el núcleo a través de un contrato público (`@aula/core`) y con los demás solo mediante eventos.
- **Tolerancia a ausencia:** una actividad cuyo módulo está desactivado se muestra en el curso como marcador inerte, con un aviso visible solo para quien pueda editar. Nunca provoca error.

El núcleo **no** importa de ningún módulo. Esa regla se verifica con lint.

## Alternativas consideradas

- **Todo en el núcleo con interruptores de funcionalidad.** Más simple al principio; se convierte en un monolito imposible de desacoplar, que es justo lo que se quiere evitar.
- **Paquetes npm independientes por módulo.** Mejor aislamiento formal, pero obliga a publicar y versionar en cada cambio durante la fase en que el contrato del núcleo aún se mueve. Se reevaluará cuando el contrato se estabilice (ver riesgo R-011).

## Consecuencias

- El contrato del núcleo (`@aula/core`) es público y se versiona; romperlo es un cambio mayor.
- Hace falta una prueba automatizada que, por cada módulo, lo desactive y compruebe que el recorrido principal sigue funcionando (REQ-088).
- Convivir varias fuentes de migración exige una convención estricta de prefijos de tabla: `mod_assign_*`, `enrol_self_*`, etc.
