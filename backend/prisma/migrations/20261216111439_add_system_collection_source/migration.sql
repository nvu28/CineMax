/*
  Warnings:

  - A unique constraint covering the columns `[slug,mediaType]` on the table `Collection` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Collection_slug_mediaType_key" ON "Collection"("slug", "mediaType");
