-- AlterTable
ALTER TABLE "Person" ADD COLUMN     "gender" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "knownForDepartment" TEXT,
ADD COLUMN     "placeOfBirth" TEXT,
ADD COLUMN     "popularity" DOUBLE PRECISION NOT NULL DEFAULT 0;
