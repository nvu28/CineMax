import { Module } from "@nestjs/common";
import { GenresController } from "./genres.controller";
import { GenresService } from "./genres.service";
import { TmdbService } from "../movies/tmdb.service";
import { HttpModule } from "@nestjs/axios";
import { MoviesModule } from "../movies/movies.module";

@Module({
    imports:[HttpModule,MoviesModule],
    controllers:[GenresController],
    providers:[GenresService, TmdbService]
})
export class GenresModule{}