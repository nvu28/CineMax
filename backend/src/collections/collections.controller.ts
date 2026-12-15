import { Controller, Get, Param, Post } from "@nestjs/common";
import { CollectionsService } from "./collections.service";

@Controller('collections')
export class CollectionsController{
    constructor(private readonly collectionsService:CollectionsService){}
    @Post("sync/:slug")
    syncMovies(@Param('slug') slug:string) {
    return this.collectionsService.syncCollection(slug);
    }
    @Get("sync/:slug")
    getMovies(@Param('slug') slug:string) {
    return this.collectionsService.getCollection(slug);
    }
}