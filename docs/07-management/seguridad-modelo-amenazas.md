# Modelo de amenazas

Alcance: la aplicación, su base de datos, sus archivos y sus integraciones (Google, SRH, SMTP).

## Activos

| Activo | Por qué importa |
|---|---|
| Datos personales de estudiantes y personal | Obligación legal y de confianza |
| Calificaciones | Integridad académica; manipularlas es fraude |
| Contenido de cursos | Propiedad intelectual del profesorado |
| Entregas de estudiantes | Autoría y evidencia de evaluación |
| Sesiones | Suplantación |
| Credenciales de integración (SRH, Google, SMTP) | Acceso a sistemas externos |

## Quién amenaza

| Actor | Capacidad | Motivación |
|---|---|---|
| Estudiante matriculado | Sesión válida, permisos limitados | Cambiar su calificación, ver exámenes antes, ver entregas ajenas |
| Persona autenticada sin matrícula | Sesión válida | Acceder a cursos ajenos |
| Externo sin cuenta | Solo acceso de red | Entrar, extraer datos |
| Docente | Permisos amplios en su curso | Escalar a otros cursos, por error o a propósito |
| Atacante automatizado | Rastreo de internet | Vulnerabilidades conocidas, credenciales filtradas |

## Amenazas y controles (STRIDE)

| # | Amenaza | Control | Verificación |
|---|---|---|---|
| A-01 | **Suplantación** mediante robo de cookie | Cookie `HttpOnly`, `Secure`, `SameSite=Lax`; sesión en servidor invalidable; TLS obligatorio con HSTS | Prueba de API |
| A-02 | **Suplantación** mediante flujo OAuth manipulado | PKCE, `state` ligado a sesión, validación completa del token de identidad | Prueba de API |
| A-03 | **Manipulación** de calificaciones por el estudiante | Capacidad comprobada en el servicio; el estudiante nunca puede escribir en `grade_grade`; historial de cambios | Prueba de API + unitaria |
| A-04 | **Manipulación** por referencia directa a objeto | Todo acceso resuelve el contexto del objeto y comprueba capacidad; nunca se confía en el identificador recibido | Prueba por endpoint |
| A-05 | **Repudio**: alguien niega haber calificado | Registro de eventos con actor, objeto y momento; retención configurable | Revisión |
| A-06 | **Fuga** de entregas ajenas por la ruta de archivos | Los permisos del archivo se derivan de su contexto; no hay URL pública adivinable | Prueba de API |
| A-07 | **Fuga** por enumeración de identificadores | Identificador público opaco (ULID) en las URL; no se distingue “no existe” de “sin permiso” | Revisión |
| A-08 | **Denegación de servicio** por subidas masivas | Cuotas, tamaño máximo, límite de frecuencia, análisis asíncrono | Prueba de carga |
| A-09 | **Denegación** por consultas costosas | Paginación obligatoria, límites máximos, tiempos de espera de consulta | Prueba de carga |
| A-10 | **Escalada** mediante anulación de permisos | Nadie puede otorgar una capacidad que no posee | Prueba unitaria |
| A-11 | **Escalada** mediante XSS almacenado en contenido enriquecido | Sanitización en servidor con lista blanca, al guardar y al renderizar; CSP sin `unsafe-inline` | Prueba unitaria + revisión |
| A-12 | **XSS** por archivo subido servido en línea | `Content-Disposition: attachment` salvo lista blanca; tipo verificado por contenido | Prueba de API |
| A-13 | **CSRF** en mutaciones | Token anti-CSRF + `SameSite` | Prueba de API |
| A-14 | **Inyección SQL** | Prisma con parámetros; el SQL crudo va siempre parametrizado y aislado en repositorios | Lint + revisión |
| A-15 | **SSRF** desde funciones que traen URL | Lista blanca de esquemas, bloqueo de direcciones privadas, sin seguir redirecciones a red interna | Prueba unitaria |
| A-16 | **Malware** subido y distribuido | ClamAV antes de publicar el archivo | Prueba de integración |
| A-17 | **Fuga de secretos** en registros o errores | Lista de campos censurados; el token de SRH nunca se registra; sin detalle interno en respuestas de error | Prueba unitaria |
| A-18 | **Cadena de suministro** | `pnpm-lock.yaml` fijado, auditoría de dependencias en CI, revisión de dependencias nuevas | CI |

## Controles transversales

- Toda ruta **debe** declarar capacidad y contexto; una ruta sin declaración impide el arranque.
- Mínimo privilegio en los valores por defecto de cada capacidad nueva.
- Cabeceras: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- Límite de frecuencia por persona y por dirección, más estricto en acceso, subida y autoinscripción.
- Revisión de seguridad obligatoria antes de cada entrega mayor.

## Fuera de alcance

Seguridad física, del sistema operativo y de la red perimetral: son responsabilidad de quien aloja. Se documentan los requisitos mínimos en [despliegue.md](../05-operations/despliegue.md).
