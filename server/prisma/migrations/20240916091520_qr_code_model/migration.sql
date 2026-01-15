/*
  Warnings:

  - A unique constraint covering the columns `[aboutMeId]` on the table `qr_codes` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "qr_codes_aboutMeId_key" ON "qr_codes"("aboutMeId");
