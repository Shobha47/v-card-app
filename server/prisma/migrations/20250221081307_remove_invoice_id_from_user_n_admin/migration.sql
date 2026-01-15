/*
  Warnings:

  - You are about to drop the column `invoiceId` on the `Admin` table. All the data in the column will be lost.
  - You are about to drop the column `invoiceId` on the `user` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Admin_invoiceId_key";

-- DropIndex
DROP INDEX "user_invoiceId_key";

-- AlterTable
ALTER TABLE "Admin" DROP COLUMN "invoiceId";

-- AlterTable
ALTER TABLE "user" DROP COLUMN "invoiceId";
