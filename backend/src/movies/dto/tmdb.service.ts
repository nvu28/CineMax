import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { firstValueFrom } from 'rxjs';
import { Video } from "./interface/tmdb.interface";
import { time } from "console";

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
    getGenres(type:string){
        return this.get(`/genre/${type}/list`)
    }
    getDetail(type:string,id:number){
        return this.get(`/${type}/${id}`)
    }
    getVideos(type:string,id:number):Promise<{results:Video[]}>{
        return this.get(`/${type}/${id}/videos`)
    }
  getImage(pathimage:string,size='w342'){
        return `${this.path}/${size}${pathimage}`;
    }
    getTrending(type:string,timeWindow="week"){
        return this.get(`/${type}/${timeWindow}`);
    }
}