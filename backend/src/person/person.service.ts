import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prima.service";
import { TmdbService } from "../tmdb/tmdb.service";

@Injectable()
export class PersonService{
    constructor(private readonly prisma:PrismaService,private readonly tmdb:TmdbService){
    }
      async syncPerson(mediaId:number,type:'movie'|'tv',tmdbId:number){
                const credits= await this.tmdb.getCredits(type,tmdbId);
                const allPeople=[
                    ...credits.cast,
                    ...credits.crew,
                ];
                const uniquePeople=[
                    ...new Map(allPeople.map(person=>[person.id,person])).values(),
                ]
                const savedPeople=await Promise.all(
                    uniquePeople.map(person=>this.prisma.person.upsert({
                        where:{
                            tmdbId:person.id,
                        },
                        create:{
                            tmdbId:person.id,
                            name:person.name,
                            profilePath:person.profile_path
                        },
                        update:{
                            name:person.name,
                            profilePath:person.profile_path
                        },
                        select:{
                            id:true,
                            tmdbId:true
                        }
                    }))
                );
                const personMap= new Map(
                    savedPeople.map(person=>[
                        person.tmdbId,
                        person.id
                    ])
                );
                const mediaCredits=[
                    ...credits.cast.map(person=>({
                        mediaId,
                        personId:personMap.get(person.id)!,
                        tmdbCreditId:person.credit_id,
                        creditType:'CAST' as const,
                        character:person.character||null,
                        job:null,
                        department:person.known_for_department||null,
                        displayOrder:person.order,

                    })),
                    ...credits.crew.map(person => ({
                        mediaId,
                        personId: personMap.get(person.id)!,
                        tmdbCreditId: person.credit_id,
                        creditType: 'CREW' as const,
                        character: null,
                        job: person.job || null,
                        department: person.department || null,
                        displayOrder: null,
                    })),
                ];
                await Promise.all(mediaCredits.map(credit=>this.prisma.mediaCredit.upsert({
                    where:{
                        tmdbCreditId:credit.tmdbCreditId,

                    },
                    create:credit,
                    update:{
                        mediaId:credit.mediaId,
                        personId:credit.personId,
                        creditType:credit.creditType,
                        character:credit.character,
                        job:credit.job,
                        department:credit.department,
                        displayOrder:credit.displayOrder
                    }
                })));
                const currentCreditIds=mediaCredits.map(
                    credit=>credit.tmdbCreditId
                )
                await this.prisma.mediaCredit.deleteMany({
                    where:{
                        mediaId,
                        tmdbCreditId:{
                            notIn:currentCreditIds
                        }
                    }
                });
                return {
                    message:"đồng bộ person thành công",
                    totalPeople:savedPeople.length,
                    totalCredit:mediaCredits.length
                }


            }
      async getInfoPerson(id: number) {
    const currentMovie = await this.prisma.media.findUnique({
        where: { id },
        select: {
            credits: {
                where: {
                    OR: [
                        {
                            creditType: "CAST",
                            department: "Acting"
                        },
                        {
                            creditType: "CREW",
                            department: "Directing"
                        }
                    ]
                },
                select: {
                    creditType: true,
                    department: true,
                    person: {
                        select: {
                            id: true,
                            name: true,
                            profilePath: true,
                            credits: {
                                where: {
                                    mediaId: { not: id },
                                    OR: [
                                        {
                                            creditType: "CAST",
                                            department: "Acting"
                                        },
                                        {
                                            creditType: "CREW",
                                            department: "Directing"
                                        }
                                    ]
                                },
                                select: {
                                    media: {
                                        select: {
                                            id: true,
                                            title: true,
                                            posterPath: true,
                                            popularity: true
                                        }
                                    }
                                },
                                orderBy: {
                                    media: {
                                        popularity: "desc"
                                    }
                                },
                                take: 2
                            }
                        }
                    }
                }
            }
        }
    });

    if (!currentMovie) return [];

    return currentMovie.credits
        .map(credit => ({
            id: credit.person.id,
            name: credit.person.name,
            profilePath: credit.person.profilePath,
            creditType: credit.creditType,
            department: credit.department,
            relatedMovies: credit.person.credits.map(
                item => item.media
            )
        }))
        .filter(person => person.relatedMovies.length >= 2).slice(0,6)
}  
}