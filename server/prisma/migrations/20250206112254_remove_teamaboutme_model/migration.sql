/*
  Warnings:

  - You are about to drop the `teamaboutme` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "teamaboutme" DROP CONSTRAINT "teamaboutme_businessCardId_fkey";

-- DropTable
DROP TABLE "teamaboutme";
