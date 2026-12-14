export interface Video {
    id: string;
    key: string;
    site: string;
    type: string;
}
export interface TmdbGenre {
    id: number;
    name: string;
}
export interface TmdbMovie {
    id: number;
    title?: string;
    name?: string;

    overview: string;
    backdrop_path: string | null;
    poster_path: string | null;

    vote_average: number;

    release_date?: string;
    first_air_date?: string;

    genre_ids: number[];

    origin_country?: string[];
}