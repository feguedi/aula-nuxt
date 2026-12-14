# Calendario, mensajería y notificaciones (REQ-070 … 079)

Referencia: `public/calendar/`, `public/message/`.

## REQ-070 — Eventos de calendario
- **Prioridad:** MVP
- Ámbitos: usuario, grupo, curso, categoría, sitio. Los módulos crean y mantienen sus propios eventos (fecha de entrega, apertura y cierre de cuestionario).
- **Criterios de aceptación:**
  - [ ] Dada una tarea con fecha de entrega, cuando se crea o se cambia esa fecha, entonces su evento de calendario se crea o se actualiza.
  - [ ] Dado que se borra la actividad, entonces sus eventos desaparecen.
  - [ ] Cada persona ve solo los eventos de los ámbitos a los que pertenece.

## REQ-071 — Vistas de calendario
- **Prioridad:** MVP
- Mes, próximo y día; filtro por curso; zona horaria de la persona.

## REQ-072 — Suscripción iCal
- **Prioridad:** F2
- URL de suscripción con token por persona, revocable.

## REQ-073 — Notificaciones
- **Prioridad:** MVP
- Cada evento notificable tiene un tipo; cada persona configura por qué canal lo quiere recibir.
- Canales del MVP: **aplicación** (bandeja) y **correo**.
- **Criterios de aceptación:**
  - [ ] Dada una entrega calificada, cuando se guarda la calificación, entonces el estudiante recibe notificación por los canales que tenga activos.
  - [ ] El envío de correo ocurre en un worker, nunca en la petición web.
  - [ ] Dado un fallo de SMTP, entonces la notificación se reintenta con retroceso exponencial y, si agota reintentos, queda en la cola de fallidos.
  - [ ] Cada correo incluye enlace para ajustar preferencias.

## REQ-074 — Preferencias de notificación
- **Prioridad:** MVP
- Cuadrícula de tipo de notificación × canal, con valores por defecto definidos por el sitio y bloqueables.

## REQ-075 — Mensajería entre personas
- **Prioridad:** F2
- Conversaciones individuales y de grupo, con permisos y bloqueo.

## REQ-076 — Resúmenes por correo
- **Prioridad:** MVP (necesario para Foro)
- Agrupación diaria de notificaciones de foro según la preferencia de suscripción.
