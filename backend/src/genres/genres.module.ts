import { Module } from "@nestjs/common";
import { GenresController } from "./genres.controller";
import { GenresService } from "./genres.service";
import { HttpModule } from "@nestjs/axios";
import { MoviesModule } from "../movies/movies.module";
import { TmdbModule } from "../tmdb/tmdb.module";

@Module({
    imports:[HttpModule,TmdbModule],
    controllers:[GenresController],
    providers:[GenresService]
})
export class GenresModule{}