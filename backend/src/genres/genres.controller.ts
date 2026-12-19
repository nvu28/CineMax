import { Controller, Get, Param, Post } from "@nestjs/common";
import { GenresService } from "./genres.service";

@Controller("genres")
export class GenresController{
    constructor(private readonly genresService:GenresService){}

    @Post('sync/:type')
    syncGenres(@Param('type') type:'movie'|'tv'){
        return this.genresService.syncGenres(type);
    }
    @Get('sync/:type')
    getGenres(@Param('type') type:'MOVIE'|'TV'){
        return this.genresService.GetGenres(type)
    }
    @Get('getall/:type')
    getAllGenre(@Param('type') type:'MOVIE'|"TV"){
        return this.genresService.GetAllGenre(type)
    }
}
