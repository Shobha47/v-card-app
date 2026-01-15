-- CreateTable
CREATE TABLE "vcf" (
    "id" SERIAL NOT NULL,
    "vcfData" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "aboutMeId" INTEGER,

    CONSTRAINT "vcf_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "vcf_aboutMeId_key" ON "vcf"("aboutMeId");

-- AddForeignKey
ALTER TABLE "vcf" ADD CONSTRAINT "vcf_aboutMeId_fkey" FOREIGN KEY ("aboutMeId") REFERENCES "about_me"("id") ON DELETE SET NULL ON UPDATE CASCADE;
