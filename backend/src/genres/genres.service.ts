import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prima.service";
import { TmdbService } from "../tmdb/tmdb.service";
import { TmdbGenre } from "../interface/tmdb.interface";

@Injectable()
export class GenresService{
    constructor(private readonly prisma:PrismaService,
        private readonly tmdb:TmdbService
    ){}

    async syncGenres(type:"movie"|"tv"){
        const response = await this.tmdb.getGenres(type);

        const genres=response.genres;

        await Promise.all(genres.map((genre)=>{
             const name = genre.name.replace(/^Phim\s+/i, "");
            return this.prisma.genre.upsert({
                where:{
                    tmdbId_mediaType:{
                         tmdbId:genre.id,
                         mediaType: type==="movie"?"MOVIE":"TV",
                      },
                },
                update:{
                   name,
                },
                create:{
                    tmdbId:genre.id,
                    mediaType: type==="movie"?"MOVIE":"TV",
                    name,
                },
                }); 
    }
    
))
           return {
            message:'Đồng bộ thể loại thành công',
            type,
            total:genres.length
           }
}

     async GetGenres(type:'MOVIE'|'TV'){
        const mediaType=type;
        const response = await this.prisma.genre.findMany(
            {
                include:{
                    media:{
                        where:{
                            media:{
                                mediaType:mediaType,
                            },
                        },
                        include:{
                            media:true,
                        },
                    }
                },
                orderBy:{
                    name:'asc'
                }
            }
        )
        return response;
     }
      async GetAllGenre(type:"TV"|"MOVIE"){
        const mediaType=type;
        const response = await this.prisma.genre.findMany({
           where :{
              mediaType
           },
           select:{
            id:true,
            name:true
           }
        })
        return response
    }
    }
   

    