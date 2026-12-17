import { Module } from "@nestjs/common";
import { PersonService } from "./person.service";
import { PersonController } from "./person.controller";
import { HttpModule } from "@nestjs/axios";
import { TmdbModule } from "../tmdb/tmdb.module";

@Module({
    imports:[HttpModule,TmdbModule],
    providers:[PersonService],
    controllers:[PersonController],
    exports:[PersonService]
})
export class PersonModule{}