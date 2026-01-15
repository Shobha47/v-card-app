/*
  Warnings:

  - You are about to drop the column `serviceId` on the `qr_codes` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "qr_codes" DROP CONSTRAINT "qr_codes_serviceId_fkey";

-- AlterTable
ALTER TABLE "qr_codes" DROP COLUMN "serviceId";
