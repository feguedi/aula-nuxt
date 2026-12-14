# Gestión de configuración (SWEBOK: Software Configuration Management)

- [versionado.md](versionado.md) — versiones, etiquetas, publicaciones
- `CHANGELOG.md` en la raíz, formato Keep a Changelog

## Qué se versiona y qué no

| Se versiona | No se versiona |
|---|---|
| Todo el código, los esquemas y las migraciones | `.env` y cualquier secreto |
| La documentación, los ADRs y las tareas | `node_modules`, `.output`, `.nuxt` |
| Las configuraciones de lint, tipos y CI | Archivos subidos por usuarios |
| `.env.example` con nombres y valores de ejemplo | Volcados de base de datos |
| `pnpm-lock.yaml` | Informes de cobertura |

## Elementos de configuración

| Elemento | Dónde vive | Quién lo cambia |
|---|---|---|
| Configuración de despliegue | Variables de entorno | Operaciones |
| Ajustes del sitio | Tabla `config` | Administración, desde la interfaz |
| Estado de los módulos | Tabla `plugin` | Administración |
| Roles y capacidades | Base de datos, sembrados desde los manifiestos | Administración |

> Un ajuste fijado por variable de entorno **manda** sobre el de base de datos, y la interfaz lo muestra en solo lectura indicando que lo impone el despliegue.
