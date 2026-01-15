-- CreateTable
CREATE TABLE "profile_picture" (
    "id" SERIAL NOT NULL,
    "pfpFileName" TEXT NOT NULL,
    "pfpFilePath" TEXT NOT NULL,
    "logoFileName" TEXT NOT NULL,
    "lofoFilePath" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "aboutMeId" INTEGER,

    CONSTRAINT "profile_picture_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "profile_picture_aboutMeId_key" ON "profile_picture"("aboutMeId");

-- AddForeignKey
ALTER TABLE "profile_picture" ADD CONSTRAINT "profile_picture_aboutMeId_fkey" FOREIGN KEY ("aboutMeId") REFERENCES "about_me"("id") ON DELETE SET NULL ON UPDATE CASCADE;
