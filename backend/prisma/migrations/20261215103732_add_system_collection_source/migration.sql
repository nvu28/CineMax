-- AlterEnum
ALTER TYPE "CollectionSource" ADD VALUE 'SYSTEM';

-- AlterTable
ALTER TABLE "SyncLog" ADD COLUMN     "mediaSyncId" INTEGER;

-- CreateTable
CREATE TABLE "MediaSync" (
    "id" SERIAL NOT NULL,
    "mediaType" "MediaType" NOT NULL,
    "status" "SyncStatus" NOT NULL DEFAULT 'RUNNING',
    "source" TEXT NOT NULL,
    "startPage" INTEGER NOT NULL,
    "endPage" INTEGER NOT NULL,
    "totalFetched" INTEGER NOT NULL DEFAULT 0,
    "totalCreated" INTEGER NOT NULL DEFAULT 0,
    "totalUpdated" INTEGER NOT NULL DEFAULT 0,
    "totalFailed" INTEGER NOT NULL DEFAULT 0,
    "errorMessage" TEXT,
    "startAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "MediaSync_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MediaSync_mediaType_status_idx" ON "MediaSync"("mediaType", "status");

-- CreateIndex
CREATE INDEX "MediaSync_startAt_idx" ON "MediaSync"("startAt");

-- CreateIndex
CREATE INDEX "SyncLog_mediaSyncId_idx" ON "SyncLog"("mediaSyncId");

-- AddForeignKey
ALTER TABLE "SyncLog" ADD CONSTRAINT "SyncLog_mediaSyncId_fkey" FOREIGN KEY ("mediaSyncId") REFERENCES "MediaSync"("id") ON DELETE SET NULL ON UPDATE CASCADE;
