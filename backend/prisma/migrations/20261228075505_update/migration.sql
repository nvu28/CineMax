/*
  Warnings:

  - You are about to drop the column `biography` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `deathday` on the `Person` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Person" DROP COLUMN "biography",
DROP COLUMN "deathday",
ADD COLUMN     "alsoKnownAs" TEXT[],
ADD COLUMN     "country" TEXT,
ADD COLUMN     "gender" INTEGER,
ADD COLUMN     "knownForDepartment" TEXT,
ADD COLUMN     "placeOfBirth" TEXT,
ALTER COLUMN "birthday" SET DATA TYPE TIMESTAMP(3);
