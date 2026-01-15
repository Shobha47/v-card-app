-- DropForeignKey
ALTER TABLE "contact" DROP CONSTRAINT "contact_aboutMeId_fkey";

-- AlterTable
ALTER TABLE "contact" ALTER COLUMN "aboutMeId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "contact" ADD CONSTRAINT "contact_aboutMeId_fkey" FOREIGN KEY ("aboutMeId") REFERENCES "about_me"("id") ON DELETE SET NULL ON UPDATE CASCADE;
