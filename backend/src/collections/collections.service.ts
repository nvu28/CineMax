import { BadRequestException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prima.service";
import { collectionConfigs } from "./collections.config";
import { VideoType } from "../generated/prisma/enums";

@Injectable()
export class CollectionsService{
    constructor(private readonly prisma:PrismaService){}
    async syncCollection(slug: string) {
    const config =
        collectionConfigs[slug as keyof typeof collectionConfigs];

    if (!config) {
        throw new BadRequestException('Collection không hợp lệ');
    }

    // 1. Tạo điều kiện truy vấn Media
    const where = {
        mediaType: 'MOVIE' as const,
        isActive: true,
        trailerStatus: 'AVAILABLE' as const,

        // Đảm bảo có video YouTube hợp lệ
        trailers: {
            some: {
                site: 'YouTube',
                type: {
                    in: ['TRAILER', 'TEASER'] as VideoType[],
                },
            },
        },

        // Nếu Collection có điều kiện quốc gia
        ...('countryCode' in config
            ? {
                countries: {
                    some: {
                        country: {
                            isoCode: config.countryCode,
                        },
                    },
                },
            }
            : {}),
    };

    // 2. Lấy danh sách Media
    const medias = await this.prisma.media.findMany({
        where,
        orderBy: config.orderBy,
        take: 20,
        select: {
            id: true,
        },
    });

    // 3. Tạo hoặc cập nhật Collection
    const collection = await this.prisma.collection.upsert({
        where: {
            slug,
        },
        create: {
            slug,
            title: config.title,
            mediaType: 'MOVIE',
            source: 'SYSTEM',
        },
        update: {
            title: config.title,
            mediaType: 'MOVIE',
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
    async getCollection(slug: string) {
    const collection = await this.prisma.collection.findUnique({
        where: {
            slug,
        },
        include: {
            items: {
                orderBy: {
                    position: "asc",
                },
                include: {
                    media: {
                        include: {
                            trailers: {
                                where: {
                                    isPrimary: true,
                                },
                            },
                            genres: {
                                include: {
                                    genre: true,
                                },
                            },
                            countries: {
                                include: {
                                    country: true,
                                },
                            },
                        },
                    },
                },
            },
        },
    });

    if (!collection) {
        throw new NotFoundException("Collection not found");
    }

    return collection;
}
}