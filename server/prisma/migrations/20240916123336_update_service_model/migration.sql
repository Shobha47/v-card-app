/*
  Warnings:

  - You are about to drop the column `serviceName` on the `service` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "service" DROP COLUMN "serviceName",
ADD COLUMN     "serviceName1" TEXT,
ADD COLUMN     "serviceName10" TEXT,
ADD COLUMN     "serviceName2" TEXT,
ADD COLUMN     "serviceName3" TEXT,
ADD COLUMN     "serviceName4" TEXT,
ADD COLUMN     "serviceName5" TEXT,
ADD COLUMN     "serviceName6" TEXT,
ADD COLUMN     "serviceName7" TEXT,
ADD COLUMN     "serviceName8" TEXT,
ADD COLUMN     "serviceName9" TEXT;
