/*
  Warnings:

  - You are about to drop the column `gender` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `knownForDepartment` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `placeOfBirth` on the `Person` table. All the data in the column will be lost.
  - You are about to drop the column `popularity` on the `Person` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Person" DROP COLUMN "gender",
DROP COLUMN "knownForDepartment",
DROP COLUMN "placeOfBirth",
DROP COLUMN "popularity";
