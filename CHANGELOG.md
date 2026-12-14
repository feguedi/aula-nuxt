# Changelog

Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado semántico.

## [Sin publicar]

### Añadido
- Documentación completa alineada a SWEBOK v4: requisitos, arquitectura, construcción, pruebas, operaciones, configuración y gestión.
- Inventario funcional de Moodle 6.0dev con clasificación de cada subsistema, actividad y tipo de pregunta (T-001).
- Requisitos del MVP agrupados por área, y requisitos no funcionales con presupuesto numérico (T-002).
- Procedimiento obligatorio para documentar un módulo del repositorio original, con su plantilla de ficha.
- ADR-0003 a ADR-0012: topología de despliegue, persistencia, autenticación, sistema de plugins, TypeScript estricto, modelo de permisos, almacenamiento de archivos, integración con SRH, Redis e internacionalización.
- Modelo de datos del núcleo, contrato del sistema de módulos, diseño de la API y definición de las tres capas de interfaz.
- Modelo de amenazas, métricas de calidad, estimación y runbooks de operación.
- Plan de tareas T-001 a T-097 cubriendo las nueve fases hasta el MVP.

### Cambiado
- ADR-0002 pasa de Propuesto a **Aceptado**: estrategia híbrida de design system.
- `AGENTS.md` reescrito con las reglas, las decisiones tomadas y las preguntas abiertas que pueden bloquear.
- Plan por fases reorganizado en nueve fases, con permisos y sistema de módulos antes que cualquier funcionalidad visible.
