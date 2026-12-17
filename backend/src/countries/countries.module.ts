import { Module } from "@nestjs/common";
import { PrismaService } from "../prisma/prima.service";
import { MoviesModule } from "../movies/movies.module";
import { CountriesController } from "./countries.controller";
import { CountriesService } from "./countries.service";
import { HttpModule } from "@nestjs/axios";
import { TmdbModule } from "../tmdb/tmdb.module";

@Module({
    imports:[HttpModule,TmdbModule],
    controllers:[CountriesController],
    providers:[CountriesService],
})
export class CountriesModule{}