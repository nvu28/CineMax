import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { firstValueFrom } from "rxjs";
import { TmdbCredits, TmdbGenre, TmdbMovie, TmdbVideo } from "../interface/tmdb.interface";

@Injectable()
export class TmdbService{
        private readonly baseUrl:string;
        private readonly apiKey:string;
        private readonly path:string;
       constructor( private readonly http:HttpService,
        private readonly config: ConfigService){
        this.baseUrl=this.config.get<string>("TMDB_BASE_URL")!;
        this.apiKey=this.config.get<string>("TMDB_API_KEY")!;
        this.path=this.config.get<string>("TMDB_IMAGE_BASE_URL")!;
        }
        async get(endpoint:string,params={}){
            const response = await firstValueFrom(this.http.get(`${this.baseUrl}${endpoint}`,{
                params:{
                    api_key:this.apiKey,
                    language:"vi-VN",
                    ...params
                }
            }))
            return response.data;
        }
        getPopular(type:string,page=1){
            return this.get(`/${type}/popular`,{page})
        }
        getGenres(type:string):Promise<{genres:TmdbGenre[]}>{
            return this.get(`/genre/${type}/list`)
        }
        getVideos(type:string,id:number):Promise<{results:TmdbVideo[]}>{
            return this.get(`/${type}/${id}/videos`)
        }
        getImage(pathimage:string,size='w342'){
            return `${this.path}/${size}${pathimage}`;
        }
        getDetails(type: "movie" | "tv", id: number) {
        return this.get(`/${type}/${id}`);
        }
        getCountries() {
        return this.get("/configuration/countries"); 
        }
        getCredits(type:'movie'|'tv' ,id:number):Promise<TmdbCredits>{
           return this.get(`/${type}/${id}/credits`);
        }
        getMovieCollection(
        category: 'popular' | 'top_rated' | 'now_playing' | 'upcoming' | 'trending',
        page = 1,
        ): Promise<{ results: TmdbMovie[] }> {
        const endpoint = category === 'trending'
            ? '/trending/movie/day'
            : `/movie/${category}`;
    
        return this.get(endpoint, { page });
        }
       async getTrending(type: 'movie' | 'tv') {
    return this.get(`/trending/${type}/week`);
        }
        async getPersonDetails(personId: number) {
    return this.get(`/person/${personId}`);
}
        
        
    }