import { Controller, Get, Param, ParseIntPipe, Post, Query } from "@nestjs/common";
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
    @Get('type/:type')
    async getType(@Param ('type') type:"TV"|"MOVIE"){
        const media = await this.movieservice.getType(type)
        return media;
    }
    @Get("type")
    async getFilter(@Query ('type') type:"TV"|"MOVIE",@Query ('country') country:string,@Query ('genre') genre:string,
     @Query('sort') sort:"newest"|"rating" ,@Query('year') year:string){
        const media = await this.movieservice.getType(type,country,genre,year,sort)
        return media;
    }
    @Get('allmedia')
    async GetMedia(@Query ('type') type:"TV"|"MOVIE",@Query ('country') country:string,@Query ('genre') genre:string,
     @Query('sort') sort:"newest"|"rating" ,@Query('year') year:string){
        const media = await this.movieservice.getAllMedia(type,country,genre,year,sort)
        return media

    }
        @Post('sync-range/:type')
        syncMediaRange(
            @Param('type') type: 'movie' | 'tv'
        ) {
            return this.movieservice.syncMediaRange(type, 101, 150);
        }
    @Post('sync/:type/:page')
    async getMedia(@Param('type') type:"tv"|"movie",
     @Param('page',ParseIntPipe) page:number){
        const media = await this.movieservice.syncMedia(type,page);
        return media;
    }
    @Get('country/:type/:country')
    async getCountryType(@Param('country') country:string,@Param('type') type:"MOVIE"|"TV"){
        const media = await this.movieservice.getCountryMedia(country,type);
        return media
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
      @Get('genre/:type/:genre')
    async getGenreType(@Param('genre') genre:string,@Param('type') type:"MOVIE"|"TV"){
        const media = await this.movieservice.getGenresMedia(genre,type);
        return media
    }
    @Get('detail/:id')
    async getDetail(@Param('id',ParseIntPipe) id:number ){
        const media = await this.movieservice.getDetail(id);
        return media
    }
    @Get("search")
    async Search (@Query("key") key:string){
        const media = await this.movieservice.SearchFilm(key)
        return media
    }
    @Get("recommend")
    async GetRecommend(@Query("genres") genres:string,@Query("mediaId") mediaId:string){
        const genreIds=genres.split(",").map(Number).filter(Number.isFinite);
        return this.movieservice.GetRecommend(genreIds,Number(mediaId));
    }
    
}