# Archivos (REQ-040 … 049, REQ-105)

Referencia: `public/lib/filelib.php`, `public/files/`, `public/repository/`. Decisión: [ADR-0009](../../02-architecture/adr/0009-almacenamiento-archivos.md).

## REQ-040 — Áreas de archivo
- **Prioridad:** MVP
- Todo archivo pertenece a una **(contexto, componente, área, ítem, ruta, nombre)**. Esto es lo que permite que los permisos de un archivo se deriven de su contexto.
- **Criterios de aceptación:**
  - [ ] Dado un archivo en el área de una entrega de tarea, cuando lo pide alguien sin capacidad en ese contexto, entonces recibe 403.
  - [ ] Dado que se borra el contexto dueño, entonces sus áreas de archivo se borran.

## REQ-041 — Almacenamiento por contenido
- **Prioridad:** MVP
- El contenido se guarda una sola vez por hash SHA-256; los registros apuntan a él. Dos subidas idénticas no duplican bytes.
- **Criterios de aceptación:**
  - [ ] Dado el mismo archivo subido por dos personas, entonces existe un solo objeto almacenado y dos registros.
  - [ ] Dado que se borra el último registro que apunta a un contenido, entonces el objeto queda marcado para recolección y una tarea programada lo elimina.

## REQ-042 — Subida
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Se validan tamaño máximo (global, de curso y de actividad) y tipo permitido; el tipo se comprueba por contenido, no solo por extensión.
  - [ ] Todo archivo subido pasa por análisis antivirus antes de quedar disponible; si da positivo, se bloquea, se notifica y se registra.
  - [ ] Existe el concepto de **archivo borrador**: lo subido en un formulario no se mueve a su área definitiva hasta que el formulario se guarda; los borradores caducan.

## REQ-043 — Descarga y visualización
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] La descarga pasa siempre por una ruta que comprueba permisos; nunca por una URL pública adivinable.
  - [ ] Se sirve con `Content-Disposition: attachment` salvo tipos de una lista blanca segura para incrustar (imágenes, PDF, audio y vídeo).
  - [ ] Se admiten peticiones por rango para audio y vídeo.

## REQ-044 — Cuotas
- **Prioridad:** MVP
- Cuota por usuario (archivos privados) y límites por curso; informe de uso.

## REQ-105 — Repositorios externos
- **Prioridad:** F3
- Selección de archivos desde Google Drive y enlaces por URL, como plugins de repositorio.
