-- CreateTable
CREATE TABLE "Upload" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "s3_path" TEXT NOT NULL,
    "sha256sum" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Upload_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Upload_uuid_key" ON "Upload"("uuid");
