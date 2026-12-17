import { Module } from "@nestjs/common";
import { PersonModule } from "../person/person.module";
import { TrailersModule } from "../trailers/trailers.module";
import { TrailersService } from "../trailers/trailer.service";
import { PersonService } from "../person/person.service";
import { HttpModule } from "@nestjs/axios";
import { MoviesController } from "./movies.controller";
import { MoviesService } from "./movies.service";
import { TmdbModule } from "../tmdb/tmdb.module";


@Module({
    imports:[HttpModule,TmdbModule,TrailersModule,PersonModule],
    controllers:[MoviesController],
    providers:[MoviesService],
})
export class MoviesModule{}