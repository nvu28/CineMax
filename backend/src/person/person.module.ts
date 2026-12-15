import { Module } from "@nestjs/common";
import { PrismaService } from "../prisma/prima.service";
import { PersonService } from "./person.service";
import { PersonController } from "./person.controller";
import { MoviesModule } from "../movies/movies.module";
import { HttpModule } from "@nestjs/axios";

@Module({
    imports:[HttpModule],
    providers:[PersonService],
    controllers:[PersonController],
    exports:[PersonService]
})
export class PersonModule{}