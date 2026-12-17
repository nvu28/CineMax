import { Module } from "@nestjs/common";
import { TrailersController } from "./trailers.controller";
import { TrailersService } from "./trailer.service";
import { PrismaService } from "../prisma/prima.service";
import { MoviesModule } from "../movies/movies.module";
import { HttpModule } from "@nestjs/axios";
import { TmdbModule } from "../tmdb/tmdb.module";

@Module({
    imports:[HttpModule,TmdbModule],
    controllers:[TrailersController],
    providers:[TrailersService],
    exports:[TrailersService]
})
export class TrailersModule{}