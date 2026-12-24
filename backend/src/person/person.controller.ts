import { Controller, Get, Param, ParseIntPipe } from "@nestjs/common";
import { PersonService } from "./person.service";

@Controller('person')
export class PersonController{
    constructor(private readonly personService:PersonService){}
    @Get("getinfo/:id")
    async GetInfo(@Param("id",ParseIntPipe) id:number){
        const movie = await this.personService.getInfoPerson(id)
        return movie;
    }
}