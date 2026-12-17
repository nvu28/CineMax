import { Module } from "@nestjs/common";
import { CollectionsService } from "./collections.service";
import { CollectionsController } from "./collections.controller";
import { HttpModule } from "@nestjs/axios";
import { TmdbService } from "../tmdb/tmdb.service";
import { TrailersService } from "../trailers/trailer.service";
import { PersonService } from "../person/person.service";
import { TmdbModule } from "../tmdb/tmdb.module";
import { TrailersModule } from "../trailers/trailers.module";
import { PersonModule } from "../person/person.module";

@Module({
    imports:[HttpModule,TmdbModule,TrailersModule,PersonModule],
    providers:[CollectionsService],
    controllers:[CollectionsController]
})
export class CollectionsModule{}