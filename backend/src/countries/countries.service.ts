import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prima.service";
import { TmdbService } from "../movies/tmdb.service";
import { TmdbCountry } from "../interface/tmdb.interface";

@Injectable()
export class CountriesService{
    constructor(private readonly prisma:PrismaService,
        private readonly tmdb:TmdbService
    ){}
    async syncCountries(){
                    const response = await this.tmdb.getCountries();
    
                    const countries:TmdbCountry[] = response;
    
                    await Promise.all(countries.map((country)=>{
                      return  this.prisma.country.upsert({
                            where:{
                                code:country.iso_3166_1,
                            },
                            create:{
                                code:country.iso_3166_1,
                                name:country.english_name
                            },
                            update:{
                                name:country.english_name
                            },
                         })
                    }))
                    return {
                        message:'đồng bộ quốc gia thành công',
                        total:countries.length
                    }
                }
}