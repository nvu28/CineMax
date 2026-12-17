import { Prisma } from "../generated/prisma/client";

interface CollectionConfig {
    title: string;
    countryCode?: string;
     orderBy: Prisma.MediaOrderByWithRelationInput[];
}

export const collectionConfigs: Record<string, CollectionConfig> = {
    "popular-movies": {
        title: "Phim phổ biến",
        orderBy: [
            { popularity: "desc" },
            { voteCount: "desc" },
        ],
    },

    "trending-movies": {
        title: "Phim thịnh hành",
        orderBy: [
            { popularity: "desc" },
            { voteCount: "desc" },
        ],
    },

    "top-rated-movies": {
        title: "Phim đánh giá cao",
        orderBy: [
            { voteAverage: "desc" },
            { voteCount: "desc" },
        ],
    },

    "korean-movies": {
        title: "Phim Hàn Quốc",
        countryCode: "KR",
        orderBy: [{ popularity: "desc" }],
    },

    "japanese-movies": {
        title: "Phim Nhật Bản",
        countryCode: "JP",
        orderBy: [{ popularity: "desc" }],
    },

    "chinese-movies": {
        title: "Phim Trung Quốc",
        countryCode: "CN",
        orderBy: [{ popularity: "desc" }],
    },

    "american-movies": {
        title: "Phim Mỹ",
        countryCode: "US",
        orderBy: [{ popularity: "desc" }],
    },
};