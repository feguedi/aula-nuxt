# Usuarios, acceso y sesión (REQ-001 … 009)

Referencia: `public/auth/`, `public/user/`, `public/login/` del original. Decisiones: [ADR-0005](../../02-architecture/adr/0005-autenticacion-google-oauth.md), [ADR-0010](../../02-architecture/adr/0010-integracion-srh.md).

## REQ-001 — Cuenta de usuario
- **Tipo:** funcional · **Prioridad:** MVP · **Origen:** núcleo de usuarios
- El sistema mantiene una cuenta por persona, identificada de forma estable por el identificador de Google (`sub`) y, de forma secundaria, por correo.
- **Criterios de aceptación:**
  - [ ] Dado un acceso correcto por Google, cuando no existe cuenta, entonces se crea una con los datos de SRH y el `sub` queda ligado a ella.
  - [ ] Dado que una persona cambia su correo en Google pero conserva el `sub`, cuando entra, entonces accede a la misma cuenta y el correo se actualiza.
  - [ ] Dada una cuenta suspendida, cuando intenta entrar, entonces se rechaza con un mensaje claro y queda registrado.
  - [ ] No existe ningún campo de contraseña ni hash de contraseña en el esquema.
- **Trazabilidad:** ADR-0005 · T-020 · `auth.spec.ts`

## REQ-002 — Perfil
- **Prioridad:** MVP
- Nombre, apellidos, correo, foto, descripción, ciudad, país, zona horaria, idioma preferido.
- **Criterios de aceptación:**
  - [ ] Dado un usuario, cuando edita los campos editables de su perfil, entonces se guardan y se muestran.
  - [ ] Dados los campos que provienen de SRH (nombre, apellidos, matrícula, unidad), cuando el usuario intenta editarlos, entonces están en solo lectura y se indica su origen.
  - [ ] Dado un usuario sin permiso, cuando intenta ver el perfil completo de otro, entonces solo ve los campos públicos.

## REQ-003 — Preferencias
- **Prioridad:** MVP
- Pares clave/valor por usuario: idioma, zona horaria, tema claro/oscuro, preferencias de notificación, ajustes de la interfaz.

## REQ-004 — Listado y búsqueda de usuarios
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un gestor, cuando busca por nombre, correo o matrícula, entonces obtiene resultados paginados y filtrables por estado.
  - [ ] Dado un usuario sin la capacidad correspondiente, cuando llama al endpoint de listado, entonces recibe 403.

## REQ-005 — Suspensión y baja
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un administrador, cuando suspende una cuenta, entonces esa persona no puede iniciar sesión pero sus contribuciones siguen visibles.
  - [ ] Dada una baja, cuando se ejecuta, entonces los datos personales se anonimizan y el contenido queda atribuido a “Usuario eliminado”.

## REQ-006 — Acceso con Google
- **Prioridad:** MVP
- Único método de autenticación. Flujo OAuth 2.0 / OIDC con PKCE y parámetro `state`.
- **Criterios de aceptación:**
  - [ ] Dada una cuenta del dominio institucional configurado, cuando completa el flujo, entonces obtiene sesión.
  - [ ] Dada una cuenta fuera del dominio y sin invitación vigente, cuando completa el flujo, entonces se le deniega el acceso sin crear cuenta y se registra el intento.
  - [ ] Dado un `state` inválido o ausente, cuando vuelve el callback, entonces se aborta.
  - [ ] No existe formulario de usuario y contraseña en ninguna parte de la aplicación.

## REQ-007 — Sesión
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] La sesión vive en Redis; la cookie es `HttpOnly`, `Secure`, `SameSite=Lax` y solo contiene un identificador opaco.
  - [ ] Caducidad por inactividad y caducidad absoluta, ambas configurables.
  - [ ] Cerrar sesión invalida la sesión en servidor, no solo la cookie.
  - [ ] Un administrador puede cerrar todas las sesiones de una persona.

## REQ-008 — Invitación de cuentas externas
- **Prioridad:** MVP
- Permite admitir cuentas Google fuera del dominio institucional. La invitación se crea en base de datos y se consume **una sola vez**, en el primer acceso.
- **Criterios de aceptación:**
  - [ ] Dado un correo externo con invitación en estado `pendiente` y no caducada, cuando entra por primera vez con Google, entonces se crea su cuenta y la invitación pasa a `consumida`.
  - [ ] Dada una invitación ya consumida o caducada, cuando se intenta usar de nuevo, entonces se deniega el acceso.
  - [ ] Dado un externo con cuenta ya creada, cuando vuelve a entrar, entonces accede sin necesitar invitación nueva.
  - [ ] La invitación registra quién la creó, cuándo, para qué correo y con qué caducidad.
- **Trazabilidad:** ADR-0005 · T-021

## REQ-009 — Alta de datos desde SRH
- **Prioridad:** MVP
- Al crear una cuenta del dominio institucional, los datos de persona se consultan a SRH. URL y token de autorización viven en variables de entorno (`SRH_BASE_URL`, `SRH_TOKEN`).
- **Criterios de aceptación:**
  - [ ] Dado un acceso de un correo institucional sin cuenta, cuando se consulta SRH y responde, entonces la cuenta se crea con esos datos y se guarda la marca de la última sincronización.
  - [ ] Dado que SRH no responde o devuelve error, cuando se intenta el alta, entonces no se crea una cuenta a medias: se deniega el acceso con un mensaje claro y se registra el fallo para reintento.
  - [ ] Dado que SRH no conoce ese correo, cuando se consulta, entonces se deniega el acceso y se notifica a administración.
  - [ ] El token de SRH no aparece nunca en registros ni en respuestas de error.
- **Trazabilidad:** ADR-0010 · T-022 · pregunta abierta P-02
