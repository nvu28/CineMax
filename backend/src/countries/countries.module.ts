import { Module } from "@nestjs/common";
import { PrismaService } from "../prisma/prima.service";
import { MoviesModule } from "../movies/movies.module";
import { CountriesController } from "./countries.controller";
import { CountriesService } from "./countries.service";
import { HttpModule } from "@nestjs/axios";

@Module({
    imports:[HttpModule,MoviesModule],
    controllers:[CountriesController],
    providers:[CountriesService],
})
export class CountriesModule{}