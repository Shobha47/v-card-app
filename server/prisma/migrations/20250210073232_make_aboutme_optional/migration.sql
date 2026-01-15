-- DropForeignKey
ALTER TABLE "service" DROP CONSTRAINT "service_aboutMeId_fkey";

-- AlterTable
ALTER TABLE "service" ALTER COLUMN "aboutMeId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "service" ADD CONSTRAINT "service_aboutMeId_fkey" FOREIGN KEY ("aboutMeId") REFERENCES "about_me"("id") ON DELETE SET NULL ON UPDATE CASCADE;
