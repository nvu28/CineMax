

interface GenreItem{
    genre:{
    id:number,
    name:string
    }
   
}
interface genre{
id:number,
name:string
}
interface CountryItem{
    country:{
    id:number,
    name:string
    }
}
interface Media{
    id:number,
    title:string,
    posterPath:string|null,
    backdropPath:string|null,
    overview:string|null,
    releaseDate:string|null,
    firstAirDate:string|null,
    voteAverage:number,
    mediaType:'TV'|'MOVIE',
    runtimeMinutes:number,
    numberOfEpisodes:number,
    popularity:number,
    genres:GenreItem[],
    countries:CountryItem[]
}
interface MovieSection{
    title :string,
    movies:Media[],
    startIndex?:number,
    loading?:boolean
}

interface Person{
    id:number
    name:string,
    profilePath:string|null
}
interface Credit{
    creditType:string,
    department:string,
    person:Person,
    job:string|null,
}

interface Trailer{
    key:string,
    name:string|null,
    isPrimary:boolean,
    isOfficial:boolean,
}

interface Detail{
    id:number,
    title:string,
    posterPath:string|null,
    backdropPath:string|null,
    overview:string|null,
    releaseDate:string|null,
    firstAirDate:string|null,
    voteAverage:number,
    mediaType:'TV'|'MOVIE',
    runtimeMinutes:number,
    numberOfEpisodes:number,
    popularity:number,
    job:string|null,
    genres:GenreItem[],
    countries:CountryItem[]
    trailers:Trailer[],
    cast:Credit[],
    directors:Credit[]
}
interface relateMovies{
    id:number,
    title:string,
    posterPath:string,
}
interface PersonCredit {
    media: {
        id: number;
        title: string;
        numberOfEpisodes: number | null;
        posterPath: string | null;
        mediaType:string
    };
}
interface Person{
    id:number,
    name:string,
    profilePath:string|null,
    creditType:"CAST"|"CREW",
    gender:number|null,
    birthday:string|null,
    placeOfBirth:string|null,
    knownForDepartment:string|null,
    department:string,
    job:string,
    displayOrder:number|null,
    relatedMovies:relateMovies[],
    credits:PersonCredit[]
}
interface Info{
    directors:Person[],
    cast:Person[]
}
interface Cast{
    creditType:"string",
    department:"string",
    job:"string",
    displayOrder:number|null,
    person:genre
}
interface SearchData{
     id:number,
    title:string,
    posterPath:string|null,
    backdropPath:string|null,
    overview:string|null,
    releaseDate:string|null,
    firstAirDate:string|null,
    voteAverage:number,
    mediaType:'TV'|'MOVIE',
    directors:Cast[],
    cast:Cast[]
}
interface SearchResult{
    people:Person[]
    movies:SearchData[]

}

