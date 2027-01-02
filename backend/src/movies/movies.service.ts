import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { TmdbCountry, TmdbGenre, TmdbMovie, TmdbMovieDetail, TmdbVideo } from "../interface/tmdb.interface";
import { PrismaService } from "../prisma/prima.service";
import { PersonService } from "../person/person.service";
import { TrailersService } from "../trailers/trailer.service";
import { TmdbService } from "../tmdb/tmdb.service";
import { title } from "node:process";
import pLimit from 'p-limit';


@Injectable()
export class MoviesService{
    constructor(private readonly tmdb:TmdbService,
        private readonly prisma:PrismaService,
        private readonly personService:PersonService,
        private readonly trailersService:TrailersService
    ){
    }
//     private regionNames = new Intl.DisplayNames(["vi"], {
//     type: "region",
//          });
//     private validateType(type:string){
//         if(!['movie','tv'].includes(type)){
//             throw new BadRequestException("Type phải là movie hoặc tv")
//         }
//     }
//     private getCountryName(code:string) {
//     return this.regionNames.of(code);
// }
//     async getPopular(type:string,page=1){
        
//         this.validateType(type)
//         let result =[];
//         let currentpage=page;
//         const genreResponse= await this.tmdb.getGenres(type);
//         const genreList:TmdbGenre[] = genreResponse.genres;
//         while(currentpage<page+20){
//             console.log(`Đang lấy trang ${currentpage}`);
//             const movieResponse = await this.tmdb.getPopular(type,currentpage);
//             console.log(`Trang ${currentpage}: ${movieResponse.results.length} phim`);
//             const movies=movieResponse.results;
//             if(!movies||movies.length===0) break;
//             for (let i=0;i<movies.length;i+=5){
//                 const batch=movies.slice(i,i+5);
//                 const trailerResults = await Promise.all(batch.map(async(movie:TmdbMovie)=>{
//                      try{
//                     const videoResponse=await this.tmdb.getVideos(type,movie.id);
//                     console.log(`Đang lấy video phim ${movie.id}`);
//                    const trailer =videoResponse.results.find(
//                     (video)=>{
//                         return video.type==='Trailer'&&
//                         video.site==='YouTube'&&video.key
//                     }
//                    );
//                    let number_of_episodes=null;
//                     if (type === 'tv') {
//                 const detail = await this.tmdb.getDetail(
//                     type,
//                     movie.id,
//                 );

//                 number_of_episodes = detail.number_of_episodes;
//             }
//                   return trailer?{...movie,trailer,number_of_episodes}:null;
// }
//                 catch(e){
//                     console.log(`Không lấy được video của phim ${movie.id} `)
//                 }
//                 }))
              
//      result.push(...trailerResults.filter(Boolean))
//         }
//            currentpage++;
//     }
//     return result.map((movie)=>({
//              id:movie.id,
//              title: movie.name||movie.title,
//              backdrop:this.tmdb.getImage(
//                 movie.backdrop_path,
//                 'w1280',
//              ),
//              poster:this.tmdb.getImage(
//                 movie.poster_path,
//                 'w342'
//              ),
//              overview:movie.overview,
//              vote:movie.vote_average,
//              year:(
//                 movie.release_date||
//                 movie.first_air_date||""
//              ).split("-")[0],
//              genres:movie.genre_ids.map(
//                 (id:number)=>genreList.find((genre)=>genre.id===id)?.name,
//              ).filter(Boolean),
//              country:this.getCountryName(movie.origin_country)||[],
//              episodes:movie.number_of_episodes ?? null
//     }))
// }
    async syncMediaRange(
    type: 'movie' | 'tv',
    startPage = 1,
    endPage = 100
) {
    let total = 0;
    let success = 0;
    let failed = 0;

    for (let page = startPage; page <= endPage; page++) {
        try {
            console.log(`Đang đồng bộ ${type}: trang ${page}/${endPage}`);

            const result = await this.syncMedia(type, page);

            total += result.total;
            success += result.success;
            failed += result.failed;

            console.log(`Hoàn thành trang ${page}/${endPage}`);
        } catch (error) {
            failed++;
            console.error(`Lỗi trang ${page}:`, error);
        }
    }

    return {
        message: 'Đồng bộ hoàn tất',
        type,
        startPage,
        endPage,
        total,
        success,
        failed
    };
}
            async syncMedia(type:'movie'|'tv',page=1){
                const response = await this.tmdb.getPopular(type,page);
                const medias:TmdbMovie[] = response.results;
                const mediaType=type==='movie'?'MOVIE':'TV';
                const limit = pLimit(3);
             const results=   await Promise.allSettled(
                    medias.map( (media)=>limit(async ()=>{
                    const detail:TmdbMovieDetail=await this.tmdb.getDetails(type,media.id)
                    const genres = await this.prisma.genre.findMany({
                        where:{
                            tmdbId:{
                                in:detail.genres.map((genre)=>genre.id),
                            },
                            mediaType,
                        },
                        select:{
                            id:true,
                        }
                    });
                    const countries = await this.prisma.country.findMany({
                        where:{
                            code:{
                                in: detail.production_countries.map(
                                    (country)=>country.iso_3166_1
                                ),
                            },
                        },
                        select:{
                            id:true
                        }
                    });
                    const mediaData={
                        title: media.title??media.name??"Unknown",

                        originalTitle:media.original_title??media.original_name??null,
                        overview:media.overview||null,

                        posterPath:media.poster_path,
                        backdropPath:media.backdrop_path,

                        originalLanguage:media.original_language,

                        runtimeMinutes: type === "movie"
                        ? detail.runtime ?? null
                        : detail.episode_run_time?.[0] ?? null,

                        numberOfEpisodes: type === "tv"
                        ? detail.number_of_episodes ?? null
                        : null,

                        numberOfSeasons: type === "tv"
                        ? detail.number_of_seasons ?? null
                        : null,
                        episodeRuntimeMinutes: type === "tv"
                        ? detail.episode_run_time?.[0] ?? null
                        : null,

                        releaseDate:media.release_date?new Date(media.release_date):null,
                        firstAirDate:media.first_air_date?new Date(media.first_air_date):null,
                        popularity:media.popularity??0,
                        voteAverage:media.vote_average??0,
                        voteCount:media.vote_count??0,

                        isAdult:media.adult??false
                    };

                   const saveMedia=await this.prisma.media.upsert({
                    where:{
                        tmdbId_mediaType:{
                            tmdbId:media.id,
                            mediaType,
                        },
                    },
                    create:{
                        tmdbId:media.id,
                        mediaType,
                        ...mediaData,

                        genres:{
                            create:genres.map((genre)=>({
                                genre:{
                                    connect:{
                                        id:genre.id,
                                    },
                                },
                            })),
                        },
                        countries:{
                            create:countries.map((country)=>({
                              country:{
                                connect:{
                                    id:country.id
                                }
                              }
                            }))
                        }
                    },
                    update:{
                        ...mediaData,
                        genres:{
                            deleteMany:{

                            },
                            create:genres.map((genre)=>({
                                genre:{
                                    connect:{
                                        id:genre.id
                                    },
                                },
                            })),
                        },
                        countries:{
                            deleteMany:{

                            },
                            create:
                                countries.map((country)=>({
                                    country:{
                                        connect:{
                                            id:country.id
                                        }
                                    }
                                }))
                            
                        }
                    },
                   });

                const trailerResult=  await this.trailersService.syncTrailer(saveMedia.id);
                if (trailerResult.status!== "AVAILABLE") {
    await this.prisma.media.delete({
        where: { id: saveMedia.id }
    });

    return null;
}  
                await this.personService.syncPerson(saveMedia.id,type,media.id)
                  return saveMedia;
                    })),
                );
              const success = results.filter(
    r => r.status === "fulfilled" && r.value !== null
).length;

const failed = results.filter(
    r => r.status === "rejected"
).length;

const noTrailer = results.filter(
    r => r.status === "fulfilled" && r.value === null
).length;

console.log("===== TRAILER SYNC =====");

console.table(success);

console.log("===== ERROR =====");
console.log(failed);
                return {
                    message: "Đồng bộ phim hoàn tất",
    type,
    total: medias.length,
    success,
    failed,
    noTrailer
                }

            }
            async getType(type?:"MOVIE"|"TV",country?:string,genre?:string,year?:string,sort?:"rating"|"newest"){
                 const mediaType = type;
                 const orderBy =
            sort === "newest"
                ? mediaType === "MOVIE"
                    ? { releaseDate: "desc" as const }
                    : { firstAirDate: "desc" as const }
                : sort === "rating"
                    ? { voteAverage: "desc" as const }
                    : { popularity: "desc" as const };
                 const movie = await this.prisma.media.findMany({
                    take:32,
                    where:{
                        isActive:true,
                         trailerStatus: "AVAILABLE",
                        ...(mediaType&&{mediaType}),
                                    ...(genre && {
                        genres: {
                            some: {
                                genre: {
                                    name: genre
                                }
                            }
                        }
                    }),
                        ...(year&&{
                            ...(mediaType==="MOVIE"?{
                                releaseDate:{
                                    gte:new Date(`${year}-01-01`),
                                    lte:new Date(`${Number(year)+1}-01-01`)
                                }
                            }:{
                                firstAirDate:{
                                    gte:new Date(`${year}-01-01`),
                                    lte:new Date(`${Number(year)+1}-01-01`)
                                }
                            })
                        }),
                                    ...(country && {
                        countries: {
                            some: {
                                country: {
                                    code: country
                                }
                            }
                        }
                    })
                    },
                    orderBy,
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
                        voteAverage:true,
                        genres:{
                            select:{
                                genre:{
                                    select:{
                                        name:true,
                                    }
                                    
                                }
                            }
                        },
                        countries:{
                            select:{
                                country:{
                                    select:{name:true}
                                    
                                }
                            }
                        }
                    }
                 })
                 return movie;
            }
            async getCountryMedia(country:string,type?:"MOVIE"|"TV"){
                const mediaType=type;
                const movie = await this.prisma.media.findMany({
                    take:32,
                    where:{
                        isActive:true,
                         trailerStatus: "AVAILABLE",
                         ...(mediaType && { mediaType }),
                        countries:{
                            some:{
                                country:{code:country}
                            }
                        }
                    },
                    select:{
                        id:true,
                        title:true,
                        overview:true,
                        posterPath:true,
                        backdropPath:true,
                        releaseDate:true,
                        firstAirDate:true,
                        runtimeMinutes:true,
                        mediaType:true,
                        numberOfEpisodes:true,
                        popularity:true,
                        voteAverage:true,
                        countries:{
                            select:{
                                country:{
                                    select:{
                                        name:true,
                                    }
                                    
                                }
                            }
                        },
                        genres:{
                            select:{
                                genre:{
                                    select:{
                                        name:true
                                    }
                                }
                            }
                        }
                    }
                })
                return movie;            
            }
            async getGenresMedia(genre:string,type?:"MOVIE"|"TV"){
                const mediaType = type;
                  const movie = await this.prisma.media.findMany({
                    take:32,
                    where:{
                        isActive:true,
                         trailerStatus: "AVAILABLE",
                         ...(mediaType && { mediaType }),
                        genres:{
                            some:{
                                genre:{name:genre}
                            }
                        }
                    },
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
                            select:{
                                genre:{
                                    select:{
                                        name:true,
                                    }
                                    
                                }
                            }
                        },
                        countries:{
                            select:{
                                country:{
                                    select:{name:true}
                                    
                                }
                            }
                        }
                    }
                })
                return movie;   
            }
        async getAllMedia(type?:"MOVIE"|"TV",country?:string,genre?:string,year?:string,sort?:"rating"|"newest"){
                 const mediaType = type;
                 let startYear: number;
                let endYear: number;

                if (year?.includes("-")) {
                    const [start, end] = year.split("-");
                    startYear = Number(start);
                    endYear = Number(end);
                } else {
                    startYear = Number(year);
                    endYear = startYear;
                }
                 const orderBy =
            sort === "newest"
                ? mediaType === "MOVIE"
                    ? { releaseDate: "desc" as const }
                    : { firstAirDate: "desc" as const }
                : sort === "rating"
                    ? { voteAverage: "desc" as const }
                    : { popularity: "desc" as const };
                 const movie = await this.prisma.media.findMany({
                    take:300,
                    where:{
                        isActive:true,
                        trailerStatus: "AVAILABLE",
                        ...(mediaType&&{mediaType}),
                                    ...(genre && {
                        genres: {
                            some: {
                                genre: {
                                    name: genre
                                }
                            }
                        }
                    }),
                        ...(year&&{
                            ...(mediaType==="MOVIE"?{
                                releaseDate:{
                                    gte:new Date(`${startYear}-01-01`),
                                    lte:new Date(`${endYear+1}-01-01`)
                                }
                            }:{
                                firstAirDate:{
                                    gte:new Date(`${startYear}-01-01`),
                                    lte:new Date(`${endYear+1}-01-01`)
                                }
                            })
                        }),
                                    ...(country && {
                        countries: {
                            some: {
                                country: {
                                    code: country
                                }
                            }
                        }
                    })
                    },
                    orderBy,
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
                            select:{
                                genre:{
                                    select:{
                                        name:true,
                                    }
                                    
                                }
                            }
                        },
                        countries:{
                            select:{
                                country:{
                                    select:{name:true}
                                    
                                }
                            }
                        }
                    }
                 })
                 return movie;
            }  
        async getDetail(id: number) {
    const media = await this.prisma.media.findUnique({
        where: { id },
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
                            select:{
                                genre:{
                                    select:{
                                        id:true,
                                        name:true,
                                    }
                                    
                                }
                            }
                        },
                        countries:{
                            select:{
                                country:{
                                    select:{name:true}
                                    
                                }
                            }
                        },
                        credits:{

                           where:{
                            OR:[{
                                creditType:"CAST",
                            },
                        {
                            creditType:"CREW",
                            department:"Directing",
                            job:"Director"
                        }]
                           },
                           select:{
                            creditType:true,
                            department:true,
                            job:true,
                            person:{
                                select:{
                                    name:true,
                                    profilePath:true
                                }
                            }
                           },
                           orderBy: {
                    displayOrder: "asc",
                }
                        },
                        trailers:{
                        select: {
                            key: true,
                            name: true,
                            isOfficial: true,
                            isPrimary: true,
                            publishedAt: true,
                        },
                        orderBy: [
                            {
                                isPrimary: "desc",
                            },
                            {
                                publishedAt: "desc",
                            }
                        ],
                                                            }
                                                        }
                    });
                    if (!media) {
        throw new NotFoundException('Không tìm thấy phim');
    }
    const { credits, ...mediaDetail } = media;
           const cast = media.credits
        .filter(item => item.creditType === "CAST")
        .slice(0, 10);

    const directors = media.credits
        .filter(item =>
            item.creditType === "CREW" &&
            item.department === "Directing"&&item.job==="Director");

    

    return {...mediaDetail,cast,directors};
        }
        async SearchFilm(key:string){
            const [movies,people]=await Promise.all(
                [
                    this.prisma.media.findMany({
                where:{
                   
                    title:{
                        contains:key,
                        mode:"insensitive"
                    }
                    },
                select:{
                    id:true,
                    title:true,
                    posterPath:true,
                    firstAirDate:true,
                    releaseDate:true,
                    mediaType:true,
                    credits:{
                        where:{
                            OR:[
                                {
                                    creditType:"CAST"
                                },
                                {
                                    creditType:"CREW",
                                    department:"Directing",
                                    job: "Director"
                                }
                            ]
                        },
                        select:{
                            creditType:true,
                            department:true,
                            job:true,
                            displayOrder:true,
                            person: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                        }
                    }
                }
            }),
              this.prisma.person.findMany({
            where: {
                name: {
                    startsWith: key,
                    mode: "insensitive"
                }
            },
            select: {
                id: true,
                name: true,
                profilePath: true,
                gender: true,
                birthday: true,
                placeOfBirth: true,
                knownForDepartment: true,
                alsoKnownAs:true,
                credits:{
                    select:{
                        media:{
                            select:{
                                 id:true,
                                 title:true,
                                 numberOfEpisodes:true,
                                 posterPath:true,
                                 mediaType:true
                            }
                        }
                    }
                }
            },
            take: 10
        }),
                ]
            ) 
            return {
                people:people.map((p)=>({
                    id:p.id,
                    name: p.name,
                profilePath: p.profilePath,
                gender: p.gender,
                birthday: p.birthday,
                placeOfBirth: p.placeOfBirth,
                knownForDepartment: p.knownForDepartment,
                alsoKnownAs:p.alsoKnownAs,
                credits:[...new Map(p.credits.map((c)=>[c.media.id,c])).values()]
                })),
                movies:movies.map((media)=>({
                id:media.id,
                title:media.title,
                posterPath:media.posterPath,
                firstAirDate:media.firstAirDate,
                releaseDate:media.releaseDate,
                mediaType:media.mediaType,
                directors:media.credits.filter((credit)=>
                credit.creditType === "CREW" &&
                    credit.department === "Directing" &&
                    credit.job === "Director"),
                cast:media.credits.filter((c)=>c.creditType==="CAST")
                .sort((a ,b)=>(a.displayOrder??9999)-( b.displayOrder??9999)).slice(0,10)
            }))
        }      
       }
       async GetRecommend(genreIds:number[],mediaid?:number){
         const medias = this.prisma.media.findMany({
            where:{
                genres:{
                    some:{
                        genre:{
                            id:{
                               in: genreIds
                            }
                        }
                    }
                },
                ...(mediaid&&{
                    id:{
                        not:mediaid
                    }
                })
            },
            take:60,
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
                        genres:{
                            select:{
                                genre:{
                                    select:{
                                        id:true,
                                        name:true,
                                        
                                    }
                                    
                                }
                            }
                        },
                        countries:{
                            select:{
                                country:{
                                    select:{name:true}
                                    
                                }
                            }
                        }
                    }
            
            
         })
         return (await medias).map((media)=>(
            {
             ...media,
             matchCount:media.genres.filter((g)=>genreIds.includes(g.genre.id)).length
             
            }
         )
       
        ).sort((a,b)=>b.matchCount - a.matchCount)
       }


}