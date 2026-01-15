-- CreateTable
CREATE TABLE "contact" (
    "id" SERIAL NOT NULL,
    "mapLink" TEXT,
    "aboutMeId" INTEGER NOT NULL,

    CONSTRAINT "contact_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "contact_aboutMeId_key" ON "contact"("aboutMeId");

-- AddForeignKey
ALTER TABLE "contact" ADD CONSTRAINT "contact_aboutMeId_fkey" FOREIGN KEY ("aboutMeId") REFERENCES "about_me"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
