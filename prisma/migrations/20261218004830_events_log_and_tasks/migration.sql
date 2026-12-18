-- CreateEnum
CREATE TYPE "TaskResult" AS ENUM ('OK', 'FAILED');

-- CreateEnum
CREATE TYPE "AdhocStatus" AS ENUM ('QUEUED', 'RUNNING', 'DONE', 'FAILED');

-- CreateTable
CREATE TABLE "event_log" (
    "id" SERIAL NOT NULL,
    "event_name" VARCHAR(120) NOT NULL,
    "component" VARCHAR(60) NOT NULL,
    "actor_id" INTEGER,
    "related_user_id" INTEGER,
    "context_id" INTEGER,
    "course_id" INTEGER,
    "object_type" VARCHAR(60),
    "object_id" INTEGER,
    "payload" JSONB NOT NULL DEFAULT '{}',
    "ip" VARCHAR(45),
    "occurred_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dispatched_at" TIMESTAMP(3),

    CONSTRAINT "event_log_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scheduled_task" (
    "id" SERIAL NOT NULL,
    "component" VARCHAR(60) NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "schedule" VARCHAR(120) NOT NULL,
    "is_enabled" BOOLEAN NOT NULL DEFAULT true,
    "last_run_at" TIMESTAMP(3),
    "last_duration_ms" INTEGER,
    "last_result" "TaskResult",
    "last_error" VARCHAR(1000),
    "next_run_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "scheduled_task_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "adhoc_task" (
    "id" SERIAL NOT NULL,
    "queue" VARCHAR(40) NOT NULL,
    "job_name" VARCHAR(80) NOT NULL,
    "unique_key" VARCHAR(200),
    "payload" JSONB NOT NULL DEFAULT '{}',
    "status" "AdhocStatus" NOT NULL DEFAULT 'QUEUED',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "max_attempts" INTEGER NOT NULL DEFAULT 5,
    "run_after" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_error" VARCHAR(1000),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "adhoc_task_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "event_log_occurred_at_idx" ON "event_log"("occurred_at");

-- CreateIndex
CREATE INDEX "event_log_event_name_occurred_at_idx" ON "event_log"("event_name", "occurred_at");

-- CreateIndex
CREATE INDEX "event_log_course_id_occurred_at_idx" ON "event_log"("course_id", "occurred_at");

-- CreateIndex
CREATE INDEX "event_log_actor_id_occurred_at_idx" ON "event_log"("actor_id", "occurred_at");

-- CreateIndex
CREATE INDEX "scheduled_task_is_enabled_next_run_at_idx" ON "scheduled_task"("is_enabled", "next_run_at");

-- CreateIndex
CREATE UNIQUE INDEX "scheduled_task_component_name_key" ON "scheduled_task"("component", "name");

-- CreateIndex
CREATE INDEX "adhoc_task_status_run_after_idx" ON "adhoc_task"("status", "run_after");

-- CreateIndex
CREATE INDEX "adhoc_task_queue_status_idx" ON "adhoc_task"("queue", "status");

-- ---------------------------------------------------------------------------
-- Índices parciales escritos a mano: Prisma no sabe declararlos.
-- ---------------------------------------------------------------------------

-- Un trabajo con clave de unicidad no se encola dos veces **mientras siga
-- pendiente**. Terminado o fallido, la misma clave vuelve a admitirse: pedir
-- otra vez «recalcular las notas del curso 5» es normal; pedirlo dos veces a
-- la vez, no. Un índice único a secas prohibiría lo primero.
CREATE UNIQUE INDEX "adhoc_task_unique_key_pending"
  ON "adhoc_task" ("unique_key")
  WHERE "unique_key" IS NOT NULL AND "status" IN ('QUEUED', 'RUNNING');

-- Los eventos sin repartir son siempre unos pocos entre millones. Un índice
-- completo sobre `dispatched_at` ocuparía tanto como la tabla para responder
-- a una consulta que solo mira los nulos.
CREATE INDEX "event_log_pending_dispatch"
  ON "event_log" ("occurred_at")
  WHERE "dispatched_at" IS NULL;
