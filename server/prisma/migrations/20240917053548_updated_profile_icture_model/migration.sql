/*
  Warnings:

  - You are about to drop the column `lofoFilePath` on the `profile_picture` table. All the data in the column will be lost.
  - Added the required column `logoFilePath` to the `profile_picture` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "profile_picture" DROP COLUMN "lofoFilePath",
ADD COLUMN     "logoFilePath" TEXT NOT NULL;
