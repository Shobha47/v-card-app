/*
  Warnings:

  - You are about to drop the column `color` on the `teamaboutme` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Company" ADD COLUMN     "color" TEXT;

-- AlterTable
ALTER TABLE "teamaboutme" DROP COLUMN "color";
