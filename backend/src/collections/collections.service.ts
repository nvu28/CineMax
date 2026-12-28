import { BadRequestException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prima.service";
import { collectionConfigs } from "./collections.config";
import { TrailerStatus, VideoType } from "../generated/prisma/enums";
import { Prisma } from "../generated/prisma/client";
import { TmdbMovie, TmdbMovieDetail } from "../interface/tmdb.interface";
import { TmdbService } from "../tmdb/tmdb.service";
import { PersonService } from "../person/person.service";
import { TrailersService } from "../trailers/trailer.service";
import { Cipheriv } from "node:crypto";
import pLimit from 'p-limit';

@Injectable()
export class CollectionsService{
    constructor(private readonly prisma:PrismaService,private readonly tmdb:TmdbService,private readonly personService:PersonService
        ,private readonly trailerService:TrailersService
    ){}
    async syncCollection(slug: string,type:"movie"|"tv") {
    const config =
        collectionConfigs[slug as keyof typeof collectionConfigs];
    const mediaType=type==="movie"?'MOVIE':'TV';
    if (!config) {
        throw new BadRequestException('Collection không hợp lệ');
    }

    // 1. Tạo điều kiện truy vấn Media
    const where:Prisma.MediaWhereInput = {
        mediaType,
        isActive: true,
        trailerStatus: 'AVAILABLE' as const,

        trailers: {
            some: {
                site: 'YouTube',
                type: {
                    in: ['TRAILER', 'TEASER'] as VideoType[],
                },
            },
        },
    }

        if(config.countryCode){
                where.countries= {
                    some: {
                        country: {
                            is:{
                                 code: config.countryCode,
                            },    
                        },
                    },
                };
        }
    
        

    // 2. Lấy danh sách Media
    const medias = await this.prisma.media.findMany({
        where,
        orderBy: config.orderBy,
        select: {
            id: true,
        },
    });

    // 3. Tạo hoặc cập nhật Collection
    const collection = await this.prisma.collection.upsert({
        where: {
            slug_mediaType:{
                slug,
                mediaType,
            },
        },
        create: {
            slug,
            title: config.title,
            mediaType,
            source: 'SYSTEM',
        },
        update: {
            title: config.title,
            source: 'SYSTEM',
            isActive: true,
        },
    });

    // 4. Chuẩn bị CollectionMedia
    const items = medias.map((media, index) => ({
        collectionId: collection.id,
        mediaId: media.id,
        position: index + 1,
    }));

    // 5. Thay thế danh sách cũ bằng danh sách mới
    await this.prisma.$transaction(async (tx) => {
        await tx.collectionMedia.deleteMany({
            where: {
                collectionId: collection.id,
            },
        });

        if (items.length > 0) {
            await tx.collectionMedia.createMany({
                data: items,
            });
        }

        await tx.collection.update({
            where: {
                id: collection.id,
            },
            data: {
                lastSyncedAt: new Date(),
            },
        });
    });

    return {
        message: 'Đồng bộ Collection thành công',
        collection: collection.title,
        total: items.length,
    };
    }
    async getCollection(slug: string,type?:"tv"|"movie") {
        const mediaType=type?type==="movie"?"MOVIE":"TV":undefined;
        const collections = await this.prisma.collection.findMany({
        take:32,
        where: {
            slug,
            mediaType,
        },
        select: {
            items: {
                orderBy: {
                    position: "asc",
                },
                where: {
                    media: {
                           trailers:{
                             some:{
                                isPrimary:true,
                             }
                           }
                        }
                    },
                select: {
                    media: {
                        select:{
                            id:true,
                        title:true,
                        overview:true,
                        posterPath:true,
                        backdropPath:true,
                        releaseDate:true,
                        mediaType:true,
                        firstAirDate:true,
                        runtimeMinutes:true,
                        numberOfEpisodes:true,
                        popularity:true,
                        voteAverage:true, 
                           genres:{
                               select: {
                                    genre: {
                                        select:{
                                            name:true,
                                        }
                                    }
                                },
                            },
                            countries: {
                                select: {
                                    country:{
                                        select:{
                                            name:true
                                        }
                                    }
                                },
                            },
                        },
                },
            },
        },
    }
    });

    if (!collections) {
        throw new NotFoundException("Collection not found");
    }

    return collections.map(collection=>collection.items.map((item)=>item.media)).flat();
    }
    async syncTrending(type:'tv'|'movie') {
    const response = await this.tmdb.getTrending(type);
   const mediaType=type==="tv"? "TV":"MOVIE"

    const medias: TmdbMovie[] = response.results;

    const collection = await this.prisma.collection.upsert({
    where: {
        slug_mediaType:{
            slug:"trending-week",
            mediaType,
        } 
    },
    create: {
        slug: "trending-week",
        title: "Series thịnh hành tuần này",
        mediaType,
        source: "SYSTEM",
    },
    update: {
        title: "Series thịnh hành tuần này",
        mediaType,
        source: "SYSTEM",
        isActive: true,
    },
});  const limit = pLimit(1);
    const results = await Promise.allSettled(
    medias.map( (media) => limit(async()=>{
        // Lấy thông tin chi tiết
        const detail: TmdbMovieDetail =
            await this.tmdb.getDetails(type, media.id);

        // Tiếp tục xử lý ở đây
        const genres = await this.prisma.genre.findMany({
    where: {
        tmdbId: {
            in: detail.genres.map(genre => genre.id),
        },
        mediaType,
    },
    select: {
        id: true,
    },
});

const countries = await this.prisma.country.findMany({
    where: {
        code: {
            in: detail.production_countries.map(
                country => country.iso_3166_1
            ),
        },
    },
    select: {
        id: true,
    },
});
      const mediaData = {
    title: media.name ?? "Unknown",

    originalTitle: media.original_name ?? null,
    overview: media.overview || null,

    posterPath: media.poster_path,
    backdropPath: media.backdrop_path,

    originalLanguage: media.original_language,

    runtimeMinutes: detail.episode_run_time?.[0] ?? null,

    numberOfEpisodes: detail.number_of_episodes ?? null,
    numberOfSeasons: detail.number_of_seasons ?? null,

    episodeRuntimeMinutes: detail.episode_run_time?.[0] ?? null,

    firstAirDate: media.first_air_date
        ? new Date(media.first_air_date)
        : null,

    popularity: media.popularity ?? 0,
    voteAverage: media.vote_average ?? 0,
    voteCount: media.vote_count ?? 0,

    isAdult: false,
};
    const saveMedia = await this.prisma.media.upsert({
    where: {
        tmdbId_mediaType: {
            tmdbId: media.id,
            mediaType,
        },
    },

    create: {
        tmdbId: media.id,
        mediaType,
        ...mediaData,

        genres: {
            create: genres.map(genre => ({
                genre: {
                    connect: {
                        id: genre.id,
                    },
                },
            })),
        },

        countries: {
            create: countries.map(country => ({
                country: {
                    connect: {
                        id: country.id,
                    },
                },
            })),
        },
    },

    update: {
        ...mediaData,

        genres: {
            deleteMany: {},
            create: genres.map(genre => ({
                genre: {
                    connect: {
                        id: genre.id,
                    },
                },
            })),
        },

        countries: {
            deleteMany: {},
            create: countries.map(country => ({
                country: {
                    connect: {
                        id: country.id,
                    },
                },
            })),
        },
    },

    include: {
        trailers: true,
    },
});
     let trailerStatus = saveMedia.trailerStatus;

const hasValidTrailer = saveMedia.trailers.some(
    trailer =>
        trailer.site === "YouTube" &&
        ["TRAILER", "TEASER"].includes(trailer.type) &&
        !!trailer.key
);

if (
    trailerStatus === "PENDING" ||
    trailerStatus === "CHECK_ERROR" ||
    (trailerStatus === "AVAILABLE" && !hasValidTrailer)
) {
    await this.trailerService.syncTrailer(saveMedia.id);

    const updatedMedia = await this.prisma.media.findUniqueOrThrow({
        where: {
            id: saveMedia.id,
        },
        select: {
            trailerStatus: true,
        },
    });

    trailerStatus = updatedMedia.trailerStatus;
}

await this.personService.syncPerson(
    saveMedia.id,
    type,
    media.id
);

return {
    id: saveMedia.id,
    trailerStatus,
};
          
    }))
);
    const failed = results.filter(
    (result) => result.status === "rejected"
);

console.log("FAILED COUNT:", failed.length);

failed.forEach((result, index) => {
    if (result.status === "rejected") {
        console.error(
            `FAILED ${index + 1}:`,
            result.reason?.response?.data ??
            result.reason?.message ??
            result.reason
        );
    }
});

if (failed.length > 0) {
    return {
        message: "Đồng bộ Trending chưa hoàn tất",
        total: medias.length,
        failed: failed.length,
        updated: false,
    };
}

const validMedias = results
    .filter(
        (result): result is PromiseFulfilledResult<{
            id: number;
            trailerStatus: TrailerStatus;
        }> => result.status === "fulfilled"
    )
    .map(result => result.value)
    .filter(media => media.trailerStatus === "AVAILABLE");
       const items = validMedias.map((media, index) => ({
    collectionId: collection.id,
    mediaId: media.id,
    position: index + 1,
}));

await this.prisma.$transaction(async (tx) => {
    if (items.length > 0) {
        await Promise.all(
            items.map((item) =>
                tx.collectionMedia.upsert({
                    where: {
                        collectionId_mediaId: {
                            collectionId: item.collectionId,
                            mediaId: item.mediaId,
                        },
                    },
                    create: item,
                    update: {
                        position: item.position,
                    },
                })
            )
        );
    }

    await tx.collection.update({
        where: {
            id: collection.id,
        },
        data: {
            lastSyncedAt: new Date(),
        },
    });
});
return {
    message: "Đồng bộ Trending thành công",
    collection: collection.title,
    total: medias.length,
    available: items.length,
    skipped: medias.length - items.length,
};
    }
}