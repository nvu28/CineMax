import { Controller, Get, Param, Post } from "@nestjs/common";
import { CollectionsService } from "./collections.service";

@Controller('collections')
export class CollectionsController{
    constructor(private readonly collectionsService:CollectionsService){}
    @Post("sync/:type/:slug")
    syncMovies(@Param('slug') slug:string,@Param('type') type:'movie'|'tv') {
    return this.collectionsService.syncCollection(slug,type);
    }
    @Get('sync/:slug')
    getMovie(
     @Param('slug') slug: string,
    ) {
    return this.collectionsService.getCollection(slug);
    }
    @Get('sync/:type/:slug')
    getMovieType(
     @Param('slug') slug: string,@Param('type') type:"movie"|"tv"
    ) {
    return this.collectionsService.getCollection(slug,type);
    }
    @Post("syncTrending/:type")
    syncTrending(@Param("type") type:"tv"|"movie"){
        return this.collectionsService.syncTrending(type)
    }

}