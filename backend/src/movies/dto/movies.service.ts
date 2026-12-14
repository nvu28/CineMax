import { BadRequestException, Injectable } from "@nestjs/common";
import { TmdbService } from "./tmdb.service";
import { title } from "process";
import { TmdbGenre, TmdbMovie } from "./interface/tmdb.interface";

@Injectable()
export class MoviesService{
    constructor(private readonly tmdb:TmdbService){

    }
    private regionNames = new Intl.DisplayNames(["vi"], {
    type: "region",
         });
    private validateType(type:string){
        if(!['movie','tv'].includes(type)){
            throw new BadRequestException("Type phải là movie hoặc tv")
        }
    }
    private getCountryName(code:string) {
    return this.regionNames.of(code);
}
    async getPopular(type:string,page=1){
        
        this.validateType(type)
        let result =[];
        let currentpage=page;
        const genreResponse= await this.tmdb.getGenres(type);
        const genreList:TmdbGenre[] = genreResponse.genres;
        while(currentpage<page+20){
            console.log(`Đang lấy trang ${currentpage}`);
            const movieResponse = await this.tmdb.getPopular(type,currentpage);
            console.log(`Trang ${currentpage}: ${movieResponse.results.length} phim`);
            const movies=movieResponse.results;
            if(!movies||movies.length===0) break;
            for (let i=0;i<movies.length;i+=5){
                const batch=movies.slice(i,i+5);
                const trailerResults = await Promise.all(batch.map(async(movie:TmdbMovie)=>{
                     try{
                    const videoResponse=await this.tmdb.getVideos(type,movie.id);
                    console.log(`Đang lấy video phim ${movie.id}`);
                   const trailer =videoResponse.results.find(
                    (video)=>{
                        return video.type==='Trailer'&&
                        video.site==='YouTube'&&video.key
                    }
                   );
                   let number_of_episodes=null;
                    if (type === 'tv') {
                const detail = await this.tmdb.getDetail(
                    type,
                    movie.id,
                );

                number_of_episodes = detail.number_of_episodes;
            }
                  return trailer?{...movie,trailer,number_of_episodes}:null;
}
                catch(e){
                    console.log(`Không lấy được video của phim ${movie.id} `)
                }
                }))
              
     result.push(...trailerResults.filter(Boolean))
        }
           currentpage++;
    }
    return result.map((movie)=>({
             id:movie.id,
             title: movie.name||movie.title,
             backdrop:this.tmdb.getImage(
                movie.backdrop_path,
                'w1280',
             ),
             poster:this.tmdb.getImage(
                movie.poster_path,
                'w342'
             ),
             overview:movie.overview,
             vote:movie.vote_average,
             year:(
                movie.release_date||
                movie.first_air_date||""
             ).split("-")[0],
             genres:movie.genre_ids.map(
                (id:number)=>genreList.find((genre)=>genre.id===id)?.name,
             ).filter(Boolean),
             country:this.getCountryName(movie.origin_country)||[],
             episodes:movie.number_of_episodes ?? null
    }))
}

}