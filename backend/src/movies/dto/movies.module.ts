import { Module } from "@nestjs/common";
import { MoviesController } from "./movies.controller";
import { MoviesService } from "./movies.service";
import { HttpModule } from '@nestjs/axios';
import { TmdbService } from "./tmdb.service";

@Module({
    imports:[HttpModule],
    controllers:[MoviesController],
    providers:[MoviesService,TmdbService]
})
export class MoviesModule{}