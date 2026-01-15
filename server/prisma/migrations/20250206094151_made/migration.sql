/*
  Warnings:

  - A unique constraint covering the columns `[adminId]` on the table `business_cards` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "business_cards_adminId_key" ON "business_cards"("adminId");
