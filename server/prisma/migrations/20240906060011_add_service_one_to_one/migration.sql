-- CreateTable
CREATE TABLE "service" (
    "id" SERIAL NOT NULL,
    "introduction" TEXT,
    "serviceName" TEXT,
    "aboutMeId" INTEGER NOT NULL,

    CONSTRAINT "service_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "service_aboutMeId_key" ON "service"("aboutMeId");

-- AddForeignKey
ALTER TABLE "service" ADD CONSTRAINT "service_aboutMeId_fkey" FOREIGN KEY ("aboutMeId") REFERENCES "about_me"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
