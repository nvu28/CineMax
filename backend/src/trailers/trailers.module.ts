import { Module } from "@nestjs/common";
import { TrailersController } from "./trailers.controller";
import { TrailersService } from "./trailer.service";
import { PrismaService } from "../prisma/prima.service";
import { MoviesModule } from "../movies/movies.module";
import { HttpModule } from "@nestjs/axios";
import { TmdbService } from "../movies/tmdb.service";

@Module({
    imports:[HttpModule],
    controllers:[TrailersController],
    providers:[TrailersService,TmdbService],
})
export class TrailersModule{}