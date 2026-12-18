-- CreateEnum
CREATE TYPE "permission_value" AS ENUM ('NOT_SET', 'ALLOW', 'PREVENT', 'PROHIBIT');

-- CreateEnum
CREATE TYPE "capability_risk" AS ENUM ('NONE', 'SPAM', 'XSS', 'PERSONAL', 'CONFIG');

-- CreateEnum
CREATE TYPE "role_archetype" AS ENUM ('ADMIN', 'MANAGER', 'COURSE_CREATOR', 'TEACHER', 'TEACHER_READONLY', 'STUDENT', 'GUEST', 'AUTHENTICATED');

-- CreateTable
CREATE TABLE "capability" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "component" VARCHAR(60) NOT NULL,
    "min_level" "context_level" NOT NULL,
    "risk" "capability_risk" NOT NULL DEFAULT 'NONE',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "capability_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "role" (
    "id" SERIAL NOT NULL,
    "shortname" VARCHAR(60) NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "archetype" "role_archetype" NOT NULL,
    "assignable_at" "context_level"[],
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "role_capability" (
    "role_id" INTEGER NOT NULL,
    "capability_id" INTEGER NOT NULL,
    "value" "permission_value" NOT NULL,

    CONSTRAINT "role_capability_pkey" PRIMARY KEY ("role_id","capability_id")
);

-- CreateTable
CREATE TABLE "role_assignment" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "role_id" INTEGER NOT NULL,
    "context_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "role_assignment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "role_override" (
    "id" SERIAL NOT NULL,
    "role_id" INTEGER NOT NULL,
    "capability_id" INTEGER NOT NULL,
    "context_id" INTEGER NOT NULL,
    "value" "permission_value" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "role_override_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "capability_name_key" ON "capability"("name");

-- CreateIndex
CREATE INDEX "capability_component_idx" ON "capability"("component");

-- CreateIndex
CREATE UNIQUE INDEX "role_shortname_key" ON "role"("shortname");

-- CreateIndex
CREATE INDEX "role_assignment_user_id_idx" ON "role_assignment"("user_id");

-- CreateIndex
CREATE INDEX "role_assignment_context_id_idx" ON "role_assignment"("context_id");

-- CreateIndex
CREATE UNIQUE INDEX "role_assignment_user_id_role_id_context_id_key" ON "role_assignment"("user_id", "role_id", "context_id");

-- CreateIndex
CREATE INDEX "role_override_context_id_idx" ON "role_override"("context_id");

-- CreateIndex
CREATE UNIQUE INDEX "role_override_role_id_capability_id_context_id_key" ON "role_override"("role_id", "capability_id", "context_id");

-- AddForeignKey
ALTER TABLE "role_capability" ADD CONSTRAINT "role_capability_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "role"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_capability" ADD CONSTRAINT "role_capability_capability_id_fkey" FOREIGN KEY ("capability_id") REFERENCES "capability"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_assignment" ADD CONSTRAINT "role_assignment_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "role"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_assignment" ADD CONSTRAINT "role_assignment_context_id_fkey" FOREIGN KEY ("context_id") REFERENCES "context"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_override" ADD CONSTRAINT "role_override_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "role"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_override" ADD CONSTRAINT "role_override_capability_id_fkey" FOREIGN KEY ("capability_id") REFERENCES "capability"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "role_override" ADD CONSTRAINT "role_override_context_id_fkey" FOREIGN KEY ("context_id") REFERENCES "context"("id") ON DELETE CASCADE ON UPDATE CASCADE;
