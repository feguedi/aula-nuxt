# Runbooks

Procedimientos para cuando algo pasa. Cada uno indica síntoma, diagnóstico y acción.

## R-01 — Nadie puede iniciar sesión

**Síntoma:** errores en el callback de OAuth, picos de 401.

1. Comprobar `/readyz`: si Redis está caído, no hay sesiones.
2. Comprobar el estado de Google Identity y que las credenciales de OAuth no hayan caducado.
3. Comprobar que `APP_URL` coincide exactamente con el URI de retorno registrado en Google Cloud.
4. Revisar los registros buscando `auth.login.failed` y su motivo.

**Si es Google quien está caído:** no hay mitigación. Es el riesgo R-010, aceptado. Comunicar y esperar.

## R-02 — Las altas de usuario fallan

**Síntoma:** cuentas institucionales nuevas no pueden entrar; alertas de error de SRH.

1. Comprobar que `SRH_BASE_URL` responde y que `SRH_TOKEN` sigue vigente.
2. Revisar si el cortocircuito está abierto.
3. Quien ya tiene cuenta no está afectado: comunicar solo a quien intenta entrar por primera vez.
4. Alta manual provisional por administración si es urgente, marcando la cuenta para resincronizar.

## R-03 — Las colas crecen sin parar

1. Ver qué cola crece y qué trabajo la llena.
2. Comprobar que haya workers vivos y conectados a Redis.
3. Si es por una tormenta de un solo tipo de trabajo (envío masivo), escalar workers de esa cola.
4. Si los trabajos fallan en bucle, pausar esa cola, corregir y reanudar. **No vaciar la cola sin mirar qué hay dentro.**

## R-04 — El sitio va lento

1. Latencia por ruta: ¿es una ruta o todas?
2. Si es una: buscar consultas N+1 y mirar el plan de ejecución.
3. Si son todas: revisar CPU y conexiones de Postgres, y si los workers están compitiendo por recursos.
4. Comprobar aciertos de caché; una invalidación demasiado agresiva pone toda la carga en la base de datos.

## R-05 — Restaurar una copia de seguridad

**Se ensaya cada trimestre, en preproducción. Sin ensayo, no cuenta.**

1. Poner el modo mantenimiento.
2. Restaurar el volcado de Postgres a un punto en el tiempo.
3. Restaurar el almacenamiento de archivos al mismo momento.
4. Ejecutar la verificación de integridad: registros de archivo sin contenido y contenidos huérfanos.
5. Vaciar la caché de Redis (no las colas).
6. Quitar el mantenimiento y comprobar los recorridos E-01, E-03 y E-04.

## R-06 — Antivirus detecta un archivo

1. El archivo ya está bloqueado automáticamente; no está disponible para nadie.
2. Avisar a quien lo subió.
3. Si es falso positivo, actualizar firmas y reanalizar.
4. Registrar el incidente.

## R-07 — Hay que desactivar un módulo de urgencia

1. Administración → Módulos → desactivar.
2. Los datos se conservan; las actividades se muestran como marcador inerte.
3. Comprobar que el curso afectado carga.
4. Registrar el motivo y abrir la tarea de corrección.

## R-08 — Migración fallida a medio aplicar

1. Mantener el modo mantenimiento.
2. Prisma aplica cada migración en su transacción: comprobar cuál quedó a medias.
3. Si es reversible, revertir y volver a la imagen anterior.
4. Si no, restaurar desde copia (R-05).
5. **Nunca** editar el historial de migraciones en producción para “arreglarlo”.
