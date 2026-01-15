-- CreateTable
CREATE TABLE "qr_codes" (
    "id" SERIAL NOT NULL,
    "fileName" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "serviceId" INTEGER,
    "aboutMeId" INTEGER,

    CONSTRAINT "qr_codes_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "qr_codes" ADD CONSTRAINT "qr_codes_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "service"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "qr_codes" ADD CONSTRAINT "qr_codes_aboutMeId_fkey" FOREIGN KEY ("aboutMeId") REFERENCES "about_me"("id") ON DELETE SET NULL ON UPDATE CASCADE;
