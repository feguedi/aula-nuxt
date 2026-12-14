# Requisitos no funcionales

## REQ-900 — Accesibilidad
- **Prioridad:** MVP
- Objetivo **WCAG 2.1 nivel AA** en todas las pantallas.
- **Criterios de aceptación:**
  - [ ] Dado cualquier pantalla del MVP, cuando se audita con axe, entonces no hay violaciones de nivel crítico ni grave.
  - [ ] Dado un teclado como único dispositivo, cuando se recorre una pantalla, entonces todo control es alcanzable y el foco siempre es visible.
  - [ ] Dado un texto sobre su fondo, cuando se mide el contraste, entonces es ≥ 4.5:1 (≥ 3:1 en texto grande y en elementos de interfaz).
  - [ ] Dado un componente de la librería, cuando se publica, entonces trae roles y nombres accesibles y una prueba de accesibilidad propia.

## REQ-901 — Rendimiento
- **Prioridad:** MVP
- **Presupuesto:**
  - [ ] Página de curso: respuesta del servidor (TTFB) p95 < 400 ms con 50 actividades y 200 matriculados.
  - [ ] Endpoint de API p95 < 300 ms; p99 < 800 ms.
  - [ ] JavaScript enviado a la primera carga < 250 KB comprimido.
  - [ ] Ninguna consulta N+1 en las vistas de curso, calificaciones y foro — verificado con registro de consultas en pruebas.

## REQ-902 — Escalabilidad y disponibilidad
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] El proceso web no guarda estado en memoria: dos réplicas tras un balanceador sirven la misma sesión.
  - [ ] Los workers escalan de forma independiente del proceso web.
  - [ ] Una tarea en cola que falla se reintenta con retroceso exponencial y acaba en una cola de fallidos observable.

## REQ-903 — Seguridad
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Toda operación comprueba capacidad en el contexto correspondiente antes de actuar; no hay endpoint sin comprobación (prueba automatizada que recorre el registro de rutas).
  - [ ] Las mutaciones exigen token anti-CSRF y la cookie de sesión es `HttpOnly`, `Secure`, `SameSite=Lax`.
  - [ ] Todo HTML de usuario se sanitiza en servidor con lista blanca antes de persistirse y antes de renderizarse.
  - [ ] Los archivos subidos se sirven con `Content-Disposition: attachment` y tipo verificado, desde una ruta que comprueba permisos; nunca se ejecutan.
  - [ ] Cabeceras: CSP sin `unsafe-inline` en scripts, HSTS, `X-Content-Type-Options`.
  - [ ] Ningún secreto en el repositorio; todos por variable de entorno.
  - [ ] Ver [modelo de amenazas](../07-management/seguridad-modelo-amenazas.md).

## REQ-904 — Privacidad
- **Prioridad:** MVP (inventario) · F2 (exportación y borrado)
- **Criterios de aceptación:**
  - [ ] Cada módulo declara qué datos personales guarda, en un manifiesto legible por máquina.
  - [ ] Los registros de actividad caducan según una política configurable.
  - [ ] No se envían datos personales a servicios externos salvo Google (identidad) y SRH (alta), ambos documentados.

## REQ-905 — Internacionalización
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Ninguna cadena de interfaz está incrustada en el código; todas viven en catálogos por módulo.
  - [ ] Español (México) e inglés completos; cambiar idioma no recarga la aplicación entera.
  - [ ] Fechas, horas y números se formatean según idioma y zona horaria de la persona.

## REQ-906 — Mantenibilidad y regla de capas
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] La app no importa nunca de Carbon ni de ninguna librería de UI de terceros: solo de la capa 2. Un import prohibido hace fallar el lint en CI.
  - [ ] `typecheck` sin errores con TypeScript en modo estricto; `any` explícito prohibido salvo excepción comentada.
  - [ ] Cobertura de líneas ≥ 70 % en el núcleo y ≥ 60 % en módulos.

## REQ-907 — Operabilidad
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Endpoints de salud (`/healthz`) y de preparación (`/readyz`).
  - [ ] Registro estructurado en JSON con identificador de petición.
  - [ ] Migraciones de base de datos aplicables y reversibles mediante un solo comando.
  - [ ] Procedimiento de respaldo y restauración probado y documentado en [runbooks.md](../05-operations/runbooks.md).

## REQ-908 — Compatibilidad de navegador
- **Prioridad:** MVP
- [ ] Dos últimas versiones estables de Chrome, Edge, Firefox y Safari; diseño adaptable desde 360 px de ancho.
