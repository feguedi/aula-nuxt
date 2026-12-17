-- CreateEnum
CREATE TYPE "context_level" AS ENUM ('SYSTEM', 'CATEGORY', 'COURSE', 'MODULE', 'USER', 'BLOCK');

-- CreateTable
CREATE TABLE "context" (
    "id" SERIAL NOT NULL,
    "level" "context_level" NOT NULL,
    "instance_id" INTEGER NOT NULL,
    "parent_id" INTEGER,
    "path" VARCHAR(255) NOT NULL,
    "depth" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "context_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "context_path_idx" ON "context"("path");

-- CreateIndex
CREATE INDEX "context_parent_id_idx" ON "context"("parent_id");

-- CreateIndex
CREATE UNIQUE INDEX "context_level_instance_id_key" ON "context"("level", "instance_id");

-- AddForeignKey
ALTER TABLE "context" ADD CONSTRAINT "context_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "context"("id") ON DELETE CASCADE ON UPDATE CASCADE;
