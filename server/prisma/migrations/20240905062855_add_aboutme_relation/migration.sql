-- CreateTable
CREATE TABLE "about_me" (
    "id" SERIAL NOT NULL,
    "introduction" TEXT,
    "companyName" TEXT,
    "companyAddress" TEXT,
    "designation" TEXT,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "about_me_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "about_me_userId_key" ON "about_me"("userId");

-- AddForeignKey
ALTER TABLE "about_me" ADD CONSTRAINT "about_me_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
