/*
  Warnings:

  - You are about to drop the column `subscriptionEndDate` on the `user` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "subscriptionEndDate" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "user" DROP COLUMN "subscriptionEndDate";
