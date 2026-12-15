export interface Video {
    id: string;
    key: string;
    site: string;
    type: string;
}

export interface TmdbProductionCountry {
    iso_3166_1: string;
    name: string;
}
export interface TmdbVideo {
    id: string;
    key: string;
    name: string;
    site: string;
    size: number;
    type: string;
    official: boolean;
    published_at: string | null;
    iso_639_1: string | null;
    iso_3166_1: string | null;
}
export interface TmdbGenre {
    id: number;
    name: string;
}
export interface TmdbMovie {
    id: number;

    title?: string;
    name?: string;

    original_title?: string;
  original_name?: string;

    overview?: string;
    backdrop_path: string | null;
    poster_path: string | null;


    original_language:string;
    vote_average: number;
    vote_count:number;
    popularity:number;

    release_date?: string;
    first_air_date?: string;

    genre_ids: number[];

    origin_country?: string[];
    adult?: boolean;
}

export interface TmdbMovieDetail {
    id: number;

    runtime?: number | null;
    number_of_episodes?: number;
    number_of_seasons?: number;
    episode_run_time?: number[];

    genres:{
        id:number,
        name:string
    }[];

    title?: string;
    name?: string;
    production_countries:TmdbProductionCountry[]
}

export interface TmdbCountry {
    iso_3166_1: string;
    english_name: string;
    native_name: string;
}

export interface TmdbCast {
    id: number;
    name: string;
    original_name: string;
    adult: boolean;
    gender: number;
    known_for_department: string;
    popularity: number;
    profile_path: string | null;

    cast_id: number;
    character: string;
    credit_id: string;
    order: number;
}

export interface TmdbCrew {
    id: number;
    name: string;
    original_name: string;
    adult: boolean;
    gender: number;
    known_for_department: string;
    popularity: number;
    profile_path: string | null;

    credit_id: string;
    department: string;
    job: string;
}

export interface TmdbCredits {
    id: number;
    cast: TmdbCast[];
    crew: TmdbCrew[];
}