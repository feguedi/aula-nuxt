# ADR-0010 — Alta de usuarios desde el sistema SRH

- **Estado:** Aceptado
- **Fecha:** 2026-12-14


> **Enmienda 2026-12-17.** Este ADR se escribió suponiendo que SRH era el sistema de personas de toda la universidad. No lo es: SRH es Recursos Humanos y cubre **solo personal docente y administrativo**. El alumnado se consulta en **Academic**. El puerto y las reglas de este ADR siguen siendo válidos; lo que cambia es que detrás de ese puerto hay **dos** adaptadores, no uno. El reparto está en [08-connections/integraciones.md](../../08-connections/integraciones.md).

## Contexto

Google aporta la identidad (quién eres), pero no los datos institucionales: matrícula, unidad, programa, tipo de vínculo. Esos datos viven en **SRH**, y el propietario fija que el alta de usuarios tome de ahí su información.

## Decisión

Al crear una cuenta del dominio institucional, el sistema consulta SRH y rellena los campos de persona con lo que devuelva.

- **Configuración:** `SRH_BASE_URL` y `SRH_TOKEN` en variables de entorno. Nunca en el repositorio, nunca en la interfaz, nunca en los registros.
- **Momento:** en el primer acceso, de forma síncrona dentro del flujo de alta.
- **Fallo:** si SRH no responde, responde con error o no conoce el correo, **no se crea la cuenta a medias**. Se deniega el acceso con un mensaje claro, se registra el incidente y se encola un aviso a administración.
- **Resincronización:** tarea programada que refresca los datos de las cuentas activas, con periodicidad configurable, y acción manual por persona desde administración.
- **Campos propiedad de SRH** (nombre, apellidos, matrícula, unidad, vínculo) son de solo lectura en el perfil y se indica su origen. Los campos propios de la plataforma (foto, descripción, preferencias, zona horaria) los gobierna la persona.
- **Resiliencia:** tiempo de espera corto, reintentos acotados, cortocircuito tras fallos repetidos, y respuestas cacheadas brevemente.
- Las cuentas **externas por invitación** no pasan por SRH: sus datos se toman de Google y de la propia invitación.

## Pendiente

El contrato exacto de SRH (endpoints, forma de la respuesta, campos, caducidad del token) es la **pregunta abierta P-02**. Hasta cerrarla, la integración se desarrolla contra un adaptador con un contrato supuesto y un doble de prueba; el adaptador aísla el cambio.

## Consecuencias

- SRH entra en la ruta crítica del primer acceso: su indisponibilidad impide altas nuevas, aunque no afecta a quien ya tiene cuenta. Riesgo R-012.
- Hace falta un mapa explícito entre campos de SRH y campos de persona, versionado junto al adaptador.
