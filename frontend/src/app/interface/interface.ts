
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
    releaseDate:Date|null,
    firstAirDate:Date|null,
    voteAverage:number,
    mediaType:'TV'|'MOVIE',
    runtimeMinutes:number,
    numberOfEpisodes:number,
    popularity:number,
    genres:GenreItem[],
    countries:CountryItem[]
}