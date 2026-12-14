# ADR-0009 — Almacenamiento de archivos direccionado por contenido

- **Estado:** Aceptado
- **Fecha:** 2026-12-14

## Contexto

Un LMS acumula muchísimas copias del mismo archivo: el mismo PDF entregado por 200 estudiantes, el mismo material copiado entre cursos. Además, el permiso para leer un archivo nunca es del archivo: es del contexto donde vive.

## Decisión

Dos conceptos separados:

- **Contenido:** los bytes, guardados una sola vez bajo su hash SHA-256 (`ab/cd/abcdef…`), con su tamaño y su tipo verificado. Inmutable.
- **Registro de archivo:** una tupla (contexto, componente, área, ítem, ruta, nombre) que apunta a un contenido, más autor, fechas y licencia.

Consecuencias directas: deduplicación automática, copia de curso casi instantánea, e integridad verificable.

- **Backend intercambiable:** disco local o almacenamiento compatible con S3, detrás de una misma interfaz. El desarrollo usa disco.
- **Archivos borrador:** lo que se sube en un formulario va a un área temporal del usuario y solo se mueve a su área definitiva al guardar. Una tarea programada limpia los borradores caducados.
- **Servicio:** toda lectura pasa por una ruta que resuelve el contexto y comprueba la capacidad. Nunca hay URL pública adivinable.
- **Recolección:** un contenido sin registros que lo apunten se marca y se elimina en una tarea programada, con periodo de gracia.
- **Antivirus:** toda subida se analiza con ClamAV antes de quedar disponible.

## Alternativas consideradas

- **Guardar la ruta del archivo en la tabla de cada módulo.** Simple y ruinoso: permisos inconsistentes, duplicación, borrado en cascada imposible.
- **URL firmadas directas al almacenamiento.** Ahorran tráfico pero saltan la comprobación de contexto, que es justo el invariante que hay que mantener. Se podrá usar más adelante firmando con vigencia muy corta, después de comprobar permisos.

## Consecuencias

- Borrar un archivo de un curso no libera espacio de inmediato; lo hace la recolección.
- El cálculo de cuotas suma el tamaño de los registros, no el de los contenidos.
