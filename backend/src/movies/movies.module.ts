import { Module } from "@nestjs/common";
import { PersonModule } from "../person/person.module";
import { TrailersModule } from "../trailers/trailers.module";
import { TrailersService } from "../trailers/trailer.service";
import { PersonService } from "../person/person.service";
import { HttpModule } from "@nestjs/axios";
import { MoviesController } from "./movies.controller";
import { TmdbService } from "./tmdb.service";
import { MoviesService } from "./movies.service";


@Module({
    imports:[HttpModule],
    controllers:[MoviesController],
    providers:[MoviesService,TmdbService,TrailersService,PersonService],
    exports:[TmdbService]
})
export class MoviesModule{}