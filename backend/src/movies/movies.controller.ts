import { Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { MoviesService } from "./movies.service";
import { TmdbService } from "../tmdb/tmdb.service";

@Controller('media')
export class MoviesController{
    constructor(private readonly tmdb:TmdbService,
        private readonly movieservice:MoviesService
    ){
    }
    // @Get('test')
    // async test(){
    //   const popular = await this.tmdb.getDetail('tv',10)
    //   return popular;
    // }
    // @Get('tvpopular')
    // async popular(){
    //     const popular = await this.movieservice.getPopular("tv")
    //     return popular;
    // }
    // @Get('trending')
    // async trending(){
    //     const trending = await this.tmdb.getTrending("tv","week")
    //     return trending;
    // }
    @Post('sync/:type/:page')
    async getMedia(@Param('type') type:"tv"|"movie",
     @Param('page',ParseIntPipe) page:number){
        const media = await this.movieservice.syncMedia(type,page);
        return media;
    }
    @Get('country/:country')
    async getCountry(@Param('country') country:string){
        const media = await this.movieservice.getCountryMedia(country);
        return media
    }
      @Get('genre/:genre')
    async getGenre(@Param('genre') genre:string){
        const media = await this.movieservice.getGenresMedia(genre);
        return media
    }

    
}