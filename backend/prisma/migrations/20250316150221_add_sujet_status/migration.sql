/*
  Warnings:

  - Added the required column `encadrants` to the `Sujet` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Sujet" ADD COLUMN     "encadrants" INTEGER NOT NULL,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'pending';

-- CreateTable
CREATE TABLE "equipeEncadrants" (
    "id" SERIAL NOT NULL,

    CONSTRAINT "equipeEncadrants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_EnseignantToequipeEncadrants" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_EnseignantToequipeEncadrants_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_EnseignantToequipeEncadrants_B_index" ON "_EnseignantToequipeEncadrants"("B");

-- AddForeignKey
ALTER TABLE "Sujet" ADD CONSTRAINT "Sujet_encadrants_fkey" FOREIGN KEY ("encadrants") REFERENCES "equipeEncadrants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EnseignantToequipeEncadrants" ADD CONSTRAINT "_EnseignantToequipeEncadrants_A_fkey" FOREIGN KEY ("A") REFERENCES "Enseignant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EnseignantToequipeEncadrants" ADD CONSTRAINT "_EnseignantToequipeEncadrants_B_fkey" FOREIGN KEY ("B") REFERENCES "equipeEncadrants"("id") ON DELETE CASCADE ON UPDATE CASCADE;
