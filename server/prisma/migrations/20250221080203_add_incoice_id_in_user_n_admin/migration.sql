/*
  Warnings:

  - A unique constraint covering the columns `[invoiceId]` on the table `Admin` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[invoiceId]` on the table `user` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Admin" ADD COLUMN     "invoiceId" TEXT;

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "invoiceId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Admin_invoiceId_key" ON "Admin"("invoiceId");

-- CreateIndex
CREATE UNIQUE INDEX "user_invoiceId_key" ON "user"("invoiceId");
