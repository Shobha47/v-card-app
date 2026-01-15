/*
  Warnings:

  - You are about to drop the column `aboutMeId` on the `contact` table. All the data in the column will be lost.
  - You are about to drop the column `aboutMeId` on the `profile_picture` table. All the data in the column will be lost.
  - You are about to drop the column `aboutMeId` on the `qr_codes` table. All the data in the column will be lost.
  - You are about to drop the column `aboutMeId` on the `service` table. All the data in the column will be lost.
  - You are about to drop the column `aboutMeId` on the `vcf` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `contact` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId]` on the table `profile_picture` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId]` on the table `qr_codes` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId]` on the table `service` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId]` on the table `vcf` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "contact" DROP CONSTRAINT "contact_aboutMeId_fkey";

-- DropForeignKey
ALTER TABLE "profile_picture" DROP CONSTRAINT "profile_picture_aboutMeId_fkey";

-- DropForeignKey
ALTER TABLE "qr_codes" DROP CONSTRAINT "qr_codes_aboutMeId_fkey";

-- DropForeignKey
ALTER TABLE "service" DROP CONSTRAINT "service_aboutMeId_fkey";

-- DropForeignKey
ALTER TABLE "vcf" DROP CONSTRAINT "vcf_aboutMeId_fkey";

-- DropIndex
DROP INDEX "contact_aboutMeId_key";

-- DropIndex
DROP INDEX "profile_picture_aboutMeId_key";

-- DropIndex
DROP INDEX "qr_codes_aboutMeId_key";

-- DropIndex
DROP INDEX "service_aboutMeId_key";

-- DropIndex
DROP INDEX "vcf_aboutMeId_key";

-- AlterTable
ALTER TABLE "contact" DROP COLUMN "aboutMeId",
ADD COLUMN     "userId" INTEGER;

-- AlterTable
ALTER TABLE "profile_picture" DROP COLUMN "aboutMeId",
ADD COLUMN     "userId" INTEGER;

-- AlterTable
ALTER TABLE "qr_codes" DROP COLUMN "aboutMeId",
ADD COLUMN     "userId" INTEGER;

-- AlterTable
ALTER TABLE "service" DROP COLUMN "aboutMeId",
ADD COLUMN     "userId" INTEGER;

-- AlterTable
ALTER TABLE "vcf" DROP COLUMN "aboutMeId",
ADD COLUMN     "userId" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "contact_userId_key" ON "contact"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "profile_picture_userId_key" ON "profile_picture"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "qr_codes_userId_key" ON "qr_codes"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "service_userId_key" ON "service"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "vcf_userId_key" ON "vcf"("userId");

-- AddForeignKey
ALTER TABLE "service" ADD CONSTRAINT "service_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "qr_codes" ADD CONSTRAINT "qr_codes_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contact" ADD CONSTRAINT "contact_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "profile_picture" ADD CONSTRAINT "profile_picture_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vcf" ADD CONSTRAINT "vcf_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;
