import { Controller, Post } from "@nestjs/common";
import { MoviesService } from "../movies/movies.service";
import { CountriesService } from "./countries.service";

@Controller('countries')
export class CountriesController{
    constructor(private readonly countriesService:CountriesService){}
      @Post('syncCountry')
    async getCountry(){
        const country = await this.countriesService.syncCountries();
        return country;
    }
}