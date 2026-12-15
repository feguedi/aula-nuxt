# ADR-0005 — Google OAuth como único método de autenticación

![F-01 — Entrar al sistema: Google, dominio institucional, invitación y SRH.](../../assets/diagramas/f-01-autenticacion.png)

- **Estado:** Aceptado
- **Fecha:** 2026-12-14

## Contexto

La institución ya opera con cuentas de Google. Moodle trae nueve métodos de autenticación y toda la maquinaria de contraseñas, recuperación, políticas y segundo factor. El propietario decidió eliminarla por completo.

## Decisión

**Google es el único proveedor de identidad.** No existe contraseña en el sistema.

- Flujo OAuth 2.0 / OpenID Connect con código de autorización, **PKCE** y parámetro `state` ligado a la sesión.
- La identidad estable es el `sub` del token de Google; el correo es dato mutable y se actualiza en cada acceso.
- Se valida la firma del token de identidad, su emisor, su audiencia y su vigencia.
- **El esquema de base de datos no contiene ningún campo de contraseña ni de hash.** Prohibido añadirlo.
- No se guardan ni se usan tokens de acceso de Google para hablar con APIs de Google: la sesión es propia a partir del momento del acceso.

### Quién puede entrar

1. **Dominio institucional.** Lista de dominios permitidos en configuración (`AUTH_ALLOWED_DOMAINS`), por defecto el dominio de la institución. Si el correo pertenece a uno de ellos, se permite y, si no hay cuenta, se da de alta consultando SRH ([ADR-0010](0010-integracion-srh.md)).
2. **Externos con invitación.** Una invitación es una fila en base de datos con correo, quién la creó, caducidad y estado. Se consume **una única vez, en el primer acceso**; a partir de ahí la persona entra con normalidad.
3. **Todo lo demás se rechaza** sin crear cuenta, y el intento queda registrado.

### Primer administrador

Se siembra por variable de entorno (`BOOTSTRAP_ADMIN_EMAIL`) y por comando de instalación. El primer acceso de ese correo recibe el rol de administrador en el contexto del sistema.

## Alternativas consideradas

- **OIDC genérico.** Más flexible, pero añade configuración que nadie va a usar.
- **Mantener matriculación por correo y contraseña para externos.** Rechazado explícitamente por el propietario; además reintroduce todo el coste de seguridad que se quería eliminar.

## Consecuencias

- Si Google no está disponible, nadie entra. Riesgo aceptado y registrado como R-010.
- No hacen falta recuperación de contraseña, políticas de contraseña, ni segundo factor propio.
- Las cuentas de servicio y la integración máquina a máquina necesitan otro mecanismo (tokens de API con su propio ciclo de vida), que se tratará al abordar REQ-100.
- Las pruebas automatizadas necesitan un proveedor de identidad simulado en entornos de desarrollo y de prueba; nunca en producción.
