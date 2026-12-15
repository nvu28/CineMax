-- CreateEnum
CREATE TYPE "MediaType" AS ENUM ('MOVIE', 'TV');

-- CreateEnum
CREATE TYPE "TrailerStatus" AS ENUM ('PENDING', 'AVAILABLE', 'NOT_FOUND', 'CHECK_ERROR');

-- CreateEnum
CREATE TYPE "VideoType" AS ENUM ('TRAILER', 'TEASER');

-- CreateEnum
CREATE TYPE "CreditType" AS ENUM ('CAST', 'CREW');

-- CreateEnum
CREATE TYPE "CollectionSource" AS ENUM ('TMDB', 'MANUAL');

-- CreateEnum
CREATE TYPE "SyncStatus" AS ENUM ('RUNNING', 'SUCCESS', 'PARTIAL', 'FAILED');

-- CreateEnum
CREATE TYPE "ReviewAction" AS ENUM ('TRAILER_FOUND', 'TRAILER_MISSING', 'TRAILER_UPDATED', 'TRAILER_REMOVED', 'MANUAL_REVIEW');

-- CreateTable
CREATE TABLE "Media" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" "MediaType" NOT NULL,
    "title" TEXT NOT NULL,
    "originalTitle" TEXT,
    "overview" TEXT,
    "tagline" TEXT,
    "posterPath" TEXT,
    "backdropPath" TEXT,
    "originalLanguage" TEXT,
    "releaseDate" DATE,
    "firstAirDate" DATE,
    "lastAirDate" DATE,
    "runtimeMinutes" INTEGER,
    "episodeRuntimeMinutes" INTEGER,
    "numberOfSeasons" INTEGER,
    "numberOfEpisodes" INTEGER,
    "status" TEXT,
    "homepage" TEXT,
    "imdbID" TEXT,
    "popularity" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "voteAverage" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "voteCount" INTEGER NOT NULL DEFAULT 0,
    "isAdult" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "trailerStatus" "TrailerStatus" NOT NULL DEFAULT 'PENDING',
    "nextTrailerCheckAt" TIMESTAMP(3),
    "lastSyncedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Media_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Genre" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "mediaType" "MediaType" NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Genre_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MediaGenre" (
    "mediaId" INTEGER NOT NULL,
    "genreId" INTEGER NOT NULL,

    CONSTRAINT "MediaGenre_pkey" PRIMARY KEY ("mediaId","genreId")
);

-- CreateTable
CREATE TABLE "Country" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Country_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MediaCountry" (
    "mediaId" INTEGER NOT NULL,
    "countryId" INTEGER NOT NULL,

    CONSTRAINT "MediaCountry_pkey" PRIMARY KEY ("mediaId","countryId")
);

