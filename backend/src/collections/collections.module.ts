import { Module } from "@nestjs/common";
import { CollectionsService } from "./collections.service";
import { CollectionsController } from "./collections.controller";
import { HttpModule } from "@nestjs/axios";

@Module({
    imports:[HttpModule],
    providers:[CollectionsService],
    controllers:[CollectionsController]
})
export class CollectionsModule{}