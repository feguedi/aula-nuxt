# Matriculación, grupos y cohortes (REQ-030 … 039)

Referencia: `public/enrol/`, `public/group/`, `public/cohort/`.

## REQ-030 — Matrícula
- **Prioridad:** MVP
- Una matrícula liga persona ↔ curso a través de una **instancia de método de matriculación**, con estado (activa o suspendida) y vigencia (desde / hasta). Los roles se asignan aparte, en el contexto del curso.
- **Criterios de aceptación:**
  - [ ] Dado un estudiante con matrícula activa y vigente, cuando abre el curso, entonces accede.
  - [ ] Dada una matrícula suspendida o fuera de vigencia, cuando abre el curso, entonces no accede, pero sus calificaciones y entregas se conservan.
  - [ ] Dado que se desmatricula a alguien, entonces se eliminan sus asignaciones de rol en ese curso y se decide explícitamente qué pasa con sus calificaciones.

## REQ-031 — Matriculación manual
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente con la capacidad, cuando busca personas y las matricula con un rol y una vigencia, entonces quedan matriculadas y notificadas si así se configura.
  - [ ] Permite matricular en lote a partir de una selección o de una cohorte.

## REQ-032 — Autoinscripción
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un curso con autoinscripción activa, cuando un usuario autenticado la solicita, entonces queda matriculado con el rol configurado.
  - [ ] Si hay clave de inscripción, se exige y se valida; los intentos fallidos se registran y se limitan por frecuencia.
  - [ ] Se respetan la fecha de apertura y cierre y el número máximo de matriculados.

## REQ-033 — Matriculación por cohorte y metacurso
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dada una cohorte sincronizada con un curso, cuando se añade a alguien a la cohorte, entonces queda matriculado en ese curso; cuando se le quita, su matrícula pasa al estado configurado.
  - [ ] Dado un metacurso enlazado a un curso origen, entonces las matrículas del origen se replican en el destino manteniendo el rol.

## REQ-034 — Acceso de invitado
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un curso que admite invitados, cuando entra alguien sin matrícula, entonces ve el contenido de solo lectura y no puede participar ni ser calificado.

## REQ-035 — Grupos
- **Prioridad:** MVP
- **Criterios de aceptación:**
  - [ ] Dado un docente, cuando crea grupos y asigna miembros (manualmente o en lote), entonces los grupos persisten y se muestran en los filtros del curso.
  - [ ] Una persona puede pertenecer a varios grupos del mismo curso.

## REQ-036 — Agrupamientos
- **Prioridad:** MVP
- Conjuntos de grupos; una actividad puede restringirse a un agrupamiento.

## REQ-037 — Modo de grupo
- **Prioridad:** MVP
- Valores: sin grupos, grupos separados, grupos visibles. Se define en el curso y se puede forzar; cada actividad puede tener el suyo salvo que el curso lo fuerce.
- **Criterios de aceptación:**
  - [ ] Dado un foro en grupos separados, cuando un estudiante lo abre, entonces solo ve las discusiones de sus grupos.
  - [ ] Dado grupos visibles, entonces ve todas las discusiones pero solo puede participar en las de sus grupos.
  - [ ] Dado un docente con la capacidad de acceder a todos los grupos, entonces los ve todos en cualquier modo.

## REQ-038 — Cohortes
- **Prioridad:** MVP
- Conjuntos de personas a nivel de sistema o de categoría, con identificador propio, usables para matricular en lote y sincronizar.

## REQ-039 — Carga masiva de matrículas
- **Prioridad:** F2
- Importación por archivo delimitado, con validación previa y informe de resultado.
