-- DropForeignKey
ALTER TABLE "about_me" DROP CONSTRAINT "about_me_businessCardId_fkey";

-- CreateTable
CREATE TABLE "teamaboutme" (
    "id" SERIAL NOT NULL,
    "introduction" TEXT,
    "designation" TEXT,
    "color" TEXT,
    "username" TEXT,
    "name" TEXT,
    "phoneno" TEXT,
    "email" TEXT,
    "companyId" INTEGER NOT NULL,
    "businessCardId" INTEGER,

    CONSTRAINT "teamaboutme_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "teamaboutme_companyId_key" ON "teamaboutme"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "teamaboutme_businessCardId_key" ON "teamaboutme"("businessCardId");

-- AddForeignKey
ALTER TABLE "teamaboutme" ADD CONSTRAINT "teamaboutme_businessCardId_fkey" FOREIGN KEY ("businessCardId") REFERENCES "business_cards"("id") ON DELETE SET NULL ON UPDATE CASCADE;
