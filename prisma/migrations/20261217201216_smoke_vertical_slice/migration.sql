-- CreateTable
CREATE TABLE "smoke_note" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "smoke_note_pkey" PRIMARY KEY ("id")
);
