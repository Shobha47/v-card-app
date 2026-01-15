/*
  Warnings:

  - A unique constraint covering the columns `[adminId]` on the table `Payment` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[businessCardId]` on the table `about_me` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[businessCardId]` on the table `contact` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[businessCardId]` on the table `profile_picture` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[businessCardId]` on the table `qr_codes` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[businessCardId]` on the table `service` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[businessCardId]` on the table `vcf` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "adminId" INTEGER;

-- AlterTable
ALTER TABLE "about_me" ADD COLUMN     "businessCardId" INTEGER;

-- AlterTable
ALTER TABLE "contact" ADD COLUMN     "businessCardId" INTEGER;

-- AlterTable
ALTER TABLE "profile_picture" ADD COLUMN     "businessCardId" INTEGER;

-- AlterTable
ALTER TABLE "qr_codes" ADD COLUMN     "businessCardId" INTEGER;

-- AlterTable
ALTER TABLE "service" ADD COLUMN     "businessCardId" INTEGER;

-- AlterTable
ALTER TABLE "vcf" ADD COLUMN     "businessCardId" INTEGER;

-- CreateTable
CREATE TABLE "Admin" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phoneno" TEXT NOT NULL,
    "password" TEXT,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "verificationToken" TEXT,
    "phoneVerified" BOOLEAN NOT NULL DEFAULT false,
    "paymentStatus" TEXT NOT NULL DEFAULT 'unpaid',
    "companyId" INTEGER,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Company" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "address" TEXT,
    "website" TEXT,
    "industry" TEXT,
    "adminId" INTEGER NOT NULL,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "business_cards" (
    "id" SERIAL NOT NULL,
    "adminId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phoneno" TEXT NOT NULL,
    "designation" TEXT,
    "department" TEXT,

    CONSTRAINT "business_cards_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Admin_username_key" ON "Admin"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_key" ON "Admin"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_companyId_key" ON "Admin"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "Company_adminId_key" ON "Company"("adminId");

-- CreateIndex
CREATE UNIQUE INDEX "business_cards_email_key" ON "business_cards"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Payment_adminId_key" ON "Payment"("adminId");

-- CreateIndex
CREATE UNIQUE INDEX "about_me_businessCardId_key" ON "about_me"("businessCardId");

-- CreateIndex
CREATE UNIQUE INDEX "contact_businessCardId_key" ON "contact"("businessCardId");

-- CreateIndex
CREATE UNIQUE INDEX "profile_picture_businessCardId_key" ON "profile_picture"("businessCardId");

-- CreateIndex
CREATE UNIQUE INDEX "qr_codes_businessCardId_key" ON "qr_codes"("businessCardId");

-- CreateIndex
CREATE UNIQUE INDEX "service_businessCardId_key" ON "service"("businessCardId");

-- CreateIndex
CREATE UNIQUE INDEX "vcf_businessCardId_key" ON "vcf"("businessCardId");

-- AddForeignKey
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Admin"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Company" ADD CONSTRAINT "Company_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Admin"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "business_cards" ADD CONSTRAINT "business_cards_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Admin"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "about_me" ADD CONSTRAINT "about_me_businessCardId_fkey" FOREIGN KEY ("businessCardId") REFERENCES "business_cards"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service" ADD CONSTRAINT "service_businessCardId_fkey" FOREIGN KEY ("businessCardId") REFERENCES "business_cards"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "qr_codes" ADD CONSTRAINT "qr_codes_businessCardId_fkey" FOREIGN KEY ("businessCardId") REFERENCES "business_cards"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contact" ADD CONSTRAINT "contact_businessCardId_fkey" FOREIGN KEY ("businessCardId") REFERENCES "business_cards"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "profile_picture" ADD CONSTRAINT "profile_picture_businessCardId_fkey" FOREIGN KEY ("businessCardId") REFERENCES "business_cards"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vcf" ADD CONSTRAINT "vcf_businessCardId_fkey" FOREIGN KEY ("businessCardId") REFERENCES "business_cards"("id") ON DELETE SET NULL ON UPDATE CASCADE;