-- CreateTable
CREATE TABLE "Trailer" (
    "id" SERIAL NOT NULL,
    "tmdbVideoId" TEXT NOT NULL,
    "mediaId" INTEGER NOT NULL,
    "key" TEXT NOT NULL,
    "name" TEXT,
    "site" TEXT NOT NULL DEFAULT 'YouTube',
    "type" "VideoType" NOT NULL,
    "isOfficial" BOOLEAN NOT NULL DEFAULT false,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" TIMESTAMP(3),
    "language" TEXT,
    "countryCode" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Trailer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Person" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "profilePath" TEXT,
    "biography" TEXT,
    "birthday" DATE,
    "deathday" DATE,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Person_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MediaCredit" (
    "id" SERIAL NOT NULL,
    "mediaId" INTEGER NOT NULL,
    "personId" INTEGER NOT NULL,
    "tmdbCreditId" TEXT,
    "creditType" "CreditType" NOT NULL,
    "job" TEXT,
    "character" TEXT,
    "department" TEXT,
    "displayOrder" INTEGER,

    CONSTRAINT "MediaCredit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Collection" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "mediaType" "MediaType",
    "source" "CollectionSource" NOT NULL DEFAULT 'TMDB',
    "region" TEXT,
    "language" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "lastSyncedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Collection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CollectionMedia" (
    "id" SERIAL NOT NULL,
    "collectionId" INTEGER NOT NULL,
    "mediaId" INTEGER NOT NULL,
    "position" INTEGER NOT NULL,
    "addedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CollectionMedia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SyncLog" (
    "id" SERIAL NOT NULL,
    "mediaId" INTEGER,
    "entityType" TEXT NOT NULL,
    "externalId" INTEGER,
    "status" "SyncStatus" NOT NULL DEFAULT 'RUNNING',
    "message" TEXT,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "SyncLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MediaReviewLog" (
    "id" SERIAL NOT NULL,
    "mediaId" INTEGER NOT NULL,
    "action" "ReviewAction" NOT NULL,
    "description" TEXT,
    "oldStatus" "TrailerStatus",
    "newStatus" "TrailerStatus",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MediaReviewLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Media_mediaType_popularity_idx" ON "Media"("mediaType", "popularity");

-- CreateIndex
CREATE INDEX "Media_mediaType_voteAverage_idx" ON "Media"("mediaType", "voteAverage");

-- CreateIndex
CREATE INDEX "Media_trailerStatus_nextTrailerCheckAt_idx" ON "Media"("trailerStatus", "nextTrailerCheckAt");

-- CreateIndex
CREATE UNIQUE INDEX "Media_tmdbId_mediaType_key" ON "Media"("tmdbId", "mediaType");

-- CreateIndex
CREATE INDEX "Genre_name_idx" ON "Genre"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Genre_tmdbId_mediaType_key" ON "Genre"("tmdbId", "mediaType");

-- CreateIndex
CREATE INDEX "MediaGenre_genreId_idx" ON "MediaGenre"("genreId");

-- CreateIndex
CREATE UNIQUE INDEX "Country_code_key" ON "Country"("code");

-- CreateIndex
CREATE INDEX "MediaCountry_countryId_idx" ON "MediaCountry"("countryId");

-- CreateIndex
CREATE UNIQUE INDEX "Trailer_tmdbVideoId_key" ON "Trailer"("tmdbVideoId");

-- CreateIndex
CREATE INDEX "Trailer_mediaId_isPrimary_idx" ON "Trailer"("mediaId", "isPrimary");

-- CreateIndex
CREATE INDEX "Trailer_mediaId_type_idx" ON "Trailer"("mediaId", "type");

-- CreateIndex
CREATE UNIQUE INDEX "Person_tmdbId_key" ON "Person"("tmdbId");

-- CreateIndex
CREATE UNIQUE INDEX "MediaCredit_tmdbCreditId_key" ON "MediaCredit"("tmdbCreditId");

-- CreateIndex
CREATE INDEX "MediaCredit_personId_idx" ON "MediaCredit"("personId");

-- CreateIndex
CREATE INDEX "MediaCredit_mediaId_creditType_idx" ON "MediaCredit"("mediaId", "creditType");

-- CreateIndex
CREATE UNIQUE INDEX "Collection_slug_key" ON "Collection"("slug");

-- CreateIndex
CREATE INDEX "CollectionMedia_mediaId_idx" ON "CollectionMedia"("mediaId");

-- CreateIndex
CREATE UNIQUE INDEX "CollectionMedia_collectionId_mediaId_key" ON "CollectionMedia"("collectionId", "mediaId");

-- CreateIndex
CREATE UNIQUE INDEX "CollectionMedia_collectionId_position_key" ON "CollectionMedia"("collectionId", "position");

-- CreateIndex
CREATE INDEX "SyncLog_status_startedAt_idx" ON "SyncLog"("status", "startedAt");

-- CreateIndex
CREATE INDEX "SyncLog_mediaId_idx" ON "SyncLog"("mediaId");

-- CreateIndex
CREATE INDEX "MediaReviewLog_mediaId_createdAt_idx" ON "MediaReviewLog"("mediaId", "createdAt");

-- AddForeignKey
ALTER TABLE "MediaGenre" ADD CONSTRAINT "MediaGenre_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MediaGenre" ADD CONSTRAINT "MediaGenre_genreId_fkey" FOREIGN KEY ("genreId") REFERENCES "Genre"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MediaCountry" ADD CONSTRAINT "MediaCountry_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MediaCountry" ADD CONSTRAINT "MediaCountry_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trailer" ADD CONSTRAINT "Trailer_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MediaCredit" ADD CONSTRAINT "MediaCredit_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MediaCredit" ADD CONSTRAINT "MediaCredit_personId_fkey" FOREIGN KEY ("personId") REFERENCES "Person"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CollectionMedia" ADD CONSTRAINT "CollectionMedia_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "Collection"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CollectionMedia" ADD CONSTRAINT "CollectionMedia_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SyncLog" ADD CONSTRAINT "SyncLog_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MediaReviewLog" ADD CONSTRAINT "MediaReviewLog_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media"("id") ON DELETE CASCADE ON UPDATE CASCADE;
